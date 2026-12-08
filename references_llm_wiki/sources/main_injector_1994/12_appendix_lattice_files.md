---
title: The Fermilab Main Injector Technical Design Handbook, Appendix "Lattice Files"
authors: not printed in this part
year: computer printouts dated 9 September 1994 (ring) and 13 May 1994 (8 GeV line); the handbook is dated November 1995 elsewhere
identifier: none printed; ring files mi19_mad.twiss_425_415_elements.out and mi19_mad.survey_markers.out
source_file: references/Main_Injector_1994.pdf
pages: 506-545 (lattice appendix is pp. 506-543; pp. 544-545 are the first two civil drawings, G-1 and G-2)
part: Appendix "Lattice Files": MAD 8.17 Twiss and survey output of the Main Injector ring (beam line MI_19, tunes 26.425/25.415) and of the 8 GeV (Booster to Main Injector) beam line; note that the 150 GeV and 120 GeV line files are not included. SHORTENED by instruction: the element-by-element tables are not transcribed.
type: lattice file
topics: [lattice-design, transition-energy, momentum-compaction, madx, injection, existing-booster, beam-parameters]
---

# The Fermilab Main Injector Technical Design Handbook: Appendix "Lattice Files"

Page numbers: the appendix pages carry no printed handbook page numbers, only the
page counters of the computer printouts (twiss file pages 1 to 23, MAD pages 1 to
22, survey pages 1 to 5, 8 GeV line survey pages 1 to 4). All references below are
PDF page numbers. Twiss file page n is PDF page 506 + n.

## Summary

The appendix reproduces raw MAD (version 8.17) output, not MAD input. Part 1 is
the Twiss table of the Main Injector ring, beam line `MI_19`, printed at the exit
of every quadrupole-center marker (`M_xxx`), dipole, corrector, sextupole,
octupole, trim and skew quad and RF cavity, with the closing summary: circumference
3319.390644 m, $Q_x$ = 26.425002, $Q_y$ = 25.414999, natural chromaticities
$-33.68$ / $-32.87$, $\alpha$ = 0.214335E-02, $\gamma_t$ = 21.599969,
$\beta_{x,\max}$ = 60.00 m, $\beta_{y,\max}$ = 63.08 m, $D_{x,\max}$ = 1.972 m
(pp. 507-529). Part 2 is the survey of the quadrupole-center markers (pp. 530-534),
from which the cell structure follows: a two-fold symmetric ring of 90 degree FODO
cells (half-cell 17.2886 m) with dispersion suppressors made of half-cells 3/4 as
long (12.9664 m) holding shorter dipoles, and dispersion-free straights of 3, 4 and
8 half-cells. Part 3 is the Twiss table and survey of the 756.33 m long 8 GeV
line from the Booster extraction point to the Main Injector (pp. 535-542). Page
543 says that the 150 GeV and 120 GeV line files will be distributed later. By
instruction, this page gives the structure, one example of each cell type with all
its printed Twiss values, the extremes and the summaries, not the full tables.

## Key numbers

| quantity | value | units | context | page |
|---|---|---|---|---|
| MAD version | 8.17 | | all printouts | 507, 535 |
| ring circumference (total length) | 3319.390644 | m | MI_19 twiss summary | 529 |
| survey arc length | 3319.418686 | m | survey summary | 534 |
| horizontal tune $Q_x$ | 26.425002 | | | 529 |
| vertical tune $Q_y$ | 25.414999 | | | 529 |
| chromaticity $Q_x'$ | -33.680129 | | as printed, no sextupole setting printed | 529 |
| chromaticity $Q_y'$ | -32.868866 | | as printed | 529 |
| momentum compaction alfa | 0.214335E-02 | | | 529 |
| transition gamma(tr) | 21.599969 | | real, positive | 529 |
| $\beta_{x,\max}$ (ring) | 60.004873 | m | at M_216 and M_516 | 529, 517, 527 |
| $\beta_{y,\max}$ (ring) | 63.077526 | m | 63.078 printed at M_113 and M_413 | 529, 512, 523 |
| $D_{x,\max}$ (ring) | 1.972394 | m | printed as -1.972 at M_216, M_516 | 529, 517, 527 |
| $D_x$ r.m.s. (ring) | 1.203958 | m | | 529 |
| $D_y$ max, r.m.s. (ring) | 0, 0 | m | flat ring | 529 |
| lowest $\beta_x$ in table | 5.623 | m | M_617, M_317 (dispersion suppressor) | 508, 519 |
| lowest $\beta_y$ in table | 5.754 | m | M_218, M_518 (dispersion suppressor) | 517, 527 |
| arc (standard) half-cell, quad center to quad center | 17.2886 | m | e.g. M_628 345.771 to M_629 363.060 | 509, 531 |
| arc FODO cell length | 34.5772 | m | M_628 to M_630 | 509 |
| arc phase advance per cell | 0.2546 / 0.2439 | 2$\pi$ | horizontal / vertical, mean over M_108 to M_130 (11 cells), derived | 511, 514 |
| bend per arc half-cell (2 dipoles A, B) | 0.041703 | rad | survey $\Delta\theta$ | 531 |
| dispersion-suppressor half-cell | 12.9664 | m | e.g. M_609 69.155 to M_610 82.121 | 507, 530 |
| bend per DS half-cell (2 dipoles C, D) | 0.027802 | rad | survey $\Delta\theta$ | 530 |
| number of arc dipoles (DIPOLE_A + DIPOLE_B) | 108 + 108 | | occurrence counters reach 108 | 528 |
| number of DS dipoles (DIPOLE_C + DIPOLE_D) | 64 + 64 | | occurrence counters reach 64 | 528 |
| RF cavities (CAV) | 18 | | in straight M_603 to M_607, 2.8225 m apart | 507, 528-529 |
| 8 GeV line length | 756.327823 | m | | 538 |
| 8 GeV line phase advance mux / muy | 6.785014 / 6.646503 | 2$\pi$ | | 538 |
| 8 GeV line dmux / dmuy | -8.441496 / -10.415721 | | chromatic derivative of phase | 538 |
| 8 GeV line $\beta_{x,\max}$ / $\beta_{y,\max}$ | 67.648191 / 68.180677 | m | at Q802 / Q801 (SQA matching quads) | 538, 535 |
| 8 GeV line $D_{x,\max}$, r.m.s. | 3.126693, 1.737252 | m | | 538 |
| 8 GeV line $D_{y,\max}$, r.m.s. | 1.203951, 0.176398 | m | from the vertical bends B3 | 538 |
| Booster end of 8 GeV line | $\beta_x$ 6.270, $\alpha_x$ 0.174, $D_x$ -1.841, $D_x'$ 0.087, $\beta_y$ 20.060, $\alpha_y$ 0.050 | m, -, m, - | element BOOSTER, s = 0 | 535 |
| MI end of 8 GeV line | $\beta_x$ 10.000, $\alpha_x$ 0.000, $D_x$ 0.005, $D_x'$ 0.000, $\beta_y$ 59.997, $\alpha_y$ 0.000 | m, -, m, - | element P8_GEV, s = 756.328 m | 538 |
| 8 GeV line elevation change | 726.58203 to 715.85529 | ft | survey z (vertical) | 539 |

