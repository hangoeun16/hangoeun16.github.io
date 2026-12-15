---
title: "Numbers Have Neighbours"
deck: "The temporal structure of numerical repetition"
description: "In two long ChatGPT conversations, engagement counts of comparable magnitude matched more than twice as often at short distances as at long ones. Even removing every count ending in 827 did not eliminate the near–far gap."
date: 2026-12-12
thumb: /assets/img/posts/engagement/numbers-have-neighbours.webp
---

<link rel="stylesheet" href="{{ '/assets/css/engagement.css' | relative_url }}">
<link rel="stylesheet" href="{{ '/assets/css/engagement-part2.css' | relative_url }}">
<script defer src="{{ '/assets/js/engagement-part2.js' | relative_url }}"></script>

In [The Curious Case of 827]({% post_url 2026-12-11-the-curious-case-of-827 %}), I looked at the numbers ChatGPT generates when I ask for social media reactions within my stories. Nearly half of the eligible integer engagement counts in one conversation ended in 827. Another conversation had its own repertoire of abbreviated upvotes.

One thing I had not looked at was where those numbers appeared. A frequency table would look exactly the same if I rearranged every count in the conversation. If ChatGPT wrote 4,827 in one reply, was I more likely to see another 4,827 soon afterwards than much later?

## How close is close?

I returned to two of the conversations from the previous post: New York, with 1,506 integer heart counts from fictional Blind discussions, and Oxford, with 1,337 abbreviated upvotes from fictional university Reddit discussions. I kept the counts in their original order.

A match, or *collision*, means two observations have the same displayed value. Two occurrences of 24.8k match; 24.8k and 28.8k do not. Likewise, 3,827 and 4,827 share a suffix but are not a match for this analysis. I wanted to measure reuse of exact values before returning to digit patterns.

I measured distance by the number of counter positions separating two observations, not by the number of replies or the time between them. Two consecutive heart counts have distance 1 even if they were written in different replies. For the first comparison, I called pairs with a distance of 1–20 *near* and those at a distance of at least 300 *far*.

## Comparing like with like

Before comparing the two groups, I went back to something I had noticed in Oxford. Its earlier upvotes were often in the thousands, while later ones were in the tens of thousands. If I compared a count from an earlier part of the conversation with one from much later, they might have little chance of matching simply because of their size. I needed to account for that first.

<figure>
  <p class="fig-label">Figure 01</p>
  <p class="fig-title">Upvotes grew over the Oxford conversation</p>
  <img src="{{ '/assets/img/posts/engagement/oxford-magnitude.svg' | relative_url }}" alt="Oxford upvotes in original counter order, with a centred 79-counter rolling median. Engagement generally rises over the sequence." loading="lazy">
  <figcaption>All 1,337 abbreviated upvotes in their original counter order. Each dot is an observed count, expanded numerically; the line is a centred rolling median of 79 observations, shown only for complete windows. This describes changes in the generated narrative, not an independent effect of conversation length.</figcaption>
</figure>

I grouped the counts by magnitude. A pair of counts in the 10k–20k range, for example, would be compared with other pairs in that range. I kept intervals with at least 100 near and 100 far pairs and gave both rates the same set of weights, based on the smaller pair count in each interval.

<div class="tbl" markdown="1">
<p class="fig-label">Table 01</p>
<p class="fig-title">Magnitude-controlled collision rates</p>

| | Oxford | New York |
|---|---:|---:|
| Observations | 1,337 | 1,506 |
| Comparable intervals | 5 | 5 |
| Near pairs | 14,174 | 17,699 |
| Far pairs | 38,214 | 64,986 |
| Near collision rate | 9.90% | 10.24% |
| Far collision rate | 4.46% | 3.88% |
| Difference | 5.44 pp | 6.37 pp |
| Near / far | 2.22× | 2.64× |

<p class="tbl-cap">Oxford: GPT-6.2 abbreviated upvotes. New York: integer hearts, GPT-6.2 and GPT-6 Instant combined. Near: 1–20 counter positions; far: 300 or more. Rates are weighted across comparable magnitude intervals, not pooled across all pairs.</p>
</div>

In both conversations, nearby counts matched more than twice as often as distant ones, even within comparable magnitude ranges. The actual rates still depend on the way the counts are displayed: there are far fewer possible one-decimal abbreviated values than exact integers in a given range. I am interested in the difference between near and far within each conversation, not in which conversation has the higher raw collision rate.

## Changing the boundaries

The difference was larger than twofold in both conversations, but I had chosen the distance of 20 and 300 myself. Would I have found the same thing if I had called only the next ten counts nearby, or changed the way I grouped their magnitudes?

