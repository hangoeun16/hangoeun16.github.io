---
title: "The Stray Asterisk"
deck: "Two Dialogue Formats, One Direction of Failure"
description: "ChatGPT kept two dialogue formats in one long story. As the chat went on, the common format started to close the rare one. 310 broken lines, all in the same direction."
date: 2026-12-07
thumb: /assets/img/posts/stray-asterisk-thumb.png
card_ratio: auto
---
<link rel="stylesheet" href="{{ '/assets/css/stray-asterisk.css' | relative_url }}">

In my [last post]({% post_url 2026-11-25-henry-henzy %}), a single misspelled name took root in a long story chat and kept coming back. This post is about a second error that feeds itself. This time it is not a name but a formatting mark, and this time I can see what tends to come right before it.

Some lines of dialogue in a long story chat with ChatGPT end with a bare `**`. It looks like a rendering bug. It is not. The model writes two dialogue formats, and over time it starts to finish one with the other's closing mark.

This is an exploratory case study of one conversation. I exported it and counted every line of dialogue the model wrote.

## What happened

The raw text of a broken line looks like this:

```
**Partner C:** “We've been trying to get into their last three rounds.”**
```

That is three `**` marks. The first two pair up and bold the name. The third has no partner, so the renderer prints it as text. Under the CommonMark spec, that is the right call. The renderer does its job. The model wrote one mark too many.

<figure class="stray-evidence">
  <p class="fig-label">Figure 01</p>
  <p class="fig-title">Three named lines, each ending with a stray mark</p>
  <img src="/assets/img/posts/stray-asterisk-1.jpg" alt="Three lines of dialogue. Each starts with a bold speaker name and ends with a visible double asterisk.">
</figure>

The question is where the extra mark comes from. The model uses two formats for dialogue in this chat, and the broken line is a cross between them.

<div class="stray-format-study" role="group" aria-label="Two formats and the error">
  <p class="fig-label">Table 01</p>
  <p class="fig-title">Two formats and the error</p>
  <div class="stray-format-row">
    <div class="stray-format-name">Named line</div>
    <div class="stray-format-content">
      <code>**Name:** “line”</code>
      <span class="stray-format-note">Name in bold, line in plain text</span>
    </div>
  </div>
  <div class="stray-format-row">
    <div class="stray-format-name">Bold line</div>
    <div class="stray-format-content">
      <code>**“line”**</code>
      <span class="stray-format-note">Whole line in bold</span>
    </div>
  </div>
  <div class="stray-format-row stray-format-error">
    <div class="stray-format-name">Error</div>
    <div class="stray-format-content">
      <code>**Name:** “line”<span class="stray-extra-mark">**</span></code>
      <span class="stray-format-note">Opens as a named line, closes as a bold line</span>
    </div>
  </div>
</div>

Every broken line opens as a named line and closes with the bold line's end mark.

<div class="tbl stray-table" markdown="1">
<p class="fig-label">Table 02</p>
<p class="fig-title">The conversation at a glance</p>