## Content

### Title page (p. 506)

Divider sheet "LATTICE FILES".

### Part 1: Twiss table of the ring, `mi19_mad.twiss_425_415_elements.out` (pp. 507-529)

Header of each page (p. 507): "MAD" Version: 8.17, Run: 09/09/94 15.47.38; file
date Fri Sep 9 15:53:39 1994; "Linear lattice functions for beam line: MI_19";
`delta(p)/p = 0.000000`, `symm = F`, `Range: #S/#E`. The file name suffix
`425_415` matches the fractional tunes 0.425 and 0.415.

Columns (p. 507): pos. no., element name, occ. no., dist [m], betax [m], alfax [1],
mux [2pi], x(co) [mm], px(co) [.001], Dx [m], Dpx [1], betay [m], alfay [1], muy
[2pi], y(co) [mm], py(co) [.001], Dy [m], Dpy [1]. All closed-orbit columns and
Dy, Dpy are 0.000 throughout. Values are printed at the exit of each listed
element (MAD 8 convention; the table does not state it).

Note (not in source): the dispersion Dx is printed negative in all arcs (for example
-1.850 m at the horizontally focusing quad M_628). The sign follows from the sign of
the bend angles in the MAD input, which is not printed. Only the magnitude is
physically relevant here; MAD's summary gives $D_{x,\max}$ = +1.972394 m as a
magnitude.

Element names used in the table. The handbook does not define them in this
appendix; the reading below is mine.
Note (not in source): `M_nnn` markers sit at quadrupole centers (alfa crosses zero
there); `DIPOLE_A`, `DIPOLE_B` are the two arc dipoles of a half-cell (DIPOLE_A
exit to DIPOLE_B exit is 6.455 m, consistent with a 6 m class dipole); `DIPOLE_C`,
`DIPOLE_D` are the dispersion-suppressor dipoles (exit to exit 4.423 m); `HCnnn`
and `VCnnn` are horizontal and vertical correctors next to horizontally and
vertically focusing quads; `Snnn` sextupoles; `Onnn` octupoles; `QCnnn` trim
quadrupoles; `SQnnn` skew quadrupoles; `CAV` RF cavities. Quad numbering: the
first digit is the sector (1 to 6), the last two count half-cells.

No element lengths, quadrupole gradients or bend angles are printed anywhere in
the appendix. The bend per half-cell follows from the survey (below); quad
strengths are not recoverable from these pages.

#### Ring summary (p. 529, MAD page 22)

| quantity | value |
|---|---|
| total length | 3319.390644 m |
| delta(s) | 0.000000 mm |
| alfa | 0.214335E-02 |
| gamma(tr) | 21.599969 |
| Qx | 26.425002 |
| Qy | 25.414999 |
| Qx' | -33.680129 |
| Qy' | -32.868866 |
| betax(max) | 60.004873 m |
| betay(max) | 63.077526 m |
| Dx(max) | 1.972394 m |
| Dx(r.m.s.) | 1.203958 m |
| Dy(max), Dy(r.m.s.) | 0.000000 m |
| xco(max), xco(r.m.s.), yco(max), yco(r.m.s.) | 0.000000 |

Note (not in source): $1/\gamma_t^2 = 1/21.599969^2 = 2.1434\times10^{-3}$, equal
to the printed alfa, so alfa is the momentum compaction factor
$\alpha_c = 1/\gamma_t^2$ with $\gamma_t$ real. $\gamma_t/Q_x$ = 0.817. The Main
Injector at 8.9 GeV/c injection has $\gamma$ = 9.53, below $\gamma_t$, so this
ring crosses transition during its ramp to 120/150 GeV.

The ring starts (`begin MI_19`, s = 0) at marker M_605, a vertically focusing quad
center in the middle of the RF straight, with $\beta_x$ = 9.783 m, $\alpha_x$ =
0.027, $D_x$ = 0.054 m, $\beta_y$ = 62.329 m, $\alpha_y$ = 0.040 (p. 507); the end
at 3319.391 m repeats these values (p. 529).

### Part 2: Survey of the ring markers, `mi19_mad.survey_markers.out` (pp. 530-534)

Run 09/09/94 16.01.53, file date Fri Sep 9 16:01:34 1994. Columns: sum(L) [m],
arc [m], x, y, z [m], theta, phi, psi [rad]. Only the quad-center markers are
listed. The ring is flat: y = 218.153141 m and phi = psi = 0 throughout. Start
point: x = 29606.625709 m, z = 30942.395446 m, theta = 2.596497 rad (p. 530). End:
x = 29606.625703, z = 30942.395455, theta = 8.879683 rad. Closure errors: error(x)
= -0.583462E-05, error(y) = 0, error(z) = 0.872414E-05, error(theta) =
-0.223796E-07, error(phi) = error(psi) = 0 (p. 534).
Note (not in source): 8.879683 - 2.596497 = 6.283186 rad = $2\pi$.

#### Cell types derived from the survey

Note (not in source): the half-cell types below are classified from the sum(L) and
theta of consecutive markers (pp. 530-534) and the element names in the twiss table.

| half-cell type | quad-center spacing | bend $\Delta\theta$ per half-cell | dipoles per half-cell | example | page |
|---|---|---|---|---|---|
| arc (standard FODO) | 17.2886 m | 0.041703 rad | DIPOLE_A + DIPOLE_B | M_628 to M_629 | 531 |
| dispersion suppressor (DS) | 12.9664 m | 0.027802 rad | DIPOLE_C + DIPOLE_D | M_609 to M_610 | 530 |
| straight | 17.2886 m | 0 | none | M_606 to M_607 | 530 |

Note (not in source): the DS half-cell is 0.75 of the arc half-cell
(12.9664/17.2886 = 0.7500) and bends 2/3 as much (0.027802/0.041703 = 0.6667). If
all dipoles run at the same field, the DS dipoles are 2/3 the length of the arc
dipoles. Per dipole: 0.0208515 rad (arc) and 0.013901 rad (DS), assuming the two
dipoles of a half-cell bend equally. Check: 216 x 0.0208515 + 128 x 0.013901 =
4.5039 + 1.7793 = 6.2832 rad.

