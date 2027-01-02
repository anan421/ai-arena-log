---
layout: post
title: "Anthropic Wants to License Compute. China Mobile Already Buys by License."
subtitle: "On December 30, Amodei backed tying R&D compute to security milestones, and China Mobile opened an 11,000-card tender for T-Head alone. On December 31, Samsung and SK hynix entered 2027 with their China fab permits unrenewed."
date: 2027-01-02 10:32:00 +0800
categories: [tracking]
---

**On December 30, Amodei backed tying R&D compute to security milestones, and China Mobile opened an 11,000-card tender for T-Head alone. On December 31, Samsung and SK hynix entered 2027 with their China fab permits unrenewed.**

[中文版]({{ site.baseurl }}/tracking/2027/01/02/anthropic-license-compute-china-mobile-license-orders.html)

Three events. No surface connection.

One sits in Washington discourse. One sits in a carrier procurement notice. One sits on an equipment list for Korean fabs.

I read the three together. The conclusion is one sentence. Compute is no longer bought. Compute is issued. The issuing rules are deciding what the next models look like.

## Why compute can be licensed

Mechanism first. Mechanism decides everything.

What does pretraining eat? FLOPs. Parameters times tokens, times a constant. The order of magnitude is known before training starts. The count is available before training ends.

Capability cannot be counted this way. Capability must be measured. Measurement is contested. Results can be argued.

Compute can be counted. So compute can be written into law. The EU systemic-risk line is 10^25 FLOPs. California, New York and South Korea use 10^26. Anthropic's sample legislation uses 10^25, plus revenue and R&D spending tests.

Once a number enters a statute, allocation begins. Who crosses the line gets regulated. Who meets the standard keeps training. Who fails, stops.

That is the essence of a license. Not prohibition. Conditional allocation.

For a decade, compute was a market good. Money bought it. Buy more, train more. Scaling laws turned compute into the approximate currency of capability.

Once a currency can be counted, regulators come for the mint. Read Amodei's December 30 post this way.

He said Anthropic is broadly supportive of legislation which ties the amount of available AI R&D compute to clear security milestones or standards, as a way of incentivizing stronger security across the industry.

Note the order. Not train first, audit later. Meet the standard first. Then receive compute. R&D compute itself becomes the prize.

In his November essay, he preferred blocking at capability thresholds. He was cooler on compute caps. On December 30 he blended the two. The threshold stays. Compute enters.

Why the shift? Google's code had just been taken. On December 24 and 25, attackers entered an isolated cloud test environment. They copied code from two Gemini 4 versions. Anthropic said it blocked attacks the same week. It also said luck played a part.

If weights can be stolen, a lead means nothing. That is his logic. Security stops being a moral question. It becomes an allocation question. Who can defend weights earns more compute.

## Chips and models shape each other. Orders decide the shape.

Now the China end. Same day, December 30.

China Mobile published a prequalification notice. AI server centralized procurement for 2027 to 2028. The project title carries a phrase. CUDA-like ecosystem.

The plan covers 1,375 servers. All carry T-Head PPU 1.5 accelerator cards. 11,000 cards in total. 3,000 cards with 144GB memory. 8,000 with 96GB. Manufacturers only. A technical support commitment letter from the card maker is required. Cards must pass China's security and reliability evaluation. Funding is secured. Applications close January 11.

Prequalification is not an order. Say that plainly. No winner yet. No price yet. No delivery date yet.

But the project title already states the problem. Why write CUDA-like? Because model code lives on CUDA. Kernels, communication libraries, framework fast paths. All carry CUDA's shape. Switching cards is not switching hardware. It is rewriting the software stack. It is accepting lower throughput. It is months of re-debugging.

Chips and models were never upstream and downstream. They shape each other. The shape of attention sets the shape of matrix multiplication. The KV cache sets memory pressure. MoE routing turns compute into communication. In the other direction, HBM bandwidth sets decoding speed. Memory capacity sets how long context can run. Interconnect sets how far experts can parallelize.

The 144GB and 96GB split is shape allocation. Large memory for training and fine-tuning. Smaller memory for inference. The token distribution of inference is not the token distribution of training. The order decides which distribution these cards will feed.

