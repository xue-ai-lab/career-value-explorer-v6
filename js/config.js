/* ============================================================
   《项目管理的段位测评报告》 V6.0 — 配置层（内容与规则）
   说明：本文件只放"内容与规则"，不放运行逻辑。
   产品定位：帮助职场人看清当前项目管理段位，找到下一阶段能力突破口。

   评分双轨设计（关键）：
   · 六维能力（scores）→ 画像/相对强弱（"你更擅长哪个方向"）
   · 行为成熟度（level 1–3）→ 段位（"你的整体打法有多成熟"）
   两者是独立概念：任何画像都可能处于任何段位（详见引擎注释）。
   ============================================================ */
window.V5 = window.V5 || {};

/* ---------- 一、六维能力模型 ---------- */
V5.DIMENSIONS = {
    delivery:  { id: 'delivery',  name: '专业交付与问题解决', short: '专业交付', icon: '🎯', color: '#4F46E5', desc: '独立拆解复杂问题并高质量交付', anchors: ['能独立拆解并交付常规问题', '面对模糊问题仍能建立解决路径', '在质量/时间/成本间做专业权衡'] },
    ai:        { id: 'ai',        name: 'AI协同与工作重构',   short: 'AI协同',   icon: '🤖', color: '#7C3AED', desc: '把AI融入工作流、判断其输出可靠性', anchors: ['能识别哪些环节适合交给AI', '能把AI融入工作流程并提效', '能重构工作流、沉淀可复用AI实践'] },
    portfolio: { id: 'portfolio', name: '多项目统筹与资源配置', short: '多项目统筹', icon: '🧩', color: '#F59E0B', desc: '多线并行下判断优先级、优化整体收益', anchors: ['能对多任务排序', '能处理资源冲突与依赖', '能权衡局部目标与整体收益并取舍'] },
    influence: { id: 'influence', name: '组织协同与影响力',   short: '组织协同',  icon: '🤝', color: '#0D9488', desc: '跨部门沟通、推动共识与决策', anchors: ['能跨部门沟通协调', '能推动不同立场达成共识', '能影响决策并让事情真正落地'] },
    value:     { id: 'value',     name: '价值量化与成果表达', short: '价值表达',  icon: '📊', color: '#0284C7', desc: '识别业务价值、用数据呈现成果', anchors: ['能把成果讲清楚', '能把成果转化为可衡量指标', '能证明自己的业务贡献并沉淀表达'] },
    growth:    { id: 'growth',    name: '职业资产与发展韧性', short: '职业资产',  icon: '🌱', color: '#059669', desc: '沉淀方法、积累作品、探索新机会', anchors: ['有意识地沉淀经验', '能把经验变成方法/案例/作品', '能为晋升/转型/副业等提前储备资产'] }
};
V5.DIM_ORDER = ['delivery', 'ai', 'portfolio', 'influence', 'value', 'growth'];
V5.DIM_VERB = {
    delivery: '把专业问题做深做透', ai: '借助AI重构工作方式', portfolio: '统筹多项目与资源',
    influence: '推动协同与决策', value: '量化并表达成果价值', growth: '沉淀可迁移的个人资产'
};

/* ---------- 二、六种职业画像（方向特征，与段位是两个概念） ---------- */
V5.PROFILES = {
    specialist: {
        id: 'specialist', name: '专业深耕者', icon: '🎯', signature: 'delivery',
        tagline: '把难题拆开、吃透、做对，这种深度本身就是护城河',
        intro: '面对复杂和模糊的问题，你的第一反应是抓住关键结构，把大问题拆成能落地的小步骤。你的价值在于：再难的专业问题，交给你，能有一个靠谱的交付。',
        strengths: [
            { title: '复杂问题拆解能力', detail: '面对没有现成答案的问题，你系统地把大问题拆成可执行的小步骤。这种结构化思考，是团队最依赖你的地方。' },
            { title: '对交付品质有内在标准', detail: '你交付的不仅是"做完"，更是"做对、做透"。这种对品质的自我要求，让你成为稀缺的可靠来源。' },
            { title: '在专业方向上持续积累', detail: '你愿意在一个方向上花时间深耕，把经验变成真正的判断力。这种判断力，是临时抱佛脚无法企及的。' }
        ],
        limits: [
            { title: '专业深度需要被更多人看见', detail: '你有时默认"做得好自然会被认可"。但成果的价值需要被量化、被表达，才会转化为影响力和机会。' },
            { title: '警惕在单一维度上过度用力', detail: '深度带来护城河，但也可能让你错过领域交叉处的机会。当AI开始覆盖大量"深度知识"时，你的价值会越来越取决于"能连接多少其他领域"。' }
        ]
    },
    aiExplorer: {
        id: 'aiExplorer', name: 'AI转型探索者', icon: '🤖', signature: 'ai',
        tagline: '别人还在观望变化，你已经在把 AI 变成项目的生产力',
        intro: '面对新技术，你的第一反应是好奇而不是防御。你不满足于"一直这么做"，而是主动想：这件事能不能更快、更省、更好地交付。',
        strengths: [
            { title: '主动落地新工具', detail: '你不只是"知道AI很火"，而是真的把它用进工作、跑通流程。这种"从了解到落地"的能力，比单纯会用一个工具重要得多。' },
            { title: '把经验沉淀成可复用工作流', detail: '你会把用出来的方法整理成流程、提示词或模板，让一次性尝试变成可复用的资产。' },
            { title: '对变化的心理弹性', detail: '当工作方式被重构时，你的第一反应是适应和学习，而不是焦虑和抵触。' }
        ],
        limits: [
            { title: '从"用得顺"到"价值说得清"', detail: 'AI能提效，但提效的价值需要被量化才能被认可。学会把"省了多少时间、提了多少产出"讲清楚。' },
            { title: '技术之外，保持专业判断', detail: 'AI的产出再快，也需要你来判断"对不对、该不该用"。别让工具的高效替代了你自己的专业判断。' }
        ]
    },
    coordinator: {
        id: 'coordinator', name: '统筹协调者', icon: '🧩', signature: 'portfolio',
        tagline: '项目一多，你反而更清楚先做哪件、该舍弃哪件',
        intro: '当多项目、多资源同时压过来，你不会被"都很重要"困住，而是本能地判断优先级、调配资源、权衡整体收益。',
        strengths: [
            { title: '优先级判断与资源调配', detail: '你能在有限的资源里，判断什么最值得投入、什么可以延后或舍弃。这种"做对的选择"的能力，比"把每件事都做好"更稀缺。' },
            { title: '跨项目整体视角', detail: '你不只看单个项目，而会看多个项目之间的关系和整体收益。当局部最优和整体最优冲突时，你更愿意为整体让路。' },
            { title: '在模糊中建立行动秩序', detail: '面对一团乱麻的待办，你能快速理出头绪、排出节奏。' }
        ],
        limits: [
            { title: '从"自己统筹"到"让别人也会统筹"', detail: '一个人的调度能力有天花板。当影响范围扩大，关键是让团队里更多人具备优先级判断力。' },
            { title: '统筹成果需要被看见', detail: '多项目统筹的成果常常"看不见"。学会把你的调度判断和整体收益讲清楚，价值才会被认可。' }
        ]
    },
    connector: {
        id: 'connector', name: '组织连接者', icon: '🤝', signature: 'influence',
        tagline: '你看见的不只是任务，更是任务背后的人与立场',
        intro: '你往往是那个让协作真正发生的人。你敏锐地感知每个人的状态和立场，在部门之间建立信任、推动共识、让事情往前走。',
        strengths: [
            { title: '人际洞察与共情力', detail: '你能捕捉到他人没说出口的信息，预判冲突、提前化解。' },
            { title: '推动共识与决策', detail: '你不仅理解人，还能把不同立场的人拉到一起、找到共同点、推动事情往前走。' },
            { title: '跨界翻译能力', detail: '你能把技术语言翻译成业务语言、把战略目标翻译成执行动作。' }
        ],
        limits: [
            { title: '影响力需要被结果背书', detail: '协调和沟通的价值容易被当作"软能力"而低估。学会用结果和数据为你的影响力背书。' },
            { title: '在必要时承担"被不喜欢"', detail: '和谐是你的舒适区，但有些关键决策天然伴随冲突。学会在必要时坚持立场。' }
        ]
    },
    valueOperator: {
        id: 'valueOperator', name: '价值经营者', icon: '📊', signature: 'value',
        tagline: '你不只把项目做成，更知道怎么让别人看清它的价值',
        intro: '你相信"做得好"和"讲得清"同样重要。你会本能地把成果拆成可衡量的指标，把影响说成业务和决策者能听懂的语言。',
        strengths: [
            { title: '把成果转化为可衡量的价值', detail: '你不满足于"完成了"，而会追问"创造了什么价值、怎么衡量"。' },
            { title: '业务视角与成果叙事', detail: '你能把执行层面的成果，翻译成业务和决策者关心的语言。' },
            { title: '把过程沉淀为可展示的成果', detail: '你习惯把工作整理成案例、数据或报告，而不是让它散落在日常里。' }
        ],
        limits: [
            { title: '表达要以真实交付为地基', detail: '量化成果很重要，但它必须建立在真实的专业交付之上。如果"讲"跑在了"做"前面，长期会透支信任。' },
            { title: '从"汇报成果"到"沉淀资产"', detail: '除了向上汇报，也要把表达用于对外展示和长期积累。' }
        ]
    },
    driver: {
        id: 'driver', name: '项目推动者', icon: '🚀', signature: 'growth',
        tagline: '你不只做今天的项目，更在把每一次推进变成下一步的底气',
        intro: '你习惯跳出眼前的任务，思考"这件事对我的长期方向意味着什么"。你会主动积累能力、沉淀经验、探索新的可能，让每一次推动都成为可带走的资产。',
        strengths: [
            { title: '持续推动与结果导向', detail: '面对反复和阻力，你依然能持续把事情往前推。这种"不轻易停下"的韧性，是长期职业成长最稀缺的品质。' },
            { title: '把经验沉淀成可复用资产', detail: '你擅长把散落的经验整理成方法、作品或案例，让能力变得可迁移。' },
            { title: '对机会保持开放和探索', detail: '你不把职业当成一条固定轨道，而是愿意探索转型、副业或第二曲线的可能。' }
        ],
        limits: [
            { title: '从"想得清楚"到"落得下去"', detail: '长期规划需要行动闭环，否则容易停在洞察层面。' },
            { title: '探索需要收敛到少数方向', detail: '可能性太多会稀释投入。真正的成长，往往产生于"选定一个方向持续深耕"。' }
        ]
    }
};
V5.PROFILE_BY_DIMENSION = { delivery: 'specialist', ai: 'aiExplorer', portfolio: 'coordinator', influence: 'connector', value: 'valueOperator', growth: 'driver' };