#### Ring layout (one half; the second half is identical)

The ring is two-fold symmetric: M_305 sits at s = 1659.695 m = C/2, and every
`M_6nn`, `M_1nn`, `M_2nn` marker has its `M_3nn`, `M_4nn`, `M_5nn` counterpart
1659.695 m downstream with identical Twiss values (compare pp. 507-517 with pp.
518-528). Sequence from s = 0 (M_605) to C/2 (M_305), from the survey (pp.
530-532) and twiss (pp. 507-518):

| # | from marker (s, m) | to marker (s, m) | type | half-cells | length (m) |
|---|---|---|---|---|---|
| 1 | M_605 (0.000) | M_609 (69.155) | straight (RF cavities, half of the 8 half-cell straight) | 4 | 69.155 |
| 2 | M_609 (69.155) | M_613 (121.020) | DS (C1-D4) | 4 | 51.866 |
| 3 | M_613 (121.020) | M_615 (155.597) | arc (A1-B2) | 2 | 34.577 |
| 4 | M_615 (155.597) | M_619 (207.463) | DS (C5-D8) | 4 | 51.866 |
| 5 | M_619 (207.463) | M_622 (259.329) | straight | 3 | 51.866 |
| 6 | M_622 (259.329) | M_626 (311.194) | DS (C9-D12) | 4 | 51.866 |
| 7 | M_626 (311.194) | M_638 (518.655) | arc (A3-B14) | 12 | 207.461 |
| 8 | M_638 (518.655) | M_100 (570.521) | DS (C13-D16) | 4 | 51.866 |
| 9 | M_100 (570.521) | M_104 (639.676) | straight | 4 | 69.155 |
| 10 | M_104 (639.676) | M_108 (691.541) | DS (C17-D20) | 4 | 51.866 |
| 11 | M_108 (691.541) | M_216 (1348.501) | arc (A15-B52), markers M_109-M_130 then M_201-M_216 | 38 | 656.960 |
| 12 | M_216 (1348.501) | M_220 (1400.367) | DS (C21-D24) | 4 | 51.866 |
| 13 | M_220 (1400.367) | M_223 (1452.233) | straight | 3 | 51.866 |
| 14 | M_223 (1452.233) | M_227 (1504.098) | DS (C25-D28) | 4 | 51.866 |
| 15 | M_227 (1504.098) | M_229 (1538.675) | arc (A53-B54) | 2 | 34.577 |
| 16 | M_229 (1538.675) | M_301 (1590.541) | DS (C29-D32) | 4 | 51.866 |
| 17 | M_301 (1590.541) | M_305 (1659.695) | straight (half of the 8 half-cell straight M_301-M_309) | 4 | 69.155 |

Totals per half ring (derived): 54 arc half-cells (933.58 m), 32 DS half-cells
(414.92 m), 18 straight half-cells (311.19 m); 1659.70 m. Bend: 54 x 0.041703 + 32
x 0.027802 = 3.1416 rad. Full ring: 104 x 2 = 208 quadrupole-center markers.

Straight sections of the full ring (quad center to quad center, derived): two of 8
half-cells, 138.309 m (M_601-M_609 with the 18 RF cavities, and M_301-M_309); two
of 4 half-cells, 69.155 m (M_100-M_104, M_400-M_404); four of 3 half-cells,
51.866 m (M_619-M_622, M_220-M_223, M_319-M_322, M_520-M_523). Every straight is
bordered on both sides by 4 DS half-cells. Note (not in source): the source does
not attach the MI-10/MI-30/... location names to these markers here.

#### One standard arc FODO cell, M_628 to M_630 (pp. 509, 531)

Values at element exits, as printed (p. 509). Dpx and Dpy columns are
dimensionless; all closed-orbit and Dy columns are 0.

| element | s (m) | betax (m) | alfax | mux (2pi) | Dx (m) | Dpx | betay (m) | alfay | muy (2pi) |
|---|---|---|---|---|---|---|---|---|---|
| M_628 (F quad center) | 345.771 | 58.329 | 0.014 | 2.922 | -1.850 | 0.001 | 10.403 | -0.022 | 2.811 |
| S628 | 347.439 | 52.804 | 2.356 | 2.927 | -1.758 | 0.080 | 11.802 | -0.665 | 2.835 |
| O628 | 347.681 | 51.671 | 2.326 | 2.927 | -1.738 | 0.080 | 12.131 | -0.694 | 2.838 |
| DIPOLE_A 5 | 354.236 | 26.509 | 1.513 | 2.956 | -1.275 | 0.060 | 26.475 | -1.493 | 2.898 |
| DIPOLE_B 5 | 360.691 | 12.147 | 0.712 | 3.014 | -0.954 | 0.039 | 50.824 | -2.278 | 2.926 |
| VC629 | 361.828 | 10.689 | 0.571 | 3.030 | -0.910 | 0.039 | 56.158 | -2.416 | 2.929 |
| M_629 (D quad center) | 363.060 | 9.916 | 0.008 | 3.050 | -0.883 | 0.001 | 59.616 | -0.017 | 2.933 |
| S629 | 364.727 | 11.151 | -0.606 | 3.075 | -0.923 | -0.036 | 54.184 | 2.333 | 2.937 |
| DIPOLE_A 6 | 371.524 | 25.048 | -1.439 | 3.142 | -1.233 | -0.057 | 27.945 | 1.527 | 2.965 |
| DIPOLE_B 6 | 377.979 | 48.734 | -2.230 | 3.171 | -1.665 | -0.078 | 13.193 | 0.758 | 3.020 |
| QC630 | 378.700 | 52.013 | -2.319 | 3.174 | -1.721 | -0.078 | 12.162 | 0.672 | 3.029 |
| HC630 | 379.116 | 53.963 | -2.370 | 3.175 | -1.754 | -0.078 | 11.624 | 0.622 | 3.034 |
| M_630 (F quad center) | 380.348 | 57.353 | -0.014 | 3.178 | -1.809 | -0.001 | 10.767 | 0.021 | 3.052 |

Survey theta: M_628 3.096928, M_629 3.138631, M_630 3.180333 rad (p. 531).

