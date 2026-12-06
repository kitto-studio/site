/**
 * @file Japanese «Delete your data», translated from the English text.
 *
 * Keeps every slot of the English document: `{email:support}` and `{route:privacy}`. The menu labels
 * in the steps are the ones Android and iOS show in Japanese. The delete subject in the `analytics`
 * and `email` steps is the `deleteData.mailSubject` string of `locales/ja.ts`.
 */
import type { LegalDocument } from "../../types";

/** The Japanese «Delete your data» document. */
export const deleteDataJa: LegalDocument = {
  intro: "このページでは、Kitto Studio のゲームのデータを削除する方法を説明します。",
  inShort: [
    "アカウントがないため、削除するアカウントもありません。",
    "進行状況と設定は、お使いの端末にのみ保存されています。数回のタップで、ご自身で削除できます。",
    "ゲームの分析データは、ランダムなプレイヤー ID のもとで私たちのサーバーに保存されています。削除するには、ゲームの設定で「自分のデータを削除」をタップするか、その ID をメールでお送りください。",
    "ゲームからの場合は、7日以内に削除します。メールの場合は、30日以内に削除し、確認のメールをお送りします。"
  ],
  sections: [
    {
      id: "what",
      heading: "私たちが持っているものと持っていないもの",
      blocks: [
        {
          kind: "paragraph",
          html: "私たちのゲームにはアカウントがありません。進行状況と設定は、お使いの端末にのみ保存されます。"
        },
        {
          kind: "paragraph",
          html: '私たちのサーバーには、ゲームが送信した分析データがあります。お客様のランダムなプレイヤー ID のもとにある、プレイの統計、購入、エラーレポートです。その内容については、<a href="{route:privacy}">プライバシーポリシー</a>で説明しています。'
        }
      ]
    },
    {
      id: "analytics",
      heading: "分析データを削除する",
      blocks: [
        { kind: "paragraph", html: "<b>ゲーム内で</b>" },
        {
          kind: "steps",
          items: [
            "ゲームを開き、続けて設定を開きます。",
            "<b>自分のデータを削除</b>をタップし、続けて<b>削除</b>をタップします。"
          ]
        },
        {
          kind: "list",
          items: [
            "ゲームは、次にオンラインになったときに依頼を私たちのサーバーに送信します。私たちは、依頼を受け取ってから7日以内に、お客様のプレイヤー ID の記録を削除します。",
            "分析はオフになります。ゲームの進行状況は残ります。",
            "ゲームは確認の通知を送信しません。確認が必要な場合は、メールをご利用ください。"
          ]
        },
        { kind: "paragraph", html: "<b>メールで</b>" },
        {
          kind: "steps",
          items: [
            "ゲームを開き、続けて設定を開きます。<b>プレイヤー ID</b> を見つけてコピーします。",
            "新しいデータを収集されたくない場合は、同じ場所で分析をオフにします。",
            "件名を「データの削除依頼」として {email:support} にメールを送り、プレイヤー ID を貼り付けてください。",
            "30日以内にこの ID の記録を削除し、確認のメールをお送りします。"
          ]
        },
        {
          kind: "list",
          items: [
            "ID は、ゲームを削除する前にお送りください。ID はゲームのセーブデータの中にあります。ID がなければ、私たちはお客様の記録を見つけることができません。その場合、記録はプライバシーポリシーに記載のとおり、所定の期間で削除されます。",
            "分析がオンのままだと、削除の後もゲームはデータを送信し続けます。",
            "同じ方法で、データの写しを請求することもできます。件名に「データの写しの請求」と書いてください。"
          ]
        }
      ]
    },
    {
      id: "android",
      heading: "Android でゲームのデータを削除する",
      blocks: [
        {
          kind: "steps",
          items: [
            "スマートフォンで<b>設定</b>を開きます。",
            "<b>アプリ</b>をタップします。",
            "ゲームを探してタップします（例：<b>A Memory Missing: Merge Game</b>）。",
            "<b>ストレージ</b>をタップします。",
            "<b>ストレージを消去</b>をタップします。"
          ]
        },
        {
          kind: "paragraph",
          html: "または、ゲームをアンインストールしてください。ゲームのデータがすべてスマートフォンから削除されます。メニューの名前は、機種によって多少異なる場合があります。"
        }
      ]
    },
    {
      id: "iphone",
      heading: "iPhone でゲームのデータを削除する",
      blocks: [
        {
          kind: "steps",
          items: [
            "ホーム画面でゲームのアイコンを長押しします。",
            "<b>Appを削除</b>をタップします。",
            "もう一度<b>Appを削除</b>をタップし、続けて<b>削除</b>をタップします。"
          ]
        },
        {
          kind: "paragraph",
          html: "App を削除すると、そのデータもすべて iPhone から削除されます。"
        }
      ]
    },
    {
      id: "email",
      heading: "メールをいただいた場合",
      blocks: [
        {
          kind: "paragraph",
          html: "メールをいただいた場合、私たちはお客様のメールアドレスとメッセージを保有しています。削除をご希望の場合は、次の手順に従ってください。"
        },
        {
          kind: "steps",
          items: [
            "以前に使用したアドレスから {email:support} にメールを送ってください。",
            "件名は「データの削除依頼」としてください。",
            "30日以内にメッセージを削除し、確認のメールをお送りします。"
          ]
        }
      ]
    },
    {
      id: "kept",
      heading: "削除されるものと残るもの",
      blocks: [
        {
          kind: "list",
          items: [
            "お客様のプレイヤー ID のもとで私たちのサーバーに保存されている記録：イベント、購入、エラーレポート、日ごとのアクティビティ。ゲーム内またはメールでのご依頼に応じて、私たちが削除します。",
            "メールとメールアドレス。ご依頼に応じて、私たちが削除します。",
            "ゲームの進行状況と設定。お使いの端末で、ご自身で削除します。"
          ]
        }
      ]
    },
    {
      id: "questions",
      heading: "ご質問",
      blocks: [
        {
          kind: "paragraph",
          html: '{email:support} までご連絡ください。データの取り扱いについては、<a href="{route:privacy}">プライバシーポリシー</a>で説明しています。'
        }
      ]
    }
  ]
};