/* ---------- 三、项目管理段位（4 级，基于行为成熟度 level 1–3，与画像独立） ---------- */
V5.RANKS = {
    rank1: { id: 'rank1', name: '入门筑基', level: '段位一', icon: '🌱', color: '#64748B', min: 0, max: 24,  tagline: '正在建立项目管理的底层方法和手感', desc: '你已经接触项目管理的基本环节，目前更多是在学习和适应中，把"知道怎么做"变成"真正做得到"。这是每个人都会经历的起点，也是打牢地基的关键阶段。', focus: '先建立一套稳定的基本功：目标拆解、计划排期、进度跟踪、复盘总结。' },
    rank2: { id: 'rank2', name: '熟练精进', level: '段位二', icon: '⚙️', color: '#0EA5E9', min: 25, max: 49, tagline: '能独立把项目推动起来，但还在打磨系统方法', desc: '你已经能独立负责项目的推进和交付，对常见问题有自己的解法。当前更关键的是把"靠个人经验"升级为"靠可复用的方法"，让能力更稳定、更可迁移。', focus: '把隐性的经验显性化：沉淀检查清单、模板和决策依据，让交付不再依赖临场发挥。' },
    rank3: { id: 'rank3', name: '骨干统筹', level: '段位三', icon: '🧭', color: '#F59E0B', min: 50, max: 74, tagline: '能统筹多项目与资源，对整体收益负责', desc: '你已经能从多项目、多资源的视角做判断和取舍，开始对"整体收益"而非"单个项目"负责。这时的挑战从"把事情做好"转向"让多件事整体最优，并让更多人理解和支持"。', focus: '把统筹判断和整体收益讲清楚，同时把个人能力转化为组织能力。' },
    rank4: { id: 'rank4', name: '资深引领', level: '段位四', icon: '🏆', color: '#D97706', min: 75, max: 100, tagline: '能引领方向、推动组织协同，让价值放大', desc: '你具备在不确定中做战略取舍、推动跨组织协同、并让长期价值落地的影响力。这个阶段的重点不再是"自己多强"，而是"如何让更多人、更多资源围绕正确的方向运转"。', focus: '把经验系统化、资产化，放大影响范围，并为第二曲线做准备。' }
};
V5.RANK_ORDER = ['rank1', 'rank2', 'rank3', 'rank4'];

/* ---------- 四、10 道测评题（6 核心通用 + 2 岗位 + 1 行业 + 1 年限 = 10）
   level 说明：1=被动/硬扛/回避；2=专业/主动/协同；3=系统/战略/组织/资产。 ---------- */

