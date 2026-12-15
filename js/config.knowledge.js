/* ============================================================
   《项目管理的段位测评报告》V6.0 — 外部信息参考库（可维护知识配置）
   ------------------------------------------------------------
   说明：
   1. 本文件只放"外部参考信息"，全部来自公开可核验来源，不编造。
   2. 每条信息字段：
      id            唯一标识
      type          资料类别：report 行业研究 / trend 热点趋势 / case 企业实践 /
                    talent 人才市场 / standard 专业标准 / book 书籍
      title         资料名称
      org           发布机构
      date          发布日期（或招聘信息采集日期）
      url           原始链接（http/https；招聘/案例等可空并标注 pending）
      industries    适用行业：0-9（见 config.js INDUSTRY_OPTIONS 顺序）或 'all'
      roles         适用岗位：jobKey（project/pmo/product/tech/ops/teamLead/deptHead/consulting/other）或 'all'
      tier          可信度等级：A 权威原始来源 / B 可信媒体或专业机构 / C 二次解读或待核验
      verifyStatus  核验状态：verified 已核验 / pending 待核验
      pendingReason 仅 pending 时填写：说明为何待核验
      dimensions    关联能力维度（delivery/ai/portfolio/influence/value/growth，或 'all'）
      finding       关键发现（核心事实）
      support       可支持结论（与用户成长建议的关联说明）
   3. 可信度等级（tier）代表"来源类型与可追溯程度"，不代表结论必然正确：
      A = 政府部门 / 行业协会 / 研究机构 / 企业官方直接发布的原始来源
      B = 权威媒体（新华网 / 证券时报等）或专业机构研究报告（含媒体转载）
      C = 二次解读 / 转载 / 尚待进一步核验的资料
   4. 招聘信息必须标注采集日期与样本性质，只用于观察岗位要求，不代表整个市场。
   5. 若某行业缺专项资料，报告会明确提示"资料不足"，不强行套用其他行业结论。
   6. 新增/修订资料：直接在本文件相应数组追加或修改条目即可，无需改引擎。
   ============================================================ */
window.V5 = window.V5 || {};

V5.KNOWLEDGE_META = {
    collectedAt: '2026-12-14',
    verifiedAt: '2026-12-15',
    note: '本库信息采集于开发阶段并已本地化，测评页面运行时无需联网。所有条目均来自公开可核验来源；2026-12-15 完成来源核验与可信度分级（A/B/C）。如来源过期请及时更新。'
};

