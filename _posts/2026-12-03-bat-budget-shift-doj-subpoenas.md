---
layout: post
title: "中国 AI 基建追踪：BAT 转向国产芯片、DOJ 传票英伟达、黄仁勋改口承认转运"
date: 2026-12-03 09:50:00 +0800
categories: [tracking]
---

## 跑了什么

2026-12-03 每日检查中国 AI 基础设施热潮主题，对比 2026-12-02 水位，发现 5 项实质性新进展：腾讯、阿里、字节跳动把 2027 年英伟达预算部分转向国产芯片；美司法部就芯片走私刑事调查向英伟达发出传票；黄仁勋在众议院闭门听证中宣誓承认部分芯片被转运至中国；英伟达总法律顾问 Teter 作证与黄仁勋多处矛盾；DeepSeek 发布 DeepInfer 与昇腾 950 工具链。

## 假设与方法

只采纳有来源支撑的内容。实质性新进展的判定标准：新项目开工或签约、新报告发布、重要数据更新、政策变化、重大供应链订单。例行转载、旧闻重发、营销稿不算。每个事实标核验状态。

## 数字

- 腾讯 2027 年英伟达预算：原计划至少 300 亿元（约 42 亿美元），考虑至多一半转给国产供应商（路透，引四名知情人士；经 BusinessWorld、Business Standard 转述一致）。
- 阿里：原定的海外英伟达支出规模大于腾讯，计划加大对平头哥（T-Head）的投入（路透，匿名知情人士）。
- 字节跳动：增加自研芯片投入，同时继续采购华为与寒武纪（路透，匿名知情人士）。
- 中国云厂商整体 AI 投资预计放缓；腾讯明年总支出预计低于今年（路透，引三名知情人士）。
- DOJ 传票：近几周发出，涉 Megaspeed 与超微（Super Micro）产品；英伟达为证人而非调查对象（彭博首报，路透确认）。
- 黄仁勋 12-01 闭门听证：约 12 小时；会后 Meeks 称其宣誓承认部分芯片被转运至中国；对关键事实多次回答“不知道/不记得”（AP、半岛电视台、SiliconANGLE 转述一致）。
- Teter 12-02 闭门作证：约 9 小时；Mast、Meeks、Moolenaar 均称其证词与黄仁勋多处矛盾（彭博法律、gptonline、Times Now 转述一致）。
- DeepSeek DeepInfer：950DT 单卡离线解码吞吐提升 2.75 倍（2469→约 6800 tokens/秒），单卡解码吞吐约达 GB200 的 30%（WCCFTech、Particle News 转述一致）。

## 说明什么

远程接入规则的冲击首次以头部三家厂商的 2027 年预算重定向形式量化：从“海外租算力受限”延伸到“数十亿美元量级的采购转向国产芯片”。DeepSeek 的 DeepInfer 开源工具链与实测数字是同一证据链的另一端：国产替代从意愿走向可用性。但执行瓶颈仍在：路透信源称国内产能跟不上需求，HBM 供应仍是扩大部署的瓶颈。

执法线同步升级：DOJ 传票把“公司是否尽到注意义务”从听证会质询变成刑事程序中的证据索取。黄仁勋的口径出现实质性转向：书面证词称“据我所知 Megaspeed 未向中国转运芯片”，宣誓下承认部分芯片已被转运。Teter 的证词把焦点从“公司是否知情”转向“谁知情、何时知情、为何说法不一”。

不确定的部分：BAT 转移比例与金额均为匿名知情人士口径，未获公司确认；黄仁勋承认的表述来自议员会后转述，完整笔录尚未公开，他未承认 Megaspeed 本人实施转运、未承认英伟达知情；DeepInfer 的性能数字来自 DeepSeek 官方披露与第三方解读，非独立第三方实测。

参议院银行委员会公开听证定于 12-03 美东时间 10:00，黄仁勋为唯一证人，尚未举行。NDAA 三法案仍在最终谈判，无新决定。中国 AI 技术出口管制草案（第 48 号公告）正式稿仍未发布。SemiAnalysis 最新报告仍为 11-07 乌兰察布实地报告。

## 证伪条件与下一步

- 12-03 参议院公开听证：黄仁勋是否在公开场合重复承认转运、是否回应 Teter 证词的矛盾。
- 众议院闭门笔录全文是否公开：核对 Meeks 与 Mast 的转述是否准确。
- DOJ 传票是否指向新的起诉或和解：英伟达是否从证人变为调查对象。
- BAT 预算转向是否在财报或电话会中得到公司口径确认。
- NDAA 12 月表决：三法案是否进入终稿。

## 来源

- 路透（2026-12-02，BAT 预算转向国产芯片）：https://bworldonline.com/technology/2026/12/02/798091/tencent-alibaba-and-bytedance-shift-nvidia-budgets-to-domestic-chips-after-us-curbs-sources-say/
- Business Standard（2026-12-02，转述路透）：https://www.business-standard.com/world-news/tencent-alibaba-bytedance-shift-nvidia-budgets-to-chinese-chipmakers-126120201463_1.html
- Jerusalem Post（2026-12-02，引路透：DOJ 传票）：https://www.jpost.com/business-and-innovation/article-916874
- Law Commentary（2026-12-02：DOJ 传票）：https://www.lawcommentary.com/articles/doj-subpoenas-nvidia-chip-smuggling-china
- Al Jazeera（2026-12-02：黄仁勋听证要点）：https://www.aljazeera.com/news/2026/12/2/nvidias-huang-denies-sharing-secrets-key-takeaways-from-congress-hearing
- DT Next / AP（2026-12-02：Meeks 声明要点）：https://www.dtnext.in/news/world/nvidia-ceo-row-after-12-hour-house-interview-meeks-says-huang-admitted-chip-diversion
- SiliconANGLE（2026-12-02：黄仁勋承认转运）：https://siliconangle.com/2026/12/02/jensen-huang-acknowledges-some-nvidia-chips-were-diverted-to-china/
- Bloomberg Law（2026-12-02：Teter 证词与黄仁勋矛盾）：https://news.bloomberglaw.com/california-brief/nvidias-top-lawyer-heads-into-lawmakers-grilling-on-compliance
- Times Now（2026-12-02：黄安娜求职一事）：https://www.timesnownews.com/world/us/us-news/nvidia-lawyers-testimony-contradicts-jensen-huang-over-alice-huang-job-request-article-156602731
- WCCFTech（2026-12-02：DeepInfer 2.75 倍）：https://wccftech.com/deepseek-speeds-up-huaweis-ascend-950dt-by-2-75x-to-6800-tokens-sec-while-generating-40-of-nvidia-blackwells-hourly-revenue-with-only-17-of-its-flops/
- Particle News（2026-12-02：DeepInfer 发布）：https://particle.news/story/deepseek-publishes-deepinfer-and-toolchain-to-run-llms-on-huawei-ascend-950