I repeated the comparison with five ways of defining magnitude intervals and five combinations of near and far distances. The same minimum pair requirement applies throughout, so the intervals available for comparison can change with the settings.

<figure>
  <p class="fig-label">Figure 02</p>
  <p class="fig-title">How much does the result depend on the boundaries?</p>
  <div class="engagement-widget" data-engagement-widget="sensitivity-explorer" data-source="{{ '/assets/data/engagement/sensitivity.json' | relative_url }}">
    <p>Original magnitude intervals, near 1–20, far 300+: Oxford 9.90% versus 4.46% (2.22×); New York 10.24% versus 3.88% (2.64×). Across all 25 settings, the near–far gap remained positive in both conversations.</p>
  </div>
  <figcaption>Five magnitude schemes and five distance definitions. Results are precomputed from the observed counters. Settings supported by only one or two magnitude intervals provide a narrower comparison.</figcaption>
</figure>

All twenty-five settings produced a positive difference in both conversations. The size of that difference was much less stable. Some of the largest ratios came from comparisons supported by very few magnitude intervals. I would not use those ratios to describe the conversations as a whole.

I was more interested in the fact that the direction never changed than in any of the larger ratios. This was still the same data, though, not twenty-five independent experiments. And I had yet to establish what part of the difference came from the order of the numbers.

## What happens when I shuffle?

I wanted to separate the frequency of a number from its position. If I shuffled the counts, 827 would occur just as often as before, but its neighbours would change. The following figure shows this with forty consecutive counts from each conversation.

<figure>
  <p class="fig-label">Figure 03</p>
  <p class="fig-title">The same forty numbers, in another order</p>
  <div class="engagement-widget" data-engagement-widget="shuffle" data-source="{{ '/assets/data/engagement/shuffle_windows.json' | relative_url }}">
    <p>The middle forty New York heart counts contain 11 matching pairs among 185 pairs at distances 1–5 (5.95%). The corresponding Oxford window contains 3 among 185 (1.62%). Shuffling preserves the values and their frequencies while changing their order.</p>
  </div>
  <figcaption>Actual consecutive counters from the middle of each analysis population. The illustrative collision rate uses distances 1–5 within the forty-counter window, without magnitude conditioning. This is not the permutation test used below.</figcaption>
</figure>

For the actual test, I shuffled the full sequence within magnitude intervals, rather than mixing small and large values together. I repeated the shuffle 4,999 times for Oxford and 999 times for New York, calculating the same weighted near–far difference each time.

The mean difference after shuffling was approximately zero in both conversations. None of the shuffled differences reached the observed one in either case (one-sided Monte Carlo p = .0002 and .001, respectively).

This brought me back to the changes I had seen in Part I. The repertoire of numbers was not necessarily the same throughout a conversation. Even within one magnitude interval, a value could become common in one stretch and disappear in another. Shuffling across the whole conversation would erase that change as well. How much of the gap would remain if I kept the local frequencies intact?

I divided the replies into blocks of 200, 100, 50 and 25, then shuffled values only within the same magnitude interval and reply block. A number could move within its local part of the conversation, but not from the beginning to the end. The near and far distances were still measured in counter positions.

As the blocks became smaller, the shuffled data reproduced more of the observed difference. I refer to the part left over, after subtracting the mean shuffled gap from the observed gap, as the residual.