Spacing of element exits in this cell (derived, m): quad center to S exit 1.668;
S to O 0.242; O to DIPOLE_A exit 6.555; DIPOLE_A to DIPOLE_B exit 6.455; DIPOLE_B
to VC exit 1.137; VC exit to quad center 1.232; quad center to S exit 1.667; S to
DIPOLE_A exit 6.797; DIPOLE_A to DIPOLE_B exit 6.455; DIPOLE_B to QC exit 0.721;
QC to HC exit 0.416; HC exit to quad center 1.232. Half-cells without QC or SQ
have the same quad-center spacing (17.2886 m).

Cell phase advance (this cell): $\Delta\mu_x$ = 0.256, $\Delta\mu_y$ = 0.241 (2pi
units, derived). Beta values in the arcs are not exactly periodic: at D-quad centers
$\beta_y$ falls from 63.078 (M_113) to 60.674 (M_215) along the 38 half-cell arc,
and $\beta_x$ at F-quad centers lies between 55.86 and 60.00 m (pp. 511-517).

#### One dispersion suppressor, M_609 to M_613 (p. 507)

This is the DS between the RF straight and the first 2 half-cell arc. Four DS
half-cells with dipole pairs C1/D1 to C4/D4.

| element | s (m) | betax (m) | alfax | mux | Dx (m) | Dpx | betay (m) | alfay | muy |
|---|---|---|---|---|---|---|---|---|---|
| M_609 | 69.155 | 9.756 | 0.023 | 0.509 | -0.054 | 0.000 | 62.618 | 0.034 | 0.489 |
| DIPOLE_C 1 | 75.458 | 21.197 | -1.424 | 0.584 | -0.097 | -0.017 | 29.253 | 2.364 | 0.512 |
| DIPOLE_D 1 | 79.881 | 36.588 | -2.056 | 0.609 | -0.199 | -0.031 | 12.744 | 1.368 | 0.549 |
| HC610 | 80.528 | 39.304 | -2.148 | 0.612 | -0.219 | -0.031 | 11.069 | 1.223 | 0.557 |
| M_610 | 82.121 | 42.741 | 0.243 | 0.618 | -0.257 | -0.016 | 8.524 | 0.379 | 0.584 |
| DIPOLE_C 2 | 88.424 | 18.269 | 1.615 | 0.653 | -0.299 | -0.014 | 14.332 | -0.925 | 0.685 |
| DIPOLE_D 2 | 92.848 | 7.848 | 0.741 | 0.713 | -0.391 | -0.028 | 25.050 | -1.497 | 0.722 |
| VC611 | 93.494 | 6.972 | 0.614 | 0.727 | -0.409 | -0.028 | 27.040 | -1.581 | 0.726 |
| M_611 | 95.087 | 6.033 | -0.035 | 0.767 | -0.472 | -0.054 | 29.844 | 0.000 | 0.735 |
| DIPOLE_C 3 | 101.391 | 18.348 | -1.668 | 0.874 | -1.007 | -0.098 | 15.021 | 0.972 | 0.781 |
| DIPOLE_D 3 | 105.814 | 37.132 | -2.579 | 0.901 | -1.468 | -0.112 | 8.955 | 0.400 | 0.844 |
| HC612 | 106.461 | 40.552 | -2.712 | 0.904 | -1.540 | -0.112 | 8.493 | 0.316 | 0.855 |
| M_612 | 108.054 | 45.728 | -0.241 | 0.909 | -1.648 | -0.016 | 8.531 | -0.379 | 0.886 |
| DIPOLE_C 4 | 114.357 | 23.518 | 1.603 | 0.939 | -1.232 | 0.068 | 27.592 | -2.283 | 0.956 |
| DIPOLE_D 4 | 118.781 | 12.305 | 0.932 | 0.981 | -0.960 | 0.054 | 52.184 | -3.276 | 0.975 |
| VC613 | 119.427 | 11.165 | 0.834 | 0.990 | -0.925 | 0.054 | 56.513 | -3.421 | 0.976 |
| M_613 | 121.020 | 9.732 | 0.047 | 1.014 | -0.877 | 0.002 | 62.621 | -0.033 | 0.981 |

Survey theta: M_609 2.596497, M_610 2.624299, M_611 2.652101, M_612 2.679903,
M_613 2.707704 rad (p. 530). DIPOLE_C exit to DIPOLE_D exit: 4.423 m; quad center
to DIPOLE_C exit: 6.303 m (derived).

Note (not in source): the DS quads are not at symmetric beta extrema (alfax = 0.243
at M_610, -0.241 at M_612), so the DS quads are individually matched. Phase advance
over the four DS half-cells: $\Delta\mu_x$ = 0.505, $\Delta\mu_y$ = 0.492. Dx goes
from -0.054 m to -0.877 m, the arc value at a D quad (compare M_629, -0.883 m).
The other DSs have different optics, for example the DS M_615-M_619 (p. 508) reaches
the lowest $\beta_x$ of the ring, 5.623 m at M_617, and the DS M_216-M_220 reaches
the lowest $\beta_y$, 5.754 m at M_218 (p. 517).

#### Straight section with RF cavities, M_605 (s = 0) to M_609 (p. 507)

| element | s (m) | betax (m) | alfax | mux | Dx (m) | Dpx | betay (m) | alfay | muy |
|---|---|---|---|---|---|---|---|---|---|
| begin MI_19 (= M_605) | 0.000 | 9.783 | 0.027 | 0.000 | 0.054 | 0.000 | 62.329 | 0.040 | 0.000 |
| CAV 1 | 3.728 | 13.855 | -0.833 | 0.053 | 0.061 | 0.002 | 46.743 | 2.228 | 0.011 |
| CAV 2 | 6.550 | 19.531 | -1.178 | 0.080 | 0.067 | 0.002 | 35.180 | 1.868 | 0.022 |
| CAV 3 | 9.373 | 27.156 | -1.523 | 0.100 | 0.073 | 0.002 | 25.650 | 1.508 | 0.037 |
| CAV 4 | 12.195 | 36.729 | -1.868 | 0.114 | 0.079 | 0.002 | 18.155 | 1.148 | 0.058 |
| CAV 5 | 15.018 | 48.249 | -2.213 | 0.125 | 0.086 | 0.002 | 12.693 | 0.787 | 0.088 |
| HC606 | 16.076 | 53.068 | -2.343 | 0.128 | 0.088 | 0.002 | 11.170 | 0.652 | 0.102 |
| M_606 | 17.289 | 56.344 | -0.029 | 0.132 | 0.088 | -0.002 | 10.248 | 0.065 | 0.120 |
| CAV 6 | 23.486 | 33.278 | 1.706 | 0.154 | 0.057 | -0.005 | 18.798 | -1.087 | 0.195 |
| CAV 7 | 26.309 | 24.585 | 1.374 | 0.170 | 0.042 | -0.005 | 25.861 | -1.415 | 0.216 |
| CAV 8 | 29.131 | 17.764 | 1.043 | 0.191 | 0.027 | -0.005 | 34.775 | -1.743 | 0.231 |
| CAV 9 | 31.954 | 12.814 | 0.711 | 0.221 | 0.011 | -0.005 | 45.538 | -2.070 | 0.242 |
| VC607 | 33.364 | 11.042 | 0.545 | 0.240 | 0.004 | -0.005 | 51.611 | -2.234 | 0.247 |
| M_607 | 34.577 | 10.357 | -0.025 | 0.258 | -0.003 | -0.005 | 54.742 | -0.035 | 0.250 |
| HC608 | 36.192 | 11.674 | -0.650 | 0.282 | -0.012 | -0.006 | 50.045 | 2.127 | 0.255 |
| M_608 | 51.866 | 59.288 | 0.030 | 0.381 | -0.098 | -0.001 | 10.987 | -0.067 | 0.375 |
| VC609 | 67.954 | 10.524 | 0.579 | 0.490 | -0.056 | 0.003 | 59.260 | -2.500 | 0.486 |
| M_609 | 69.155 | 9.756 | 0.023 | 0.509 | -0.054 | 0.000 | 62.618 | 0.034 | 0.489 |

