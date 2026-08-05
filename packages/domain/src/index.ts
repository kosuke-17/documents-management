/**
 * @specificationvault/domain — specification-vault / testcase-vault が共有するドメインモデルの SSoT。
 *
 * このパッケージが唯一の正となる語彙:
 * - Project      … ドキュメントをまとめる最上位のグルーピング
 * - Document     … コアの抽象（Specification | TestCase の判別可能ユニオン）
 * - DocumentType … "SPECIFICATION" | "TESTCASE"
 * - documentId   … `<PROJECT_KEY>-<連番>` 形式の一意識別子（例 "TAMUSITE-1"）
 */

import type { Specification } from "./specification";
import type { TestCase } from "./testcase";

export type { DocumentBase, DocumentId, DocumentType, QueryParam } from "./document";
export type { Project, ProjectId, ProjectKey } from "./project";
export { projectKeyOf } from "./project";
export type {
  CodeRef,
  FlowEdge,
  FlowNode,
  FlowNodeType,
  Specification,
  SpecificationSource,
  SpecificationStatus,
  Usecase,
} from "./specification";
export type {
  RunStatus,
  ScenarioResult,
  ScenarioStatus,
  StepResult,
  StepStatus,
  TestCase,
  TestRun,
} from "./testcase";
export type { ParsedDocumentId } from "./documentId";
export {
  assertUniqueDocumentIds,
  formatDocumentId,
  isDocumentId,
  nextSequence,
  parseDocumentId,
} from "./documentId";

/** documentType で判別できるユニオン。 */
export type Document = Specification | TestCase;

export function isSpecification(doc: Document): doc is Specification {
  return doc.documentType === "SPECIFICATION";
}

export function isTestCase(doc: Document): doc is TestCase {
  return doc.documentType === "TESTCASE";
}
