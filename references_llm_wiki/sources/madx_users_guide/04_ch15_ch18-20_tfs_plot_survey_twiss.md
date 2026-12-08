---
title: The MAD-X Program, User's Guide (version 5.08.01), Part III start (Ch. 15 TFS), Ch. 18 Plotting, Ch. 19 SURVEY, Ch. 20 Twiss Module
authors: CERN (MAD-X team; no individual authors printed on these pages)
year: unknown on these pages
identifier: none on these pages
source_file: references/MADX_Users_Guide.pdf
pages: 114-115 and 119-142 (of 291)
part: Part III title page, Chapter 15 (TFS file format), Chapter 18 (Plotting data), Part IV title page, Chapter 19 (SURVEY), Chapter 20 (Twiss module). Chapters 16 (SixTrack) and 17 (SXF) are skipped on purpose. To fill gaps, three small pieces from other chapters are quoted and marked as such: Ch. 1 (global coordinates, optical-function and SUMM variable names, PDF 15-17, 22-24), Ch. 38 and Ch. 39 (PDF 270, 272-273).
type: tutorial
topics: [madx, lattice-design, momentum-compaction, transition-energy, beam-parameters]
---

# MAD-X User's Guide: TFS format, plotting, SURVEY, TWISS

PDF page = printed page + 2 (for example PDF 132 is printed page 130). All page references below are PDF pages.

## Summary

This is the reference manual of the MAD-X optics code. The pages here cover: the TFS text table format used for all MAD-X output (Ch. 15, only two pages), the PLOT/SETPLOT/RESPLOT commands (Ch. 18), the SURVEY command that gives global coordinates of every element (Ch. 19), and the TWISS command with its helper commands SAVEBETA, BETA0, COGUESS, THREADER and the SELECT, FLAG=interpolate mechanism (Ch. 20). For a ring design the important parts are: TWISS without arguments gives the periodic solution (p. 135); the SUMM table gives tunes, chromaticities, ALFA (momentum compaction) and GAMMATR (p. 23, Ch. 1); dispersion and chromatic functions are derivatives with respect to PT, not DELTAP (p. 135); the TWISS calculation is 4D only (p. 134); SURVEY gives X, Y, Z, THETA, PHI, PSI at the end of each element (p. 130). The manual gives no list of TWISS table columns or SURVEY table columns in these chapters; the column names that it does define are collected below from Ch. 1 and from the examples. It also gives no explicit statement of what TWISS does when the one-turn map is unstable (see "No stable solution" below).

## Key numbers

| quantity | value | units | context | page |
|---|---|---|---|---|
| TWISS TOLERANCE default | 1.e-6 | (orbit coordinates, units of X,PX,Y,PY,T,PT) | max closed orbit error, all six components | 133 |
| COGUESS TOLERANCE default | 1.e-6 | same | convergence of the closed orbit search | 141 |
| CHROM finite difference step | 1.e-6 | relative momentum (DELTAP) | chromaticity = (Q(DELTAP+1e-6) - Q(DELTAP))/1e-6 | 132-133 |
| THREADER VECTOR default | xmax=0.005, ymax=0.005, att=1.0 | units not printed (presumably m, m, 1) | threshold of orbit excursion and kick attenuation | 140 |
| SURVEY default start | X0=Y0=Z0=0, THETA0=PHI0=PSI0=0 | m, rad | reference orbit starts at origin along +Z | 130 |
| SETPLOT XSIZE, YSIZE default | 27, 19 | cm | PostScript bounding box | 123 |
| SETPLOT POST default | 1 | - | one .ps file with all plots | 122 |
| DELTAP default | 0.0 | 1 (relative) | TWISS | 132 |
| PLOT limits | 4 vertical axes, 10 variables in total | - | | 119 |
| TFS column format | %hd (%8d), %le (%-18.10g), %ks (string, "-18s") | - | Table 15.1 | 115 |
| PT vs DELTAP | $p_t \approx \beta_0\,\delta_p$ | 1 | Ch. 39, eq. 39.10 | 273 |

## Content

### Part III: Input and Output (PDF 114)
Title page only (printed page 112).

### Chapter 15. TFS File Format (PDF 115)

TFS is "Table File System", used in the LEP control system (p. 115). MAD-X reads only coded TFS files. All MAD-X table output uses TFS. TFS tables can be read back into MAD-X and processed further (p. 115).

#### 15.1 Descriptor lines (p. 115)
MAD-X writes these descriptors in all tables:

| descriptor | content |
|---|---|
| COMMENT | current title string from the most recent TITLE command |
| ORIGIN | version of MAD-X used |
| DATE | date of the MAD-X run |
| TIME | wall clock time of the MAD-X run |
| TYPE | type of the table, for example TWISS |

Additional descriptors exist in the Twiss table and in the Track tables (not listed on these pages).

#### 15.2 Column formats (p. 115)
Table 15.1, column formats in TFS tables:

| meaning | C format | printed form in the manual |
|---|---|---|
| short integer | %hd | (%8d) |
| long float | %le | (%-18.10g) |
| string of length k | %ks | ("\"-18s\"") |

Control lines begin with the TFS control character followed by a blank. Data lines begin with two blanks. Columns are separated by one blank. The column width is the larger of the column name width and the data width. Note (not in source): in the sectormap example on p. 139 the control characters are `@` (descriptor), `*` (column names) and `$` (column formats).

#### 15.3 Twiss TFS file header (p. 115)
Only one sentence: MAD-X gives access to parameters from TWISS and other tables using the table access commands. No header content is listed.

### Chapter 18. Plotting data (PDF 119-128)

MAD-X can plot table values directly: column vs column, up to 4 differently scaled vertical axes and at most 10 variables in total (p. 119). If the horizontal variable is s, a symbolic beamline drawing is shown at the top. True interpolation of optical functions inside elements is available by slicing the element and calling TWISS per slice. Basic plot attributes are set with SETPLOT and reset with RESPLOT. A sequence must be defined before PLOT can be called (p. 119). Plots are made through GNUPLOT and written as PostScript (p. 121, 122, 124).

#### 18.1 PLOT (pp. 119-122)

```
PLOT, HAXIS= string, HMIN=real, HMAX=real,
      VAXIS= string1, ..., stringn,
      VAXIS1= string1, ..., stringn,
      VAXIS2= string1, ..., stringn,
      VAXIS3= string1, ..., stringn,
      VAXIS4= string1, ..., stringn,
      VMIN=reals, VMAX=reals,
      TITLE=string,
      BARS=integer, STYLE=integer,
      COLOUR=integer, SYMBOL=integer,
      INTERPOLATE=logical, ZERO SUPPR=logical,
      NOVERSION=logical, NOLINE=logical, NOTITLE=logical,
      MARKER PLOT=logical, RANGE PLOT=logical, RANGE=range,
      TABLE=tabname, PARTICLE=particle1,particle2,...,particlen,
      MULTIPLE=logical, FILE=file name start, TRACKFILE=basename,
      PTC=logical, PTC TABLE=tabname;
```
(In the printed manual some names are written with a space in place of the underscore, for example `ZERO SUPPR`, `MARKER PLOT`, `RANGE PLOT`, `PTC TABLE`. Note (not in source): in a MAD-X input file these are normally written with an underscore; the manual does not say so.)

