import type { ProjectFile } from "../../src/schema";

// サンプルプロジェクト。SpecificationVault をクローンしてすぐ動作確認できるよう、
// 個人情報を含まない架空のアプリを 1 件だけ同梱している。
// 自分の仕様書は specs/<your-project>/ に追加すれば自動で読み込まれる
// （aurora 以外の specs/ 配下は .gitignore で公開対象から除外している）。
const project: ProjectFile = {
  id: "aurora",
  name: "Aurora",
  description:
    "サンプル用の架空 BtoC アプリ。SpecificationVault の表示デモを兼ねたプレースホルダー。",
  icon: "✦",
};

export default project;