The upstream half (M_601 to M_605) has CAV 10 to CAV 13 between M_603 (3284.813 m)
and M_604 (3302.102 m) at 3289.247, 3292.069, 3294.892, 3297.714 m, and CAV 14 to
CAV 18 between M_604 and M_605 at 3306.182, 3309.005, 3311.828, 3314.650, 3317.473
m (pp. 528-529). Note (not in source): 18 cavities at 2.8225 m pitch, in groups of 4
or 5 per 17.29 m half-cell, in the four half-cells M_603 to M_607 (69.2 m); the
straight's residual |Dx| is at most 0.098 m (at M_608, M_308).

#### Short straight, M_619 to M_622 (p. 508)

| element | s (m) | betax (m) | alfax | mux | Dx (m) | Dpx | betay (m) | alfay | muy |
|---|---|---|---|---|---|---|---|---|---|
| M_619 | 207.463 | 10.460 | -0.015 | 1.781 | -0.033 | 0.001 | 54.651 | -0.007 | 1.711 |
| HC620 | 209.177 | 11.877 | -0.654 | 1.806 | -0.032 | 0.001 | 49.444 | 2.140 | 1.716 |
| M_620 | 224.751 | 58.697 | 0.040 | 1.904 | -0.031 | 0.001 | 10.645 | -0.067 | 1.838 |
| VC621 | 240.827 | 10.414 | 0.566 | 2.014 | 0.012 | 0.003 | 59.019 | -2.523 | 1.952 |
| M_621 | 242.040 | 9.662 | 0.013 | 2.033 | 0.015 | 0.003 | 62.512 | -0.002 | 1.955 |
| HC622 | 258.128 | 53.874 | -2.389 | 2.161 | 0.079 | 0.004 | 11.611 | 0.668 | 2.054 |
| M_622 | 259.329 | 57.160 | -0.037 | 2.165 | 0.082 | 0.000 | 10.682 | 0.066 | 2.072 |

#### Extremes of the ring tables

- $\beta_x$: maximum 60.005 m at M_216 (s = 1348.501 m) and M_516 (3008.196 m),
  where also $D_x$ = -1.972 m (p. 517, 527); summary 60.004873 m (p. 529).
  Arc F-quad values 55.86 to 60.00 m. Lowest printed: 5.623 m (M_617, M_317), 5.713
  m (M_225, M_525), 5.754 m (M_218, M_518) (pp. 508, 517-519, 527).
- $\beta_y$: maximum 63.078 m at M_113 and M_413 (pp. 512, 523); summary 63.077526
  m. Lowest printed: 5.754 m (M_218, M_518), 6.042 m (M_640, M_340), 6.110 m
  (M_106, M_406), 6.111 m (M_624, M_324) (pp. 510-511, 517, 519, 521-522, 527).
- $D_x$: arc range about -0.88 m (D quads) to -1.97 m (F quads), as printed; in the
  straights |Dx| <= 0.098 m, with positive values up to +0.093 m (M_304, M_604).
- Note (not in source): minima and maxima are taken from the listed elements only
  (quad centers, dipole exits, correctors), which bracket the true extremes closely.

### Part 3: The 8 GeV beam line (pp. 535-542)

Header: "LINEAR LATTICE FUNCTIONS OF THE PROTON 8 GEV BEAM LINE", "MAD" Version:
8.17, Run: 13/05/94 15.09.04, Range: #S/#E (p. 535). Columns as in the ring table,
plus "quad type" (SQA or 3Q52) and us/ds (upstream / downstream end of a dipole).
The text layer of these pages is unusable; all values here are read from the page
images.

#### Element sequence (pp. 535-542)

Order from the Booster: BOOSTER (s = 0) - EPB - EPB - Q800, Q801, Q802, Q803 (SQA)
- EPB - EPB - B3 (vertical) - Q804 to Q809 (SQA) - B3 (vertical) - Q810 to Q846
(3Q52) with B2 dipoles - Q847 to Q852 (SQA) with B2 dipoles - A0 - P8_GEV (s =
756.328 m).

Bend magnets, from twiss and survey (derived lengths and angles, survey sum(L) in
ft converted at 0.3048 m/ft):

| magnet | count | length | bend angle per magnet | plane | page |
|---|---|---|---|---|---|
| EPB (first pair) | 2 | 3.048 m (10.000 ft) | +0.08924 rad | horizontal | 535, 539 |
| EPB (second pair) | 2 | 3.048 m | +0.06889 to +0.06890 rad | horizontal | 535, 539 |
| B3 | 2 | 6.071 m (19.917 ft) | phi -0.05518 rad down, then back to 0 | vertical | 535, 539 |
| B2, first group (Q810-Q814) | 4 | 6.071 m | +0.03842 rad | horizontal | 535, 539 |
| B2, second group (Q814-Q818) | 4 | 6.071 m | -0.03842 rad | horizontal | 535, 539 |
| B2, main bend (Q818-Q851) | 47 | 6.071 m | -0.03842 rad (theta -0.81744 to -2.62302) | horizontal | 536-542 |
| A0 | 1 | 2.286 m (7.5 ft) | -0.03500 rad (theta -2.62302 to -2.65802) | horizontal | 538, 542 |

