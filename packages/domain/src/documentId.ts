/**
 * documentId の生成・解析・検証。
 *
 * 形式:
 *
 *     TAMUSITE-1
 *     └──┬───┘ └┬┘
 *        │       └─ project 内の連番（1 始まり）
 *        └───────── project キー（大文字）
 *
 * 解析は **最後のハイフンで分割** する。これにより `OKAMU-AGENT-1` のような
 * ハイフンを含むキーでも安全に扱える（旧実装の `id.slice(projectId.length + 1)`
 * という長さベース抽出は、呼び出し側が projectId を知っている必要があり脆かった）。
 */

import type { DocumentId } from "./document";
import type { ProjectKey } from "./project";

/** 大文字英数とハイフン区切り。先頭は英字。例 "TAMUSITE" / "OKAMU-AGENT" */
const PROJECT_KEY_PATTERN = /^[A-Z][A-Z0-9]*(?:-[A-Z0-9]+)*$/;

/** 1 始まりの整数。先頭ゼロを許さない。 */
const SEQUENCE_PATTERN = /^[1-9][0-9]*$/;

export type ParsedDocumentId = {
  projectKey: ProjectKey;
  sequence: number;
};

/** projectKey と連番から documentId を組み立てる。 */
export function formatDocumentId(projectKey: ProjectKey, sequence: number): DocumentId {
  if (!PROJECT_KEY_PATTERN.test(projectKey)) {
    throw new Error(`不正な projectKey: ${JSON.stringify(projectKey)}（大文字英数とハイフンのみ）`);
  }
  if (!Number.isInteger(sequence) || sequence < 1) {
    throw new Error(`不正な連番: ${sequence}（1 以上の整数）`);
  }
  return `${projectKey}-${sequence}`;
}

/**
 * documentId を projectKey と連番に分解する。形式が不正なら null を返す。
 * URL セグメントなど外部由来の値を扱う場合はこちらを使う。
 */
export function parseDocumentId(documentId: string): ParsedDocumentId | null {
  const boundary = documentId.lastIndexOf("-");
  if (boundary <= 0 || boundary === documentId.length - 1) return null;

  const projectKey = documentId.slice(0, boundary);
  const rawSequence = documentId.slice(boundary + 1);
  if (!PROJECT_KEY_PATTERN.test(projectKey)) return null;
  if (!SEQUENCE_PATTERN.test(rawSequence)) return null;

  return { projectKey, sequence: Number(rawSequence) };
}

/** documentId として妥当な文字列か。 */
export function isDocumentId(value: string): boolean {
  return parseDocumentId(value) !== null;
}

/**
 * 一意性・形式・欠落をまとめて検証する。ロード時に呼び、違反があれば throw する。
 * 暗黙の規約に頼って壊れても気づけなかった旧実装の再発防止が目的。
 */
export function assertUniqueDocumentIds(
  documents: readonly { documentId: string; documentType: string }[],
): void {
  const problems: string[] = [];
  const seen = new Map<DocumentId, number>();

  documents.forEach((doc, index) => {
    const where = `[${index}] ${doc.documentType}`;
    if (!doc.documentId) {
      problems.push(`${where}: documentId が未設定`);
      return;
    }
    if (!isDocumentId(doc.documentId)) {
      problems.push(`${where}: documentId "${doc.documentId}" の形式が不正（期待 "PROJECT-1"）`);
      return;
    }
    const firstIndex = seen.get(doc.documentId);
    if (firstIndex !== undefined) {
      problems.push(`${where}: documentId "${doc.documentId}" が [${firstIndex}] と重複`);
      return;
    }
    seen.set(doc.documentId, index);
  });

  if (problems.length > 0) {
    throw new Error(`documentId の検証に失敗しました:\n- ${problems.join("\n- ")}`);
  }
}

/** 同じ projectKey 配下で次に空いている連番を返す（新規ドキュメント作成時に使う）。 */
export function nextSequence(projectKey: ProjectKey, existingIds: readonly string[]): number {
  const used = existingIds
    .map(parseDocumentId)
    .filter((parsed): parsed is ParsedDocumentId => parsed?.projectKey === projectKey)
    .map((parsed) => parsed.sequence);
  return used.length === 0 ? 1 : Math.max(...used) + 1;
}
