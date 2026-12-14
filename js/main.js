const translations = {
  ja: {
    contactSubtitle: "お問い合わせ",
    contactIntro: "プロジェクトのご相談、採用、技術協業については、下のフォームで概要をお知らせください。",
    contactDirect: "直接連絡する",
    contactWrite: "入力",
    contactReview: "確認",
    contactSend: "メールで送信",
    contactFormHeading: "お問い合わせフォーム",
    contactRequired: "* は必須項目です。",
    inquiryTopic: "お問い合わせ項目",
    inquiryChoose: "項目を選択",
    inquiryProject: "プロジェクト・技術相談",
    inquiryCareer: "採用・仕事のご相談",
    inquiryOther: "その他",
    inquiryName: "お名前",
    inquiryCompany: "会社名",
    inquiryEmail: "メールアドレス",
    inquiryMessage: "お問い合わせ内容",
    inquiryConsent: "次の方針を確認しました。",
    inquiryReview: "お問い合わせ内容を確認",
    inquiryDelivery: "メールアプリで下書きを開き、内容を確認して送信してください。",
    inquiryEdit: "修正する",
    inquiryCompose: "メールアプリを開く",
    privacyTitle: "プライバシーポリシー",
    privacyDate: "最終更新日：2026年12月14日",
    privacySection1: "サイトへのアクセス",
    privacySection1Text: "このポートフォリオは Che-Ting Kuo が運営しています。GitHub Pages でホストし、Cloudflare を経由して配信しています。これらの提供元は、配信とセキュリティのために接続情報を処理します。GitHub Pages はセキュリティ目的で訪問者の IP アドレスを記録します。詳細は各提供元の方針をご覧ください。",
    privacySection2: "ブラウザ内の保存",
    privacySection2Text: "選択した言語は、お使いのブラウザのローカルストレージに保存します。ブラウザ設定からこのサイトのデータを消去できます。このサイトのコードでは、追跡用 Cookie、広告トラッカー、アクセス解析スクリプトを使用していません。",
    privacySection3: "メールと外部リンク",
    privacySection3Text: "お問い合わせページのメールリンクは、お使いのメールアプリを開きます。メールをいただいた場合は、ご提供いただいた連絡先と内容を、回答やその後のやり取りに使用します。LinkedIn、GitHub、プロジェクトサイトなどの外部リンク先には、それぞれのプライバシーポリシーが適用されます。",
    privacySection4: "お問い合わせ",
    privacySection4Text: "この方針や、ご提供いただいた情報についてのご質問は、お問い合わせページのメールリンクからご連絡ください。",
    profileSubtitle: "プロフィール",
    pauseCoverMotion: "作品画像の動きを一時停止",
    profileRole: "シニアソフトウェアエンジニア／ソリューションアーキテクト",
    bio: "台湾を拠点とするエンジニア、Che-Ting Kuo です。10年以上にわたり、ソフトウェア開発と企業向け技術コンサルティングに携わってきました。業務の流れを、その背後にあるシステムやデータにつなぐ AI アプリケーション、バックエンド基盤、クラウドアーキテクチャを手がけています。",
    profileBioCurrent: "EdgeNext APAC では、エッジクラウドや CDN の選定、LLM 統合の計画、技術提案から概念実証、導入までを支援しています。こうした構成を支えるマルチテナントサービスやイベント処理など、ソフトウェアの実装にも携わります。",
    profileFocus: "取り組んでいること",
    profileAI: "AI 活用",
    profileAIText: "VextApp では、モデルと企業データ、業務ツールをつなぐ設定可能な LangChain ワークフローを構築しました。ATP Token では、テキスト、埋め込み、画像、音声、動画の統合に携わりました。北門の沿岸観測施設では、映像に鳥の識別結果を重ね、3言語のナレーションを順に流すリアルタイム画面を開発しました。",
    profileBackend: "バックエンドとデータ基盤",
    profileBackendText: "アプリケーション API、SaaS 連携、ストリーミングデータを扱います。mlytics では、毎分50万件以上のログを処理する Kafka と Spark の基盤を構築しました。Vext では SaaS 連携の OAuth 2.0 認可を実装し、Cloud Run と Cloud Functions にマルチテナントサービスを展開しました。",
    profileCloud: "クラウドとソリューション設計",
    profileCloudText: "マルチクラウド展開、CDN 評価、顧客への技術支援を担当してきました。Foxconn 向けには、中国で5万人の同時視聴を支えるライブ配信アーキテクチャを設計しました。EdgeNext では約3 Gbps のトラフィックを扱う企業の接続性と防御対策の評価を支援し、契約締結につなげました。",
    profileBackground: "技術的な背景",
    profileTools: "ツールとプラットフォーム",
    profileToolsText: "サーバーサイド開発には Python、FastAPI、Django、Elixir、AI ワークフローには LangChain とモデル API を使用します。ストリーム処理には Kafka と Spark、クラウド展開には AWS、Google Cloud、Azure を活用しています。",
    profileEducation: "学歴と継続学習",
    profileEducationText: "Arizona State University でコンピューター工学の修士号（Master of Engineering）を取得しました。ITIL 4 Foundation に加え、Anthropic の Claude Code in Action コースと Google の Gemini Educator 資格を通じて学習を続けています。",
    menu: "メニュー",
    closeMenu: "閉じる",
    portraitGust: "ポートレートのスタイルを切り替える",
    solutionsArchitecture: "ソリューション設計",
    edgeNextTitle: "EdgeNext APAC · エッジクラウドのコンサルティング",
    edgeNextMeta: "コンサルタント · フルタイム · 2023年3月〜現在 · 台湾からリモート勤務",
    edgeNextSection1: "企業向けエッジクラウドのコンサルティング",
    edgeNextSection1Text: "EdgeNext APAC では、企業顧客のエッジクラウド導入を支援し、技術要件に合わせたソリューションを設計しています。顧客の要望を整理し、技術評価やアーキテクチャ提案に落とし込みます。AI アプリケーションを導入する顧客には、アプリケーション要件をクラウド・エッジ基盤につなぐ LLM 統合ロードマップも策定しています。",
    edgeNextSection2: "技術評価",
    edgeNextSection2Text: "Akamai、Cloudflare、Fastly、Amazon CloudFront、CDNetworks などの CDN を比較評価し、顧客のプラットフォームと構成の選定を支援しています。約 3 Gbps のトラフィックを扱う顧客の案件では、接続性と DDoS／CC 対策の評価を支援し、概念実証から契約締結につなげました。",
    edgeNextSection3: "顧客支援と事業への貢献",
    edgeNextSection3Text: "年間300件以上の顧客案件を支援しています。これらの案件では、報告値でトライアルから有償契約への移行率が40〜50%で、APAC 地域売上の約3分の1に貢献しています。",
    deltaTitle: "Delta · LLM Wiki",
    deltaSection1: "資料から編纂する Wiki",
    deltaSection1Text: "Delta は基礎電気工学を学ぶための個人用 LLM Wiki です。動画の文字起こし、ウェブ資料、論文、リポジトリを取り込み、LLM で相互リンクのある Markdown ノートに編纂します。原資料、出典ノート、概念ページ、索引、質問から生まれた成果物は別々に保管し、動画ノートからはタイムスタンプ付きのリンクで元の解説に戻れます。",
    deltaSection2: "取り込み・編纂・検索・保守",
    deltaSection2Text: "取り込みと編纂の後、質問への回答や関連する成果物を保存して再利用できます。保守工程ではリンク切れ、孤立したノート、索引の欠落を調べ、編纂工程に結果を戻します。検索はリンク付き文書と全文検索を中心にし、ベクトルデータベースや埋め込み処理を必要としません。",
    deltaSection3: "リモートアシスタントからの利用",
    deltaSection3Text: "リモートのアシスタントは Model Context Protocol（MCP）を通して、読み取り専用の保管庫を検索したり、個別のノートを取得したりできます。接続時には簡単な利用ガイドと概念一覧を受け取ります。リモートアクセスには招待制の OAuth 認可を用い、検索リクエストのチェックと読み取り可能なノートの制限も設けています。",
    marketTitle: "AI マーケットインテリジェンス",
    marketSection1: "原文で確認した訴求点から始める",
    marketSection1Text: "このアプリケーションは、市場への働きかけの時期、連絡先、最初に試す地域を検討するチームを支援します。製品の訴求点を原文で確認し、確認済みの項目を外部動向の調査、企業候補の発掘、独立したスコアリング機能で共用します。各提案の根拠となる訴求点を元の資料までたどれます。",
    marketSection2: "商談のきっかけを見つける",
    marketSection2Text: "直近のニュースや規制の動きから、確認済みの訴求点の重要性を変える出来事を探します。排出基準の強化、水不足、新たな調達支援制度などは、顧客の優先順位を変え得ます。関連性のある出来事ごとに、顧客が直面する課題や商機を、営業担当者が会話で使える形に整理します。",
    marketSection3: "企業候補の発掘と絞り込み",
    marketSection3Text: "分析後は欧州9か国の公式企業登記情報を使い、見込み顧客、OEM パートナー、上流の供給業者、販売代理店を抽出します。関連事業が企業の主たる事業かどうかを順位付けに反映します。公式サイトまたは登記上の事業記述が確認できれば、モデルが製品との適合性を評価します。除外した企業も別のリストに保存して確認できるようにします。企業 URL の記載がない登記機関も多いため、適合性を判断できるのは十分な資料がある候補に限られます。",
    marketSection4: "市場と連絡先に優先順位を付ける",
    marketSection4Text: "候補リストの企業はワンクリックでスコアリング機能に送れます。原文で確認した同じ訴求点を使い、どの市場から試し、どの企業へ先に連絡するかを検討できます。登記の記述が少ない場合や事業内容が曖昧な場合は、人が根拠を確認し、結果をどの程度重視するか決められます。",
    vextAppTitle: "VextApp · 企業向け AI ワークフロー",
    vextAppSection1: "製品と担当範囲",
    vextAppSection1Text: "VextApp はクラウドネイティブな自動化プラットフォームです。2023年3月から2025年7月まで、EdgeNext APAC でのフルタイム勤務と並行して Vext Technologies でパートタイムのシニアソフトウェアエンジニアを務め、バックエンドと AI アプリケーション機能を開発しました。LangChain で社内 API、企業データ、外部ツールをつなぐワークフローを構築しました。",
    vextAppSection2: "ワークフローと外部連携",
    vextAppSection2Text: "モデルとパラメーターの設定、カスタムプロンプトテンプレート、関数呼び出し、ワークフローのオーケストレーションを実装しました。Google Drive、Notion、Snowflake、Slack、Discord、Microsoft Teams と接続し、既存のデータやコラボレーションツールをワークフローから利用できるようにしました。外部 SaaS との連携には OAuth 2.0 認可を使用しました。",
    vextAppSection3: "クラウド展開",
    vextAppSection3Text: "Google Cloud Run と Cloud Functions 上にマルチテナントサービスを設計・展開しました。バックエンドの実装には Python、FastAPI、Django、LangChain、REST API を使用しました。",
    citiTitle: "citisocial · EC レコメンドシステム",
    citiSection1: "キャンペーン管理",
    citiSection1Text: "2015年12月から2016年11月まで、citisocial で EC 向けソフトウェアを開発しました。Shopify SDK と連携する Django ベースのプラットフォームを構築し、キャンペーン管理を支援しました。",
    citiSection2: "レコメンド",
    citiSection2Text: "PredictionIO を使い、商品レコメンドエンジンを実装しました。報告された成果は、購入件数3%増、注文金額15%増です。購入の頻度と注文金額を別々の指標として確認しました。",
    citiSection3: "フロントエンドの性能改善",
    citiSection3Text: "フロントエンドを最適化し、ページの平均読み込み時間を30%短縮しました。Python、Django、Shopify SDK、PredictionIO を使い、キャンペーン運用、商品レコメンド、ストアフロントの性能改善に取り組みました。",
    mlyticsSection1: "プラットフォームと担当範囲",
    mlyticsSection1Text1: "mlytics ではソフトウェアアーキテクトとして、企業向けマルチ CDN 最適化・エッジ配信プラットフォームの設計と実装を担当しました。配信基盤、アプリケーションサービス、データ処理を組み合わせる環境で、バックエンドサービスの構築、複数クラウドへの展開設計、顧客への技術支援まで携わりました。半年で8つ以上のマイクロサービスを設計・提供し、企業向け Web アプリケーションを短期間で開発するための基盤を整えました。",
    mlyticsSection1Text2: "サービス開発とログ処理基盤は、同じ製品の異なる要件に対応していました。マイクロサービスはアプリケーション開発を支え、パイプラインは大量の運用データを扱いました。私は双方のワークロードを対象に、展開先を含むアーキテクチャ設計を担当しました。",
    mlyticsSection2: "リアルタイム分析",
    mlyticsSection2Text1: "ログ処理パイプラインは Apache Kafka と Apache Spark で構築しました。Kafka がログを取り込み、Spark がストリームを処理してリアルタイム分析につなげます。処理規模は毎分50万件以上です。取り込みと分析処理を分けることが設計上のポイントでした。この数字はログ処理基盤の処理量を示しており、後述する配信案件では同時視聴者数を指標としています。",
    mlyticsSection3: "マルチクラウドとライブ配信",
    mlyticsSection3Text1: "Microsoft Azure、AWS、Google Cloud、Tencent Cloud、Alibaba Cloud を対象に、冗長性と複数環境での展開を支える構成を設計しました。企業顧客向けのマルチ CDN 導入をリードし、オンボーディングから技術面の引き渡しまで担当しました。クラウドはサービスの稼働環境、CDN は利用者へのコンテンツ配信を担います。基盤全体の設計に加え、顧客が実際に導入する際の要件にも対応しました。",
    mlyticsSection3Text2: "個別の導入事例として、Foxconn の中国向けライブ配信プラットフォームを設計・提供しました。Google Cloud と AWS をまたぐルーティング、IoT デバイス管理、AI 機能を組み合わせ、5万人の同時視聴を支えるシステムです。配信経路だけでなく、デバイスや周辺ソフトウェアまで含めて扱う案件であり、明確な視聴規模の要件に対してクラウド設計と実装の両方を担いました。",
    mlyticsSection4: "顧客への導入支援と使用技術",
    mlyticsSection4Text1: "営業・開発チームと連携し、要件の整理、技術デモ、競合評価、アーキテクチャ提案を行いました。顧客が配信や分析に求める要件を基盤が提供できる機能に結び付け、提案から実装、オンボーディングまで関わりました。システムの仕組みを説明できる技術的な理解と、顧客の運用環境に合う構成を選ぶ判断が求められる業務でした。",
    mlyticsSection4Text2: "主な使用技術は Python、Django、PySpark、Apache Spark、Apache Kafka です。マイクロサービス開発、ストリーム処理、マルチクラウド展開、マルチ CDN 配信を組み合わせ、企業向けサービスの開発から配信ログの分析、顧客環境への導入まで取り組みました。",
    atpSection1: "製品の概要",
    atpSection1Text1: "ATP Token は、複数の提供元の AI モデルを利用するチーム向けの企業用ゲートウェイです。公開サイトでは、モデルへの接続、プロジェクト単位の利用権限、クレジット消費の把握をまとめて行える製品として紹介されています。テキスト、埋め込み、画像、音声、動画を扱い、OpenAI、Anthropic、Gemini 形式のリクエストに対応します。チームは用途に合うモデルを選び、利用権限と使用量をプロジェクト単位で管理できます。",
    atpSection2: "担当したこと",
    atpSection2Text1: "私が携わったのは、同じプロジェクトでこの5種類のモダリティを扱うための AI サービス統合です。言語モデルはプロンプトに対してテキストを返し、埋め込みサービスは類似検索などに利用できる数値表現を返します。画像、音声、動画のサービスで扱うメディアや入力形式は、テキストのリクエストとは異なります。こうした入出力の異なるサービスを一つのプロジェクトで使えるようにすることが担当範囲でした。",
    atpSection2Text2: "マルチモーダルなサービスでは、モデルを選ぶだけでなく、送るデータと受け取る結果の違いも考える必要があります。埋め込みはアプリケーション内の次の処理に渡せますが、画像は利用者に提示する最終成果物にもなります。動画生成では、最初のリクエスト後に処理結果を受け取る場合があります。入口を共通にしながら各サービス固有の振る舞いを扱う点に、統合の技術的な難しさがあります。",
    atpSection3: "企業での利用",
    atpSection3Text1: "公開されているコンソールでは、組織の作業をワークスペースやプロジェクトに分けられます。プロジェクトごとにキー、利用を認めるモデル、クレジットの配分を管理し、リクエストはプロジェクト、キー、モデルにひも付けて確認できます。予算を割り当てることで、チームは実験の範囲も管理できます。単一の提供元を試す段階から、複数人が複数のモデルを業務で利用する段階へ進むときに役立つ仕組みです。",
    atpSection3Text2: "開発者向け資料では、コーディングアシスタント向けの MCP 連携も案内されています。開発中にモデル一覧や API の使い方を参照でき、実際に生成を行うときはプロジェクトキーを使います。モデル一覧、開発者ツール、コンソールは、AI 機能を作る人と、その利用を管理するチームの双方を支えます。私が担当したサービス統合は、その中でアプリケーションが複数の種類のモデルとやり取りする部分に関わるものです。",
    atpSection4: "利用の一例",
    atpSection4Text1: "たとえば、一つのアプリケーションで文章応答、意味検索、画像生成を検討するチームを想定できます。言語モデルは応答を作り、埋め込みモデルは検索用の表現を作り、画像モデルは画像素材を生成します。各工程の出力と役割は異なりますが、ATP Token では同じ製品のモデル一覧からそれぞれの機能を選べます。私が携わったのは、そうした役割の異なるサービスを一つのプロジェクトに組み込むための統合です。",
    atpWebsite: "ATP Token の公式サイトへ",
    kiyoiSection1: "事業の背景",
    kiyoiSection1Text1: "KIYOI はサンマテオを拠点に、サンフランシスコ・ベイエリアの飲食店へ水産物を卸売する企業です。東京の豊洲市場やその他の仕入れ先から調達し、公開カタログでは和牛、日本の青果、調味料、厨房用品なども紹介しています。魚の自社加工と業務用配送も提供しています。仕入れ先を検討する料理人や購買担当者にとって、取扱商品に加え、食材の加工方法や取引を始める手順も重要な情報です。",
    kiyoiSection2: "公開サイトの役割",
    kiyoiSection2Text1: "公開サイトは、仕入れに関する相談の入口です。利用者はカテゴリ別に商品を探し、調達や加工の方針を確認し、問い合わせ先を見つけられます。商品コレクションは、広い分類から目的の食材や備品へ絞り込む手がかりになります。業務用アカウントの申請や、在庫・特別な仕入れに関する相談への導線もあります。すでに必要な商品が決まっている人は問い合わせへ進めます。初めて訪れる人は事業内容を知り、商品を見比べたうえで連絡できます。",
    kiyoiSection3: "担当したこと",
    kiyoiSection3Text1: "私は KIYOI のシステムアーキテクチャを設計し、フロントエンドとバックエンドの両方を開発しました。フロントエンドは、訪問者がページを移動し、商品分類を比較し、次の行動を選ぶ部分です。バックエンドは、その体験を支えるデータやアプリケーションの処理を受け持ちます。両方を担当することで、情報の構成と画面での見せ方を一つの実装として考えました。公開インターフェースと背後のシステムが連携して機能する必要のある、フルスタック開発の案件でした。",
    kiyoiSection3Text2: "商品カタログは、事業上の要件とシステム設計が交わる分かりやすい例です。魚、肉、青果、調味料、器具はそれぞれ異なる商品ですが、利用者には一貫した探し方が必要です。一方、業務上の問い合わせは商品を探す行為とは別で、検討を終えた人を次の連絡手段に案内する役割があります。両方の流れを考えることで、ウェブサイトが情報収集と商談の入口をどう支えるかが明確になります。",
    kiyoiSection4: "商品探しから問い合わせまで",
    kiyoiSection4Text1: "たとえば、特定の水産物を探している飲食店は、まずカタログで該当する商品群を見つけ、その周辺の取扱商品を調べられます。調達先や自社加工に関する説明は、商品について相談する際の参考情報になります。在庫確認や個別の希望を伝える必要があれば、公開されている連絡手段へ進めます。仕入れ先を選ぶための情報と発注に向けた相談の両方が重要な卸売事業で、この流れがウェブサイトの役割を示しています。",
    kiyoiSection4Text2: "同社は電話、メール、メッセージでの連絡手段を公開し、業務用アカウントの申請窓口も設けています。既存の取引先は具体的な要望を相談でき、新規の顧客は取引開始に必要な手続きへ進めます。",
    kiyoiWebsite: "KIYOI の公式サイトへ",
    fullStack: "フルスタック開発",
    kiyoiTitle: "KIYOI · フルスタックのアーキテクチャ設計",
    skip: "本文へ移動",
    footerNavigation: "フッターナビゲーション",
    navigation: "メインナビゲーション",
    featured: "注目プロジェクト",
    previous: "前へ",
    next: "次へ",
    language: "言語",
    work: "プロジェクト",
    contact: "お問い合わせ",
    location: "台湾",
    ai: "AI 活用",
    atpTitle: "ATP · マルチモーダル AI 統合",
    data: "バックエンドとデータ基盤",
    pipelineTitle: "mlytics · リアルタイムデータパイプライン",
    delivery: "ソフトウェア開発・運用",
    javaTitle: "AOCP · 新機能開発とシステム運用・保守",
    javaSummary: "既存の行政サービスを運用・保守し、Java と Vue で新機能を開発。セキュリティ対策も改善しました。",
    javaNotes: "既存サービスの運用・保守に加え、Java でバックエンド、Vue でフロントエンドを開発し、セキュリティ対策も見直しました。",
    visitService: "行政サービスのサイトへ",
    contactTitle: "お問い合わせ",
    contactBody: "AI 応用、バックエンド開発、ソリューション設計に関するご連絡をお待ちしています。",
    about: "プロフィール",
    portfolioRole: "エンジニアリング作品集",
    headerIntro: "AI 活用、バックエンド開発、ソリューション設計。",
    featuredHeading: "注目のプロジェクト",
    filter: "プロジェクトの絞り込み",
    all: "すべて",
    dataFilter: "データシステム",
    publicFilter: "行政サービス",
    viewAll: "すべての作品を見る",
    viewProfile: "プロフィールを見る",
    getInTouch: "お問い合わせへ",
    projectNavigation: "プロジェクトナビゲーション",
    backToWork: "作品一覧へ戻る",
  },
};

