/**
 * @file Japanese «Privacy Policy», translated from the English text.
 *
 * Brought in line on 2026-12-05 with the English rewrite for the game's own analytics (Moku
 * Analytics). Keeps every slot of the English document: `{email:support}` and `{route:deleteData}`.
 */
import type { LegalDocument } from "../../types";

/** The Japanese «Privacy Policy» document. */
export const privacyJa: LegalDocument = {
  intro:
    "このポリシーでは、Kitto のゲームで遊ぶとき、kitto.studio を訪れるとき、または私たちにメールを送るときに、お客様の情報がどう扱われるかを説明します。簡単に言えば、進行状況はお使いの端末に残ります。ゲームは、プレイの統計とエラーレポートを、ランダムなプレイヤー ID のもとで私たちに送信します。これはゲームの設定でオフにできます。",
  inShort: [
    "ゲームは、進行状況と設定をお使いの端末にのみ保存します。",
    "ゲームは、プレイの統計とエラーレポートを、ランダムなプレイヤー ID のもとで私たちに送信します。この ID は、お客様の名前でも、メールアドレスでも、端末でもありません。",
    "分析は、ゲームの設定でいつでもオフにできます。",
    "アカウント、広告、アプリをまたいだトラッキングはありません。お客様のデータを販売することも、共有することもありません。",
    "メールをいただいた場合、そのアドレスは返信のためにのみ使用します。"
  ],
  sections: [
    {
      id: "who",
      heading: "私たちについて",
      blocks: [
        {
          kind: "paragraph",
          html: "Kitto Studio は家族で営む小さなスタジオで、スマートフォン向けのパズルゲームを作っています。Kitto Studio は個人である Hanna Kucherenko（住所：Calle Ventura Selva González 9, Bungalow 28, 03130 Gran Alacant, Santa Pola (Alicante), Spain）が運営しており、このポリシーに記載された情報について責任を負い、このデータの管理者です。ご連絡は {email:support} までお願いします。"
        }
      ]
    },
    {
      id: "scope",
      heading: "このポリシーの対象",
      blocks: [
        { kind: "paragraph", html: "このポリシーは、次のものに適用されます。" },
        {
          kind: "list",
          items: [
            'ゲーム。アプリ ID は studio.kitto で始まります（例：<span translate="no">studio.kitto.memorymissing</span>）。最初のゲームは A Memory Missing: Merge Game で、まだリリースされていません。',
            "ウェブサイト kitto.studio。",
            "{email:support} に送られたメール。"
          ]
        }
      ]
    },
    {
      id: "games",
      heading: "お使いの端末に残るもの",
      blocks: [
        {
          kind: "paragraph",
          html: "ゲームは、進行状況と設定をお使いの端末にのみ保存します。それらを私たちやほかの誰かに送信することはありません。"
        },
        {
          kind: "list",
          items: [
            "<strong>アカウントなし。</strong>登録やログインは一切不要です。",
            "<strong>広告なし。</strong>ゲームに広告は表示されず、お客様の広告 ID も使用しません。",
            "<strong>トラッキングなし。</strong>アプリ、ゲーム、ウェブサイトをまたいでお客様を追跡しません。",
            "<strong>データを収集する SDK なし。</strong>個人データを収集するサードパーティ製 SDK は使用しません。分析は私たち自身のもので、私たち自身のサーバーで動いています。"
          ]
        }
      ]
    },
    {
      id: "analytics",
      heading: "ゲームが私たちに送信するもの",
      blocks: [
        {
          kind: "paragraph",
          html: '私たちのゲームは、私たち自身のツールである Moku Analytics を使用しています。このツールは、次のものを私たちのサーバー <span translate="no">analytics.kitto.studio</span> に送信します。'
        },
        {
          kind: "list",
          items: [
            "<strong>ランダムなプレイヤー ID。</strong>次のセクションをご覧ください。",
            "<strong>ゲームのプレイ状況。</strong>セッションの開始と終了の時点、ゲームのどのステップを開始、完了、または失敗したか、獲得したり使ったりしたゲーム内通貨、表示されたオファーと開いたオファー。",
            "<strong>購入。</strong>購入が開始、完了、失敗、またはキャンセルされたこと、そしてどの商品だったか。価格と支払い情報は含まれません。",
            "<strong>技術データ。</strong>ゲームのバージョン、iOS か Android かとそのバージョン、ゲームが読み取れる場合は端末の機種、メモリの容量、ゲームの言語、端末の設定で選ばれている地域、フレームレート、メモリの使用量。",
            "<strong>エラーレポート。</strong>エラーの種類、エラーメッセージ、私たちのコード内の場所、そのとき表示されていた画面、エラーの直前のゲームイベント。"
          ]
        },
        { kind: "paragraph", html: "収集しないもの：" },
        {
          kind: "list",
          items: [
            "お客様の IP アドレスは保存されず、お客様の所在地を特定するためにも使用されません。位置情報は収集しません。",
            "名前、メールアドレス、電話番号、連絡先、写真は収集しません。",
            "広告 ID も端末 ID も収集しません。",
            "お客様が入力するテキストは収集しません。ゲームにチャットはありません。"
          ]
        }
      ]
    },
    {
      id: "player-id",
      heading: "お客様のプレイヤー ID",
      blocks: [
        {
          kind: "list",
          items: [
            "ゲームは、初めて分析を送信するときに、ランダムなプレイヤー ID を作成します。これは22文字のランダムな文字列です。",
            "この ID は、お使いの端末にあるゲームのセーブデータに保存されます。ゲームの設定で確認できます。",
            "この ID は、ひとつのゲーム専用です。Kitto のほかのゲームでは別の ID になり、私たちはそれらを結び付けません。",
            "この ID は、お客様の端末、名前、メールアドレス、広告 ID のいずれにも結び付いていません。",
            "ゲームは、13か月ごとにこの ID を新しいランダムな ID に置き換えます。その後、私たちにはお客様が新しいプレイヤーとして見えます。"
          ]
        },
        {
          kind: "paragraph",
          html: "この ID から、お客様が誰であるかはわかりません。ただし、この ID はひとりのプレイヤーの記録を示すため、法律上、これらの記録は個人データとして扱われます。"
        }
      ]
    },
    {
      id: "purposes",
      heading: "このデータを使用する理由",
      blocks: [
        { kind: "paragraph", html: "このデータは、次の3つのことに使用します。" },
        {
          kind: "list",
          items: [
            "ゲームがどのようにプレイされているかを統計として把握し、ゲームをより良くするため",
            "エラーや動作の遅い画面を見つけて修正するため",
            "どの商品が購入されているかを把握するため"
          ]
        },
        {
          kind: "paragraph",
          html: "法的根拠は、きちんと動くゲームを作るという私たちの正当な利益です（GDPR 第6条第1項(f)）。この計測は限定されています。このゲームのためだけ、私たちのためだけのもので、結果はすべてのプレイヤーをまとめた統計です。"
        },
        {
          kind: "paragraph",
          html: "これとは別に、私たちは不正を止めるために購入を確認し、偽物に見える購入にしるしを付けます。これは統計の一部ではありません。法的根拠は、不正を防ぐという私たちの正当な利益です（GDPR 第6条第1項(f)）。"
        },
        {
          kind: "paragraph",
          html: "このデータを広告に使用することはありません。お客様のプロフィールを作成することはありません。お客様について自動化された決定を行うことはありません。このデータをほかの情報源のデータと組み合わせることはありません。"
        },
        {
          kind: "paragraph",
          html: "ひとりのプレイヤーの記録を開くのは、ひとつの場合だけです。そのプレイヤーがサポートにメールを送り、ご自身のプレイヤー ID を私たちに送った場合です。これを行うのは、そのプレイヤーから依頼があったためです。"
        },
        {
          kind: "paragraph",
          html: "このデータを私たちに提供する義務はありません。分析をオフにしても、ゲームは同じように動きます。"
        }
      ]
    },
    {
      id: "opt-out",
      heading: "分析をオフにする方法",
      blocks: [
        {
          kind: "paragraph",
          html: "ゲームの設定を開き、分析をオフにしてください。"
        },
        {
          kind: "list",
          items: [
            "オフの間、ゲームは分析を一切送信しません。イベントも、購入も、エラーレポートも送信しません。",
            "いつでも再びオンにできます。その場合、ゲームは以前と同じプレイヤー ID を使用します。",
            "ゲームは、その場合でも私たちのサーバーに現在時刻を問い合わせることがあります。この問い合わせにプレイヤー ID は含まれず、何も保存されません。",
            "購入の後、ゲームは、その場合でも私たちのサーバーで購入を確認します（「購入」を参照）。この確認にプレイヤー ID は含まれません。"
          ]
        },
        {
          kind: "paragraph",
          html: "このスイッチが、分析に異議を唱える方法です。私たちにメールを送る必要も、理由を伝える必要もありません。"
        }
      ]
    },
    {
      id: "retention",
      heading: "保存する期間",
      blocks: [
        {
          kind: "list",
          items: [
            "詳細な記録（ゲームが送信したままのイベントとエラーレポート）：最長30日。",
            "日ごとのお客様のアクティビティ：32日。",
            "お客様のプレイヤー ID についての1行（最初の日、最後の月、ゲームのバージョン、プラットフォーム、地域）：その ID で最後にプレイした月から13か月後まで。ただし、その ID を初めて使った日から25か月を超えて保存することはありません。",
            "購入の確認の記録は、購入から30日後に削除されます。",
            "すべてのプレイヤーをまとめた統計には、お客様のプレイヤー ID は含まれません。この統計は期限なく保存します。"
          ]
        }
      ]
    },
    {
      id: "recipients",
      heading: "データを受け取る者",
      blocks: [
        {
          kind: "paragraph",
          html: '私たちのサーバーとそのデータベースは、Cloudflare 上で、私たち自身のアカウントで動いています。Cloudflare は、私たちのために、私たちの指示に従ってデータを処理します。データベースは欧州連合（EU）内に保存されています。リクエストは、世界中で稼働する Cloudflare のネットワークを通ります。EU 域外への移転について、Cloudflare は EU-U.S. Data Privacy Framework（EU・米国データプライバシーフレームワーク）と標準契約条項に依拠しています。この条項は <a href="https://www.cloudflare.com/cloudflare-customer-dpa/" rel="noopener">Cloudflare Data Processing Addendum</a> の一部です。<a href="https://www.cloudflare.com/privacypolicy/" rel="noopener">Cloudflare のプライバシーポリシー</a>をご覧ください。'
        },
        {
          kind: "paragraph",
          html: "ほかにデータを受け取る者はいません。広告ネットワークも、分析会社も、データブローカーも受け取りません。お客様のデータを販売することも、共有することもありません。"
        }
      ]
    },
    {
      id: "purchases",
      heading: "購入",
      blocks: [
        {
          kind: "paragraph",
          html: "ゲーム内で購入ができる場合、その処理は Apple の App Store または Google Play が、それぞれの規約に基づいて行います。私たちがお客様の支払い情報を受け取ることはありません。"
        },
        {
          kind: "paragraph",
          html: "購入の後、ゲームは、ストアから受け取った購入確認を私たちのサーバーに送信します。私たちのサーバーは、偽の購入を見つけるために、それを Apple または Google に照会して確認します。この確認にプレイヤー ID は含まれません。私たちは、購入番号を読めない形に変えたもの、商品、確認の結果、日付を保存します。この記録はお客様のプレイヤー ID と結び付いていないため、プレイヤー ID による削除では削除されません。購入確認そのものは保存せず、ストアのアカウントのデータも一切保存しません。"
        },
        {
          kind: "paragraph",
          html: 'Apple と Google によるデータの取り扱いについては、<a href="https://www.apple.com/legal/privacy/" rel="noopener">Apple のプライバシーポリシー</a>と<a href="https://policies.google.com/privacy" rel="noopener">Google のプライバシーポリシー</a>をご覧ください。'
        }
      ]
    },
    {
      id: "email",
      heading: "メールをいただいた場合",
      blocks: [
        {
          kind: "paragraph",
          html: "{email:support} にメールを送ると、私たちはお客様のメールアドレスとメッセージを受け取ります。これらは返信のためにのみ使用します。法的根拠は、私たちにメールをくださった方に返信するという私たちの正当な利益です（GDPR 第6条第1項(f)）。"
        },
        {
          kind: "paragraph",
          html: "保存するのは、対応に必要な期間だけです。ご依頼があれば削除します。"
        },
        {
          kind: "paragraph",
          html: "プレイヤー ID をお送りいただいた場合、その ID は、お客様の記録を見つけることと、ご依頼の内容を行うことにのみ使用します。その場合、お客様のメールは、そのメールが削除されるまで、私たちのメールボックスの中でその ID と結び付いています。"
        }
      ]
    },
    {
      id: "website",
      heading: "ウェブサイトについて",
      blocks: [
        {
          kind: "paragraph",
          html: "kitto.studio は静的なウェブサイトです。Cookie も分析ツールも使用していません。"
        },
        {
          kind: "paragraph",
          html: "テーマと言語の選択は、ブラウザのローカルストレージに保存されます。この情報はブラウザ内にとどまり、私たちが見ることはできません。ブラウザの設定から、いつでも消去できます。"
        },
        {
          kind: "paragraph",
          html: 'ホスティングプロバイダーの Cloudflare は、サイトの安全を保ち、サイトをお届けするために、IP アドレスなどの技術データをサーバーログで処理することがあります。<a href="https://www.cloudflare.com/privacypolicy/" rel="noopener">Cloudflare のプライバシーポリシー</a>をご覧ください。'
        }
      ]
    },
    {
      id: "children",
      heading: "お子様について",
      blocks: [
        {
          kind: "paragraph",
          html: "私たちのゲームは、13歳以上のプレイヤーを対象としています。13歳未満のお子様を対象としたものではなく、お子様から個人データを故意に収集することはありません。"
        }
      ]
    },
    {
      id: "rights",
      heading: "お客様の権利",
      blocks: [
        {
          kind: "paragraph",
          html: "お住まいの地域によっては、GDPR、UK GDPR、CCPA などに基づき、お客様には次の権利があります。"
        },
        {
          kind: "list",
          items: [
            "私たちが保有するお客様の個人データにアクセスし、その写しを受け取る権利",
            "それを訂正する権利",
            "それを削除してもらう権利",
            "法律がこの権利を認めている場合に、お客様のデータを持ち運び可能な形式で受け取る権利",
            "その利用に異議を唱える権利、またはその利用の制限を求める権利",
            'データ保護監督機関に苦情を申し立てる権利。スペインでは、Agencia Española de Protección de Datos（<a href="https://www.aepd.es" rel="noopener">www.aepd.es</a>）です。'
          ]
        },
        { kind: "paragraph", html: "権利を行使する方法：" },
        {
          kind: "list",
          items: [
            "<strong>異議を唱えるには：</strong>ゲームの設定で分析をオフにしてください。",
            '<strong>写しを受け取る、または削除するには：</strong>{email:support} にメールを送り、プレイヤー ID を記載してください。プレイヤー ID はゲームの設定で確認できます。30日以内に回答します。手順は<a href="{route:deleteData}">データの削除</a>にあります。',
            "お客様のゲームの記録は、プレイヤー ID でのみ見つけることができます。プレイヤー ID がなければ、どの記録がお客様のものか私たちにはわかりません。",
            "ほかには何も求めません。フォームも、アカウントも、書類も不要です。"
          ]
        }
      ]
    },
    {
      id: "changes",
      heading: "このポリシーの変更",
      blocks: [
        {
          kind: "paragraph",
          html: "このポリシーを変更する場合は、このページと、ページ上部の「最終更新日」を更新します。"
        }
      ]
    },
    {
      id: "contact",
      heading: "お問い合わせ",
      blocks: [
        {
          kind: "paragraph",
          html: "プライバシーに関するご質問は、{email:support} までお寄せください。"
        }
      ]
    }
  ]
};
