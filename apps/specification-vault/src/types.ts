/**
 * ドメイン型は `@specificationvault/domain` が唯一の正。
 *
 * 以前はこのファイルが `Specification` 等をアプリ独自に定義していたが、domain の
 * `Specification` とほぼ同一の重複だった。定義は domain に一本化し、
 * ここは import 経路を短く保つための再エクスポートに徹する。
 *
 * ProjectId は specifications/ 配下のディレクトリ名がそのまま id になるため、
 * リテラルの union ではなく string で受ける。
 */

export type {
  CodeRef,
  DocumentId,
  FlowEdge,
  FlowNode,
  FlowNodeType,
  Project,
  ProjectId,
  ProjectKey,
  QueryParam,
  Specification,
  SpecificationSource,
  SpecificationStatus,
  Usecase,
} from "@specificationvault/domain";
