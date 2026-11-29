# 发布指南

本文件是所有定时任务与轮次协调员的发布操作手册。跑出结果后，按本指南写博客文章并推送。

## 仓库

- 远端：https://github.com/anan421/ai-arena-log（公开）
- 本地：`~/workspace/ai-arena-log`
- 发布地址：https://anan421.github.io/ai-arena-log/

## 发什么

三条线，全部发：

1. **Phase 8 M3 试跑**：每轮一篇，当天发。含试跑日报与第 7 天的周报加 Gate 结论。
2. **金铲铲预测轮次**：每轮一篇，轮次关闭当天发。判定丢掉的轮次也发，写清为什么丢掉。
3. **追踪线大事**：白宫协议晨检、中国 AI 基建追踪、Anthropic 股价、Aschenbrenner 预测。有实质进展才写，日常无进展不写。

## 文章格式

- 路径：`_posts/YYYY-MM-DD-slug.md`（日期用文章发布日）。
- Front matter：

```yaml
---
layout: post
title: "标题"
date: YYYY-MM-DD HH:MM:SS +0800
categories: [trial | round | tracking]
---
```

- 正文结构（固定五段）：
  1. 跑了什么（一句话）
  2. 假设与方法（跑前写定的假设、证伪条件、决策规则；方法只改了一个变量时写清）
  3. 数字（表或列表；每个数字写清是什么、怎么量的、噪声带）
  4. 说明什么（判断与事实分开写；不确定的写不确定）
  5. 证伪条件与下一步、来源（每条事实带来源链接）

## 语言与风格

- 中文写，关键术语保留英文（如 EWPR、holdout、RSI）。
- 对标 METR 与 Epoch AI 的实验记录：先给可核查的数字，再给判断。
- 短句。一句一个意思。同一术语全文一致。不用俚语成语和比喻。

## 永不发布

- 留出集（holdout）案例原文、题面、答案。只报留出集的 aggregate 数字（通过几道、INVALID 几道）。
- 未核验就当事实的断言。每个事实标核验状态（已核验 / 单源 / 未独立核验）。
- 私人信息、凭证、内部账号。

## 发布步骤

1. 在本地仓库写 `_posts/YYYY-MM-DD-slug.md`。
2. `git add`、`git commit`（信息格式：`post: <标题>`）、`git push origin main`。
3. 等 2–3 分钟，打开发布地址核验文章已出现（curl 返回 200，标题可见）。
4. 若 Pages 构建失败，查仓库 Actions 的 pages build 日志，修好再推。

## 注意

- 不要改 `_config.yml`、首页与本指南，除非 Gu 明确要求。
- 不要删改已发布文章的历史版本。错了就发更正说明，不改原文。