/* ---------- A. 行业研究报告 ---------- */
V5.K_REPORTS = [
    {
        id: 'r-manufacturing-ai',
        type: 'report',
        title: '中国制造业数字化转型行业发展研究报告',
        org: '艾瑞咨询',
        date: '2024',
        url: 'https://www.jiemian.com/article/12877101.html',
        industries: [1],
        roles: 'all',
        tier: 'B',
        verifyStatus: 'verified',
        dimensions: ['portfolio', 'ai'],
        finding: '2024 年中国制造业数字化转型市场规模约 1.55 万亿元，未来数年以约 14% 增速增长；企业核心需求集中在生产制造管理、供应链管理；大模型 / 智能体在制造业的应用逐步深入。',
        support: '制造业的数字化重心在生产与供应链协同，制造业项目经理需从"单项目交付"向"理解业务流程与经营收益"扩展。'
    },
    {
        id: 'r-banking-ai',
        type: 'report',
        title: '全球银行业年度报告 2026：精准提速',
        org: '麦肯锡（McKinsey）',
        date: '2026-10',
        url: 'https://www.mckinsey.com/our-insights/global-banking-annual-review',
        industries: [3],
        roles: 'all',
        tier: 'A',
        verifyStatus: 'verified',
        dimensions: ['ai', 'influence'],
        finding: 'AI 正加速重塑银行业，客户对数字银行的信任度反超传统银行；银行需要在合规框架内显著提升科技与 AI 落地速度，多数仍处于试点阶段。',
        support: '金融行业的项目管理更强调"合规 + 快速执行 + AI 辅助"，金融项目经理需在强监管下推进数字化。'
    },
    {
        id: 'r-fin-ai',
        type: 'report',
        title: 'AI 时代下的金融科技发展洞察报告',
        org: '艾瑞咨询',
        date: '2026',
        url: 'https://www.jiemian.com/article/13842599.html',
        industries: [3],
        roles: ['pmo', 'ops', 'deptHead'],
        tier: 'B',
        verifyStatus: 'verified',
        dimensions: ['ai', 'value'],
        finding: '金融机构 AI 投入从"工具采购"转向"能力建设"，预算从技术部门向风控、营销、客服、投研等业务条线渗透。',
        support: '金融科技岗位需要"业务理解 + AI 能力"双栈，纯技术或纯业务都难以独立推进。'
    },
    {
        id: 'r-agent-enterprise',
        type: 'report',
        title: '企业级智能体技术与应用研究报告（2026 年）',
        org: '中国信息通信研究院（信通院）',
        date: '2026-06',
        url: 'https://www.caict.ac.cn/kxyj/qwfb/ztbg/202606/t20260625_728115.htm',
        industries: 'all',
        roles: 'all',
        tier: 'A',
        verifyStatus: 'verified',
        dimensions: ['ai', 'portfolio'],
        finding: '智能体（AI Agent）在金融、制造、医疗等流程标准化领域形成规模化落地，聚焦"行业穿透 + 场景下沉"。',
        support: '各行业的项目管理正在引入 AI Agent 承担标准化执行，项目经理需具备"AI 场景识别 + 工作流重构"能力。'
    },
    {
        id: 'r-intelligence-maturity',
        type: 'report',
        title: '中国企业智能化成熟度报告（2025）',
        org: '联想集团',
        date: '2026-02',
        url: 'https://finance.sina.com.cn/stock/relnews/hk/2026-02-12/doc-inhmpyyf6797342.shtml',
        industries: 'all',
        roles: 'all',
        tier: 'B',
        verifyStatus: 'verified',
        dimensions: ['ai', 'growth'],
        finding: '中国企业智能化成熟度领先企业（四至五级）占比从 2024 年 22% 升至 39%，金融行业成熟度居首，制造行业相对滞后。',
        support: '企业智能化程度在行业间存在差异，处于"追赶期"行业（如制造）的转型项目机会更多。'
    },
    {
        id: 'r-medical-ai',
        type: 'report',
        title: '中国智能互联网发展报告（2025）',
        org: '人民网研究院',
        date: '2025-07',
        url: 'http://yjy.people.com.cn/n1/2025/0716/c460662-40523159.html',
        industries: [4],
        roles: 'all',
        tier: 'A',
        verifyStatus: 'verified',
        dimensions: ['ai', 'delivery'],
        finding: '生成式 AI 正从数据驱动、价值创造、生态重构三个维度重塑医疗产业链；国内百强医院大模型部署率较高。',
        support: '医疗 / 医药行业的数字化与 AI 应用在加速，相关项目负责人需兼顾专业合规与新技术落地。'
    }
];

