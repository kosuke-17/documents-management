import type { ProductFile } from "../../src/schema";

// サンプルプロダクト。SpecVault をクローンしてすぐ動作確認できるよう、
// 個人情報を含まない架空のアプリを 1 件だけ同梱している。
// 自分の仕様書は specs/<your-product>/ に追加すれば自動で読み込まれる
// （aurora 以外の specs/ 配下は .gitignore で公開対象から除外している）。
const product: ProductFile = {
  id: "aurora",
  name: "Aurora",
  description: "サンプル用の架空 BtoC アプリ。SpecVault の表示デモを兼ねたプレースホルダー。",
  icon: "✦",
};

export default product;