| attribute | default | meaning | page |
|---|---|---|---|
| HAXIS | - | name of the horizontal variable | 119 |
| HMIN, HMAX | - | lower and upper edge of the horizontal axis; both must be given | 119 |
| VAXIS | - | one or several table variables against a single vertical axis; if more than 10 variables, no plot | 119 |
| VAXIS1..VAXIS4 | - | variables for vertical axis number i (max 4 axes). If the total would exceed 10 variables, this and later axes are ignored but the plot is made with the variables accumulated so far. VAXIS and VAXIS1..4 are exclusive: if VAXIS is given, VAXIS1..4 are ignored | 119-120 |
| VMIN, VMAX | - | lower and upper edge(s) of the vertical axis or axes, up to four numbers separated by commas; both must be given for an axis to be effective | 120 |
| TITLE | last overall title, else sequence name | plot title | 120 |
| BARS | 0 | 1: all data points connected to the horizontal axis with vertical bars | 120 |
| STYLE | 1 | line style: 1 solid, 2 dashed, 3 dotted, 4 dot-dashed; 100 uses the four styles in turn for successive curves; 0 no connecting line | 120 |
| COLOUR | 1 | 1 black, 2 red, 3 green, 4 blue, 5 magenta; 100 uses the five colours in turn | 120 |
| SYMBOL | 0 | 0 none, 1 dot, 2 plus, 3 star, 4 circle, 5 cross. If symbol and style are both 0, style is forced to 1. Symbol size via SETPLOT | 120 |
| INTERPOLATE | false | Normally data points are joined by straight lines. If true, on-momentum Twiss parameters (beta, sqrt(beta), alfa, phase advance, orbit, angle, dispersion and its first derivative, both planes) are interpolated with calls to the Twiss module inside each element; other variables use splines. Ineffective if SETPLOT INTERPOLATE is true (then all plots are interpolated). Because TWISS is called internally with a range, any range from a previous USE is lost; repeat USE with the range (which may lose assigned errors). Caution: INTERPOLATE replaces expressions stored in element attributes by their value; not yet fixed | 120 |
| ZERO SUPPR | false | "To be documented" | 120 |
| NOVERSION | false | if true, version and date are removed from the title (frees space for the user title) | 121 |
| NOLINE | false | if s is the horizontal variable, a symbolic beamline is plotted above the plot (not for tables read back into MAD-X); NOLINE=true suppresses it. With dense elements the drawing can be a thick black block | 121 |
| NOTITLE | false | suppresses the title line including version and date | 121 |
| MARKER PLOT | false | also plot at marker elements; only useful for non-continuous functions such as "N1" from the aperture module; PS file can get very large | 121 |
| RANGE PLOT | false | allows a plotting range for the user defined horizontal axis | 121 |
| RANGE | - | horizontal plot range given by elements | 121 |
| TABLE | twiss | table to plot. If the name starts with "track", data come from tracking files of a previous TRACK command (needs DUMP, optionally ONETABLE); if the file does not exist, no plot for that particle. Plots are appended to file_name.ps (not overwritten) | 121 |
| PARTICLE | - | numbers of the tracked particles to display | 122 |
| MULTIPLE | false | if true, curves of all particles on one plot, else one plot per particle | 122 |
| FILE | madx (madx_track if table is track*) | basename of the PostScript file(s): all plots in file_name.ps, or one per plot file_name01.eps, file_name02.eps... (see SETPLOT POST). With several PLOT commands in one job only the first FILE sets the basename | 122 |
| TRACKFILE | track | basename of tracking data files | 122 |
| PTC | false | take data from the table in PTC TABLE (made by the PTC package). Interpolation not available. Recommended for PTC TWISS data, since PLOT has no way to interpolate optical functions except splines; INTERPOLATE with PTC TWISS data usually gives unphysical curves | 122 |
| PTC TABLE | ptc_twiss | name of the PTC twiss table to plot | 122 |

Tracking file names used by PLOT (p. 121): with TABLE=trackone the file is `basisone` (made with TRACK ONETABLE=true, basis from TRACKFILE, default `track`); with TABLE=trackxxx (xxx not "one") the files are `basis.obs0001.p00i` (ONETABLE=false, observation point 1, particle i from PARTICLE=i).

#### 18.2 SETPLOT (pp. 122-123)

```
SETPLOT, POST= integer, FONT= integer, LWIDTH= real,
         XSIZE= real, YSIZE= real,
         ASCALE= real, LSCALE= real, SSCALE= real, RSCALE= real,
         INTERPOLATE= logical;
```

| attribute | default | meaning | page |
|---|---|---|---|
| POST | 1 | 1: one PostScript (.ps) file with all plots; 2: one Encapsulated PostScript (.eps) file per plot | 122 |
| FONT | 1 on screen, -1 for PostScript files | 1: characters made of polygons; -1: Times-Italic. Other positive and negative integers give other fonts, look different on different systems. GhostView may show strange vertical axis annotations, printed versions normally fine | 122 |
| LWIDTH | 1 | curve line width, system dependent | 122 |
| XSIZE | 27 cm | PostScript bounding box width | 123 |
| YSIZE | 19 cm | PostScript bounding box height | 123 |
| ASCALE | 1 | annotation character height scale factor | 123 |
| LSCALE | 1 | axis label character height scale factor | 123 |
| SSCALE | 1 | curve symbol scale factor | 123 |
| RSCALE | 1 | axis text character height scale factor | 123 |
| INTERPOLATE | false | as in PLOT. If true, all subsequent PLOT commands interpolate irrespective of their own setting; if false, they follow their own setting | 123 |

#### 18.3 RESPLOT (p. 123)
`RESPLOT;` resets all defaults of SETPLOT.

#### 18.4 First example, plots of tracking data (pp. 123-124)
Tracking of four particles, one file `basisone` for all (verbatim):

```
// track particles
track, file=basis, dump, onetable;
 start, x= 2e-3, px=0, y= 2e-3, py=0;
 start, x= 4e-3, px=0, y= 4e-3, py=0;
 start, x= 6e-3, px=0, y= 6e-3, py=0;
 start, x= 8e-3, px=0, y= 8e-3, py=0;
 run,turns=1024;
endtrack;
```

Plot of x-px and y-py of all four particles (verbatim):

```
// plot trajectories
setplot, post=1;
title, "FODO phase-space test";
plot, file=plot, table=trackone, trackfile=basis, noversion, multiple,
      haxis=x, vaxis=px, particle=1,2,3,4;
plot, file=plot, table=trackone, trackfile=basis, noversion, multiple,
      haxis=y, vaxis=py, particle=1,2,3,4;
```

Each PLOT writes a temporary file `gnu_plot.gp` (printed `gnu plot.gp`). The one for the first plot (verbatim). Note (not in source): from the script, columns 3 and 4 appear to be x and px in the trackone file and column 1 the particle number:

```
set terminal postscript color
set pointsize 0.48
set output 'tmpplot.ps'
set title "FODO phase-space test"
set xlabel 'x'
set ylabel 'px'
plot 'basisone' using 3:($1==1 ? $4 : NaN) title 'particle 1' with points pointtype 1 , \
     'basisone' using 3:($1==2 ? $4 : NaN) title 'particle 2' with points pointtype 2 , \
     'basisone' using 3:($1==3 ? $4 : NaN) title 'particle 3' with points pointtype 3 , \
     'basisone' using 3:($1==4 ? $4 : NaN) title 'particle 4' with points pointtype 4
```
MAD-X calls GNUPLOT as a subprocess, which writes `tmpplot.ps`; this is appended to `plot.ps` (from file=plot); `gnu_plot.gp` and `tmpplot.ps` are then discarded. The second PLOT repeats the process (p. 124).

#### 18.5 Second example (pp. 124-125)
Individual files `basis.obs0001.p000i`, i=1..4 (verbatim):

```
// track particles
track, file=basis, dump;
 start, x= 2e-3, px=0, y= 2e-3, py=0;
 start, x= 4e-3, px=0, y= 4e-3, py=0;
 start, x= 6e-3, px=0, y= 6e-3, py=0;
 start, x= 8e-3, px=0, y= 8e-3, py=0;
 run,turns=1024;
endtrack;
```
```
// plot trajectories
setplot, post=1;
title, "FODO phase-space test";
plot, file=plot, table=trackfodo, trackfile=basis, noversion, multiple,
      haxis=x, vaxis=px, particle=1,2,3,4;
plot, file=plot, table=trackfodo, trackfile=basis, noversion, multiple,
      haxis=y, vaxis=py, particle=1,2,3,4;
```
The generated GNUPLOT file (verbatim, including the column "5:4" for particle 4 as printed; note (not in source): the other three use 3:4, so "5:4" looks like a typo in the manual):

