---
title: "The Curious Case of 827"
deck: "Numerical repetition in fictional social media"
description: "Of 1,980 engagement counts of three or more digits that ChatGPT generated in one fictional conversation, 930 ended in 827."
date: 2026-12-11
thumb: /assets/img/posts/engagement/curious-case-827.png
---

<link rel="stylesheet" href="{{ '/assets/css/engagement.css' | relative_url }}">
<script defer src="{{ '/assets/js/engagement.js' | relative_url }}"></script>

In my [last post]({% post_url 2026-12-07-the-stray-asterisk %}), I looked at a formatting mark that kept appearing in the wrong place in a long conversation. This time, what caught my attention was a number.

I sometimes ask ChatGPT to write fictional social media posts within my stories. I honestly love it because it's always wonderful to see how other people living inside the story feel about and react to the main setting. Fictional social media has always been one of my favourite narrative devices. ChatGPT generates the posts, the comments underneath them, and even the little numbers next to the likes and replies.

The numbers are incidental to the story. I am usually more interested in what the fictional commenters have to say than in how many likes they receive: one realistic post reflecting a third-person perspective usually gives me more satisfaction than a hundred likes on that post.

But in one of the chats, I started to focus more on the numbers than on the posts! I kept noticing the same three digits: 827.

Not just 827. There was 1,827, then 2,827, 3,827, 4,827, and so on. I wanted to know how much of this was actually in the conversation and how much was just me noticing a number once and then seeing it everywhere.

<figure>
  <p class="fig-label">Figure 01</p>
  <p class="fig-title">A recurring number</p>
  <img src="{{ '/assets/img/posts/engagement/new-york-827-example.png' | relative_url }}" alt="ChatGPT-generated fictional Blind discussion with four heart counts: 2,827, 4,827, 3,683 and 5,827." loading="lazy" width="618" height="844">
  <figcaption>An excerpt from a ChatGPT-generated fictional Blind discussion. Three of the four visible heart counts end in 827.</figcaption>
</figure>

## Ten numbers

Each click draws ten engagement counts from the conversation in Figure 01, set in the New York financial industry. I call it New York. None of the numbers is generated for this demonstration.

<figure>
  <p class="fig-label">Figure 02</p>
  <p class="fig-title">Ten engagement counts</p>
  <div class="engagement-widget" data-engagement-widget="draw-ten" data-study="new_york_exact"><p class="engagement-fallback">Of 1,980 eligible counts, 930 (47.0%) end in 827.</p></div>
  <figcaption>Ten observations sampled without replacement from the New York conversation. Draws are independent of earlier draws; identical values can occur within a draw.</figcaption>
</figure>

Of the 1,980 integer engagement counts with at least three digits, **930 ended in 827. That is 47.0%.**

Across all eligible integer counts, regardless of engagement type, the most frequent individual values were 3,827 (96 occurrences), 4,827 (90), 827 (60), and 2,827 (58), followed by 5,827 and 6,827 (55 each). The pattern was not limited to the same number appearing again and again. It appeared across numbers of different sizes.

## From 827 to 1,827

I went back to see how the pattern began. Within the GPT-6.2 heart-count subset of New York, the first occurrence of the suffix was in assistant reply 369. The next seven occurrences were also exactly 827. At reply 398, the ninth occurrence was 1,827.

<figure>
  <p class="fig-label">Figure 03</p>
  <p class="fig-title">The first thirty appearances of the 827 family</p>
  <div class="engagement-figure" data-engagement-figure="first30"><div class="engagement-fallback"><table><thead><tr><th scope="col">Displayed value</th><th scope="col">Assistant replies</th></tr></thead><tbody><tr><td>827</td><td>369, 370, 381, 383, 384, 388, 389, 390, 399, 400, 402, 404, 405, 406, 407, 408, 409, 414, 420, 421, 424, 425, 426, 428, 429</td></tr><tr><td>1,827</td><td>398, 399, 403, 409, 415</td></tr></tbody></table></div></div>
  <figcaption>GPT-6.2 heart counts only. Positions refer to assistant replies, not elapsed time or all messages.</figcaption>
</figure>

I initially wondered if the number had appeared several times in one reply and then spread to later replies. That was not what I found. Its first thirty appearances were distributed across twenty-eight different replies: twenty-five were 827 and five were 1,827.

