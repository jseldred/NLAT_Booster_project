# Coverage: what the wiki holds and what it leaves out

The wiki does not hold every page of every document in `references/`. This
page lists what was read in full, what was shortened, and what was left out,
with PDF page numbers, so that a missing number can be looked up in a few
pages of the original instead of the whole document.

PDF page numbers are the ones `pdftotext -f` and the Read tool use.

## Pages read per document

| document | PDF pages | read | left out |
|---|---|---|---|
| `JPARC TDR.pdf` | 822 | 564 | 258 |
| `PIP2_CDR.pdf` | 257 | 96 | 161 |
| `Main_Injector_1994.pdf` | 623 | 554 | 69 |
| `ProtonDriver2_2002.pdf` | 234 | 230 | 4 |
| `MADX_Users_Guide.pdf` | 291 | 191 | 100 |
| all other files in `references/` | all | all | none |

## Left out completely

### `JPARC TDR.pdf` (PDF page = printed page + 32)

The full table of contents, with printed and PDF page of all 406 entries, is
in `sources/jparc_tdr/01_ch1_overview_and_contents.md`.

| PDF pages | section | content |
|---|---|---|
| 55-63 | 2.1.1 | linac fundamental design |
| 64-74 | 2.1.2 | ion source, LEBT, RFQ beam dynamics |
| 75-91 | 2.1.3 | MEBT1 (chopper, buncher), DTL, SDTL |
| 92-101 | 2.1.4 | MEBT2, ACS |
| 102-110 | 2.1.5 | beam transport from the linac to the 3 GeV ring (L3BT): layout, collimation, debuncher, space-charge simulation |
| 111-117 | 2.1.6 | superconducting linac, MEBT-3 |
| 298-309 | 3.1.1 | ion source hardware |
| 310-372 | 3.1.2 | LEBT, RFQ, MEBT1, DTL, SDTL, ACS structures and their magnets |
| 373-409 | 3.1.3 | linac RF power source (klystrons) |
| 410-416 | 3.1.4 | linac vacuum |
| 417-427 | 3.1.5 | linac beam instrumentation |
| 614-627 | 5 | control system |
| 628-634 | 6 | timing system (timing chart of each accelerator) |
| 635-647 | 7.1 | linac building, cooling water, electricity |
| 648-653 | 7.2 | RCS building and utilities |
| 654-657 | 7.3 | main ring buildings and utilities |
| 658-674 | 8 | radiation safety: beam loss assumptions, bulk shielding of linac, RCS and main ring tunnels, air and water activation |
| 675-678 | 9 | schedule and commissioning strategy |

### `PIP2_CDR.pdf` (PDF page = printed page)

The table of contents is in `sources/pip2_cdr/01_ch1-2.1_goals_linac.md`.

| PDF pages | section | content |
|---|---|---|
| 92-177 | 3.1 | superconducting linac: ion source, RFQ, cavities, cryomodules, RF power |
| 183-192 | 3.4 | cryogenics |
| 193-205 | 3.5 | instrumentation |
| 206-208 | 3.6 | controls |
| 209-216 | 3.7 | radiation safety and shielding design |
| 217-222 | 3.8 | machine protection system |
| 223-257 | 4 | siting and conventional facilities, site power, fluids |

### `Main_Injector_1994.pdf` (page offset varies by chapter; see the header of each page in `sources/main_injector_1994/`)

| PDF pages | section | content |
|---|---|---|
| 372-385 | 3.7 (WBS 1.1.9) | controls |
| 386-402 | 3.8 (WBS 1.1.10) | safety system |
| 431-444 | 3.10 (WBS 1.1.13) | installation |
| 482-505 | appendices | integrated and summary schedules, budget data sheets |

### `ProtonDriver2_2002.pdf`

| PDF pages | section | content |
|---|---|---|
| 227-230 | Appendix 1 | cost estimates |

### `MADX_Users_Guide.pdf` (PDF page = printed page + 2)

MAD-X User's Guide, version 5.08.01. The table of all 40 chapters with
printed and PDF pages is in
`sources/madx_users_guide/01_contents_ch01-02_conventions_command_format.md`.
The chapters left out are not needed to write and check a linear lattice
for a proton ring.

| PDF pages | chapter | content |
|---|---|---|
| 116-118 | 16, 17 | conversion to SixTrack, SXF file format |
| 157-158 | 22 | EMIT, equilibrium emittances (electron rings) |
| 191-201 | 27-30 | TAPER, SODD, Touschek lifetime, intra-beam scattering |
| 202-266 | 31-36 | particle tracking (TRACK, including the space-charge kick) and all PTC commands (Part V) |
| 274-291 | 40, index | contributors, change log, index |

## Read but shortened

All numbers and tables were kept unless stated; the prose was compressed.

