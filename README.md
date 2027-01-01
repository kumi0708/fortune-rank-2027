# 2027年 運勢ランキング診断（統合版）

[▶ Webアプリを開く](https://kumi0708.github.io/fortune-rank-2027/) · [English](README.en.md)

2種類の2027年占いランキングを **1つのWebアプリ・1つのリポジトリ** にまとめました。最初の画面で情報源を選びます。

| 診断 | 組み合わせ | 入力 |
| :--- | ---: | :--- |
| [テレビ番組版](https://kumi0708.github.io/fortune-rank-2027/tv/)・上田と女が吠える夜 | 144通り | 生年月日 |
| [モデルプレス版](https://kumi0708.github.io/fortune-rank-2027/modelpress/) | 576通り | 生年月日＋血液型（不明にも対応） |

![統合版アーキテクチャ](docs/integration-flow.svg)

## 使い方
1. トップ画面で診断タイプを選ぶ。
2. 生年月日を入力。モデルプレス版の場合は血液型も選ぶ。
3. 順位結果を確認。Xの共有ボタンで結果を共有できます。生年月日は共有されません。
4. 「診断を選ぶ」でトップに戻れるほか、もう一方の診断へ直接切り替えできます。

## 実際の画面

テレビ番組版（統合前の診断画面・現在は上部に切替ナビを追加）

![テレビ番組版PC](docs/desktop.jpg)

<img src="docs/mobile.jpg" width="320" alt="テレビ番組版スマホ">

モデルプレス版（統合前の診断画面・現在は上部に切替ナビを追加）

![モデルプレス版PC](docs/modelpress/desktop.jpg)

<img src="docs/modelpress/mobile.jpg" width="320" alt="モデルプレス版スマホ">

## データ処理と技術

![テレビ番組版の処理](docs/flow.svg)

![モデルプレス版の処理](docs/modelpress/data-flow.svg)

- HTML/CSS/JavaScriptの静的アプリ。API、ビルド、ログインは不要。GitHub Pagesで公開。
- 西暦から干支を剰余演算で、月日から星座を一般的な固定境界で算出。テレビ番組版は12×12の順位行列、モデルプレス版は12×12×4の数値配列を参照します。
- 各順位は発表元の表を参照。モデルプレス版の血液型不明時は4種類の順位を返します。
- 入力は端末内で処理し、保存・外部送信を行いません。Xへの共有時には順位（番組版は干支・星座も）と該当診断のURLを使います。
- UI設計： [Anime Design Skills](https://github.com/TakuroFukamizu/anime-design-skills) 参考のオリジナルコンソール。

## 実行・テスト
```sh
python3 -m http.server 8000
# http://localhost:8000
node test.js
```
- テレビ番組版：144順位すべての一意性、星座の境界日、うるう年、無効日付、サンプル順位。
- モデルプレス版：1,785件のロジックアサーション（576順位を検証）。公式記事HTMLの手元のコピーで再検証する場合は `python3 modelpress/tools/convert.py source.html`。
- [統合版ブラウザ検証](https://kumi0708.github.io/fortune-rank-2027/tools/ui-smoke.html) は320/390/1360pxでトップと両診断の挙動を検査します。公開ブラウザで **75項目合格・0失敗**（320/390/1360px、順位・血液型不明・切替・共有先・横スクロールなど）。個別版のテストも `tv/tools/ui-smoke.html` と `modelpress/tests/ui-smoke.html` に保存。

## 出典・注意事項
- テレビ番組版：[上田と女が吠える夜【公式】2027年投稿](https://x.com/hoeruyoru_ntv/status/2138830067690074253)（提供された3枚の画像を2027-01-01に照合）
- モデルプレス版：[公式記事](https://mdpr.jp/column/detail/4902668)（2027-01-01 00:00 JST公開・同日確認）・[公式X投稿](https://x.com/modelpress/status/2138651414897332633)
- 上記の公式サービス・提携・公認ではありません。元の画像、記事本文、写真、ロゴは再配布していません。順位情報の帰属は発表元です。
- 日本の一般的な西暦年（元日切替）・固定星座境界による簡易判定です。境界日は占術により異なる場合があります。科学的な予測ではなく娯楽です。

旧モデルプレス版はこのリポジトリに統合されました。旧URLは引き続き新しい診断へ案内します。