const copyElements = [...document.querySelectorAll("[data-copy]")];
const labelElements = [...document.querySelectorAll("[data-label]")];
const languageButtons = [...document.querySelectorAll("[data-lang]")];
const defaultCopy = new Map(copyElements.map((element) => [element, element.textContent]));
const defaultLabels = new Map(labelElements.map((element) => [element, element.getAttribute("aria-label")]));
const opening = document.querySelector(".opening-loader");
if (opening) {
  const earliestExit = performance.now() + 1050;
  const dismiss = () => {
    const remaining = Math.max(0, earliestExit - performance.now());
    setTimeout(() => opening.classList.add("opening-ready"), remaining);
  };
  if (document.readyState === "complete") {
    dismiss();
  } else {
    window.addEventListener("load", dismiss, { once: true });
  }
}

const menu = document.querySelector(".menu-toggle");
const menuLabel = menu.firstElementChild;
const nav = document.getElementById("masthead-nav");
menu.hidden = false;
nav.classList.add("menu-ready");

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  menuLabel.textContent = open
    ? translations[document.documentElement.lang]?.closeMenu ?? "Close"
    : translations[document.documentElement.lang]?.menu ?? "Menu";
}

menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});

function setupShowcase(showcase) {
  const slides = [...showcase.querySelectorAll(".slide")];
  const controls = showcase.querySelector(".showcase-controls");
  const announcement = showcase.querySelector('[role="status"]');
  let current = 0;

  function showProject(index, announce = false) {
    current = (index + slides.length) % slides.length;
    const active = slides[current];

    slides.forEach((slide, position) => {
      const distance = (position - current + slides.length) % slides.length;
      slide.hidden = distance > 1 && distance < slides.length - 1;
      if (slide.hidden) {
        delete slide.dataset.position;
      } else {
        slide.dataset.position = distance === slides.length - 1 ? "previous" : ["current", "next"][distance];
      }
      slide.tabIndex = slide === active ? 0 : -1;
    });

    if (announce) {
      announcement.textContent = document.getElementById(active.getAttribute("aria-labelledby")).textContent;
    }
  }

  for (const button of controls.querySelectorAll("[data-step]")) {
    button.addEventListener("click", () => showProject(current + Number(button.dataset.step), true));
  }

  showcase.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    showProject(current + (event.key === "ArrowLeft" ? -1 : 1), true);
    if (slides.includes(event.target)) slides[current].focus();
  });

  for (const slide of slides) {
    slide.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (slide.dataset.position === "current") return;
      event.preventDefault();
      showProject(slides.indexOf(slide), true);
      slide.focus();
    });
  }

  controls.hidden = false;
  showProject(current);
}