```
plot 'basis.obs0001.p0001' using 3:4 title 'particle 1' with points pointtype 1 , \
     'basis.obs0001.p0002' using 3:4 title 'particle 2' with points pointtype 2 , \
     'basis.obs0001.p0003' using 3:4 title 'particle 3' with points pointtype 3 , \
     'basis.obs0001.p0004' using 5:4 title 'particle 4' with points pointtype 4
```
(the preceding `set` lines are the same as in 18.4.)

#### 18.6 MAD-X plugins (p. 126)
A plug-in mechanism extends MAD-X without linking at build time; the plug-in is loaded by the dynamic linker. Plugin support must be compiled in: variable `PLUGIN SUPPORT` at the top of every MAD-X makefile must be "YES". Default plug-in search directory `$HOME/.madx/plugins`; otherwise the directory must be in the dynamic linker config (on SLC3 `/etc/ld.so.conf`) or in `LD_LIBRARY_PATH`. Existing plug-in: RPLOT. The interface is not fully defined, the "Example" and "PROGRAMMERS MANUAL" sections are empty.

#### 18.7 RPLOT (pp. 127-128)
RPLOT is a plug-in that uses ROOT (needs ROOT installed before compilation and use).
- `RVIEWER;` (run by issuing `rviewer;`): graphical plotting tool, also for parametric (knob) results. Draws lattice functions along the layout, or at a given position as a function of one or two knobs; GUI to set knob values and plot formatting; screen display (the standard PLOT works only in batch); saves ps, gif, pdf, ROOT macro and others.
- RTRACKSTORE: stores tracking data in ROOT NTuple/Tree format (column-wise I/O, automatic ZIP compression). Currently only for PTC TRACKLINE.
- Installation: `tar xvzf rplot-X.XX.tgz`, `cd rplot`, `make install` (pp. 127-128). Examples section: "To be continued".

### Part IV: MAD-X Modules (PDF 129)
Title page only (printed page 127).

### Chapter 19. SURVEY (PDF 130-131)

The SURVEY command computes the geometrical layout, the coordinates of all elements in a global reference system, usable for installation. To get coordinates in a given system, the initial coordinates and angles can be specified (p. 130).

```
SURVEY, SEQUENCE=string, FILE= string, PERM ALIGN SURVEY= logical
        X0=real, Y0=real, Z0=real,
        THETA0=real, PHI0=real, PSI0=real;
```
(sic: the manual has no comma after the PERM ALIGN SURVEY attribute; `PERM ALIGN SURVEY` is printed with spaces, note (not in source): probably `PERM_ALIGN_SURVEY` in input.)

| attribute | default | units | meaning | page |
|---|---|---|---|---|
| SEQUENCE | last sequence expanded with USE | - | sequence to survey; actually ignored in favor of the previous USE | 130 |
| FILE | survey | - | external file for the results | 130 |
| PERM ALIGN SURVEY | false | - | if true, output includes the permanent misalignments; the start of each element ends with .ENT and the exit with .EXI | 130 |
| X0, Y0, Z0 | 0.0, 0.0, 0.0 | m | initial horizontal, vertical and longitudinal coordinates | 130 |
| THETA0, PHI0, PSI0 | 0.0, 0.0, 0.0 | rad | initial horizontal angle, vertical angle and transverse tilt | 130 |

Results go to the internal table named "survey" and optionally to the file. Each line has the global coordinates of an element taken at the end of the element (p. 130). The computation uses the element lengths and the rotation angles of SBEND, RBEND, thin MULTIPOLE and thin RFMULTIPOLE only. Rotation angles introduced through the KNL, KSL mechanism for other elements are ignored by SURVEY, by other MAD-X commands and by PTC (p. 130).

Example, "average LHC ring with CERN coordinates" (verbatim, p. 130):

```
REAL CONST R0 = 1.0; ! to obtain the average ring
USE, SEQUENCE=lhcb1;
SURVEY, X0=-2202.21027, Y0=2359.00656, Z0=2710.63882,
        THETA0=-4.315508007, PHI0=0.0124279564, PSI0=-0.0065309236,
        FILE=survey.lhcb1;
```

Warning (pp. 130-131): for a machine built from thick lenses, the circumference changes when the structure is converted to thin lenses with MAKETHIN. This is unavoidable. Only the thick-lens structure must be used for practical purposes.

#### Survey table columns
This chapter does not list the columns of the survey table. The names that the manual defines for the global coordinates (Ch. 1.3, PDF 15-16) are `X`, `Y`, `Z`, `THETA`, `PHI`, `PSI`. The table-access example on PDF 33 uses `tabstring(survey,name,10)`, which returns the name of the 10th element of the survey table. Note (not in source): the standard columns of the SURVEY table (NAME, KEYWORD, S, L, ANGLE, X, Y, Z, THETA, PHI, PSI, GLOBALTILT, ...) are not given in these pages; the column set can be chosen with `SELECT, FLAG=survey, COLUMN=...` by analogy with TWISS, but this is not stated here.

#### Global coordinates (quoted from Ch. 1.3, PDF 15-17, because SURVEY needs them)
The local reference system $(x,y,s)$ of an element is related to the global Cartesian system $(X,Y,Z)$ by three displacements $(X_i,Y_i,Z_i)$ and three angles $(\theta_i,\phi_i,\psi_i)$ (p. 15, Figure 1.2):

| symbol (MAD-X name) | definition | page |
|---|---|---|
| $X$, $Y$, $Z$ | displacement of the local origin along global X, Y, Z (metres) | 15 |
| $\theta$ (THETA) | azimuth: rotation about the global $Y$ axis, between the global $Z$ axis and the projection of the reference orbit onto the $(Z,X)$ plane. Positive THETA is a right-hand screw about $Y$ | 15 |
| $\phi$ (PHI) | elevation angle between the reference orbit and its projection onto the $(Z,X)$ plane. Positive PHI corresponds to increasing $Y$. With only horizontal bends, PHI = 0 and the orbit stays in the $(Z,X)$ plane | 16 |
| $\psi$ (PSI) | roll about the local $s$ axis: angle between the line (intersection of $(x,y)$ plane with $(Z,X)$ plane) and the local $x$ axis. Positive PSI is a right-hand screw about $s$ | 16 |

The angles are not Euler angles. The reference orbit starts at the origin and points along $+Z$; initial local axes $(x,y,s)$ coincide with $(X,Y,Z)$ in this order (p. 16). The reference orbit should be closed and not twisted: the displacement must be periodic with the revolution frequency, the angles periodic modulo $2\pi$. If $\psi$ is not periodic modulo $2\pi$, coupling is introduced (p. 16).

The displacement vector $V$ and orientation matrix $W$ (columns of $W$ are the unit vectors of the local axes $x,y,s$) are

$$V=\begin{pmatrix}X\\Y\\Z\end{pmatrix},\qquad W=\Theta\,\Phi\,\Psi \quad (1.1)$$
$$\Theta=\begin{pmatrix}\cos\theta&0&\sin\theta\\0&1&0\\-\sin\theta&0&\cos\theta\end{pmatrix},\;
\Phi=\begin{pmatrix}1&0&0\\0&\cos\phi&\sin\phi\\0&-\sin\phi&\cos\phi\end{pmatrix},\;
\Psi=\begin{pmatrix}\cos\psi&-\sin\psi&0\\\sin\psi&\cos\psi&0\\0&0&1\end{pmatrix}\quad (1.2)$$

Through element $i$ the recurrence is (p. 16)
$$V_i = W_{i-1}R_i + V_{i-1},\qquad W_i = W_{i-1}S_i \quad (1.3)$$
with $R_i$ the displacement and $S_i$ the rotation of the local system at the exit of element $i$ relative to its entrance.