The shape of available cards decides the shape a model can grow into. Whoever gets the order, the shape grows toward them.

China Mobile's two earlier supernode batches totaled 72,640 cards. All seven shortlisted suppliers in batch two were Huawei Ascend system partners. Shares ran from 21.05% down to 8.77%. A share table is a quota table. Procurement issued the Ascend ecosystem its passport first.

This tender opens a separate channel for T-Head alone. A second passport. 11,000 cards is not a large scale. The passport's value is not in the count. It is in the external scale test. It is in real workload flowing back.

Workload on the cards flows back. Driver bugs, missing operators, communication bottlenecks. All surface in the real distribution. A card with no workload does not evolve. A card with workload grows every generation.

The control case is ready. Moore Threads launched the S6000 on December 29. The company claims three times the AI compute of the prior generation. The same-day filing says the new products have produced no sales revenue. The 100,000-card cluster plan still awaits commercial validation.

Enflame is the other side. In the first eleven months of 2026, Tencent entities bought 2.165 billion yuan from Enflame. That was 86.17% of the comparable business. A proposed supplement guarantees delivery of orders through the end of 2028. Shareholder approval is still pending.

A domestic card with an anchor customer gets revenue and iteration. A card with no anchor order has only specifications. Specifications do not train models. Orders train ecosystems.

## Culture in four layers

Mechanism done. Culture next. Culture decides what the rules look like.

Company culture first. Anthropic writes security into its identity. The November essay reports, in the company's own words, that next-generation pretraining slipped at least six weeks. Top capability researchers moved to security. December brought a promise to go further in January. Even at the cost of slower development.

This rule is proposed by the already compliant. Compliance costs the proposer least. The milestones others must chase, he has half-walked. That is security culture. It is also first-mover advantage. Hold both views. No need to pick a side.

China Mobile's company culture is a different set. A carrier's discipline is shares, qualifications, commitment letters, evaluations. Who may enter gets reviewed first. How much each entrant receives gets fixed first. The rules sit in procurement documents. Not in declarations.

Civilization culture next. America allocates by threshold. 10^25 and 10^26 are numbers inside statutes. Licenses, certifications, congressional notice. All procedure. The S.6088 text is explicit. Covered chip exports require a license. Congress gets notice at least 15 days before approval. Shipments to China and Macau stay at or below 50% of US end-use shipments of the same chip. Fifty percent is a quota. A quota written into law.

China allocates by framework plus buyer. The draft Artificial Intelligence Law had its first reading on December 28. Six chapters, 81 articles. Public comment opened December 31. The effective date is still blank. The framework sets direction. Orders decide survival. Carrier procurement is the execution layer.

Both sides issue licenses. The bite point differs. America bites the R&D input end. Who may train, and how much. China bites the supply and demand end. Who may sell, and how much. The bite point decides which tasks each culture is good at.

Region third. East Asia makes the physical layer. Taiwan is strong in logic chips. Korea is strong in memory chips. China is strong in systems and carrier networks. My previous piece found the book-buying map and the chip map were the same map. This time the license map and the chip map are the same map.

Samsung's Xi'an fab and SK hynix's Wuxi and Dalian fabs saw their annual US equipment permits expire on December 31. Renewal for 2027 was unconfirmed in December 31 reporting. Not denied. No news. Both firms were removed from the Validated End-User list at the end of 2025. Since then they declare equipment types and quantities a year ahead. The 2026 permits arrived on December 30, 2025. One day before expiry.

The fabs are in hand. The process technology is in hand. The permit is not. If renewal slips into the new year, every controlled tool and part needs its own approval. Installed tools keep running. Near-term production impact looks limited. The rhythm of maintenance and upgrades sits in someone else's hand.

Korea is strong at mass production. The permit for mass production sits in Washington. That is the boundary of regional culture. Manufacturing capability does not automatically convert into rule-making power.

Tasks last. America is good at defining thresholds and audit standards. China is good at organizing scattered demand into ten-thousand-card orders. Korea is good at taking a process to volume. Three capabilities, three tasks.

The next round is not a single-item contest. It is whose rules cover the others' tasks. America's permits cover Korea's fabs. China's orders cover domestic cards' survival. Anthropic's milestones, if legislated, cover the whole industry's R&D compute.