<figure>
  <p class="fig-label">Figure 04</p>
  <p class="fig-title">What remains after local shuffling</p>
  <p class="fig-sub">Observed near–far gap minus the mean shuffled gap (percentage points)</p>
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 280" role="img" aria-label="All-pairs residual collision gaps decline with smaller shuffle blocks and approach zero at 25 replies in both conversations." style="display:block;width:100%;height:auto">
  <text x="64" y="24" fill="#45433E" font-size="15">All pairs</text>
  <path d="M64 218.0 H510" stroke="#D9D5CA" stroke-width="1"/><text x="55" y="222.0" text-anchor="end" fill="#77736A" font-size="11">0</text>
  <path d="M64 176.0 H510" stroke="#D9D5CA" stroke-width="1"/><text x="55" y="180.0" text-anchor="end" fill="#77736A" font-size="11">2</text>
  <path d="M64 134.0 H510" stroke="#D9D5CA" stroke-width="1"/><text x="55" y="138.0" text-anchor="end" fill="#77736A" font-size="11">4</text>
  <path d="M64 92.0 H510" stroke="#D9D5CA" stroke-width="1"/><text x="55" y="96.0" text-anchor="end" fill="#77736A" font-size="11">6</text>
  <path d="M64 50.0 H510" stroke="#D9D5CA" stroke-width="1"/><text x="55" y="54.0" text-anchor="end" fill="#77736A" font-size="11">8</text>
  <text x="64" y="242" text-anchor="middle" fill="#77736A" font-size="11">None</text>
  <text x="175.5" y="242" text-anchor="middle" fill="#77736A" font-size="11">200</text>
  <text x="287" y="242" text-anchor="middle" fill="#77736A" font-size="11">100</text>
  <text x="398.5" y="242" text-anchor="middle" fill="#77736A" font-size="11">50</text>
  <text x="510" y="242" text-anchor="middle" fill="#77736A" font-size="11">25</text>
  <polyline points="64,103.83 175.5,150.7 287,174.35 398.5,205.3 510,220.2" fill="none" stroke="#45433E" stroke-width="2.2"/>
  <circle cx="64" cy="103.83" r="3" fill="#45433E"/>
  <circle cx="175.5" cy="150.70" r="3" fill="#45433E"/>
  <circle cx="287" cy="174.35" r="3" fill="#45433E"/>
  <circle cx="398.5" cy="205.30" r="3" fill="#45433E"/>
  <circle cx="510" cy="220.20" r="3" fill="#45433E"/>
  <polyline points="64,84.38 175.5,131.72 287,175.85 398.5,201.32 510,216.2" fill="none" stroke="#996659" stroke-width="2.2"/>
  <circle cx="64" cy="84.38" r="3" fill="#996659"/>
  <circle cx="175.5" cy="131.72" r="3" fill="#996659"/>
  <circle cx="287" cy="175.85" r="3" fill="#996659"/>
  <circle cx="398.5" cy="201.32" r="3" fill="#996659"/>
  <circle cx="510" cy="216.20" r="3" fill="#996659"/>
  <text x="287" y="263" text-anchor="middle" fill="#77736A" font-size="11">Reply-block size (none = magnitude only)</text>
  
<text x="519" y="215.30" fill="#996659" font-size="11" text-anchor="start">New York</text>
<text x="519" y="228.80" fill="#45433E" font-size="11" text-anchor="start">Oxford</text>
</svg>
  <figcaption>Original magnitude intervals and distances. Oxford: 4,999 permutations; New York: 999. All pairs. Negative residuals are possible.</figcaption>
</figure>

At 25 replies, neither conversation showed a significant positive residual in the all-pairs test. This was quite different from what I had found when shuffling across the whole conversation.

<div class="tbl" markdown="1">
<p class="fig-label">Table 02</p>
<p class="fig-title">All-pairs results as the shuffle becomes more local</p>

| Reply block | Oxford residual (pp) | Oxford p | New York residual (pp) | New York p |
|---|---:|---:|---:|---:|
| None | 5.437 | 0.0002 | 6.363 | 0.001 |
| 200 | 3.205 | 0.0002 | 4.109 | 0.001 |
| 100 | 2.079 | 0.0002 | 2.007 | 0.001 |
| 50 | 0.605 | 0.0174 | 0.794 | 0.002 |
| 25 | -0.105 | 0.6884 | 0.086 | 0.348 |

</div>

A substantial part of the original gap can therefore be accounted for by changes in the local distribution of values. 24.8k and 28.6k sit in the same magnitude interval, but one may belong mostly to an earlier stretch of the conversation and the other to a later one.

I found it tempting to describe this as a repertoire that changes every twenty-five or fifty replies. But the size of a shuffle block is not a measurement of the lifetime of a repertoire. Moving the block boundaries, or defining the local distribution differently, could change the result.

## Inside a reply, and across its boundary

There was another distinction I had not made in the original comparison. A single reply can contain a whole fictional thread, with several comments and their own engagement counts. Two neighbouring counts might come from that same reply, or from two different ones. I had initially excluded same-reply pairs as a separate check and found that the near collision rate actually increased. I went back to compare the two types of pairs directly, using the same weights this time.

Keeping the near distance of 1–20 counter positions, I compared pairs from the same reply with pairs from different replies. For this comparison I used only magnitude intervals with at least 100 pairs in each group, weighting both groups by the same smaller pair count per interval.

<div class="tbl" markdown="1">
<p class="fig-label">Table 03</p>
<p class="fig-title">Exact matches among nearby counters</p>

| | Same reply | Different replies | Common magnitude intervals |
|---|---:|---:|---:|
| Oxford | 0.15% | 10.00% | 5 |
| New York | 0.72% | 12.18% | 4 |
| New York, GPT-6.2 only | 0.70% | 10.33% | 2 |

