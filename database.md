# 訪問看護教育サービスの計測とデータ

## 公開情報

公開コンテンツは [content/site.json](content/site.json) に保存し、[JSON Schema](content/site.schema.json) とビルド時の照合で確認する。固定のサービスIDは `wellbe_homecare`。開催回、主催者、掲載許諾済みの匿名抜粋、アセット、二つの受付を管理する。

開催回のIDは日時と切り離す。延期・中止は開催担当が確認して更新する。参加者の声の確認用抜粋は `.tmp/content/review-voices.json` で扱い、公開用の出力には承認済みのものを使う。未承認の素材・申込原票・照合キーなどは、アクセスを制限した運営側で管理する。

## Web計測

| 項目 | 定義 |
| --- | --- |
| `page_view` | 配備済みLPで、同意後にページごとに1回送信 |
| `wellbe_study_register_click` | 同意後の有効な勉強会参加ボタンの押下ごとに1回。`target_type=lecture_registration` と対象回の `occurrence_id` を添える |
| 個人向け `/wellbe/study/` | `lp_slug=wellbe-study`、`cta_id=wellbe_study_next_register`、`cta_loc=hero` または `guide` |
| 事業所向け `/wellbe/` から個人参加 | `lp_slug=wellbe`、`cta_id=wellbe_next_register`、`cta_loc=next` |
| 導入相談 | `cta_id=wellbe_consult`、`target_type=consultation_form`。位置は `hero`、`education`、`final`。現行の公開設定では計測ラベルがなく `lp_cta_click` は送らない。相談件数は専用窓口で確認する |

`page_type=lp` と上記の正規パス・スラッグを使う。送信先のURLからはホストと、`/forms/` または `/` で表した大分類だけを伝える。query、hash、フォームID、referrer、入力値、人物・事業所のIDを送信しない。独自のセッションIDやUTM保存は使わない。

公開モード・正規ホスト・有効な計測ID・同意が揃ったLPでタグを読み込み、撤回後のイベント送信を停止する。確認版のIDは空にし、ローカルとプレビューではタグを読み込まない。HP共通の計測と同時に動かさず、既存HPの `line_join_click` とGA4設定は継続する。`occurrence_id` のカスタム定義や他の自動収集機能は運営が実接続前に確認する。

## 集計

HP側の `docs/ga4-custom-definitions.md` と `docs/analytics-kpi.md` を併読する。サイトの同意キーは `wellbe_analytics_consent_v2`。HPからの `internal_lp_click` は移動元で計測し、LPで再送しない。既存HPの `line_join_click` でWell beのオープンチャット参加を数えない。

両LPの勉強会用フォームは共通で、指定の公開フォームに限り任意の受付経路を「ホームページから」と事前入力する。最初に知ったきっかけは回答者が選ぶ。受付経路は変更でき、転送もあり得る。フォーム変更時に項目IDを流用しない。受付経路がホームページでフォーム側の匿名計測にも同意した新規回答が、HP側の `wellbe_lp_registration_submit` の対象。送信トリガーの稼働・実受信は運営側で別途照合する。個人向けLPだけの回答数や個別の遷移率は算出できない。

- 導入相談の受付件数は、専用の窓口で有効と確認した申込を1送信1件として日別に集計する。利用開始事業所数は、運営台帳で利用を確認した事業所を対象期間内で重複排除する。
- 回覧用PDFの閲覧、紹介文の表示とコピーは参加登録に含めない。紹介文とQRはパラメータを付けず個人向けLPを案内する。
- 参加登録のクリック率は、LPを閲覧したGA4セッションのうち同一セッション内で対象ボタンを押したセッション数を分子、そのLPを閲覧したセッション数を分母とする。両方のボタンを押しても1セッション。申込、入室、実受講はそれぞれ別集計とする。
- 個人登録は登録窓口で開催回別に、有効参加はZoom等の運営データで開催回別に確認する。既存HPの10分・28日の定義は継続し、新定義を採用する場合は指標IDと定義版を用意する。
- GA4、相談・登録、Zoomの個人を結合しない。欠測・未接続・観察未了・分母0はNULLと理由を示す。数値には対象期間、データ終端、定義版、更新時刻を付ける。

現行実装は公開コンテンツと同意・タグの境界まで。受付サービス・参加記録・GA4の運営接続は設定後に運営元の集計と照合する。
