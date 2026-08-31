#!/usr/bin/env node
/**
 * documentId 採番スクリプト。
 *
 * 各ドキュメントファイル（specifications/ の Specification、testcases/ の TestCase）に
 * `<PROJECT_KEY>-<連番>` 形式の `documentId` を付与する。
 * 採番規則は @specificationvault/domain が唯一の正で、このスクリプトはその実装を再利用する。
 *
 * - 採番スコープは project 単位。SPECIFICATION と TESTCASE は同一番号空間を共有する。
 * - 割り当て順は project ごとに「SPECIFICATION（パス昇順）→ TESTCASE（パス昇順）」。
 * - 既に documentId を持つファイルは再採番しない（冪等）。その番号は使用済みとして予約する。
 *
 * ⚠️ specifications/ と testcases/ の大半は .gitignore 済みで git の巻き戻しが効かないため、
 *    --write 時は書き込み前にバックアップを取る。
 *
 * 使い方:
 *   node scripts/assign-document-ids.mjs                  # 割り当て結果をプレビュー（dry-run）
 *   node scripts/assign-document-ids.mjs --write          # 実際に書き込む（自動バックアップ付き）
 *   node scripts/assign-document-ids.mjs --next tamusite  # 次に空いている documentId を表示
 *   node scripts/assign-document-ids.mjs --verify         # 全件の欠落・重複・形式不正を検査（CI 用）
 */
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import {
  assertUniqueDocumentIds,
  formatDocumentId,
  nextSequence,
  parseDocumentId,
} from "../packages/domain/src/documentId.ts";
import { projectKeyOf } from "../packages/domain/src/project.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

/** ドキュメント種別ごとの格納場所。割り当て順もこの配列の順に従う。 */
const SOURCES = [
  { documentType: "SPECIFICATION", dir: join(root, "apps/specification-vault/specifications") },
  { documentType: "TESTCASE", dir: join(root, "apps/specification-vault/testcases") },
];

const write = process.argv.includes("--write");
const verify = process.argv.includes("--verify");
const nextArg = (() => {
  const i = process.argv.indexOf("--next");
  return i === -1 ? null : process.argv[i + 1];
})();

/** project.ts を読んで projectKey を求める。 */
async function readProjectKey(projectDir) {
  const file = join(projectDir, "project.ts");
  if (!existsSync(file)) return null;
  const mod = await import(pathToFileURL(file).href);
  return projectKeyOf(mod.default);
}

/** documentId を持つ行から値を取り出す。無ければ null。 */
function existingDocumentId(source) {
  return /^\s*documentId:\s*"([^"]+)"/m.exec(source)?.[1] ?? null;
}

/**
 * `const spec: SpecFile = {` の直後に documentId 行を差し込む。
 * 全 32 ファイルがこの宣言形式で統一されていることは事前に確認済み。
 */