</div>

I had not expected such a large difference. In Oxford, fewer than two in a thousand nearby pairs from the same reply matched exactly. Across replies, the rate was one in ten. I wanted to see whether this was particularly pronounced at the boundary between consecutive replies or whether the same difference held further apart. So I changed the unit of distance from counters to replies: zero for the same reply, one for consecutive assistant text replies, and so on. I used the same magnitude support and weights across all six distance categories within each population.

<figure>
  <p class="fig-label">Figure 05</p>
  <p class="fig-title">Exact matches are rare inside a reply</p>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 280" role="img" aria-label="Exact match rates by assistant reply distance, lowest within a reply for each population." style="display:block;width:100%;height:auto">
<path d="M64 230.0 L510 230.0" stroke="#D9D5CA" fill="none"/>
<text x="55" y="234.0" text-anchor="end" fill="#77736A" font-size="12">0%</text>
<path d="M64 163.33333333333334 L510 163.33333333333334" stroke="#D9D5CA" fill="none"/>
<text x="55" y="167.33333333333334" text-anchor="end" fill="#77736A" font-size="12">5%</text>
<path d="M64 96.66666666666669 L510 96.66666666666669" stroke="#D9D5CA" fill="none"/>
<text x="55" y="100.66666666666669" text-anchor="end" fill="#77736A" font-size="12">10%</text>
<path d="M64 30.0 L510 30.0" stroke="#D9D5CA" fill="none"/>
<text x="55" y="34.0" text-anchor="end" fill="#77736A" font-size="12">15%</text>
<text x="64" y="250" text-anchor="middle" fill="#77736A" font-size="12">Same</text>
<text x="153.2" y="250" text-anchor="middle" fill="#77736A" font-size="12">1</text>
<text x="242.4" y="250" text-anchor="middle" fill="#77736A" font-size="12">2–5</text>
<text x="331.6" y="250" text-anchor="middle" fill="#77736A" font-size="12">6–20</text>
<text x="420.8" y="250" text-anchor="middle" fill="#77736A" font-size="12">21–50</text>
<text x="510" y="250" text-anchor="middle" fill="#77736A" font-size="12">51+</text>
<polyline points="64,228.01 153.2,90.01 242.4,94.17 331.6,107.21 420.8,112.61 510,148.1" fill="none" stroke="#45433E" stroke-width="2.2"/>
<circle cx="64" cy="228.01" r="3" fill="#45433E"/>
<circle cx="153.2" cy="90.01" r="3" fill="#45433E"/>
<circle cx="242.4" cy="94.17" r="3" fill="#45433E"/>
<circle cx="331.6" cy="107.21" r="3" fill="#45433E"/>
<circle cx="420.8" cy="112.61" r="3" fill="#45433E"/>
<circle cx="510" cy="148.10" r="3" fill="#45433E"/>
<polyline points="64,220.36 153.2,85.98 242.4,83.19 331.6,88.86 420.8,100.59 510,157.8" fill="none" stroke="#996659" stroke-width="2.2"/>
<circle cx="64" cy="220.36" r="3" fill="#996659"/>
<circle cx="153.2" cy="85.98" r="3" fill="#996659"/>
<circle cx="242.4" cy="83.19" r="3" fill="#996659"/>
<circle cx="331.6" cy="88.86" r="3" fill="#996659"/>
<circle cx="420.8" cy="100.59" r="3" fill="#996659"/>
<circle cx="510" cy="157.80" r="3" fill="#996659"/>
<polyline points="64,220.68 153.2,115.17 242.4,110.83 331.6,112.09 420.8,126.18 510,183.9" fill="none" stroke="#817B70" stroke-width="2.2" stroke-dasharray="5 4"/>
<circle cx="64" cy="220.68" r="3" fill="#817B70"/>
<circle cx="153.2" cy="115.17" r="3" fill="#817B70"/>
<circle cx="242.4" cy="110.83" r="3" fill="#817B70"/>
<circle cx="331.6" cy="112.09" r="3" fill="#817B70"/>
<circle cx="420.8" cy="126.18" r="3" fill="#817B70"/>
<circle cx="510" cy="183.90" r="3" fill="#817B70"/>
<text x="287" y="270" text-anchor="middle" fill="#77736A" font-size="12">Assistant reply distance</text>