Straight elements (drift, quadrupole, sextupole, octupole, solenoid, crab cavity, RF cavity, electrostatic separator, closed orbit corrector, monitor), length $L$ (p. 16):
$$R=\begin{pmatrix}0\\0\\L\end{pmatrix},\qquad S=\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}\quad (1.4)$$
A roll of the element about the $s$ axis has no effect on $R,S$ (p. 17).

Bending magnets, bend angle $\alpha$ (p. 17):
$$R=\begin{pmatrix}\rho(\cos\alpha-1)\\0\\\rho\sin\alpha\end{pmatrix},\qquad S=\begin{pmatrix}\cos\alpha&0&-\sin\alpha\\0&1&0\\\sin\alpha&0&\cos\alpha\end{pmatrix}\quad (1.5)$$
A positive bend angle bends to the right, toward negative $x$. For a sector bend $\rho$ is the bend radius; for a rectangular bend $\rho=L/(2\sin(\alpha/2))$. If the magnet is rolled by $\psi$ about $s$: $R\to TR$, $S\to TST^{-1}$ (1.6), with
$$T=\begin{pmatrix}\cos\psi&-\sin\psi&0\\\sin\psi&\cos\psi&0\\0&0&1\end{pmatrix}\quad (1.7)$$
$\psi=\pi/2$ is a bend down (p. 17). Units: $\rho$, $L$, $R$ in m; angles in rad.

Note (not in source): with $W=I$ at the start, one horizontal bend of angle $\alpha$ gives $R=(\rho(\cos\alpha-1),0,\rho\sin\alpha)$, so after a full ring whose bend angles sum to $2\pi$, $\theta$ has changed by $-2\pi$ with the sign convention of (1.5): a positive bend angle makes $\theta$ decrease (the $S$ matrix is a rotation by $-\alpha$ about $Y$ in the $\Theta$ convention). The final X, Z should return to the start for a closed ring.

### Chapter 20. Twiss Module (PDF 132-142)

TWISS calculates the linear lattice functions [3] and optionally the chromatic functions. Coupled functions are computed in the sense of Edwards and Teng [16]; for uncoupled cases they reduce to the C and S functions (p. 132).

```
TWISS, SEQUENCE=seqname, LINE=linename, RANGE=range,
       DELTAP=real{,real}||initial:final:step,
       CHROM=logical, RMATRIX=logical, TAPERING=logical,
       CENTRE=logical, TOLERANCE=real,
       FILE=filename, TABLE=tabname, NOTABLE=logical,
       SECTORMAP=logical, SECTORTABLE=tabname,
       SECTORFILE=filename, SECTORPURE=logical,
       EIGENVECTOR=tabname, EIGENFILE=filename,
       KEEPORBIT=name, USEORBIT=name,
       COUPLE=logical, EXACT=logical,
       RIPKEN=logical, TAPERING=logical
;
```
(verbatim; TAPERING appears twice, and SECTORACC is described below but missing from the syntax box.)

#### TWISS attributes (pp. 132-134)

| attribute | default | meaning | page |
|---|---|---|---|
| SEQUENCE | sequence or line of the latest USE | sequence to compute; mutually exclusive with LINE | 132 |
| LINE | sequence or line of the latest USE | beam line to compute; mutually exclusive with SEQUENCE | 132 |
| RANGE | #S/#E | restrict the calculation to the range | 132 |
| DELTAP | 0.0 | relative energy error, list `real{,real}` (expressions allowed) or `initial:final:step` (constant expressions). Examples: DELTAP=0.001 one value; DELTAP=0.001,0.005 two values; DELTAP=0.001:0.007:0.002 four values (0.001, 0.003, 0.005, 0.007) | 132 |
| CHROM | not printed (logical flag, off unless given) | compute the chromatic functions and the radiation synchrotron integrals. Done without coupling; for a coupled lattice a warning says the chromatic functions can be inaccurate. It also changes how the chromaticities are computed: normally from the first and second order matrices; with CHROM they are recomputed by calculating tunes explicitly at DELTAP and at DELTAP+1.e-6; the tune difference divided by 1.e-6 gives the chromaticity | 132-133 |
| CENTRE | false | compute the linear lattice functions at the centre of the element instead of at its end. Values in tables and files are affected. Because functions are computed inside the element, the closed orbit coordinates in the output also include the misalignment of the element | 133 |
| TOLERANCE | 1.e-6 | maximum closed orbit error (all six components) tolerated in the closed orbit search; valid only for this calculation; COGUESS changes the default for all later searches | 133 |
| FILE | twiss | write a TFS Twiss table to this file; columns selectable with `SELECT, FLAG=twiss` | 133 |
| TABLE | twiss | name of the table with the linear and chromatic functions. If TABLE is given, SELECT column selection is ignored; with both TABLE and FILE, the file holds the full twiss table (all elements as rows, all known Twiss parameters as columns) | 133 |
| NOTABLE | false | do not create the internal twiss table (hence no output file) | 133 |
| RMATRIX | not printed (logical flag, off unless given) | compute the one-turn map at every element and store it in the twiss table. Columns RE, RE11 ... RE66 are added with the SELECT command: `COLUMN, RE` gives all, `COLUMN, REij` gives element ij | 133 |
| SECTORMAP | false | calculate a sector map. By default Rij contains feed-down from higher order maps; switch off with SECTORPURE | 133 |
| SECTORACC | - | save the composition of maps instead of the individual maps of a sector map | 133 |
| SECTORPURE | - | save the transfer map Rij without effects of the higher order map (Tijk). Use this to get the correct format for TRAIN | 133 |
| SECTORTABLE | sectortable | name of the table with the SECTORMAP values; rows and columns tailored with SELECT | 133-134 |
| SECTORFILE | sectormap | file name for the SECTORMAP; to specify output use SECTORTABLE | 134 |
| EIGENVECTOR | - | flag (the box says tabname) to output the eigenvectors at the beginning of the sequence. Multiplying with this matrix brings normalized coordinates to physical coordinates | 134 |
| EIGENFILE | - | file for the EIGENVECTOR output | 134 |
| KEEPORBIT | - | `keeporbit="name"` stores the orbit under this name at the start and at all monitors | 134 |
| USEORBIT | - | `useorbit="name"` uses the start value for the closed orbit search; the values at monitors are used by the threader | 134 |
| COUPLE | - | obsolete MAD-8 option; cannot be set, TWISS in MAD-X is always calculated in coupled mode (Edwards-Teng) | 134 |
| EXACT | false | expand the drift around the actual closed orbit instead of the ideal orbit | 134 |
| RIPKEN | not printed (logical flag, off unless given) | calculate Ripken-Mais Twiss parameters (beta11, beta12, beta21, beta22, alfa11, alfa12, alfa21, alfa22, gamma11, gamma12, gamma21, gamma22) using betx, bety, alfx, alfy, gamax, gamay, R11, R12, R21, R22 as input (the manual writes `gamax, gamay`; note (not in source): these are not columns defined elsewhere on these pages) | 134 |
| TAPERING | not printed (logical flag, off unless given) | adjust the strengths of quadrupoles and sextupoles to compensate the energy offset; triggers a call to TAPER with default parameters and no output file | 134 |

Statement on the longitudinal plane (p. 134): "Twiss calculation is 4D only!" With an active cavity TWISS computes an approximate 6D closed orbit, but the Twiss parameters are 4D only. This can give apparent non-closure of the beta values in the plane with non-zero dispersion. Full 6D Twiss parameters need PTC TWISS.

The tables are suitable for PLOT (p. 134).

#### SUMM table and the variable PT (pp. 134-135)
After a successful TWISS, a summary table named SUMM is created with tunes, chromaticities, etc. as a function of the selected DELTAP values (p. 134). With CHROM the calculation is without coupling (warning for coupled lattices). The summary parameters can be read with the table access functions on the table "SUMM" (p. 135).

"Notice also that in MAD-X, DELTAP is converted to PT, which is used as longitudinal variable. Dispersive and chromatic functions are hence derivatives with respect to PT" (p. 135). The beam direction set by the BV flag is included in the sign of the magnetic field strengths in the table (p. 135).

