# Dynamic base notation

The numeral system is a perfect example of notation. It is a set of symbols $\{0, 1, 2, 3, 4, 5, 6, 7, 8, 9\}$ with rules that define how these symbols can be arranged (ie. 10 comes after 9 and before 11) and what these arrangements mean.

As much as our numeral system feels tied to nature, it is of paramount importance to not forget that this is a human invention, as with any notation. The numeral system that we use is represented via the Hindu-Arabic notation, which became popular in Europe from the 13th century superseeding the Roman notation. 

How and why the switch happened? Roman notation was effective for addition and subtraction, but cumbersome for multiplications and divisions. The revolution of the Hindu-Arabic notation lies in its positional nature. For example, number 42 indicates that there are four tens because 4 is in the “tens” position. The principle of positional value made it possible to perform multiplications and divisions much more easily and represent any number via a set of just 10 symbols.

So why 10? 10 is the base of the Hindu-Arabic notation. Its choice was completely arbitrary. Any base would have worked equally fine. The consquence of this choice is that we deployed a perference towards multiplications and divisions that involve powers of 10. This choice is the reason why multiplying or dividing by 10 is easier than multiplying or dividing by 7.

Let's look at an example. The number 42 can be decomposed in powers of 10 as follows:

$$
\begin{aligned}
42 &= 4\times10^1+2\times10^0 \\
    &= 40+2
\end{aligned}
$$

Multiplying by 10 increases every exponent by one.

$$
\begin{aligned}
42 \times 10
&= (4\times10^1+2\times10^0)\times10 \\
&= 4\times10^2+2\times10^1 \\
&= 400+20 \\
&= 420
\end{aligned}
$$

Similarly, dividing it by 10 decreases every exponent by one.

$$
\begin{aligned}
42 \div 10
&= (4\times10^1+2\times10^0) \div {10} \\
&= 4\times10^0+2\times10^{-1} \\
&= 4+0.2 \\
&= 4.2
\end{aligned}
$$

A base 10 positional notation is optimized for multiplication and division by powers of 10. Multiplying by $10^n$ shifts all digit $n$ places to the left, while dividing by $10^n$ shifts them $n$ places to the right.

George Ifrah, in his The Universal History of Numbers, [argues](https://www.ms.uky.edu/~sohum/ma330/files/Ifrah_numbers.pdf#page=368) that the Hindu-Arabic numeral system has reached "mathematical perfection" and "the only possible changes remaining could only affect the choice of the base and the graphical form of its core symbols".

But what if the choice of the base wasn't something we had to make once and for all? What if we could choose the base dynamically, depending on the problem at hand? 

Multiplying 42 by 7 feels harder than multiplying it by 10. But what if we could dynamically change from base 10 to base 7? 

42 base 10 is equivalent 60 base 7.

$$42_{10} = 60_{7}$$

We can decompose $60_{7}$ in powers of 7 as follows:

$$
\begin{aligned}
60_{7} &= 6\times7^1 + 0 \times 7^0 \\
\end{aligned}
$$

Now that the number is expressed as base 7, multiplication by 7 is just a shift left operation.

$$60_{7} \times 7 = 600_{7}$$

Now we can switch back to base 10.

$$600_{7} = 294_{10}$$

If you feel like I've been cheating, you are not completely wrong. Yes, multiplying 42 by 7 is comically easy when you can express 42 in base 7, but switching the base itself it's not trivial.

Switching base is all about grouping. To find the base 7 representation of 42, think about craving out groups of powers of 7 out of 42. In this case you can extract 6 groups of $7$ units each and you are left with 0 units therefore $60_{7}$.

An important rule is that, given a base, you can only use digits from 0 up to base minus 1. In the case of base 7, you can only use the digits $\{0,1,2,3,4,5,6\}$. When it comes to grouping, it means that you can form at most 6 groups of powers of 7 unit each, before moving to the next power.

For example, take 68. We can crave out 9 groups of $7$ units with 5 spare units. But 7 groups of $7$ units are equivalent to a group of $49=7^2$ units. So we are left with 1 group of $49$ units, 2 groups of $7$ units and 5 spare units. 

$$68_{10} = 125_{7}$$

This [Youtube tutorial](https://youtu.be/cfd2okhgXp4) does a good job in teaching how to switch base. My personal experience is that it gets easier after some exercise but still it is very hard to fully internalize it being an adult whose brain is hardwired into base 10 thinking.

<figure>
  <img src="../media/dynamic-base-notes.webp" width="2000" height="1500" alt="Handwritten calculations converting numbers between bases on three scraps of paper.">
</figure>

But what if we could inoculate the intuition from the very beginning? What would be the best tool to teach kids to dynamically switch between bases?

In my experiments, I found it helpful to work with cubes each cube represents an unit. In the example I use the cubes to switch from 68 base 10 to 125 base 7. 

<figure style="position: relative;">
  <img src="../media/dynamic-base-blocks.webp" width="1620" height="2364" alt="68 in base ten becomes 125 in base seven. The same cubes form six tens and eight singles, then nine sevens and five singles, then a seven-by-seven square, two sevens and five singles.">
  <img src="../media/dynamic-base-annotations.svg" width="1620" height="2364" alt="" style="position: absolute; inset: 0; width: 100%; pointer-events: none; filter: drop-shadow(0 1px 1.5px #301b0b);">
</figure>

This method of representing numbers illustrate how it is all about finding different grouping criteria of the same underlying quantity

Perhaps a better tool would be a connect-4 like grid with removable dividers to allow an easier dynamical grouping of the same amount of discs. Here's a [virtual simulation](https://bnitzlab.github.io/math-connect-4/) of the tool that I have in mind. 

<figure style="position: relative;">
  <img src="../media/dynamic-base-grid.webp" width="1620" height="3096" alt="Six tens and eight singles make 68 discs. Eleven discs move to the tray during regrouping. The final grid shows a square of 49, two sevens and five singles, or 125 in base seven.">
  <img src="../media/dynamic-base-grid-annotations.svg" width="1620" height="3096" alt="" style="position: absolute; inset: 0; width: 100%; pointer-events: none;">
</figure>

I would love to see someone build a physical version of this tool and experiment with it in a classroom. Would kids develop an intuition for switching bases[^1]? Would they spontaneously choose the most convenient base depending on the problem at hand?

If you are interested in exploring these questions, please get in touch.

---

[^1]: An interesting question is "which bases should be taught?" The most necessary bases are the ones whose powers generate every other integers. Informally, you can think of these numbers as, to exponentiation, what prime numbers are to multiplication. More formally this set is known as [non-perfect powers](https://oeis.org/A007916) as the sequence begins as $2,3,5,6,7,10,11,12,13,14,15,17,\ldots$. The first six bases are probably enough to cover most of the ground.