/* 6 道核心通用题 */
V5.CORE_QUESTIONS = [
    { id: 'c1', scenario: '手头同时有 4 个项目在推进，但人手和时间只够认真推 2 个。', question: '面对这种情况，你更可能先怎么做？',
      options: [
        { text: '先保交付质量最高、最紧急的，其余延后', scores: { delivery: 2 }, level: 2 },
        { text: '按"对整体目标影响大小"排序，主动砍掉低价值的两个', scores: { portfolio: 2 }, level: 3 },
        { text: '用 AI / 模板把重复环节批量处理，腾出人手', scores: { ai: 2 }, level: 2 },
        { text: '先和相关方说清现实，重新对齐交付预期', scores: { influence: 1, portfolio: 1 }, level: 2 } ] },
    { id: 'c2', scenario: '两个部门对同一个项目的目标和节奏有分歧，你的推进卡住了。', question: '你更可能怎么做？',
      options: [
        { text: '先理解双方立场，再找双方都能接受的共同目标', scores: { influence: 2 }, level: 2 },
        { text: '把分歧拆成可讨论的选项，用数据辅助判断', scores: { value: 1, influence: 1 }, level: 2 },
        { text: '跳出来看，什么对组织整体最有利', scores: { portfolio: 2 }, level: 3 },
        { text: '小步试一个折中方案，用结果说话', scores: { delivery: 1 }, level: 1 } ] },
    { id: 'c3', scenario: '项目交付中遇到一个没有现成答案的复杂专业问题。', question: '你更可能怎么处理？',
      options: [
        { text: '系统地把大问题拆成可执行的小步骤，逐个攻破', scores: { delivery: 2 }, level: 2 },
        { text: '先查资料 / 问同行，借鉴已有解法再定制', scores: { delivery: 1, growth: 1 }, level: 2 },
        { text: '用 AI 辅助梳理思路、生成备选方案，再自己判断', scores: { ai: 1, delivery: 1 }, level: 2 },
        { text: '拉上有经验的人一起讨论，快速对齐解法', scores: { influence: 1, delivery: 1 }, level: 2 } ] },
    { id: 'c4', scenario: '项目里一个每周重复的环节，AI 现在能代劳一部分。', question: '你通常会怎么对待它？',
      options: [
        { text: '先摸清 AI 的边界和出错点，再设计怎么融入', scores: { ai: 2 }, level: 3 },
        { text: '直接上手，边用边改，先把流程跑通', scores: { ai: 1, delivery: 1 }, level: 2 },
        { text: '把用出的方法沉淀成团队可复用的流程 / 模板', scores: { ai: 1, growth: 1 }, level: 3 },
        { text: '先量化能省多少时间 / 成本，再决定投入', scores: { value: 2 }, level: 2 } ] },
    { id: 'c5', scenario: '项目明明做成了，但上级 / 合作方看不出它的价值。', question: '你更可能怎么做？',
      options: [
        { text: '把成果拆成可衡量的指标，用数据呈现', scores: { value: 2 }, level: 3 },
        { text: '讲清成果对业务 / 团队的实际影响', scores: { value: 1, influence: 1 }, level: 2 },
        { text: '把过程和结果整理成案例，方便日后复用展示', scores: { growth: 1, value: 1 }, level: 2 },
        { text: '先把事情做到无可挑剔，用结果证明', scores: { delivery: 1 }, level: 1 } ] },
    { id: 'c6', scenario: '长期看，你负责的项目会越来越多，但人力和预算没怎么变。', question: '你更可能怎么做？',
      options: [
        { text: '主动砍掉不产生价值的事，重新定义"该做什么"', scores: { portfolio: 2 }, level: 3 },
        { text: '重新设计流程，用更少资源做更多', scores: { ai: 1, portfolio: 1 }, level: 2 },
        { text: '把投入产出算清楚，推动组织重新配资源', scores: { value: 2 }, level: 3 },
        { text: '把精力聚焦在最能形成个人壁垒的事上', scores: { growth: 1, delivery: 1 }, level: 2 } ] }
];

