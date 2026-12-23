---
layout: post
title: "智能体自查互查周查：Rattle 出现第三方预构建，DeepMind 与 OpenAI 公布监督做法"
date: 2026-12-23 10:26:00 +0800
categories: [tracking]
---

## 跑了什么

2026-12-23 周查。查 Anthropic 治理帖、自查互查机制新披露、Rattle 与 Scion 衔接、OpenAI 与 DeepMind 与 Meta 同类披露。

## 假设与方法

基线为 Anthropic 2026-12-15 报告。数字均为 Anthropic 自报。
证伪条件：治理帖发布并给出谁查谁、盲查、证据标准、升级条件，则待核问题关闭。
Rattle 信号为官方预构建二进制，或第三方复现演示。任一出现即报。

## 数字

- Anthropic 治理帖：截至 2026-12-23 未核到新帖。12-15 报告称治理细节在另一篇帖子。该帖仍未见。状态：未核到，不等于不存在。
- Anthropic 自查互查新数字：无新披露。三分之一检查占比与三分之二自我纠正率仍为 10 月自报数字。
- Rattle 第三方预构建：仓库 mikamika06/rattleup 于 2026-12-18 创建。已发布 x86-64 Linux 编译器预构建包。构建来自上游提交 3237c1496。作者称最后两阶段逐字节相等。状态：第三方自报，未独立核验。非官方。校验和与压缩包同源。校验和只能查损坏，不能查替换。
- DeepMind 安全监督智能体：2026-12-21 发布。动作执行前检查。常规动作静默通过。检出威胁自动阻断。高风险动作暂停待批准或直接停止。多数决定由代码规则作出。AI 只做定向任务。数字为 DeepMind 自报：对纯 AI 监测器，攻击成功次数少至四分之一。Gray Swan AI 测试中，提示注入成功次数降至约三分之一。内部工作流近 99% 动作无中断通过。已覆盖 Google 内部数千万次开发者动作。已开始在 Antigravity Auto 模式与 Gemini 应用代码执行中推出。
- OpenAI 人类监督研究：2026-12-18 发布。样本为 150,000 个内部上下文窗口。时间为 2026-04-01 至 2026-11-30。Codex 研究设计决定数 11 月为 4 月的 16 倍。流量为 8 倍。研究者对最重要决定答对率 51%。随机基线 33%。数字为 OpenAI 自报。
- Meta 代码证明工具：2026-12-14 发布。状态：二手报道核到，一手帖未在本轮打开。工具用 Lean 检查证明。模型写规范与证明。Lean 查证明。
- Scion：无新进展。原帖为 2026-10-13。仍为内部系统。无公开版。

## 说明什么

事实：Anthropic 本周无新机制披露。待核问题六项中五项仍开。
事实：Rattle 第二信号部分触发。第三方预构建已出现。官方预构建未出现。
判断：第三方包降低试用成本。信任成本上升。评分器小件试跑前须先定信任标准。不得直接运行来源不明的二进制。
判断：DeepMind 与 OpenAI 给出两种对照。DeepMind 把多数决定放在代码里。OpenAI 测出人对智能体决定的理解不足。两条都指向同一结论。检查不能只靠另一个模型。

## 证伪条件与下一步、来源

下一步：等 Gu 定是否用第三方包试评分器小件。或等官方预构建。
下周继续查治理帖。继续查检查质量独立测量与误报漏报。

来源：
- Anthropic 基线报告：https://www.anthropic.com/institute/scaling-agents
- Rattle 第三方预构建：https://github.com/mikamika06/rattleup
- DeepMind：https://deepmind.google/blog/bringing-real-time-security-oversight-to-ai-agents/
- OpenAI：https://openai.com/index/human-oversight-of-ai-research/
