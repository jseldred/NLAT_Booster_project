# Instructions for ingesting one source into the LLM wiki

You are given one source document (PDF, PPTX, or MAD-X file), or a page range
of a large one, and the repository root `<REPO_ROOT>`. Your job is to write a
wiki page that replaces the original document. Nobody will open the original
again: many of the sources are scanned PDFs that are slow to read, so what you
do not write down is lost. The page is also the input from which the topic
pages of the wiki are written.
The readers are LLM agents that will design a replacement lattice for the
Fermilab Booster. Read `<REPO_ROOT>/master_prompt.txt` first: it lists the
design requirements the wiki has to serve.

Work autonomously. Do not ask questions. Do not commit to git. Write only
inside `<REPO_ROOT>/references_llm_wiki/`.

## 1. Read the source completely

- PDF: extract the text with `pdftotext -layout -f <first> -l <last> <file> -`.
  Then look at the pages themselves with the Read tool (`pages` parameter, at
  most 20 pages per call). The text layer breaks equations, tables and
  figures, so every page that has an equation, a table or a figure must be
  read as an image as well. For documents under 60 pages, read every page as
  an image.
- PPTX: extract slide text and notes (python-pptx, or unzip and read the
  XML), and convert to PDF or images to see drawings if a converter is
  available. If not, say so in the page.
- MAD-X: read the file in full.
- If you were given a page range, start at the first top-level section
  (chapter) heading inside the range and finish the top-level section that
  is in progress at the end of it, including its tables, figures and
  references, however far past the range they run. State the pages you
  actually covered in the front matter.
- Other agents run at the same time. Put rendered page images and other
  temporary files in a new subdirectory of the scratchpad that only you use.

## 2. Rules for content

- Record everything the source says that is technical: parameters, equations,
  derivations, design choices and the reasons given for them, lattice
  layouts, magnet and RF specifications, measured or simulated results,
  stated limits and problems, and the conclusions. Compress prose, never
  drop numbers.
- Every fact carries a page reference of the PDF file, written `(p. 12)`.
  Use PDF page numbers (the ones `pdftotext -f` uses), not the numbers
  printed on the page. If the two differ, state the offset once at the top.
- Write equations in LaTeX (`$...$`, `$$...$$`) with every symbol defined
  and units stated. Check each equation against the page image.
- Transcribe tables as markdown tables, complete, with units.
- For each figure: number, page, what is plotted (axes, units), and what it
  shows. The reader cannot see the figure, so give its content in numbers:
  values at the peaks, minima and end points of each curve, the order and
  approximate lengths of the elements in a lattice drawing, the dimensions
  written on an engineering drawing. Numbers read off a figure are marked
  `(read from figure, approx.)`. If a figure has no axis units, write
  `units not printed`. If you identify a curve or a region that the figure
  does not label, say that the identification is yours.
- If the source gives a lattice (element sequence, lengths, strengths, bend
  angles, cell structure), transcribe it completely, element by element.
- Keep the notation of the source, and state it (for example whether
  $\gamma_t$ is real or imaginary, the sign convention of the momentum
  compaction factor $\alpha_c$ or of the slip factor $\eta$).
- Do not add knowledge that is not in the source. If a comment of your own
  is needed, put it in a line that starts with `Note (not in source):`. This
  covers the definition or the units of a symbol that the source leaves
  undefined, and simple arithmetic on the source's numbers (unit conversion,
  $\alpha_c$ from $\gamma_t$, a consistency check), which is welcome.
- If something is unreadable or ambiguous, say so. Do not guess a value.
- Bibliographic data (authors with affiliation, year, report number, DOI,
  arXiv ID) only if it is printed in the document. Never reconstruct a citation from memory.
- Plain, direct language. No em dashes, no emojis, no filler.

## 3. Output

File: `<REPO_ROOT>/references_llm_wiki/sources/<slug>.md`, where `<slug>` is
the file name without extension, lower case, spaces replaced by `_`. For a
page range of a large document the orchestrator gives you the file name
(`sources/<slug>/<nn>_<chapter>.md`).

Template:

```markdown
---
title: <title as printed>
authors: <as printed>
year: <as printed, or unknown>
identifier: <report number / DOI / conference, as printed, or none>
source_file: references/<file name>
pages: <N, or first-last for a page range>
part: <for a page range: which chapters/sections of the document this is; else omit>
type: <paper | conference paper | review | design report | tutorial | slides | lattice file>
topics: [<3 to 8 keywords from the list in section 4>]
---

# <Title>

<One line giving the offset between PDF page numbers and printed page numbers.>

## Summary
<5 to 10 lines: what the document is, what it concludes.>

## Key numbers
<Table: quantity | value | units | context | page. All parameters a lattice
designer would want to look up.>

## Content
<Follows the section structure of the source, with the same headings.
This is the main part of the page and has no length limit.>

## Design recipes and rules
<Procedures, scaling laws and rules of thumb the source gives, written as
steps that a lattice designer can follow. Omit if the source has none.>

## Relevance to the Booster replacement design
<Go through the numbered requirements in master_prompt.txt. For each one the
source informs, say what it provides, with page references. State which
parts of the source do not apply (different energy, circumference, etc.).>

## Caveats
<Assumptions, limits of validity, known errors or unreadable parts.>

## References cited in the source
<Only those that matter for lattice design, copied as printed.>
```

## 4. Topic keywords

Use these in `topics:` so that topic pages can be built later. Add a new one
only if none fits.

`transition-energy`, `momentum-compaction`, `fmc-lattice` (lattices with
negative or adjustable momentum compaction, imaginary $\gamma_t$, whatever
name the source uses), `lattice-design`,
`lattice-optimization`, `rcs`, `existing-booster`, `magnets`,
`rf-acceleration`, `space-charge`, `injection`, `extraction`, `collimation`,
`beam-loss`, `instabilities`, `vacuum`, `tunnel-and-civil`, `apertures`,
`madx`, `pip-ii`, `j-parc`, `proton-driver`, `beam-parameters`

## 5. Return message

Return, in at most 15 lines: the path written, the number of lines, what the
source contributes to the design task, anything you could not read, and any
place where these instructions did not fit the source.