function insertDocumentId(source, documentId) {
  const declaration = /^(const \w+: (?:SpecFile|TestCaseFile) = \{\n)/m;
  if (!declaration.test(source)) return null;
  return source.replace(declaration, `$1  documentId: "${documentId}",\n`);
}

/** project ディレクトリ配下のドキュメントファイル（project.ts 以外）をパス昇順で返す。 */
function documentFiles(projectDir) {
  return readdirSync(projectDir)
    .filter((name) => name.endsWith(".ts") && name !== "project.ts")
    .sort()
    .map((name) => join(projectDir, name));
}

// ---- 収集: project ごとに SPECIFICATION → TESTCASE の順で並べる ----
const byProject = new Map(); // projectId -> { projectKey, entries: [{ file, documentType }] }

for (const { documentType, dir } of SOURCES) {
  if (!existsSync(dir)) continue;
  for (const projectId of readdirSync(dir).sort()) {
    const projectDir = join(dir, projectId);
    if (!statSync(projectDir).isDirectory()) continue;
    const projectKey = await readProjectKey(projectDir);
    if (!projectKey) {
      console.warn(`! ${projectId}: project.ts が無いためスキップします（${dir}）`);
      continue;
    }
    if (!byProject.has(projectId)) byProject.set(projectId, { projectKey, entries: [] });
    for (const file of documentFiles(projectDir)) {
      byProject.get(projectId).entries.push({ file, documentType });
    }
  }
}

// ---- --next: 次に空いている documentId を表示して終了 ----
if (nextArg) {
  const target = byProject.get(nextArg);
  if (!target) {
    console.error(`不明な project: ${nextArg}（既知: ${[...byProject.keys()].join(", ")}）`);
    process.exit(1);
  }
  const used = target.entries
    .map(({ file }) => existingDocumentId(readFileSync(file, "utf8")))
    .filter(Boolean);
  console.log(formatDocumentId(target.projectKey, nextSequence(target.projectKey, used)));
  process.exit(0);
}

// ---- --verify: 全ドキュメントの documentId を検査して終了 ----
// アプリ側は loader.ts のロード時に同じ検証を通すが、それはブラウザで実行された
// ときにしか働かない。ビルド／CI で落とすためにここでも同じ関数を通す。
if (verify) {
  const documents = [];
  for (const [projectId, { entries }] of byProject) {
    for (const { file, documentType } of entries) {
      const documentId = existingDocumentId(readFileSync(file, "utf8"));
      documents.push({ documentId: documentId ?? "", documentType, file, projectId });
    }
  }
  try {
    assertUniqueDocumentIds(documents);
  } catch (error) {
    console.error(error.message);
    console.error("\n対象ファイル:");
    documents.forEach((d, i) => console.error(`  [${i}] ${d.file.slice(root.length + 1)}`));
    process.exit(1);
  }
  console.log(`documentId ${documents.length} 件すべて一意で形式も正しいです。`);
  process.exit(0);
}

// ---- バックアップ（--write 時のみ）----
if (write) {
  const stamp = execFileSync("date", ["+%Y%m%d-%H%M%S"], { encoding: "utf8" }).trim();
  const backupDir = join(root, ".backup", `document-ids-${stamp}`);
  cpSync(join(root, "apps/specification-vault/specifications"), join(backupDir, "specs"), {
    recursive: true,
  });
  cpSync(join(root, "apps/specification-vault/testcases"), join(backupDir, "testcases"), {
    recursive: true,
  });
  console.log(`バックアップ: ${backupDir}\n`);
}

// ---- 採番 ----
let assigned = 0;
let kept = 0;
let failed = 0;

for (const [projectId, { projectKey, entries }] of byProject) {
  console.log(`# ${projectId} (${projectKey})`);

  // 既存 documentId を先に読み、その番号を予約してから空きに割り当てる
  const sources = entries.map(({ file }) => readFileSync(file, "utf8"));
  const used = sources.map(existingDocumentId).filter(Boolean);

  entries.forEach(({ file, documentType }, i) => {
    const relative = file.slice(root.length + 1);
    const current = used.includes(existingDocumentId(sources[i]))
      ? existingDocumentId(sources[i])
      : null;

    if (current) {
      if (!parseDocumentId(current)) {
        console.log(`  ! ${current.padEnd(16)} ${relative} … 形式が不正です`);
        failed++;
      } else {
        console.log(`  = ${current.padEnd(16)} ${relative}`);
        kept++;
      }
      return;
    }

    const documentId = formatDocumentId(projectKey, nextSequence(projectKey, used));
    const next = insertDocumentId(sources[i], documentId);
    if (next == null) {
      console.log(`  ! ${"-".padEnd(16)} ${relative} … const 宣言が見つからず差し込めません`);
      failed++;
      return;
    }
    used.push(documentId);
    assigned++;
    console.log(
      `  ${write ? "+" : "?"} ${documentId.padEnd(16)} ${documentType.padEnd(13)} ${relative}`,
    );
    if (write) writeFileSync(file, next);
  });

  console.log("");
}

console.log(`既存 ${kept} 件 / 新規 ${assigned} 件${failed ? ` / 失敗 ${failed} 件` : ""}`);
if (failed > 0) process.exit(1);
if (!write && assigned > 0) {
  console.log("\n実際に書き込むには --write を付けて再実行してください。");
}