| document | PDF pages | section | wiki page under `sources/` | what is shortened |
|---|---|---|---|---|
| `JPARC TDR.pdf` | 214-231 | 2.2.6, 2.2.7 beam transport from the RCS | `jparc_tdr/04_...` | prose |
| `JPARC TDR.pdf` | 268-272 | 2.3.5 slow extraction | `jparc_tdr/06_...` | prose |
| `JPARC TDR.pdf` | 291-297 | 2.3.8.2 secondary electron yield measurements | `jparc_tdr/06_...` | reduced to one summary table |
| `JPARC TDR.pdf` | 496-522 | 3.2.5, 3.2.6 beam transport components | `jparc_tdr/09_...` | prose; magnet tables are complete |
| `JPARC TDR.pdf` | 561-574 | 3.3.3, 3.3.4 main ring vacuum and instrumentation | `jparc_tdr/10_...` | prose |
| `JPARC TDR.pdf` | 596-601 | 4.1 linac tunnel | `jparc_tdr/11_...` | text only; drawings illegible |
| `JPARC TDR.pdf` | 679-736 | 10.1 linac parameter tables | `jparc_tdr/12_...` | one line per table; only the beam delivered to the RCS is complete |
| `PIP2_CDR.pdf` | 9-44 | 2.1 800 MeV linac | `pip2_cdr/01_...` | cavity and cryomodule prose; tables and the delivered beam are complete |
| `PIP2_CDR.pdf` | 81-91 | 2.4 Recycler and Main Injector | `pip2_cdr/03_...` | prose |
| `ProtonDriver2_2002.pdf` | 109-122, 134-141 | Ch. 8 linac, Ch. 9 transport lines, Ch. 11 ES&H | `protondriver2_2002/04_...` | prose |
| `Syphers_Eldred_RCS_Design.pdf` | 4-31, 41-51 | I Motivation (science), II upgrade path, III PIP-II linac, V Main Injector operations | `syphers_eldred_rcs_design.md` | prose; tables and numbers kept. Sec. IV (RCS, p. 32-40) is complete |
| `MADX_Users_Guide.pdf` | 83-85, 89-94, 96-100, 103 | 11.9, 11.10, 11.14-11.18, 11.22, 11.23, 11.30: solenoid, elliptic nonlinear lens, travelling-wave cavity, RF multipole, crab cavity, AC dipole, electrostatic separator, beam-beam, wire, SixTrack marker | `madx_users_guide/03_...` | syntax and attributes only; no examples, figures or the elliptic-lens equations |
| `ProtonDriver2_2002.pdf` | 197-226 | Ch. 19-21 Main Injector radiation, technical systems, beamlines | `protondriver2_2002/06_...` | prose |
| `Main_Injector_1994.pdf` | 445-481 | Ch. 4 civil construction | `main_injector_1994/11_...` | complete for enclosure cross-sections, aisle, alcoves, hatches, shielding, the 8 GeV line connection to the Booster enclosure; site work, utilities, permits and building architecture summarized |
| `Main_Injector_1994.pdf` | 546-623 | construction drawings | `main_injector_1994/11_...` | the 18 drawings with enclosure cross-sections or component placement transcribed with dimensions (incl. AS-9, AS-16 of the existing Booster enclosure, pp. 562, 569); the rest listed by page and title |
| `Main_Injector_1994.pdf` | 506-543 | appendix lattice files (MAD 8.17 output) | `main_injector_1994/12_...` | element-by-element tables not transcribed; ring summary, one arc cell, one dispersion suppressor, straights, extrema and 8 GeV line end optics kept. No MAD input is printed |

## Read but not recoverable from the scan

- `JPARC TDR.pdf` p. 797-820: plan-view drawings of the main ring; element
  labels and dimensions are illegible.
- `JPARC TDR.pdf` p. 232-254: element labels in the main ring lattice
  drawings are illegible; sequences and lengths were read from the drawings
  and are approximate.
- `BAR_RF_Booster_Tunnel.pptx`: the slides could not be rendered (no
  converter installed). Text, tables and embedded images were read; the
  position of labels on the slides is approximate.
- `Main_Injector_1994.pdf`: OCR of a scan; the text layer scrambles most
  tables, so values were read from page images. Small dimensions on several
  drawings (abort, Figs. 3.9-14, -17, -18; 8 GeV line layout, Fig. 3.2-14
  sheets 2-9) are illegible. The handbook mixes revisions (Aug 1994, Nov 1995,
  Dec 1996, Feb 1997); the 8 GeV line pages differ between revisions.
- `Kapin_Extraction.pdf` p. 11: small s-position labels are blurred (the
  downstream end of DMAGU03 reads 48.40, possibly 46.40). p. 26: most
  dimensions on the assembly drawing have no units or stated meaning.
- `Johnson_PIP2_Injection.pptx` slide 9: the picture is cropped on the slide;
  the hidden part was read and is marked as cropped out. The deck has no
  ORBUMP field values.
- Each page under `sources/` lists its own unreadable items under `## Caveats`.

## Figures

Figures are described in words and in numbers read off the plots. Those
numbers are marked `(read from figure, approx.)`. For a value that must be
exact, look at the original page.

## How to look something up in the originals

1. Check the tables above, and the table of contents in
   `sources/jparc_tdr/01_ch1_overview_and_contents.md` or
   `sources/pip2_cdr/01_ch1-2.1_goals_linac.md`, for the PDF pages.
2. Read only those pages:
   `pdftotext -layout -f <first> -l <last> "references/<file>" -`,
   or the Read tool with `pages: "<first>-<last>"` to see the page images.
   The text layer of `JPARC TDR.pdf` and of the 1971-1973 scans has errors in
   numbers; check a value against the page image.
3. Every fact in the wiki carries a PDF page, `(p. N)` in the source pages
   and `[<source page> p. N]` in the topic pages, so a single value can be
   checked on one page of the original.
4. If the looked-up material is needed again, add it with the `wiki-ingest`
   skill.
