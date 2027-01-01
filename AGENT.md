# 2026 Work & Content Review Landing Site

## Purpose

2026年の仕事・研究・展示・登壇・教育・撮影・コミュニティ活動を、1月から12月へスクロールしながら追体験できるリッチなレスポンシブ・ランディングサイトとして構成する。

このサイトは単なる実績一覧ではなく、AI、ロボティック・フォトグラフィー、教育、展示、コミュニティ、写真撮影という複数の活動が、1年を通してどのように連鎖したかを見せる「動く年次アーカイブ」にする。

デザイン案の比較・採用方針は `outputs/design-variations.md` にまとめる。現時点では、`inspiration-editorial-timeline` を基盤にした Variation A を基本構造とする。

## Core experience

- ファーストビューで「2026」を強く印象づけ、静止画ではなく時間が動き出す感覚をつくる。
- 月ごとのタイムラインを縦に追いながら、重要イベントでは写真・動画・短いコメントを大きく見せる。
- すべてのイベントを同じ強さで並べず、作品・研究・場づくり・教育・撮影の流れが見えるようにリズムをつける。
- スクロールに応じて、年・月・カテゴリ・画像・短文が連動する。ただし、情報が読めなくなるほどの演出は避ける。
- デスクトップでは大胆な余白と横方向のモーションを使い、モバイルでは縦の読書体験を優先する。

## Source timeline

### 01 / January

- Creative AI Meetup 登壇 @ IDEALondon

### 02 / February

- Exhibition and Panel「Struggle of Seeds」@ arebyte Digital Art Centre
- CHI論文インタビュー「Artists on a Decade of AI Evolution」
- Interview with photographers @ UAL, Stratford
- 帰国

### 03 / March

- 劇団MIRISE 宮崎県新富町 訪問

### 04 / April

- 「ロンドン芸術大学で学んだAIのための創作と映像表現の未来」報告会 @ SCO
- 富士山麓AIハッカソン @ SANU 2nd Home 河口湖2nd

### 05 / May

- 京都精華大学メディア表現学部 メディア表現 特別講義

### 06 / June

- CVPR Art Gallery「Without Tattoo」
- ICSR「Robotic Selfie: Robotic Photography and its social implications」発表

### 07 / July

- SIGGRAPH「Struggle of Seeds: Robotic Photography as a Performative Agent」発表
- Creative AI Meetup 開催 with 川田十夢さん
- 「なぜ今、怖いに惹かれるのか」by NOTHING NEW and CASTO

### 08 / August

- 東京国際工科専門職大学 特別講義

### 09 / September

- 社内 Pollinator 就任

### 10 / October

- T3 Photo Festival Tokyo 2026 展示 with アクセンチュア芸術部

### 11 / November

- アジアデジタルアート大賞展 FUKUOKA 入賞「Struggle of Seeds」
- Be my Girl ONE MAN LIVE 2026『END READY』@ LINE CUBE SHIBUYA 撮影

### 12 / December

- SEC IDEA FES 2026 開催・実行委員長
- ACCV「Pose Mutation: Target-Pose-Free Consistent Pose Exploration for Portrait Generation」発表

## Suggested information architecture

1. **Opening / 2026**
   - 大きな年号、短いイントロ、スクロールを促す控えめなインジケーター。
   - 例: `A year of making, moving, and meeting.`
2. **Year map**
   - 12か月を小さなナビゲーションとして表示。現在位置を常にわかるようにする。
3. **Timeline chapters**
   - 月ごとに、イベントカードと章タイトルを配置。
   - 月の切り替わりは背景色・タイポグラフィ・モーションの変化で伝える。
4. **Feature stories**
   - 「Struggle of Seeds」「Robotic Selfie」「Without Tattoo」「Pose Mutation」などの核となる活動を、写真・動画・コメント付きで大きく展開。
5. **Threads / connections**
   - AI、Photography、Research、Education、Community、Performance のタグで、時系列を横断する関係性を見せる。
6. **Closing / carry forward**
   - 2026年の活動を短くまとめ、次の制作・研究への余韻を残す。

## Visual direction

- Editorial portfolio × experimental digital archive × contemporary art festival。
- 余白のあるグリッド、巨大な年号、細い罫線、タイムコード、注釈のような小さなラベルを使う。
- 写真は均一なサムネイルではなく、縦長・横長・フルブリード・小窓を混ぜて編集する。
- 色は、ベースを黒 / オフホワイトのどちらかに定め、月やカテゴリに応じて蛍光イエロー、酸性グリーン、コバルトブルー、インターナショナルオレンジなどをアクセントとして使う。
- 画像上のテキストは最小限にし、実際のイベント名・場所・コメントはHTMLテキストで管理する。
- 生成画像は最終素材ではなく、レイアウト・ムード・モーション設計のインスピレーションまたは仮素材として扱う。

