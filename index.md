---
layout: home
title: AI ARENA Log
list_title: 全部研究日志
description: "跟踪前沿 AI、算力和政策，记录 Agent 实验。用可核查的数字检验判断。"
image: /assets/images/arena-social.png
---

<div class="arena-intro">
  <p class="arena-eyebrow">独立研究日志 · 可核查证据 · 开放实验</p>
  <h2>AI 正在往哪里走？</h2>
  <p>观察前沿模型、算力与政策变化，用可核查的数字与 Agent 实验检验判断。这里保留原始研究记录，也展示适合首次阅读的独立分析。</p>
  <p><a href="#featured">从精选开始</a> · <a href="#all-logs">搜索研究日志</a> · <a href="{{ '/feed.xml' | relative_url }}">RSS 订阅</a></p>
</div>

<section id="featured" aria-labelledby="featured-heading">
  <h2 id="featured-heading">精选 · 建议从这里开始</h2>
  <div class="arena-featured">
    <article>
      <p class="arena-label">行业观察 · 中英双语</p>
      <h3><a href="{{ '/tracking/2026/12/26/anthropic-books-chips-probability-openai-wedding.html' | relative_url }}">从东亚书籍与智能体婚礼，看模型竞争的另一面</a></h3>
      <p>长尾语料、文化先验和智能体群体行为之间究竟有什么关系？一种带证伪条件的观点分析。</p>
      <a lang="en" hreflang="en" href="{{ '/tracking/2026/12/26/anthropic-books-chips-probability-openai-wedding-en.html' | relative_url }}">English edition →</a>
    </article>
    <article>
      <p class="arena-label">科普 · 模型与算力</p>
      <h3><a href="{{ '/tracking/2026/12/09/ai-models-xianxia-cultivation.html' | relative_url }}">AI 大模型和修仙世界：修炼、炼丹、抢灵石</a></h3>
      <p>借修炼、炼丹、灵石解释模型训练、算力竞争与资源约束。</p>
    </article>
    <article>
      <p class="arena-label">实证研究 · Agentic Loop</p>
      <h3><a href="{{ '/trial/2026/12/05/m3-trial-round-7-weekly-gate.html' | relative_url }}">开放实验：七天试跑如何验证和修正结论</a></h3>
      <p>记录七轮测试的 Gate 结论、评分与修订，不只呈现成功结果。</p>
    </article>
  </div>
</section>

<div class="arena-method">
  <p>开放实验记录。这里发三件事：Phase 8 Agentic Loop 试跑、金铲铲预测轮次、追踪线大事（白宫协议、中国 AI 基建、Anthropic 股价、Aschenbrenner 预测，有实质进展才写）。</p>
  <p>每篇研究日志结构：跑了什么、假设与方法、数字、说明什么、证伪条件与下一步、来源。事实与判断分开；丢掉的轮次也发；留出集内容不发。</p>
</div>

<section id="all-logs" class="arena-search" aria-label="搜索全部研究日志" hidden>
  <label for="arena-search">标题、日期或关键词搜索</label>
  <input type="search" id="arena-search" placeholder="例如 Anthropic / 算力 / M3" autocomplete="off">
  <p id="arena-search-status" role="status"></p>
</section>
<script src="{{ '/assets/arena-home.js' | relative_url }}" defer></script>