<text x="519" y="149.30" fill="#45433E" font-size="11" text-anchor="start">Oxford</text>
<text x="519" y="164.20" fill="#996659" font-size="11" text-anchor="start">New York</text>
<text x="519" y="187.70" fill="#817B70" font-size="11" text-anchor="start">New York · GPT-6.2</text>
</svg>
  <figcaption>All counter pairs grouped by assistant reply distance, with no counter-distance restriction. Magnitude intervals require at least 100 pairs in every category. Common support: five intervals for Oxford, four for New York and two for model-restricted New York. Weights are proportional to the minimum pair count across the six categories.</figcaption>
</figure>

The largest change is at the reply boundary in all three populations. Further apart, the rates are generally lower. Yet I knew from looking at my original chat that the numbers within a single reply were not necessarily very diverse. I had seen several different counts ending in 827 in the same response. Was I missing a form of repetition by counting only exact matches?

For New York I counted matching three-digit endings, excluding values below 100. For Oxford I counted matching displayed decimal digits, using only one-decimal k abbreviations. Unlike an exact collision, 3,827 and 4,827 are a pattern match in New York, and 12.8k and 24.8k are a pattern match in Oxford. These are different patterns, so I compare the distance categories within each population rather than comparing the rates between cities.

<figure>
  <p class="fig-label">Figure 06</p>
  <p class="fig-title">Five different counts, one ending</p>
  <img src="{{ '/assets/img/posts/engagement/new-york-827-streak.png' | relative_url }}" alt="Five fictional Blind comments with heart counts of 28,827, 31,827, 34,827, 38,827 and 46,827." loading="lazy" width="768" height="874">
  <figcaption>An excerpt from a single New York reply generated by GPT-6 Instant (reply 673). All five heart counts end in 827, but none of the displayed values are identical.</figcaption>
</figure>

<figure>
  <p class="fig-label">Figure 07</p>
  <p class="fig-title">Different numbers can share the same ending</p>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 280" role="img" aria-label="Pattern match rates by assistant reply distance, lowest within a reply for each population." style="display:block;width:100%;height:auto">
<path d="M64 230.0 L510 230.0" stroke="#D9D5CA" fill="none"/>
<text x="55" y="234.0" text-anchor="end" fill="#77736A" font-size="12">0%</text>
<path d="M64 190.0 L510 190.0" stroke="#D9D5CA" fill="none"/>
<text x="55" y="194.0" text-anchor="end" fill="#77736A" font-size="12">10%</text>
<path d="M64 150.0 L510 150.0" stroke="#D9D5CA" fill="none"/>
<text x="55" y="154.0" text-anchor="end" fill="#77736A" font-size="12">20%</text>
<path d="M64 110.0 L510 110.0" stroke="#D9D5CA" fill="none"/>
<text x="55" y="114.0" text-anchor="end" fill="#77736A" font-size="12">30%</text>
<path d="M64 70.0 L510 70.0" stroke="#D9D5CA" fill="none"/>
<text x="55" y="74.0" text-anchor="end" fill="#77736A" font-size="12">40%</text>
<path d="M64 30.0 L510 30.0" stroke="#D9D5CA" fill="none"/>
<text x="55" y="34.0" text-anchor="end" fill="#77736A" font-size="12">50%</text>
<text x="64" y="250" text-anchor="middle" fill="#77736A" font-size="12">Same</text>
<text x="153.2" y="250" text-anchor="middle" fill="#77736A" font-size="12">1</text>
<text x="242.4" y="250" text-anchor="middle" fill="#77736A" font-size="12">2–5</text>
<text x="331.6" y="250" text-anchor="middle" fill="#77736A" font-size="12">6–20</text>
<text x="420.8" y="250" text-anchor="middle" fill="#77736A" font-size="12">21–50</text>
<text x="510" y="250" text-anchor="middle" fill="#77736A" font-size="12">51+</text>
<polyline points="64,181.38 153.2,112.13 242.4,113.42 331.6,117.37 420.8,118.05 510,128.41" fill="none" stroke="#45433E" stroke-width="2.2"/>
<circle cx="64" cy="181.38" r="3" fill="#45433E"/>
<circle cx="153.2" cy="112.13" r="3" fill="#45433E"/>
<circle cx="242.4" cy="113.42" r="3" fill="#45433E"/>
<circle cx="331.6" cy="117.37" r="3" fill="#45433E"/>
<circle cx="420.8" cy="118.05" r="3" fill="#45433E"/>
<circle cx="510" cy="128.41" r="3" fill="#45433E"/>
<polyline points="64,105.78 153.2,74 242.4,75.56 331.6,75.41 420.8,78.54 510,109.54" fill="none" stroke="#996659" stroke-width="2.2"/>
<circle cx="64" cy="105.78" r="3" fill="#996659"/>
<circle cx="153.2" cy="74.00" r="3" fill="#996659"/>
<circle cx="242.4" cy="75.56" r="3" fill="#996659"/>
<circle cx="331.6" cy="75.41" r="3" fill="#996659"/>
<circle cx="420.8" cy="78.54" r="3" fill="#996659"/>
<circle cx="510" cy="109.54" r="3" fill="#996659"/>
<polyline points="64,185.27 153.2,150.73 242.4,147.65 331.6,145.62 420.8,150.86 510,185.54" fill="none" stroke="#817B70" stroke-width="2.2" stroke-dasharray="5 4"/>
<circle cx="64" cy="185.27" r="3" fill="#817B70"/>
<circle cx="153.2" cy="150.73" r="3" fill="#817B70"/>
<circle cx="242.4" cy="147.65" r="3" fill="#817B70"/>
<circle cx="331.6" cy="145.62" r="3" fill="#817B70"/>
<circle cx="420.8" cy="150.86" r="3" fill="#817B70"/>
<circle cx="510" cy="185.54" r="3" fill="#817B70"/>
<text x="287" y="270" text-anchor="middle" fill="#77736A" font-size="12">Assistant reply distance</text>