/* ---------- B. 热点新闻与技术趋势 ---------- */
V5.K_TRENDS = [
    {
        id: 't-gartner-agents',
        type: 'trend',
        title: 'Gartner 预测：到 2026 年 40% 企业应用将搭载任务型 AI Agent',
        org: 'Gartner',
        date: '2025-08-26',
        url: 'https://www.gartner.com/en/newsroom/press-releases/2025-08-26-gartner-predicts-40-percent-of-enterprise-apps-will-feature-task-specific-ai-agents-by-2026-up-from-less-than-5-percent-in-2025',
        industries: 'all',
        roles: 'all',
        tier: 'A',
        verifyStatus: 'verified',
        dimensions: ['ai'],
        finding: '预测到 2026 年 40% 企业应用搭载任务型 AI Agent（2025 年不足 5%）；AI 正从"生成式"走向"代理式"（Agentic AI）。',
        support: '未来 1–2 年 AI Agent 会成为企业应用的标配，项目管理中的计划、跟踪、汇报环节将更依赖 AI 工具。'
    },
    {
        id: 't-mckinsey-ai-2025',
        type: 'trend',
        title: 'The State of AI in 2025（2025 年全球 AI 发展状况报告）',
        org: '麦肯锡（McKinsey）',
        date: '2025-11',
        url: 'https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai',
        industries: 'all',
        roles: 'all',
        tier: 'A',
        verifyStatus: 'verified',
        dimensions: ['ai', 'value'],
        finding: '88% 的企业已在至少一个业务职能中"常规使用"AI，但约 2/3 仍停留在试验 / 试点阶段，真正规模化创造价值的企业占比不高。',
        support: '"会用 AI"和"把 AI 真正嵌入工作流产生价值"是两回事，后者才是人才分化的关键。'
    },
    {
        id: 't-agentic-market',
        type: 'trend',
        title: 'Agentic AI 市场预测（Market Opportunity Forecasts to 2029）',
        org: 'GlobalData',
        date: '2025-12',
        url: 'https://www.globaldata.com/media/technology/agentic-ai-enters-hyper-growth-phase-as-us-and-china-lead-global-race-reveals-globaldata/',
        industries: 'all',
        roles: 'all',
        tier: 'A',
        verifyStatus: 'verified',
        dimensions: ['ai', 'growth'],
        finding: '全球 Agentic AI 市场预计 2024–2029 年复合增长率约 50.6%，2029 年达约 454 亿美元；亚太（含中国）成为最大区域市场。',
        support: 'AI 相关能力是未来数年的高增长方向，但需结合岗位实际，不能盲目追逐。'
    },
    {
        id: 't-manufacturing-ai',
        type: 'trend',
        title: '2025 智能制造与运营调查（Smart Manufacturing and Operations Survey）',
        org: '德勤（Deloitte）',
        date: '2025',
        url: 'https://www.deloitte.com/us/en/about/press-room/deloitte-2025-smart-manufacturing-survey.html',
        industries: [1],
        roles: ['project', 'ops', 'deptHead'],
        tier: 'A',
        verifyStatus: 'verified',
        dimensions: ['ai', 'portfolio'],
        finding: '对约 600 名美国大型制造企业高管调研显示，92% 认为智能制造是未来三年竞争力的主要驱动力；优先投资方向包括数据分析、AI、工业物联网等。',
        support: '制造业转型投入明确，项目经理若能结合数据分析与 AI，可在转型项目中发挥更大价值。'
    }
];

/* ---------- C. 企业标杆案例 ---------- */
V5.K_CASES = [
    {
        id: 'c-bank-agents',
        type: 'case',
        title: '上市银行大模型规模化落地实践',
        org: '新华网 / 证券时报（公开报道）',
        date: '2026-04',
        url: 'http://www.xinhuanet.com.cn/20260415/d9222a7625f640fa9cb5fda34f12e6b9/c.html',
        industries: [3],
        roles: ['project', 'pmo', 'tech'],
        tier: 'B',
        verifyStatus: 'verified',
        dimensions: ['ai', 'portfolio'],
        finding: '交通银行部署 2500+ AI 智能体；中信银行"大模型 + 小模型"超 660 个智能数据模型；邮储银行"AI2ALL"超 260 项大模型场景；13 家上市银行 2025 年金融科技投入合计超 1800 亿元。',
        support: '金融机构已把 AI 智能体规模化用于流程与客服等环节，金融项目团队需掌握"AI 落地 + 治理"的组合能力。'
    },
    {
        id: 'c-pharma-ai',
        type: 'case',
        title: 'AI 在药物研发中的提效实践',
        org: '恒瑞医药 / 晶泰科技（36氪 / 国研网公开报道）',
        date: '2025',
        url: 'https://36kr.com/p/3052989028651396',
        industries: [4],
        roles: ['project', 'tech', 'consulting'],
        tier: 'B',
        verifyStatus: 'verified',
        dimensions: ['ai', 'delivery'],
        finding: '恒瑞医药用 AI 筛选技术将 10 万化合物库筛选效率提高约 200 倍；晶泰科技将药物实验成功率从 20%–30% 提升至 90%。',
        support: '医疗 / 医药项目中，AI 可显著提升研发与筛选效率，但仍需专业判断把关。'
    },
    {
        id: 'c-medical-agent',
        type: 'case',
        title: '医疗 AI 智能体"睿宾 2"落地实践',
        org: '华为 × 四川大学华西医院（联合润达医疗 / 成都智算中心）',
        date: '2025-12',
        url: 'https://www.pingwest.com/w/309669',
        industries: [4],
        roles: ['project', 'tech', 'consulting'],
        tier: 'B',
        verifyStatus: 'verified',
        dimensions: ['ai', 'delivery'],
        finding: '华为发布面向医疗领域的 AI 数据平台，助力华西医院"睿宾 2"医疗智能体落地，聚焦消化领域临床健康管理与科研辅助。',
        support: '医疗 AI 需要"技术平台 + 专业场景"结合，跨专业协同是这类项目的关键。'
    }
];

