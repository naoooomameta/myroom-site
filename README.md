# まいるーむ 公式サイト

女性講師専門のオンライン学習塾「まいるーむ」の公式サイト（静的HTML）。

- `index.html` … サイト本体（CSS/JSも同梱の単一ファイル）
- `img/` … 写真（現在はAI生成の仮画像。実写に差し替え予定）
- Netlify に GitHub 連携で自動デプロイ（main に push すると公開に反映）

## 編集のしかた（Claude Code）
```
git clone https://github.com/naoooomameta/myroom-site
cd myroom-site
# index.html を編集して
git commit -am "..." && git push
```

## 公開前の差し替え箇所
- LINE公式アカウントURL（`lin.ee/XXXXXXX`）
- 塾長名・講師プロフィール・写真
- お知らせの日付・生徒の声
- フォーム送信先（Netlify Forms を使う場合は `<form>` に `netlify` 属性を追加）
- 料金の確定値

## Meta広告用LP（/lp/）
- `lp/index.html` … Meta広告（Instagram）用の無料体験LP（noindex）。画像は `lp/img/`
- `lp/thanks/index.html` … 申込み完了ページ（Leadイベントはここで発火）
- `lp/tracking.js` … `META_PIXEL_ID` に**まいるーむ専用**のピクセルIDを入れると PageView／Lead が有効になる
- フォームは Netlify Forms（フォーム名 `trial`）。UTM・fbclid を隠し項目で一緒に保存
- 公開前の差し替え：キャンペーン期限［○月○日］、先着［○］名、料金確定値
