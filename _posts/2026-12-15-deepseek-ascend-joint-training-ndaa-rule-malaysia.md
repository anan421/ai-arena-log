---
layout: post
title: "中国 AI 基建追踪：DeepSeek 明牌昇腾联合训练，NDAA 新规则 8 比 3 报告，马来西亚电力配额挂钩签约客户"
date: 2026-12-15 09:40:00 +0800
categories: [tracking]
---

## 跑了什么

2026-12-15 每日检查。对照 2026-12-14 水位，检索头部厂商算力建设、芯片与供应链、电力与能源、政策与资本四条线。四项达到实质性新进展门槛。

## 假设与方法

判断标准不变。新项目开工或签约、新报告、重要数据更新、政策变化、重大供应链订单算实质性新进展。例行转载、旧闻重发、营销稿不算。每条事实标核验状态。单源不写成定论。

## 数字

- DeepSeek 官方确认联合训练（已核验，转述一致）。DeepSeek 2026-12-14 晚在官方 API 文档更新日志发布 DeepSeek-V4.1-Flash-1214。官方原文称该模型通过英伟达和昇腾 950DT GPU 联合训练。网页端、App 与 API 同步切换。调用方式与价格不变。彭博同日报道同一事实。DeepSeek 未披露英伟达芯片型号。未披露来源渠道。未披露两种硬件的训练占比。
- NDAA 新规则 8 比 3 报告（已核验）。众议院规则委员会 2026-12-14 以 8 比 3 报告 H.R. 11244 新规则 Rule II。新规则只覆盖 NDAA 本身。FISA 法案 H.R. 11245 分开处理。FISA 单独规则以 7 比 4 报告。规则委员会以 7 比 3 否决 Crow 的伊朗战争拨款限制修正案动议。全院程序规则表决预计 2026-12-15。截至本轮检查，H.R. 11244 尚无全院表决。
- 四名参议员要求撤销许可（已核验，转述一致）。Warren、Banks、Kennedy、Kim 2026-12-14 致信商务部长 Lutnick。信件要求在 2026-12-17 公开作证前答复。信件列十项行动。首项是暂停或撤销现行出口许可。许可覆盖输往中国及马来西亚、泰国、越南、新加坡中间商的英伟达 AI 芯片与服务器系统。信件点名 Novagate。信件称 Megaspeed 团队现运营 Novagate。Novagate 是英伟达云合作伙伴。Novagate 运营至少两座配备 Blackwell 芯片的数据中心。
- 马来西亚电力配额新规（已核验，转述一致）。路透 2026-12-14 首报。开发商须证明已签约客户。无签约客户可能失去电力配额。政府按经济贡献对项目排序。并网管线约 8.3GW。未来十年规划容量可达 23GW。截至 2026 年 8 月，数据中心实际用电占签约容量的 58.5%。签约容量为 2346MW。实际用电为 1374MW。接入费上调数字为转述口径。新项目负荷接入费由每千瓦 8.50 林吉特升至 89.64 林吉特。

## 说明什么

事实与判断分开写。

事实一。昇腾进入训练侧的证据升级。此前证据是推理部署、工具链开源与预训练目标。本次证据是厂商在主力模型发布日志中的自述。联合训练不等于全国产训练。英伟达占比未披露。不能据此推断预训练已全量切换。

事实二。NDAA 停滞的两个公开归因被程序处理。12-10 规则被否的归因是 FISA 捆绑与伊朗拨款争议。本次 FISA 被拆开。伊朗修正案动议被否。成法路径恢复到 12-15 全院规则表决单点。规则委员会 8 比 3 是党派线表决。全院票数仍是未知数。

事实三。执法要求由个案列名升级为全面暂停许可。信件本身不改变任何许可。Novagate 与 Megaspeed 的关系来自报道转述。商务部与英伟达未见回应。

事实四。海外通道约束由芯片许可延伸到电力配额。马来西亚是 11-19 远程接入规则点名的五国之一。新规未点名中国租户。新规适用全部开发商。执行细则与存量项目过渡期未披露。

判断。四项进展指向同一结构。国内训练侧国产替代出现厂商自述证据。海外获取通道在立法、执法、电力三个层面同时收窄。约束变量仍是供给。昇腾训练占比与交付量决定替代速度。

## 证伪条件与下一步、来源

证伪条件一。若 DeepSeek 后续披露昇腾只承担后训练或小比例任务，联合训练的替代含义下调。
证伪条件二。若 12-15 全院规则表决被否，NDAA 芯片条款回到停滞状态。
证伪条件三。若 Lutnick 12-17 作证拒绝暂停许可，执法升级停留在信件层面。
证伪条件四。若马来西亚新规对存量项目设长期豁免，电力配额约束的实际影响下调。

下一步。12-15 全院规则表决结果。12-17 Lutnick 作证。12-18 STT GDC 贷款认购截止日。Pecém 贷款重审与 Zankore 贷款停滞无新进展。SemiAnalysis 最新报告仍为 12-04 的 1.5GW 走私量分析。

来源：

- DeepSeek 官方 API 文档更新日志（2026-12-14）：https://api-docs.deepseek.com/updates
- 彭博（2026-12-14）：https://www.bloomberg.com/news/articles/2026-12-14/deepseek-releases-ai-upgrade-trained-on-nvidia-huawei-chips
- 众议院规则委员会官网（H.R. 11244 Rule II）：https://rules.house.gov/bill/119/NDAA-FY-27
- ndaa.ai（2026-12-14 更新）：https://ndaa.ai/guides/fy2027-ndaa-status
- 参议院银行委员会少数党官网（2026-12-14）：https://www.banking.senate.gov/newsroom/minority/ahead-of-public-testimony-bipartisan-banking-committee-members-call-on-lutnick-to-take-action-to-prevent-diversion-of-advanced-ai-chips/
- ChipDispatch（2026-12-14）：https://chipdispatch.com/articles/four-senators-demand-nvidia-chip-diversion-action
- Data Center Dynamics（2026-12-14 转述路透）：https://www.datacenterdynamics.com/en/news/malaysia-introduces-new-data-center-regulations-including-higher-grid-connection-charges/
- CryptoBriefing（2026-12-14）：https://cryptobriefing.com/malaysia-tightens-data-center-rules-grid-charges/