## Motion direction

- ページ全体は `scroll-driven` な体験を基本にするが、スクロールを奪う強制的な横スクロールは避ける。
- 章タイトルは軽いパララックス、画像はクリップマスクやゆっくりしたスケール変化、月の切り替えはフェードとスライドで表現する。
- 研究・展示などのキーノートは、スクロール中に一度だけ大きく展開する。
- 動画は自動再生する場合も無音・低負荷・`playsinline` とし、ポスター画像と再生 / 停止操作を必ず用意する。
- `prefers-reduced-motion: reduce` では、パララックス・自動再生・大きな変形を停止し、通常の縦スクロールに切り替える。
- 初期表示を軽く保つため、画像・動画は遅延読み込みし、スクロール連動処理は `requestAnimationFrame` や CSS animation を優先する。

## Responsive behavior

- Desktop: 12カラム程度の編集グリッド。左側に固定気味の年月表示、右側にメディアと本文。
- Tablet: グリッドを簡略化し、固定要素を減らす。画像と本文の重なりは控えめにする。
- Mobile: 1カラムの縦タイムライン。月ナビは横スクロール可能な小型バーにする。本文の最小文字サイズを確保する。
- タップ領域は十分な大きさにし、ホバー依存の情報は作らない。
- 画像のアスペクト比を意図的に活かしつつ、`object-fit` と焦点位置をイベントごとに設定する。

## Content and data model

イベント情報はコンポーネントにハードコードせず、次のようなデータ構造で管理する。

ユーザー提供の画像は `outputs/site-assets/2026/` に保存し、同ディレクトリの `timeline-media.json` を表示用のデータソースとする。`timeline[].events[].media` に書かれたasset idを `assets[].id` に解決して表示することで、同じ作品画像を複数月の関連イベントへ自動で結びつけられる。画像の紐付けが推定段階のものは `reviewNeeded: true` としている。

```ts
type TimelineEvent = {
  month: string;
  dateLabel?: string;
  title: string;
  location?: string;
  category: "art" | "research" | "education" | "community" | "photo" | "performance";
  summary?: string;
  comment?: string;
  media?: { type: "image" | "video"; src: string; alt: string; poster?: string }[];
  featured?: boolean;
};
```

- 日本語と英語の固有名詞は原文を尊重する。
- 場所・共同制作者・受賞 / 発表情報は省略しない。
- 実写真・動画が未提供の場合は、生成画像を実績写真のように誤認させない。`placeholder` として明示する。
- コメントは本人の視点で、イベントの説明だけでなく「何が変わったか」「次につながったか」を短く書く。

## Accessibility and quality bar

- すべての画像に内容を説明する `alt` を付ける。装飾画像は空の `alt` にする。
- キーボード操作、フォーカス表示、十分なコントラスト、動画の停止操作を実装する。
- セマンティックな見出し階層を使い、月・イベント・フィーチャーの構造をスクリーンリーダーでも追えるようにする。
- アニメーションがなくても、全イベントとコメントを読み進められること。
- 主要ブラウザのデスクトップ / モバイル幅で、文字切れ・横スクロール・CLS・読み込み負荷を確認する。

## Implementation notes

- まず、実際の写真・動画が入る前提で、仮素材でも成立するレイアウトを作る。
- スクロール演出は、コンテンツの意味と対応づける。視線を奪うだけのエフェクトは追加しない。
- UIのラベルやメタ情報は、作品タイトルより一段小さく、しかし読めるコントラストを保つ。
- 章ごとに背景色を変える場合も、サイト全体のブランド感が壊れないようアクセントカラーは限定する。
- 生成したインスピレーション画像は `outputs/` に保存し、実装に使用する場合は著作権・肖像・権利確認済みの素材へ置き換える。

## Definition of done

- 12か月をすべて閲覧できる。
- 主要イベントに写真 / 動画の枠と本人コメントを追加できる。
- デスクトップとモバイルで、スクロール体験とタイポグラフィが破綻しない。
- reduced motion でも完全な情報アクセスができる。
- 画像と動画の遅延読み込み、キーボード操作、alt、フォーカス状態を確認済み。
- 最後までスクロールしたときに、2026年の活動の「流れ」と次への余韻が残る。
