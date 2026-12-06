/**
 * @file Simplified Chinese «Delete your data», translated from the English text (formal 您).
 *
 * Keeps every slot of the English document: `{email:support}` and `{route:privacy}`. The menu labels
 * in the steps are the ones Android and iOS show in Simplified Chinese. The subject in the `analytics`
 * and `email` steps is the `deleteData.mailSubject` string of `locales/zh.ts`.
 */
import type { LegalDocument } from "../../types";

/** The Simplified Chinese «Delete your data» document. */
export const deleteDataZh: LegalDocument = {
  intro: "本页面说明如何删除 Kitto Studio 所制作游戏中的数据。",
  inShort: [
    "没有账号，因此也没有需要删除的账号。",
    "您的进度和设置只保存在您的设备上。您只需轻点几下即可自行删除。",
    "游戏的分析数据以一个随机的玩家 ID 存储在我们的服务器上。如需删除，请在游戏设置中轻点“删除我的数据”，或把这个 ID 通过邮件发给我们。",
    "通过游戏申请的，我们会在 7 天内删除。通过邮件申请的，我们会在 30 天内删除，并向您发送确认邮件。"
  ],
  sections: [
    {
      id: "what",
      heading: "我们有什么，没有什么",
      blocks: [
        {
          kind: "paragraph",
          html: "我们的游戏没有账号。您的进度和设置只保存在您的设备上。"
        },
        {
          kind: "paragraph",
          html: '我们的服务器上有游戏发送的分析数据：在您的随机玩家 ID 下的游玩统计数据、购买和错误报告。这些数据是什么，请参阅我们的<a href="{route:privacy}">隐私政策</a>。'
        }
      ]
    },
    {
      id: "analytics",
      heading: "删除分析数据",
      blocks: [
        { kind: "paragraph", html: "<b>在游戏中</b>" },
        {
          kind: "steps",
          items: ["打开游戏，再打开设置。", "轻点<b>删除我的数据</b>，然后轻点<b>删除</b>。"]
        },
        {
          kind: "list",
          items: [
            "游戏会在下次联网时把请求发送到我们的服务器。我们会在收到请求后 7 天内删除您的玩家 ID 下的记录。",
            "数据分析会被关闭。您的游戏进度会保留。",
            "游戏不会发送确认。如需确认，请使用邮件。"
          ]
        },
        { kind: "paragraph", html: "<b>通过邮件</b>" },
        {
          kind: "steps",
          items: [
            "打开游戏，再打开设置。找到您的<b>玩家 ID</b> 并复制。",
            "如果您不希望继续收集新的数据，请在同一位置关闭数据分析。",
            "写信至 {email:support}，邮件主题填写“删除我的数据”，并粘贴玩家 ID。",
            "我们会在 30 天内删除该 ID 的记录，并向您发送确认邮件。"
          ]
        },
        {
          kind: "list",
          items: [
            "请在删除游戏之前发送 ID。ID 保存在游戏存档中。没有它，我们无法找到您的记录。那样的话，这些记录会按原定的期限自动删除，如隐私政策所述。",
            "如果数据分析保持开启，游戏在删除之后会继续发送数据。",
            "您可以用同样的方式索取您的数据副本。请在邮件主题中填写“我的数据副本”。"
          ]
        }
      ]
    },
    {
      id: "android",
      heading: "在 Android 上删除游戏数据",
      blocks: [
        {
          kind: "steps",
          items: [
            "打开手机上的<b>设置</b>。",
            "点按<b>应用</b>。",
            "找到并点按该游戏，例如 <b>A Memory Missing: Merge Game</b>。",
            "点按<b>存储</b>。",
            "点按<b>清除存储空间</b>。"
          ]
        },
        {
          kind: "paragraph",
          html: "或者卸载游戏：这会从您的手机上删除它的全部数据。不同手机的菜单名称可能略有不同。"
        }
      ]
    },
    {
      id: "iphone",
      heading: "在 iPhone 上删除游戏数据",
      blocks: [
        {
          kind: "steps",
          items: [
            "在主屏幕上按住游戏图标。",
            "轻点<b>移除 App</b>。",
            "轻点<b>删除 App</b>，然后轻点<b>删除</b>。"
          ]
        },
        {
          kind: "paragraph",
          html: "删除 App 会从您的 iPhone 上移除它的全部数据。"
        }
      ]
    },
    {
      id: "email",
      heading: "如果您给我们写过信",
      blocks: [
        {
          kind: "paragraph",
          html: "如果您给我们发过邮件，我们会持有您的邮箱地址和邮件内容。如需删除："
        },
        {
          kind: "steps",
          items: [
            "使用您之前用过的邮箱地址写信至 {email:support}。",
            "使用邮件主题“删除我的数据”。",
            "我们会在 30 天内删除您的邮件，并向您发送确认邮件。"
          ]
        }
      ]
    },
    {
      id: "kept",
      heading: "哪些会被删除，哪些会被保留",
      blocks: [
        {
          kind: "list",
          items: [
            "我们的服务器上保存在您的玩家 ID 下的记录：事件、购买、错误报告、按天记录的活动。我们会应您在游戏中或通过邮件提出的要求删除。",
            "您的邮件和邮箱地址。我们会应您的要求删除。",
            "您的游戏进度和设置。由您在设备上自行删除。"
          ]
        }
      ]
    },
    {
      id: "questions",
      heading: "问题",
      blocks: [
        {
          kind: "paragraph",
          html: '请写信至 {email:support}。我们如何处理数据，请参阅我们的<a href="{route:privacy}">隐私政策</a>。'
        }
      ]
    }
  ]
};