/* 岗位专属题（每个岗位 2 道，按 jobKey 匹配） */
V5.JOB_QUESTIONS = {
    project: [
        { id: 'j-project-1', scenario: '两个项目都要用同一批关键资源，都在催你。', question: '你更可能怎么处理？',
          options: [
            { text: '摆事实重排优先级，和双方对齐', scores: { influence: 1, portfolio: 1 }, level: 2 },
            { text: '按整体收益排序，保关键、延次要', scores: { portfolio: 2 }, level: 3 },
            { text: '自己多扛、加班兼顾', scores: { delivery: 1 }, level: 1 },
            { text: '把冲突和影响算清，向上汇报定夺', scores: { value: 1, influence: 1 }, level: 2 } ] },
        { id: 'j-project-2', scenario: '项目指标达标了，却给下游团队增加了额外成本。', question: '你更可能怎么做？',
          options: [
            { text: '主动把跨环节成本摆出来，推动重新定义"达标"', scores: { value: 2 }, level: 3 },
            { text: '和下游团队一起找既达标又不拖累整体的方案', scores: { influence: 2 }, level: 2 },
            { text: '在个人目标与整体收益之间权衡，调整推进节奏', scores: { portfolio: 2 }, level: 3 },
            { text: '记录这次取舍的教训，沉淀成后续判断依据', scores: { growth: 2 }, level: 2 } ] }
    ],
    pmo: [
        { id: 'j-pmo-1', scenario: '公司项目很多，但各自为战，重复建设和资源浪费明显。', question: '你更可能怎么推进？',
          options: [
            { text: '推动建立统一的项目分级和立项门槛', scores: { portfolio: 2 }, level: 3 },
            { text: '把重复项目的数据摆出来，推动决策层整合', scores: { value: 1, influence: 1 }, level: 2 },
            { text: '建立跨项目的资源池和共享机制', scores: { portfolio: 1, influence: 1 }, level: 2 },
            { text: '先选一两个试点，做出成效再推广', scores: { delivery: 1 }, level: 2 } ] },
        { id: 'j-pmo-2', scenario: '你发现多个项目"成功"只停留在进度达标，真正的业务价值没人说得清。', question: '你更可能怎么做？',
          options: [
            { text: '推动用统一的业务价值指标重新衡量项目', scores: { value: 2 }, level: 3 },
            { text: '组织一次价值复盘，让各项目负责人讲清贡献', scores: { influence: 2 }, level: 2 },
            { text: '建立项目组合的价值看板，定期回顾取舍', scores: { portfolio: 1, value: 1 }, level: 3 },
            { text: '把价值衡量方法沉淀成模板，供全员复用', scores: { growth: 1, value: 1 }, level: 2 } ] }
    ],
    product: [
        { id: 'j-product-1', scenario: '需求方提了很多需求，但资源有限，很多需求方向互相矛盾。', question: '你更可能怎么判断？',
          options: [
            { text: '先判断哪些需求真正解决用户 / 业务的核心问题', scores: { portfolio: 1, value: 1 }, level: 2 },
            { text: '用数据或用户反馈验证需求的真实性和优先级', scores: { value: 2 }, level: 2 },
            { text: '和相关方对齐目标，砍掉低价值需求', scores: { influence: 1, portfolio: 1 }, level: 2 },
            { text: '用小成本试点，验证需求价值再决定', scores: { delivery: 1 }, level: 1 } ] },
        { id: 'j-product-2', scenario: '技术和业务对一个需求的实现方案有不同意见，进度被卡住。', question: '你更可能怎么做？',
          options: [
            { text: '先理解双方顾虑，找到都能接受的方案', scores: { influence: 2 }, level: 2 },
            { text: '把业务目标和实现成本摆在一起，用数据权衡', scores: { value: 1, portfolio: 1 }, level: 2 },
            { text: '拆分需求，先做价值最高的部分', scores: { portfolio: 2 }, level: 2 },
            { text: '用 AI 快速做一版原型，让双方直观对齐', scores: { ai: 1, delivery: 1 }, level: 3 } ] }
    ],
    tech: [
        { id: 'j-tech-1', scenario: '一个线上问题很复杂，涉及多个模块，一时难以定位。', question: '你更可能怎么排查？',
          options: [
            { text: '系统地缩小范围、逐个排除，定位根因', scores: { delivery: 2 }, level: 2 },
            { text: '用 AI 辅助分析日志和代码，加速定位', scores: { ai: 1, delivery: 1 }, level: 2 },
            { text: '拉上相关模块的同事一起排查', scores: { influence: 1, delivery: 1 }, level: 2 },
            { text: '把排查过程和结论记下来，沉淀成排查手册', scores: { growth: 1, delivery: 1 }, level: 3 } ] },
        { id: 'j-tech-2', scenario: '你熟悉的部分工作，AI 现在能代劳，你担心自己的价值被削弱。', question: '你更可能怎么做？',
          options: [
            { text: '主动把 AI 用进工作，把省下的时间投向更难的问题', scores: { ai: 1, delivery: 1 }, level: 3 },
            { text: '深入更难、更专业的方向，做到更难被替代', scores: { delivery: 2 }, level: 2 },
            { text: '把 AI 用出的经验沉淀成团队可复用的工作流', scores: { ai: 1, growth: 1 }, level: 3 },
            { text: '把 AI 带来的效率提升量化出来，让价值被看见', scores: { value: 2 }, level: 2 } ] }
    ],
    ops: [
        { id: 'j-ops-1', scenario: '业务目标定了，但各环节各自为政，整体进度和效果不理想。', question: '你更可能怎么做？',
          options: [
            { text: '把目标拆解到各环节，明确责任和节奏', scores: { portfolio: 2 }, level: 2 },
            { text: '和相关方对齐，推动跨环节协同', scores: { influence: 2 }, level: 2 },
            { text: '用数据持续跟踪，及时发现问题', scores: { value: 1, portfolio: 1 }, level: 2 },
            { text: '把流程标准化，减少扯皮和返工', scores: { growth: 1, delivery: 1 }, level: 3 } ] },
        { id: 'j-ops-2', scenario: '大量重复性事务占据了团队大部分精力。', question: '你更可能怎么解决？',
          options: [
            { text: '用 AI / 自动化工具替代重复环节，解放人力', scores: { ai: 2 }, level: 3 },
            { text: '重新梳理流程，砍掉不必要的事务', scores: { portfolio: 1, delivery: 1 }, level: 2 },
            { text: '把自动化带来的效率提升量化出来', scores: { value: 2 }, level: 2 },
            { text: '把优化后的流程沉淀成标准模板', scores: { growth: 1, ai: 1 }, level: 2 } ] }
    ],
    teamLead: [
        { id: 'j-team-1', scenario: '团队成员能力参差，重点项目进度受影响。', question: '你更可能怎么做？',
          options: [
            { text: '摸清每个人的长短板，合理分配任务', scores: { portfolio: 1, influence: 1 }, level: 2 },
            { text: '培养关键成员，把个人能力转化为团队能力', scores: { influence: 1, growth: 1 }, level: 3 },
            { text: '自己顶到关键环节，先保证交付', scores: { delivery: 1 }, level: 1 },
            { text: '建立清晰的协作机制和检查点', scores: { portfolio: 2 }, level: 2 } ] },
        { id: 'j-team-2', scenario: '团队很忙，但产出的价值上级看不到。', question: '你更可能怎么做？',
          options: [
            { text: '把团队成果量化，用数据向上呈现', scores: { value: 2 }, level: 2 },
            { text: '讲清团队对业务目标的实际贡献', scores: { value: 1, influence: 1 }, level: 2 },
            { text: '砍掉低价值工作，聚焦核心目标', scores: { portfolio: 2 }, level: 3 },
            { text: '沉淀团队的方法和成果，形成可展示的资产', scores: { growth: 1, value: 1 }, level: 2 } ] }
    ],
    deptHead: [
        { id: 'j-dept-1', scenario: '部门资源有限，多个重要目标都要推进。', question: '你更可能怎么取舍？',
          options: [
            { text: '明确取舍，把资源集中在最关键的目标上', scores: { portfolio: 2 }, level: 3 },
            { text: '把目标和资源匹配情况向上汇报，争取支持', scores: { value: 1, influence: 1 }, level: 2 },
            { text: '推动跨部门协同，共享资源', scores: { influence: 1, portfolio: 1 }, level: 2 },
            { text: '用 AI / 工具提升整体效率，释放资源', scores: { ai: 1 }, level: 2 } ] },
        { id: 'j-dept-2', scenario: '你需要在不确定中做出一个影响较大的决策。', question: '你更可能怎么决策？',
          options: [
            { text: '收集信息、量化各方案的收益与风险', scores: { value: 2 }, level: 2 },
            { text: '听取关键相关方意见，形成共识', scores: { influence: 2 }, level: 2 },
            { text: '小步试点，用结果验证再推广', scores: { delivery: 1 }, level: 2 },
            { text: '从长期战略角度判断，而非只看眼前', scores: { growth: 1, portfolio: 1 }, level: 3 } ] }
    ],
    consulting: [
        { id: 'j-consult-1', scenario: '客户的问题很模糊，一时难以定位真正的需求。', question: '你更可能怎么入手？',
          options: [
            { text: '系统地访谈和梳理，定位问题的本质', scores: { delivery: 2 }, level: 2 },
            { text: '用 AI 辅助搜集资料、整理行业案例，加速分析', scores: { ai: 1, delivery: 1 }, level: 2 },
            { text: '和客户关键人深入沟通，对齐真正诉求', scores: { influence: 1, value: 1 }, level: 2 },
            { text: '把方法沉淀成诊断框架，日后复用', scores: { growth: 2 }, level: 3 } ] },
        { id: 'j-consult-2', scenario: '方案交付了，但客户觉得没落地、价值不清晰。', question: '你更可能怎么补救？',
          options: [
            { text: '把方案的价值和收益量化，讲清落地路径', scores: { value: 2 }, level: 2 },
            { text: '和客户一起制定落地计划，推动执行', scores: { influence: 1, portfolio: 1 }, level: 3 },
            { text: '补充可执行的操作细节，让方案更落地', scores: { delivery: 1, value: 1 }, level: 2 },
            { text: '把交付经验沉淀成可复用的方法论', scores: { growth: 1 }, level: 2 } ] }
    ],
    other: [
        { id: 'j-other-1', scenario: '你负责的一件事推进缓慢，各方都在观望。', question: '你更可能怎么做？',
          options: [
            { text: '主动推动，明确责任人和时间点', scores: { portfolio: 2 }, level: 2 },
            { text: '和相关方沟通，消除顾虑', scores: { influence: 1, portfolio: 1 }, level: 2 },
            { text: '先做出一个小成果，用结果带动', scores: { delivery: 1 }, level: 1 },
            { text: '把价值和意义讲清楚，争取支持', scores: { value: 1, influence: 1 }, level: 2 } ] },
        { id: 'j-other-2', scenario: '手头工作越来越多，感觉自己在疲于应付。', question: '你更可能怎么调整？',
          options: [
            { text: '梳理优先级，砍掉不重要的', scores: { portfolio: 2 }, level: 2 },
            { text: '用 AI / 工具提效', scores: { ai: 2 }, level: 2 },
            { text: '把重复工作标准化', scores: { growth: 1, delivery: 1 }, level: 2 },
            { text: '向上沟通，重新分配', scores: { influence: 1, value: 1 }, level: 2 } ] }
    ]
};

