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
| `video` | `videos/` 内のMP4の相対パス。例 `"./videos/theme01.mp4"`。空欄ならスクリーンショットを表示します |
| `videoPoster` | 再生前に表示する画像の相対パス。例 `"./images/theme01-poster.jpg"`。空欄ならスクリーンショットを使います |
| `playUrl` | 各ゲームの GitHub Pages 公開 URL。例 `"https://YOUR-NAME.github.io/YOUR-GAME/"` |

動画は「動画を再生」を押すと、カード内でミュート状態からループ再生します。プレイヤーの一時停止ボタンで止められます。別作品の動画を再生すると、先に再生していた動画はその位置で一時停止します。

動画と画像が両方空欄なら「スクリーンショット準備中」、公開URLが空欄なら「公開準備中」が表示されます。有効な HTTPS の公開URLを登録すると「試遊する」リンクが別タブで開きます。GitHub Pages では、動画・画像のパスを `index.html` 基準の相対パスにし、ファイル名の大文字・小文字も一致させてください。

## GitHub Pages で公開する

1. ポータル専用の GitHub リポジトリに、このフォルダの中身を置きます。`index.html` と `.nojekyll` がリポジトリの直下に来るようにしてください。
2. リポジトリの **Settings > Pages** で、**Source** を **Deploy from a branch** にします。
3. 公開するブランチ（例 `main`）と **/(root)** を選んで **Save** を押します。
4. 公開後、ポータルの URL を開き、登録した各作品のリンクを確認します。

[GitHub Pages の公開元の設定](https://docs.github.com/ja/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages)