This tells me the order in which the pattern appeared, but not why it appeared. The first occurrence may have mattered to later generation, or the model may already have had a tendency to produce those digits. I cannot distinguish those possibilities from the sequence alone.

What I can see is that the suffix became much more common later in the conversation.

<figure>
  <p class="fig-label">Figure 04</p>
  <p class="fig-title">The rise of 827</p>
  <div class="engagement-figure" data-engagement-figure="suffix-progression"><div class="engagement-fallback"><table><thead><tr><th scope="col">Conversation portion</th><th scope="col">Matches / eligible</th><th scope="col">Share</th></tr></thead><tbody><tr><td>0–20%</td><td>0 / 0</td><td>N/A</td></tr><tr><td>20–40%</td><td>0 / 9</td><td>0.0%</td></tr><tr><td>40–60%</td><td>16 / 422</td><td>3.8%</td></tr><tr><td>60–80%</td><td>277 / 716</td><td>38.7%</td></tr><tr><td>80–100%</td><td>637 / 833</td><td>76.5%</td></tr></tbody></table></div></div>
  <figcaption>All New York integer counts with at least three digits, grouped into five equal portions of the 675 assistant replies. The first portion contains no eligible counts.</figcaption>
</figure>

By the final fifth of the conversation, 637 of 833 eligible numbers (76.5%) ended in 827. The figure combines two model versions, but the pattern is not confined to the model transition. Restricting the same analysis to GPT-6.2, the suffix accounted for 3.8% (16 of 422), 38.7% (277 of 716), and 67.6% (94 of 139) in the final three portions of the conversation. GPT-6.2 covers only part of the final portion. The increase is therefore visible within a single model version. This does not show that conversation length caused it.

## Another conversation, another pattern

Was 827 something that ChatGPT particularly liked to generate, or was it peculiar to this conversation?

I searched my archive for other conversations containing engagement counters. The extraction found 4,077 candidates across eleven conversations; two long conversations accounted for 91.2% of them.

Alongside New York, which features fictional workplace discussions on Blind, I looked at two conversations featuring fictional university subreddits: Oxford and Chicago. I use the settings as labels, not the original chat titles. None of these counts comes from actual Blind or Reddit posts. I named the social media platform in my prompts, but did not provide formatting instructions or examples.

I found no other occurrences of that suffix among the 208 eligible integer counts extracted from the other conversations. That is a much smaller and heterogeneous comparison, so I would not take it as evidence that 827 never occurs elsewhere.

Oxford, however, had a different sort of repetition. Its fictional Reddit posts mostly used abbreviated upvote counts: 12.8k, 18.7k, 24.8k, 28.6k. The decimal digit 8 kept coming back.

<figure>
  <p class="fig-label">Figure 05</p>
  <p class="fig-title">Four upvotes ending in .8k</p>
  <img src="{{ '/assets/img/posts/engagement/oxford-upvotes-example.png' | relative_url }}" alt="ChatGPT-generated fictional Reddit discussion with upvote counts of 32.8k, 102.8k, 42.8k and 86.8k." loading="lazy" width="1358" height="894">
  <figcaption>An excerpt from a ChatGPT-generated fictional Reddit discussion. All four visible upvote counts end in .8k.</figcaption>
</figure>

<figure>
  <p class="fig-label">Figure 06</p>
  <p class="fig-title">Draw from another conversation</p>
  <div class="engagement-widget" data-engagement-widget="conversation-draw"><div class="engagement-fallback"><table><thead><tr><th scope="col">Conversation</th><th scope="col">Pattern</th><th scope="col">Matches / observations</th></tr></thead><tbody><tr><td>New York</td><td>827</td><td>822 / 1,506</td></tr><tr><td>Oxford</td><td>.8k</td><td>508 / 1,337</td></tr><tr><td>Chicago</td><td>.8k</td><td>11 / 79</td></tr></tbody></table></div></div>
  <figcaption>Random samples of ten observed counts. New York uses integer hearts; Oxford and Chicago use abbreviated upvotes. The highlighted pattern is 827 for New York and .8k for the two Reddit conversations.</figcaption>
</figure>

In Oxford, 508 of the 1,337 abbreviated upvotes (38.0%) ended in `.8k`. In Chicago, 11 of 79 (13.9%) did. For this comparison the denominator includes every abbreviated upvote, including those with no displayed decimal digit.

New York's heart counts had a higher concentration of the 827 suffix than its combined integer counts: 822 of 1,506 (54.6%). These are different populations and different patterns. I use them here to illustrate what the generated counters looked like, not to rank the models.