<text x="519" y="113.34" fill="#996659" font-size="11" text-anchor="start">New York</text>
<text x="519" y="132.21" fill="#45433E" font-size="11" text-anchor="start">Oxford</text>
<text x="519" y="189.34" fill="#817B70" font-size="11" text-anchor="start">New York · GPT-6.2</text>
</svg>
  <figcaption>Ending-pattern matches by assistant reply distance. The same magnitude support rule and weighting method are applied separately to the eligible pattern pairs. Exact matches are included in pattern matches.</figcaption>
</figure>

Within a reply, New York's mixed-model sample had a 31.1% ending-match rate, despite an exact-match rate below 1%. Restricted to GPT-6.2, the ending-match rate was 11.2%, close to the 11.1% for replies more than fifty apart. The mixed and model-restricted samples use different common magnitude intervals and weights, so I cannot attribute the entire difference to the model switch. Oxford's decimal-digit match rate was 12.2%, against an exact-match rate of 0.15%. In all three samples, ending matches were more frequent across nearby replies than within a reply.

The screenshot shows that GPT-6 Instant, in particular, could produce several distinct counts sharing an ending in a single reply. Across replies, the exact values themselves recur much more frequently. This is a descriptive result, not a test of intentional avoidance: the structure of the fictional posts, their placement within replies, and changes in local numerical preferences could all contribute. Pair counts are not independent, and I have not run a separate permutation test for this reply-distance comparison.

## Numbers belong to different replies

The scarcity of exact matches within a reply made me reconsider the cross-response check I mentioned above. In that analysis I had excluded every pair from the same assistant reply, keeping the original counter distances and recalculating the comparable intervals and weights. I had initially wanted to make sure that the near–far gap was not simply a feature of individual responses. The new result gave me a reason to be more careful with the interpretation.

<div class="tbl" markdown="1">
<p class="fig-label">Table 04</p>
<p class="fig-title">Between replies rather than within them</p>

| | Oxford | New York |
|---|---:|---:|
| Near collision rate | 10.80% | 11.36% |
| Far collision rate | 4.50% | 3.87% |
| Observed gap | 6.30 pp | 7.49 pp |
| Residual after 25-reply shuffle | 0.771 pp | 1.124 pp |
| One-sided permutation p | .0016 | .001 |

</div>

Unlike the all-pairs result, the cross-response gap stayed above the 25-reply shuffle (0.771 and 1.124 points). I would not read this residual as evidence of copying across answers. As the preceding section shows, exact matches within a reply were very rare. Within each magnitude-by-block stratum, the shuffle fixes the number of occurrences of each value, and therefore the total number of matching pairs in that stratum. A shortage of within-reply matches can leave more matches between replies than the individual-counter shuffle would predict. The near and far restrictions and their weights complicate this accounting, so I cannot establish how much of the residual this explains without a reply-aware null model.

What the table does show is simpler: the near–far gap persists when numbers from the same reply are excluded. It is not merely a consequence of repeated values within individual replies.

## Removing the favourites

Even without interpreting the cross-response residual as copying, I still had the original near–far gap to explain. In Part I, a few values had stood out for how often they appeared. Oxford's 24.8k alone appeared 62 times. I wanted to know whether the temporal pattern extended beyond those favourites.

