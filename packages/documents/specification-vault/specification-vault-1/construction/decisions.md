# 判断記録: 統合Webアプリ基盤

```mermaid
flowchart TD
  D1[DEC-01 機能1はshellに限定] --> D2[DEC-02 pathname dispatchを維持]
  D2 --> D3[DEC-03 単一hostで提供]
  D3 --> D4[DEC-04 内部機能は後続へ分離]
```

この図は、最初の機能を小さな統合shellとして固定し、現行のpathname分岐と単一hostを維持したうえで、Specification/TestCase双方の内部機能を後続へ送る判断順を示す。

## `SPECVAULT-01-DEC-01`: 機能1を統合shellに限定する

- Status: Accepted
- 判断: React mount、BrowserRouter、トップレベルdispatch、単一アプリのscriptsだけを機能1に含める。
- 理由: 2つのアプリが同じWeb入口で動くための最小構成であり、内部機能を含めず独立して境界を説明できる。

## `SPECVAULT-01-DEC-02`: pathnameによるdispatchを維持する

- Status: Accepted
- 判断: `pathname === "/testcase" || pathname.startsWith("/testcase/")`ならTestCaseApp、それ以外はSpecificationAppとする現行方式を維持する。
- 理由: 追加のroute定義を導入せず、現在のトップレベル責務を最小の条件で表現できる。

## `SPECVAULT-01-DEC-03`: 開発・プレビューを単一hostで提供する

- Status: Accepted
- 判断: SpecificationAppとTestCaseAppを別サーバーへ分割せず、`127.0.0.1:5173`の同一Webアプリで提供する。
- 理由: build成果物とブラウザ履歴を共有し、入口ごとの起動手順やport管理を増やさない。

## `SPECVAULT-01-DEC-04`: 各アプリの内部機能を後続へ分ける

- Status: Accepted
- 判断: 一覧、検索、文書表示、Gherkin、実行履歴などは機能1に含めず、Specification側・TestCase側の後続機能として個別に文書化する。
- 理由: shellの受け入れ条件へ内部挙動を混ぜると、1機能ずつ独立判定する境界が崩れる。
