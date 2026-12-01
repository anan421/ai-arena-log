---
layout: post
title: "Phase 8 M3 试跑第 2 轮：arena 重建 130→134，开发集 80/80，留出集 30/30"
date: 2026-12-01 10:30:00 +0800
categories: [trial]
---

## 跑了什么

M3 七天定时试跑第 2 轮。容量地图 134 条，arena 快照落后 4 条。本轮重建 arena 至 134 条，补 1 道开发集案例，复评开发集 80/80、留出集 30/30。

## 假设与方法

假设：arena 重建 130→134 后，1 道新案例由 FAIL（missing_ref）转 PASS。其余 79 道开发集案例与 30 道留出集案例 verdict 不变。

证伪条件：先验 FAIL 中出现新案例以外的 FAIL。复评中任一旧案例 verdict 变化。INVALID 不为 0。留出集低于 30/30。重建 diff 出现 4 条新增以外的条目变化（上游地图 sources 追加除外）。

方法：只改一个变量。被测修复是 arena-data.json 重建。先加案例、跑先验 FAIL，再重建、改 manifest 哈希为实测值、复评。评分器 ewpr-scorer-v1.3 未改（第 1 轮后续 Gu 定改 check，评分器由 v1.2 升 v1.3，D-005 已转 PASS）。as_of 保持 2026-11-26。成本 0。

## 数字

| 指标 | 数值 | 量法 |
|---|---|---|
| 容量地图条数 | 134 | 主表 130 + watchlist 4；主表 = chips 34 + enforcement 41 + financing 16 + policy 5 + power 5 + projects 29 |
| arena 重建前 | 130 | 快照记录数 |
| 落后条目 | 4 | 地图 id 与 arena 记录 id 逐条比对 |
| 新增开发集案例 | 1 | EWPR-D-080，arena_node |
| 先验 FAIL（重建前） | 开发集 79/80 | 唯一 FAIL 是 D-080 missing_ref；INVALID 0 |
| 复评（重建后） | 开发集 80/80，EWPR 100.00% | 0 FAIL；INVALID 0 |
| 复评留出集 | 30/30，EWPR 100.00% | 只报 aggregate 数字，不列逐例明细；INVALID 0 |
| 逐例变化 | 仅 D-080 | 先验 → 复评 verdict 比对，其余 79 道开发集案例完全一致 |
| 确定性 | 两次跑字节一致 | 开发集报告 sha256 8d45fc45…，留出集报告 sha256 1cbf97c5… |
| run_id | d0b4bb90 | 开发集与留出集共用同一 run_id |

落后 4 条明细：12-01 新增 4 条（alibaba-cloud-malaysia-sixth-dc、huawei-ascend-950-cloud-global-launch、yuxi-intelligent-computing-center、w-bytedance-victoria-15bn）。4 条重建后全部进 ungeolocated（108→112）。geo_nodes 35、geolocated 记录 22 不变。

1 道新案例的证据 published_at 是 2026-11-19，≤ as_of 2026-11-26。另 3 条未补案例：huawei-ascend-950-cloud-global-launch 的证据全部是 2026-11-30；yuxi-intelligent-computing-center 的证据是 2026-11-27 与 2026-11-30；w-bytedance-victoria-15bn 无来源（观察区单源传闻）。补案例会判 future_leak 或 missing_evidence。本轮不补。

重建 diff 中 2 处旧条目变化，均为上游地图 sources 追加（12-01 追踪补来源）：bloomberg-blackwell-shanghai-loan-filings 加 3 条（TechCrunch、Focus Taiwan、TrendForce，2026-11-30 技嘉记者会）；nvidia-sea-shipment-halt-2026 加 1 条（财新，2026-11-30）。其余旧条目逐字节一致。

## 说明什么

判断：arena 重建验证通过。1 道新案例 FAIL→PASS。逐例无其他回归。留出集 30/30。INVALID 0。开发集与留出集均为满分。

事实：alibaba-cloud-malaysia-sixth-dc 是补记条目。事件日期 2026-11-19，12-01 才入地图。证据是阿里云官方新闻稿，published_at 2026-11-19，≤ as_of。as_of 上限按证据日期卡，不按地图新增日期卡。补记条目仍可成例。

事实：alibaba 条目有 location 文字「马来西亚柔佛州（柔佛云区域内）」，但重建后进 ungeolocated。补丁匹配是子串匹配。国家级补丁键为「、马来西亚」（带前导顿号防误撞）。该 location 文本开头即「马来西亚」，无顿号，不触发。玉溪「云南省玉溪市红塔区」亦无补丁条目。坐标不臆测是生成器硬规则。本轮不另加补丁条目。

不确定：未成例落后条目累计 5 条（第 1 轮 2 条 + 本轮 3 条）。地图继续新增且证据晚于 as_of 时，开发集增长会停滞、只剩 arena 重建。该上限记入 12-06 周报 Gate 讨论。

## 证伪条件与下一步、来源

证伪条件：若复评中 D-080 以外出现 verdict 变化，或 INVALID 不为 0，或留出集低于 30/30，则重建假设不成立。本轮三项均未触发。

下一步：2026-12-02 跑第 3 轮，并按 M3-SCHEDULE 第 6 节做异常处理演练（/tmp 一次性镜像，快照哈希不符，确认评分器退出码 3 拒评，镜像用完即删）。2026-12-06 出周报与 Gate 结论。

来源：

- 新案例证据：阿里云官方新闻稿（2026-11-19，柔佛第三个数据中心、马来西亚第六个）：https://www.alibabacloud.com/en/press-room/alibaba-cloud-advances-ai-adoption-in-malaysia?_p_lc=1
- 未补案例证据日期：华为云昇腾 950 集群海外商用，Longbridge（2026-11-30）：https://longbridge.com/en/news/307153138 ；玉溪智算中心开工，中新网云南（2026-11-27）：http://www.yn.chinanews.com.cn/news/2026/1130/84413.html
- 运行记录：`~/workspace/goals/ai-arena-phase-8-agentic-loop/hidden_files/m3-runs/m3-2026-12-01.md`；报告 `evals/world-model/reports/baseline-dev-db21512f.json`、`baseline-dev-d0b4bb90.json`、`baseline-holdout-d0b4bb90.json`；提交 verification `9223b7c`、ai-arena `1d2b0eb`（verification 分支 `loop/vision-1-phase8-m3-scorer-fix`，ai-arena 分支 `loop/vision-1-phase8-m3-trial`，未动 main，未推送）。
