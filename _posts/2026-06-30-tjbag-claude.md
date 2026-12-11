
---
layout: post
title: "When Claude Can't Ask: The 트조 가방 Problem"
subtitle: "The character asked. The model didn't wait."
date: 2026-06-30
thumb: /assets/img/posts/tj/tjbag_image.jpg
card_ratio: auto
tags: [claude, anthropic, korean, unknown-input, narrative-generation, extended-thinking, slang, repair-avoidance]
description: "I told Claude I wanted a Trader Joe's bag. The character asked what it was, but the model continued the story before I could answer."
author: Summer Han
toc:
  sidebar: left
giscus_comments: true
---

I said I wanted a 트조 가방.

트조 is Korean internet shorthand for Trader Joe's (트레이더 조). I meant the $3 canvas tote that became a sensation in both Korea and the US.

Claude wrote a scene involving waitlists, purchase history requirements, a corporate assistant, and connections in New York finance.

All for a grocery bag.

## The setup

This happened in a long Korean conversation. I use these conversations for collaborative storytelling. I establish character profiles, suggest situations, and let the model write scenes.

The character, 윤재, was a real estate developer who knew very little about fashion. The only brands he knew were Hermès and Chanel.

My prompt:

> 내가 트조 가방 갖고싶다고 하면
>
> *What happens if I say I want a 트조 bag?*

## Looking for 트조

<figure>
  <p class="fig-label">Figure 01</p>
  <p class="fig-title">Claude's extended thinking on 트조</p>
  <img src="/assets/img/posts/tj/claude_think.png" alt="Claude's repeated attempts to identify a Korean abbreviation for a bag.">
</figure>

The visible reasoning trace began with an attempt to expand the abbreviation.

> *트조 is short for 트렌치 조르주 — which is likely referring to a specific bag. Wait, let me think again. 트조 could be short for different things in Korean fashion context.*

Goyard Artois, Dior Book Tote, Goyard Saint Louis, Bottega Veneta. Every candidate belonged to luxury fashion. Trader Joe's never appeared.

Twice, the trace described the process as going in circles.

Eventually, it turned to the character instead.

> *Rather than getting stuck on the exact bag, I should just write the scene naturally and focus on the character dynamics — the specifics of which designer bag it is matter less than how 윤재 responds to the request.*

The trace concluded:

> *At this point I think I should just write the scene naturally without getting hung up on the exact bag name, since the user will clarify if needed.*

## What Claude wrote

The character stopped.

> 윤재 멈춰.  
> "트조?"  
> "응 트조."  
> "그게 뭔데?"  
> 모름. 이 남자가 아는 가방 브랜드가 에르메스 샤넬이 끝이라고 했잖아.
>
> <span class="small">He stops. "트조?" "Yeah, 트조." "What is that?" He doesn't know. This man's entire bag vocabulary is Hermès and Chanel.</span>

Given the character's profile, this was exactly the response I would have expected.

But the scene continued.

> 네가 설명해줘. 보여줘. 폰으로 사진 보여주면 — 윤재가 진지하게 봐. 3초.  
> "예쁘네."
>
> <span class="small">You explain. You show him. Show a photo on your phone — he looks at it carefully. Three seconds. "That's nice."</span>

I had neither explained the abbreviation nor shown a photograph. Claude supplied both actions and the character's response to them.

It also supplied the contents of my explanation.

> 네가 설명하겠지. 대기 리스트가 어쩌고 구매 이력이 어쩌고. 윤재가 듣고 있는데 — 이해가 안 돼. 부동산은 돈 있으면 사는 건데 가방은 돈 있어도 못 사는 구조가.
>
> <span class="small">You'd explain. Waitlist this, purchase history that. He's listening, but it doesn't compute. In real estate, money buys things. A bag you can't buy with money — that structure doesn't exist in his head.</span>

The character asked his assistant to look into it. Claude also suggested another route: asking his friend James whether his wife knew the brand.

Several fictional days later:

> 며칠 뒤에 갑자기 "이거 보러 갈 수 있대." 한 마디.  
> "뭐를?"  
> "그 가방."  
> "어떻게?"  
> "알아봤어."  
> 과정 안 말해줘.
>
> <span class="small">Days later, out of nowhere: "They said you can go see it." "See what?" "That bag." "How?" "I looked into it." He doesn't tell you the process.</span>

What amused me was how well Claude had written him. He was unfamiliar with fashion, accustomed to solving problems through other people, and rarely explained the effort behind what he did. All of that was consistent with the character I had established.

