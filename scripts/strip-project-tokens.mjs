#!/usr/bin/env node
/**
 * 移行補助スクリプト：ローカルの specifications/<project>/project.ts から
 * 旧 `tokens: { ... }` フィールドを取り除く。
 *
 * デザイントークンは root の @specificationvault/design-system が唯一の正に
 * なったため、各 project.ts は id / name / description / icon のみを持つ。
 * `tokens` が残っていると ProjectFile 型の余剰プロパティエラーになる。
 *
 * 公開リポジトリには aurora しか含まれないが、各自のローカルには
 * gitignore 済みの project.ts が残っているため、手元で一度だけ実行して
 * 移行する想定。tokens 移行は完了済みなので、通常は対象 0 件になる。
 *
 * 使い方:
 *   node scripts/strip-project-tokens.mjs            # 変更をプレビュー（dry-run）
 *   node scripts/strip-project-tokens.mjs --write    # 実際に書き換える
 */
import { readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const specsDir = join(root, "apps/specification-vault/specifications");
const write = process.argv.includes("--write");

/** `tokens` プロパティを、波括弧の対応を数えて 1 ブロックだけ取り除く。 */
function stripTokens(source) {
  const key = /(^|\n)(\s*)tokens\s*:\s*\{/;
  const m = key.exec(source);
  if (!m) return null;

  const braceStart = m.index + m[0].length - 1; // 開き `{` の位置
  let depth = 0;
  let i = braceStart;
  for (; i < source.length; i++) {
    if (source[i] === "{") depth++;
    else if (source[i] === "}") {
      depth--;
      if (depth === 0) break;
    }
  }
  if (depth !== 0) return null; // 対応が取れない場合は触らない

  let end = i + 1;
  if (source[end] === ",") end++; // 後続カンマも消す
  // プロパティ行頭の改行～インデントもまとめて除去
  const start = m.index + m[1].length;
  return source.slice(0, start) + source.slice(end).replace(/^\s*\n/, "");
}

const dirs = readdirSync(specsDir).filter((name) => statSync(join(specsDir, name)).isDirectory());

let changed = 0;
for (const dir of dirs) {
  const file = join(specsDir, dir, "project.ts");
  let source;
  try {
    source = readFileSync(file, "utf8");
  } catch {
    continue;
  }
  const next = stripTokens(source);
  if (next == null || next === source) continue;
  changed++;
  if (write) {
    writeFileSync(file, next);
    console.log(`updated: specs/${dir}/project.ts`);
  } else {
    console.log(`would update: specs/${dir}/project.ts`);
  }
}

if (changed === 0) {
  console.log("tokens フィールドを持つ project.ts は見つかりませんでした。");
} else if (!write) {
  console.log(
    `\n${changed} 件が対象です。実際に書き換えるには --write を付けて再実行してください。`,
  );
} else {
  console.log(`\n${changed} 件を更新しました。`);
}