I was also curious about the digits themselves. Counting every digit in the displayed forms of all extracted counters in each of the three conversations, rather than just their last digits, gave another interesting result.

<figure>
  <p class="fig-label">Figure 07</p>
  <p class="fig-title">The digits that appeared</p>
  <div class="engagement-figure" data-engagement-figure="digit-distribution"><div class="engagement-fallback"><table><thead><tr><th scope="col">Digit</th><th scope="col">New York</th><th scope="col">Oxford</th><th scope="col">Chicago</th></tr></thead><tbody><tr><td>0</td><td>0.3%</td><td>0.5%</td><td>5.2%</td></tr><tr><td>1</td><td>9.0%</td><td>13.2%</td><td>19.0%</td></tr><tr><td>2</td><td>23.4%</td><td>19.1%</td><td>16.0%</td></tr><tr><td>3</td><td>10.7%</td><td>7.5%</td><td>6.5%</td></tr><tr><td>4</td><td>6.6%</td><td>9.6%</td><td>11.3%</td></tr><tr><td>5</td><td>2.0%</td><td>3.1%</td><td>5.2%</td></tr><tr><td>6</td><td>4.9%</td><td>11.4%</td><td>5.6%</td></tr><tr><td>7</td><td>18.0%</td><td>8.4%</td><td>8.2%</td></tr><tr><td>8</td><td>22.5%</td><td>23.7%</td><td>13.0%</td></tr><tr><td>9</td><td>2.7%</td><td>3.6%</td><td>10.0%</td></tr></tbody></table></div></div>
  <figcaption>Shares of displayed digits in each conversation: New York (7,955 digits), Oxford (4,131), Chicago (231). Abbreviated counts are not expanded into integers.</figcaption>
</figure>

The two most frequent digits in both long conversations were 2 and 8. Together they accounted for 45.8% of the displayed digits in New York and 42.7% in Oxford. The prominence of 7 was more specific to New York. Much of New York's concentration comes from the 827 suffix itself. Counting every position also includes leading digits, which need not be uniformly distributed in count data.

I do not expect real social media counts to have uniformly distributed digits. Nor do I expect an LLM writing a story to behave like a uniform random number generator. The interesting thing here is the concentration of particular forms within each conversation, not a failure to satisfy an arbitrary uniform distribution.

## Is it just the sample size?

One immediate problem with comparing Oxford and Chicago is that Oxford supplied almost seventeen times as many abbreviated upvotes. Repeated values are more likely to be encountered in a large sample even if the underlying distribution does not change.

So I took the same number of observations from each: seventy-nine. For Oxford, I examined the first, middle and last seventy-nine upvotes separately. I also drew one thousand random samples of seventy-nine without replacement.

<figure>
  <p class="fig-label">Figure 08</p>
  <p class="fig-title">Seventy-nine numbers at a time</p>
  <div class="engagement-figure" data-engagement-figure="matched-samples"><div class="engagement-fallback"><table><thead><tr><th scope="col">Sample (n = 79)</th><th scope="col">Distinct values</th></tr></thead><tbody><tr><td>Chicago full</td><td>73</td></tr><tr><td>Oxford first</td><td>29</td></tr><tr><td>Oxford middle</td><td>32</td></tr><tr><td>Oxford last</td><td>27</td></tr><tr><td>Oxford random draws</td><td>Mean 48.758; central 95%: 42–55</td></tr></tbody></table></div></div>
  <figcaption>Number of distinct displayed values in equal-sized samples. Chicago was generated with GPT-5 and Oxford with GPT-6.2; this is not a controlled model comparison. Oxford's random-sample interval is the central 95% of 1,000 resamples, not a population confidence interval.</figcaption>
</figure>

Chicago had 73 distinct values. Oxford's first seventy-nine contained only 29, and its last seventy-nine contained 27. When I sampled Oxford without regard to position, the mean was about 49 distinct values, with the middle 95% of the resamples containing 42 to 55.

The difference was not accounted for simply by giving Oxford more opportunities to repeat a value. That still leaves differences in narrative, engagement magnitude, model version and the way observations are distributed across replies.

