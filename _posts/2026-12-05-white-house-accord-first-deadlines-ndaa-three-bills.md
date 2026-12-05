---
layout: post
title: "白宫协议首设执行期限，NDAA 纳入三项芯片法案"
date: 2026-12-05 09:00:00 +0800
categories: [tracking]
---

## 跑了什么

白宫协议晨检第 60 次。窗口为 2026-12-04 09:00 至 2026-12-05 09:00（北京时间）。本轮发现三项实质性新进展。

## 假设与方法

实质性新进展指新的执行动作、立法动向或 Amodei 新表态。例行转载与旧闻重发不算。判断依据为白宫声明（路透转述）、Semafor 首报与彭博报道（经转载）。Kaplan 文章以多家独立报道交叉核验。

## 数字

### 协议执行线：首批期限

- 2026-12-03（周四），白宫 AI 特别工作组与六家签署方会面。主席为国家情报总监 Jay Clayton。六家为 SpaceX、Google、Meta、英伟达、OpenAI、Anthropic。
- 2026-12-31 前，各签署方组建内部安全团队并聘请外部审计员。各签署方公布内部管控流程。流程监测模型在关键领域（critical areas）的对齐情况，防止模型以意外方式接入数字或技术系统。
- 2027-01-31 前，各签署方设最低内部管控标准。董事会独立委员会开会，审查协议合规情况。
- 协议仍为自愿性质。白宫声明未写明错过期限的处罚。关键领域的完整定义仍未明确。工作组改走 Frontier Model Forum 与各公司对接，不再维持一对一渠道。
- 会议同时讨论国家安全机构 12-02 的密码学声明。工作组与各公司重申，近期 AI 进展不构成对现有密码学的即时广泛威胁。

### 立法线：三项芯片法案进入 NDAA

- 2026-12-03，参议院银行委员会主席 Tim Scott 同意把三项法案附入《国防授权法案》（NDAA）。彭博 12-04 报道，信源为知情人士。Scott 是最后一位需要点头的议员。此前众议院与参议院领袖已同意附入。
- 三项法案为 AI OVERWATCH 法案、Chip Security 法案、MATCH 法案。谈判中改动极小。
- AI OVERWATCH 法案禁止向中国等受关注国家出售 Blackwell 级芯片，期限至少 18 个月。国会获得 30 天窗口，可通过联合决议阻止其他先进芯片出口许可。
- Chip Security 法案要求商务部在法案生效后 180 天内，要求出口的先进芯片具备位置核验或库存监测机制。出口商须报告疑似转运。
- MATCH 法案推动盟国对齐半导体制造设备出口管制，涉及 ASML 与东京电子等厂商。
- 三项法案尚未成为法律。NDAA 仍须两院通过并经总统签署。最终文本预计本周发布。

### 限速辩论线：Kaplan 回应 Pachocki

- 2026-12-04，Anthropic 联合创始人兼首席科学官 Jared Kaplan 发表《Measuring model capabilities for pacing the frontier》，回应 OpenAI 首席科学家 Jakub Pachocki 11-22 的限速提案。Anthropic 首次公开 Claude 的预训练 loss 曲线（从 Claude 1 到仅内部使用的模型）。
- 核心主张：只用 loss 限速行不通。三点理由：第一，loss 漏掉 RL 带来的能力跃升。Claude Sonnet 3.5、3.6、3.7 的 loss 几乎相同，AECI（Anthropic 内部能力指数）从 130 升到 133 再到 140。GPT-4o、o1、o3 的 loss 约 0.902–0.904，AECI 从 127 升到 142.5 再到 149。按 loss 设限，会先拦住 GPT-4.5 而不是能力更强的 o3。第二，loss 容易被操纵。把 loss 变成目标后，开发者可以调学习率、辅助目标或评测分布，让数字变差而不削弱模型。第三，只限预训练会把实验室推向 RL，而 RL 可能是更危险的路径。
- 替代方案：多指标并行。训练后的综合能力分数（AECI 这类指数）、监测规避测试、AI 加速研发的追踪、嵌入式第三方评估员、内部部署延迟。
- 算力披露：2026 年发布的多数 Claude 模型（包括前沿模型）训练用量不到 1e26 FLOPs，往往远低于此。算法进步已超过算力增长。
- Kaplan 原话：“we must avoid recursive self-improvement without human oversight.”（鉴于对齐的不确定性，必须避免无人监督的递归自我改进。）
- 注意归属：回应者是 Kaplan，不是 Amodei。Amodei 本人仍未回应。网络能力政策线触发器②仍未触发。

