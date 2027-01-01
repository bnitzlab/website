# Dynamic base notation

The numeral system is a perfect example of notation. It is a set of symbols (0, 1, 2, 3, 4, 5, 6, 7, 8, 9). There is a syntax, namely the rules that define how these symbols can be arranged and combined (ie. 10 comes after 9 and before 11). Perhaps more importantly, there is a semantic: human-defined conventions that define what these arrangements of symbols mean.

As much as our numeral system feels tied to nature, it is of paramount importance to not forget that this is a human invention, as with any notation. The numeral system that we use is represented via the Hindu-Arabic notation, which became popular in Europe from the 13th century superseeding the Roman notation. 

How and why the switch happened? Roman notation was effective for addition and subtraction, but cumbersome for multiplications and divisions. The revolution of the Hindu-Arabic numeral system lies in its positional nature. For example, in the number 42 we know that there are four tens because 4 is in the “tens” position. The principle of positional value made it possible to perform multiplications and divisions much more easily and represent any number via a set of just 10 symbols.

So why 10? 10 is the **base** of the Hindu-Arabic numeral system. Its choice was completely arbitrary. Any base would have worked equally fine. The consquence of this choice is that we deployed a natural perference towards multiplications and divisions that involve powers of 10. That's the reason why multiplying or dividing by 10 is easier than multiplying or dividing by 7.

The base-10 positional nature of the Hindu-Arabic numeral system is more evident when we look at an example. The number 42 can be decomposed in powers of 10 as follows:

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

Our system, being base 10, is optimized to multiplication and division by powers of 10. In practice, multiplying by $10^n$ simply shifts all digit $n$ places to the left, while dividing by $10^n$ shifts them $n$ places to the right.

George Ifrah, in his The Universal History of Numbers, [argues](https://www.ms.uky.edu/~sohum/ma330/files/Ifrah_numbers.pdf#page=368) that the Hindu-Arabic numeral system has reached "mathematical perfection" and "the only possible changes remaining could only affect the choice of the base and the graphical form of its core symbols".

But what if the choice of the base wasn't something we had to make once and for all? What if we could choose the base dynamically, depending on the problem at hand? 

Multiplying 42 by 7 feels harder than multiplying it by 10. But what if we could dynamically change from base 10 to base 7? 42 is equivalent to 60 expressed as base 7.

$$42_{10} = 60_{7}$$

We can decompose $60_{7}$ in powers of 7 as follows:

$$
\begin{aligned}
60_{7} &= 6\times7^1 + 0 \times 7^0 \\
\end{aligned}
$$

Now that the number is expressed as base-7, multiplication by 7 is just a shift left operation.

$$60_{7} \times 7 = 600_{7}$$

Now we can switch back to base-10 if we'd like to

$$600_{7} = 294_{10}$$

If have the feeling that I've been cheating, you are not completely wrong. Yes, multiplying 42 by 7 is easier when you can express 42 in base 7, but switching the base itself it's not an easy task.

Switching base is all about grouping. To find the base 7 representation of 42, think about craving out groups of powers of 7 out of 42. In this case you can extract 6 groups of $7^1$ units and you are left with 0 units therefore $60_{7}$.

An important rule is that, given a base, you can only use digits from 0 up to base minus 1. In the case of base 7, I can only use the digits $\{0,1,2,3,4,5,6\}$ to express a number. For example, 68 can be viewed as 9 groups of $7^1$ units with 5 spare units. But 7 groups of $7^1$ units are equivalent to a group of $7^2$ units. So we are left with 1 group of $7^2$ units, 2 groups of $7^1$ units and 5 spare units

$$68_{10} = 125_{7}$$

This [Youtube video](https://youtu.be/cfd2okhgXp4) does a good job in teaching how to switch base. My personal experience is that it gets easier after some exercise but still it is very hard to fully internalize the practice for an adult whose brain is hardwired into base-10 thinking.

[ADD PHOTO of my notes here]

But what if we could inoculate the intuition of dynamically switching base to our brain from the very beginning? What would be the best tool to teach kids how to naturally switch between different bases?

The core principle to learn how to switch base is to find different grouping criteria of the same underlying quantity.

In my experimenting, I found it helpful to work with stacks of cubes and reshaping the stacks when switching from a base to another.

[ADD PHOTO of my blocks here]

Perhaps a better tool would be a connect-4 like grid with removable dividers to allow to dynamically switch the grouping of the (same quantity) of discs. Here's a [virtual simulation](https://bnitzlab.github.io/math-connect-4/) of the tool that I have in mind. 

[ADD GIFS of the website and stuff]

Which bases should be taught? Prime bases for lack of a better word. Define them. These are called non-perfect powers

This rather theoretical experiment shows the brutal power of notation. The switch from Roman notation to Hindu-Arabic numeral system allowed to carry out operations which previously had been uncoincivable opening up the path that led to the developement of mathematics science and tech (George Ifrah). This notation has be so successfull that it literally shaped how we see and think about math that it is utterely impossible to figure math in our brain without relying on the notation that we use to describe it. History teaches us that notation is not a static concept but it can be evolved or improved. But chaning a notation is just so hard and there's so much resistance against it that there might be a new scinetific revolution ahead of us that is hindered by the resistance to adopt a new notation.

A revolution might be ahead just unreachable given the notation that we are using.

It might be too late for us adults, better to hope for kids. 

Brett Victor
> I don't hate math per se; I hate its current representations. Have you ever tried multiplying Roman numerals? It's incredibly, ridiculously difficult. That's why, before the 14th century, everyone thought that multiplication was an incredibly difficult concept, and only for the mathematical elite. Then Arabic numerals came along, with their nice place values, and we discovered that even seven-year-olds can handle multiplication just fine. There was nothing difficult about the concept of multiplication—the problem was that numbers, at the time, had a bad user interface.

It's a matter of representation, interface or notation. Often underrated concept as a discovery. 

---