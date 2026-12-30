import { frontmatter as contest } from '../../source/song-contest/index.md';
import type { Language } from '../i18n';

interface Project { id: string; title: string; detailPath?: string; description: string; methods?: string; evidence?: string; links: { label: string; href: string }[] }
export const contestIntro = '/projects/song-contest/';
export const markGoIntro = '/projects/mark-go/about/';
export const miniTigerIntro = '/projects/minitiger/';
export const miniTigerRepo = 'https://github.com/archie709/tiger';
const contestLinks = (recap: string) => [
  { label: recap + ' ↗', href: contest.recap },
];

// Add only confirmed methods, measured results and public resources here.
export const projects: Record<Language, Project[]> = {
  zh: [
    {
      id: 'yunxiu', title: '云岫录 · 连续分镜工作台', detailPath: '/projects/yunxiu/about/',
      description: '我爱看 AI 短剧，也想试着自己做一集。直到把第一批 20 张图排在一起，我才发现，认得出主角，和看得懂故事，是两件事。',
      links: [{ label: '体验分镜创作 →', href: '/projects/yunxiu/' }, { label: '观看演示录屏 →', href: '/projects/yunxiu/about/#recording' }],
    },
    {
      id: 'mark-go', title: 'Mark-Go：情境感知推荐卡',
      detailPath: markGoIntro,
      description: '下班路过一家店，才想起曾经收藏过它的探店视频。Mark-Go 尝试在这样的时刻，把相关收藏送回短视频信息流。',
      links: [{ label: '体验交互演示 →', href: '/projects/mark-go/' }],
    },
    {
      id: 'minitiger', title: 'MiniTiger · 生成式推荐与多路召回',
      detailPath: miniTigerIntro,
      description: '买过一盒螺丝，接下来会买另一盒，还是一把螺丝刀？做 MiniTiger 时，我从给商品起名字开始，试着理解生成式推荐。',
      links: [{ label: 'GitHub ↗', href: miniTigerRepo }],
    },
    { id: 'song-contest', title: '办一场歌赛', detailPath: contestIntro, description: '担任天津大学 i 唱音乐社社长期间，我和伙伴们办了两届校园十佳歌手大赛。这篇写第十七届，从两校区海选到求实会堂的决赛。', links: contestLinks('决赛回顾') },
    { id: 'agentic-search', title: 'Agentic Search：检索智能体', description: '关注检索智能体如何组织查询、获取证据，并让检索过程可以检查。', methods: '任务范围、检索策略与评估方法待补充。', evidence: '暂无可公开核验的评测结果。', links: [] },
    { id: 'computational-biology', title: 'CHO 细胞计算建模', description: '围绕 CHO 细胞与代谢模型的计算生物学工作。', methods: '模型来源、约束设置、研究问题与个人职责待补充。', evidence: '尚未提供可公开的研究结果与分析材料。', links: [] },
  ],
  en: [
    {
      id: 'yunxiu', title: 'Yunxiu · Storyboard studio', detailPath: '/projects/yunxiu/about/',
      description: 'Follow one story across 20 frames. Explore camera choices, character references and image review in this interactive replay.',
      links: [{ label: 'Try the demo in Chinese →', href: '/projects/yunxiu/' }, { label: 'Watch the demo recording →', href: '/projects/yunxiu/about/#recording' }],
    },
    {
      id: 'mark-go', title: 'Mark-Go: resurfacing saved videos',
      detailPath: markGoIntro,
      description: 'What if a café video you saved appeared in your feed just as you walked past the café?',
      links: [{ label: 'Try the demo in Chinese →', href: '/projects/mark-go/' }],
    },
    {
      id: 'minitiger', title: 'MiniTiger · Generative retrieval',
      detailPath: miniTigerIntro,
      description: 'After a box of screws, what comes next? Another box or a screwdriver? Building MiniTiger got me thinking about how to name the things a model recommends.',
      links: [{ label: 'GitHub ↗', href: miniTigerRepo }],
    },
    { id: 'song-contest', title: 'Behind a campus singing contest', detailPath: contestIntro, description: 'Organizing Tianjin University’s 17th campus singing contest, from auditions on two campuses to the final at Qiushi Hall. In Chinese.', links: contestLinks('Final recap') },
    { id: 'agentic-search', title: 'Agentic Search: a retrieval agent', description: 'Work on how a retrieval agent organizes queries, gathers evidence and makes its search process open to inspection.', methods: 'Task scope, retrieval strategies and evaluation methods are still to be documented.', evidence: 'No verifiable evaluation results are available to share yet.', links: [] },
    { id: 'computational-biology', title: 'Computational modeling of CHO cells', description: 'Computational biology work involving CHO cells and metabolic models.', methods: 'Model sources, constraints, research questions and my role are still to be documented.', evidence: 'Research results and supporting analyses are not yet available for publication.', links: [] },
  ],
  ja: [
    {
      id: 'yunxiu', title: '雲岫録 · 絵コンテ制作ツール', detailPath: '/projects/yunxiu/about/',
      description: '一つの物語を20カットに分け、登場人物の資料選びから画像の確認までを体験できます。',
      links: [{ label: '中国語のデモを試す →', href: '/projects/yunxiu/' }, { label: '操作動画を見る →', href: '/projects/yunxiu/about/#recording' }],
    },
    {
      id: 'mark-go', title: 'Mark-Go：保存した動画を必要なときに再提案',
      detailPath: markGoIntro,
      description: '以前保存したお店の動画が、その近くを通ったときにフィードに再び現れます。',
      links: [{ label: '中国語のデモを試す →', href: '/projects/mark-go/' }],
    },
    {
      id: 'minitiger', title: 'MiniTiger · 生成型推薦',
      detailPath: miniTigerIntro,
      description: 'ネジを一箱買ったら、次はもう一箱、それともドライバー？ MiniTiger を作りながら、生成型推薦で商品にどう名前を付けるかを考えました。',
      links: [{ label: 'GitHub ↗', href: miniTigerRepo }],
    },
    { id: 'song-contest', title: '学内歌唱コンテストの舞台裏', detailPath: contestIntro, description: '天津大学の第17回歌唱コンテストを運営した記録。二つのキャンパスでの予選から求実会堂での決勝まで（中国語）。', links: contestLinks('決勝レポート') },
    { id: 'agentic-search', title: 'Agentic Search：検索エージェント', description: 'クエリの組み立てや根拠の収集など、検証可能な検索過程に関心を置いたプロジェクトです。', methods: '対象タスク、検索戦略、評価方法は整理中です。', evidence: '公開・検証できる評価結果はまだありません。', links: [] },
    { id: 'computational-biology', title: 'CHO細胞の計算モデリング', description: 'CHO細胞と代謝モデルを対象とする計算生物学の取り組みです。', methods: 'モデルの出典、制約条件、研究課題、担当範囲は整理中です。', evidence: '公開できる研究結果や解析資料はまだありません。', links: [] },
  ],
};