#### Definitions from Ch. 1 that go with the TWISS and SUMM tables (PDF 22-24)

Longitudinal variables (p. 20-21, printed 18-19): `T` = $-c\Delta t$ in m (positive T = arrives ahead of the reference particle); `PT` = $\Delta E/(p_s c)$ with $p_s=p_0(1+\text{DELTAP})$, dimensionless, nonzero only with synchrotron motion; `DELTAP` = $\Delta p/p_0$, dimensionless, used to normalise all element strengths. Independent variable `S` = arc length along the reference orbit in m. `X`, `Y` in m; `PX = px/p0`, `PY = py/p0` dimensionless (canonical momenta, not slopes).

Because MAD-X uses canonical momenta, the optical-function definitions differ slightly from Courant-Snyder (p. 22). In MAD-X, PT replaces DELTAP as longitudinal variable; since $\text{PT}\approx\beta_0\,\text{DELTAP}$ ($\beta_0$ = relativistic velocity $v/c$; the manual calls it "the relativistic Lorentz factor"), the functions printed by MAD-X must be multiplied by $\beta_0$ a number of times equal to the order of the derivative to get the functions of the literature (p. 22, 23, 24).

Linear lattice functions (p. 22):

| name | definition | units |
|---|---|---|
| BETX | $\beta_x$ | m |
| ALFX | $\alpha_x=-\tfrac12\,\partial\beta_x/\partial s$ | 1 |
| MUX | $\mu_x=\int ds/\beta_x$ | 2$\pi$ |
| DX | $D_x=\partial x/\partial p_t$ | m |
| DPX | $D_{p_x}=(\partial p_x/\partial p_t)/p_s$ | 1 |
| BETY | $\beta_y$ | m |
| ALFY | $\alpha_y=-\tfrac12\,\partial\beta_y/\partial s$ | 1 |
| MUY | $\mu_y=\int ds/\beta_y$ | 2$\pi$ |
| DY | $D_y=\partial y/\partial p_t$ | m |
| DPY | $D_{p_y}=(\partial p_y/\partial p_t)/p_s$ | 1 |
| R11, R12, R21, R22 | coupling matrix | - |

Chromatic functions, defined only for the PT derivative (pp. 22-23):

$$W_x=\sqrt{a_x^2+b_x^2},\quad b_x=\frac{1}{\beta_x}\frac{\partial\beta_x}{\partial p_t},\quad a_x=\frac{\partial\alpha_x}{\partial p_t}-\frac{\alpha_x}{\beta_x}\frac{\partial\beta_x}{\partial p_t}$$
and the same for $y$. $\Phi_x=\arctan(a_x/b_x)$ [2$\pi$] (PHIX, PHIY); DMUX = $\partial\mu_x/\partial p_t$ [2$\pi$]; DDX = $\tfrac12\,\partial^2x/\partial p_t^2$ [m]; DDPX = $\tfrac12(\partial^2 p_x/\partial p_t^2)/p_s$ [1]; the same for y (DMUY, DDY, DDPY). WX, WY are dimensionless [1] (p. 23).

Note on name clash (p. 21): in Ch. 1.7.2 `WX`, `PHIX` also name the Courant-Snyder invariant ($W_X=x_n^2+p_{xn}^2$, units m) and the phase $\phi_x=-\arctan(p_{xn}/x_n)/2\pi$ of the normalised coordinates, which are different quantities from the chromatic WX, PHIX above. Normalised coordinates use eigenvectors $E_i$ and $S$: $x_n=\mathrm{Re}(E_1^TSZ)$, $p_{xn}=\mathrm{Im}(E_1^TSZ)$ (and with $E_2$, $E_3$ for y and t), $Z=(x,p_x,y,p_y,t,p_t)^T$, $S$ the 6x6 symplectic unit matrix with blocks $\begin{pmatrix}0&1\\-1&0\end{pmatrix}$ on the diagonal (p. 21-22).

SUMM table variables (pp. 23-24):

| variable | definition | units |
|---|---|---|
| LENGTH | length of the machine | m |
| ORBIT5 | $-T=c\Delta t$ component of the closed orbit | m |
| ALFA | momentum compaction factor $\alpha_c$ | 1 |
| GAMMATR | transition energy $\gamma_{tr}$ | 1 |
| Q1 | horizontal tune | 1 |
| DQ1 | horizontal chromaticity $dq_1=\partial Q_1/\partial p_t$ | 1 |
| BETXMAX | largest $\beta_x$ | m |
| DXMAX | maximum of $\lvert D_x\rvert$ | m |
| DXRMS | r.m.s. of $D_x$ | m |
| XCOMAX | maximum of absolute horizontal closed orbit deviation | m |
| XRMS | r.m.s. of horizontal closed orbit deviation | m |
| Q2 | vertical tune | 1 |
| DQ2 | vertical chromaticity $dq_2=\partial Q_2/\partial p_t$ | 1 |
| BETYMAX | largest $\beta_y$ | m |
| DYMAX | maximum of $\lvert D_y\rvert$ | m |
| DYRMS | r.m.s. of $D_y$ | m |
| YCOMAX | maximum of absolute vertical closed orbit deviation | m |
| YCORMS | r.m.s. of vertical closed orbit deviation | m |
| DELTAP | $\Delta p/p_0$ | 1 |
| SYNCH_1 ... SYNCH_5 | first to fifth synchrotron radiation integrals (expressions of ref. [6], assume the beam goes through the centre of each element, ignore closed orbit effects) | (units not printed) |
| SYNCH_6, SYNCH_8 | sixth and eighth integrals as defined in [7]; six needed for radiation in quadrupoles, eight for the partition function at off-momentum | (units not printed) |

(The manual writes `SYNCH 1` with a space.) There is no SYNCH_7. The manual says the first five integrals describe an ideal machine and the EMIT module should be used for the general case; 6 and 8 should also be used with caution (p. 24). The chromaticity convention is discussed under "How the momentum compaction, GAMMATR and dispersion are defined" below.

#### How the momentum compaction, GAMMATR and dispersion are defined
- ALFA and GAMMATR are listed in SUMM as "momentum compaction factor $\alpha_c$" and "transition energy $\gamma_{tr}$" (p. 23). The pages give no formula for them, no statement of the sign convention of $\alpha_c$, and no statement of what GAMMATR is when $\alpha_c<0$. The BEAM chapter does give the slip factor $\eta=1/\gamma^2-1/\gamma_t^2$ (eq. 7.3, PDF 60), so $\eta>0$ below transition in MAD-X's convention. Note (not in source): the usual relation is $\gamma_{tr}=1/\sqrt{\alpha_c}$; whether MAD-X prints a negative or imaginary value for $\alpha_c<0$ is not stated here and has to be checked in a run. The beam block also holds `ALFA` (momentum compaction), `DTBYDS` (phase slip factor), `DELTAP`, `FREQ0`, `CIRC` as variables "computed and stored by some modules" and not settable with BEAM (Ch. 7.1, PDF 60-61).
- Dispersion: DX = $\partial x/\partial p_t$ (m), DPX = $(\partial p_x/\partial p_t)/p_s$ (p. 22). It is a derivative with respect to PT, not DELTAP. Using $p_t\approx\beta_0\delta_p$ (Ch. 39, below), $\partial x/\partial\delta_p=\beta_0\,\partial x/\partial p_t$, so the physical dispersion is DX multiplied by $\beta_0$ (p. 22). At 0.8 GeV kinetic energy $\beta_0$ is about 0.842 (Note (not in source): from $E=0.938+0.8$ GeV), so the difference between DX and the literature dispersion is about 16 percent at injection and about 0.5 percent at 8 GeV ($\beta_0=0.9946$).
- Chromaticity: the manual defines DQ1 $=\partial Q_1/\partial p_t$ (p. 23) and says that derivatives with respect to PT must be multiplied by BETA once per derivative order to compare with the usual definitions (p. 22-23). For CHROM it says the tunes are computed for a momentum deviation DELTAP and DELTAP+1.e-6 and the tune difference divided by 1.e-6 gives the chromaticity (p. 133); it does not say whether this step is converted to PT. The two statements do not settle the factor between them. Note (not in source): if DQ1 is $\partial Q/\partial p_t$, then $dQ/d\delta=\beta_0\,$DQ1 (0.842 DQ1 at 0.8 GeV kinetic energy). Check in a run: compute Q at DELTAP $=\pm10^{-4}$ with two TWISS calls and compare the slope with DQ1.

