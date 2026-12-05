/** @file Simplified Chinese UI strings: the {@link UIStrings} table, friendly register (你). */
import type { UIStrings } from "../types";

/** Simplified Chinese strings, translated from English. */
export const zh: UIStrings = {
  meta: {
    home: {
      title: "一定值得一玩。",
      description: "我们是 Kitto Studio，一家小小的家庭工作室，专为手机制作益智游戏。"
    },
    about: {
      title: "关于我们",
      description: "Kitto Studio 就是 Alex 和 Hanna。我们一起按自己的节奏，为手机制作益智游戏。"
    },
    games: {
      title: "游戏",
      description: "我们为手机制作益智游戏。下面是我们正在制作的作品。"
    },
    memoryMissing: {
      title: "A Memory Missing: Merge Game",
      description: "一名年轻人在医院醒来，什么都不记得了。一位侦探已经在他床边等候。"
    },
    support: {
      title: "支持",
      description:
        "一个邮箱解决所有事情：问题、游戏故障、想法，以及与你数据相关的请求。每一封来信我们都会认真阅读。"
    },
    privacy: {
      title: "隐私政策",
      description:
        "Kitto Studio 的游戏将进度保存在你的设备上。游戏的数据分析使用随机 ID，并且可以关闭。没有账号，没有广告，没有追踪。"
    },
    terms: {
      title: "使用条款",
      description: "使用 Kitto Studio 游戏和 kitto.studio 网站的条款。"
    },
    deleteData: {
      title: "删除数据",
      description:
        "如何删除 Kitto Studio 游戏中的数据：在你的设备上清除游戏，并把你的玩家 ID 通过邮件发给我们，以删除分析数据。"
    },
    notFound: {
      title: "页面未找到",
      description: "此页面不存在或已移动。"
    }
  },
  chrome: {
    skip: "跳到正文",
    homeLabel: "Kitto Studio 首页",
    navLabel: "主菜单",
    nav: { games: "游戏", about: "关于", support: "支持" },
    footer: {
      label: "条款与支持",
      privacy: "隐私政策",
      terms: "使用条款",
      deleteData: "删除数据",
      support: "支持",
      copyright: "© 2026 Kitto Studio"
    },
    theme: { label: "主题", system: "跟随系统", light: "浅色", dark: "深色" },
    language: { label: "语言" },
    menu: { open: "菜单", close: "关闭" }
  },
  root: {
    heading: "选择你的语言"
  },
  home: {
    hero: {
      title: "一定值得一玩。",
      lead: "我们是 Kitto Studio，一家小小的家庭工作室，专为手机制作益智游戏。"
    },
    games: {
      title: "我们的游戏",
      lead: "我们的第一款游戏正在开发中，更多游戏将陆续推出。",
      comingSoon: "即将推出",
      slot: "新游戏",
      genre: "侦探合成游戏",
      platforms: "适用于 iPhone 和 Android"
    },
    about: {
      title: "关于我们",
      text: "Kitto Studio 就是 Alex 和 Hanna。每一款游戏，我们都一起按自己的节奏制作。",
      kitto: "きっと（kitto）在日语中是“一定”的意思。",
      more: "进一步了解工作室"
    },
    support: {
      title: "需要帮助？",
      text: "请发邮件至 {email}。每一封来信我们都会认真阅读。",
      cta: "给我们写信"
    }
  },
  about: {
    title: "一个小小的家庭工作室",
    lead: "Kitto Studio 就是 Alex 和 Hanna。我们一起按自己的节奏，为手机制作益智游戏。",
    who: {
      title: "我们是谁",
      first: "我们是两个人。我们是一家人，工作室是我们共同的事业。",
      second:
        "每一款游戏都从我们的餐桌边开始。我们一起构思、制作，在给任何人看之前，自己先玩上很多遍。",
      dioramaAlt: "一间小小的纸质工作室：两张面对面的书桌，两台笔记本电脑和两杯茶。"
    },
    name: {
      title: "为什么叫 Kitto",
      first:
        "在日语中，きっと（kitto）的意思是“一定”。当人们相信某件事会发生时就会这样说：一定会顺利的。",
      second: "我们喜欢这种安静的信心。做一款游戏要花很长时间，但我们相信，每一款都一定会完成。",
      kana: "きっと",
      reading: "kitto"
    },
    how: {
      title: "我们的工作方式",
      small: {
        title: "刻意保持小规模",
        text: "只有我们两个人，所以每个细节都经过我们亲手打磨。"
      },
      care: {
        title: "认真对待每一道谜题",
        text: "我们反复测试每一道谜题，直到它公平又清晰。还没准备好，就再等等。"
      },
      pace: {
        title: "按自己的节奏",
        text: "我们不赶时间。游戏做好了才发布，而不是由日历来决定。"
      }
    },
    hello: {
      title: "打个招呼",
      text: "有问题、想法，或者只是想说句暖心的话，都可以写信到 {email}。每一封来信我们都会认真阅读。",
      support: "游戏遇到问题？请查看{link}页面。",
      supportLink: "支持"
    }
  },
  games: {
    title: "我们的游戏",
    lead: "我们为手机制作益智游戏。下面是我们正在制作的作品。",
    card: {
      genre: "侦探合成游戏",
      teaser: "一名年轻人在医院醒来，什么都不记得了。一位侦探已经在他床边等候。",
      status: "即将登陆 iPhone 和 Android",
      cta: "了解游戏"
    },
    slot: {
      name: "新游戏",
      soon: "即将推出",
      note: "更多游戏准备好后会出现在这里。"
    },
    help: "对我们的游戏有疑问？请查看{link}页面。",
    helpLink: "支持"
  },
  game: {
    name: "A Memory Missing: Merge Game",
    breadcrumb: { label: "面包屑导航", games: "游戏" },
    tags: { genre: "侦探合成游戏", status: "即将登陆 iPhone 和 Android" },
    gallery: {
      title: "截图与美术",
      wardLabel: "主视觉图",
      wardAlt: "主视觉图：夜晚的病房。年轻人在床上熟睡，一位侦探和一名女子在他身旁交谈。",
      splashLabel: "加载画面",
      splashAlt: "游戏的加载画面：圆形画框中，年轻人在病床上熟睡。下方是游戏标题和已满的加载条。",
      previous: "上一张图片",
      next: "下一张图片",
      open: "全屏查看",
      show: "显示第 {n} 张图片，共 {total} 张：{label}",
      count: "{n} / {total}",
      viewer: "图片查看器",
      close: "关闭"
    },
    story: {
      title: "故事",
      premise:
        "一名年轻人在医院醒来，什么都不记得了。一位侦探已经在他床边等候。合成线索，一点一点找回失去的记忆，查明他遗忘的那一夜究竟发生了什么。"
    },
    platforms: {
      title: "游玩平台",
      iphone: "iPhone",
      android: "Android",
      soon: "即将推出",
      note: "暂无发布日期。游戏上线后，我们会在这里添加商店链接。"
    },
    features: {
      title: "游戏特色",
      merge: {
        title: "合成寻找线索",
        text: "在棋盘上合成物品，小东西会变成线索。"
      },
      memories: {
        title: "一点一点找回记忆",
        text: "每条线索都会唤回他遗忘那一夜的一部分。"
      },
      solve: {
        title: "一个待解的故事",
        text: "把碎片拼在一起，查明真正发生了什么。"
      },
      offline: {
        title: "可离线游玩",
        text: "无需联网。进度保存在你的设备上。"
      }
    },
    help: {
      title: "帮助与隐私",
      text: "对游戏有疑问或遇到问题？请通过{supportLink}联系我们。游戏如何处理你的数据，请参阅{privacyLink}。",
      supportLink: "支持页面",
      privacyLink: "隐私政策"
    },
    board: {
      title: "合成几条线索",
      lead: "把物品拖到与它相同的物品上即可合成。完成全部三条合成链，就能找回一段记忆。",
      hint: "也可以先点一下物品，再点与它相同的物品。",
      hintMouse: "也可以先单击物品，再单击与它相同的物品。",
      keys: "用方向键在格子间移动。按回车键或空格键拿起或放下物品。按 Esc 键放回原处。",
      caseTitle: "要找的线索",
      progress: "已找到 {n}/3 条线索",
      newBoard: "新棋盘",
      empty: "空格子",
      picked: "已拿起{item}。请选择与它相同的物品或空格子。",
      merged: "已合成：{item}。",
      found: "找到线索：{item}。",
      missing: "{item}：尚未找到",
      winTitle: "一段记忆回来了。",
      winText: "这是他遗忘那一夜的一块碎片。其余的就在游戏里。",
      again: "再玩一次"
    },
    items: {
      note1: "撕破的纸片",
      note2: "折起的便条",
      note3: "封好的信",
      key1: "旧钥匙",
      key2: "钥匙圈",
      key3: "上锁的盒子",
      photo1: "照片一角",
      photo2: "半张照片",
      photo3: "装框的照片",
      memory: "记忆"
    }
  },
  support: {
    title: "需要帮助？给我们写信吧。",
    lead: "一个邮箱解决所有事情：问题、游戏故障、想法，以及与你数据相关的请求。每一封来信我们都会认真阅读。",
    mail: {
      title: "我们的邮箱",
      write: "写邮件",
      copy: "复制地址",
      copied: "已复制",
      copiedNote: "地址已复制到剪贴板。",
      copyFail: "请选中上方的地址并复制。"
    },
    letter: {
      title: "信中请写明",
      lead: "提供以下信息，能帮助我们更快找到问题。",
      game: "游戏名称",
      device: "你的手机或平板型号",
      os: "iOS 或 Android 版本（可在“设置”中查看）",
      what: "发生了什么，以及你原本期望的结果。附上截图会很有帮助。",
      playerId: "游戏设置中的玩家 ID（如果你的问题与你的数据有关）"
    },
    faq: {
      title: "常见问题",
      progressQuestion: "我的进度保存在哪里？",
      progressAnswer:
        "保存在你的设备上。进度会留在你玩游戏的手机或平板上。删除游戏时，进度也会一起被删除。",
      deleteQuestion: "如何删除我的数据？",
      deleteAnswer: "请按照{link}页面上的步骤操作。你也可以给我们写信，我们会帮你处理。",
      deleteLink: "删除数据",
      privacyQuestion: "你们如何处理我的隐私信息？",
      privacyAnswer: "我们的{link}说明了游戏会使用哪些数据以及原因。",
      privacyLink: "隐私政策"
    }
  },
  legal: {
    titles: {
      privacy: "隐私政策",
      terms: "使用条款",
      deleteData: "删除数据"
    },
    contents: "目录",
    inShort: "要点",
    updated: "最后更新：{date}",
    draft: "草稿。{placeholder} 等高亮字段尚未填写。",
    fallback: "本页面提供英文版本。"
  },
  deleteData: {
    facts: {
      developer: "开发者",
      apps: "应用",
      appsValue: "A Memory Missing: Merge Game，以及 Kitto 未来的游戏",
      ids: "应用 ID"
    },
    cta: "发送删除请求邮件",
    mailSubject: "删除我的数据",
    deleted: "已删除",
    kept: "已保留",
    keptValue: "你的 ID 下无内容。",
    keptNote:
      "保留下来的内容不包含玩家 ID，也无法追溯到你：关于全体玩家的汇总统计数据，例如“有多少玩家完成了第 2 章”，以及购买已被核实的记录。"
  },
  notFound: {
    title: "页面未找到",
    text: "此页面不存在或已移动。",
    home: "返回首页"
  }
};
