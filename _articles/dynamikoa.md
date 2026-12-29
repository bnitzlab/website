# Dynamic attention-based highlighting

We usually highlight text to signal "this matters". Single-colour highlighting represents a minimal, binary notation that allows a reader to distinguish important from un-important content.

[insert pic of an highlighting paper]

But importance is not an absolute concept. An highlighted portion of text might be essential to understanding one sentence and irrelevant to understanding another. Importance is relative and context-dependent. And so should be highlighting.

[Attention](https://youtu.be/eMlx5fFNoYc) is the mechanism that allows a large language model (LLM) to weigh and combine information from preceding tokens to predict what's likely to come next. Andre Karpathy [argues](https://youtu.be/9uw3F6rndnA) that attention is the most revolutionary technique in the history of AI. 

So, can we borrow the attention of an LLM to guide the attention of a human reader? More concretely, can we rely on the attention of an LLM to build a dynamic highlighting system?

Consider a scientific paper. A dynamic highlighting system works as follows: you choose a passage x and the paragraph that is the most relevant to understand passage x gets highlighted. Dynamic highlighting indicates "this paragraph matters for the passage you've selected".

[add gif of a dynamic highlighting paper]

You can [try dynamic attention-based highlighting](https://bnitzlab.github.io/dynamic-ab-highlighting/) applied to the scientific paper "Attention is All You Need". Select a passage (dark green) and find out what is the paragraph (yellow) that is mostly relevant for the passage you've selected.

Ok, but how does this work? And, more importantly, how do we know that it even work at all? It could be entirely possible that LLM attention is completely disjoined from the human notion of relevance. 

Evaluating the performance of a dynamic highlighting system is not trivial. Manual annotation of passage-paragraphs pairs is drammaticaly unscalable and likely subject to human errors. A clever hack is to use the paper's internal cross-references to obtain training and evaluation labels at scale. 

Take, as example, the passage "By Lemma 2.2, all the operators in the definition of $A_{\lambda}$ are continuous..". By looking at the paragraph that contains the definition of Lemma 2.2, we can infer that's the most relevant paragraph to understand the chosen passage. We record the paragraph defining Lemma 2.2 as the ground truth $P^*$. We then remove the citation, adjust capitalization and leave all other references intact to obtain the updated passage "All the operators in the definition of $A_{\lambda}$ are continuous..". Now the evaluation is simple: we want a dynamic highlighting system that, selected the masked passage, assigns the highest score to paragraph $P^*$.

So, how does the dynamic highlighting system work?

A short intro on attention. We consider a generic LLM with $L$ multi-attention layers such that each layer has $H$ attention heads. For a given layer and attention head pair $h \in \{L \times H\}$, the attention weight assigned by token $t_i$ to token $t_j$ is defined as follows:

$$
A_{ij}^{(h)} =  
\frac{\exp(q_i \cdot k_j / \sqrt{d})}  
{\sum_{t=0}^{i} \exp(q_i \cdot k_t / \sqrt{d})},  
\qquad 0 \le j \le i
$$

Where $q_i$ is the query of token $t_i$, $k_j$ is the query of token $t_j$ each visible token $t_j$ and $d$ is dimensions the key and query vectors.

Now let's go back to the dynamic highlighting task. Let $T$ be the set of tokens comprising the selected passage and $P_r$ be the set of tokens comprising a candidate paragraph. For each layer and attention head pair $h \in \{L \times H\}$, we compute the attention received by each token in the candidate paragraph.

$$
x_h(T,P_r)=\frac{1}{|T||P_r|}\sum_{i\in T}\sum_{j\in P_r} A_{ij}^{(h)}
$$

Finally, we train a linear regression model that, given $T$ and $P_r$, uses the attention scores $x_h(T,P_r)$ for each $h \in \{L \times H\}$ to compute the likelihood of $P_r$ being the most relevant paragraph for chosen passage $T$. 

$$
S(T,P_r)=\sigma\left(b+\sum_h\beta_h x_h(T,P_r)\right)
$$

Where $\sigma$ is the sigmoid function, $\beta_i$ are the learned weights and $b$ is the intercept.

We consider nine open LLMs from three families: Qwen, Gemma and Ministral. We train the regression on 6,000 masked passages, assigning label 1 to the cited paragraph and 0 to every other candidate paragraph. We then evaluate the results over 2,000 masked passages.

| Model | LR Average |
|:---|:---|
| Qwen3.5 0.8B | 43.35% |
| Qwen3.5 4B | 57.80% |
| Qwen3.8 27B | 65.35% |
| Gemma 4 E2B | 45.50% |
| Gemma 4 12B | 54.25% |
| Gemma 4 31B | 65.00% |
| Ministral 3 3B | 63.80% |
| Ministral 3 8B | 69.45% |
| Ministral 3 14B | **70.30%** | 

The results show that the logistic regression over the attention weights of Ministral 3 14B correctly identifies the cited paragraph 70% of the times beating the same logistic regression built on top of the attention weights of other LLMs from the Qwen family and Gemma family. In general, models from the Ministral family always beat their correspondent in size from Qwen and Gemma.

Additionally, we consider two baselines:

- An LLM (Claude Haiku 5.5) tasked to find the most relevant earlier to understand the provided (masked) passage.
- A search algoritm based on BM25.

Both the baseline system perform worse than any attention-based system.

| Baseline | Accuracy |
|---|---:|
| BM25 | 24.00% |
| Claude Haiku 5.5 | 38.75% |
| Attention-based (avg) | 59.42% | 
| Attention-based (best) | 70.30% |

The [deployed demo](https://bnitzlab.github.io/dynamic-ab-highlighting/) provides dynamic highlighting leveraging pre-computed attention scores from Ministral 3 8B. A running GPU is required to compute dynamic highlighting on-the-fly.

Do the trained logistic regression generalize beyond masked citations? This is still an open question and I invite you to try it and provide suggestions to obtain more diverse training labels.

The inspiration for dynamic attention-based highlighting comes from Dario Cline’s [Attention-View](https://github.com/IIDCII/Attention-View). More specifically, when he presented his project at the SoTA × ARIA hackathon in London in March 2026, someone from the audience suggested that it could be use as a reader-aid. 

Single-colour highlighting represents a minimal, binary notation that everyone is familiar with. Dynamic highlighting [lifts the notation from one-dimensional notation to two-dimensional](https://github.com/kai-qu/notation#themes) by adding dynamicity. 

The LLM remains frozen. Previous earlier attention. Future tokens get zero weight.

More details on the methodology and the results can be found on [github](). 