const showcase = document.querySelector(".showcase");
if (showcase) setupShowcase(showcase);

for (const portrait of document.querySelectorAll(".portrait-frame")) {
  portrait.addEventListener("click", () => {
    const active = portrait.getAttribute("aria-pressed") === "true";
    portrait.setAttribute("aria-pressed", String(!active));
  });
}

const coverMotion = document.querySelector(".cover-motion");
if (coverMotion) {
  coverMotion.hidden = false;
  coverMotion.addEventListener("click", () => {
    const paused = coverMotion.getAttribute("aria-pressed") !== "true";
    coverMotion.setAttribute("aria-pressed", String(paused));
    document.body.classList.toggle("covers-paused", paused);
  });
}

const filters = document.querySelector(".filters");
if (filters) {
  const buttons = [...filters.querySelectorAll("[data-filter]")];
  const cards = document.querySelectorAll("[data-category]");
  for (const button of buttons) {
    button.addEventListener("click", () => {
      const category = button.dataset.filter;
      for (const card of cards) {
        card.hidden = category !== "all" && card.dataset.category !== category;
      }
      for (const option of buttons) {
        option.setAttribute("aria-pressed", String(option === button));
      }
    });
  }
  filters.hidden = false;
}

const inquiry = document.getElementById("contact-inquiry");
if (inquiry) {
  const card = inquiry.closest(".contact-card");
  const review = document.getElementById("contact-review");
  const compose = review.querySelector(".contact-compose");
  const steps = [...card.querySelectorAll("[data-contact-step]")];
  const topic = inquiry.elements.namedItem("topic");
  const preview = [...review.querySelectorAll("[data-preview]")];
  card.hidden = false;

  function showReview(open) {
    inquiry.hidden = open;
    review.hidden = !open;
    for (const step of steps) {
      if (step.dataset.contactStep === (open ? "review" : "write")) {
        step.setAttribute("aria-current", "step");
      } else {
        step.removeAttribute("aria-current");
      }
    }
  }

  inquiry.addEventListener("submit", (event) => {
    event.preventDefault();
    const values = new FormData(inquiry);
    for (const item of preview) {
      const key = item.dataset.preview;
      item.textContent = key === "topic" ? topic.selectedOptions[0].textContent : values.get(key);
    }
    showReview(true);
    review.querySelector("h2").focus();
  });

  review.querySelector(".contact-edit").addEventListener("click", () => {
    showReview(false);
    topic.focus();
  });

  compose.addEventListener("click", () => {
    const values = new FormData(inquiry);
    const subject = "Portfolio inquiry: " + topic.selectedOptions[0].textContent;
    const body = [
      "Name: " + values.get("name"),
      "Company: " + values.get("company"),
      "Email: " + values.get("email"),
      "",
      values.get("message"),
    ].join("\r\n");
    compose.href = "mailto:cello0418@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  });
}

const defaultTitle = document.title;
const pageTitle = document.body.dataset.pageTitle;
const localPageLinks = document.querySelectorAll('a[href$=".html"], a[href*=".html#"]');
const titles = {
  en: "Che-Ting Kuo — Engineering Portfolio",
  ja: "Che-Ting Kuo — エンジニアリングポートフォリオ",
};

function setLanguage(language) {
  const copy = translations[language] ?? {};
  document.documentElement.lang = language;
  document.title = pageTitle
    ? (copy[pageTitle] ? copy[pageTitle] + " — Che-Ting Kuo" : defaultTitle)
    : titles[language];

  for (const element of copyElements) {
    element.textContent = copy[element.dataset.copy] ?? defaultCopy.get(element);
  }

  for (const element of labelElements) {
    element.setAttribute("aria-label", copy[element.dataset.label] ?? defaultLabels.get(element));
  }

  for (const button of languageButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.lang === language));
  }

  if (inquiry) {
    const previewTopic = document.querySelector('[data-preview="topic"]');
    previewTopic.textContent = inquiry.elements.namedItem("topic").selectedOptions[0].textContent;
  }
  setMenu(menu.getAttribute("aria-expanded") === "true");

  for (const link of localPageLinks) {
    const [href, fragment] = link.getAttribute("href").split("#");
    const page = href.split("?")[0];
    link.setAttribute("href", page + "?lang=" + encodeURIComponent(language) + (fragment ? "#" + fragment : ""));
  }
}

let savedLanguage;
try {
  savedLanguage = localStorage.getItem("portfolio-language");
} catch {
  // Language switching still works when storage is unavailable.
}

const linkedLanguage = new URLSearchParams(location.search).get("lang");
const initialLanguage = Object.hasOwn(titles, linkedLanguage) ? linkedLanguage : savedLanguage;
setLanguage(Object.hasOwn(titles, initialLanguage) ? initialLanguage : "en");

for (const button of languageButtons) {
  button.addEventListener("click", () => {
    const language = button.dataset.lang;
    setLanguage(language);
    const url = new URL(location.href);
    if (url.searchParams.has("lang") && url.searchParams.get("lang") !== language) {
      url.searchParams.set("lang", language);
      try {
        history.replaceState(null, "", url.href);
      } catch {
        location.replace(url.href);
      }
    }

    try {
      localStorage.setItem("portfolio-language", language);
    } catch {
      // Keep the current selection for this page.
    }
  });
}
