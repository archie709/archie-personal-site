export const languages = ['zh', 'en', 'ja'] as const;
export type Language = typeof languages[number];
export const languageNames: Record<Language, string> = { zh: '简体中文', en: 'English', ja: '日本語' };
export const htmlLanguages: Record<Language, string> = { zh: 'zh-CN', en: 'en', ja: 'ja' };
export const localeNames: Record<Language, string> = { zh: 'zh_CN', en: 'en_US', ja: 'ja_JP' };
export function homePath(language: Language) { return language === 'zh' ? '/' : `/${language}/`; }
export function thoughtsPath(language: Language) { return `${homePath(language)}thoughts/`; }
export function articlePath(language: Language, id: string) { return `${thoughtsPath(language)}${id}/`; }

// 文案按用途分组；同一字段在 zh / en / ja 中对应同一个界面位置。
// homeTitle / homeDescription 用于标签页、搜索引擎与分享元信息，未必显示在正文中。
// 404 页面目前只使用中文，因此相关文案仅保留在 zh 中。
export const dictionary = {
  zh: {

    // 导航与无障碍
    home: '首页',
    thoughts: '思考',
    currentLanguage: '中文',
    chooseLanguage: '选择语言',
    navigation: '主导航',
    skip: '跳至正文',

    // 页面标题与描述（Layout 及思考列表使用）
    homeTitle: 'Archie · 个人网站',
    homeDescription: '肖志颖的个人网站，记录项目、思考与生活。',
    thoughtsDescription: '记录一些经历、观察，还有一些胡话。',

    // 首页：个人介绍与教育背景
    name: '肖 志颖',
    role: '清华大学硕士在读  ·  生物和计算机交叉学科背景  ·  寻找实习机会 ',
    focus: '推荐系统、信息检索、机器学习与计算生物学',
    introduction: '这个网站用来整理我的项目经历，也记录一些观察和思考。\n在技术之外，音乐、阅读和旅行也是我生活的重要部分。',
    featured: '项目与旅行精选',
    upcoming: '待发布',
    education: '教育背景',
    practice: '技术与实践',
    interests: '生活与兴趣',
    research: '研究与技术兴趣',
    educationEntries: [
      { schoolId: 'tsinghua' as const, school: '清华大学', period: '2025.09–2028.06（预计）', degree: '硕士 · 循证健康工程' },
      { schoolId: 'tianjin' as const, school: '天津大学', period: '2021.08–2025.06', degree: '本科 · 合成生物学' },
    ],
    interestsText: '旅行与徒步、音乐、语言学习，还有阅读。这里也会慢慢留下技术之外的经历与观察。',

    // 首页：项目区
    projectNotice: '以下是目前关注的项目方向，具体方法、个人贡献与可公开成果仍待补充。',
    methods: '方法与范围',
    evidence: '成果与材料',
    resources: '相关链接',
    recent: '最近的思考',

    // 思考列表入口与空状态
    allThoughts: '查看全部思考',
    empty: '还没有正式发布的文章。等整理好，再慢慢写在这里。',

    // 简历按钮与提示
    cv: '下载中文简历',
    cvUnavailable: '中文简历暂不可用',
    cvHint: '正式 PDF 整理好后，会在这里提供下载。',

    // 页脚与文章详情
    contact: '联系',
    email: '邮箱',
    pending: '待补充',
    back: '返回思考列表',
    updated: '更新于',

    // 404 页面（当前仅中文）
    notFound: '没有找到这一页',
    notFoundDescription: '地址可能有误，或这一页已经移动。',
    backHome: '回到首页',
  },
  en: {

    // 导航与无障碍
    home: 'Home',
    thoughts: 'Thoughts',
    currentLanguage: 'English',
    chooseLanguage: 'Choose a language',
    navigation: 'Main navigation',
    skip: 'Skip to content',

    // 页面标题与描述（Layout 及思考列表使用）
    name: 'Zhiying Xiao',
    homeTitle: 'Archie Xiao · Personal website',
    homeDescription: 'Archie Xiao, about my project and life.',
    thoughtsDescription: 'Notes on experiences, observations, and something weird.',

    // 首页：个人介绍与教育背景
    role: 'Master’s student · Tsinghua Shenzhen International Graduate School',
    focus: 'Recommender systems, information retrieval, machine learning and computational biology.',
    introduction: 'I studied synthetic biology as an undergraduate and now study evidence-based health engineering at Tsinghua Shenzhen International Graduate School. I am interested in how models address concrete problems. This site is a place to collect my projects and thoughts, alongside music, reading and travel.',
    featured: 'Selected projects and travels',
    upcoming: 'Soon',
    education: 'Education',
    practice: 'Technical work',
    interests: 'Beyond work',
    research: 'Research and technical interests',
    educationEntries: [
      { schoolId: 'tsinghua' as const, school: 'Tsinghua Shenzhen International Graduate School', period: 'Sep 2025–Jun 2028 (expected)', degree: 'Master’s studies · Evidence-Based Health Engineering' },
      { schoolId: 'tianjin' as const, school: 'Tianjin University', period: 'Aug 2021–Jun 2025', degree: 'Undergraduate studies · Synthetic Biology' },
    ],
    interestsText: 'Travel, hiking, music, learning languages and reading. Over time, this site will also hold experiences and observations from outside my technical work.',

    // 首页：项目区
    projectNotice: 'These are the project areas I am working on documenting. Methods, individual contributions and results suitable for sharing are still to be added.',
    methods: 'Methods and scope',
    evidence: 'Results and evidence',
    resources: 'Related links',
    recent: 'Recent thoughts',

    // 思考列表入口与空状态
    allThoughts: 'View all thoughts',
    empty: 'No posts have been published yet. I will share them here when they are ready.',

    // 简历按钮与提示
    cv: 'Download English CV',
    cvUnavailable: 'English CV not yet available',
    cvHint: 'A PDF will be available here once it is ready.',

    // 页脚与文章详情
    contact: 'Contact',
    email: 'Email',
    pending: 'To be added',
    back: 'Back to thoughts',
    updated: 'Updated',
  },
  ja: {

    // 导航与无障碍
    home: 'ホーム',
    thoughts: '思索',
    currentLanguage: '日本語',
    chooseLanguage: '言語を選択',
    navigation: 'メインナビゲーション',
    skip: '本文へ移動',

    // 页面标题与描述（Layout 及思考列表使用）
    homeTitle: '肖 志穎 · 個人サイト',
    homeDescription: '肖 志穎の個人サイト。プロジェクトと日々の暮らしのあれこれを綴っています。',
    thoughtsDescription: '経験や実践、そしてちょっとした戯言を書き留めます。',

    // 首页：个人介绍与教育背景
    name: '肖 志穎（しょう　しえい）',
    role: '清華大学深圳国際大学院 · 修士課程',
    focus: '推薦システム、情報検索、機械学習、計算生物学。',
    introduction: '学部では合成生物学を学び、現在は清華大学深圳国際大学院で、エビデンスに基づく健康工学を専攻しています。具体的な課題にモデルをどう役立てられるかに関心があります。このサイトにはプロジェクトや考えを整理しながら、音楽、読書、旅のことも少しずつ残していきます。',
    featured: 'プロジェクトと旅の記録',
    upcoming: '公開予定',
    education: '学歴',
    practice: '技術と実践',
    interests: '日々の楽しみ',
    research: '研究・技術の関心領域',
    educationEntries: [
      { schoolId: 'tsinghua' as const, school: '清華大学深圳国際大学院', period: '2025年9月–2028年6月（修了予定）', degree: '修士課程 · エビデンスに基づく健康工学' },
      { schoolId: 'tianjin' as const, school: '天津大学', period: '2021年8月–2025年6月', degree: '学士課程 · 合成生物学' },
    ],
    interestsText: '旅やハイキング、音楽、語学、読書。技術の話だけでなく、日々の経験や気づきも少しずつ書き残していきたいと思っています。',

    // 首页：项目区
    projectNotice: '以下は現在整理しているプロジェクトの分野です。具体的な手法、担当した内容、公開できる成果は追って掲載します。',
    methods: '手法と対象',
    evidence: '成果と資料',
    resources: '関連リンク',
    recent: '最近の思索',

    // 思考列表入口与空状态
    allThoughts: '記事一覧へ',
    empty: '公開済みの記事はまだありません。まとまったものから、少しずつ掲載していきます。',

    // 简历按钮与提示
    cv: '日本語の履歴書をダウンロード',
    cvUnavailable: '日本語の履歴書は準備中です',
    cvHint: 'PDFの準備ができ次第、こちらからダウンロードできます。',

    // 页脚与文章详情
    contact: '連絡先',
    email: 'メール',
    pending: '準備中',
    back: '記事一覧へ戻る',
    updated: '更新日',
  },
};