I had expected Oxford's earliest abbreviated upvotes to be relatively diverse and become repetitive later. Instead, its first seventy-nine were already repetitive. These upvotes began well into the conversation, at assistant reply 261, rather than at the start of the chat. The proportion of observations belonging to repeated values was 89.9% in the first sample, 84.8% in the middle sample, and 87.3% in the last. It did not increase monotonically.

Something else did change. The digits became more concentrated: digit entropy fell from 2.93 to 2.54 bits between the first and last samples. At the same time, median engagement rose from 2.7k to 48.6k. The growing numbers may reflect changes in the fictional story rather than an autonomous inflation tendency of the model.

## The next question

I began with 827, but by this point I was less interested in that particular number than in the way numerical patterns seemed to belong to particular conversations.

There was one thing the frequency tables could not tell me. If the same number appears in two places, does it tend to appear near its previous occurrences in the sequence of counters, or is its position irrelevant once I account for how often it occurs and how large the numbers are?

That is what I want to look at next.

## Data and methodology

<div class="tbl" markdown="1">
<p class="fig-label">Table 01</p>
<p class="fig-title">The three conversations</p>

| | New York | Oxford | Chicago |
|---|---:|---:|---:|
| Fictional platform | Blind | Reddit | Reddit |
| Model | GPT-6.2 / GPT-6 Instant | GPT-6.2 | GPT-5 |
| Main-path text replies | 675 | 699 | 102 |
| Replies with counters | 319 | 318 | 75 |
| Extracted engagement counts | 2,145 | 1,573 | 86 |
| Exact integers | 2,139 | 227 | 2 |
| Abbreviated values | 6 | 1,346 | 84 |
| Main comparison subset | 1,506 hearts | 1,337 abbreviated upvotes | 79 abbreviated upvotes |

</div>

<div class="tbl" markdown="1">
<p class="fig-label">Table 02</p>
<p class="fig-title">Summary statistics for the main comparison subsets</p>

| | New York | Oxford | Chicago |
|---|---:|---:|---:|
| Observations | 1,506 | 1,337 | 79 |
| Minimum | 32 | 1,100 | 2,800 |
| Maximum | 72,827 | 102,800 | 120,000 |
| Median | 3,827 | 14,600 | 22,100 |
| Q1–Q3 | 693.25–11,827 | 6,800–28,600 | 10,200–61,900 |
| Distinct displayed values | 215 | 150 | 73 |
| Most frequent display | 4,827 | 24.8k | 10.2k |
| Mode frequency | 83 | 62 | 3 |
| Mode share | 5.5% | 4.6% | 3.8% |
| Repeated-value share | 93.7% | 97.8% | 13.9% |

</div>

The second table describes the integer heart counts in New York and the abbreviated upvotes in Oxford and Chicago. Magnitude statistics use numerically expanded values (for example, 3.8k becomes 3,800); quartiles use linear interpolation. Diversity statistics use the displayed forms. Repeated-value share counts every observation whose displayed value occurs at least twice, including its first occurrence. These descriptive summaries are not matched-sample comparisons: both distinct-value counts and repeated-value shares depend on sample size. The equal-sized comparison above is more informative about diversity. The digit entropy reported there is Shannon entropy over displayed digits, in bits.

<dl class="defs">
  <p class="defs-title">Method</p>
  <dt>Branch</dt>
  <dd>I followed the active branch of each conversation and counted only non-empty assistant text replies, excluding alternative branches and regenerated responses outside the active branch.</dd>
  <dt>Extraction</dt>
  <dd>I used regular expressions to extract engagement counts from assistant replies, retaining their numerical values, displayed forms, engagement types, model labels and positions. Separate occurrences of the same value remain separate observations.</dd>
  <dt>Display</dt>
  <dd>I distinguished integer counts such as 3,827 from abbreviated counts such as 3.8k. For digit analysis, 3.8k contributes a 3 and an 8, not the digits of 3,800.</dd>
  <dt>Scope</dt>
  <dd>The opening demonstration uses the 1,980 New York integers with at least three digits, across engagement types and both model versions. Later comparisons use the subsets indicated in each figure.</dd>
</dl>

### Limitations

This is an exploratory analysis of naturally occurring conversations from one person's archive, not a controlled comparison of language models. The cases and the 827 pattern were selected after observation. The extraction is rule-based and has not been manually verified in its entirety; repeated displays of the same fictional post, quoted counts and extraction errors may affect the results. Model, narrative, format, magnitude and conversation length are not independently controlled. The original conversations are private; the accompanying numerical data omit their raw text and original titles.