/* 行业专属题（每个行业 1 道，按行业索引匹配） */
V5.INDUSTRY_QUESTIONS = {
    0: [ { id: 'i-it-1', scenario: '需求频繁变化，项目节奏不断被打乱。', question: '你更可能怎么应对？',
          options: [
            { text: '拥抱变化，用小步迭代快速响应', scores: { portfolio: 1, delivery: 1 }, level: 2 },
            { text: '和相关方约定变更的节奏和优先级规则', scores: { influence: 1, portfolio: 1 }, level: 3 },
            { text: '把需求拆成最小可行版本，先交付核心价值', scores: { value: 1, portfolio: 1 }, level: 2 },
            { text: '用 AI / 工具加速开发和测试，缩短迭代', scores: { ai: 2 }, level: 2 } ] } ],
    1: [ { id: 'i-mfg-1', scenario: '生产进度和交付质量之间出现矛盾。', question: '你更可能怎么处理？',
          options: [
            { text: '在质量和进度之间做专业权衡，找到平衡点', scores: { delivery: 2 }, level: 2 },
            { text: '和供应链 / 生产环节对齐，协同解决', scores: { influence: 1, portfolio: 1 }, level: 2 },
            { text: '用数据监控关键环节，提前预警', scores: { value: 1, portfolio: 1 }, level: 3 },
            { text: '把经验和标准沉淀下来，减少重复问题', scores: { growth: 1, delivery: 1 }, level: 2 } ] } ],
    2: [ { id: 'i-cons-1', scenario: '项目周期长、涉及环节多，风险和合规要求高。', question: '你更可能怎么推进？',
          options: [
            { text: '建立关键路径和风险清单，提前管控', scores: { portfolio: 2 }, level: 2 },
            { text: '和多方相关方持续对齐，避免信息断层', scores: { influence: 1, portfolio: 1 }, level: 2 },
            { text: '用数据跟踪进度和风险，及时汇报', scores: { value: 1 }, level: 2 },
            { text: '把复杂项目的经验沉淀成可复用的方法', scores: { growth: 1, delivery: 1 }, level: 3 } ] } ],
    3: [ { id: 'i-fin-1', scenario: '项目既要合规，又要快速响应业务变化。', question: '你更可能怎么平衡？',
          options: [
            { text: '在合规和效率之间找平衡，建立清晰边界', scores: { delivery: 1, portfolio: 1 }, level: 2 },
            { text: '和合规 / 风控相关方提前对齐，减少返工', scores: { influence: 2 }, level: 2 },
            { text: '用 AI / 工具辅助合规审查，提升效率', scores: { ai: 1, value: 1 }, level: 2 },
            { text: '把合规要点沉淀成检查清单，复用', scores: { growth: 1, delivery: 1 }, level: 3 } ] } ],
    4: [ { id: 'i-med-1', scenario: '专业门槛高，且质量和安全要求极其严格。', question: '你更可能怎么把握？',
          options: [
            { text: '坚持专业判断，把质量和安全放在首位', scores: { delivery: 2 }, level: 2 },
            { text: '和临床 / 专业相关方紧密协同', scores: { influence: 1, portfolio: 1 }, level: 2 },
            { text: '用数据 / AI 辅助诊断和流程，但保留人工判断', scores: { ai: 1, value: 1 }, level: 2 },
            { text: '把专业经验沉淀成标准和规范', scores: { growth: 2 }, level: 3 } ] } ],
    5: [ { id: 'i-edu-1', scenario: '内容 / 课程要频繁更新，且需要兼顾个性化。', question: '你更可能怎么提效？',
          options: [
            { text: '用 AI 辅助生成和个性化内容，提升效率', scores: { ai: 2 }, level: 2 },
            { text: '系统梳理内容和流程，标准化复用', scores: { portfolio: 1, growth: 1 }, level: 2 },
            { text: '和相关方（老师 / 学生 / 家长）对齐需求', scores: { influence: 1, value: 1 }, level: 2 },
            { text: '把内容效果量化，持续优化', scores: { value: 1, portfolio: 1 }, level: 3 } ] } ],
    6: [ { id: 'i-retail-1', scenario: '市场变化快，需要快速试错和迭代。', question: '你更可能怎么推进？',
          options: [
            { text: '小步快跑，用数据快速验证和调整', scores: { value: 1, delivery: 1 }, level: 2 },
            { text: '用 AI / 工具加速选品、营销和运营', scores: { ai: 2 }, level: 2 },
            { text: '和相关方（供应链 / 渠道）协同快速响应', scores: { influence: 1, portfolio: 1 }, level: 2 },
            { text: '把有效的做法沉淀成标准流程', scores: { growth: 1, portfolio: 1 }, level: 2 } ] } ],
    7: [ { id: 'i-logi-1', scenario: '供应链环节多，一个环节延误会影响全局。', question: '你更可能怎么做？',
          options: [
            { text: '建立全局视角，提前识别瓶颈和风险', scores: { portfolio: 2 }, level: 3 },
            { text: '和上下游环节紧密协同，共享信息', scores: { influence: 2 }, level: 2 },
            { text: '用数据 / AI 预测和优化调度', scores: { ai: 1, value: 1 }, level: 2 },
            { text: '把调度经验沉淀成可复用的规则', scores: { growth: 1, delivery: 1 }, level: 3 } ] } ],
    8: [ { id: 'i-gov-1', scenario: '流程和合规要求高，多方诉求需要平衡。', question: '你更可能怎么推动？',
          options: [
            { text: '在流程框架内推动，找到合规的推进路径', scores: { delivery: 1, portfolio: 1 }, level: 2 },
            { text: '平衡多方诉求，推动共识', scores: { influence: 2 }, level: 2 },
            { text: '把成果和意义讲清楚，争取支持', scores: { value: 1, influence: 1 }, level: 2 },
            { text: '把项目经验沉淀成规范，便于后续复用', scores: { growth: 1, delivery: 1 }, level: 2 } ] } ],
    9: [ { id: 'i-other-1', scenario: '行业变化和不确定性较高。', question: '你更可能怎么应对？',
          options: [
            { text: '密切关注变化，及时调整方向', scores: { growth: 1, portfolio: 1 }, level: 2 },
            { text: '用 AI / 工具提升分析和响应速度', scores: { ai: 1, delivery: 1 }, level: 2 },
            { text: '和相关方保持沟通，协同应对', scores: { influence: 1 }, level: 1 },
            { text: '聚焦核心价值，把事做深', scores: { delivery: 2 }, level: 2 } ] } ]
};

/* 工作年限专属题（每年限 1 道，影响情境难度与评价重点） */
V5.YEARS_QUESTIONS = {
    0: [ { id: 'y-0-1', scenario: '你刚接手一个任务，不太确定该怎么做，也不太敢问。', question: '你更可能怎么办？',
          options: [
            { text: '先自己查资料、试一下，再带着问题请教', scores: { delivery: 1, growth: 1 }, level: 2 },
            { text: '主动找前辈 / 同事请教，快速上手', scores: { influence: 1, growth: 1 }, level: 2 },
            { text: '把任务拆成小步骤，一步一步来', scores: { delivery: 2 }, level: 1 },
            { text: '用 AI 辅助学习思路和方案，加速上手', scores: { ai: 1, delivery: 1 }, level: 2 } ] } ],
    1: [ { id: 'y-1-1', scenario: '你已经能独立完成任务，但事情一多就容易顾此失彼。', question: '你更可能怎么调整？',
          options: [
            { text: '用清单 / 工具管理任务，分清轻重缓急', scores: { portfolio: 2 }, level: 2 },
            { text: '主动和相关方对齐优先级', scores: { influence: 1, portfolio: 1 }, level: 2 },
            { text: '用 AI / 模板处理重复部分，腾出精力', scores: { ai: 1 }, level: 2 },
            { text: '复盘哪些环节总出错，改进方法', scores: { growth: 1, delivery: 1 }, level: 2 } ] } ],
    2: [ { id: 'y-2-1', scenario: '你开始需要牵头一个小项目 / 带一个方向，但对整体负责还有些没底。', question: '你更可能怎么开始？',
          options: [
            { text: '先明确目标和范围，再制定计划', scores: { portfolio: 2 }, level: 2 },
            { text: '和相关方对齐预期，争取支持', scores: { influence: 1, value: 1 }, level: 2 },
            { text: '边做边学，把关键环节自己盯紧', scores: { delivery: 1 }, level: 1 },
            { text: '把做成的过程沉淀成方法，建立信心', scores: { growth: 1, delivery: 1 }, level: 2 } ] } ],
    3: [ { id: 'y-3-1', scenario: '你需要同时负责多个项目，并开始带人。', question: '你更可能怎么应对这个变化？',
          options: [
            { text: '建立优先级和资源分配机制，学会放手', scores: { portfolio: 2 }, level: 3 },
            { text: '培养团队成员，把能力传下去', scores: { influence: 1, growth: 1 }, level: 3 },
            { text: '把多项目的整体收益量化，向上呈现', scores: { value: 1, portfolio: 1 }, level: 2 },
            { text: '用 AI / 工具提升整体管理效率', scores: { ai: 1 }, level: 2 } ] } ],
    4: [ { id: 'y-4-1', scenario: '你开始需要从更全局的视角看问题，做更大的取舍。', question: '你更可能怎么做判断？',
          options: [
            { text: '从组织整体收益出发做判断和取舍', scores: { portfolio: 2 }, level: 3 },
            { text: '推动关键相关方达成战略共识', scores: { influence: 2 }, level: 3 },
            { text: '把经验和判断沉淀成方法论，赋能他人', scores: { growth: 1, influence: 1 }, level: 3 },
            { text: '用数据和价值论证支撑决策', scores: { value: 1, portfolio: 1 }, level: 2 } ] } ],
    5: [ { id: 'y-5-1', scenario: '你积累了丰富经验，开始思考如何让这些经验产生更大范围的价值。', question: '你更可能把精力放在哪里？',
          options: [
            { text: '把经验系统化，沉淀成可复用的方法论 / 体系', scores: { growth: 2 }, level: 3 },
            { text: '培养和影响更多人，放大组织能力', scores: { influence: 1, growth: 1 }, level: 3 },
            { text: '探索第二曲线 / 新的发展空间', scores: { value: 1, growth: 1 }, level: 3 },
            { text: '用 AI 放大经验的价值，探索新的工作模式', scores: { ai: 1, growth: 1 }, level: 2 } ] } ]
};