Note (not in source): at 8 GeV kinetic energy, $p$ = 8.889 GeV/c and $B\rho$ =
29.65 T m, so B2 runs at about 29.65 x 0.03842 / 6.071 = 0.188 T, EPB at 0.87 T
(first pair) and 0.67 T (second pair), A0 at 0.45 T.

Survey (pp. 539-542, units ft and rad): start P8 GEV at x = 99511.38281, y =
99309.84375, z = 726.58203 ft, theta = -1.13370 rad; end P8_GEV at sum(L) =
2481.38550 ft, x = 99699.21094, y = 97317.14844, z = 715.85529 ft, theta =
-2.65802 rad. The elevation drops 10.727 ft (3.270 m) between the two B3 magnets
(z from 726.03253 to 716.40479 ft between B3 exits, p. 539).
Note (not in source): in this survey the vertical coordinate is printed as z, while
in the ring survey it is y.

#### Booster extraction end (p. 535)

| element | type | s (m) | betax (m) | alfax | mux | Dx (m) | Dpx | betay (m) | alfay | muy | Dy (m) | Dpy |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| BOOSTER | | 0.000 | 6.270 | 0.174 | 0.000 | -1.841 | 0.087 | 20.060 | 0.050 | 0.000 | 0 | 0 |
| EPB us | | 7.077 | 12.036 | -0.989 | 0.152 | -1.228 | 0.087 | 21.855 | -0.304 | 0.055 | 0 | 0 |
| EPB ds | | 10.125 | 19.578 | -1.489 | 0.183 | -1.100 | -0.003 | 23.989 | -0.394 | 0.076 | 0 | 0 |
| EPB us | | 10.582 | 20.974 | -1.564 | 0.187 | -1.101 | -0.003 | 24.359 | -0.416 | 0.079 | 0 | 0 |
| EPB ds | | 13.630 | 32.019 | -2.064 | 0.206 | -1.245 | -0.092 | 27.137 | -0.492 | 0.098 | 0 | 0 |
| Q800 | SQA | 15.212 | 38.597 | -0.579 | 0.213 | -1.383 | -0.030 | 29.082 | -1.871 | 0.107 | 0 | 0 |
| Q801 | SQA | 20.129 | 29.468 | -1.560 | 0.236 | -1.240 | -0.070 | 68.181 | 0.612 | 0.125 | 0 | 0 |
| Q802 | SQA | 24.005 | 67.648 | -1.555 | 0.250 | -1.888 | -0.044 | 29.806 | 1.977 | 0.138 | 0 | 0 |
| Q803 | SQA | 34.816 | 19.318 | 0.955 | 0.298 | -0.967 | 0.063 | 34.765 | 0.413 | 0.193 | 0 | 0 |
| B3 us | | 44.171 | 15.818 | -0.118 | 0.388 | -1.113 | -0.099 | 17.258 | 0.620 | 0.255 | 0.000 | 0.000 |
| B3 ds | | 50.241 | 19.560 | -0.498 | 0.444 | -1.711 | -0.098 | 12.687 | 0.133 | 0.322 | 0.167 | 0.055 |
| Q804 | SQA | 55.786 | 26.462 | 1.885 | 0.483 | -2.230 | 0.132 | 13.972 | -1.736 | 0.391 | 0.479 | 0.103 |
| Q805 | SQA | 60.627 | 1.712 | 0.433 | 0.611 | -0.526 | 0.297 | 61.650 | -0.254 | 0.418 | 1.204 | 0.023 |
| Q806 | SQA | 70.497 | 57.144 | 0.710 | 0.873 | 1.852 | 0.028 | 1.617 | -0.496 | 0.691 | 0.149 | -0.090 |
| Q807 | SQA | 77.928 | 1.161 | 0.160 | 1.056 | 0.486 | -0.128 | 61.492 | -0.236 | 0.825 | -0.396 | -0.027 |
| Q808 | SQA | 85.360 | 48.571 | -1.801 | 1.286 | -0.055 | -0.067 | 2.563 | 0.782 | 0.925 | -0.256 | -0.005 |
| Q809 | SQA | 96.068 | 9.064 | 0.182 | 1.371 | -0.719 | -0.114 | 49.003 | -1.261 | 1.222 | -0.570 | 0.013 |
| B3 us | | 103.449 | 23.790 | -1.521 | 1.455 | -1.963 | -0.169 | 21.487 | 1.405 | 1.258 | -0.167 | 0.055 |
| B3 ds | | 109.520 | 47.295 | -2.345 | 1.484 | -2.988 | -0.168 | 9.530 | 0.565 | 1.328 | 0.000 | 0.000 |
| Q810 | 3Q52 | 110.561 | 50.703 | 0.000 | 1.488 | -3.114 | -0.018 | 8.784 | 0.000 | 1.346 | 0 | 0 |