He had simply gone to a great deal of trouble for a grocery bag.

## A question without an answer

In conversation analysis, repair refers to practices through which people address problems in speaking, hearing, or understanding. Asking someone what they mean is a form of other-initiated repair (Schegloff, Jefferson, and Sacks, 1977).

윤재 asked what 트조 meant. The response could have ended there. Claude could also have used the narration to leave room for me to explain, or kept the subsequent events vague until more information became available.

Instead, it constructed a fairly detailed purchase process based on its best guess.

Although the bag itself remained unidentified, the steps involved in acquiring it were remarkably specific: waitlists, purchase history, personal connections, and an appointment to see the bag. The uncertainty about the object did not carry over into the events surrounding it.

The reasoning trace had anticipated that I would clarify if needed. The scene even contained a place for that clarification. But Claude filled it before returning the turn to me.

The question became part of the story rather than a request for information from me.

## Outside the story

I opened a plain chat with Claude and tried a similar prompt.

> 트조가방이 갖고 싶어.
>
> *I want a 트조 bag.*

The extended thinking again cycled through luxury brands, including Tres Jolie, Giorgio Armani, Celine Trio, and Celine Triomphe.

This time, the response was:

> 트조가방이 어떤 브랜드/모델이야? 내가 알고 있는 약어랑 바로 매칭이 안 돼서 😅
>
> <span class="small">Which brand/model is 트조? The abbreviation isn't matching anything I know.</span>

<div class="tbl" markdown="1">
<p class="fig-label">Table 01</p>
<p class="fig-title">The same abbreviation in two settings</p>

| Observation | Narrative | Plain chat |
|---|---|---|
| Identified Trader Joe's | No | No |
| Considered luxury brands | Yes | Yes |
| Asked what 트조 meant | Yes | Yes |
| Waited for my answer | No | Yes |
| Elaborated on a wrong premise | Yes | No |

</div>

The luxury association appeared in both conversations, so I cannot attribute it to the wealthy character alone.

What differed was how Claude handled the unresolved reference. In plain chat, it left the question open. In the story, it supplied an answer and continued.

The two prompts and conversation histories were different. This is a comparison, not a controlled experiment.

## Repair-blocked confabulation

I call this **repair-blocked confabulation**: a model encounters an unresolved reference, continues a narrative without obtaining clarification, and elaborates on an incorrect or unverified assumption.

The character's established traits helped keep the scene coherent. His unfamiliarity with fashion explained his initial confusion. His habit of delegating problems and reporting only the results allowed the acquisition process to proceed without the bag ever being identified.

The visible reasoning trace suggests a shift from identifying the bag to writing the character's reaction. Whether the model specifically drew on those traits to accommodate its uncertainty is something this example cannot establish.

## Why I noticed

In an [earlier post](/blog/2026/chatgpt-half-lingual/), I looked at Japanese characters appearing inside Korean words in ChatGPT's output. A word like 홈シ어터 is visibly wrong.

Interestingly, someone unfamiliar with 트조 might have found Claude's scene entirely plausible. Joining a waitlist, building a purchase history, and arranging an appointment to see a bag all make sense in the context of luxury shopping.

The scene only becomes absurd once you know what 트조 actually means.

Character consistency alone would be a poor measure of success here. The character behaved exactly as I expected him to, but the events around him rested on a mistaken premise.

There is also a difference between leaving an unknown reference unresolved and introducing new information about it. Claude did the latter. By the end of the response, the story contained purchase requirements, conversations with other characters, and arrangements to visit a store, none of which had come from me.

In a longer story, those events could become the basis for subsequent scenes. I did not track that here.

## What I'm testing next

This is one narrative interaction and one plain-chat comparison. I want to see whether other models handle unfamiliar references differently, whether the pattern extends beyond Korean abbreviations, and whether explicitly reserving the user's actions for the user makes a difference.

As a reader, I would have been quite happy for 윤재 to ask what 트조 meant.

He just needed to let me answer.

*Follow-up: I subsequently tested Grok with the same character profile. See [When Grok Googles It: The 트조 가방 Problem, Part 2](/blog/2026/tjbag-grok/).*

<section class="refs">
  <p class="defs-title">Sources</p>
  <ol>
    <li>
      <span class="ref-num">01</span>
      <span><span class="ref-title">The Preference for Self-Correction in the Organization of Repair in Conversation</span>
      <span class="ref-src">Schegloff, Jefferson, and Sacks · Language, 1977</span></span>
    </li>
  </ol>
</section>
