export const navItems = [
  { label: "首页", href: "#home" },
  { label: "我的主张", href: "#philosophy" },
  { label: "工具与趋势", href: "#tools" },
  { label: "项目经历", href: "#projects" },
  { label: "成长路径", href: "#journey" },
  { label: "联系我", href: "#contact" },
] as const;

export const profile = {
  name: "刘沛杰",
  initials: "LPJ",
  title: "AI 产品经理｜专注 RAG、Agent 与 B 端智能客服场景",
  heroStatement:
    "我关注的不是让 AI 看起来很智能，而是把大模型能力拆成可上线、可评测、可迭代、可控风险的业务系统。",
  summary:
    "5 年 B 端产品与 AI 产品相关经验，主导卓尔智联 B2B 客服场景的大模型智能工作台建设，覆盖 RAG 知识问答、Agent 工具调用、风控审计、评测集建设、bad case 闭环和上线监控。",
  avatar: "/avatar.jpg",
  aiAvatarUrl: "https://your-ai-avatar-link.com",
  tags: [
    "AI 产品经理",
    "RAG 问答",
    "Agent",
    "工具调用",
    "B 端产品",
    "智能客服",
    "效果评测",
    "bad case 闭环",
    "Prompt 工程",
  ],
};

export const metrics = [
  { value: "5 年", label: "B 端产品与 AI 产品经验" },
  { value: "85%+", label: "智能客服问答准确率" },
  { value: "90%+", label: "意图识别准确率 / bad case 闭环率" },
  { value: "0", label: "重大业务事故上线" },
];

export const philosophies = [
  {
    title: "先收敛场景，再选择技术",
    content:
      "我不会一开始就讨论模型，而是先判断问题是否适合 LLM：是否存在知识分散、语义理解、多轮交互、流程判断等特征。只有当 AI 能明显降低理解、检索、判断或执行成本时，才值得进入方案设计。",
  },
  {
    title: "先 RAG，后 Agent",
    content:
      "企业 AI 落地不应一开始追求复杂 Agent。我更倾向于先用 RAG 验证知识问答闭环，再在高频、低风险、有明确规则的场景里接入工具调用，让 AI 从“回答问题”逐步升级为“受控执行”。",
  },
  {
    title: "指标闭环比 Demo 更重要",
    content:
      "AI 产品不是做出一个能回答的页面，而是建立评测集、bad case、日志、监控、知识更新和灰度上线机制。能被持续评估、持续修复、持续上线的系统，才是真正可落地的 AI 产品。",
  },
];

export const toolGroups = [
  {
    title: "AI 编码工具",
    items: ["OpenClaw", "Claude Code", "Codex"],
  },
  {
    title: "工作流与自动化",
    items: ["Coze", "Prompt 编排", "多场景工作流", "skills"],
  },
  {
    title: "RAG 产品设计",
    items: ["Query 改写", "混合检索", "Rerank", "引用溯源", "低置信兜底"],
  },
  {
    title: "Agent 产品设计",
    items: ["意图识别", "槽位补齐", "工具调用", "权限鉴权", "风险审计"],
  },
  {
    title: "评测与运营",
    items: ["Golden Dataset", "人工盲评", "bad case 闭环", "上线监控"],
  },
];

export const trends = [
  {
    title: "从问答助手到业务助手",
    content: "企业 AI 会从单纯问答，走向嵌入业务流程的辅助工作台。",
  },
  {
    title: "从业务助手到受控 Agent",
    content:
      "Agent 的核心不是“完全自主”，而是在白名单工具、权限、规则和审计约束下完成受控执行。",
  },
  {
    title: "RAG 仍然是 ToB 最快落地路径",
    content:
      "对多数企业知识密集型场景来说，RAG 仍然是成本、效果和上线风险最平衡的落地路径。",
  },
  {
    title: "AI 产品经理正在成为系统设计者",
    content:
      "AI 产品经理的核心能力会从功能设计，升级为场景拆解、链路设计、评测闭环和风险治理。",
  },
];