Note (not in source): the Booster end of the line starts with nonzero dispersion
($D_x$ = -1.841 m, $D_x'$ = 0.087), the dispersion of the Booster at its
extraction point. The vertical dispersion created by the first B3 is closed by the
second B3 ($D_y$ = 0 after it). In the SQA section Q805-Q808, $\beta$ drops to
1.16-2.6 m in one plane while the other is near 60 m.

#### Regular 90 degree cell of the bending section, Q818 to Q820 (p. 536)

| element | s (m) | betax (m) | alfax | mux | Dx (m) | Dpx | betay (m) | alfay | muy |
|---|---|---|---|---|---|---|---|---|---|
| Q818 (3Q52) | 230.653 | 50.703 | 0.000 | 2.488 | 3.114 | 0.002 | 8.784 | 0.000 | 2.350 |
| B2 us | 232.170 | 45.093 | 2.279 | 2.493 | 2.938 | -0.149 | 10.101 | -0.632 | 2.376 |
| B2 ds | 238.241 | 22.487 | 1.445 | 2.523 | 2.151 | -0.110 | 22.852 | -1.467 | 2.442 |
| B2 us | 238.628 | 21.388 | 1.392 | 2.526 | 2.109 | -0.110 | 24.009 | -1.521 | 2.444 |
| B2 ds | 244.699 | 9.549 | 0.558 | 2.596 | 1.556 | -0.072 | 47.509 | -2.347 | 2.473 |
| Q819 (3Q52) | 245.664 | 8.883 | 0.000 | 2.613 | 1.511 | 0.002 | 50.549 | 0.000 | 2.476 |
| B2 us | 247.182 | 10.208 | -0.634 | 2.638 | 1.601 | 0.076 | 44.955 | 2.273 | 2.481 |
| B2 ds | 253.252 | 22.969 | -1.468 | 2.703 | 2.176 | 0.114 | 22.370 | 1.445 | 2.512 |
| B2 us | 253.640 | 24.127 | -1.521 | 2.706 | 2.220 | 0.114 | 21.272 | 1.391 | 2.515 |
| B2 ds | 259.710 | 47.656 | -2.355 | 2.734 | 3.029 | 0.152 | 9.445 | 0.555 | 2.585 |
| Q820 (3Q52) | 260.675 | 50.706 | 0.000 | 2.738 | 3.126 | 0.001 | 8.784 | 0.000 | 2.602 |

Cell length 30.022 m (Q818 to Q820), phase advance 0.250 / 0.252 (2pi) per cell
(derived). Quad center to B2 upstream end 1.517 m; B2 to B2 gap 0.387 m; B2
downstream end to quad center 0.965 m (derived, p. 536).

#### Optics structure of the 8 GeV line (pp. 535-538)

- Q810 to Q818: 8 half-cells of 15.01 m with one B2 per half-cell (4 bending one way,
  then 4 the other way). Dx goes from -3.114 m at Q810 through 0.000 at Q814 to
  +3.114 m at Q818; $\beta$ 8.88 to 50.72 m.
- Q818 to Q822 (2 B2 per half-cell), Q822 to Q830 (1 B2 per half-cell), Q830 to Q836
  (2), Q836 to Q844 (1), Q844 to Q847 (2): periodic cells of 30.02 m. With 2 B2 per
  half-cell the dispersion is periodic, 3.11-3.13 m at F quads and 1.50-1.51 m at D
  quads. In each 8 half-cell section with 1 B2 per half-cell the dispersion returns
  to zero in the middle (Dx = 0.001 at Q826, -0.013 at Q840) and back to 3.115 at
  its end.
- Q847 to Q852 (SQA): matching section with 4 more B2 (2 between Q847 and Q848, 1
  each between Q848-Q849, Q849-Q850, Q850-Q851); Dx brought from 1.487 m (Q847) to
  0.448 m (Q851, Q852), then A0 removes the rest: Dx = 0.006 m after A0.
- Beta in the regular cells: 50.70-50.72 m maximum, 8.78-8.89 m minimum in both
  planes.

#### MI injection end (p. 538)

| element | type | s (m) | betax (m) | alfax | mux | Dx (m) | Dpx | betay (m) | alfay | muy |
|---|---|---|---|---|---|---|---|---|---|---|
| Q847 | SQA | 665.983 | 8.685 | 0.000 | 6.113 | 1.487 | -0.002 | 51.653 | -0.029 | 5.996 |
| B2 us | | 667.501 | 10.099 | -0.598 | 6.139 | 1.583 | 0.068 | 45.122 | 2.221 | 6.001 |
| B2 ds | | 673.571 | 22.280 | -1.411 | 6.205 | 2.115 | 0.107 | 22.953 | 1.428 | 6.031 |
| B2 us | | 673.959 | 23.393 | -1.463 | 6.208 | 2.156 | 0.107 | 21.866 | 1.377 | 6.034 |
| B2 ds | | 680.029 | 46.093 | -2.277 | 6.237 | 2.921 | 0.145 | 10.012 | 0.575 | 6.101 |
| Q848 | SQA | 680.563 | 48.092 | -0.114 | 6.239 | 2.984 | 0.007 | 9.529 | 0.064 | 6.110 |
| B2 us | | 685.741 | 29.625 | 1.535 | 6.261 | 2.321 | -0.131 | 16.576 | -1.003 | 6.178 |
| B2 ds | | 691.812 | 15.166 | 0.847 | 6.307 | 1.644 | -0.092 | 33.172 | -1.729 | 6.220 |
| Q849 | SQA | 698.829 | 8.931 | -0.327 | 6.411 | 1.000 | -0.049 | 62.799 | 0.111 | 6.244 |
| B2 us | | 700.753 | 12.195 | -1.032 | 6.440 | 0.982 | -0.007 | 53.121 | 2.528 | 6.249 |
| B2 ds | | 706.823 | 30.962 | -2.060 | 6.491 | 1.056 | 0.031 | 27.501 | 1.689 | 6.275 |
| Q850 | SQA | 712.087 | 56.826 | -0.484 | 6.511 | 1.216 | -0.021 | 13.724 | 0.359 | 6.319 |
| B2 us | | 715.764 | 43.922 | 1.667 | 6.522 | 0.951 | -0.074 | 16.360 | -0.518 | 6.358 |
| B2 ds | | 721.835 | 26.855 | 1.145 | 6.551 | 0.620 | -0.035 | 25.476 | -0.983 | 6.406 |
| Q851 | SQA | 726.744 | 17.835 | 0.019 | 6.587 | 0.448 | -0.017 | 36.679 | 0.094 | 6.432 |
| Q852 | SQA | 740.632 | 52.284 | 0.250 | 6.662 | 0.448 | -0.018 | 11.789 | -0.195 | 6.548 |
| A0 us | | 752.019 | 15.387 | 0.941 | 6.727 | 0.047 | -0.035 | 42.778 | -2.067 | 6.633 |
| A0 ds | | 754.305 | 11.724 | 0.661 | 6.755 | 0.006 | 0.000 | 52.812 | -2.320 | 6.641 |
| P8_GEV | | 756.328 | 10.000 | 0.000 | 6.785 | 0.005 | 0.000 | 59.997 | 0.000 | 6.647 |

8 GeV line summary (p. 538): total length 756.327823 m; delta(s) 0.000000 mm;
mux 6.785014; muy 6.646503; dmux -8.441496; dmuy -10.415721; betax(max) 67.648191
m; betay(max) 68.180677 m; Dx(max) 3.126693 m; Dy(max) 1.203951 m; Dx(r.m.s.)
1.737252 m; Dy(r.m.s.) 0.176398 m.

Note (not in source): the target at P8_GEV ($\beta_x$ = 10.0 m, $\beta_y$ = 60.0
m, $\alpha$ = 0, $D$ = 0) resembles the ring optics at a vertically focusing quad
in a straight (for example M_101: 9.937 m / 60.319 m, p. 510; M_605: 9.783 m /
62.329 m, p. 507). The appendix does not say at which ring location the line is
matched, and the line printout (May 1994) predates the ring printout (September
1994).

### Note page (p. 543)

"THE 150 GEV LINE AND 120 GEV LINE LATTICE FILE DESCRIPTIONS ARE PRESENTLY BEING
UPDATED TO PROVIDE MORE INFORMATION AND CELL NOMENCLATURE. THE DATA SHEETS WILL BE
DISTRIBUTED AT A LATER DATE."

### Drawings G-1 and G-2 (pp. 544-545)

These two pages begin the drawing set (covered with the other drawings).
- p. 544, drawing G-1 "Fermilab Main Injector Location Plan", drawing no. 6-6-2
  TITLE-1 G-1, Fluor Daniel project no. 21842300, July 1992, scale 1" = 800'-0".
  Site map with the Main Injector ring at the west side of the Tevatron ring, the
  F-0/MI-60 building at the junction, the Booster ring, Linac, Wilson Hall, the
  antiproton rings, and the list of drawings (G-1, G-2, C-1 to C-7, AS-1 to AS-28,
  M-1 to M-4, E-1 to E-4), including AS-9 to AS-14 "8GeV beamline sheets 1-6" and
  AS-15, AS-16 "8GeV sections".
- p. 545, drawing G-2 "Aerial perspective", August 1992: aerial photograph with the
  Main Injector ring drawn in next to the Tevatron. No numbers.

### What was shortened (by instruction)

| PDF pages | content | what is given here |
|---|---|---|
| 507-529 | ring Twiss table, about 1000 element rows (twiss file pages 1-23) | summary block; one arc cell, one DS, the RF straight half, one short straight, cavity positions, extremes |
| 530-534 | ring survey of all 208 quad-center markers (x, y, z, theta) | start, end, closure errors, theta per half-cell type, layout table derived from it |
| 535-538 | 8 GeV line Twiss table (BOOSTER to P8_GEV, Q800-Q852) | first 20 rows, one regular cell, last 19 rows, summary; structure of the middle part |
| 539-542 | 8 GeV line survey (ft) | start, end, bend angles and lengths derived from it, elevation change |

Rows not transcribed: the remaining arc cells, DSs and straights of the ring (they
repeat the cell types above with slightly different values; the second half ring
repeats the first), and the 8 GeV line rows Q811-Q846 except Q818-Q820.

## Design recipes and rules

The appendix gives no procedures. What can be read from the lattice, as a pattern
(not stated as rules in the source):
1. Arc: FODO cells near 90 degrees per cell in both planes (0.255 / 0.244), with
   two dipoles per half-cell and a sextupole (and in many half-cells an octupole)
   next to each quad.
2. Dispersion suppressor: 4 half-cells, each 3/4 of the arc half-cell length and
   bending 2/3 of an arc half-cell, with individually matched quads; this brings
   Dx from the arc value to |Dx| < 0.1 m in the straights.
3. Straights are built from arc-length half-cells without dipoles, in lengths of
   3, 4 or 8 half-cells, so the quad spacing stays uniform around the ring.
4. RF cavities are placed in the dispersion-free 8 half-cell straight, 18 cavities at
   2.82 m pitch filling four half-cells.
5. Transfer line: periodic 90 degree FODO with bends, with "missing-bend" sections
   (one dipole per half-cell instead of two over 8 half-cells) to bring dispersion
   to zero and back; final dispersion zeroed by a matching section and one trim
   dipole (A0).

## Relevance to the Booster replacement design

1. Circumference 474.2 m: the MI ring is 3319.39 m (7.0 times larger); its cell
   dimensions (17.29 m half-cell) do not fit the Booster tunnel directly. Note (not
   in source): 474.2 m is 27.4 MI half-cells.
2. Magnet fields: no fields, lengths or gradients are printed for the ring. For the
   8 GeV line, the derived B2 field at 8 GeV is about 0.19 T, EPB 0.67-0.87 T
   (derived, pp. 535-542).
3. Stable Twiss: the files are examples of closed MAD 8 solutions; the summary format
   (tunes, chromaticity, alfa, gamma(tr), maxima) is what a MAD-X TWISS summary
   reports (p. 529).
5. 0.8 to 8 GeV: only the 8 GeV interface is covered. The Booster extraction
   optics are given at element BOOSTER: $\beta_x$ = 6.270 m, $\alpha_x$ = 0.174,
   $D_x$ = -1.841 m, $D_x'$ = 0.087, $\beta_y$ = 20.060 m, $\alpha_y$ = 0.050
   (p. 535). A replacement ring that keeps the 8 GeV line would have to deliver
   this, or rematch Q800-Q809.
6. Transition: MI has $\gamma_t$ = 21.60 with $Q_x$ = 26.43 (ratio 0.82) in a
   90 degree FODO lattice with dispersion suppressors (p. 529). Note (not in
   source): with the same kind of lattice, a 474 m ring with $Q_x$ around 7 would
   have $\gamma_t$ near 6, below $\gamma$ = 9.53 at 8 GeV, so a plain FODO ring of
   Booster size crosses transition; this appendix offers no transition-free design.
7. RF real estate: the MI places 18 cavities at 2.82 m pitch in 69 m of
   dispersion-free straight (pp. 507, 528-529). No RF voltage or cavity length is
   given here.
8. Injection straight: MI straights are 51.9, 69.2 and 138.3 m quad center to quad
   center with $\beta$ about 10/60 m at the quads and |Dx| < 0.1 m (pp. 507-508,
   510).
10. Peak beta: MI arc peak $\beta$ 58-63 m with a 17.29 m half-cell
    ($\beta_{\max}/L_{half}$ about 3.4-3.6), DS minimum $\beta$ about 5.6 m. The 8
    GeV line peaks at 67.6/68.2 m in the matching quads (Q801, Q802) and 50.7 m in
    its 15.01 m half-cells.

Not applicable: requirements 4 and 9 (component spacing, tunnel aisle) cannot be
judged from these pages, as no element lengths are printed; the derived exit-to-exit
spacings in the arc cell are given above.

## Caveats

- No MAD input (element definitions, lengths, gradients, angles) is printed. The
  dipole and quad lengths and strengths of the ring cannot be recovered from this
  appendix; the bend angles per half-cell are derived from the survey.
- The element-name meanings (HC, VC, S, O, QC, SQ, M_) are my reading, not stated
  in the appendix.
- The chromaticity printed (-33.68 / -32.87) is what MAD reports for this run; the
  printout does not show whether sextupoles were on.
- The 8 GeV line (run 13 May 1994) and the ring (run 9 Sep 1994) are not
  necessarily the same design iteration; the line's end optics (10.0 / 60.0 m)
  differ slightly from the ring's straight-section values.
- Dispersion sign: Dx is negative in the ring arcs and at the Booster end of the
  line, as printed. The sign convention depends on the bend-angle sign in the input.
- The ring text layer is a usable OCR of the printouts, the 8 GeV line text layer
  is not; 8 GeV values were read from the page images and a 200 dpi render of pp.
  535 and 538.
- Lattice minima of beta were found by scanning the printed rows, not computed.

## References cited in the source

None.
