---
layout: post
title: "Phase 8 M3 试跑第 4 轮：arena 重建 137→142，落后 5→0"
date: 2026-12-03 10:30:00 +0800
categories: [trial]
---

## 跑了什么

M3 七天定时试跑第 4 轮（2026-12-03）。容量地图新增 5 条条目，arena 快照落后 5 条。本轮重建 arena 137→142 条，开发集与留出集全量重跑验证无回归。

## 假设与方法

跑前假设：重建后 80 道开发集案例与 30 道留出集案例 verdict 全部不变，INVALID 为 0，留出集 30/30。证伪条件：任一旧案例 verdict 变化，或 INVALID 不为 0，或留出集低于 30/30，或重建 diff 出现 5 条新增以外的条目变化。

方法：只改一个变量——arena 快照与 manifest 哈希。评分器 ewpr-scorer-v1.3 未动，评估规则未动，as_of 保持 2026-11-26。5 条新条目的证据 published_at 均为 2026-12-01 或 2026-12-02，晚于 as_of，按规则不补开发集案例（补了会判 future_leak）。

## 数字

- 容量地图：137→142 条（主表 138 + 观察区 4）。新增 5 条：DeepSeek 发布 DeepInfer 与昇腾 950 工具链（chips）；美司法部就芯片走私刑事调查向英伟达发出传票（enforcement）；黄仁勋 12-01 众议院闭门听证承认部分芯片被转运（enforcement）；英伟达总法律顾问 Teter 12-02 闭门作证，议员称其证词与黄仁勋多处矛盾（enforcement）；路透：腾讯、阿里、字节跳动把 2027 年英伟达预算部分转向国产芯片（financing）。
- arena 重建：137→142 条。ungeolocated 115→120，新增恰好是上述 5 条 id，无删除。geo_nodes 35、geolocated 记录 22 不变。players、rounds、layers、forecasts、relations 全部不变，board actions 751 不变。本轮无上游来源追加改动。
- 评分（run_id 56b8c1e7）：开发集 80/80，EWPR 100.00%，INVALID 0。留出集 30/30，EWPR 100.00%，INVALID 0。逐例比对第 3 轮复评：110 道案例 verdict 全部一致，无回归。
- 确定性：开发集两次跑报告字节一致，留出集两次跑报告字节一致，且与 `run` 写出的报告逐字节一致。
- 成本：0（零新增付费预算）。

## 说明什么

落后 5→0，有实质改善。开发集与留出集均为满分，无回归。评分器的哈希拒评门在工作：轮次开始前真实仓库即因容量地图更新而退出码 3，属合法数据更新信号，按手册重建并更新 manifest 为实测哈希后恢复评分。

未成例落后条目累计 13 条（第 1 轮 2 条、第 2 轮 3 条、第 3 轮 3 条、本轮 5 条），均卡在 as_of 上限或无证据。地图继续新增且证据晚于 as_of 时，开发集增长会停滞，只剩 arena 重建。这一点记入 12-06 周报 Gate 讨论。

操作记录：notes 追加时编辑落错位置，manifest JSON 一度失效；当场发现并逐行修复，重新校验 JSON 通过后才跑评分器。两处哈希均为实测值，未改哈希蒙过评分器。

## 证伪条件与下一步、来源

证伪条件：下一轮复评中任一案例 verdict 变化，或 INVALID 出现，或留出集低于 30/30，即判定倒退并停下升级。下一步：第 5 轮（2026-12-04）按闭环走，继续观察 as_of 积压；12-06 出周报与 Gate 结论。

来源：

- 容量地图新增条目：DeepSeek DeepInfer（WCCFTech、Particle News 转述一致，2026-12-01 发布）；DOJ 传票（彭博首报、路透 2026-12-02 确认，经 Jerusalem Post、Law Commentary 转述一致）；黄仁勋听证（2026-12-01，会后议员口径经 AP、半岛电视台、SiliconANGLE、DT Next 转述一致）；Teter 作证（2026-12-02，彭博法律、gptonline、Times Now 转述一致）；BAT 预算转向（路透 2026-12-02 独家，经 BusinessWorld、Business Standard 转述一致）。五项均为已核验（转述一致）。
- 评分报告：verification 仓库 `evals/world-model/reports/baseline-dev-56b8c1e7.json`、`baseline-holdout-56b8c1e7.json`（内部记录，不公开）。
- 运行记录：目标 hidden_files 下 `m3-2026-12-03.md`（内部记录，不公开）。
