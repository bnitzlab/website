# Dynamic attention-based highlighting

---
demo: https://bnitzlab.github.io/dynamic-ab-highlighting/
---

We usually highlight text to signal \"this matters\". Single-colour highlighting represents a minimal notation that allows a reader to distinguish important from unimportant content.

<figure style="width: min(244px, 92%); padding: 7px; border: 1px solid #000;">
  <img src="../media/dynamikoa-static.png" width="304" height="348" alt="Two passages highlighted in yellow on the first page of Reasoning Beyond Language.">
</figure>

But importance is not an absolute concept. A highlighted portion of text might be essential to understanding one sentence and irrelevant to understanding another. Importance is relative and context-dependent. And highlighting should be too.

[Attention](https://youtu.be/eMlx5fFNoYc) is the mechanism that allows a large language model (LLM) to weigh and combine information from preceding tokens to predict what's likely to come next. According to [Andrej Karpathy](https://youtu.be/9uw3F6rndnA), attention is the most revolutionary technique in the history of AI.

So, can we borrow the attention of an LLM to guide the attention of a human reader? More concretely, can we rely on the attention of an LLM to build a dynamic highlighting system?

Consider a scientific paper. With a dynamic highlighting system, you select a passage $x$ and the paragraph most relevant to $x$ gets highlighted. Dynamic highlighting indicates \"this paragraph matters for the passage you've selected\".

<figure style="width: min(396px, 92%); padding: 7px; border: 1px solid #000;">
  <img src="../media/dynamikoa-dynamic.gif" width="510" height="484" alt="Selecting different phrases in green in Attention Is All You Need changes which earlier paragraph is highlighted in yellow.">
</figure>

You can [try dynamic attention-based highlighting](https://bnitzlab.github.io/dynamic-ab-highlighting/) applied to the foundational paper \"Attention Is All You Need\". Select a passage (dark green) and find out which earlier paragraph (yellow) is most relevant to the passage you've selected.

OK, but how does this work? And, more importantly, how do we know that it even works? It's entirely possible that LLM attention is unrelated to the human notion of relevance.

Evaluating the performance of a dynamic highlighting system is not trivial. Manual annotation of passage–paragraph pairs is difficult to scale and prone to human error or subjective judgement. A clever hack is to use the paper's internal cross-references to obtain training and evaluation labels at scale.

Take, for example, the passage \"By Lemma 2.2, all the operators in the definition of $A_{\lambda}$ are continuous.\" We can assume that the paragraph stating Lemma 2.2 is the most relevant to understanding the chosen passage. We record this paragraph as the ground truth $P^*$.

We then remove the citation, adjust the capitalisation and leave everything else intact to obtain the masked passage \"All the operators in the definition of $A_{\lambda}$ are continuous.\" We want a dynamic highlighting system that, given the masked passage, assigns the highest score to paragraph $P^*$.

So, how does the dynamic highlighting system work under the hood?

A short intro to attention first. We consider a generic LLM with $L$ multi-head attention layers, each with $H$ attention heads. For a given layer–head pair $h$, the attention weight assigned by token $t_i$ to token $t_j$ is given by

$$
A_{ij}^{(h)} =
\frac{\exp(q_i \cdot k_j / \sqrt{d})}
{\sum_{t=0}^{i} \exp(q_i \cdot k_t / \sqrt{d})},
\qquad 0 \le j \le i
$$

Here, $q_i$ is the query vector for token $t_i$, $k_j$ is the key vector for token $t_j$ and $d$ is the dimension of the query and key vectors.

Now let's go back to the dynamic highlighting task. Let $T$ be the set of tokens comprising the selected passage and $P_r$ be the set of tokens comprising a candidate paragraph[^1]. For each layer–head pair $h$, we compute the average attention that tokens in the selected passage assign to tokens in the candidate paragraph.

$$
x_h(T,P_r)=\frac{1}{|T||P_r|}\sum_{i\in T}\sum_{j\in P_r} A_{ij}^{(h)}
$$

Finally, we train a logistic regression model that, given $T$ and $P_r$, uses the attention scores $x_h(T,P_r)$ for each head $h$ to compute the likelihood of $P_r$ being the most relevant paragraph for the chosen passage $T$.

$$
S(T,P_r)=\sigma\left(b+\sum_h\beta_h x_h(T,P_r)\right)
$$

Here, $\sigma$ is the sigmoid function, each $\beta_h$ is a learned weight and $b$ is the intercept.

We consider nine open LLMs from three families: Qwen, Gemma and Ministral. We train the regression on 6,000 masked passages, assigning the label 1 to the cited paragraph and 0 to every other candidate paragraph. We then evaluate the model on 2,000 masked passages. The evaluation covers 862 papers unseen during training, across five mathematical and computer science disciplines.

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

The results show that the logistic regression over the attention weights of Ministral 3 14B correctly identifies the cited paragraph starting from the masked passage 70% of the time, beating the same logistic regression built on top of the attention weights of other LLMs from the Qwen and Gemma families. In general, models from the Ministral family outperform their similarly sized counterparts from Qwen and Gemma.

Additionally, we consider four baselines:

- Uniform random selection from all earlier paragraphs.
- The paragraph immediately before the one containing the masked passage.
- A search algorithm based on [BM25](https://www.staff.city.ac.uk/~sbrp622/papers/foundations_bm25_review.pdf).
- An LLM (Claude Haiku 5.5) tasked with finding the most relevant earlier paragraph for understanding the masked passage[^2].

All four baselines perform worse than each of the nine attention-based systems.

| Baseline | Accuracy |
|:---|:---|
| Uniform random | 2.55% |
| Previous paragraph | 6.70% |
| BM25 | 24.00% |
| Claude Haiku 5.5 | 38.75% |
| Attention-based (best) | **70.30%** |

The 70.30% result becomes more impressive considering that the model has to choose among 48 earlier paragraphs on average.

The amusing aspect of this result is that the attention-based dynamic highlighting system relies solely on information already computed during token prefill and doesn't generate any output tokens. Yet it performs better on this task than an LLM that actually generates tokens to answer the question.

The evaluation establishes that attention captures relationships between passages that authors explicitly acknowledge. Whether these relationships match what a human reader would find relevant or improve reading comprehension remains an open question. I invite you to try the system and let me know.

Further details on the experimental methodology and its results can be found on [GitHub](https://github.com/bnitzlab/dynamic-ab-highlighting).

The [deployed demo](https://bnitzlab.github.io/dynamic-ab-highlighting/) provides dynamic highlighting using precomputed attention scores from Ministral 3 8B. A running GPU is required to compute the highlights on the fly.

The inspiration for dynamic attention-based highlighting comes from Dario Cline’s [Attention-View](https://github.com/IIDCII/Attention-View). More specifically, when he presented his project at the SoTA × ARIA hackathon in London in March 2026, someone from the audience suggested that it could be used as a reading aid.

Traditional single-colour highlighting assigns importance to a passage. Dynamic highlighting expresses a relationship between two passages, [lifting a one-dimensional notation into a two-dimensional one](https://github.com/kai-qu/notation#themes).

[^1]: Since causal attention cannot look ahead, we only consider paragraphs that precede the one containing the selected passage $T$.

[^2]: While the logistic regression models were trained on 6,000 examples of citation recovery, Haiku was given no examples in the prompt. We also didn't tell Haiku that a citation was missing. We therefore can't attribute the difference in accuracy to the use of attention weights alone.
