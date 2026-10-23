export type Locale = "en" | "ja";

export const content = {
  nav: {
    logo: "EnPadel",
    links: {
      padel: { en: "What is Padel", ja: "パデルとは" },
      who: { en: "Who We Are", ja: "私たちについて" },
      events: { en: "Events", ja: "イベント" },
      contact: { en: "Contact", ja: "お問い合わせ" },
    },
  },
  hero: {
    eyebrow: { en: "Est. 2025 · Tokyo, Japan", ja: "2025年設立・東京" },
    title: "EnPadel",
    sub: {
      en: "Building meaningful connections through padel.",
      ja: "パデルを通じて、意味のあるつながりを。",
    },
    jp: {
      en: "縁 · Connection, through play",
      ja: "縁 · Connection, through play",
    },
    igCta: { en: "Follow Us on Instagram", ja: "Instagramでフォロー" },
    scroll: { en: "Scroll", ja: "スクロール" },
    card: {
      label: { en: "Next Event", ja: "次のイベント" },
      name: {
        en: "Fourth Place Tokyo × EnPadel",
        ja: "Fourth Place Tokyo × EnPadel",
      },
      /* Stacked lockup: name / × / name, with the × set as a divider. */
      nameHtml: {
        en: 'Fourth Place Tokyo<span class="svh-x">×</span>EnPadel',
        ja: 'Fourth Place Tokyo<span class="svh-x">×</span>EnPadel',
      },
      meta: {
        en: "@Padel Tokyo · 11/8",
        ja: "@パデル東京・11月8日",
      },
      desc: {
        en: "A curated padel & music experience.<br/>Sport, community and connection in one afternoon.",
        ja: "パデルと音楽が融合した特別な体験。<br/>スポーツ、コミュニティ、そしてつながり。",
      },
      cta: { en: "View Details", ja: "詳細を見る" },
    },
  },
  concept: {
    label: { en: "The Philosophy", ja: "フィロソフィー" },
    heading: { en: "「縁」 & Padel", ja: "「縁」とパデル" },
    subline: {
      en: "A space where connections are formed, through the game.",
      ja: "EnPadelを通じて「つながる場」を作る",
    },
    body: {
      en: "縁 (en) is a Japanese word carrying the deep meaning of human connection and fate. In Spanish, 'en' means 'in' or 'within'.",
      ja: '縁(en)という日本語には、「人と人とのつながり」や「ご縁」という深い意味があります。スペイン語では"en"は「〜に」「〜の中で」を意味します。',
    },
    highlight: {
      en: "'Encounters on the court.' 'Relationships forged through play.' This is what EnPadel creates.",
      ja: "「コートの中での出会い」「プレイを通じた関係性」を生み出すプロジェクトです。",
    },
    visualLabel: { en: "Lifestyle photography", ja: "ライフスタイル写真" },
  },
  padel: {
    label: { en: "The Sport", ja: "スポーツについて" },
    headingHtml: { en: "What is<br/>Padel?", ja: "パデルとは？" },
    /* Restored for the redesign: they set the index row beside the lead in
       the Padel header, not captions on the artwork. */
    mediaLabels: {
      equipment: { en: "Equipment", ja: "用具" },
      court: { en: "The Court", ja: "コート" },
      gameplay: { en: "Gameplay", ja: "ゲームプレイ" },
    },
    desc: {
      en: "A sport built on rhythm, connection, and shared moments.",
      ja: "パデルはスペイン発祥の急成長中のラケットスポーツで、テニスとスカッシュの要素を組み合わせています。社交的でアクセスしやすく、バックグラウンドを問わず始めやすいスポーツです。",
    },
    features: [
      {
        num: "01",
        title: { en: "Easy to Start", ja: "始めやすい" },
        desc: {
          en: "No experience needed. The enclosed court and solid racket make it immediately fun for all levels.",
          ja: "経験不問。囲まれたコートとラケットで、すぐに楽しめます。",
        },
      },
      {
        num: "02",
        title: { en: "Social Sport", ja: "社交的なスポーツ" },
        desc: {
          en: "Always played in doubles. Every match is a shared experience, and padel is built for connection.",
          ja: "常にダブルスで行われます。すべての試合が共有体験であり、パデルはつながりのために設計されています。",
        },
      },
      {
        num: "03",
        title: { en: "Fast-Paced Rallies", ja: "スピーディーなラリー" },
        desc: {
          en: "Glass walls keep the ball in play, creating longer, more exciting rallies that keep everyone engaged.",
          ja: "ガラスの壁でボールをプレー中に保ち、より長く、エキサイティングなラリーを生み出します。",
        },
      },
      {
        num: "04",
        title: { en: "Played in Doubles", ja: "ダブルスで行う" },
        desc: {
          en: "Four players, one court. The doubles format naturally fosters teamwork and community.",
          ja: "4人のプレーヤー、1つのコート。ダブルス形式はチームワークとコミュニティを自然に育みます。",
        },
      },
    ],
  },
  who: {
    label: { en: "Who We Are", ja: "私たちについて" },
    /* JA carries an explicit break like EN does — otherwise it wraps
       mid-word (スポーツを超え/た場所。) at column widths. */
    headingHtml: { en: "More than<br/>a sport.", ja: "スポーツを<br/>超えた場所。" },
    body: [
      {
        en: "A collective shaped by sport, community, and culture.",
        ja: "私たちは、スポーツを通じて人と人がつながる「場」を創ることを目的としたチームです。",
      },
      {
        en: "EnPadel was founded to bring people together through shared moments on and off the court.",
        ja: "EnPadelは、コート内外で生まれる出会いや関係性を大切にし、単なるスポーツにとどまらない体験を提供します。",
      },
      {
        en: "Rooted in Tokyo and inspired by global padel culture, we curate experiences that go beyond the game, blending sport, community and lifestyle.",
        ja: "東京を拠点に、グローバルなパデルカルチャーを取り入れながら、コミュニティとライフスタイルを融合させた場をデザインしています。",
      },
    ],
    tagline: {
      en: "Connection, through play.",
      ja: "プレイを通じて、つながる。",
    },
    visualLabel: { en: "Lifestyle photography", ja: "ライフスタイル写真" },
  },
  event: {
    badge: { en: "Next Event", ja: "次のイベント" },
    headingHtml: { en: "Next<br/>Event", ja: "次のイベント" },
    name: {
      en: "Fourth Place Tokyo × EnPadel Collab",
      ja: "Fourth Place Tokyo × EnPadel コラボ",
    },
    meta: {
      eventName: {
        label: { en: "Event Name", ja: "イベント名" },
        value: {
          en: "Fourth Place Tokyo × EnPadel",
          ja: "Fourth Place Tokyo × EnPadel",
        },
      },
      date: {
        label: { en: "Date", ja: "日時" },
        value: { en: "November 8th, 2026", ja: "2026年11月8日" },
      },
      location: {
        label: { en: "Location", ja: "場所" },
        value: {
          en: "Padel Tokyo Nerima (パデル東京練馬)",
          ja: "パデル東京練馬",
        },
      },
    },
    desc: {
      en: "A curated experience blending padel, music, and community. Designed for people who value meaningful encounters: an afternoon of sport followed by an evening of connection.",
      ja: "パデル、音楽、コミュニティが融合した特別な体験。意味ある出会いを大切にする方のために設計された、スポーツの午後とつながりの夜。",
    },
    igCta: {
      en: "Follow us for updates",
      ja: "Instagramでフォローして更新情報をチェック",
    },
    collab: {
      en: "For collaborations and partnerships, feel free to reach out.",
      ja: "コラボレーション・パートナーシップに関するお問い合わせはお気軽にご連絡ください。",
    },
    visualLabel: { en: "Event photography", ja: "イベント写真" },
    floater: {
      label: { en: "Atmosphere", ja: "雰囲気" },
      text: {
        en: "Sport, music & community",
        ja: "スポーツ、音楽、コミュニティ",
      },
    },
  },
  sponsors: {
    label: { en: "Partners", ja: "パートナー" },
    heading: { en: "Made Possible by", ja: "Made Possible by" },
    sponsors: { en: "Sponsors", ja: "Sponsors" },
    partners: { en: "Supporting Partners", ja: "Supporting Partners" },
  },
  past: {
    label: { en: "Archive", ja: "アーカイブ" },
    heading: { en: "Past Events", ja: "過去のイベント" },
    phLabel: { en: "Moments", ja: "イベントレポート" },
    phTitle: { en: "EnPadel Launch Session", ja: "EnPadel ローンチセッション" },
    phSub: { en: "Tokyo", ja: "東京" },
    captionName: {
      en: "EnPadel Launch Session",
      ja: "EnPadel ローンチセッション",
    },
    captionLoc: { en: "Tokyo · 2026", ja: "東京・2026" },
    cta: { en: "Join the Next Event", ja: "次のイベントに参加" },
    modalClose: { en: "Close", ja: "閉じる" },
  },
  ig: {
    label: { en: "Stay Connected", ja: "つながり続ける" },
    headlineHtml: { en: "Follow the<br/>journey.", ja: "続きはこちらから" },
    linkText: { en: "Instagram", ja: "Instagram" },
  },
  contact: {
    label: { en: "Get in Touch", ja: "お問い合わせ" },
    heading: { en: "Contact", ja: "コンタクト" },
    intro: {
      en: "For collaborations, events, or general inquiries, we would love to hear from you.",
      ja: "コラボレーション、イベント、一般的なお問い合わせは、お気軽にご連絡ください。",
    },
    emailLabel: { en: "Email", ja: "メール" },
    form: {
      name: {
        label: { en: "Name", ja: "お名前" },
        placeholder: { en: "Your name", ja: "お名前" },
      },
      email: {
        label: { en: "Email", ja: "メールアドレス" },
        placeholder: { en: "your@email.com", ja: "メールアドレス" },
      },
      subject: {
        label: { en: "Subject", ja: "件名" },
        options: [
          { value: "", label: { en: "Select a subject", ja: "件名を選択" } },
          {
            value: "event",
            label: {
              en: "Events & Activations",
              ja: "イベント・アクティベーション",
            },
          },
          {
            value: "partnership",
            label: { en: "Brand Partnerships", ja: "ブランドパートナーシップ" },
          },
          {
            value: "community",
            label: {
              en: "Community & Players",
              ja: "コミュニティ・プレイヤー",
            },
          },
          { value: "other", label: { en: "Other", ja: "その他" } },
        ],
      },
      message: {
        label: { en: "Message", ja: "メッセージ" },
        placeholder: {
          en: "Your message...",
          ja: "メッセージをご記入ください...",
        },
      },
      submit: { en: "Send", ja: "送信する" },
      sent: { en: "Sent ✓", ja: "送信完了 ✓" },
      note: {
        en: "We respond within 48 hours.",
        ja: "48時間以内にご返信します。",
      },
    },
  },
  footer: {
    tag: {
      en: "Creating meaningful connections through sport.",
      ja: "スポーツを通じて意味ある縁を。コートの中での出会い。",
    },
    nav: { en: "Navigate", ja: "ナビゲーション" },
    connect: { en: "Connect", ja: "つながる" },
    navLinks: {
      padel: { en: "What is Padel", ja: "パデルとは" },
      who: { en: "Who We Are", ja: "私たちについて" },
      events: { en: "Events", ja: "イベント" },
      pastEvents: { en: "Past Events", ja: "過去のイベント" },
      contact: { en: "Contact", ja: "お問い合わせ" },
    },
    copyright: {
      en: "© 2025 EnPadel. All rights reserved.",
      ja: "© 2025 EnPadel. 無断転載禁止。",
    },
  },
} as const;

