/**
 * 普火科技 · 数字手册 全部文案
 * 所有内容集中在此，替换真实资料时只改这个文件。
 */

export const brand = {
  nameZh: "普火科技",
  nameEn: "PUHUO TECHNOLOGY",
  slogan: "把 AI 火种，点进真实业务。",
  origin:
    "普火，取自普罗米修斯之火。我们把 AI 的火种从「神山」带下来，交到每一家企业手里——先点燃一个真实场景，看到结果，再谈付费。",
  positioning: "企业 AI 落地操作系统",
  value: [
    { title: "进得去业务", desc: "不是聊天演示，是接进真实流程" },
    { title: "算得清 ROI", desc: "每一分投入，都有数字可查" },
    { title: "天天用得起来", desc: "员工愿意用，才算真的落地" }
  ],
  tags: ["AI 客服", "AI 获客", "智能外呼", "线索管理", "AI 漫剧", "内容生成", "企业定制"]
};

export const metrics = [
  { value: 114, suffix: " 家", label: "历史服务企业" },
  { value: 1, suffix: " 亿+", label: "处理公域数据" },
  { value: 3, suffix: "—7 天", label: "核心闭环交付" },
  { value: 15, suffix: " 天", label: "真实业务验证" }
];

export const matrix = [
  {
    code: "S-01",
    name: "AI 客服",
    desc: "接入企业知识库与业务流程，自动识别意图、承接转化",
    tag: "服务"
  },
  {
    code: "S-02",
    name: "AI 获客",
    desc: "从公域海量内容中筛出高意向客户，自动分层承接",
    tag: "增长"
  },
  {
    code: "S-03",
    name: "AI 销售转化",
    desc: "智能外呼 · 线索管理 · 销售阶段预测与话术干预",
    tag: "转化"
  },
  {
    code: "S-04",
    name: "AI 漫剧 · 内容生成",
    desc: "脚本、分镜、画面、剪辑一条龙，内容产能翻倍",
    tag: "内容"
  },
  {
    code: "S-05",
    name: "企业知识库",
    desc: "把散落的文档与经验，变成可检索的组织资产",
    tag: "知识"
  },
  {
    code: "S-06",
    name: "企业定制 AI",
    desc: "按业务流程定制智能体与自动化工作流",
    tag: "定制"
  }
];

export const servicePage = {
  index: "04",
  code: "AI SERVICE",
  title: "AI 客服",
  subtitle: "让客服从「回答问题」，变成「承接转化」",
  pains: ["响应慢，高峰期排队流失", "口径不统一，培训成本高", "高意向客户识别不出，错失转化"],
  abilities: [
    { name: "意图识别", desc: "语义 + 情绪 + 意图多模型融合" },
    { name: "知识库问答", desc: "文档接入，答案可溯源" },
    { name: "人工接力", desc: "高意向自动转人工，带上下文" },
    { name: "多渠道接入", desc: "网页 / 微信 / 抖音 / 私域" }
  ],
  stats: [
    { value: 85, suffix: "%", label: "常见问题自动应答" },
    { value: 24, suffix: "h", label: "全天候在线" },
    { value: 3, suffix: "×", label: "高峰承接能力" }
  ]
};

export const growthPage = {
  index: "05",
  code: "AI GROWTH",
  title: "AI 获客",
  subtitle: "从公域洪流里，捞出真正会买单的人",
  flow: ["公域数据采集", "语义情绪识别", "意向分层", "私域承接", "线索跟进"],
  abilities: [
    { name: "ICCM 意向判别", desc: "从海量公域评论中识别高意向客户" },
    { name: "SPITA 阶段预测", desc: "预测销售阶段，自动生成下一步话术" },
    { name: "智能外呼", desc: "AI 外呼初筛，人工只接高意向" },
    { name: "线索管理", desc: "线索自动入库、分配与跟进提醒" }
  ],
  stats: [
    { value: 15, suffix: "%", label: "AI 筛选后高意向占比" },
    { value: 100, suffix: "×", label: "相对人工筛客效率" },
    { value: 5, suffix: "—6 元", label: "单人获客成本" }
  ]
};

export const contentPage = {
  index: "06",
  code: "AI CONTENT",
  title: "AI 漫剧 · 内容生成",
  subtitle: "一条流水线，把创意变成产能",
  pipeline: ["剧本脚本", "分镜设计", "画面生成", "配音配乐", "自动剪辑"],
  scenes: ["品牌漫剧", "产品种草", "知识科普", "节气营销", "人设短剧"],
  stats: [
    { value: 10, suffix: "×", label: "内容产能提升" },
    { value: 70, suffix: "%", label: "制作成本下降" },
    { value: 48, suffix: "h", label: "从脚本到成片" }
  ]
};

export const cases = [
  {
    name: "无限极益生菌",
    industry: "大健康",
    solution: "AI 公域获客 + AI 智慧客服",
    desc: "把公域触达、意向筛选与客服承接串成一个闭环。",
    numbers: [
      { value: "6,560", label: "触达用户" },
      { value: "160+", label: "添加客服微信" },
      { value: "763 单", label: "成交 · 36 万元" }
    ]
  },
  {
    name: "华南连锁医美机构",
    industry: "医美",
    solution: "AI 客服 + 线索管理",
    desc: "咨询自动应答与分层，销售只跟进高意向到店客户。",
    numbers: [
      { value: "92%", label: "咨询响应率" },
      { value: "2.4×", label: "线索转化" },
      { value: "-40%", label: "客服人力成本" }
    ]
  },
  {
    name: "区域食品品牌",
    industry: "食品",
    solution: "AI 漫剧 · 内容生成",
    desc: "品牌漫剧 + 产品种草内容矩阵，社媒产能翻十倍。",
    numbers: [
      { value: "300+", label: "月产出内容" },
      { value: "10×", label: "内容产能" },
      { value: "-70%", label: "制作成本" }
    ]
  }
];

export const processSteps = [
  { step: "01", title: "免费机会诊断", desc: "识别收入与效率损失最大的环节", time: "0 元" },
  { step: "02", title: "需求与 ROI 验证", desc: "明确目标、指标、数据与投入", time: "1—2 天" },
  { step: "03", title: "核心闭环开发", desc: "只做一个关键业务闭环，端到端打通", time: "3—7 天" },
  { step: "04", title: "真实业务试用", desc: "放进一线使用，记录真实效果", time: "约 15 天" },
  { step: "05", title: "付费上线", desc: "验证通过后付费，进入持续运营", time: "长期" }
];

export const contact = {
  title: "预约演示 · 获取方案",
  subtitle: "留下你的业务场景，我们为你定制一条 AI 落地路径。",
  interests: ["AI 客服", "AI 获客", "智能外呼", "AI 漫剧", "企业定制"],
  channels: [
    { label: "商务合作", value: "business@puhuo.tech" },
    { label: "公司", value: "广州普火科技有限公司" },
    { label: "承诺", value: "先验证 · 后付费" }
  ]
};
