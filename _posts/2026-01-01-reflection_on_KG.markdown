---
layout: post
title: "Building KinGraph"
subtitle: "My first attempt at giving a chatbot a family tree"
date: 2026-01-01
tags: [general, project, GraphRAG, chatbot]
description: >
    A technical reflection on building the first version of KinGraph, an LLM-powered knowledge graph chatbot, including design decisions, attempted approaches, and lessons learned.
author: Summer Han
toc:
  sidebar: left
giscus_comments: true
---

*Originally written for my Generative AI final project in December 2025. This post documents the first version of KinGraph.*

## About KinGraph

A chatbot that maintains family relationships and personal information through a knowledge graph structure.

## Motivation

I started this project because one of my hobbies is storytelling ping-pong with ChatGPT, and one of its noticeable drawbacks is that GPT tends to forget the family relationships established throughout the conversation.

Initially, to resolve this issue, I thought about creating a chatbot that shows a family tree along with the chat UI, so that the user can check if the chatbot is accurately reflecting the family relationships.

Since I thought a graph was the best way to represent a family tree and later transform it into a hierarchical structure, I started by using NetworkX.

Then, while doing research about the combination of LLMs and graphs, I discovered the concept of knowledge graphs and realised that the graph I saved to draw the hierarchical family tree could also be used as external storage.

This broadened the use of the graph and eventually led to this project.

## Features

- Chat with GPT-4o (via LangChain) in a friendly conversational style
- Store family relationships in a knowledge graph (NetworkX)
- Extract people, family relationships, and personal attributes from messages
- Detect conflicts with previously stored information
- Visualise a non-hierarchical family tree as an interactive graph
- Moderate using OpenAI's Moderation API

## Demo

<figure>
  <p class="fig-label">Figure 01</p>
  <p class="fig-title">Main interface</p>
  <img src="/assets/img/posts/reflection/main_page.jpeg" alt="KinGraph interface with chat area, graph visualisation button, and cache clear button.">
  <figcaption>The chatbot interface showing the chat area, graph visualisation button (tree icon), and cache clear button (bin icon).</figcaption>
</figure>

<figure>
  <p class="fig-label">Figure 02</p>
  <p class="fig-title">Example conversation</p>
  <img src="/assets/img/posts/reflection/conv1.png" alt="An example conversation in KinGraph.">
  <figcaption>The chatbot responds like a regular conversational assistant when the user provides input unrelated to family relationships.</figcaption>
</figure>

<figure>
  <p class="fig-label">Figure 03</p>
  <p class="fig-title">Knowledge graph visualisation</p>
  <img src="/assets/img/posts/reflection/demo_visualisation.jpeg" alt="Knowledge graph showing Kim and Jim connected as spouses.">
  <figcaption>When the user states that Kim and Jim are married, the system creates a graph where Kim and Jim are represented as nodes connected by an edge labelled 'spouse'.</figcaption>
</figure>

<figure>
  <p class="fig-label">Figure 04</p>
  <p class="fig-title">Placeholder naming</p>
  <img src="/assets/img/posts/reflection/demo_placeholder.jpeg" alt="An example of a placeholder node in KinGraph.">
  <figcaption>When the user doesn't provide enough information (e.g., "my sister likes chocolate"), the programme creates a placeholder node that can be replaced later when the actual name is provided.</figcaption>
</figure>

<figure>
  <p class="fig-label">Figure 05</p>
  <p class="fig-title">Conflict detection in action</p>
  <img src="/assets/img/posts/reflection/demo_conflict_detection.jpeg" alt="An example of conflict detection concerning Kim's children.">
  <figcaption>Initially, the user stated Kim has three children. When the user later says Kim has two children, the programme detects the conflicting information and flags it for clarification.</figcaption>
</figure>

## Project structure

```
KinGraph_chatbot/
├── app.py - Flask web app hosting the web page
├── chatbot.py - chatbot class
├── knowledge_graph.py - stores information from the chat in a graph
├── content_moderator.py - content safety checking
├── README.md - description of the programme
└── templates/
    └── index.html - UI of the chatbot
```

## Approaches I tried

### Heavy prompt engineering for extraction and validation

I used multiple layers of prompt engineering to: detect if the user input should be flagged; check if the input involves family relationships that can be parsed into (person1, relationship, person2) triple format and return the triples if possible; check if the input includes relationships between entities but not family relationships, and if so, parse into (entity1, relationship, entity2) triple format; and if the input contains no relational information, extract attributes.

Using all these prompts made the programme so slow that even getting a response for "hi" took more than one minute. This taught me the importance of balancing thoroughness with efficiency.

### Semantic search with knowledge graphs

When generating chat responses, I used semantic search alongside ChromaDB. While it generated accurate responses, there was an unresolved ChromaDB cache issue even with code that manually created collections. Additionally, storing information twice (in both the graph and ChromaDB) proved inefficient.

### Alternative UI layouts

I experimented with several UI configurations:

- Multiple pages: First page for the chatbot, second page for the family tree. This proved inconvenient for users, as they had to move back and forth between pages.
- Split view: Chat on the left, graph on the right. This juxtaposition was inefficient unless the graph automatically updated with each user input, which would be computationally expensive.

I realised that if I wanted an updated graph presented to the user, it would be better to let them choose when to view it. This led to the final design: a button to display the graph on demand rather than showing it by default.

### Creating a hierarchical family tree

I attempted several approaches to create a hierarchical family tree:

- **Open-source Python visualisation packages:** Most packages couldn't graph top-down hierarchical family trees. One package that supported vertical hierarchical trees required a specific txt file format as input. Reformatting all the graph information to match this format was difficult enough, but dealing with placeholders added another layer of complexity: whilst my programme only creates placeholders when mentioned by the user, this package required complete generational information (for instance, all people who have a parent must have both a father and mother).
- **Generation attribute approach:** I tried assigning a "generation" attribute where the first person added to the graph would have generation 0, and all following nodes would have their generation calculated based on their relationship to the first person. However, several issues arose: the first person might not actually have family whilst the rest do; it placed aunts/uncles and parents in the same generation, requiring additional processing; there could be multiple distinct families in the chat; and distinct families could later merge. Manually hardcoding these edge cases proved too difficult.
- **LLM-generated hierarchical formatting:** I attempted to have the chatbot generate a hierarchical family tree by reformatting its response when users asked "can you give me a family tree of [person's name]?" However, proper reformatting required extensive background information, which would need complex prompting.

Given these challenges, I opted for a non-hierarchical family tree for this project, essentially a relationship graph rather than a traditional hierarchical tree. This remains a key area for future development.

## Remaining issues

- **Random shutdown issue:** When a session has been open for more than 7 to 8 minutes, the programme partially breaks (it appears as though pixels are broken at the edge of the chat UI) and performance decreases. While this could be a problem with my laptop or some other aspect of the code construction, I plan to investigate further.
- **Placeholder and conflict detection issue:** While it works most of the time, the placeholder sometimes fails when used alongside conflict detection. Since this occurs intermittently, I would like to investigate further to pinpoint the specific condition where the error occurs.

## Future plans

*Plans at the time of writing.*

- **Finding an efficient prompt size:** While I didn't want to hardcode all possible family relationships and attributes, I also wanted to avoid long prompts due to computational cost and speed concerns. My initial approach to response generation was to use NER to identify relevant nodes whenever a user asked a question, then examine the edges. By gathering relevant nodes and edges to create context, the chatbot would generate a response. However, this approach didn't work well: both accuracy and computational efficiency were poor. Balancing prompt length while effectively utilising the graph's structure will be my next goal.
- **Visualising nodes and edges used for chat responses:** This idea stemmed from the arXiv paper "[AGENTiGraph: An Interactive Knowledge Graph Platform for LLM-based Chatbots Utilizing Private Data](https://arxiv.org/abs/2410.11531)." While using a graph helps generate responses, creating an interactive visualisation provides users with more information and credibility. Based on this idea, I thought that displaying the edges and nodes used to generate each chat response alongside the response itself could add credibility to the answer and make users more engaged.
- **Creating a hierarchical family tree:** While all my previous attempts have failed, I still want to resolve this issue. My current plan is to train a model by providing examples of hierarchical family trees and their corresponding family relations, then apply that separate programme to this project.

## References

Materials I consulted while building KinGraph. The list is not exhaustive and is grouped by source type rather than order of use.

### Research papers

- [AGENTiGraph: An Interactive Knowledge Graph Platform for LLM-based Chatbots Utilizing Private Data](https://arxiv.org/abs/2410.11531)  
  <span class="small">Zhao et al. · 2024</span>
- [Relational Memory Augmented Language Models](https://arxiv.org/abs/2201.09680)  
  <span class="small">Liu, Yogatama, and Blunsom · 2022</span>

### Technical documentation

- [NetworkX · Graph](https://networkx.org/documentation/stable/reference/classes/graph.html#networkx.Graph)
- [LangChain · Models](https://docs.langchain.com/oss/python/langchain/models)
- [LangChain · Streaming](https://docs.langchain.com/oss/python/langchain/streaming)
- [OpenAI · Moderation](https://platform.openai.com/docs/guides/moderation)
- [Parlant · Custom frontend](https://www.parlant.io/docs/production/custom-frontend/)

### Open-source projects & code examples

- [AGENTiGraph](https://github.com/SinketsuZao/AGENTiGraph/tree/main)
- [GFM-RAG](https://github.com/RManLuo/gfm-rag)
- [AutoSchemaKG](https://github.com/HKUST-KnowComp/AutoSchemaKG/tree/main)
- [Graph Chatbot](https://github.com/asarm/graph_chatbot)
- [jvelezmagic · GitHub Gist](https://gist.github.com/jvelezmagic/f3653cc2ddab1c91e86751c8b423a1b6)
- [Chat Bubble](https://github.com/dmitrizzle/chat-bubble)
- [Cute Notes](https://github.com/Emmyme/cute-notes)
- [Medical Image Classifier](https://github.com/tamara-glazer/med-image-classifier)

### Tutorials & notes

- [Flask introduction](https://python-adv-web-apps.readthedocs.io/en/latest/flask.html)
- [Flask templates](https://python-adv-web-apps.readthedocs.io/en/latest/flask3.html)
- [Flask app routing](https://www.geeksforgeeks.org/python/flask-app-routing/)
- [Resolving the Flask port 5000 conflict](https://medium.com/preprintblog/how-to-solve-port-5000-is-in-use-by-another-program-when-debug-python-flask-code-e1733314a77e)
- [LLM moderation classifier with the OpenAI Moderation API](https://blog1.neuralengineer.org/llm-moderation-classifer-openai-moderation-api-fdb124c4536a)
- [Naver blog · hyunniy](https://blog.naver.com/hyunniy/223150373150)