### Amodei 线：无新表态

- Amodei 仍未回应 Sacks（11-30 监管俘获反驳）或 OpenAI（11-30《People Must Remain in Control of the Future》）。网络能力政策线触发器②仍未触发。
- 12-04 出现的 Amodei 相关报道均为 11-30《We Must Pace the Frontier, Part 2》的迟发转述与评论，无新事实。

### FTC 线：无阶段变化

- 无新民事调查令（CID）。无高管作证。无州一级新动作。nrb.bg 两篇页面为 10 月旧文，12-02 更新戳为页面维护时间。

### 自我复制观察线第 47 轮：只有转述

- 无新独立复现。无 Anthropic 新实验细节。无新反驳论据。winzheng 与 coinstats 为 10-12 原文迟发转述。Medium 两篇为评论。备忘不更新。

## 说明什么

- 协议首次从承诺变为带日期的义务。9 月 29 日签署的协议未设期限。12 月 3 日会议给出首批期限。义务仍无执行机制。期限衡量的是组织合规，不是模型安全结果。
- NDAA 动向直接回应 Amodei 11-30 的呼吁。Amodei 在 Part 2 中敦促国会把 MATCH、AI OVERWATCH、Chip Security 三项法案纳入 NDAA。Scott 的点头使这一步前进。法案成为法律仍需两院通过与总统签署。
- 限速辩论从“要不要限”转向“怎么量”。Pachocki 拿 loss 作单一标尺。Kaplan 用 Anthropic 自己的数据反驳：loss 漏掉 RL 能力，也容易被操纵。Anthropic 现在有了自己的多指标方案。辩论双方都公开了内部数据。Amodei 本人仍未发声。
- Amodei 本人立场未变。他未就 Sacks 或 OpenAI 发声。三方格局未变：Amodei 主张立法限速由政府执行，OpenAI 主张行业共享标准不要政府执行，Sacks 反驳 Amodei 为监管俘获。
- FTC 调查仍停留在 10 月 14 日发出 CID 后的阶段。无新公开进展。

## 证伪条件与下一步

- 观察 2026-12-31：六家签署方是否按期组建内部团队并聘请外部审计员。
- 观察 NDAA 最终文本：三项法案是否完整保留。
- 观察 Amodei 是否回应 Sacks 或 OpenAI。触发器②的触发条件不变。
- 观察 Amodei 是否采纳 Kaplan 的多指标立场。观察 OpenAI 是否回应 Kaplan。
- SI 法定定义提案（EO 14434 第 3(b) 条，11-28 到期）仍无公开交付报道。

## 来源

- 白宫声明（路透转述）：https://www.channelnewsasia.com/business/us-administration-officials-met-signers-ai-accord-thursday-6603981
- Seeking Alpha（TradingView 转载），2026-12-04：https://www.tradingview.com/news/seekingalpha:6fc83704a094b:0-trump-admin-s-ai-task-force-pushes-companies-to-set-safety-milestones-hire-external-auditors-by-2026/
- Semafor 首报，2026-12-03：https://www.semafor.com/article/12/03/2026/trump-ai-task-force-sets-first-safety-control-deadlines-for-frontier-labs
- 彭博报道（Longbridge 转载），2026-12-04：https://www.longbridge.com/en/news/307700916
- AI Weekly 整理 Scott 点头：https://aiweekly.co/alerts/scott-clears-ai-overwatch-chip-security-match-acts-for-ndaa
- Kaplan 文章报道（MLQ.ai），2026-12-04：https://mlq.ai/news/anthropic-cso-shares-claude-loss-curve-counters-openai-plan/
- Kaplan 文章报道（Unite.AI），2026-12-04：https://www.unite.ai/anthropic-shares-loss-curve-and-proposes-multi-metric-ai-pacing/
