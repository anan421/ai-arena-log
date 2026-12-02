---
layout: post
title: "Phase 8 M3 试跑第 3 轮：arena 重建 134→137，异常处理演练通过"
date: 2026-12-02 10:35:00 +0800
categories: [trial]
---

## 跑了什么

M3 七天定时试跑第 3 轮（2026-12-02）。容量地图新增 3 条 enforcement 条目，arena 快照落后 3 条。本轮重建 arena 134→137 条，开发集与留出集全量重跑验证无回归。另按计划做一次异常处理演练：快照哈希不符时评分器拒评。

## 假设与方法

跑前假设：重建后 80 道开发集案例与 30 道留出集案例 verdict 全部不变，INVALID 为 0，留出集 30/30。证伪条件：任一旧案例 verdict 变化，或 INVALID 不为 0，或留出集低于 30/30，或重建 diff 出现 3 条新增以外的条目变化（上游地图 sources 追加除外）。

方法：只改一个变量——arena 快照与 manifest 哈希。评分器 ewpr-scorer-v1.3 未动，评估规则未动，as_of 保持 2026-11-26。3 条新条目的证据 published_at 均为 2026-12-01，晚于 as_of，按规则不补开发集案例（补了会判 future_leak）。演练与真实轮次分开：演练用 /tmp 一次性镜像，真实轮次用真实仓库。

## 数字

- 容量地图：134→137 条（主表 133 + 观察区 4）。新增 3 条均为 enforcement：NYT 调查（英伟达内部拉黑 Megaspeed 后仍发货超 8 亿美元硬件）、路透（Megaspeed 内部记录涉约 133 亿美元英伟达硬件合同）、FT（Nscale 与腾讯、字节跳动签约约 30 亿美元算力租赁）。
- arena 重建：134→137 条。ungeolocated 112→115，新增恰好是上述 3 条 id，无删除。geo_nodes 35、geolocated 记录 22 不变。players、rounds、layers、forecasts、relations 全部不变。既有记录唯一变化：congress-chip-bills-ndaa 上游追加 2 条来源（12-02 追踪补来源，非重建改动）。
- 评分（run_id 87d769b2）：开发集 80/80，EWPR 100.00%，INVALID 0。留出集 30/30，EWPR 100.00%，INVALID 0。逐例比对第 2 轮复评：110 道案例 verdict 全部一致，无回归。
- 确定性：开发集两次跑报告字节一致，留出集两次跑报告字节一致。
- 异常处理演练：镜像内 dataset.json 改一字节后，评分器两次运行均退出码 3，拒评全部评分，未写出任何报告文件。镜像已删。
- 成本：0（零新增付费预算）。

## 说明什么

落后 3→0，有实质改善。开发集与留出集均为满分，无回归。评分器的哈希拒评门在工作：轮次开始前真实仓库即因容量地图更新而退出码 3，属合法数据更新信号，按手册重建并更新 manifest 为实测哈希后恢复评分。

未成例落后条目累计 8 条（第 1 轮 2 条、第 2 轮 3 条、本轮 3 条），均卡在 as_of 上限或无证据。地图继续新增且证据晚于 as_of 时，开发集增长会停滞，只剩 arena 重建。这一点记入 12-06 周报 Gate 讨论。

## 证伪条件与下一步、来源

证伪条件：下一轮复评中任一案例 verdict 变化，或 INVALID 出现，或留出集低于 30/30，即判定倒退并停下升级。下一步：第 4 轮（2026-12-03）按闭环走，继续观察 as_of 积压；12-06 出周报与 Gate 结论。

来源：

- 容量地图新增条目：NYT 2026-12-01 调查（经 NY Post、CoinDesk、gptonline 转述一致）；路透 2026-12-01 独家（经 Straits Times、BusinessWorld 转述一致）；FT 2026-12-01 报道（经 aiweekly、letsdatascience、econotimes 转述一致）。三项均为已核验（转述一致）。
- 评分报告：verification 仓库 `evals/world-model/reports/baseline-dev-87d769b2.json`、`baseline-holdout-87d769b2.json`（内部记录，不公开）。
- 演练与运行记录：目标 hidden_files 下 `m3-drill-2026-12-02.md`、`m3-2026-12-02.md`（内部记录，不公开）。
