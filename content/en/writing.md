---
lead: The paper is not a report of what you did. It is an argument to convince a tired and intelligent person that something is true. Writing is where you find out that there was still thinking to do.
- write in the order that works, which is not the reading order
- build a five-sentence abstract
- set up the file in LaTeX
- cut what does not serve
---
## Start at the end

George Whitesides, a Harvard chemist, teaches his group to write the outline of the paper at the **start** of the research, and not at the end [@whitesides2004]. An outline with the question, the figures that answer it and the gaps between them tells you which calculation to do tomorrow.

:::steps The order of writing
1. **One sentence.** What is known now that was not known?
? If you have two, perhaps they are two papers.
2. **The figures**, in the order of the story, with full captions.
? Three to five are enough for a first paper.
3. **Results.** One paragraph for each thing that the figure shows.
? Say what is seen, with a number, and only then what it means.
4. **Methods.** Copy from the notebook while you remember.
? The list is in {ch:reproducible}.
5. **Discussion**, and then **introduction**.
? Only now do you know what needs to be introduced.
6. **Abstract and title**, last.
? They are the most read parts. Spend a whole day on them.
:::

## Context, content, conclusion

Brett Mensh and Konrad Kording sum up the structure of anything well written in three beats: **context, content, conclusion**. It holds for the paper, for the section and for the paragraph [@mensh2017]. The first sentence says what it is about, the middle brings the new, and the last says what to take away.

The introduction has four possible paragraphs: why the subject matters; what is already known, with citations; **what is missing**; what this work does and what it found. Do not save the result for the end. It is not a detective novel.

:::check A five-sentence abstract
With the project of {ch:project}: **(1)** Narrow graphene ribbons have a gap that depends on the width. **(2)** It is known that the hoppings between neighbours explain the shape of the response to stretching; what is missing is to measure the error of the simplest model and find the smallest repair. **(3)** We calculate the gap of armchair ribbons of 12, 13 and 14 rows between −8% and +10% strain with a one-orbital tight binding. **(4)** The gap rises and falls in a zigzag, and, with edge bonds 12% stronger, the extremes fall within 1.6% strain of the values published with DFT. **(5)** The model serves to choose widths before an expensive calculation.
:::

## Sentences that bear weight

| instead of | write |
| --- | --- |
| "excellent agreement" | "largest difference of 0.07 eV" |
| "it is well known that" | the statement, with its source |
| "it was observed that the gap decreases" | "the gap decreases by 150 meV per 1%" |
| "for the first time" | nothing, or "we found no earlier work" |
| "proves that" | "is consistent with", "suggests" |

English is the language of papers, and your first version may be in your own language. Short sentences translate well and are easy to revise.

## The file

In physics, **LaTeX** is used. You write text with commands, and the program takes care of numbering, citations and formulas. The template of the American Physical Society is called REVTeX:

```
\documentclass[aps,prb,reprint]{revtex4-2}
\usepackage{graphicx}
\begin{document}
\title{Strain-driven gaps in armchair graphene nanoribbons}
\author{Your Name}
\affiliation{Your University, City, Country}
\begin{abstract} Five sentences. \end{abstract}
\maketitle
The gap closes near $\varepsilon = 6\%$ (Fig.~\ref{fig:gap}), against
7.3\% in density functional theory~\cite{sun2008}.
\begin{figure} \includegraphics[width=\columnwidth]{gap.pdf}
\caption{\label{fig:gap} Gap against strain.} \end{figure}
\bibliography{refs}
\end{document}
```

Zotero exports `refs.bib`. **Overleaf** compiles in the browser, with nothing to install.

:::vello A draft of the methods
The **Article** tab writes methods, equations, parameters, results and limits **from what was calculated**, in three languages, and exports in REVTeX with the figures and the references of the parameters. Use it as a checklist: if something is there and not in your text, you forgot it. The introduction, the discussion and the conclusions are yours: the program does not know why you asked the question [@vellotb].
:::

## Cutting

Wait two days. Print it. Read it aloud: where you stumble, the reader falls. For each paragraph, ask what is lost without it. Then ask someone from outside the subject to tell you the paper. What they tell is what is written, not what you meant.

## Exercises

1. Write the five sentences of the abstract of {ch:vellotb-paper}, without opening the original abstract. Then compare.
2. Fix: "The results clearly show a good agreement with the literature."

:::deep A way out for the second
"The gaps differ by at most 0.07 eV from those of Sun and coworkers, for the three widths." Who, how much, in which cases.
:::

## Test what stayed

:::quiz
? What is written first?
- The abstract | It sums up something that does not exist yet.
+ The central sentence and the figures | Right.
- The references | They come with the text.
? Where do you tell the main result for the first time?
+ In the title or the abstract | Exactly.
- In the conclusion, to create suspense | The reader has already left.
- In the supplementary material | Hardly anyone opens it.
? A beautiful paragraph does not help the argument. What do you do?
- Leave it, it took work | The work was yours; the attention is the reader's.
- Move it to the introduction | It gets in the way there too.
+ Cut it, and keep it in another file | Yes.
:::