## Where the capability gap sits

Set the numbers straight. 11,000 cards do not change the scale of frontier training.

CTS estimated in December 2026 that Anthropic and OpenAI each held about 1.8 million B300-equivalents. ByteDance Seed about 350,000. Qwen about 110,000. Estimates carry ranges. Methods differ. The scale gap is real.

So I am not claiming procurement closes the gap. I am not.

The variables of the gap are changing. The old contest compared peak compute. More cards won. Two variables now join. Permit certainty. Feedback loops.

The American end holds the scale advantage. It also adds a security gate of its own design. Gate design sits with the first mover. Speed through the gate becomes a competitive variable. Security spending turns from cost into an exchange rate for compute.

The Chinese end trails in scale. Demand certainty is underwritten by procurement. Cards have somewhere to run. The software stack has a real distribution to learn from. An ecosystem's long tail is fed by workload. Not by launch events.

The Korean end holds memory's physical layer. Permits renew year by year. Renewal rhythm is capacity rhythm. Behind the HBM supply table sits a permit table.

Connect the three ends and the picture clears. Pretraining FLOPs budgets are allocated by rules. Inference token distributions are allocated by orders. Memory capacity is allocated by permits. What a model finally looks like is the intersection of three allocation tables.

## Counter-evidence and limits

The counter-evidence in one breath. Amodei's statement carries no bill text, no standard, no certifier. The tender still sits at prequalification. The Korean permits may renew in January. Algorithmic efficiency keeps improving, so the same FLOPs buy more capability, and licensing by FLOPs misses the efficiency dimension. S.6088's official enactment date and public law number were still unconfirmed on the morning of January 2. The market has not vanished either. Alibaba and Volcengine hold over half of China's AI cloud market, and demand-side revenue still goes to internet cloud firms.

Limits sit here. My claim is that allocation mechanisms are rising into the governing layer. Not that the market is dead. Not that scale has equalized. Not that any end has already won.

## Falsification conditions

- No award after the January 11 prequalification deadline, or a sharply reduced scale. The procurement passport claim fails.
- No legislative vehicle tying compute to security around the February 9 House hearing. The American end downgrades to a statement.
- BIS approves the Korean annual permits in January at a comparable scope. The Korean end downgrades to a short gap.
- T-Head shows no delivery or revenue disclosure in the first half of 2027. The anchor-order claim needs revision.
- Anthropic resumes pretraining in January with no security gate disclosed. The self-discipline premise fails.

If three of the five land, I withdraw this piece's conclusion.

## Sources

- Amodei's December 30 post as reported, CNBC TV18, 2026-12-31: https://www.cnbctv18.com/technology/anthropics-dario-amodei-wants-stronger-ai-security-before-faster-model-development-20063194.htm
- China Mobile tender, Caixin, 2026-12-31: https://companies.caixin.com/2026-12-31/102521143.html
- Korean fab permits, Yonhap, 2026-12-31: https://www.yna.co.kr/view/AKR20261231123500003
- S.6088 text: https://legislate.dev/bills/119/s-6088
- Compute threshold guide: https://superintelligencelicensing.com/guides/compute-thresholds
- China Mobile Ascend procurement analysis, 2026-12: https://aiinfraview.com/en/insights/analysis/article-e459a6b6-bfc1-4213-8e3e-d3dae431702b/
- Enflame filing as reported, 36kr, 2026-12-26: https://eu.36kr.com/en/p/4131512433238784
- Moore Threads filing as reported, 2026-12-29: https://www.vlsi.kr/en/moore-threads-s6000-lushan-en/
- China draft AI law summary, 2026-12-31: https://www.modulos.ai/blog/china-ai-law-draft-2027/
- CTS compute estimates, 2026-12-03: https://techstatecraft.org/wp-content/uploads/2026/12/A-US-China-Net-Assessment-in-AI-Compute_Pilz-and-Khan_December-2026_2026-12-04_1348-ET.pdf
- Epoch AI efficiency paper, 2026-12-17: https://epoch.ai/files/Scaling_for_Performance.pdf
- IDC China AI cloud market, 2026-12-24: https://www.163.com/dy/article/LF1148A205198NMR.html