Relation between PT and DELTAP (Ch. 39, PDF 272-273, quoted because it fixes the above). With $c=1$: $p_t=(E-E_0)/P_0$ (39.1), $\delta_p=(P-P_0)/P_0$ (39.2), $E=\sqrt{P^2+m_0^2}=\sqrt{P_0^2(1+\delta_p)^2+m_0^2}$ (39.3), $E=P_0p_t+E_0=P_0p_t+P_0/\beta_0$ (39.4). Squaring and using $P_0^2/\beta_0^2=P_0^2+m_0^2$ (39.6) gives
$$1+\delta_p=\sqrt{p_t^2+\frac{2p_t}{\beta_0}+1}\quad(39.8),\qquad 2\delta_p+\delta_p^2=p_t^2+\frac{2p_t}{\beta_0}\quad(39.9).$$
For $p_t\ll1$ keep the leading order: $p_t\approx\beta_0\,\delta_p$ (39.10). Here $\beta_0=v_0/c$ of the reference particle, $E_0$, $P_0$ its energy and momentum.

#### 20.1 Twiss parameters for a period (pp. 135)
Simplest form, periodic solution for the last beamline or sequence in a USE statement, DELTAP = 0, no chromatic functions; tables "TWISS" and "SUMM" are made in memory, no file is written:

```
TWISS;
```
With chromatic functions for several DELTAP (for DELTAP=0 if none given); tables "tabname" and "SUMM" in memory, no file:

```
TWISS, DELTAP=real{,real}, CHROM, TABLE=tabname;
```
Example (verbatim):
```
USE, period=OCT;
TWISS, DELTAP=0.001, CHROM;
```
computes the periodic solution and chromatic functions for the line OCT at DELTAP=0.001.

#### 20.2 Initial values from a periodic line (pp. 135-136)
It is possible to track the lattice functions starting from the periodic solution of another beam line:

```
TWISS, DELTAP=real{,real}, LINE=beamline,
       MUX=real, MUY=real,
       TABLE=tabname;
```
No other attributes should appear. For each DELTAP, MAD-X first finds the periodic solution of `LINE` and uses it as initial condition for tracking the lattice functions. Example (verbatim):

```
CELL:   LINE=(...);
INSERT: LINE=(...);
USE, period=INSERT;
TWISS, LINE=CELL, DELTAP=0.0:0.003:0.001, CHROM, FILE;
```
For four DELTAP values: periodic solution of CELL, then used as initial condition for tracking the functions of CELL; output also goes to file TWISS. (The text says "tracking the lattice functions of the beamline CELL", as printed.) If a beam line has formal arguments, actual arguments are given:

```
CELL(SF,SD): LINE=(...);
INSERT(X):   LINE=(...);
USE, period=INSERT;
TWISS, LINE=CELL(SF1,SD1);
```

#### 20.3 Given initial values (p. 136)
Initial values can be given numerically (open line, transfer line, or a section with a given start):

```
TWISS, BETX=real, ALFX=real, MUX=real,
       BETY=real, ALFY=real, MUY=real,
       DX=real, DPX=real, DY=real, DPY=real,
       X=real, PX=real, Y=real, PY=real,
       T=real, PT=real,
       WX=real, PHIX=real, DMUX=real,
       WY=real, PHIY=real, DMUY=real,
       DDX=real, DDY=real, DDPX=real, DDPY=real,
       R11=real, R12=real, R21=real, R22=real, !coupling matrix
       TABLE=tabname,
       TOLERANCE=real,
       DELTAP=real:real:real;
```
All initial values for linear and chromatic functions are permitted, but BETX and BETY are required. A BETA0 block filled by SAVEBETA can be added; its parameters are overwritten by values explicitly on the command line. The initial conditions cannot depend on DELTAP, so they are correct for only one such value. Units: betas in m, mu in 2pi, X,Y,DX,DY in m, PX,PY,DPX,DPY dimensionless (from Ch. 1).

#### 20.4 SAVEBETA (pp. 136-137)
```
SAVEBETA, LABEL=string, PLACE=string, SEQUENCE=sequencename;
```
Marks a location (PLACE) in an expanded sequence; at the next TWISS a BETA0 block with the given LABEL is saved there. This happens once; repeat SAVEBETA to get a new block at the next TWISS. The block can be used in TWISS and MATCH. The saved values are those at the end of the place. Example (after sequence expansion, verbatim):

```
SAVEBETA, LABEL=sb1, PLACE=mb[5], SEQUENCE=fivecell;
TWISS;
SHOW, sb1;
```
saves and shows the BETA0 block at the end (!) of the fifth element of type mb. General form:

```
USE, period=...;
SAVEBETA, LABEL=name, PLACE=place, SEQUENCE=s_name;
TWISS,...;
```
When TWISS reaches PLACE a BETA0 block with that label is filled with all lattice parameters at that place.

Example 1 (periodic solution of CELL, then track through INSERT with the CELL end conditions, including orbit):
```
USE, period=CELL;
SAVEBETA, LABEL=END, PLACE=#E, SEQUENCE=CELL;
TWISS;
USE, period=INSERT;
TWISS, BETA0=END;
```
Example 2 (same, with beta functions interchanged):
```
USE, period=CELL;
SAVEBETA, LABEL=END, PLACE=#E, SEQUENCE=CELL;
TWISS;
USE, period=INSERT;
TWISS, BETX=END->BETY, BETY=END->BETX;
```

#### 20.5 BETA0 (pp. 137-138)
```
label:    BETA0, BETX=real, ALFX=real, MUX=real,
                 BETY=real, ALFY=real, MUY=real,
                 {etc for linear and chromatic lattice functions};
```
Used as a whole, with overridden values, or by extracting single values (all verbatim):

```
initial:  BETA0, BETX=10., ALFX=0.0, MUX=0.0,
                 BETY=10., ALFY=0.0, MUY=0.0,
                 DX=1., DPX=0.0;
TWISS, BETA0=initial;
```
```
initial:  BETA0, BETX=10., ALFX=0.0, MUX=0.0,
                 BETY=10., ALFY=0.0, MUY=0.0,
                 DX=1., DPX=0.0;
TWISS, BETA0=initial, ALFX=-0.1, ALFY=0.1;
```
```
initial:  BETA0, BETX=10., ALFX=0.0, MUX=0.0,
                 BETY=10., ALFY=0.0, MUY=0.0,
                 DX=1., DPX=0.0;
TWISS, BETX=initial->BETX, BETY=initial->BETY;
```

#### 20.6 Sectormap output (pp. 138-139)
`SECTORMAP` writes the file "sectormap". For each user-selected element it holds the selected coefficients of the kick vector K (6 values), first-order map R (6x6) and second-order map T (6x6x6). A SELECT command applied to the TABLE selects elements and values. Example command (the line is cut at the page margin in the manual, ending `COLUMN=name, po`; the following line of the manual shows the intended columns `name, pos, k1, r11, r66, t111`):

```
TWISS,,SECTORMAP,SECTORTABLE=my sect table; SELECT, FLAG=my sect table, COLUMN=name, po
```
File content (verbatim from the manual, p. 138-139; the printed table name is "MY SECT TABLE", a name with spaces, probably `my_sect_table` in an actual file):

