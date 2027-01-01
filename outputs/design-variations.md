# 2026 Landing Site — Design Variations

`inspiration-editorial-timeline` をベースに、エディトリアルな年次アーカイブ感を残しながら、Base44系の「編集しやすい構造」「ギャラリー中心」「レスポンシブな一体設計」を取り入れる。

## Shared design language

- ベースはオフホワイト、黒、細い罫線、大きな `2026`。
- UIのアクセントにオレンジとブルーを使用する。作品の写真や動画を主役にし、色はナビゲーションと状態表示に限定する。
- Timelineのデータと画像は `outputs/site-assets/2026/timeline-media.json` から読み込む。
- 画像はサムネイル、横長のfeature、フルスクリーンギャラリーの3段階で再利用できるようにする。
- モバイルでは横スクロールを必須にせず、同じ情報を縦方向に読めるようにする。

## Variation A — Editorial Rail / recommended

現在の `inspiration-editorial-timeline` を最も忠実に発展させる案。

### Layout

- 左側に固定気味の年月レール。
- 右側に月のイベント、写真、コメントを配置。
- 重要なイベントだけ、写真を大きくしてフルブリードに近づける。
- 画面右端に細い進捗インジケーターを置き、現在の月と年内の位置を示す。

### Scroll behavior

1. `2026` は静止したまま、背後の写真だけが低速で動く。
2. 月の境界でレールのオレンジのノッチが移動する。
3. 画像は `clip-path: inset()` で開き、コメントは画像より少し遅れて現れる。
4. `Struggle of Seeds` の月では、同じ作品の画像が小窓から大きな作品ギャラリーへ展開する。
5. 月の終わりで次月のラベルが一度だけ横から入る。

### Best for

12か月の流れを最も明確に見せたい場合。今回の目的に最も合う第一候補。

## Variation B — Builder Archive / Base44 influence

Base44の編集しやすいテンプレート感と、作品アーカイブを組み合わせる案。

### Layout

- ヘッダーに `YEAR / WORK / RESEARCH / IMAGE / COMMUNITY` のフィルター。
- イベントをカードとして並べるが、カードは角丸を最小限にし、編集誌の罫線と番号を残す。
- カードをクリックすると、同じページ内でフルスクリーンの作品スライドショーが開く。
- `featured` なイベントは、一覧のカードではなくページ幅いっぱいの特集枠に昇格する。

### Scroll behavior

1. フィルターを切り替えると、該当カテゴリのカードだけが軽く並び替わる。
2. カードに入ると画像が拡大し、詳細ビューの位置へシームレスに移動する。
3. 詳細ビューでは、画像・コメント・場所・関連イベントを左右に配置する。
4. スライドショーの進捗を、ページ下部の薄いバーで表示する。

### Best for

後からイベントや画像を増やす運用を重視する場合。Base44的な「内容を差し替えやすい構造」を最も強く取り入れられる。

## Variation C — Pinned Case Study / motion first

作品や研究のストーリーを、スクロールで一つずつ体験させる案。

### Layout

- Timeline上のキーノートを、`Struggle of Seeds`、`Without Tattoo`、`Pose Mutation` の3つに絞る。
- 各キーノートは、画面を固定したまま写真・動画・タイトル・コメントが入れ替わる。
- 月の小さなイベントは固定区間の前後に配置する。

### Scroll behavior

1. キーノートに到達すると、背景が一時的に黒へ変わる。
2. 3〜5枚の画像をスクロール量に同期して切り替える。
3. 画像の切り替えに合わせて、作品の問いや短いコメントを更新する。
4. 固定区間の最後で、次の月のTimelineへ解放する。

### Best for

作品の印象を強く残したい場合。`Struggle of Seeds` のロボットとパフォーマンス写真を主役にするなら有効。

## Variation D — Contact Sheet / quiet archive

ロンドンでの活動、研究、展示、教育を大量の記録として見せる案。

### Layout

- 画面全体をコンタクトシートのように扱い、小さな画像を多数配置。
- ホバーまたはフォーカスした画像だけが拡大し、イベント名・月・場所が表示される。
- 選択した画像は、右側のテキスト欄と同期する。

### Scroll behavior

1. 画像の列が月単位でゆっくり上へ流れる。
2. フォーカス画像だけが前面に出て、周囲が少し暗くなる。
3. 月の境界でコンタクトシートの列が切り替わる。
4. reduced motionでは、通常のグリッドと選択状態に切り替える。

### Best for

活動量の多さや、複数の場所・人・作品がつながった一年だったことを見せたい場合。

## Recommended combination

最終案は **Aを基本構造にして、Bの編集しやすいギャラリーと、Cのキーノート演出だけを追加**する。

- 通常の月：Variation A
- カテゴリ切り替えと作品ギャラリー：Variation B
- `Struggle of Seeds` / `Without Tattoo` / `Pose Mutation`：Variation C
- 画像一覧や年末の振り返り：Variation Dを小さく採用

これにより、ページ全体は読みやすいまま、重要作品だけリッチなスクロール演出にできる。すべての月を固定スクロールにすると操作負荷と実装負荷が高くなるため、キーノート以外は通常スクロール＋軽いrevealにする。

## Scroll animation reference patterns

| Pattern | 使いどころ | 実装イメージ |
|---|---|---|
| Scroll-scrub | 作品画像の切り替え、進捗線 | スクロール位置をTimelineのprogressに変換 |
| Pinned chapter | 3つのキーノート | セクションを固定し、画像と文を順番に更新 |
| Clip reveal | 月の最初の画像 | `clip-path` と opacity を短く同期 |
| Editorial parallax | 年号、背景写真、注釈 | 速度差を小さく設定し、奥行きだけ出す |
| Horizontal lookbook | 作品ギャラリー | desktopのみ。mobileでは縦のスライドショーに変更 |
| Drawn spine | Timelineレール | scroll progressに合わせて線を伸ばす |

## Motion rules

- 見出し本文は基本的に大きく動かさず、画像と補助情報を動かす。
- 1つのスクロール区間で同時に動かす要素は最大3種類までにする。
- 画像の移動距離は大きくしすぎず、読みやすさを優先する。
- モバイルでは `pin` の時間を短くし、自然な縦スクロールを保つ。
- `prefers-reduced-motion: reduce` では、画像のopacityと通常の表示順だけを残す。

## Suggested implementation order

1. Timeline JSONから12か月とイベントを描画。
2. Variation Aの月レールと画像revealを実装。
3. `featured` イベントだけをピン留めするキーノートに昇格。
4. 作品ギャラリーとカテゴリフィルターを追加。
5. mobile / reduced motion / lazy loadingを確認。
6. 最後に小さなparallaxと色変化を足す。
