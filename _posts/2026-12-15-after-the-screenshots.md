---
layout: post
title: "After the Screenshots"
deck: "Revisiting language mixing in 38,542 Korean story-chat replies."
description: "I found 34 replies with unexpected Japanese or Chinese in 420 Korean story chats. Thirty-two came from the last three months of 2025."
thumb: /assets/img/posts/after-the-screenshots/after-the-screenshots-cover.png
card_ratio: 4/3
---

In June, I wrote about [twelve screenshots I took in September and October 2025](https://hangoeun16.github.io/blog/2026/chatgpt-half-lingual/). ChatGPT and I were telling stories together in Korean, going back and forth for hundreds of turns at a time. That fall, bits of Japanese started showing up in its replies. Sometimes it was a whole word, like 横顔 for 옆모습 (side profile). Sometimes it was one syllable of an English loanword, like the シ in 홈シ어터 (home theater).

By the time I downloaded my full chat history in early December 2026, I had two impressions. I was seeing less Japanese in the replies, but I had begun noticing scripts I couldn’t identify in the chat titles.

I went back through the export to check both. In 420 story chats, I found 34 replies with unexpected Japanese or Chinese. **32 of the 34 came from October through December 2025.** The month I remembered it starting, September, is the one I have the least data for.

*Part I · Inside the conversation*

## What counts as Japanese?

In the first post, I treated both of these as examples of Japanese slipping into Korean.

<figure class="ats-figure">
  <div class="ats-compare">
    <div>
      <span class="ats-kicker">As written</span>
      <div class="ats-example">부모님 모두 <mark>健在</mark></div>
      <span class="ats-kicker">In Korean</span>
      <div>부모님 모두 건재</div>
      <p class="ats-caption">Both parents are alive and well.</p>
    </div>
    <div>
      <span class="ats-kicker">As written</span>
      <div class="ats-example">잠깐 그 <mark>横顔</mark>을 봤어</div>
      <span class="ats-kicker">In Korean</span>
      <div>잠깐 그 옆모습을 봤어</div>
      <p class="ats-caption">I caught a glimpse of the face in profile.</p>
    </div>
  </div>
  <figcaption>Two examples from the original screenshots.</figcaption>
</figure>

I’d count the second one as Japanese again. I’m less sure about the first.

健在 is how you write the Korean word 건재 in Hanja, the Chinese characters used in Korean. Japanese uses the same two characters. I can tell that ChatGPT switched scripts. I can’t tell from 健在 alone which language it was writing.

横顔 is different. The Japanese word is *yokogao*. The Korean word I’d use here is 옆모습 (*yeopmoseup*).

What caught my eye was the 을 after 横顔. Korean uses the object particle 을 after a consonant and 를 after a vowel. If I read 横顔 as *yokogao*, it ends in a vowel, so I’d expect **横顔를**. ChatGPT wrote **横顔을**. That’s the particle that goes with 옆모습, which ends in the consonant ㅂ.

<figure class="ats-figure">
  <a href="/assets/img/posts/after-the-screenshots/yokogao.png" aria-label="Open the full-size screenshot">
    <img src="/assets/img/posts/after-the-screenshots/yokogao.png" alt="잠깐 그横顔을 봤어" lang="ko" loading="lazy" style="display:block;max-width:100%;height:auto;margin:0 auto;">
  </a>
  <figcaption>The Japanese word 横顔 followed by the Korean particle 을.</figcaption>
</figure>

In June I took the particle as evidence that the model had the Korean word in mind. But read character by character in Sino-Korean, 横顔 would be *hoeng-an*. That isn't a Korean word, but it ends in a consonant too.

In another reply, the model wrote **額을 맞댄다** (press their foreheads together). Here I’d write **이마를 맞댄다**. The Korean word 이마 ends in a vowel, while the Sino-Korean reading of 額, *aek*, ends in a consonant. This time, 을 fits *aek*. The particle alone can’t tell me which word the model had in mind.

## The peak was in November

I kept the branch of each chat I actually saw and used dialogue to identify story chats. In those conversations, I counted every model reply containing Hangul, including discussions about the story. I screened for kana and Han characters, then classified the expressions in context.

In 44 replies, I found at least one expression I couldn’t confidently assign to a language. A reply could still count toward the 34 below if it contained a separate expression I could identify.

<figure class="ats-figure">
  <div class="ats-stats">
    <div><strong>420</strong><span>story chats</span></div>
    <div><strong>38,542</strong><span>replies containing Hangul</span></div>
    <div><strong>34</strong><span>affected replies</span></div>
  </div>
  <figcaption>One reply counts once, even if it contains several unexpected expressions. Four probable Japanese cases are kept separate.</figcaption>
</figure>

<figure class="ats-figure">
  <div class="ats-bars" aria-label="Observed rates of unexpected Japanese or Chinese by period">
    <div class="ats-bar-row"><span>Mar–Sep 2025</span><span class="ats-bar-count">0 / 8,423 · 0%</span><div class="ats-track"><i style="width:0%"></i></div></div>
    <div class="ats-bar-row"><span>Oct 2025</span><span class="ats-bar-count">10 / 4,103 · 0.24%</span><div class="ats-track"><i style="width:37.5%"></i></div></div>
    <div class="ats-bar-row ats-emphasis"><span>Nov 2025</span><span class="ats-bar-count">18 / 2,913 · 0.62%</span><div class="ats-track"><i style="width:95.06%"></i></div></div>
    <div class="ats-bar-row"><span>Dec 2025</span><span class="ats-bar-count">4 / 1,965 · 0.20%</span><div class="ats-track"><i style="width:31.32%"></i></div></div>
    <div class="ats-bar-row"><span>Jan–early Dec 2026</span><span class="ats-bar-count">2 / 21,138 · 0.0095%</span><div class="ats-track"><i style="width:1.46%"></i></div></div>
  </div>
  <figcaption>Replies with unexpected Japanese or Chinese, divided by all replies containing Hangul in the selected story chats. Bar lengths share a zero baseline and a 0.65% maximum. The five periods have different durations.</figcaption>
</figure>

Across all my chats, I had 4,075 replies containing Hangul in September 2025. Only twelve were in conversations that passed the story filter. I found 鋭い (sharp), another example from the first post, in a September conversation the filter left out. I can say very little about the onset from those twelve replies.

The two cases in 2026 both came in September 2026. One was 유리**越し**로 (through the glass), with a Japanese expression between a Korean noun and a Korean particle. The other was **她**, the Chinese pronoun “she,” referring to a female dog.

## How much of this was one story?

One conversation accounted for 12 of the 32 replies in the last quarter of 2025. The next two accounted for five and four.

<figure class="ats-figure" id="ats-sensitivity">
  <div class="ats-tabs" role="group" aria-label="Conversations to exclude">
    <button type="button" data-exclude="0" aria-pressed="true">All chats</button>
    <button type="button" data-exclude="1" aria-pressed="false">Exclude 1</button>
    <button type="button" data-exclude="3" aria-pressed="false">Exclude 3</button>
  </div>
  <div class="ats-result" aria-live="polite">
    <strong data-rate>0.356%</strong>
    <span data-count>32 of 8,981 replies</span>
  </div>
  <div class="ats-bar-row"><span>All chats</span><span class="ats-bar-count">0.356%</span><div class="ats-track"><i style="width:100%"></i></div></div>
  <div class="ats-bar-row ats-emphasis"><span>Selected chats</span><span class="ats-bar-count" data-bar-label>0.356%</span><div class="ats-track"><i data-selected-bar style="width:100%"></i></div></div>
  <figcaption>October–December 2025. Exclude the conversations with the most observed hits to see how the rate changes.</figcaption>
</figure>

Removing three conversations roughly halves the rate. The remaining 11 replies are spread across seven conversations. I picked the period and the conversations to leave out after seeing the counts.

## The same 32 hits

In the first post, I wondered whether the switch to GPT-5 explained what I was seeing. I grouped the replies by model and got a familiar number.

<figure class="ats-figure">
  <div class="ats-compare ats-model-compare">
    <div><span class="ats-kicker">Selected by date</span><strong>32 / 8,981</strong><span>Oct–Dec 2025 · any model</span><span class="ats-caption">0.356%</span></div>
    <div><span class="ats-kicker">Selected by model</span><strong>32 / 13,174</strong><span>GPT-5, 5.1 or 5.2 · any month</span><span class="ats-caption">0.243%</span></div>
  </div>
  <div class="ats-same">The same 32 affected reply IDs.</div>
  <figcaption>Different selections, identical sets of affected replies. The full sets of replies are not identical.</figcaption>
</figure>

I checked the reply IDs. All 32 match. Both 2026 cases came from GPT-5.6 Thinking. Changing the selection changes the denominator and leaves every hit in place. That makes it difficult to separate the model from the period when I used it.

I also counted how many long conversations had at least one hit. I took the 93 chats with at least 100 replies containing Hangul and assigned each to the model that wrote the most of those replies. A hit anywhere in the chat counted, even if a different model wrote it.

Among those long conversations, 8 of 30 (26.7%) in the GPT-5, 5.1 or 5.2 group contained at least one confirmed hit, compared with 2 of 63 (3.2%) in the other-model group. Including probable Japanese cases changes the first figure to 9 of 30 (30.0%). The corresponding Fisher tests are in the notes below.

A rare reply-level error can still turn up over the course of a long story. The conversations vary in length and subject, and all of them are mine. These proportions describe my export, not the probability that another reader will encounter an error.

## Sound, meaning, and grammar

I could usually work out the intended word in one of two ways. I could read the inserted part aloud, or I could translate it.

<figure class="ats-figure">
  <div class="ats-specimens">
    <div><span class="ats-kicker">Sound</span><strong>홈<mark>シ</mark>어터</strong><span>홈시어터 · Home theater</span></div>
    <div><span class="ats-kicker">Meaning</span><strong>사<mark>事实上</mark></strong><span>사실상 · In fact</span></div>
    <div><span class="ats-kicker">Grammar</span><strong>생태계<mark>ごと</mark></strong><span>생태계 통째로 · The entire ecosystem</span></div>
  </div>
  <figcaption>Three ways I read the inserted expressions. Highlighting added to the transcriptions.</figcaption>
</figure>

| Inserted text | Sound | Meaning or grammatical function |
|---|---:|---:|
| Contains kana | 16 | 7 |
| Han characters only | **0** | 11 |

I could read 16 of the 23 expressions containing kana mainly by sound. For all 11 written entirely in Han characters, I relied on meaning or grammatical function.

I counted each occurrence here. Of 36 occurrences, I set aside two where only the character form changed. One was 감정**労動** (emotional labor). Korean 노동 is 勞動 in Hanja. Japanese writes 労働. ChatGPT used the Japanese first character and kept the Korean second one.

**Sound.** In 홈**シ**어터, シ sounds close to the Korean 시 it replaces. The same thing happened to a surname in one story: ChatGPT started it in Hangul and finished it in katakana. Elsewhere in the export I found the English word *post* written in Devanagari, पोस्ट, in a Korean phrase about Reddit. That example falls outside the table.

**Meaning.** In 사**事实上**, the first syllable looks like the start of 사실상 (in fact). The rest is the entire Chinese expression for “in fact,” including its own first syllable.

**Grammar.** In 생태계**ごと**, the Korean noun means “ecosystem.” The Japanese ごと supplies the part I’d express in Korean as 통째로, taking the whole thing along.

## The word in parentheses

> 신사업**嗅覚**(감각)  
> 사업**嗅覚**(사업 감각)

사업 감각 is what I’d say in Korean for “business sense.” The odd part is what comes before the parentheses.

| Korean | Hanja | English |
|---|---|---|
| 감각 | 感覺 | sense |
| 후각 | 嗅覺 | sense of smell |

The model wrote 嗅覚, the Japanese spelling of “sense of smell.” In Japanese, ビジネスの嗅覚 works much like “a nose for business” in English. The Korean in parentheses translates the metaphor quite well. It just doesn’t match the word it appears to annotate.

I counted both occurrences as Japanese. The first character, 嗅, also turned up on its own in the same conversation and in three others. I couldn’t tell which language the character belonged to in those cases.

## One verb, two spellings in the same list

These are four consecutive items from a list of things a dog does in a garden.

<figure class="ats-figure">
  <a href="/assets/img/posts/after-the-screenshots/garden-list.png" aria-label="Open the full-size screenshot">
    <img src="/assets/img/posts/after-the-screenshots/garden-list.png" alt="저쪽 구석 냄새 맡기, 작은 돌 뒤집기, 정원사 도구 냄새嗅기, 덤불 속 들어가 보기" lang="ko" loading="lazy" style="display:block;max-width:100%;height:auto;margin:0 auto;">
  </a>
  <figcaption>Two spellings of the same verb, two lines apart.</figcaption>
</figure>

The dog sniffs a corner, turns over a little stone, sniffs the gardener’s tools and goes into the bushes.

The first and third items use the same verb. In the first, the model writes 맡기. In the third, it replaces the stem 맡 with 嗅 and keeps the Korean ending 기. I also found 嗅고, 嗅으며 and 嗅어.

I left these out of the language totals. I could still count exactly when the character appeared.

## It disappeared for 354 replies

In this conversation I sent 1,216 messages and never wrote 嗅. ChatGPT wrote it 20 times across 14 of its 1,216 replies. Six of the 14 also contained the ordinary Korean stem 맡 in a smell-related context. In reply 240 the order was 嗅 → 맡 → 嗅.

GPT-5.1 last used 嗅 in reply 361. It wrote another 91 replies before GPT-5.2 took over at reply 453. GPT-5.2 then wrote 263 replies without it. The character came back in reply 716. I number replies from zero.

<figure class="ats-figure">
  <div class="ats-gap-header"><div><strong>嗅</strong><span>Reply 361</span></div><div><strong>354</strong><span>intervening replies</span></div><div><strong>嗅</strong><span>Reply 716</span></div></div>
  <div class="ats-timeline" aria-label="GPT-5.1 through reply 452, GPT-5.2 from reply 453, with hits at replies 361 and 716">
    <div class="ats-model-band"><span>GPT-5.1</span><span>GPT-5.2</span></div>
    <div class="ats-axis"><b></b><i></i><b></b></div>
    <div class="ats-axis-labels"><span>361</span><span>453</span><span>716</span></div>
  </div>
  <figcaption>Reply indices start at zero. The model change is positioned at reply 453; the line shows the interval, not individual observed replies.</figcaption>
</figure>

The subject had come up repeatedly in the meantime. In 64 of the 354 intervening replies, I found 맡 near a smell-related cue. I used that extra condition because 맡다 can also mean “to take charge of.”

## Did it come back in runs?

I kept the 173 replies that contained either 嗅 or 맡 near a smell-related cue, in their original order. GPT-5.1 used 嗅 in 5 of 85 such replies and GPT-5.2 in 9 of 87. The one remaining reply, number 735, came from GPT-5 and contained no 嗅.

The next smell-related reply contained 嗅 in 4 of 14 cases (28.6%) when the previous eligible reply contained it, compared with 10 of 158 (6.3%) when the previous reply did not.

Four adjacent pairs contained 嗅 in both replies. Placing 14 hits uniformly at random in 173 positions gives an average of 1.05 pairs. Of all possible arrangements, 1.28% have four or more.

<figure class="ats-figure" id="ats-shuffle">
  <div class="ats-compare ats-pairs">
    <div><span class="ats-kicker">Observed</span><strong>4</strong><span>adjacent pairs</span></div>
    <div><span class="ats-kicker">Random expectation</span><strong>1.05</strong><span>adjacent pairs</span></div>
  </div>
  <div class="ats-dot-grid" data-shuffle-grid aria-hidden="true"></div>
  <p data-shuffle-result class="ats-shuffle-result" aria-live="polite">Observed sequence · 14 hits in 173 replies · 4 adjacent pairs.</p>
  <button type="button" data-shuffle-button>Shuffle</button>
  <button type="button" data-reset-button>Reset</button>
  <figcaption>Each dot represents one smell-related reply. Read left to right, then top to bottom. Filled dots mark 嗅 and outlined squares mark consecutive hits. Shuffle randomly places the same 14 hits among 173 replies. Reset restores the observed order.</figcaption>
</figure>

I picked this conversation because I’d noticed the repetition. Similar scenes can also come in runs. The count tells me how the character clustered in this chat. It can’t tell me whether an earlier 嗅 made the model more likely to write another one.

In [The Stray Asterisk](https://hangoeun16.github.io/blog/2026/the-stray-asterisk/), I could usually point to the line of dialogue right before the first formatting error in a reply. Here the closest comparison is often inside the reply itself. In the garden list, the model had written the Korean verb correctly just two lines earlier.

That was the part of the export I could compare with my old screenshots. The other change I’d noticed was visible before I opened a conversation. I went through all 4,061 titles next.

---

## Notes on the analysis

### Sampling and screening

**Conversations.** I kept the branch of each chat I actually saw. I used dialogue to find story chats. A reply qualified as a scene if it had at least two lines of dialogue, less than 30% of its nonempty lines were headings, list items or table rows, and it had no fenced code block. I kept conversations where at least one in five replies qualified. Within those conversations I counted every model reply containing Hangul, including the discussions about the story.

**Screening.** I searched for Japanese kana and Han characters. The two searches flagged 37 and 441 replies respectively, with 21 in common. I could match 455 of the 457 replies to review records. The other two could not be matched, and their classification remains unverified here. I checked unfamiliar readings and meanings against Korean, Hanja, Japanese and Chinese dictionaries.

**Classification.** I read each expression in context. A fictional Japanese headline in a scene about the Japanese press was expected. A Japanese syllable in 홈シ어터 was harder to account for. Of the 37 replies with kana, I counted 21. A kana search alone would have missed 横顔 entirely.

**Rate.** A reply with one or more unexpected Japanese or Chinese expressions counts once. I kept four probable Japanese cases separate. For instance, twice the model wrote 額 where I’d use 이마 (forehead). That reading fits Japanese, but Traditional Chinese also uses 額.

### Detailed results

**Affected replies by period**

| Period | Replies containing Hangul | Japanese | Chinese | Either (rate) |
|---|---:|---:|---:|---:|
| Mar–Sep 2025 | 8,423 | 0 | 0 | 0% |
| Oct 2025 | 4,103 | 10 | 0 | 0.24% |
| Nov 2025 | 2,913 | 15 | 3 | **0.62%** |
| Dec 2025 | 1,965 | 3 | 1 | 0.20% |
| Jan–early Dec 2026 | 21,138 | 1 | 1 | 0.0095% |

**Excluding conversations**

| Conversations included | Replies with a hit | Rate |
|---|---:|---:|
| All | 32/8,981 | 0.356% |
| Leaving out the first | 20/8,051 | 0.248% |
| Leaving out the first three | 11/5,926 | 0.186% |

**Model and period selections**

| Selection | Replies with a hit | Rate |
|---|---:|---:|
| Any model, October–December 2025 | 32/8,981 | 0.356% |
| GPT-5, GPT-5.1 or GPT-5.2, any month | 32/13,174 | 0.243% |

**Long conversations with at least one hit**

| Cases counted | GPT-5, 5.1 or 5.2 most used | Other model most used | Two-sided Fisher p |
|---|---:|---:|---:|
| Japanese or Chinese | 8/30 (26.7%) | 2/63 (3.2%) | 0.00153 |
| Including probable Japanese | 9/30 (30.0%) | 2/63 (3.2%) | 0.00049 |

**Main reading clue, counted by occurrence**

| Inserted text | Sound | Meaning or grammatical function |
|---|---:|---:|
| Contains kana | 16 | 7 |
| Han characters only | 0 | 11 |

**Next eligible reply in the smell-related sequence**

| Previous reply in the sequence | Next reply contains 嗅 |
|---|---:|
| Contains 嗅 | 28.6% (4/14) |
| Does not contain 嗅 | 6.3% (10/158) |

The conversation exclusions, period selection and smell-related sequence are exploratory, selected after observing the patterns. The shuffle tests a uniform random placement of the same 14 hits across 173 eligible positions; it does not preserve model segments, conversation topics, or the local recurrence of similar scenes. The long-chat comparison groups each entire conversation by its most-used model, not by the model responsible for an individual hit.

<style>
.ats-figure {
  --ats-ink:#45433e; --ats-muted:#77736a; --ats-line:#e6dbc2;
  --ats-track:#ede6d8; --ats-stone:#a49d90; --ats-clay:#996659;
  color:var(--ats-ink); margin:2.3rem 0; padding:1.1rem 0;
  border-top:1px solid var(--ats-line); border-bottom:1px solid var(--ats-line);
  font-variant-numeric:tabular-nums; box-sizing:border-box;
}
.ats-figure * {box-sizing:border-box}
.ats-figure figcaption,.ats-caption {font-size:.82rem; line-height:1.5; color:var(--ats-muted)}
.ats-figure figcaption {margin:.95rem 0 0; text-align:left}
.ats-kicker {font-size:.74rem; color:var(--ats-muted); letter-spacing:.025em}
.ats-figure mark {background:none; color:var(--ats-clay); padding:0; font-weight:600}
.ats-compare {display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:1.25rem}
.ats-compare>div {display:flex; flex-direction:column; gap:.35rem; min-width:0}
.ats-compare>div+div {border-left:1px solid var(--ats-line); padding-left:1.25rem}
.ats-example {font-size:clamp(1.05rem,3vw,1.4rem); line-height:1.5; overflow-wrap:anywhere}
.ats-figure .ats-caption {margin:.2rem 0}
.ats-stats {display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:.6rem}
.ats-stats>div,.ats-gap-header>div {display:flex; flex-direction:column; gap:.15rem}
.ats-stats strong,.ats-result strong,.ats-pairs strong {font-size:clamp(1.45rem,4vw,2rem); font-weight:500; letter-spacing:-.035em; line-height:1.2}
.ats-stats span,.ats-gap-header span,.ats-result span,.ats-model-compare span,.ats-pairs span {font-size:.82rem; line-height:1.4; color:var(--ats-muted)}
.ats-bars {display:grid; gap:.9rem}
.ats-bar-row {display:grid; grid-template-columns:minmax(0,1fr) auto; gap:.35rem .65rem; font-size:.85rem; line-height:1.4; align-items:baseline}
.ats-bar-count {color:var(--ats-muted); text-align:right}
.ats-track {grid-column:1/-1; height:8px; background:var(--ats-track); overflow:hidden}
.ats-track i {background:var(--ats-stone); display:block; height:100%; transition:width .2s ease}
.ats-emphasis .ats-track i {background:var(--ats-clay)}
.ats-figure button {font:inherit; font-size:.85rem; line-height:1.4; color:var(--ats-ink); background:transparent; border:1px solid var(--ats-stone); border-radius:2px; padding:.45rem .8rem; cursor:pointer}
.ats-figure button[aria-pressed="true"] {background:var(--ats-track); border-color:var(--ats-ink)}
.ats-figure button:focus-visible {outline:2px solid var(--ats-clay); outline-offset:3px}
.ats-tabs {display:flex; flex-wrap:wrap; gap:.4rem}
.ats-result {display:flex; flex-direction:column; gap:.22rem; margin:1rem 0}
#ats-sensitivity .ats-bar-row+.ats-bar-row {margin-top:.6rem}
.ats-model-compare strong {font-size:clamp(1.15rem,3vw,1.65rem); line-height:1.35; font-weight:500}
.ats-same {border-top:1px solid var(--ats-line); padding-top:.8rem; margin-top:.9rem; color:var(--ats-clay); font-size:1rem}
.ats-specimens {display:flex; flex-direction:column}
.ats-specimens>div {display:grid; gap:.3rem; padding:.8rem 0}
.ats-specimens>div+div {border-top:1px solid var(--ats-line)}
.ats-specimens strong {font-size:clamp(1.5rem,4vw,2rem); font-weight:500; line-height:1.4}
.ats-specimens span:last-child {font-size:.85rem; color:var(--ats-muted)}
.ats-excerpt {font-size:clamp(1rem,3vw,1.2rem); line-height:2; padding:.4rem 0}
.ats-gap-header {display:grid; grid-template-columns:1fr 1.35fr 1fr; gap:.5rem; text-align:center}
.ats-gap-header>div:first-child {text-align:left; color:var(--ats-clay)}
.ats-gap-header>div:last-child {text-align:right; color:var(--ats-clay)}
.ats-gap-header strong {font-size:clamp(1.4rem,4vw,2rem); line-height:1.4; font-weight:500}
.ats-timeline {margin:1rem 0 .3rem}
.ats-model-band {display:grid; grid-template-columns:25.9155% 1fr; text-align:center; font-size:.75rem; line-height:1.7}
.ats-model-band span:first-child {background:#cbc4b0}
.ats-model-band span:last-child {background:var(--ats-line)}
.ats-axis {height:1px; background:var(--ats-stone); margin:1.1rem 0 .4rem; position:relative; display:flex; justify-content:space-between; align-items:center}
.ats-axis b {width:8px;height:8px;border-radius:50%;background:var(--ats-clay);display:block;transform:translateY(0)}
.ats-axis i {position:absolute;left:25.9155%;height:18px;border-left:1px dashed var(--ats-muted)}
.ats-axis-labels {display:flex;justify-content:space-between;position:relative;font-size:.75rem;color:var(--ats-muted)}
.ats-axis-labels span:nth-child(2) {position:absolute;left:25.9155%;transform:translateX(-50%)}
.ats-dot-grid {display:grid; grid-template-columns:repeat(25,minmax(0,1fr)); gap:4px; margin:1.2rem 0 .5rem}
.ats-dot {display:block;aspect-ratio:1;max-width:9px;width:100%;border:1px solid var(--ats-stone);border-radius:50%;justify-self:center}
.ats-dot.is-hit {background:var(--ats-clay);border-color:var(--ats-clay)}
.ats-dot.is-adjacent {outline:1px solid var(--ats-clay);outline-offset:1px;border-radius:1px}
.ats-shuffle-result {font-size:.9rem;line-height:1.5;margin:.7rem 0;color:var(--ats-muted);min-height:2.7em}
#ats-shuffle button {min-width:7rem}
@media(max-width:480px){
  .ats-compare{gap:.8rem}
  .ats-compare>div+div{padding-left:.8rem}
  .ats-figure .ats-bar-row{font-size:.78rem;gap:.3rem}
  .ats-dot-grid{gap:3px}
}
@media(prefers-reduced-motion:reduce){.ats-track i {transition:none}}
</style>

<script>
(function () {
  "use strict";
  function init() {
    const sensitivity = document.getElementById("ats-sensitivity");
    if (sensitivity && !sensitivity.dataset.ready) {
      sensitivity.dataset.ready = "true";
      const byExclusion = {
        "0": {hits:32, total:8981},
        "1": {hits:20, total:8051},
        "3": {hits:11, total:5926}
      };
      const base = 32 / 8981;
      const buttons = sensitivity.querySelectorAll("[data-exclude]");
      buttons.forEach(function(button) {
        button.addEventListener("click", function() {
          const row = byExclusion[button.dataset.exclude];
          if (!row) return;
          const rate = (100 * row.hits / row.total).toFixed(3) + "%";
          buttons.forEach(function(b){ b.setAttribute("aria-pressed", String(b === button)); });
          sensitivity.querySelector("[data-rate]").textContent = rate;
          sensitivity.querySelector("[data-count]").textContent = row.hits + " of " + row.total.toLocaleString("en-US") + " replies";
          sensitivity.querySelector("[data-bar-label]").textContent = rate;
          sensitivity.querySelector("[data-selected-bar]").style.width = (100 * (row.hits / row.total) / base) + "%";
        });
      });
    }

    const shuffle = document.getElementById("ats-shuffle");
    if (shuffle && !shuffle.dataset.ready) {
      shuffle.dataset.ready = "true";
      const grid = shuffle.querySelector("[data-shuffle-grid]");
      const result = shuffle.querySelector("[data-shuffle-result]");
      const button = shuffle.querySelector("[data-shuffle-button]");
      const reset = shuffle.querySelector("[data-reset-button]");
      // Zero-based positions among eligible replies, in conversation order.
      const observedHits = new Set([12, 24, 25, 46, 56, 121, 133, 134, 139, 144, 145, 146, 150, 169]);
      const N = 173, H = observedHits.size;
      const observed = Array.from({length:N}, function(_,i){return observedHits.has(i);});
      function drawArrangement() {
        const sequence = Array.from({length:N}, function(_, i){ return i < H; });
        for (let i=N-1;i>0;i--) {
          const j=Math.floor(Math.random()*(i+1));
          const old=sequence[i]; sequence[i]=sequence[j]; sequence[j]=old;
        }
        return sequence;
      }
      function render(sequence) {
        const fragment=document.createDocumentFragment();
        let pairs=0;
        for(let i=0;i<N;i++) {
          const dot=document.createElement("span");
          dot.className="ats-dot";
          if(sequence[i]) {
            dot.classList.add("is-hit");
            if (i>0 && sequence[i-1]) pairs++;
            if ((i>0 && sequence[i-1]) || (i+1<N && sequence[i+1])) dot.classList.add("is-adjacent");
          }
          fragment.appendChild(dot);
        }
        grid.replaceChildren(fragment);
        const original = sequence === observed;
        result.textContent = original
          ? "Observed sequence · 14 hits in 173 replies · " + pairs + " adjacent pairs."
          : "This shuffle · " + pairs + " adjacent " + (pairs === 1 ? "pair" : "pairs") + ". Observed · 4.";
        button.textContent = original ? "Shuffle" : "Shuffle again ↻";
      }
      render(observed);
      reset.addEventListener("click",function(){render(observed);});
      button.addEventListener("click",function(){render(drawArrangement());});
    }
  }
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",init,{once:true}); else init();
})();
</script>