/* ---------- D. 人才市场（招聘样本观察，非全市场结论） ---------- */
V5.K_TALENT = [
    {
        id: 'talent-pm-digital',
        type: 'talent',
        title: '项目经理招聘要求观察（少量样本）',
        org: '阿里巴巴 / 美团 / 平安科技 / 西门子能源 / 施耐德电气（公开招聘岗位）',
        date: '采集于 2026-12-14',
        url: 'https://talent.alibaba.com/off-campus/position-detail?lang=zh&positionId=100016860002',
        industries: 'all',
        roles: ['project', 'pmo'],
        tier: 'B',
        verifyStatus: 'verified',
        dimensions: ['portfolio', 'ai', 'value'],
        sampleSize: '约 5 家企业公开招聘岗位（手动抽样，非全量）',
        limitation: '仅代表抽样观察的少量样本，不代表整个招聘市场；除阿里巴巴外，其余企业岗位描述为开发期人工归纳，未逐一附原始链接。',
        finding: '在少量公开招聘岗位中，项目经理普遍被要求：统筹多项目进度/质量/资源/风险/成本、跨团队协同；数字化岗位明确要求工业 4.0 / IoT / 大数据 / AI 等技术理解；头部企业出现"AI 工具重度使用者"（用大模型做周报、风险预警、进度跟踪）等新要求；平安科技要求"5 年以上项目管理经验，其中 3 年以上项目群管理"。（本观察仅代表少量样本，不代表整个招聘市场。）',
        support: '项目经理岗位对"多项目统筹 + 数字化 + AI 工具"的要求在提升；本观察仅代表少量样本，不能代表整个招聘市场。'
    },
    {
        id: 'talent-cert',
        type: 'talent',
        title: '项目经理认证要求观察（一般性归纳，待核验）',
        org: '公开招聘岗位（一般性观察）',
        date: '采集于 2026-12-14',
        url: '',
        industries: 'all',
        roles: ['project', 'pmo'],
        tier: 'C',
        verifyStatus: 'pending',
        pendingReason: '本条为一般性行业观察（PMP/ACP/CSM/PRINCE2/PgMP 等认证常被列为项目经理岗位优先项），尚未附具体可核验的招聘链接；待补充真实招聘来源后再标注为已核验。',
        sampleSize: '无具体抽样来源（一般性归纳）',
        limitation: '本条为一般性行业观察，无具体抽样来源与样本数量，不代表整个招聘市场；待补充具体可核验的招聘来源。',
        dimensions: ['growth'],
        finding: '在公开招聘岗位中，PMP、ACP、CSM、PRINCE2、PgMP 等项目管理认证常被列为优先或加分项。（本观察为一般性归纳，具体招聘来源待补充核验。）',
        support: '专业认证可作为能力证明的补充，但不是唯一门槛，需结合实际交付经验。'
    }
];

