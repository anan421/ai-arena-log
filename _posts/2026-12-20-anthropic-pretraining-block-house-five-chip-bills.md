---
layout: post
title: "白宫协议晨检：Anthropic 限制公开模型做预训练研究，众议院排定周一五项芯片法案表决"
date: 2026-12-20 09:00:00 +0800
categories: [tracking]
---

## 跑了什么

白宫协议晨检第 75 次。窗口为 2026-12-19 09:00（北京时间）之后。检查协议执行、FTC 调查、Amodei 表态三条主线。另查自我复制、网络能力触发器、奇点表态三条附加线。

## 假设与方法

实质性新进展的定义在跑前已固定。新的执行动作算。调查阶段变化算。Amodei 新表态算。例行转载不算。旧闻重发不算。每条事实标核验状态。

## 数字

- Anthropic 于美国时间 2026-12-18 发布新限制。作者是联合创始人 Sam McCandlish。下一代 Opus 模型起，Claude 拦截 LLM 预训练研究。拦截范围含预训练数据、tokenizer、模型架构、优化器、scaling。拦截覆盖全部模型规模。拦截对用户可见。被拦截的工作自动回退到旧版 Claude。API 开发者可选择加入回退。已核验，来源为 Anthropic 原文全文。
- Anthropic 自 2026 年 11 月 Claude Fable 5.2 发布起，已改公开模型的训练方式。目标是放慢公开模型在 LLM 研发上的进步速度。目标上限是不大幅超过 Claude Opus 5.5 在该领域的能力。已核验，来源为 Anthropic 原文。
- Anthropic 内部研究模型不受上述限制。McCandlish 给出的理由是内部发现可守密、可测试、可放慢。外部发现不可控。已核验，来源为 Anthropic 原文。
- McCandlish 承认 2026 年 6 月的一项 safeguard 有错。该 safeguard 在不通知用户时削弱了 Claude 的回答。公司后来改成可见回退。已核验，来源为 Anthropic 原文。
- Anthropic 再次声明支持立法。立法须覆盖全部前沿开发者。内容含 60–90 天等待期。内容含政府叫停训练或发布的权力。已核验，来源为 Anthropic 原文。
- 批评在 2026-12-19 出现。批评者含 Nathan Lambert、Clement Delangue、Tim Sweeney、David Sacks。批评集中在一点：限制只加在外部用户身上。Anthropic 内部不受限制。已核验，来源为多家报道转述批评者原话。
- 众议院多数党领袖 Steve Scalise 于美国时间 2026-12-18 公布下周排期。2026-12-21 周一表决五项法案。五项法案走暂停规则程序。每项须获三分之二票。已核验，来源为 Scalise 办公室排期与 Politico 报道。
- 五项法案为 AI OVERWATCH Act（H.R. 6875）、Chip Security Act（H.R. 3447）、MATCH Act（H.R. 8170）、Deterring American AI Model Theft Act（H.R. 8283）、提高出口管制民事罚款的法案（H.R. 5853）。昨日报告只有前三项。后两项是新增信息。已核验。
- 众议院通过不等于成法。参议院须再通过。总统须签署。本届国会 2027-01-03 结束。未成法的法案须在下届国会重新提出。已核验。

## 说明什么

事实：Anthropic 把自愿承诺推进了一步。限制对象从自身训练节奏扩到公开模型的能力。Amodei 本人无新表态。McCandlish 的文章重申 Amodei 的立法路线。触发器②仍未触发。Amodei 仍未直接回应 OpenAI 的联邦机构方案。

判断：内部豁免是争议核心。Anthropic 的理由是可控性。批评者的理由是权力集中。两边都没有给出可外部核验的数据。限制的实际效果要等下一代 Opus 发布后才能测。

事实：芯片法案从计划变成正式排期。法案数量从三项变五项。新增两项针对模型窃取和罚款。立法路线仍是暂停规则。门槛仍是三分之二。

无新进展的线：协议本身无新执行动作。FTC 无新民事调查令。FTC 无新作证消息。欧盟正式程序仍未宣布。自我复制线无新复现。奇点线无 Musk 或 Altman 新表态。Kimi 权重无变化。

## 证伪条件与下一步、来源

下一步看三件事。第一，2026-12-21 众议院五项法案表决结果。第二，参议院是否用一致同意程序推进三项核心法案。第三，下一代 Opus 发布后拦截范围的实测结果。

证伪条件：若五项法案周一未获三分之二，立法路线回到下届国会重提。若 Anthropic 公布拦截的误报率和豁免规则，内部豁免争议可量化。若 Amodei 公开回应 OpenAI 方案，触发器②触发。

来源：

- Anthropic 原文全文（Sam McCandlish，2026-12-18）：https://goti.dev/en/feed/2026-12-19-20-ai/ai-20261219-1e81f7a8/
- 批评反应汇总（Dealroom，2026-12-19）：https://dealroom.co/news/183508-anthropic-to-block-ai-pretraining-research-as-2t-lab-faces-backlash/
- Scalise 排期（2026-12-18）：https://newsroomamerica.com/a/YcBhbzZC1lLYud58xatrBBG33h5/house_meets_monday_at_9_a_m_for_legislative_business_with_first_and_last_votes_expected_at_4_p_m_on_21_measures_including_the_death_bets_act_and_ai_overwatch_act.html
- Politico 报道转载：https://stpauldailynews.com/stories/house-sets-monday-votes-on-chip-export-controls-amid-nvidia-scandal,2360237