export const projects = [
  {
    name: "卓尔智联 B2B 智能客服 RAG 辅助问答系统",
    period: "2025.02 - 2025.08",
    intro:
      "面向农产品与钢铁 B2B 交易平台，搭建内部客服知识问答助手，解决规则分散、SOP 查询耗时、新人培训成本高、回答口径不统一等问题。",
    role: "核心 AI 产品经理",
    challenges: [
      "客服知识分散在多个文档和业务流程中",
      "售后规则复杂，人工查询耗时",
      "新人培训成本高，回答口径不统一",
      "AI 回答必须可溯源、可兜底、可运营",
    ],
    responsibilities: [
      "定义 MVP 范围，首期聚焦知识问答最小闭环",
      "设计 RAG 主链路：预处理 → 检索 → 重排 → 生成 → 引用 → 兜底",
      "推动知识库导入、切片、标注与引用溯源机制落地",
      "建立“标注集 → 人工盲评 → 指标迭代 → 上线监控”的评测流程",
      "建立 bad case 标注、归因、修复与回归验证机制",
    ],
    outcomes: [
      { value: "60% → 85%+", label: "问答准确率" },
      { value: "55%+", label: "AI 答案采纳率" },
      { value: "85%+", label: "知识覆盖率" },
      { value: "90%+", label: "bad case 闭环率" },
      { value: "30%+", label: "客服进线平均处理时长下降" },
      { value: "0", label: "重大业务事故上线" },
    ],
    tags: ["RAG", "混合检索", "重排", "知识库", "效果评测", "bad case 闭环"],
  },
  {
    name: "交易流程智能执行 Agent（订单 / 对账 / 售后）",
    period: "2025.08 - 至今",
    intro:
      "在 RAG 问答系统基础上，将 AI 从“被动回答”升级为能够理解任务目标、编排工具调用、保持会话状态并在规则约束下执行的受控型 Agent。",
    role: "核心 AI 产品经理",
    challenges: [
      "客服处理订单、对账、售后时仍需切换多个业务系统",
      "用户表达通常是模糊需求，需要先理解再执行",
      "工具调用涉及权限、参数、状态、规则和失败兜底",
      "Agent 不能开放式乱执行，必须在业务边界内受控运行",
    ],
    responsibilities: [
      "定义 Agent 产品定位：面向订单、对账、售后场景的受控执行 Agent",
      "设计任务规划链路：意图识别 → 槽位补齐 → 工具选择 → 结果判断 → 下一步动作",
      "设计多轮上下文记忆，支持跨轮追问与中断恢复",
      "设计工具编排链路，包括白名单、动态路由、参数校验、权限鉴权",
      "设计执行失败兜底，包括补问澄清、自动重试、路径降级与高风险转人工",
    ],
    outcomes: [
      { value: "问答 → 执行", label: "从知识问答升级为受控执行" },
      { value: "60%", label: "单次操作耗时下降" },
      { value: "90%+", label: "意图识别准确率" },
      { value: "95%+", label: "操作执行成功率" },
      { value: "0", label: "重大业务事故上线" },
    ],
    tags: ["Agent", "工具调用", "槽位补齐", "权限控制", "风险控制", "审计日志"],
  },
];

export const journey = [
  {
    period: "2017.09 - 2021.06",
    title: "艺术设计｜本科",
    organization: "华中科技大学武昌首义学院",
    description: "建立用户体验、信息表达、视觉结构和复杂信息呈现能力。",
  },
  {
    period: "2020.03 - 2022.01",
    title: "产品设计师",
    organization: "卓尔智城有限公司",
    description:
      "通过访谈、数据清洗和组件标准化，训练复杂任务拆解、用户研究和标准化表达能力。",
  },
  {
    period: "2022.01 - 2025.02",
    title: "B 端产品经验积累",
    organization: "卓尔智联集团",
    description:
      "参与 B2B 数字贸易与供应链服务产品，理解客服、售后、订单、对账等关键业务流程。",
  },
  {
    period: "2025.02 - 2025.08",
    title: "RAG 问答系统从 0 到 1",
    organization: "卓尔智联集团",
    description:
      "主导智能客服 RAG 辅助问答系统，完成需求收敛、知识库建设、评测集与 bad case 闭环。",
  },
  {
    period: "2025.08 - 至今",
    title: "从 RAG 升级到受控 Agent",
    organization: "卓尔智联集团",
    description:
      "推动 AI 从知识问答走向流程执行，设计意图识别、工具编排、权限鉴权和执行兜底机制。",
  },
];

export const contact = {
  email: "peijieliu8@gmail.com",
  aiAvatarUrl: "https://your-ai-avatar-link.com",
  resumeUrl: "#",
  // phone: "如需公开手机号，可在这里配置并在 Contact 组件中开启展示。",
};
