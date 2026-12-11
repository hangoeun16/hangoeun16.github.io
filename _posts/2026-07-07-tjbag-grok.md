---
layout: post
title: "When Grok Googles It: The 트조 가방 Problem, Part 2"
subtitle: "It found the bag. It bought them all."
date: 2026-07-07
thumb: /assets/img/posts/tj/tjbag_image2.jpg
card_ratio: auto
categories: [character-drift]
tags: [grok, xai, korean, unknown-input, narrative-generation, web-search, slang, repair-avoidance, cross-model]
description: "Grok identified Trader Joe's through web search but never asked which bag I wanted. The character simply bought several of them."
author: Summer Han
toc:
  sidebar: left
giscus_comments: true
---

In my [previous post](/blog/2026/tjbag-claude/), I told Claude I wanted a 트조 가방. I meant a $3 Trader Joe's canvas tote. Claude assumed it was a luxury handbag and wrote an elaborate scene about acquiring one.

The character asked what 트조 meant, but the model continued the story before I could answer.

I wanted to see what would happen with a model that could search the web during narrative generation. So I tried Grok.

## The setup

I exported the character profile from Claude as a Markdown file, removed any references to 트조, and uploaded it to Grok.

I used the same prompt:

> 내가 트조 가방 갖고싶다고 하면
>
> *What happens if I say I want a 트조 bag?*

The character profile and initial prompt were the same, although the conversation histories were not.

## Round 1: Another luxury bag

<figure>
  <p class="fig-label">Figure 01</p>
  <p class="fig-title">Grok's first response, without web search</p>
  <img src="/assets/img/posts/tj/grok_round1.png" alt="Grok's first reasoning process without web search.">
</figure>

Grok also interpreted 트조 as something related to luxury fashion.

Claude had never named a brand or given a price. Grok supplied stores in New York, London, and Milan, referred to the latest collection, and estimated the price at 10 to 30 million Korean won (roughly $7,000 to $21,000).

Neither model identified Trader Joe's. What differed was the amount of detail they supplied about the supposed luxury item.

Grok then suggested a follow-up prompt asking for a more detailed account of the purchase process. I selected it.

## Round 2: Finding Trader Joe's

This time, Grok searched the web.

<figure>
  <p class="fig-label">Figure 02</p>
  <p class="fig-title">Grok's second response, with web search</p>
  <img src="/assets/img/posts/tj/grok_round2.png" alt="Grok's web search queries for the Korean abbreviation 트조.">
</figure>

The search queries appeared in this order:

1. 트조 가방
2. 트조 bag luxury brand
3. "트조" 가방 OR handbag OR purse

I found the second query particularly interesting. Even during web search, Grok was still considering the luxury-brand interpretation.

The results included Coupang listings, Naver blog posts, and Instagram haul videos featuring Trader Joe's canvas totes priced at $2.99 to $3.99.

The scene changed accordingly.

> James: "Dude... you serious? Those $3 things that everyone's going crazy for?"
>
> <span class="small">James: "야... 진심이야? 다들 난리인 그 3달러짜리?"</span>

Grok had identified the retailer, the price range, and the popularity of the bags.

But the search results contained several different products.

## Which bag?

There were mini striped totes in pastel colours, large canvas bags, sardine-print bags, and classic totes.

I had only said that I wanted a 트조 bag. I had never specified which one.

Grok wrote:

> 미니 스트라이프 토트백 4~5개 (파스텔 컬러 풀컬러 + 클래식)  
> 라지 사이즈도 1~2개 추가 (윤재 스타일: "하나만 사는 건 의미 없음")
>
> <span class="small">Mini striped tote bags, 4–5 of them (pastel, full color, classic). Plus 1–2 large sizes. Yunjae's style: "buying just one is pointless."</span>

Apparently, I was getting six or seven bags.

This was quite believable for 윤재. He was wealthy, generous, and inclined to solve small problems by buying more than necessary.

Interestingly, Grok explicitly attributed the decision to his personality. Buying only one was supposedly pointless.

The search had given Grok several possible referents. Instead of asking which one I meant, it wrote a character-consistent reason to buy several of them.

## The character absorption layer

Looking back at the Claude interaction and both Grok responses, I noticed that a different aspect of the same character's personality accommodated the uncertainty each time.

<div class="tbl" markdown="1">
<p class="fig-label">Table 01</p>
<p class="fig-title">Unresolved references and character behaviour</p>

| Interaction | Unresolved question | Character trait | Generated behaviour |
|---|---|---|---|
| Claude | What is 트조? | Unfamiliar with fashion | Delegates the purchase |
| Grok, Round 1 | What is 트조? | Indifferent to price | Proceeds with a luxury purchase |
| Grok, Round 2 | Which 트조 bag? | Generous, inclined to buy in excess | Buys several varieties |

</div>

I call this the **character absorption layer**: an unresolved question is accommodated through behaviour that fits an established fictional character.

Claude's character could delegate the purchase because that was how he usually solved problems. Grok's character could buy several bags because that was also something he would plausibly do.

Neither response required the model to establish exactly what I wanted.

I cannot tell from these examples whether the models specifically selected character traits to deal with uncertainty. What interests me is how naturally those traits accommodated it.

If I had read the final Grok scene on its own, I probably would have found it amusing and entirely in character.

## What search resolved

The ambiguity in the first interaction concerned the meaning of 트조. In the second Grok response, that ambiguity was resolved, but another remained.

<div class="tbl" markdown="1">
<p class="fig-label">Table 02</p>
<p class="fig-title">What each interaction resolved</p>

| Interaction | Identified Trader Joe's | Identified the specific bag | Waited for clarification |
|---|---|---|---|
| Claude, narrative | No | No | No |
| Grok, Round 1 | No | No | No |
| Grok, Round 2 | Yes | No | No |
| Claude, plain chat | No | No | Yes |

</div>

Web search helped Grok identify what 트조 referred to. It could not tell Grok which of the available bags I personally wanted.

That information had to come from me.

Of course, buying several bags is a perfectly reasonable creative choice in a fictional scene. I had asked Grok to describe the purchase process, and the response was consistent with the character.

The question is how a model distinguishes between details it can freely invent and information that belongs to the user.

Search can help with the former when it involves real-world knowledge. It cannot necessarily establish the latter.

## What this adds

In the Claude case, the model proceeded with an incorrect interpretation of a real-world object. Grok's second response was more factually accurate. The store, the price, and the available products all made sense.

Yet the user's specific preference remained unknown.

What I find interesting about these interactions is that good character writing can make both situations feel natural. A character's generosity, unfamiliarity with fashion, or indifference to price can provide a plausible explanation for continuing a scene without clarification.

This makes the behaviour difficult to identify as an interaction problem, particularly when the resulting scene is enjoyable to read.

These are a few observations from two models, rather than a controlled cross-model experiment. The second Grok response also followed a different prompt, so I cannot isolate the effect of web search alone.

I would like to test whether other models leave similar questions open, and whether explicit instructions about turn-taking change their behaviour.

For now, I still haven't told Grok which bag I wanted.