# A better notation for Fully Homomorphic Encryption

> Disclaimer: you don't need to know what Fully Homomorphic Encryption (FHE) is to read this article. 

The notation I like most is the kind that can do the work on its own. As you write down a problem, the pieces click into place like Tetris blocks, and the solution unfolds naturally. 

The most elementary example is fractions. Solving for $\frac{7}{13} \times \frac{13}{9}$ is almost laughable. The 13s cancel out in a natural, inevitable way.

Lewis structures for chemistry work similarly. The notation lets you see each atom's valence electrons and intuitively combine them to form molecules. The Lewis Structure for the water molecule is formed using two single bonds, starting with the six valence electrons of the oxygen atom and the one valence electron of each hydrogen atom.

![Lewis structures for water, showing shared electron pairs and two oxygen–hydrogen bonds](../media/fhe-lewis-water.png)

*Figure 1. Lewis structures for water: shared electron pairs form two oxygen–hydrogen bonds. Screenshot from [How To Draw Lewis Structures](https://youtu.be/NFZtjSeT3XE).*

Another example comes from economics. Three firms each have $50k. Firm #1 owes Firm #2 $120k, Firm #2 owes Firm #3 $150k, and Firm #3 owes Firm #1 $80k. Draw an arrow for each debt, and you'll see the cycle of payments unfold. So you can subtract $80k from every arrow. One debt disappears, and the other two shrink to $40k and $70k.

![Three panels showing the original debts, cancellation of the debt cycle, and final balances after settlement](../media/fhe-debt-cycle.png)

*Figure 2. Clearing circular debts: cancel \$80k on each edge, then settle the remaining \$40k and \$70k debts. The firms end with balances of \$10k, \$20k, and \$120k, respectively.*

What do all these examples share in common? The notation anticipates what happens next. The components snap together in a deeply satisfying way, and the solution emerges organically from the signs themselves. No additional explanation is needed.

So, what about Fully Homomorphic Encryption then? FHE is a cryptographic scheme that lets you compute on encrypted data. FHE notation often comprises a set of APIs. That's often all you need to know to build applications using FHE.

![Definitions of the Gen, Enc, Eval, and Dec algorithms in the standard FHE interface](../media/fhe-algorithms.png)

*Figure 3. The standard FHE interface: key generation (Gen), encryption (Enc), evaluation (Eval), and decryption (Dec). Source: Armknecht et al., [A Guide to Fully Homomorphic Encryption](https://eprint.iacr.org/2015/1192.pdf).*

This is very unsatisfactory to me. This notation fails to capture the deep symmetry between the encryption and decryption algorithms. Furthermore, it doesn't convey the whole point of FHE: you can execute everyday functions on encrypted data. Can we do better?

If you are new to FHE, don't worry. I won't give a separate introduction to the topic. Instead, I'll introduce it in the context of the newly proposed notation. After all, notation, as a [tool of thought](https://www.eecg.utoronto.ca/~jzhu/csc326/readings/iverson.pdf), should make it easy to introduce the topic itself.

Here's my proposal for a better notation for FHE. 

The first step is the key generation algorithm. This produces a public key (for encryption) and a secret key (for decryption). 

$$\mathsf{Gen}() = \vee, \wedge$$

The first output is the public key (open). The second is the secret key (closed). 

The encryption function $\to$ requires a public key and a plaintext to generate a ciphertext.

$$\overset{\vee}{\to}(x) = \overset{\overset{\vee}{\to}}{x}$$

Any external party getting hold of the ciphertext $\overset{\overset{\vee}{\to}}{x}$ wouldn't learn any information about the message $m$. But they can still execute any function $f$ on top of the ciphertext such that the following property holds:

$$f(\,\overset{\vee}{\vec{x}}\,) = \overset{\vee}{\overrightarrow{f(x)}}$$

This is the core property of FHE. And I claim that this wasn't really well conveyed in the original notation.

Lastly, the decryption function $\gets$ requires a secret key and a ciphertext to recover the corresponding plaintext.

$$\overset{\wedge}{\gets}(\,\overset{\vee}{\overrightarrow{f(x)}}\,) = f(x)$$

The proposed notation better captures the underlying symmetry of FHE: decryption feels like an act of removal that restores the order of the plaintext domain we are accustomed to.

A sign that this notation works well is that two additional properties of FHE (that are not buried in natural language explanation) become evident:

- Executing a function on ciphertexts encrypted with two different public keys is not allowed

$$\overset{\vee_A}{\vec{x}} + \overset{\vee_B}{\vec{y}} \neq  \overset{\vee_A}{\overrightarrow{x+y}}$$

- Decryption only works using the secret key corresponding to the public key used for encryption

$$\overset{\wedge_B}{\gets}(\,\overset{\vee_A}{\overrightarrow{f(x)}}\,) \neq f(x)$$

<details>
<summary>Extension: multi-party FHE</summary>

FHE has further extensions such as [multi-party FHE](https://cs-people.bu.edu/tromer/papers/tfhe-mpc.pdf?utm_source=chatgpt.com) and [multi-key FHE](https://eprint.iacr.org/2013/094.pdf?utm_source=chatgpt.com). The notions of threshold and distribution are not well conveyed with traditional notation. Here's how I would rewrite the core algorithms of multi-party FHE using my proposed notation. The application to multi-key FHE is left as an exercise to the reader. 

Key generation requires specifying the threshold of parties needed to recover a plaintext from a ciphertext, then generating a single public key and a secret key for each party. The public key carries information about the threshold, while each secret key carries the tag of the party it is assigned to. 

$$\mathsf{Gen}(\frac{2}{3}) = \vee^{\frac{2}{3}}, \wedge_A, \wedge_B, \wedge_C$$

Encryption, as well as executing arbitrary functions on ciphertexts, works the same way as before. 

$$\overset{\vee^{\frac{2}{3}}}{\to}(x) = \overset{\overset{\vee^{\frac{2}{3}}}{\to}}{x}$$

$$f(\,\overset{\vee^{\frac{2}{3}}}{\vec{x}}\,) = \overset{\vee^{\frac{2}{3}}}{\overrightarrow{f(x)}}$$

The decryption is where the newly proposed notation shines, making it clear that the number of parties specified in the threshold must participate to recover the plaintext.

$$\overset{\wedge_A, \wedge_B}{\gets}(\,\overset{\vee^{\frac{2}{3}}}{\overrightarrow{f(x)}}\,) = f(x)$$

The unforced adaptation of the proposed notation to a more advanced primitive such as multi-party FHE should serve as evidence of its effectiveness in capturing the core of FHE.

</details>
