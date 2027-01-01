---
lead: The person who will most need to redo your calculation is you, six months from now, with a reviewer waiting. That person remembers nothing. Everything in this chapter is a favour to them.
- organize a folder that explains itself
- use git with five commands
- publish data with a DOI
- write what another person needs to redo it
---
## The size of the problem

In 2016 the journal *Nature* asked about 1500 scientists whether they had ever tried, without success, to repeat an experiment. Most said yes [@baker2016]. In computing it should be easy: the computer has no bad days. It is not, because the paper says "we used PBE", and does not give the version, the pseudopotential, the mesh and the file.

## A folder that explains itself

These rules come from two short guides, written by people who have already lost data [@sandve2013; @wilson2017]:

```
ribbons/
README.md         the question, who did it, how to redo it
data/raw/         what the program gave, never edited
data/clean/       tables made by the scripts
scripts/          01_calculate, 02_tabulate, 03_figures
figures/          generated, never touched up by hand
text/
```

1. **Raw data are sacred.** No program writes over them.
2. **Every number in the paper comes from a script.** No copying from the screen to a spreadsheet.
3. **Names that sort themselves:** `2026-12-31_agnr13_e+02.csv`, and not `final_this_time2.csv`.
4. **Used random numbers? Keep the seed.**

## The notebook

A text file, one entry per day, four lines: what I tried, what I expected, what came out, what I will do tomorrow. The second line is the most important. Written before, it turns a strange number into a discovery or an error. Written after, it is worth nothing.

## Git in five commands

**Git** keeps photographs of your folder, with a date and a note. You can go back to any of them.

```
git init                              # once, in the folder
git add scripts README.md             # what goes in the photo
git commit -m "mesh 12 converged"     # takes the photo
git log --oneline                     # lists the photos
git push                              # sends a copy to GitHub
# only the first time, before the push: link the folder to the repository made on the site
git remote add origin URL && git push -u origin HEAD
```

One photo per idea, with a note that says **why**. Huge files stay out, in a data repository. Passwords and keys never go in: what went to GitHub once must be treated as public.

## Publishing the data

In 2016, a large group summed up what data need to be useful to others: to be **findable**, **accessible**, **interoperable** and **reusable**. The initials give FAIR [@wilkinson2016]. In practice:

:::steps From the repository to the DOI
1. Choose open formats: CSV, JSON, CIF, text.
? A file that opens only in a paid program dies with it.
2. Write in the README what each column is, with its unit.
? "gap" in eV? direct or the smallest? at which k?
3. Add a licence.
? Without it, nobody may reuse it, even if you want them to.
4. Deposit in **Zenodo** and cite the DOI in the paper.
? It is kept by CERN, free, takes 50 GB per record, and a published file no longer changes: a correction becomes a new version [@zenodo].
:::

:::vello The project file is the method
In the IDE, **Project > Save as YAML** keeps structure, model, mesh and studies in a text of a few lines. Put that file in the repository and cite the version shown in **Help**. Whoever opens the file redoes your calculation with one button. VelloScript programs go along, in the scripts folder [@vellotb].
:::

## The methods section that works

A simple test: can a colleague redo the first point of the plot with only what is written? For DFT this asks for program and version, functional, pseudopotential with file name, cutoff, mesh, smearing with its width, force criterion, cell and vacuum. For tight binding: orbitals, parameters with their source, range, law with distance, what was neglected.

## Exercises

1. Open a folder of yours from a year ago. Could you redo the main figure today? What is missing?
2. Ask a colleague to redo your first calculation with only the README. Write down each question they ask.

## Test what stayed

:::quiz
? You found a wrong value in raw data. What do you do?
- Correct it in the file | Nobody will know there was a correction.
+ Leave the file, and exclude the point in the script, with a comment saying why | Right.
- Delete the file | Never.
? "Data are available on request from the authors." Is this reproducible?
- Yes, one only has to ask | Authors change e-mail, job and subject.
+ Hardly: a DOI does not depend on anyone answering | Exactly.
- Only in experiments | It holds for calculations too.
? Which commit note helps most?
- "changes" | Which?
- "final version" | It will not be.
+ "vacuum from 10 to 15 Å: gap changed 4 meV" | Yes. What, why and how much.
:::