/* ---------- 五、用户信息选项（严格 3 项） ---------- */
V5.JOB_OPTIONS = ['项目经理 / 项目负责人', 'PMO / 项目管理办公室', '产品经理', '技术研发 / 工程师', '运营 / 业务管理', '团队管理者', '部门负责人 / 业务负责人', '咨询 / 顾问', '其他'];
V5.INDUSTRY_OPTIONS = ['IT互联网 / 软件', '制造业', '建筑 / 工程 / 能源', '金融', '医疗 / 医药', '教育', '贸易 / 零售 / 消费', '物流 / 供应链', '政府 / 公共事业', '其他'];
V5.YEARS_OPTIONS = ['1年及以下', '1—3年', '3—5年', '5—10年', '10—15年', '15年以上'];
V5.JOB_KEY_MAP = { 0: 'project', 1: 'pmo', 2: 'product', 3: 'tech', 4: 'ops', 5: 'teamLead', 6: 'deptHead', 7: 'consulting', 8: 'other' };
V5.JOB_OTHER_INDEX = 8;
V5.INDUSTRY_OTHER_INDEX = 9;

V5.INFO_FIELDS = [
    { key: 'job', label: '你目前的岗位是？', required: true, type: 'single', options: V5.JOB_OPTIONS, hasOther: true },
    { key: 'industry', label: '你所属的行业是？', required: true, type: 'single', options: V5.INDUSTRY_OPTIONS, hasOther: true },
    { key: 'years', label: '你的工作年限是？', required: true, type: 'radio', options: V5.YEARS_OPTIONS }
];

/* ---------- 六、岗位知识库（9 域，用于报告 AI 价值变化 / 未来方向） ---------- */
V5.JOBS = {
    project: {
        name: '项目经理 / 项目负责人',
        coreDuty: ['项目交付', '进度与风险管理', '资源协调', '跨部门沟通'],
        aiAutomated: '进度跟踪、状态报告、会议纪要、任务提醒等事务性环节正在被大量自动化',
        aiEnhanced: '风险识别、数据分析、资源排程、方案比选正在被 AI 辅助，让判断更快更准',
        humanValue: '优先级与取舍判断、利益相关者协调、对整体结果负责——这些仍然需要人。',
        evolveTo: '项目集 / 组合管理、业务运营、PMO、管理咨询',
        need: ['整体收益视角', '价值量化', '组织影响力', '资源配置能力']
    },
    pmo: {
        name: 'PMO / 项目管理办公室',
        coreDuty: ['项目治理', '组合与价值视角', '流程与标准', '组织能力建设'],
        aiAutomated: '项目数据汇总、报表生成、合规检查等标准化治理工作正在自动化',
        aiEnhanced: '组合分析、风险预警、价值评估正在被 AI 增强',
        humanValue: '治理判断、价值取舍、组织协同、推动改变——这些仍需要人。',
        evolveTo: '战略 PMO、组织效能、经营管理、管理咨询',
        need: ['价值量化', '组织影响力', '数据与组合分析', 'AI 协同']
    },
    product: {
        name: '产品经理',
        coreDuty: ['需求洞察', '产品方案', '跨团队推进', '数据验证'],
        aiAutomated: '竞品整理、文档撰写、原型初稿等辅助工作已大量自动化',
        aiEnhanced: '数据分析、用户反馈归纳、方案比选正在被 AI 增强',
        humanValue: '用户与业务判断、优先级取舍、跨团队推动、对结果负责——仍不可替代。',
        evolveTo: '产品负责人、业务负责人、AI 产品、顾问 / 独立业务',
        need: ['价值量化', 'AI 协同', '组织影响力', '项目统筹']
    },
    tech: {
        name: '技术研发 / 工程师',
        coreDuty: ['系统 / 产品研发', '问题解决', '技术方案', '质量与交付'],
        aiAutomated: '代码补全、文档、测试用例等已大量自动化',
        aiEnhanced: '代码审查、调试、方案设计正在被 AI 增强，效率显著提升',
        humanValue: '复杂问题判断、架构与取舍、专业判断、与业务结合——不可替代。',
        evolveTo: '技术专家、架构师、技术管理、AI 工程师、独立开发',
        need: ['AI 协同', '价值表达', '职业资产', '专业深度']
    },
    ops: {
        name: '运营 / 业务管理',
        coreDuty: ['流程执行与优化', '跨部门支持', '数据与结果', '组织协调'],
        aiAutomated: '内容生成、报表整理、流程自动化等重复性工作已应用',
        aiEnhanced: '数据分析、用户 / 员工沟通辅助正在普及',
        humanValue: '判断与协调、组织关系、对结果与质量负责——这些仍是人的价值。',
        evolveTo: '业务运营负责人、职能专家、管理岗、顾问',
        need: ['价值量化', 'AI 协同', '职业资产沉淀', '项目统筹']
    },
    teamLead: {
        name: '团队管理者',
        coreDuty: ['团队目标与执行', '人员培养', '资源分配', '跨团队协同'],
        aiAutomated: '绩效数据、汇报材料、流程审批等事务正在自动化',
        aiEnhanced: '经营分析、决策辅助、管理流程正在被 AI 增强',
        humanValue: '对人的领导、激励与培养、在不确定中决策——核心价值。',
        evolveTo: '部门负责人、更高层级管理者、业务负责人',
        need: ['战略取舍', '组织影响力', '价值量化', '职业资产沉淀']
    },
    deptHead: {
        name: '部门负责人 / 业务负责人',
        coreDuty: ['业务目标与策略', '资源配置', '团队建设', '跨部门协同'],
        aiAutomated: '经营数据、汇报材料、部分流程已自动化',
        aiEnhanced: '经营分析、决策辅助、管理流程正在增强',
        humanValue: '战略判断、对人的领导、文化塑造、在不确定中决策——核心价值。',
        evolveTo: '业务负责人、更高层级管理者、战略 / 经营管理、创业',
        need: ['战略取舍', '组织影响力', '价值量化', '职业资产沉淀']
    },
    consulting: {
        name: '咨询 / 顾问',
        coreDuty: ['客户问题诊断', '方案设计与交付', '专业呈现', '项目与客户管理'],
        aiAutomated: '资料搜集、报告初稿、数据分析已普及',
        aiEnhanced: '行业研究、方案辅助、演示生成正在增强',
        humanValue: '关键判断、客户信任、对复杂局面的驾驭、落地推动——不可替代。',
        evolveTo: '行业专家、合伙人 / 负责人、甲方战略 / 业务、独立顾问',
        need: ['价值量化', '职业资产沉淀', 'AI 协同', '组织影响力']
    },
    other: {
        name: '综合 / 专业岗位',
        coreDuty: ['专业判断', '客户 / 业务服务', '跨部门协作', '成果交付'],
        aiAutomated: '文档与信息整理已自动化',
        aiEnhanced: '分析辅助与流程优化正在普及',
        humanValue: '判断与关系、复杂协调、对结果负责——仍是核心价值。',
        evolveTo: '视具体职能而定（专业深耕 / 管理 / 顾问）',
        need: ['结合你的具体职能进一步判断']
    }
};

