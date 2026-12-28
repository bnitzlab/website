# Dynamikoa: dynamic attention-based highlighting

We usually highlight text to signal "this matters". Single-colour highlighting represents a minimal, binary notation that allows a reader to distinguish important from un-important content.

But importance is not an absolute concept. An highlighted portion of text might be essential to understanding one sentence and irrelevant to understanding another. Importance is relative and context-dependent. 

[Attention](https://youtu.be/eMlx5fFNoYc) is the mechanism that allows a large language model (LLM) to weigh and combine information from preceding tokens to predict what's likely to come next. [Some might argue](https://youtu.be/9uw3F6rndnA) that Attention is the most revolutionary technique in the history of AI. 

So, can we borrow the attention of an LLM to guide the attention of a human reader? More concretely, can we rely on the attention of an LLM to build a dynamic highlighting system?

Consider a scientific paper. A dynamic highlighting system works as follows: you choose a passage x and the passage that is the most relevant to understand passage x gets highlighted. Dynamic highlighting indicates "this passage matters for the passage you've selected".

Dynamikoa reuses the attention of an LLM, specifically Ministral 3 14B, to perform dynamic attention-based highlighting.

You can [try Dynamikoa](https://bnitzlab.github.io/dynamikoa/) for the scientific paper "Attention is All You Need". Select a passage (dark green) and find out what is the paragraph (yellow) that is mostly relevant for the passage you've selected.

Ok, but how does this work? And, more importantly, how do we know that it even work at all? It could be entirely possible that LLM attention is completely disjoined from the human notion of relevance.

The first issue that I encountered is how to evaluate the performance of any chosen method. Manual annotation of papers is drammaticaly unscalable and likely subject to human errors. A clever hack is to use the paper's internal cross-references to obtain training and evaluation examples at scale.

The passage "By Lemma 2.2, all the operators in the definition of $A_{\lambda}$ are continuous..", tells us exactly which earlier paragraph the author cited. We record the paragraph containing Lemma 2.2 as the ground truth $P^*$. We then remove the citation, adjust capitalization and leave all other references intact to obtain "All the operators in the definition of $A_{\lambda}$ are continuous..". Now the evaluation is simple: we want a scoring method that, selected the masked passage $T$, assign the highest score to paragraph $P^*$.

> Description of the logistic regression based scoring system

We build a logistic regression scoring system that relies on two sub-scoring systems: top five and token coverage.

Consider a selected passage $T$, a candidate earlier paragraph $P_r$ and an LLM of $L$ attention layers and $H$ attention heads per layer.

For each layer and attention head pair $h \in \{L \times H\}$, top five takes the five largest attention weights from any token in $T$ to any token $P_r$ and average them to compute the paragraph score.

$$
S_{\mathrm{top5}}^{(h)}(T,P_r) = \frac{w_1 + w_2 + w_3 + w_4 + w_5}{5}
$$

But what if all five weights in Top Five come from the same token of $T$? Token coverage gives every token in $T$ an equal say.

For each layer and attention head pair $h \in \{L \times H\}$, and each token $t_i \in T$, let $M(t_i,P_r)$ be the largest attention weight from $t_i$ to any token in $P_r$. Divide this by the largest weight the same token assigns to any token across all earlier paragraphs to obtain the token score.

$$
C(t_i,P_r) = \frac{M(t_i,P_r)}{\max_{r'} M(t_i,P_{r'})}
$$

For a given $h$, selected passage $T$ and candidate paragraph $P_r$, token coverage score is the average sum of each token score.

$$
S_{\mathrm{coverage}}^{(h)}(T,P_r) = \frac{1}{|T|}\sum_{t_i \in T} C(t_i,P_r)
$$

Finally, we are ready to introduce the logistic regression scoring system. 

For each pair $(T,P_r)$, we now have $2LH$ scores, two for each attention head in each layer. For Ministral 3 14B, this amounts to $2 \times 40 \times 32 = 2,560$ scores.

We standardize each score using its mean and standard deviation across the training set. Logistic regression learns how much weight to assign to each standardized score $x_i$.

$$
S_{\mathrm{logistic}}(T,P_r) =
\sigma\left(b+\sum_{i=1}^{2LH}\beta_i x_i\right)
$$

Here, $\sigma$ is the sigmoid function, $\beta_i$ are the learned weights and $b$ is the intercept.

We train the regression on 6,000 masked passages, assigning label 1 to the cited paragraph and 0 to every other candidate paragraph. The LLM remains frozen.

We then evaluate the results over 2,000 masked passages. The results show that the logistic regression over Ministral 3 14B scoring method correctly identifies the cited paragraph 71.55% beating the same scoring method built on top of the attention weights of other LLMs from the Qwen family and Gemma family.

[add table]

Additionally, beating the LLM baseline (Claude Haiku 5.5 - 38.75% accuracy) and BM25 search algoritm (24.00% accuracy).

[add table]

More details on the methodology and the results can be found on [github](https://github.com/bnitzlab/dynamikoa/). 

Do these results generalize from masked citations to passages that readers naturally select? Is there a risk that the training overfitted for that type of paper cross references? This is still an open question.

And requirement to run it locally (no sampling but pre-fill is needed a GPU for that), see precomputed stuff for the demo. 

-> Aknoledgment to Dario. Dynamic highlighting is a new type of notation. Builds on the familiarity that people already have with the standard binary highlighting notation to add a dimension to that notation which is the dynamicity. 1D to 2D as requirement of good notation as mentioned by KAI in the repo.

In more formal terms:
- Conventional highlighting: \(H(x)\)
- Dynamic highlighting: \(H(x \mid y)\)
Where \(x\) is the highlighted paragragh and \(y\) is the selected passage.