# 本質的「遊び」の思考ノート — 試遊版ポータル

ZIPを右クリックして「すべて展開」を選び、展開先の `portfolio-playtest-portal` フォルダ内にある `index.html` をブラウザで開くと一覧ページを確認できます。ZIPの中から直接 `index.html` を開くと、スタイルや作品情報が読み込まれない場合があります。依存ライブラリやビルドは不要です。

## 作品の掲載情報を編集する

`games.config.js` を UTF-8 のまま編集します。配列の順番が一覧の表示順になります。値は引用符の内側を書き換え、行末のカンマは残してください。

| 項目 | 入力する内容 |
| --- | --- |
| `number` | テーマ番号。例 `"01"` |
| `title` | 作品名 |
| `reading` | 作品名の読み仮名。省略する場合は `""` |
| `theme` | 企画テーマ |
| `concept` | 一言コンセプト |
| `environment` | 操作環境・入力方法 |
| `screenshot` | ポータルの `images` フォルダに画像を置き、例のように指定します。例 `"./images/lolo.webp"` |
| `screenshotAlt` | スクリーンショットの内容を短く説明する文。空欄なら作品名を使います |
| `playUrl` | 各ゲームの GitHub Pages 公開 URL。例 `"https://YOUR-NAME.github.io/YOUR-GAME/"` |

初期状態では画像と公開URLを空欄にしています。画像が空欄なら「スクリーンショット準備中」、URLが空欄なら「公開準備中」が表示されます。有効な HTTPS の公開URLを登録すると、「試遊する」リンクが別タブで開きます。GitHub Pages のカスタムドメインにも対応します。Theme 02 のテーマとコンセプトは仮文です。公開前に各作品の表記と操作環境を確認してください。

## GitHub Pages で公開する

1. ポータル専用の GitHub リポジトリに、このフォルダの中身を置きます。`index.html` と `.nojekyll` がリポジトリの直下に来るようにしてください。
2. リポジトリの **Settings > Pages** で、**Source** を **Deploy from a branch** にします。
3. 公開するブランチ（例 `main`）と **/(root)** を選んで **Save** を押します。
4. 公開後、ポータルの URL を開き、登録した各作品のリンクを確認します。

[GitHub Pages の公開元の設定](https://docs.github.com/ja/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages)