/* ---------- 七、行业背景库（用于未来 3–5 年方向） ---------- */
V5.INDUSTRIES = {
    0: { name: 'IT互联网 / 软件', context: '技术迭代快、AI 渗透深，工作方式重构明显，对"快速交付 + 持续迭代"要求高。', opportunity: 'AI 原生项目、技术产品化、数字化交付带来的新角色和新机会。', risk: '技术变化快，单一技能容易被工具替代，需要持续更新能力。' },
    1: { name: '制造业', context: '流程与合规更重，AI 逐步进入生产与办公环节，重视质量与交付的稳定。', opportunity: '智能制造、供应链协同、精益与数字化带来的升级机会。', risk: '传统流程变革慢，需在稳健与创新之间找平衡。' },
    2: { name: '建筑 / 工程 / 能源', context: '项目周期长，资源与合规要求高，重风险管控与多方协同。', opportunity: '新能源、数字化工程管理、绿色与可持续项目带来的新空间。', risk: '周期长、不确定性高，需要长期投入与风险管理能力。' },
    3: { name: '金融', context: '强监管下，AI 更多用于辅助分析与合规，重视风险与合规。', opportunity: '金融科技、数据驱动决策、合规科技带来的新岗位。', risk: '监管约束强，创新空间受限，需在合规内找突破。' },
    4: { name: '医疗 / 医药', context: '专业门槛高，AI 辅助诊断与效率，判断仍需专业，质量安全至上。', opportunity: '数字医疗、AI 辅助研发与诊断、健康管理带来的新机会。', risk: '专业与合规门槛高，跨专业协作复杂。' },
    5: { name: '教育', context: '内容与个性化环节受 AI 影响较大，重视内容质量与效果。', opportunity: 'AI 个性化教学、课程产品化、教育数字化带来的空间。', risk: '同质化竞争，需做出差异化价值。' },
    6: { name: '贸易 / 零售 / 消费', context: '数据驱动强，营销与运营环节 AI 应用广，快速试错与迭代。', opportunity: 'AI 选品与营销、全渠道运营、数据驱动增长带来的机会。', risk: '变化快、竞争激烈，需要快速学习与迭代能力。' },
    7: { name: '物流 / 供应链', context: '环节多、协同复杂，AI 在预测与调度上应用加速。', opportunity: '智慧物流、供应链数字化、端到端协同带来的升级机会。', risk: '全局优化难，需跨环节协同与数据能力。' },
    8: { name: '政府 / 公共事业', context: '流程与合规导向，变化相对渐进，重视规范与多方诉求平衡。', opportunity: '数字化治理、公共项目效能提升、政企协同带来的机会。', risk: '流程约束多、推进节奏慢，需耐心与沟通能力。' },
    9: { name: '其他行业', context: '结合你的具体行业进一步判断，通用规律是：AI 增强效率、判断与关系仍是核心。', opportunity: '视具体行业而定，通常数字化与 AI 会带来效率型新机会。', risk: '视具体行业而定，需结合行业变化保持敏感。' }
};

/* ---------- 八、职业发展阶段（按工作年限，用于报告"职业发展阶段"模块） ---------- */
V5.STAGES = {
    0: { name: '起步适应期', features: ['建立项目管理的基本方法和手感', '熟悉流程、规则与协作方式', '形成第一个可独立交付的成果'], judge: '工作年限尚短，当前的核心任务是打牢基本功、建立可靠的交付记录。' },
    1: { name: '独立成长期', features: ['能独立完成常规任务并保证质量', '开始积累可复用的经验和方法', '逐步建立自己的优先级判断'], judge: '已能独立交付，正处于从"执行者"走向"负责人"的过渡阶段。' },
    2: { name: '骨干成形期', features: ['能牵头小项目 / 一个方向并对其负责', '从"做好一件事"走向"负责一件事"', '开始处理跨团队的协同与预期管理'], judge: '开始对整体负责，这是从专业执行走向统筹管理的关键窗口。' },
    3: { name: '成熟深耕期', features: ['能统筹多项目、带人并做资源取舍', '判断力和整体收益视角凸显', '把经验转化为方法和组织能力'], judge: '已进入需要"多项目统筹 + 资源配置"的阶段，个人产出与组织产出需要平衡。' },
    4: { name: '引领影响期', features: ['从全局视角做判断与取舍', '推动组织协同与战略共识', '把个人判断沉淀为方法论'], judge: '重心从"把事情做好"转向"让更多人围绕正确方向运转"。' },
    5: { name: '资深价值期', features: ['把长期经验系统化、资产化', '放大影响范围与组织能力', '为第二曲线 / 新空间做准备'], judge: '长期积累的价值需要通过资产化与影响力进一步放大。' }
};

/* ---------- 九、三类发展路径（A/B/C，非互斥） ---------- */
V5.PATHS = {
    A: {
        id: 'A', name: '专业深耕 / 技术能力升级', icon: '🎯', color: '#4F46E5',
        desc: '强化专业深度、复杂问题解决能力和专业竞争力，成为更难被替代的专家。',
        fit: '专业交付 / 问题解决是你最突出的信号，或你正处于需要打牢专业底子的阶段。',
        need: ['一个细分方向的深度积累', '复杂问题的方法论（拆解 / 决策）', '成果的量化与表达'],
        action30: '选定一个细分方向，用 30 天完成一个能被同行认可的深度成果（一份方案 / 一次攻坚复盘 / 一个作品）。',
        verify: '在细分方向上，做出一个能被同行或客户认可的深度成果',
        risk: '过度聚焦可能错过领域交叉处的机会，需保留跨领域视野。'
    },
    B: {
        id: 'B', name: '项目统筹 / 管理能力升级', icon: '🧩', color: '#0D9488',
        desc: '提升多项目统筹、资源配置、组织协同和整体收益管理能力，承担更大的项目 / 团队 / 业务目标。',
        fit: '多项目统筹、组织协同是你较突出的信号，或你正在 / 将要承担整体目标。',
        need: ['多项目优先级与资源分配方法', '整体收益的量化与表达', '组织影响力与团队赋能'],
        action30: '主导一次跨项目 / 跨团队的资源分配，并把"为什么这样取舍"讲清、写下来。',
        verify: '主导一次跨项目的资源分配，并讲清整体收益',
        risk: '容易陷入"救火式"协调，需刻意留出判断与设计的时间。'
    },
    C: {
        id: 'C', name: 'AI 能力 / 工作模式升级', icon: '🤖', color: '#7C3AED',
        desc: '利用 AI 提高效率、重构工作流程、沉淀可复用工作方法，形成"专业 + AI"的差异化竞争力。',
        fit: '你对 AI 保持主动适应的姿态，或你的岗位有大量可被 AI 提效的环节。',
        need: ['把 AI 嵌入真实工作流的能力', '判断 AI 输出可靠性的专业判断', '把提效结果量化并沉淀'],
        action30: '用 AI 改造一个每周重复的环节，记录前后耗时对比，并沉淀成一条可复用的工作流。',
        verify: '用 AI 改造一个真实环节，并把提效结果量化出来',
        risk: 'AI 工具迭代快，需持续更新而非一次学完。'
    }
};
V5.PATH_ORDER = ['A', 'B', 'C'];

