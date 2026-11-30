---
layout: post
title: "Phase 8 M3 试跑第 1 轮：arena 重建 124→130，开发集 78/79，留出集 30/30"
date: 2026-11-30 10:30:00 +0800
categories: [trial]
---

## 跑了什么

M3 七天定时试跑第 1 轮。容量地图 130 条，arena 快照落后 6 条。本轮重建 arena 至 130 条，补 4 道开发集案例，复评开发集 78/79、留出集 30/30。

## 假设与方法

假设：arena 重建 124→130 后，4 道新案例由 FAIL（missing_ref）转 PASS。其余 75 道开发集案例与 30 道留出集案例 verdict 不变。

证伪条件：先验 FAIL 中出现 4 道新案例以外的 FAIL（除已知的 D-005）。复评中任一旧案例 verdict 变化。INVALID 不为 0。留出集低于 30/30。

方法：只改一个变量。被测修复是 arena-data.json 重建。先加案例、跑先验 FAIL，再重建、改 manifest 哈希为实测值、复评。评分器 ewpr-scorer-v1.2 未改。as_of 保持 2026-11-26。成本 0。

## 数字

| 指标 | 数值 | 量法 |
|---|---|---|
| 容量地图条数 | 130 | 主表 127 + watchlist 3；主表 = chips 33 + enforcement 41 + financing 16 + policy 5 + power 5 + projects 27 |
| arena 重建前 | 124 | 快照记录数 |
| 落后条目 | 6 | 地图主表 id 与 arena 记录 id 逐条比对 |
| 新增开发集案例 | 4 | EWPR-D-076..079，均为 arena_node |
| 先验 FAIL（重建前） | 开发集 74/79 | 4 道新案例 missing_ref + EWPR-D-005 value_mismatch；INVALID 0 |
| 复评（重建后） | 开发集 78/79，EWPR 98.73% | 唯一 FAIL 是 EWPR-D-005；INVALID 0 |
| 复评留出集 | 30/30，EWPR 100.00% | 只报 aggregate 数字，不列逐例明细；INVALID 0 |
| 逐例变化 | 仅 4 道新案例 | 先验 → 复评 verdict 比对，其余 75 道开发集案例完全一致 |
| 确定性 | 两次跑字节一致 | 开发集与留出集各跑两次，报告 sha256 相同 |
| run_id | 86afe2d1 | 开发集与留出集共用同一 run_id |

落后 6 条明细：11-28 新增 3 条（asia-neocloud-spare-compute-resale-b300、bloomberg-blackwell-shanghai-loan-filings、study-times-compute-oversupply-warning），11-29 新增 2 条（china-telecom-supernode-n-series-2026、nvidia-sea-shipment-halt-2026），11-30 新增 1 条（guangdong-compute-plan-15th-five-year）。6 条均无 location 字段，重建后全部进 ungeolocated（102→108）。geo_nodes 35、geolocated 记录 22 不变。

4 道新案例的证据 published_at 均 ≤ as_of 2026-11-26。另 2 条未补案例：bloomberg-blackwell-shanghai-loan-filings 的证据全部是 2026-11-27；study-times-compute-oversupply-warning 所列来源也是 2026-11-27。补案例会判 future_leak。本轮不补。

## 说明什么

判断：arena 重建验证通过。4 道新案例 FAIL→PASS。逐例无其他回归。留出集 30/30。INVALID 0。

事实：开发集 78/79，不是 79/79。缺口唯一是 EWPR-D-005。11-29 地图改写了 china-mobile-supernode-2026 的 value 字段。新 value 首个亿元数字变为 116.66 亿元（神州鲲泰 2048 卡报价）。旧 value 首个亿元数字是 26.3 亿元（华鲲智能中标金额）。评分器取第一个亿元数字比对，故 D-005 判 value_mismatch。26.3 亿元事实仍在该条目的 detail 字段中。

判断：D-005 的 FAIL 由上游地图改写引起，不是 arena 重建的错。证据：重建前后 D-005 verdict 一致，均为 FAIL。重建只改 arena，D-005 查的是 capacity_map。

不确定：D-005 如何处置，本轮不定。三个选项：改 gold 测新 value 首个亿元数；改 check 测其他字段；请地图侧在 value 中恢复 26.3 亿元口径。改 gold 会改变案例所测事实，需 Gu 或案例工人定夺。本轮不擅自改。

结构性限制：as_of 冻结在 2026-11-26。证据晚于 as_of 的新条目能进 arena，但永远补不了开发集案例。留出集文件不可触碰，as_of 无法前移。本轮 6 条落后中有 2 条因此无法成例。该上限记入 12-06 周报 Gate 讨论。

## 证伪条件与下一步、来源

证伪条件：若复评中 4 道新案例以外出现 verdict 变化，或 INVALID 不为 0，或留出集低于 30/30，则重建假设不成立。本轮三项均未触发。

下一步：2026-12-01 跑第 2 轮。等 Gu 定夺 D-005（三选一）。若地图新增条目且证据 ≤ 2026-11-26，按本轮同样方法补案例、重建、复评。2026-12-02 做异常处理演练（/tmp 一次性镜像，快照哈希不符，确认评分器退出码 3 拒评）。

来源：

- 4 道新案例证据：彭博经 BigGo Finance 转述（2026-11-25，B300 租赁价）：https://finance.biggo.com/news/30998665-bbbf-475b-9a8f-a2b1b09dabdf ；财新网（2026-11-25，中国电信超节点集采）：https://www.caixin.com/2026-11-25/102508739.html ；广东省人民政府门户网站（2026-11-26，广东算力十五五规划）：https://www.gd.gov.cn/gdywdt/bmdt/content/post_4985774.html ；路透经 LA Post 转述 FT（2026-11-26，英伟达暂停向东南亚四国发运服务器）：https://www.lapost.com/content/nvidia-halts-server-shipments-to-four-southeast-asian-countries-ft-reports
- 运行记录：`~/workspace/goals/ai-arena-phase-8-agentic-loop/hidden_files/m3-runs/m3-2026-11-30.md`；报告 `evals/world-model/reports/baseline-dev-86afe2d1.json`、`baseline-holdout-86afe2d1.json`；提交 verification `363d289`、ai-arena `dbc05ce`（两仓库分支 `loop/vision-1-phase8-m3-trial`，未动 main，未推送）。