/**
 * Per-locale document metadata. Kept here rather than inline in the layout so
 * the share card, the <title> and the page copy all read from one file.
 *
 * `ogTagline` is the single line set under the wordmark on the share card, so
 * it has to stay short enough to fit one line at 1200px — see
 * src/lib/og-card.tsx.
 */
export const meta: Record<Locale, {
  title: string;
  description: string;
  ogLocale: string;
  ogEyebrow: string;
  ogTagline: string;
  ogAlt: string;
}> = {
  en: {
    title: "EnPadel · Connection, through play.",
    description:
      "A padel community in Tokyo. Events, courts and people, built around 縁, the connections made through the game.",
    ogLocale: "en_US",
    ogEyebrow: "EST. 2025 · TOKYO, JAPAN",
    ogTagline: "Connection, through play.",
    ogAlt: "EnPadel · Connection, through play.",
  },
  ja: {
    title: "EnPadel · プレイを通じて、つながる。",
    description:
      "東京を拠点とするパデルコミュニティ。コートの中での出会いと、プレイを通じた関係性を大切にしています。",
    ogLocale: "ja_JP",
    ogEyebrow: "2025年設立・東京",
    ogTagline: "プレイを通じて、つながる。",
    ogAlt: "EnPadel · プレイを通じて、つながる。",
  },
};

export function t(obj: { en: string; ja: string }, locale: Locale): string {
  return obj[locale];
}