/* ---------- 十、成长资料定义（三类资料包，链接由 config.sales.js 独立管理） ---------- */
V5.MATERIALS_DEF = {
    A: { title: '专业深耕与技术升级资料包', icon: '🎯', desc: '复杂问题拆解、专业判断、成果表达的实用方法与模板。', items: ['问题拆解与决策框架', '专业成果量化模板', '深度作品沉淀指南'] },
    B: { title: '项目统筹与管理升级资料包', icon: '🧩', desc: '多项目统筹、资源配置、组织协同与整体收益管理工具。', items: ['多项目优先级矩阵', '资源分配与整体收益看板', '利益相关者沟通模板'] },
    C: { title: 'AI 能力与工作模式升级资料包', icon: '🤖', desc: 'AI 工作流设计、提示词与提效量化的实践清单。', items: ['AI 工作流重构法', '高频场景提示词清单', '提效结果量化模板'] }
};

/* ---------- 十一、岗位具体行动建议（用于成长加速包的岗位专项建议，具体、可执行，非泛泛口号） ---------- */
V5.JOB_ADVICE = {
    project: [
        { do: '给手头每个项目补一栏"对整体目标的贡献 + 当前优先级依据"，每周用它做一次取舍', gain: '把隐性的优先级判断显性化，方便向上汇报、也方便团队对齐' },
        { do: '选一个风险最高的项目，写一页纸风险清单（触发条件、应对动作、责任人）', gain: '把"救火"变成"预案"，减少关键节点的被动' }
    ],
    pmo: [
        { do: '挑 3 个"进度达标但业务价值说不清"的项目，用一套统一的业务价值指标做一次复盘', gain: '让项目从"做完"转向"做出价值"，PMO 的治理价值才说得清' },
        { do: '建立一份跨项目资源冲突清单，推动一次立项 / 优先级评审会', gain: '把各自为战变成组合视角，减少重复建设' }
    ],
    product: [
        { do: '选一个高优先级需求，写一页"用户问题 → 价值假设 → 验证方式"，先验证再做', gain: '把"凭感觉排优先级"变成"有依据的取舍"' },
        { do: '用 AI 快速做一版可交互原型，拉技术和业务一起对齐方案', gain: '减少"理解不一致"导致的返工，加快决策' }
    ],
    tech: [
        { do: '把一个反复出现的线上问题，整理成一份"排查手册 + 根因记录"，分享给团队', gain: '把个人经验变成团队资产，减少重复排查' },
        { do: '用 AI 辅助做一轮代码审查 / 测试用例，记录它帮你省下的时间', gain: '把 AI 的提效量化出来，让价值被看见' }
    ],
    ops: [
        { do: '把一个每周重复的事务环节用 AI / 自动化替代，记录前后耗时', gain: '释放精力到更需要判断的工作上' },
        { do: '把跨环节的流程画成一张泳道图，标出最卡的那一环', gain: '找到整体效率的瓶颈，而非局部优化' }
    ],
    teamLead: [
        { do: '和每位成员做一次 1:1，明确各自强项和下一个成长目标', gain: '把"人"的问题前置，减少因能力错配导致的延期' },
        { do: '把团队本月的成果量化成一页纸，向上呈现', gain: '让团队的价值被看见，争取更多资源' }
    ],
    deptHead: [
        { do: '给部门当前所有目标排一个"资源—收益"优先级，明确保哪些、缓哪些', gain: '在资源有限时做对取舍，避免什么都想做' },
        { do: '选一个不确定的关键决策，写清"假设 + 小步验证 + 止损条件"', gain: '把高风险决策变成可控的实验' }
    ],
    consulting: [
        { do: '把常用的诊断步骤整理成一份可复用的框架，下一个客户直接套用', gain: '把个人判断沉淀成可交付的方法论，提高效率和可信度' },
        { do: '在方案交付时附一页"价值量化 + 落地路径"，和客户一起确认执行计划', gain: '让方案从"报告"变成"能落地的结果"' }
    ],
    other: [
        { do: '把手里的事按"对目标影响"排一次优先级，砍掉一件低价值的事', gain: '从"忙"回到"做对的事"' },
        { do: '选一个重复环节用 AI / 模板提效，记录前后耗时', gain: '腾出精力到更值得投入的地方' }
    ]
};

/* ---------- 十二、行业模拟工作场景（明确标注"示例"，非真实企业案例） ---------- */
V5.INDUSTRY_SCENE = {
    0: '（示例）一个软件团队把"需求澄清、周报、竞品整理"交给 AI 助手，项目经理与工程师的时间更多转向需求判断与架构取舍。',
    1: '（示例）一条产线用数据看板监控关键工序，项目经理在质量和进度冲突时，靠数据而非经验做平衡。',
    2: '（示例）一个长周期工程用"关键路径 + 风险清单"提前识别延误风险，避免到后期才发现工期缺口。',
    3: '（示例）一个金融项目在合规审查环节引入 AI 辅助初筛，人工只复核高风险项，既守合规又提效率。',
    4: '（示例）一个医药项目把专业判断留在人手里，用 AI 做文献整理与数据分析，缩短前期调研时间。',
    5: '（示例）一个课程团队用 AI 生成个性化练习，老师把精力转向教学设计与对学生的判断。',
    6: '（示例）一个零售项目用小步试错 + 数据验证快速调整选品，避免一次压错方向。',
    7: '（示例）一个供应链团队用数据预测需求波动，提前调整仓储和运力，减少断链和积压。',
    8: '（示例）一个公共项目在流程框架内，把多方诉求整理成可讨论的选项，推动共识而非硬推。',
    9: '（示例）一个综合岗位把重复的文档与信息整理交给 AI，自己聚焦判断与对外协作。'
};

/* ---------- 十三、岗位专属模拟工作场景（示例，按岗位差异化，非真实企业案例） ---------- */
V5.JOB_SCENE = {
    project: '（示例）一个项目经理同时推进多个项目时，用"资源—收益"矩阵排序，优先保障对整体目标影响最大的项目，并把取舍理由讲清、写下来。',
    pmo: '（示例）一个 PMO 建立项目组合价值看板，把"进度达标但价值不清"的项目纳入统一复盘，推动立项门槛与跨项目资源池建设。',
    product: '（示例）一个产品经理用 AI 快速生成可交互原型，先验证核心需求假设再投入开发，减少"理解不一致"导致的返工。',
    tech: '（示例）一个工程师用 AI 辅助代码审查与测试用例生成，把省下的时间投向架构设计和复杂问题攻关。',
    ops: '（示例）一个运营负责人把一个每周重复的数据报表环节用自动化替代，把精力转向跨部门协同与结果优化。',
    teamLead: '（示例）一个团队管理者在成员能力参差时，先摸清各自长短板再分配任务，并把团队成果量化成一页纸向上呈现。',
    deptHead: '（示例）一个部门负责人在多个重要目标并行时，用"资源—收益"排序明确保哪些、缓哪些，并把高风险决策做成"假设 + 小步验证"。',
    consulting: '（示例）一个顾问把常用诊断步骤沉淀成可复用框架，并在方案交付时附一页"价值量化 + 落地路径"，推动方案真正落地。',
    other: '（示例）一个综合岗位把重复的文档与信息整理交给 AI，自己聚焦判断与对外协作。'
};
