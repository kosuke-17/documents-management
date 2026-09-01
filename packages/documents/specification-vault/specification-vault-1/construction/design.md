# 設計: 統合Webアプリ基盤

```mermaid
flowchart LR
  DOM[index.html #root] --> MAIN[src/main.tsx]
  MAIN --> BR[BrowserRouter]
  BR --> AR[AppRouter]
  AR -->|/testcase または /testcase/*| TC[TestCaseApp]
  AR -->|その他| SP[SpecificationApp]
  PKG[package.json scripts] --> MAIN
  PKG --> HOST[127.0.0.1:5173]
```

この図は、DOMのrootからReactを起動してBrowserRouterの下へAppRouterを置き、pathnameだけで2つのアプリへ分岐する構造を示す。package scriptsは同じアプリをport 5173で開発・ビルド・プレビューする入口である。

## コンポーネント責務

| Design ID             | traces                                      | 対象                                         | 責務                                                                          |
| --------------------- | ------------------------------------------- | -------------------------------------------- | ----------------------------------------------------------------------------- |
| `SPECVAULT-01-DES-01` | `SPECVAULT-01-REQ-01`                       | `apps/specification-vault/src/main.tsx`      | `#root`へReactをmountし、StrictModeとBrowserRouterでAppRouterを包む           |
| `SPECVAULT-01-DES-02` | `SPECVAULT-01-REQ-02` `SPECVAULT-01-REQ-03` | `apps/specification-vault/src/AppRouter.tsx` | pathnameが`/testcase`配下かを判定し、2つのアプリのどちらか一方を返す          |
| `SPECVAULT-01-DES-03` | `SPECVAULT-01-REQ-04`                       | `apps/specification-vault/package.json`      | dev・build・previewを単一アプリとして定義し、dev/previewをport 5173で提供する |

## 制御フロー

1. `main.tsx`がDOMの`#root`へReact treeをmountする。
2. `BrowserRouter`が現在のlocationをAppRouterへ提供する。
3. AppRouterはpathnameが`/testcase`と一致するか、`/testcase/`で始まるかを判定する。
4. 条件が真ならTestCaseApp、偽ならSpecificationAppを描画する。
5. devとpreviewは`127.0.0.1:5173`を使い、buildは同じアプリを`tsc -b`後に生成する。

## 境界と失敗条件

- この機能はトップレベルshellとdispatchだけを扱い、各アプリ内部の画面・状態・データ読込を扱わない。
- `#root`が存在しないHTMLは起動契約違反であり、このshell内で代替DOMを生成しない。
- `/testcase-other`は`/testcase/`で始まらないためSpecificationAppへ進む。
- port 5173が使用中の場合は`--strictPort`により別portへ黙って切り替えず失敗する。