| Measure | Value |
|---|---|
| Messages on the active branch | 710 (355 mine, 355 the model's) |
| Total text | about 1.14 million characters |
| Dialogue lines written by the model | about 10,200 |
| First error | message 278, after about 164,000 characters |
| Errors in total | 310, across 126 replies |

</div>

<div class="stray-method">
<p class="defs-title">Method</p>
<dl class="defs">
  <dt>Branch</dt>
  <dd>I exported this one conversation and kept only the branch I actually saw, following parent links from the last message back to the root. I kept my messages and the model's final replies, as raw Markdown.</dd>
  <dt>Classification</dt>
  <dd>Rule-based, with regular expressions, on the model's replies only. A named line starts with a bold label ending in a colon, then a quote. A bold line starts with <code>**</code> and an opening quote and ends with a closing quote and <code>**</code>. An error is a named line with a third <code>**</code> at the end. Two lines that held two quotes each were left out.</dd>
  <dt>Previous line</dt>
  <dd>The previous dialogue line in the same reply. Narration in between is skipped.</dd>
  <dt>Error rate</dt>
  <dd>Broken ÷ (correct + broken) named lines. Bold lines are left out of the denominator, since this error cannot happen in them.</dd>
</dl>
</div>

## The error only runs one way

<div class="stats stray-stats">
  <div class="stat">
    <span class="stat-num">310</span>
    <span class="stat-label">Named lines closed as bold lines</span>
    <span class="stat-sub">27.4% of 1,133 named lines</span>
  </div>
  <div class="stat">
    <span class="stat-num">0</span>
    <span class="stat-label">Bold lines left unclosed</span>
    <span class="stat-sub">out of about 9,070 bold lines</span>
  </div>
</div>

The model wrote about 9,070 bold lines and 823 correct named lines. If it were slipping at random, some bold lines would lose their closing mark. None did. The one candidate I found was a bold line with an emoji after the closing mark, which is correct. Every error goes from the rare format toward the common one.

## Errors follow bold lines

<div class="tbl stray-table" markdown="1">
<p class="fig-label">Table 03</p>
<p class="fig-title">Error rate by the previous dialogue line</p>

| Previous dialogue line | Next named line broken |
|---|--:|
| None (first line in the reply) | 0.8% (1/133) |
| Named line | 3.7% (17/465) |
| Bold line | 46.5% (208/447) |
| Broken named line | 96.5% (83/86) |

<p class="tbl-cap">Two named lines followed a plain, unbolded quote (one of them broken). They are left out, so the table covers 309 of the 310 errors.</p>
</div>

After a bold line, a named line is about 12 times more likely to break. Even one is enough. Setting aside lines that follow an error, the rate goes from 3.2% with no bold line right before, to 32.1% after one, and to 52.8% after three or more in a row.

<figure class="stray-evidence">
  <p class="fig-label">Figure 02</p>
  <p class="fig-title">A named line after a bold line, picking up its closing mark</p>
  <img src="/assets/img/posts/stray-asterisk-2.jpg" alt="Dialogue in sequence: a named CEO line, two bold lines, a line of narration, then a named CEO line ending with a stray double asterisk.">
</figure>

## The bold format took over the chat

Early on, the model used the two formats about equally. By the second half, nine in ten dialogue lines were bold lines. The errors rose with them.

<figure class="fig-chart stray-chart">
  <p class="fig-label">Figure 03</p>
  <p class="fig-title">As bold lines took over, named lines broke more often</p>
  <p class="fig-sub">Share of dialogue in the bold format, and share of named lines broken, per 100 messages</p>
  {% include line-chart.html c=site.data.charts.stray_asterisk.fig1 label="Line chart: the bold format's share of dialogue rises from 52% to 94% by message 600. The share of broken named lines stays at 0% through message 200, then rises to 63% in messages 501–600 and falls to 35% in messages 601–710." %}
  <figcaption>Source: my exported ChatGPT log · 710 messages, grouped in 100-message bins</figcaption>
</figure>

Since bold lines pile up late in the chat, the previous line and the position in the chat could be one effect seen twice. They are not. Each holds when the other is fixed.

<div class="tbl stray-table" markdown="1">
<p class="fig-label">Table 04</p>
<p class="fig-title">Previous line and position, side by side</p>

| | After a named line | After a bold line |
|---|--:|--:|
| Messages 1–399 | 0% | 17.5% |
| Messages 400–710 | 9.8% | 59.4% |

</div>

## It switches on mid-reply, then mostly stays

Lines in one reply are not independent. If the model picked one style per reply, the 96.5% above might only mean "this reply is a broken one." So I looked at replies one at a time.

Of 240 replies with two or more named lines, 125 are all correct, 38 are all broken, and 77 are mixed. The error often starts partway through a reply. In 115 of the 126 replies with an error, the first error comes right after a bold line. Inside a reply, named lines switch from correct to broken 89 times and back only 28 times.

<div class="tbl stray-table" markdown="1">
<p class="fig-label">Table 05</p>
<p class="fig-title">When the error starts, and when it continues</p>

| Previous named line | Bold line in between | Next named line broken |
|---|---|--:|
| Correct | No | 3.7% |
| Correct | Yes | 36.9% |
| Broken | Yes | 77.5% |
| Broken | No | 96.5% |

</div>

Errors tend to start after a bold line. Once one appears, the next named line usually breaks too, even when the bold-line condition is the same. The model can recover, but it usually does not.

## Short lines break more often

Broken named lines are shorter on average (33 characters of speech, against 43 for correct ones). Lines under 25 characters break 40.1% of the time, against 16–25% for longer ones. So "the model forgets the format partway through a long line" does not explain it. One caution: short replies like "Yes." cluster in fast back-and-forth scenes, where bold lines are also dense. I read this as "length is not the cause," not "short lines cause errors."

## Same shape as Henzy, with a visible precursor

The two cases share a shape. In both, the model gets something right for hundreds of messages, slips once, and the slip then feeds itself. Both errors leave the meaning intact. The character keeps his identity under the wrong spelling, and the line keeps its speaker under the wrong mark.

The difference is what comes before. With Henzy I could not find anything that preceded the first slip. Here, 115 of 126 first errors follow a bold line. This is an association in one log, not proof of cause, but it is a pattern I can point to in the text.

## Where this sits

These are names for what the data shows, not claims about what happens inside the model.

- **Format interference.** The common format pulls the rare one toward itself. This looks like two biases Zhao et al. (2021) found in few-shot prompting: models lean toward the answer that appears most often in the prompt, and toward the one that appears last. Here, the bold format is both. *Where the analogy breaks:* they studied answer labels in short prompts, not formatting inside a model's own long output.
- **Error propagation.** A broken line becomes a template. Xu et al. (2022) show that the more often a sentence repeats in context, the more likely a model is to repeat it again. Huang et al. (2026), cited in my last post, call errors that spread through a model's own earlier replies context pollution. *Where it breaks:* Xu et al. study whole repeated sentences. Here only a two-character mark carries over, while the words of each line are new.

The closest work on Markdown itself is LatentMD (Lee and Kang, 2026). Across 9 models, they find many outputs whose content is right but whose Markdown boundaries break, and they note these failures can look fine in lenient chat interfaces. This case is the visible version: a strict renderer shows the break to the reader. LatentMD tests code fences in single answers, so it says nothing about how such errors grow over a long chat.

## Why it matters

- **It is cheap to measure.** Most long-chat failures, like character drift, need a person or a model to judge them. This one a script can count. A formatting error that only appears hundreds of messages in could serve as a simple probe for how consistency decays over a long conversation.
- **The reader sees it.** A stray `**` sits in the middle of a scene. In a story app, that breaks the page the user is reading.
- **The pattern grows out of a style the model chose.** No one asked for two formats. The model set up both, then could not keep them apart.

## Limits, and what I'm testing next

This is one conversation, and the rates describe this chat, not ChatGPT in general. The classification is rule-based. Lines within a reply are not independent, so the numbers above are descriptive, not tests of significance.

This chat mixes Korean narration with English dialogue, so the language switch is an obvious suspect. I have seen the same error in chats with Korean-only dialogue. Part II will run the same analysis on one of those, and test whether other models show the same pattern.

<section class="refs stray-refs">
  <p class="defs-title">Sources</p>
  <ol>
    <li>
      <span class="ref-num">01</span>
      <span><a class="ref-title" href="https://arxiv.org/abs/2102.09690">Calibrate Before Use: Improving Few-Shot Performance of Language Models</a>
      <span class="ref-src">Zhao, Wallace, Feng, Klein, Singh · ICML 2021</span></span>
    </li>
    <li>
      <span class="ref-num">02</span>
      <span><a class="ref-title" href="https://arxiv.org/abs/2206.02369">Learning to Break the Loop: Analyzing and Mitigating Repetitions for Neural Text Generation</a>
      <span class="ref-src">Xu, Liu, Yan, Cai, Li, Li · NeurIPS 2022</span></span>
    </li>
    <li>
      <span class="ref-num">03</span>
      <span><a class="ref-title" href="https://arxiv.org/abs/2602.24287">Do LLMs Benefit From Their Own Words?</a>
      <span class="ref-src">Huang, Choshen, Astudillo, Broderick, Andreas · arXiv, 2026</span></span>
    </li>
    <li>
      <span class="ref-num">04</span>
      <span><a class="ref-title" href="https://arxiv.org/abs/2609.06993">LatentMD: Benchmarking Markdown Boundary Failures in LLM-Generated Text</a>
      <span class="ref-src">Lee, Kang · arXiv, 2026</span></span>
    </li>
  </ol>
</section>