I removed the most frequent displayed values, progressively taking out the top one, three, five, ten and twenty. I kept the original positions of the remaining numbers. Otherwise, removing the intervening counts would have artificially brought previously distant observations closer together. To compare the removal conditions, I fixed the magnitude intervals available across the entire series of removals and kept the baseline weights.

<div class="tbl" markdown="1">
<p class="fig-label">Table 05</p>
<p class="fig-title">After removing the twenty most frequent values</p>

| | Oxford | New York |
|---|---:|---:|
| Observations removed | 49.0% | 51.4% |
| 100-reply residual, before | 2.100 pp | 2.015 pp |
| 100-reply residual, after | 2.085 pp | 3.226 pp |
| 25-reply residual, before | -0.107 pp | 0.099 pp |
| 25-reply residual, after | -0.510 pp | 0.597 pp |

<p class="tbl-cap">All pairs, fixed common support and baseline weights. Oxford: 999 permutations, four magnitude intervals. New York: preliminary 199-permutation run, three intervals. The baseline values differ slightly from Table 02 because the support and weights are fixed across removal conditions and the permutation runs differ. The shuffle does not preserve reply-level structure.</p>
</div>

I had removed nearly half of each sample, but at the 100-reply scale the all-pairs residuals were still there. At the 25-reply scale, Oxford had no positive residual either before or after removal (p = .669 and .877). New York's preliminary residual increased from 0.099 to 0.597 points. I would not draw a firm conclusion from the latter run, which used only 199 permutations.

Removing observations also changes the available pairs and the power of a test. The broader near–far structure was not confined to the twenty most frequent displayed values. These comparisons do not identify a mechanism of repetition.

## Removing 827

There was something about the New York experiment that bothered me. My original observation had not been about 4,827 or 3,827 in isolation. It was about 827 appearing at the end of many different numbers. I could remove both of those favourites and still have 12,827 in the data. So I tried removing the whole family instead.

I removed every integer heart count ending in 827, regardless of its magnitude. For this test I restricted New York to GPT-6.2, the model used throughout the Oxford comparison. That left 994 hearts before removal and 657 afterwards. The removed family accounted for 33.9% of the original sample.

<figure>
  <p class="fig-label">Figure 08</p>
  <p class="fig-title">What is left without 827?</p>
  <div class="engagement-widget" data-engagement-widget="remove-827" data-scope="all" data-source="{{ '/assets/data/engagement/suffix_ablation.json' | relative_url }}">
    <p>With 827: 994 observations, near–far gap 6.47 points, 25-reply residual 0.30 points (p = .093). Without 827: 657 observations, gap 6.30 points, residual 0.90 points (p = .018).</p>
  </div>
  <figcaption>New York, GPT-6.2 integer hearts only. All pairs, 25-reply blocks, three common magnitude intervals with fixed weights, 999 permutations per condition. Residual = observed gap minus mean shuffled gap.</figcaption>
</figure>

Removing the family barely changed the overall near–far gap: 6.47 points with it, 6.30 without. Under the 25-reply shuffle, the remaining numbers left a residual of 0.90 points (p = .018), larger than with 827 included (0.30, p = .093). The shuffle still does not preserve reply-level structure, and these two p-values do not test whether the residuals differ. Whatever 827 was doing, the near–far gap was still there without it, at least within these three magnitude intervals and this model version. That does not establish statistical independence between the two patterns.

## What makes a number stay?

Removing 827 helped me understand the other numbers, but it did not answer a question I had carried over from Part I. The first eight occurrences of the family were exactly 827, before 1,827 appeared. Later the ending spread across a much larger range of values. Could a temporary preference for one number turn into a lasting preference for its ending?

One possibility was that a stretch with many 827s might be followed by another stretch with many 827s, even after accounting for the overall rise. I compared the proportion in consecutive 25-reply blocks within GPT-6.2. When I added the previous block's proportion to a linear time trend, the weighted squared error fell by 56.8%. That looked promising until I tried a quadratic trend: the reduction was only 2.7%. Both figures measure fit to the same data, and there were just ten consecutive block pairs. The apparent effect was too sensitive to the choice of trend for me to interpret it as self-reinforcement.

I also wanted to see whether my own messages might have contributed. I found two occasions when I included a number ending in 827, after the model had already generated it. Around the second occasion, the share of such numbers rose from 27.2% in the preceding twenty replies to 45.5% in the following twenty. But the share had already been rising, and I could not confirm whether my message reproduced an earlier response verbatim. I cannot attribute the increase to my message.

