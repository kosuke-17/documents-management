#!/usr/bin/env node
/**
 * Spec のドリフト検知スクリプト。
 *
 * 各 Spec が持つ `codeRefs`（参照コードファイル）を、`source.commit`（最後に
 * 検証した時点のコミット）以降にソースリポジトリ側で変更されていないか調べる。
 * 変更されていれば「Spec がコードの現状と乖離している可能性がある」とみなし、
 * 再検証が必要な Spec 一覧を出力する。
 *
 * リポジトリの場所は各プロジェクトの `project.ts` の `repo.path` から取得する
 * （`~` はホームディレクトリに展開する）。`repo` / `codeRefs` / `source` の
 * いずれかを持たない Spec はチェック対象外としてスキップする。
 *
 * 使い方:
 *   node scripts/check-spec-drift.mjs
 */
import { readdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { execFileSync } from "node:child_process";
import { homedir } from "node:os";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const specsDir = join(root, "apps/specification-vault/specifications");

function expandHome(p) {
  return p.startsWith("~") ? join(homedir(), p.slice(1)) : p;
}

async function importDefault(absPath) {
  const mod = await import(pathToFileURL(absPath).href);
  return mod.default;
}

function isGitRepo(repoPath) {
  try {
    execFileSync("git", ["rev-parse", "--is-inside-work-tree"], {
      cwd: repoPath,
      stdio: ["ignore", "ignore", "ignore"],
    });
    return true;
  } catch {
    return false;
  }
}

/** commit..HEAD の間で path が変更されていれば true。パスが存在しない場合も要再検証扱い。 */
function fileChangedSince(repoPath, commit, relPath) {
  try {
    statSync(join(repoPath, relPath));
  } catch {
    return { changed: true, reason: "ファイルが見つかりません" };
  }
  try {
    const out = execFileSync("git", ["diff", "--name-only", `${commit}..HEAD`, "--", relPath], {
      cwd: repoPath,
      encoding: "utf8",
    });
    return out.trim() ? { changed: true, reason: "コミット後に変更あり" } : { changed: false };
  } catch {
    return { changed: true, reason: "commit がリポジトリ上に見つかりません" };
  }
}

const projectDirs = readdirSync(specsDir).filter((name) =>
  statSync(join(specsDir, name)).isDirectory(),
);

let staleCount = 0;
let checkedCount = 0;
let skippedCount = 0;

for (const dir of projectDirs) {
  const project = await importDefault(join(specsDir, dir, "project.ts"));

  const specFiles = readdirSync(join(specsDir, dir)).filter(
    (f) => f.endsWith(".ts") && f !== "project.ts",
  );

  for (const file of specFiles) {
    const spec = await importDefault(join(specsDir, dir, file));
    const specLabel = `${dir}/${file}`;

    if (!spec.codeRefs?.length || !spec.source) {
      skippedCount++;
      continue;
    }
    if (!project.repo) {
      console.log(`? ${specLabel}: project.repo が未設定のためチェックできません`);
      skippedCount++;
      continue;
    }

    const repoPath = expandHome(project.repo.path);
    if (!isGitRepo(repoPath)) {
      console.log(`? ${specLabel}: リポジトリ ${repoPath} が見つかりません`);
      skippedCount++;
      continue;
    }

    checkedCount++;
    const staleRefs = spec.codeRefs
      .map((ref) => ({ ref, result: fileChangedSince(repoPath, spec.source.commit, ref.path) }))
      .filter(({ result }) => result.changed);

    if (staleRefs.length > 0) {
      staleCount++;
      console.log(
        `\n✗ ${specLabel}（最終検証: ${spec.source.verifiedAt} @ ${spec.source.commit.slice(0, 7)}）`,
      );
      for (const { ref, result } of staleRefs) {
        console.log(`    - ${ref.path} … ${result.reason}`);
      }
    }
  }
}

console.log(
  `\n${checkedCount} 件チェック / ${staleCount} 件が再検証必要 / ${skippedCount} 件スキップ（codeRefs・source・repo 未設定）`,
);

if (staleCount > 0) process.exitCode = 1;
