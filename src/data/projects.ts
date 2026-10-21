import type { Language } from '../i18n';

interface Project { id: string; title: string; description: string; methods: string; evidence: string; links: { label: string; href: string }[] }
// Add only confirmed methods, measured results and public resources here.
export const projects: Record<Language, Project[]> = {
  zh: [
    { id: 'minitiger', title: 'MiniTIGER：生成式推荐及多路召回', description: '围绕生成式推荐与多路召回开展的项目，关注候选生成与不同召回路径的协作。', methods: '具体实现、实验设置与个人贡献待补充。', evidence: '暂无可公开核验的指标或成果材料。', links: [] },
    { id: 'agentic-search', title: 'Agentic Search：检索智能体', description: '关注检索智能体如何组织查询、获取证据，并让检索过程可以检查。', methods: '任务范围、检索策略与评估方法待补充。', evidence: '暂无可公开核验的评测结果。', links: [] },
    { id: 'computational-biology', title: 'CHO 细胞计算建模', description: '围绕 CHO 细胞与代谢模型的计算生物学工作。', methods: '模型来源、约束设置、研究问题与个人职责待补充。', evidence: '尚未提供可公开的研究结果与分析材料。', links: [] },
  ],
  en: [
    { id: 'minitiger', title: 'MiniTIGER: generative recommendation and multi-channel retrieval', description: 'A project in generative recommendation, focusing on candidate generation and how retrieval channels work together.', methods: 'Implementation details, experimental setup and my contributions are still to be documented.', evidence: 'No verifiable metrics or results are available to share yet.', links: [] },
    { id: 'agentic-search', title: 'Agentic Search: a retrieval agent', description: 'Work on how a retrieval agent organizes queries, gathers evidence and makes its search process open to inspection.', methods: 'Task scope, retrieval strategies and evaluation methods are still to be documented.', evidence: 'No verifiable evaluation results are available to share yet.', links: [] },
    { id: 'computational-biology', title: 'Computational modeling of CHO cells', description: 'Computational biology work involving CHO cells and metabolic models.', methods: 'Model sources, constraints, research questions and my role are still to be documented.', evidence: 'Research results and supporting analyses are not yet available for publication.', links: [] },
  ],
  ja: [
    { id: 'minitiger', title: 'MiniTIGER：生成型推薦と複数経路での候補検索', description: '生成型推薦を題材に、候補生成と複数の検索経路の組み合わせを扱うプロジェクトです。', methods: '実装、実験条件、担当した内容は整理中です。', evidence: '公開・検証できる指標や成果資料はまだありません。', links: [] },
    { id: 'agentic-search', title: 'Agentic Search：検索エージェント', description: 'クエリの組み立てや根拠の収集など、検証可能な検索過程に関心を置いたプロジェクトです。', methods: '対象タスク、検索戦略、評価方法は整理中です。', evidence: '公開・検証できる評価結果はまだありません。', links: [] },
    { id: 'computational-biology', title: 'CHO細胞の計算モデリング', description: 'CHO細胞と代謝モデルを対象とする計算生物学の取り組みです。', methods: 'モデルの出典、制約条件、研究課題、担当範囲は整理中です。', evidence: '公開できる研究結果や解析資料はまだありません。', links: [] },
  ],
};