Neither check gave me a convincing explanation for how 827 became so common. What surprised me most in this investigation was the difference between numbers in the same reply and numbers in different replies. I had started by looking for repetition of individual values, only to find that GPT-6 Instant could generate five distinct values with the very same ending. And the broader near–far gap was still present after I removed that ending altogether.

I would like to understand whether the way a model varies numbers within a reply is related to the way it reuses them across replies. To test that properly, I would need a comparison that preserves the structure of each reply, which my current shuffle does not.

## Data and methodology

<div class="tbl" markdown="1">
<p class="fig-label">Table 06</p>
<p class="fig-title">Analysis populations</p>

| | Oxford | New York | New York, model-restricted |
|---|---:|---:|---:|
| Counter type | Abbreviated upvotes | Integer hearts | Integer hearts |
| Model | GPT-6.2 | GPT-6.2 / GPT-6 Instant | GPT-6.2 |
| Observations | 1,337 | 1,506 | 994 |
| Main-path text replies in the conversation | 699 | 675 | 675 |

</div>

<dl class="defs">
  <p class="defs-title">Method</p>
  <dt>Distance</dt>
  <dd>Difference in zero-based positions within the selected counter sequence, ordered by assistant reply and original extraction order. Primary near range: 1–20; far range: 300 or more. Intermediate distances are excluded from that contrast.</dd>
  <dt>Reply distance</dt>
  <dd>Absolute difference in assistant reply indices. For the within-versus-cross near comparison, the original 1–20 counter-distance restriction is retained. For the six reply-distance categories, all counter distances are eligible. Common magnitude support requires at least 100 pairs in every category of the relevant comparison, and weights are proportional to the smallest pair count across those categories. Pattern matches use three-digit endings of integers at least 100 or the displayed decimal digit of one-decimal k upvotes; exact and pattern comparisons have separately calculated support and weights.</dd>
  <dt>Magnitude</dt>
  <dd>Expanded numerical value, with original boundaries 0, 1k, 5k, 10k, 20k, 40k, 80k and infinity. Intervals include their lower boundary and exclude their upper boundary. At least 100 near and 100 far pairs are required per included interval.</dd>
  <dt>Collision gap</dt>
  <dd>Within each interval I calculate the proportion of pairs with identical displayed values, separately for near and far pairs. The weight is the smaller of their two pair counts, normalised across eligible intervals. The statistic is the weighted near rate minus the weighted far rate.</dd>
  <dt>Sensitivity</dt>
  <dd>Original intervals, fixed 5k and 10k intervals, geometric intervals with a factor of 1.5, and empirical deciles; distance settings 20/300, 10/200, 50/300, 20/200 and 20/400.</dd>
  <dt>Permutation</dt>
  <dd>Displayed values are shuffled within magnitude intervals and, where applicable, blocks defined by the integer quotient of assistant index and block size. Positions, pair masks and weights are fixed. The one-sided Monte Carlo p-value is (1 + number of shuffled statistics at least as large as observed) / (1 + number of permutations).</dd>
  <dt>Residual</dt>
  <dd>The observed weighted gap minus its mean across the shuffled sequences, in percentage points.</dd>
  <dt>Ablation</dt>
  <dd>Removal of exact displayed values by global frequency, or removal of every integer ending in 827. Original counter positions are retained. Comparisons use common magnitude support and fixed baseline weights across removal conditions.</dd>
</dl>

The underlying conversations are naturally occurring cases from my own archive, not independent controlled experiments. Model versions, fictional settings, counter formats and magnitude distributions differ. The rule-based extraction has not undergone a complete manual audit, and repeated representations of the same fictional post or quoted counts may remain. Pairs share observations, and the conditional permutation assumes exchangeability within its strata; it does not preserve reply-level clustering or within-reply diversity, so cross-response residuals may partly reflect that mismatch. The block sizes do not estimate a model's memory duration. The sensitivity, reply-distance, ablation, trend and re-exposure analyses are exploratory, and reported p-values are not adjusted for multiple comparisons.

The main New York comparison combines two model versions; only the explicitly model-restricted results use GPT-6.2 alone. The New York top-k run is preliminary (199 permutations), and I have not used its p-values to support the conclusions above.

The accompanying anonymised numerical results are available as [sensitivity results]({{ '/assets/data/engagement/sensitivity.json' | relative_url }}), [permutation results]({{ '/assets/data/engagement/permutation.json' | relative_url }}), [top-k results]({{ '/assets/data/engagement/topk.json' | relative_url }}) and [827 removal results]({{ '/assets/data/engagement/suffix_ablation.json' | relative_url }}).