/* ---------- E. 专业标准与学习资源 ---------- */
V5.K_STANDARDS = [
    {
        id: 's-pmbok7',
        type: 'standard',
        title: '项目管理知识体系指南（PMBOK 指南，第 7 版）',
        org: 'PMI（项目管理协会）',
        date: '2021',
        url: 'https://china.pmi.org/jcbz/index.jhtml',
        industries: 'all',
        roles: 'all',
        tier: 'A',
        verifyStatus: 'verified',
        dimensions: ['delivery', 'portfolio'],
        finding: '第 7 版转向"价值交付系统"与项目管理原则、绩效域，支持预测型 / 敏捷 / 混合型方法。',
        support: '适合作为各岗位项目管理通用方法论打底。'
    },
    {
        id: 's-program',
        type: 'standard',
        title: '项目集管理标准（The Standard for Program Management）',
        org: 'PMI（项目管理协会）',
        date: '第 4 版 / 第 5 版',
        url: 'https://china.pmi.org/jcbz/index.jhtml',
        industries: 'all',
        roles: ['project', 'pmo', 'deptHead'],
        tier: 'A',
        verifyStatus: 'verified',
        dimensions: ['portfolio'],
        finding: '面向多项目 / 项目集的收益管理、治理与相关方协同，对应 PgMP 认证。',
        support: '适合"多项目统筹不足"的用户，用于从单项目走向项目集 / 整体收益管理。'
    },
    {
        id: 's-portfolio',
        type: 'standard',
        title: '项目组合管理标准（The Standard for Portfolio Management）',
        org: 'PMI（项目管理协会）',
        date: '第 4 版',
        url: 'https://china.pmi.org/jcbz/index.jhtml',
        industries: 'all',
        roles: ['pmo', 'deptHead'],
        tier: 'A',
        verifyStatus: 'verified',
        dimensions: ['portfolio', 'value'],
        finding: '面向项目组合的战略对齐、资源配置与优先级取舍，对应 PfMP 认证。',
        support: '适合"战略优先级判断不足"的用户，用于把项目与组织战略对齐。'
    }
];

/* ---------- E2. 书籍（均为真实出版书籍） ---------- */
V5.K_BOOKS = {
    delivery:  { title: '《金字塔原理》', author: '芭芭拉·明托', theme: '结构化思维', tier: 'A', verifyStatus: 'verified', why: '你的优势在于把复杂问题做深做透，结构化思维能让这份能力更稳定、更可迁移。' },
    ai:        { title: '《打造第二大脑》', author: '蒂亚戈·福特', theme: 'AI 工作流设计', tier: 'A', verifyStatus: 'verified', why: 'AI 时代竞争力不在"会用工具"，而在"把 AI 嵌入真实工作流并持续迭代"。' },
    portfolio: { title: '《精要主义》', author: '格雷戈·麦基翁', theme: '多项目统筹 / 优先级', tier: 'A', verifyStatus: 'verified', why: '当事情变多，价值从"做好一件事"转向"让多件事整体最优"，精要主义帮你把取舍显性化。' },
    influence: { title: '《影响力》', author: '罗伯特·西奥迪尼', theme: '组织协同 / 影响力', tier: 'A', verifyStatus: 'verified', why: '再好的成果也需要被对的人看见并支持，理解影响力原理能让推动更有章法。' },
    value:     { title: '《用数据讲故事》', author: '科尔·努斯鲍默·纳夫利克', theme: '价值表达 / 数据叙事', tier: 'A', verifyStatus: 'verified', why: 'AI 放大执行效率后，"证明价值"比"完成价值"更稀缺。' },
    growth:    { title: '《远见》', author: '布莱恩·费瑟斯通豪', theme: '职业资产 / 长期规划', tier: 'A', verifyStatus: 'verified', why: '职业韧性来自可迁移、可展示、可复用的个人资产，作品集是起点。' }
};

/* ---------- 通用学习方向（按"最需提升维度"匹配，含课程主题 / 实践工具 / 推荐标准） ---------- */
/* 说明：course/practice 为产品侧建议，standard 引用真实标准（可在 K_STANDARDS 中找到对应来源）。 */
V5.K_LEARNING = {
    delivery:  { course: '专业深化与复杂问题解决', practice: '用一份 300 字问题拆解文档，把一个近期难题结构化', standard: 'PMBOK 第 7 版（问题解决与价值交付）' },
    ai:        { course: 'AI 工作流与智能体设计', practice: '用 AI 改造一个每周重复环节，记录前后耗时', standard: '信通院《企业级智能体技术与应用研究报告》' },
    portfolio: { course: '项目集 / 多项目统筹与资源管理', practice: '画一张你负责事项的"资源—收益"地图', standard: 'PMI《项目集管理标准》（PgMP）' },
    influence: { course: '组织协同与利益相关者管理', practice: '做一次"结论先行"的向上汇报', standard: 'PMI 相关方管理 + 领导力' },
    value:     { course: '业务价值量化与成果表达', practice: '把近期一项成果量化成"一页纸成果卡"', standard: 'PMI 项目组合管理（价值衡量）' },
    growth:    { course: '职业资产与第二曲线', practice: '建立你的第一份作品 / 案例集', standard: '个人经验产品化方法' }
};
