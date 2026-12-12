/**
 * @file Simplified Chinese «Privacy Policy», translated from the English text (formal 您).
 *
 * Keeps every slot of the English document: `{email:support}` and `{route:deleteData}`.
 * Since 2026-12-12 it names the country the server works out from the request's IP address (country only, the IP not stored).
 */
import type { LegalDocument } from "../../types";

/** The Simplified Chinese «Privacy Policy» document. */
export const privacyZh: LegalDocument = {
  intro:
    "本政策说明当您玩 Kitto 游戏、访问 kitto.studio 或给我们写信时，您的信息会如何处理。简单来说：您的进度保存在您的设备上。游戏会以一个随机的玩家 ID 向我们发送游玩统计数据和错误报告。您可以在游戏设置中将其关闭。",
  inShort: [
    "我们的游戏仅在您的设备上保存进度和设置。",
    "游戏会以一个随机的玩家 ID 向我们发送游玩统计数据和错误报告。这个 ID 不是您的姓名、您的邮箱，也不是您的设备。",
    "您可以随时在游戏设置中关闭数据分析。",
    "没有账号，没有广告，没有跨应用追踪。我们不出售也不分享您的数据。",
    "如果您给我们发邮件，我们只会用您的邮箱地址回复您。"
  ],
  sections: [
    {
      id: "who",
      heading: "我们是谁",
      blocks: [
        {
          kind: "paragraph",
          html: "Kitto Studio 是一家小小的家庭工作室，专为手机制作益智游戏。Kitto Studio 由个人 Hanna Kucherenko 运营，地址：Calle Ventura Selva González 9, Bungalow 28, 03130 Gran Alacant, Santa Pola (Alicante), Spain。运营者对本政策所述的信息负责，是这些数据的控制者。您可以通过 {email:support} 联系我们。"
        }
      ]
    },
    {
      id: "scope",
      heading: "本政策的适用范围",
      blocks: [
        { kind: "paragraph", html: "本政策适用于：" },
        {
          kind: "list",
          items: [
            '我们的游戏。其应用 ID 以 studio.kitto 开头，例如 <span translate="no">studio.kitto.memorymissing</span>。我们的第一款游戏是 A Memory Missing: Merge Game，尚未发布。',
            "我们的网站 kitto.studio。",
            "您发送到 {email:support} 的邮件。"
          ]
        }
      ]
    },
    {
      id: "games",
      heading: "哪些内容留在您的设备上",
      blocks: [
        {
          kind: "paragraph",
          html: "我们的游戏仅在您的设备上保存您的进度和设置，不会将其发送给我们或任何其他人。"
        },
        {
          kind: "list",
          items: [
            "<strong>没有账号。</strong>您无需注册或登录。",
            "<strong>没有广告。</strong>我们的游戏不显示广告，也不使用您的广告 ID。",
            "<strong>没有追踪。</strong>我们不会跨应用、游戏或网站追踪您。",
            "<strong>没有收集数据的 SDK。</strong>我们不使用收集个人数据的第三方 SDK。数据分析工具是我们自己的，运行在我们自己的服务器上。"
          ]
        }
      ]
    },
    {
      id: "analytics",
      heading: "游戏向我们发送什么",
      blocks: [
        {
          kind: "paragraph",
          html: '我们的游戏使用我们自己的工具 Moku Analytics。它会把以下内容发送到我们位于 <span translate="no">analytics.kitto.studio</span> 的服务器：'
        },
        {
          kind: "list",
          items: [
            "<strong>随机的玩家 ID。</strong>请参阅下一节。",
            "<strong>游戏的游玩情况。</strong>一次游戏会话何时开始、何时结束，您开始、完成或未通过游戏的哪些步骤，您获得和花费的游戏内货币，您看到和打开的优惠。",
            "<strong>购买。</strong>一次购买已开始、已完成、失败或已取消，以及购买的是哪件商品。不包含价格，也不包含支付信息。",
            "<strong>技术数据。</strong>游戏版本，iOS 或 Android 及其版本，设备型号（在游戏能够读取时），内存大小，游戏语言，您在设备设置中设定的地区，帧率和内存占用。",
            "<strong>您所在的国家。</strong>当游戏发送统计数据时，我们的服务器会根据请求的 IP 地址判断您所在的国家。仅限国家，不会更精确：没有城市，没有区域，没有坐标。如果您使用 VPN，则为 VPN 所在的国家。",
            "<strong>错误报告。</strong>错误类型、错误信息及其在我们代码中的位置，您当时所在的界面，以及出错前最后的几个游戏事件。"
          ]
        },
        { kind: "paragraph", html: "我们不收集的内容：" },
        {
          kind: "list",
          items: [
            "您的 IP 地址不会被存储。我们只用它来判断您所在的国家，并限制同一地址发来的请求数量。我们不收集您的精确位置：没有 GPS，没有城市，没有街道地址。",
            "不收集姓名、邮箱、电话号码、通讯录或照片。",
            "不收集广告 ID，也不收集设备 ID。",
            "不收集您输入的任何文字。游戏没有聊天功能。"
          ]
        }
      ]
    },
    {
      id: "player-id",
      heading: "您的玩家 ID",
      blocks: [
        {
          kind: "list",
          items: [
            "游戏在第一次发送分析数据时，会创建一个随机的玩家 ID。它由 22 个随机字符组成。",
            "它保存在您设备上的游戏存档中。您可以在游戏设置中看到它。",
            "它只用于一款游戏。Kitto 的另一款游戏会有不同的 ID，我们不会把它们关联起来。",
            "它不与您的设备、您的姓名、您的邮箱或您的广告 ID 绑定。",
            "游戏每 13 个月会用一个新的随机 ID 替换它。此后，我们会把您看作一名新玩家。",
            "如果您在游戏设置中删除数据，这个 ID 会被清除。如果您之后重新开启数据分析，游戏会创建一个新的随机 ID。"
          ]
        },
        {
          kind: "paragraph",
          html: "这个 ID 不会告诉我们您是谁。但它标记了同一名玩家的记录，因此法律把这些记录视为个人数据。"
        }
      ]
    },
    {
      id: "purposes",
      heading: "我们为什么使用这些数据",
      blocks: [
        { kind: "paragraph", html: "我们将这些数据用于三件事：" },
        {
          kind: "list",
          items: [
            "以统计数据的形式了解游戏的游玩情况，以便把游戏做得更好；",
            "发现并修复错误和运行缓慢的界面；",
            "了解哪些商品被购买。"
          ]
        },
        {
          kind: "paragraph",
          html: "我们的法律依据是我们在制作一款运行良好的游戏方面的合法利益（GDPR 第 6 条第 1 款 (f) 项）。这种统计的范围是有限的：仅针对这款游戏，仅供我们使用，结果是关于全体玩家的汇总统计数据。"
        },
        {
          kind: "paragraph",
          html: "另外，我们会核实购买以阻止欺诈，并对看起来是伪造的购买加上标记。这不属于统计数据的一部分。我们的法律依据是我们在防止欺诈方面的合法利益（GDPR 第 6 条第 1 款 (f) 项）。"
        },
        {
          kind: "paragraph",
          html: "我们不将这些数据用于广告。我们不为您建立用户画像。我们不对您作出自动化决策。我们不把这些数据与其他来源的数据合并。"
        },
        {
          kind: "paragraph",
          html: "我们只在一种情况下查看某一名玩家的记录：该玩家写信联系支持，并把自己的玩家 ID 发给了我们。我们这样做是因为该玩家提出了请求。"
        },
        {
          kind: "paragraph",
          html: "您没有义务向我们提供这些数据。关闭数据分析后，游戏的运行完全一样。"
        }
      ]
    },
    {
      id: "opt-out",
      heading: "如何关闭数据分析",
      blocks: [
        {
          kind: "paragraph",
          html: "打开游戏设置，关闭数据分析。"
        },
        {
          kind: "list",
          items: [
            "在关闭期间，游戏不发送任何分析数据：不发送事件，不发送购买，不发送错误报告。",
            "您可以随时重新开启。届时游戏会使用与之前相同的玩家 ID。例外情况：如果您在游戏中删除过数据，ID 会是新的。",
            "游戏仍可能向我们的服务器询问当前时间。该请求不带玩家 ID，也不会存储任何内容。",
            "购买之后，游戏仍会向我们的服务器核实这次购买（见“购买”）。该核实不带玩家 ID。"
          ]
        },
        {
          kind: "paragraph",
          html: "这个开关就是您反对数据分析的方式。您无需给我们写信，也无需说明理由。"
        }
      ]
    },
    {
      id: "retention",
      heading: "我们保留多久",
      blocks: [
        {
          kind: "list",
          items: [
            "详细记录，即游戏发送的原始事件和错误报告：最长 30 天。",
            "您按天记录的活动：32 天。",
            "与您的玩家 ID 对应的一行记录（首日、最后月份、游戏版本、平台、国家）：保留至您使用该 ID 游玩的最后一个月之后 13 个月。但自您首次使用该 ID 之日起，保留时间绝不超过 25 个月。",
            "购买核实记录会在购买 30 天后删除。",
            "关于全体玩家的汇总统计数据不包含您的玩家 ID。我们对其保留不设期限。"
          ]
        }
      ]
    },
    {
      id: "recipients",
      heading: "谁会收到这些数据",
      blocks: [
        {
          kind: "paragraph",
          html: '我们的服务器及其数据库运行在 Cloudflare 上，使用的是我们自己的账户。Cloudflare 代表我们并按照我们的指示处理这些数据。数据库存储在欧盟境内。请求会经过 Cloudflare 的网络传输，该网络在全球范围内运行。对于向欧盟以外的传输，Cloudflare 依据 EU-U.S. Data Privacy Framework（欧盟—美国数据隐私框架）和标准合同条款。这些条款是 <a href="https://www.cloudflare.com/cloudflare-customer-dpa/" rel="noopener">Cloudflare Data Processing Addendum</a> 的一部分。请阅读<a href="https://www.cloudflare.com/privacypolicy/" rel="noopener">Cloudflare 隐私政策</a>。'
        },
        {
          kind: "paragraph",
          html: "没有其他任何人会收到这些数据。没有广告网络，没有数据分析公司，没有数据经纪商。我们不出售您的数据，也不分享它。"
        }
      ]
    },
    {
      id: "purchases",
      heading: "购买",
      blocks: [
        {
          kind: "paragraph",
          html: "如果游戏提供购买项目，将由 Apple App Store 或 Google Play 按照其各自的条款进行处理。我们永远不会收到您的支付信息。"
        },
        {
          kind: "paragraph",
          html: "购买之后，游戏会把从商店收到的购买凭证发送到我们的服务器。我们的服务器会向 Apple 或 Google 核实它，以识别伪造的购买。该核实不带玩家 ID。我们会存储经过打乱处理的购买编号、所购商品、核实结果和日期。这条记录不与您的玩家 ID 相关联，因此按玩家 ID 进行的删除不会删除它。我们不存储凭证本身，也不存储任何商店账户数据。"
        },
        {
          kind: "paragraph",
          html: '如需了解 Apple 和 Google 如何处理您的数据，请阅读<a href="https://www.apple.com/legal/privacy/" rel="noopener">Apple 隐私政策</a>和<a href="https://policies.google.com/privacy" rel="noopener">Google 隐私权政策</a>。'
        }
      ]
    },
    {
      id: "email",
      heading: "当您给我们写信时",
      blocks: [
        {
          kind: "paragraph",
          html: "如果您发邮件至 {email:support}，我们会收到您的邮箱地址和邮件内容。我们仅将其用于回复您。我们的法律依据是我们在回复写信给我们的人方面的合法利益（GDPR 第 6 条第 1 款 (f) 项）。"
        },
        {
          kind: "paragraph",
          html: "我们只在帮助您所需的期限内保留这些信息，并会应您的要求将其删除。"
        },
        {
          kind: "paragraph",
          html: "如果您把玩家 ID 发给我们，我们只会用它来查找您的记录，并完成您提出的请求。此后，您的邮件会在我们的邮箱中与该 ID 相关联，直到该邮件被删除。"
        }
      ]
    },
    {
      id: "website",
      heading: "我们的网站",
      blocks: [
        {
          kind: "paragraph",
          html: "kitto.studio 是一个静态网站，不使用 Cookie，也不进行数据分析。"
        },
        {
          kind: "paragraph",
          html: "网站会在您浏览器的本地存储中记住您选择的主题和语言。这些信息只保存在您的浏览器中，我们无法看到。您可以随时在浏览器设置中清除。"
        },
        {
          kind: "paragraph",
          html: '我们的托管服务提供商 Cloudflare 可能会在服务器日志中处理 IP 地址等技术数据，以保障网站安全并向您提供网站。请阅读<a href="https://www.cloudflare.com/privacypolicy/" rel="noopener">Cloudflare 隐私政策</a>。'
        }
      ]
    },
    {
      id: "children",
      heading: "儿童",
      blocks: [
        {
          kind: "paragraph",
          html: "我们的游戏面向 13 岁及以上的玩家，并非针对 13 岁以下的儿童，我们也不会在知情的情况下收集儿童的个人数据。"
        }
      ]
    },
    {
      id: "rights",
      heading: "您的权利",
      blocks: [
        {
          kind: "paragraph",
          html: "根据您所在的地区，例如依据 GDPR、UK GDPR 或 CCPA，您有权："
        },
        {
          kind: "list",
          items: [
            "访问我们持有的关于您的个人数据并获取副本；",
            "更正这些数据；",
            "要求删除这些数据；",
            "在法律赋予此项权利的情况下，以可携带的格式接收您的数据；",
            "反对我们使用这些数据的方式，或要求我们限制使用；",
            '向数据保护监管机构投诉。在西班牙，该机构是 Agencia Española de Protección de Datos（<a href="https://www.aepd.es" rel="noopener">www.aepd.es</a>）。'
          ]
        },
        { kind: "paragraph", html: "如何行使这些权利：" },
        {
          kind: "list",
          items: [
            "<strong>如需反对：</strong>在游戏设置中关闭数据分析。",
            "<strong>如需删除：</strong>打开游戏设置，轻点“删除我的数据”。游戏会在下次联网时把请求发送到我们的服务器，并关闭数据分析。我们会在收到请求后 7 天内删除您的玩家 ID 下的记录。游戏不会发送确认。如需确认，请改为给我们写信。",
            '<strong>如需获取副本或通过邮件删除数据：</strong>请写信至 {email:support}，并附上您的玩家 ID。您可以在游戏设置中找到它。我们会在 30 天内答复。具体步骤见<a href="{route:deleteData}">删除数据</a>页面。',
            "我们只能通过玩家 ID 找到您的游戏记录。没有它，我们无法分辨哪些记录是您的。",
            "除此之外，我们不要求任何东西：不需要表格，不需要账号，不需要证件。"
          ]
        }
      ]
    },
    {
      id: "changes",
      heading: "本政策的变更",
      blocks: [
        {
          kind: "paragraph",
          html: "如果我们修改本政策，会更新本页面以及页面顶部的“最后更新”日期。"
        }
      ]
    },
    {
      id: "contact",
      heading: "联系我们",
      blocks: [{ kind: "paragraph", html: "对隐私有疑问？请写信至 {email:support}。" }]
    }
  ]
};
