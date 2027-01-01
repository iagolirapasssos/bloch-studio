---
lead: Has someone already done this? It is the cheapest question in research, and the most expensive when it is forgotten. Reading well is not reading everything. It is knowing in ten minutes whether a paper deserves a day.
- find what already exists, without paying
- read a paper in three passes
- follow a claim to its source
- keep what you read in a way that is still useful a year from now
---
## Where to look

| place | what for |
| --- | --- |
| arXiv, `cond-mat` | almost all solid-state physics, before the journal and for free |
| Google Scholar | to start, and to see who cited a paper |
| OpenAlex | an open catalogue, which a program can query |
| CAPES Journal Portal (Brazil) | reading paid journals, with an affiliation to a Brazilian institution |

OpenAlex is free, with data in the public domain [@openalex]. The references of this book were checked in it or in the DOI registry.

:::steps A search that ends
1. Start with a recent **review** of the subject.
? It gives you the vocabulary. Without the right words, the search returns junk.
2. Choose three central papers. Read whom they cite, and who cites them.
? Backwards is the origin; forwards, what happened next.
3. Search again with the synonyms: *strain*, *deformation*, *stretching*.
? The same phenomenon has a name in each community.
4. Stop when new searches bring only papers that you already know.
? Write down the date and the words used. This goes in the paper.
:::

## Three passes

S. Keshav described in two pages the method that many people use [@keshav2007]:

1. **Five to ten minutes.** Title, abstract, introduction, section headings, figures, conclusion. At the end, answer: what is it about? is it new? does it look right? is it useful to me? Most papers stop here.
2. **Up to an hour.** Read with a pencil, without going into the proofs. Look at each figure: do the axes have names? are there error bars? Mark the references that you have not read.
3. **Four or five hours, for a beginner.** Redo the work in your head, or on the computer. What would **you** do in their place? Each difference is an idea of theirs that you did not have, or an error.

:::idea Read the figures first
In solid-state physics, a good paper can be understood from its figures and captions. Cover the text and try to tell the story with them alone. What is missing is what you will look for in the text.
:::

## Following to the source

In 2009, Steven Greenberg mapped how a medical claim became a "fact". Papers cited reviews, which cited papers, and the few works that contradicted it were hardly cited. The authority came from the network of citations, and not from the data [@greenberg2009]. In physics the same happens with parameters: a value copied twenty times was not measured twenty times.

**Rule: never cite what you have not opened.** And, if you only read the abstract, tell yourself so. That is what the badges in the sources of this book do.

:::care AI invents references
In a 2023 test with 636 citations written by ChatGPT, 55% of those by GPT-3.5 and 18% of those by GPT-4 did not exist. Among those that existed, 43% and 24% had serious errors [@walters2023]. Models have improved, and the habit still holds: open the DOI of every reference that you did not find with your own hands. One that does not exist destroys trust in all the others.
:::

## Keeping

Use a reference manager, such as **Zotero**, which is open, from the **first** paper. And write a five-line card for each one that got past the first reading:

- their question, in your words
- the method, in one line
- the result, with number and unit
- what you did not understand or did not believe
- what this is for in **your** work

With twenty cards, the introduction of your paper is almost ready.

## Exercises

1. Take a paper from the chapter {ch:two-d}, open it on arXiv and do only the first pass, with a clock. Write the four answers.
2. Choose a number from this book, follow the citation and say whether it is there. If it is not, [tell us](https://github.com/iagolirapasssos/bloch-studio/issues).

## Test what stayed

:::quiz
? You found 80 papers on your subject. Where do you start?
- Read the first, from the first to the last line | In two weeks you will have read five.
+ Ten minutes on each, and choose five | Right.
- Ask an AI for a summary of all of them and cite them | You would be citing what you did not open.
? Ten papers give the same value of a parameter. How many measurements are there?
- Ten | Only if each one measured.
+ Unknown until you follow the citations | Exactly. It may be one.
- None | Someone started from somewhere.
? When is the search over?
+ When new words bring only known papers | Yes.
- When you get tired | It is tempting.
- Never | Then the research never begins.
:::