```
@ NAME      %13s   "MY SECT TABLE"
@ TYPE      %09s   "SECTORMAP"
@ TITLE     %08s   "no-title"
@ ORIGIN    %19s   "MAD-X 3.04.62 Linux"
@ DATE      %08s   "18/12/08"
@ TIME      %08s   "10.33.58"
* NAME                 POS               K1                 R11            R66   T111
$ %s                   %le               %le                %le            %le   %le
"FIVECELL$START"       0                 0                  1              1     0
"SEQSTART"             0                 0                  1              1     0
"QF.1"                 3.1               -1.305314637e-05   1.042224745    1     0
"DRIFT 0"              3.265             7.451656548e-21    1              1     0
"MSCBH"                4.365             -1.686090613e-15   0.9999972755   1     0.006004411526
"CBH.1"                4.365             0                  1              1     0
"DRIFT 1"              5.519992305       -6.675347543e-21   1              1     0
"MB"                   19.72000769       2.566889547e-18    1.000000091    1     -4.135903063e-25
"DRIFT 2"              21.17999231       -1.757758802e-20   1              1     0
"MB"                   35.38000769       2.822705549e-18    1.000000091    1     -4.135903063e-25
"DRIFT 2"              36.83999231       2.480880093e-20    1              1     0
"MB"                   51.04000769       3.006954115e-18    1.000000091    1     -4.135903063e-25
"DRIFT 3"              52.21             -4.886652187e-20   1              1     0
...
```
Filtering to drifts:
```
SELECT, FLAG=my sect table, CLASS=drift,
        COLUMN=name, pos, k1, r11, r66, t111;
```
Coefficient names: K1...K6; R11 ... R16, R21 ... R66 (6x6, $R_{ij}$ = effect on coordinate i of coordinate j); T111, T121, ..., T161, T112, ..., T166, ..., T666 ($T_{ijk}$ = combined effect on coordinate i of coordinates j and k) (p. 139). The maps are the accumulated maps between selected elements; they include alignment and field errors. Together with the starting closed orbit (from the standard twiss file) they allow tracking over sectors instead of element per element. Effects of higher order are included in Rij; SECTORPURE disables this, and should be used when interfacing TRAIN (p. 139).

#### 20.7 Beam threader (p. 140)
In a machine with magnetic and alignment errors the beam may not circulate and the closed orbit finder may not converge. The THREADER simulates beam steering: it measures the trajectory at monitors repeatedly and corrects with upstream correctors. It runs whenever TWISS does a trajectory or closed orbit search, if enabled:

```
OPTION, THREADER;
OPTION, -THREADER;
```
(enable and disable). At each monitor the threader compares the trajectory reading with a reference; if the difference exceeds the threshold it searches backwards for the first corrector that efficiently cancels it, calculates the kick, and recomputes the trajectory from that corrector. Kicks add to existing kicks. In a closed orbit search it is active in the first turn only. The reference is zero by default; it can come from a previous orbit calculation if the current TWISS has USEORBIT and a previous TWISS had KEEPORBIT (threading into a machine with orbit bumps).

```
THREADER, VECTOR={xmax, ymax, att};
```
| item | default | meaning |
|---|---|---|
| xmax, ymax | 0.005, 0.005 | threshold orbit excursions (units not printed) beyond which the threader acts |
| att | 1.0 | attenuation factor: fraction of the calculated kick applied (0.5 applies 50 percent) |

#### 20.8 Closed orbit guess (p. 141)
```
COGUESS, X=real, PX=real, Y=real, PY=real, T=real, PT=real,
         TOLERANCE=real,
         CLEAR=logical;
```
X, PX, Y, PY, T, PT: first guess of the fixed point at the start of the lattice for all future closed orbit searches, if different from zero. TOLERANCE (default 1.e-6): required precision of the closed orbit search. CLEAR (default false): resets the tolerance to its default and cancels the earlier COGUESS guess. Example (verbatim):

```
COGUESS, X=1.e-3;
...
TWISS;
...
COGUESS, Y=-2.e-3;
...
TWISS;
...
COGUESS, CLEAR;
...
TWISS;
...
```

#### 20.9 Coupling (pp. 141-142)
TWISS uses the Edwards-Teng approach for $\beta$, $\alpha$, $\phi$. The one-turn map is written (p. 141)
$$M=V\,U\,V^{-1},$$
with $M$ the symplectic one-turn map, $U$ a symplectic decoupled block-diagonal matrix, $V$ a symplectic "rotation" matrix. Initial coupling parameters are computed from the decoupled $U$.
If $M_1$ is the one-turn matrix at point 1, $M_2$ at point 2, and $M_{12}$ the transfer matrix from 1 to 2, then
$$M_2=M_{12}\,M_1\,M_{12}^{-1},$$
$$U_2=V_2^{-1}M_2V_2=V_2^{-1}M_{12}M_1M_{12}^{-1}V_2=(V_2^{-1}M_{12}V_1)\,U_1\,(V_1^{-1}M_{12}^{-1}V_2).$$
Hence (p. 142)
$$U_2=W_{12}\,U_1\,W_{12}^{-1},\qquad W_{12}\equiv V_2^{-1}M_{12}V_1 ,$$
so $V_2W_{12}=M_{12}V_1$: $V_2$ is used to compute the coupling parameters and $W_{12}$ to propagate to the end of the element. $V_2$ can be chosen so that $W_{12}$ is block-diagonal or off block-diagonal. (Checked against the page image of p. 141; p. 142 equations read from the text layer.)

For a weakly coupled lattice MAD-X always uses the block-diagonal solution: the larger tune (mode 1) is associated with the x plane, the smaller (mode 2) with y, by convention. In a highly coupled lattice, mode 1 may be associated with y and mode 2 with x at some places. Switching this association while propagating through the lattice is called "modes flip" (uses the off-block-diagonal $W_{12}$). When a flip is triggered there is an additional stability check on whether the Twiss calculation can be done with or without flip (p. 142).

Related statements outside Ch. 20: the standard Edwards-Teng parameters fail near full coupling (the x-x' and y-y' phase-space ellipses lose their hole): $R_{ij}$ and betas become large or infinite, or betas negative. The Ripken-Mais parameters are always defined (at full coupling beta11 ~ beta12 and beta21 ~ beta22). The RIPKEN flag computes Mais-Ripken parameters from the Edwards-Teng ones by a transformation and therefore also fails when the Edwards-Teng parameters are ill defined; PTC TWISS is then needed (chapter with notes on known problems, PDF 270-271; chapter number not checked). In the 4-D case beta11 = $\beta_x^I$, beta12 = $\beta_x^{II}$, beta21 = $\beta_y^I$, beta22 = $\beta_y^{II}$; uncoupled: beta11 = betx, beta22 = bety, beta12 = beta21 = 0, alfa11 = alfx, alfa22 = alfy (Ch. 34, PDF 245-246).

#### 20.10 Intermediate values (p. 142)
`SELECT, FLAG=interpolate` selects locations inside elements where TWISS writes values to the TFS table instead of at the element end:

```
SELECT, FLAG=interpolate, SEQUENCE=string, RANGE=string, CLASS=string,
        CLEAR,
        SLICE=integer,
        STEP=real,
        AT={real, ...};
```
| attribute | meaning |
|---|---|
| SEQUENCE, RANGE, CLASS | optional filters on the elements |
| CLEAR | remove interpolation positions |
| SLICE | slice with a fixed number of slices |
| STEP | slice every STEP metres |
| AT | slice at given locations, as fraction of the node length |

Each selection specifies exactly one of the actions CLEAR, SLICE, STEP, AT and overrides previous selections for the matching elements. Note: this may behave unexpectedly with CENTRE (p. 142).

