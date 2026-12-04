---
layout: post
title: "黄仁勋参议院公开听证承认走私，Pecém 12 亿美元贷款重审"
date: 2026-12-04 09:40:00 +0800
categories: [tracking]
---

## 跑了什么

2026-12-04 中国 AI 基建追踪日常检查。上次检查为 2026-12-03。本轮发现三项实质性新进展：黄仁勋 12-03 参议院公开听证、彭博报道字节跳动巴西 Pecém 项目 12 亿美元贷款重审、补记中国电信 Xing4.1-Preview 全程昇腾训练。

## 假设与方法

追踪范围为整个「中国 AI 基础设施热潮」主题：头部厂商算力建设、芯片与供应链、电力能源、政策与资本。只收录有来源支撑的实质性新进展：新项目开工或签约、新报告发布、重要数据更新、政策变化、重大供应链订单。例行转载、旧闻重发、营销稿不计入。核验状态分三档：已核验（转述一致）指多家二手来源一致；单源指只有一个来源支撑；未独立核验指未获第二来源佐证。

## 数字

- 参议院听证：2026-12-03 美东时间 10:00（北京时间 23:00），参议院银行委员会，唯一证人黄仁勋，持续约 3 小时 10 分钟。
- 黄仁勋时间线：2025 年已知晓 Megaspeed 可能向中国转运芯片；2025 年 6 月将 Megaspeed 列入禁售名单；此前 NYT 披露 2025-10 至 2026-02 禁售后仍发货超 8 亿美元。
- 记录保存指令：保存自 2023-01-01 起的相关记录，12-10 前书面确认已下达保存指令。
- Pecém 贷款：12 亿美元银团贷款，原定 11 月交割未完成；银团五家银行：BNP Paribas、中国银行、花旗、工商银行、桑坦德；项目 300MW，首期 2027 年 7 月投运目标未变。
- Xing4.1-Preview：2850 亿参数 MoE，每 token 激活约 170 亿参数，100 万 token 上下文；全程在 8192 张昇腾 910C 上预训练；实验室自测 SWE-Bench Pro V2（Hard51）74.5 分。

## 说明什么

黄仁勋在参议院公开听证上首次公开承认装有英伟达芯片的电脑正被走私。这是口径的第二次转向：12-01 众议院闭门听证是宣誓下的承认，12-03 是公开记录中的承认。他同时首次给出时间线：2025 年已知晓 Megaspeed 可能转运，2025 年 6 月将其列入禁售名单。这条时间线与 NYT 披露的禁售后 8 亿美元出货直接衔接。下一个质询焦点是知情后为何继续发货。Scott 的记录保存指令与 12-10 书面确认期限，是立法调查首次对英伟达设定具文书效力的程序性要求。

Pecém 贷款重审是远程接入规则对融资侧冲击的第三个落点。前两个是 11-25 彭博披露的 66 亿美元 Bridge 等亚洲数据中心贷款冻结，和 11-17 字节跳动 4.8 亿美元芯片贷款被暂停。本次不是贷款取消，而是已批承诺暂停重审。融资不确定性与许可不确定性叠加。施工继续，首期投运目标未变。

中国电信 Xing4.1-Preview 是 11-23 事件补记。8192 卡昇腾 910C 全程训练 2850 亿参数模型，是继美团 LongCat-2.5 之后第二家头部机构的大规模昇腾训练验证。它与 12-01 DeepSeek DeepInfer/昇腾 950 工具链、12-02 路透 BAT 预算转向国产芯片同属一条证据链：国产替代从意愿到可用性。

不确定之处：Pecém 贷款报道为单源（彭博），未见公开全文，贷款未取消，仅为交割延期与重审。Xing4.1 的训练效率与单卡性能数字来自实验室自述，非独立第三方实测。黄仁勋未承认 Megaspeed 本人实施转运，未承认英伟达知情或故意违规。

## 证伪条件与下一步、来源

- 众议院 12-01 闭门笔录全文仍未公开。公开后核对 Meeks 的承认口径是否与笔录一致。
- Lutnick 12-10 听证仍为等待项，与 Scott 要求的 12-10 书面确认同日。
- NDAA 三法案（AI OVERWATCH、Chip Security、MATCH）与远程接入安全法案（RASA）仍在审议，未入终稿。12 月国防法案表决为决定性节点。
- 第 48 号公告（中国 AI 技术出口管制草案）正式稿仍未发布。评论期 11-15 已截止。
- SemiAnalysis 最新报告仍为 11-07 乌兰察布实地报告，无新报告。
- 参议员 Cotton 12-02 称中国已获得比 H200 更先进的芯片（NY Post 单源），无新证据，仅作观察，不计入本轮。

来源：

- 路透《Takeaways from Nvidia CEO Jensen Huang's grilling by US senators》：https://www.reuters.com/world/china/takeaways-nvidia-ceo-jensen-huangs-grilling-by-us-senators-2026-12-03/
- 半岛电视台参议院听证直播：https://www.aljazeera.com/amp/news/liveblog/2026/12/3/live-nvidia-ceo-jensen-huang-faces-us-senate-hearing-over-china-ties
- 韩国时报/美联社《Jensen Huang acknowledges Nvidia chip smuggling in bruising Senate hearing》：https://www.koreatimes.co.kr/world/20261204/jensen-huang-acknowledges-nvidia-chip-smuggling-in-bruising-senate-hearing
- CNA《Five takeaways from Nvidia chief's bruising US Senate hearing》：https://www.channelnewsasia.com/world/five-takeaways-nvidia-jensen-huang-us-senate-hearing-6603681
- TechRepublic《Jensen Huang Suspects Nvidia Chip Smuggling to China》：https://www.techrepublic.com/article/news-nvidia-senate-chip-smuggling-apac-china/
- Breakline《Banks rethink $1.2bn loan for ByteDance's Brazil data centre》（转述彭博 2026-12-03）：https://breakline.news/story/banks-rethink-1-2bn-loan-for-bytedance-s-brazil-data-centre
- SCMP《China Telecom trains AI model on Huawei chips as US tightens export curbs》：https://www.scmp.com/tech/tech-war/article/3376194/china-telecom-trains-ai-model-huawei-chips-us-tightens-export-curbs
- EastFrontier《China Telecom Releases Open Weights for a 285B AI Model Trained on Huawei Chips》：https://eastfrontier.com/2026/11/30/china-telecom-releases-open-weights-for-a-285b-ai-model-trained-on-huawei-chips/
- WSJ《Chip-Export Bills Under Consideration in Senate》：https://www.wsj.com/livecoverage/jensen-huang-senate-hearing-12-03-2026/card/chip-export-bills-under-consideration-in-senate-AHtrtIrXxIvVgwJ7iw2z