#### Columns of the TWISS table
These chapters do not give a full column list. The columns whose names are defined in the manual (Ch. 1, PDF 22-23) are: NAME, S (position, m, at the end of the element unless CENTRE), BETX, ALFX, MUX, DX, DPX, BETY, ALFY, MUY, DY, DPY, R11, R12, R21, R22, and with CHROM WX, PHIX, DMUX, DDX, DDPX, WY, PHIY, DMUY, DDY, DDPY; also X, PX, Y, PY, T, PT (closed orbit), RE11 ... RE66 (RMATRIX), BETA11 ... with RIPKEN. Column selection: `SELECT, FLAG=twiss, COLUMN=name, s, betx, ...` (PDF 33 line, example in Ch. 1/2 elsewhere), ignored if TABLE is given (p. 133).

#### No stable solution
The pages state only: the closed orbit may fail to converge in a machine with errors, and the threader can be used (p. 140); COGUESS gives a starting guess and a tolerance (p. 141); the Edwards-Teng parameters become ill defined near full coupling (PDF 270); the CHROM chromaticity is computed without coupling (p. 132). The text does not say what TWISS prints when the one-turn matrix is unstable (for example a tune on an integer or half-integer resonance, or $|{\rm Tr}\,M|>2$ in a plane), and gives no message text. Note (not in source): in practice MAD-X reports that no closed orbit or periodic solution was found, and the Twiss and SUMM tables are not filled; this must be confirmed in a run of the actual MAD-X binary.

## Design recipes and rules

1. Periodic solution of a ring: `USE, SEQUENCE=...; TWISS;` gives tunes, betas, dispersion for DELTAP=0 and writes tables TWISS and SUMM in memory (p. 135). Add `FILE=name` to write a TFS file (p. 133).
2. Chromaticity: add `CHROM` (tunes computed at DELTAP and DELTAP+1.e-6, tune difference divided by 1.e-6, p. 133). Several momenta: `DELTAP=a:b:step` or a comma list (p. 132). Chromatic functions are in PT units (p. 135, 22).
3. Dispersion in literature units: multiply DX, DPX by $\beta_0$ (once per derivative order, p. 22). For ring checks at 0.8 GeV kinetic energy ($\beta_0\approx0.84$) this matters (Note (not in source)).
4. Peak betas, max dispersion and closed orbit rms are available directly as SUMM variables BETXMAX, BETYMAX, DXMAX, DYMAX, XCOMAX, YCOMAX (p. 23-24); read them with `TABLE(SUMM, ...)` (p. 135; examples of use in MATCH constraints elsewhere in the guide: `CONSTRAINT, EXPR= TABLE(SUMM,DQ1)=QPRIME;`).
5. Transition energy and momentum compaction: read ALFA and GAMMATR from SUMM (p. 23). The sign convention and behaviour for negative $\alpha_c$ are not documented here.
6. Optics at element centre or inside elements: `CENTRE` (p. 133) or `SELECT, FLAG=interpolate, SLICE=n` (p. 142). Plot with `PLOT, ..., INTERPOLATE` (p. 120).
7. Plot of beta and dispersion along s with the beamline drawing above (p. 119-121); a typical call built from the documented attributes: `PLOT, HAXIS=s, VAXIS1=betx,bety, VAXIS2=dx, ...` (Note (not in source): this call is assembled from the attribute list, not an example in the manual; VAXIS and VAXIS1..4 are mutually exclusive, so use either one VAXIS or VAXISi).
8. Fit a ring into a tunnel with SURVEY: run `USE, SEQUENCE=ring; SURVEY, X0=, Y0=, Z0=, THETA0=, PHI0=, PSI0=, FILE=...;` on the thick-lens sequence (p. 130-131). The table gives the global X, Z (and Y) of the end of every element. Set the start coordinates and THETA0 to the survey frame of the tunnel, as the LHC example does (p. 130). Note (not in source): check the closure: end X, Z equal the start values and the final THETA changed by $2\pi$ in magnitude, otherwise the bend angles do not sum to $2\pi$ or the sequence has a gap. To check clearance, compare the printed X, Z of element ends with the tunnel wall coordinates. Note (not in source): the columns give the element end only; the entrance is obtained from the previous row, and the transverse extent of the element has to be added by hand, since SURVEY gives only the reference orbit. For a vertical offset use Y0; PHI0 is the initial vertical angle and PSI0 the initial roll (p. 130).
9. Use thick lenses for geometry: MAKETHIN changes the circumference (p. 130-131).

## Relevance to the Booster replacement design

- Req. 1 (circumference 474.2 m): SURVEY gives the geometry, the SUMM variable LENGTH gives the machine length (p. 23, 130). The warning about MAKETHIN says to use the thick-lens sequence for circumference and geometry (p. 130-131).
- Req. 3 (stable TWISS solution): `TWISS;` on the ring sequence; options and behaviour near failure in the Ch. 20 text above (no explicit failure message documented). 4D only, cavities give approximate 6D orbit (p. 134).
- Req. 6 (no transition crossing): ALFA and GAMMATR in SUMM (p. 23). Definitions and sign convention are not given in these pages. The meaning of DX as $\partial x/\partial p_t$ (p. 22) is needed to compute $\alpha_c$ by hand from the dispersion and curvature: use $\beta_0\cdot$DX at each energy (Note (not in source)).
- Req. 9 (fit in 10 ft tunnel): SURVEY global coordinates (p. 130, Ch. 1 p. 15-17) with element-end coordinates, and the rule that only SBEND, RBEND, thin MULTIPOLE and thin RFMULTIPOLE rotations count (p. 130).
- Req. 10 (minimise peak betas): SUMM BETXMAX, BETYMAX, DXMAX (p. 23). They can be read with the table access function (p. 135). Note (not in source): MATCH can then constrain them through an expression; the MATCH syntax is in `05_ch21_ch23_match_aperture.md`.
- Req. 4 and 8 (spacing, injection straight): not covered here; element positions come from SURVEY or the TWISS table S column.
- Not applicable: tracking-plot examples and RPLOT are generic; the LHC example numbers are not relevant.

## Caveats

- This chapter set has no list of TWISS or SURVEY output columns; the lists above are assembled from Ch. 1 and examples and are marked.
- The manual does not define ALFA and GAMMATR or their sign convention (only $\eta=1/\gamma^2-1/\gamma_t^2$, eq. 7.3, PDF 60), nor the failure behaviour of TWISS. Do not assume; run MAD-X and check.
- DISPERSION, DPX, DDX and chromaticities DQ1, DQ2 are derivatives with respect to PT, not DELTAP (p. 22, 135, 24). The conversion $p_t\approx\beta_0\delta_p$ is the leading-order relation (Ch. 39).
- The manual text calls $\beta_0$ the "relativistic Lorentz factor"; Ch. 39 (39.4, 39.6) shows it is $v/c$.
- The syntax box of TWISS lists TAPERING twice and omits SECTORACC; EIGENVECTOR appears with value `tabname` in the box but is described as a logical flag. The PLOT and SURVEY syntax boxes use spaces in names that are underscores in input files (probably an artefact of the typesetting).
- The `SELECT` line in 20.6 is cut at the page margin in the source.
- 20.2 text says "tracking the lattice functions of the beamline CELL" as printed; the example USEs INSERT but TWISS uses LINE=CELL.
- Ch. 18.5: the generated GNUPLOT line for particle 4 reads `5:4` where `3:4` would be expected.
- SURVEY SEQUENCE attribute is ignored (the sequence of the last USE is used) (p. 130).
- Version of the manual: the user said 5.08.01 (from the task description); no version is printed on the pages read here.

## References cited in the source

Numbered references on these pages that matter for lattice design (only the numbers are printed on these pages; the full entries are in the bibliography of the guide, outside these pages):
- [3] Courant and Snyder (cited in Ch. 1.7.3 for the linear lattice functions; author names as in the text of that section, full entry not on these pages).
- [10] TFS (Ch. 15 introduction).
- [16] Edwards and Teng (coupled functions in TWISS, pp. 132, 134).
- [6], [7] synchrotron radiation integrals (Ch. 1.7.5).
- [41] G. Ripken, [42] G. Ripken and F. Willeke, "Methods of Beam Optics" (Ch. 34).
