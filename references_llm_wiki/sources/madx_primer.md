---
title: A MAD-X Primer
authors: W. Herr and G. Sterbini, BE Department, CERN, 1211-Geneva 23
year: 2017 (July)
identifier: CERN BE Department note (no report number printed); based on a presentation at a CERN Accelerator School (CAS) course on optics design
source_file: references/MADX_Primer.pdf
pages: 43
type: tutorial
topics: [madx, lattice-design, lattice-optimization, beam-parameters]
---

# A MAD-X Primer

PDF page numbers equal the printed page numbers (title page is page 1, unnumbered; the text starts on p. 2). Pages: 1-43 all covered. Text layer was good; figures 2 and 3 were viewed as images.

## Summary

Introductory note for new MAD-X users. It covers the coordinate system and conventions, the input syntax (variables, expressions, deferred expressions), how to define elements (classes, dipoles, quadrupoles, sextupoles, correctors, multipoles, markers), how to define a SEQUENCE (explicit positions, `FROM`, WHILE loops, macros), the commands BEAM, CALL, USE, TWISS, SELECT, PLOT, MATCH (global, local, orbit bump), error assignment (EALIGN, EFCOMP), orbit correction (CORRECT), thin-lens tracking (MAKETHIN, TRACK) and PTC tracking, and how to run MAD-X. Four full worked examples for a model of the CERN SPS (6912 m, 108 cells, 450 GeV protons) are listed in Appendix 1 with their TWISS output. It does not mention SURVEY, SAVE, RBEND/SBEND attribute details beyond the basics, or RF. It is a CERN SPS example, not a Booster; the syntax is what transfers. The note refers to the MAD-X reference manual for everything not shown (p. 2, p. 9).

## Key numbers

All numbers below are from the SPS example (not the Booster) unless stated; they are useful as a reference output to check a working MAD-X installation.

| Quantity | Value | Units | Context | Page |
|---|---|---|---|---|
| Ring length `circum` | 6912.00 | m | SPS example | 19 |
| Cells `ncell` | 108 | - | `lcell = circum/ncell` = 64 m | 19 |
| `lquad` | 3.085 | m | quadrupole length | 19 |
| `lmb` | 6.260 | m | bend length (declared, used only in example 4 as `l=lmb`) | 19, 38 |
| `lsex` | 1.0 | m | sextupole length | 19 |
| Bends per cell | 8 | - | each thin multipole `knl={2.0*pi/(8*ncell)}` = 7.272e-3 rad (arithmetic: 2 pi / 864) | 19 |
| `kqf` | +1.4631475E-02 | 1/m^2 | focusing quad k1 | 19 |
| `kqd` | -1.4643443E-02 | 1/m^2 | defocusing quad k1 | 19 |
| `ksf` | +2.0284442E-02 | 1/m^3 | focusing sextupole k2 | 19 |
| `ksd` | -3.8394267E-02 | 1/m^3 | defocusing sextupole k2 | 19 |
| Beam energy | 450 | GeV | total energy (the BEAM `ENERGY` attribute) | 21 |
| Proton mass in output | 0.938271998 (ex. 1, 4); 0.9382720814 (ex. 3, MAD-X 5.03.06) | GeV | table header | 23, 28 |
| PC | 449.999021827 | GeV/c | ex. 1 header | 23 |
| GAMMA | 479.605062241 | - | ex. 1 header | 23 |
| Tunes Q1, Q2 (ex. 1) | 26.58, 26.62 | - | after matching `kqf, kqd` | 22 |
| Chromaticities DQ1, DQ2 (ex. 1) | -33.5615573, -33.5984800 | - | natural, sextupoles listed but cell sextupole strengths already set | 22 |
| ALFA (momentum compaction) | 1.6807003e-03 | - | ex. 1, MAD-X sign/convention not stated in note | 22 |
| GAMMATR | 24.3924182 | - | ex. 1 | 22 |
| BETXMAX, BETYMAX (ex. 1) | 107.54431, 107.49731 | m | | 22 |
| DXMAX, DXRMS (ex. 1) | 2.5680113, 1.9304378 | m | | 22 |
| Fig. 2 beta range | about 20 to 108 | m | plot between s = 600 and 900 m | 12 |
| Fig. 2 dispersion range | about 1.3 to 2.57 | m | plot between s = 600 and 1800 m | 12 |
| Fig. 3 bump height | 0.005 | m | closed vertical bump, 5 mm at BPMV8 | 14-15 |

## Content

### 1 Introduction (p. 2)

MAD-X (Methodical Accelerator Design) objectives listed (p. 2): read elements and their sequence from a file; calculate optics parameters from a machine description; define and compute (match) desired properties; simulate and correct machine imperfections; simulate beam dynamics. Circular and linear machines are handled. A machine needs: properties of all elements, strengths of all active elements, and the position (order) of all elements (p. 2).

### 2 MAD-X language (pp. 2-4)

2.1 Coordinate system (p. 2, Fig. 1 on p. 3). The reference orbit is the path of a charged particle with reference momentum through the ideal magnets. Coordinates $(x,y,s)$: $x$ is transverse in the bending plane (usually horizontal, positive to the outside), $y$ is orthogonal (usually vertical, positive up), $s$ is the tangent to the reference orbit. The system moves along the reference path. Fig. 1 shows actual orbit, reference orbit and bending radius $\rho$ (no numbers).

2.2 Conventions (pp. 2-3).
- Units: SI for all computations, in particular metre and radian (p. 2).
- Input is a sequence of statements. Free format, `,` as separator, any number of lines, each terminated by `;`. Blank lines have no effect. Not case sensitive except strings in `" "` (pp. 2-3).
- A statement can have a label to re-use it: `LAB01: mycommand;` (p. 3).
- Comments: a single line (not a statement over several lines) by `!` or `//`. A region between `/*` and `*/` (p. 3).

2.3 Variables and expressions (pp. 3-4).
- Numbers are assigned to named parameters: `LENDIP = 8.0;`. MAD-X keywords are protected and cannot be used as variable or label names (p. 3).
- Expressions can replace numbers: `LNFX = 6912.00/(NCELL*(4*LBEND + 2*LQUAD));` (p. 3). Standard functions `SQRT()`, `EXP()`, trigonometric functions and random number generators are available. Example: `ANGLE = 2.0*PI/NBEND;` computes a bend angle from the number of bends `nbend`. `PI` and many other constants and particle properties are predefined (pp. 3-4).
- Deferred expressions (p. 4). Normal `=` evaluates once when the parameter is used: `DX = GAUSS()*0.001;` gives one random number (Gaussian, width 1 mm) that is kept. `:=` is evaluated each time the parameter is used: `DX := GAUSS()*001;` gives a different random number every time (the printed text has `*001`, probably a typo for `*0.001`). The distinction matters for error assignment and for matching.

### 3 Machine description (pp. 4-9)

Strictly required for each element: type and position. Omitted properties take default values; "one should consult the manual to avoid unphysical behaviour" (p. 4).

3.1 Thick and thin elements (p. 4). Thick lenses have finite length; thin lenses have zero length and act as kicks at a position $s$. Thin-lens treatment is fast and symplectic by construction, best for tracking. The loss of precision is large when magnets are long compared with the machine or fringe fields matter. Part of it is recovered by slicing magnets into several thin lenses.

3.2 Element definition (pp. 4-5). Elements are defined through classes. A subclass has its own properties; elements inherit all properties of their class unless specified explicitly, in which case the explicit value overwrites. All numerical attributes can be expressions (p. 4).
```
MQL: QUADRUPOLE, L=5.0;
MQS: QUADRUPOLE, L=1.5;

QFL01: MQL; // Focusing quadrupoles
QFS01: MQS;
QDL01: MQL; // Defocusing quadrupoles
QDS01: MQS;
```
Dipoles are RBEND (rectangular) or SBEND (sector) (p. 5):
```
MBL: RBEND, L=14.3;
MBS: RBEND, L=5.0;
```
"The length of a rectangular bending magnet is by default the arc length." Details are in the reference manual (p. 5).

3.3 Element strengths (pp. 5-6).

3.3.1 Dipoles (p. 5). Strength is given by the bend angle or by the dipole coefficient
$$k_0 = \frac{1}{p/c}\,B_y\,[\mathrm{T}] = \frac{1}{\rho} = \frac{\mathrm{angle}}{l}\ [\mathrm{rad/m}]$$
where $p/c$ is the reference momentum in the units that make $k_0$ come out in 1/m (Note (not in source): $p/c$ in T m, i.e. the magnetic rigidity $B\rho$). In the angle form a finite length must be given. The note's example (p. 5), total of 1132 dipoles:
```
MB001: RBEND, L=14.3, ANGLE=2*PI/1132;                   // Total number of dipoles is 1132
MB001: MBL, ANGLE=2*PI/1132;               // Total number of dipoles is 1132
```
The two are equivalent (the second uses the previously defined subclass `MBL`).

3.3.2 Quadrupoles (pp. 5-6). Normal coefficient
$$k_1 = \frac{1}{p/c}\frac{\partial B_y}{\partial x}\ [\mathrm{T/m}] = \frac{1}{l\,f}$$
(units of the result: 1/m^2; $f$ is the focal length, $l$ the length). Definition with all attributes (p. 5):
```
QF: QUADRUPOLE, L=length, K1=normal strength, K1S=skew strength, TILT=tilt angle;
```
`L` is the magnetic length; `K1`, `K1S` normal and skew strengths; `TILT` is the roll angle about the longitudinal axis, default 0 rad (normal quadrupole). A positive angle is a clockwise rotation. `TILT=pi/4` turns a positive normal quadrupole into a negative skew quadrupole (p. 5). Individual definitions (p. 5):
```
QF005: QUADRUPOLE, L=5.0, K1 = +0.00147235;
QD005: QUADRUPOLE, L=5.0, K1 = -0.00147235;
QF006: QUADRUPOLE, L=5.0, K1 = +0.00147235;
QD006: QUADRUPOLE, L=5.0, K1 = -0.00147235;
QF007: QUADRUPOLE, L=5.0, K1 = +0.00147235;
QD007: QUADRUPOLE, L=5.0, K1 = -0.00147235;
```
or with subclasses (pp. 5-6):
```
QFL: QUADRUPOLE, L=5.0, K1 = +0.00147235;
QDL: QUADRUPOLE, L=5.0, K1 = -0.00147235;

QF005: QFL;
QD005: QDL;
QF006: QFL;
QD006: QDL;
QF007: QFL;
QD007: QDL;
```
The subclass form is "much more convenient and flexible" for many identical quadrupoles (p. 6).

3.3.3 Sextupoles (p. 6).
```
SF007: SEXTUPOLE, L=1.4, K2 = +0.00147235;
```
$$k_2 = \frac{1}{p/c}\frac{\partial^2 B_y}{\partial x^2}\ [\mathrm{T/m^2}]$$
(the page prints the bracket as T/m^2 as the unit of the derivative; the normalised $k_2$ is in 1/m^3). Octupoles etc. are defined in a similar form.

3.3.4 Orbit correctors (p. 6). Keyword `KICKER`; the strength is the deflection angle `KICK` in rad.
```
LKICK = 0.1;
MCV01: VKICKER, L=0.1, KICK:=KCV01;
MCV02: VKICKER, L=LKICK, KICK:=KCV02;
MCH01: HKICKER, L=LKICK, KICK:=KCH01;
MC001: KICKER, L=0.1, VKICK:=KXV001, HKICK:=KXH001;
```
`VKICKER` and `HKICKER` act in the vertical and horizontal plane; `KICK` refers to that plane only. The single class `KICKER` serves both planes and then needs `HKICK` and `VKICK`. Individual names allow independent settings. Declaring the kicks as deferred expressions (`:=`) lets them be changed explicitly or by the program (matching, correction) (p. 6).

3.4 Multipoles (p. 7). Keyword `MULTIPOLE`: zero-length (thin) elements with one or more components of any order. Up to order 20 can be defined.
```
MPM: MULTIPOLE;
MPLE01: MPM, LRAD=0.0, TILT=angle,
        KNL={kn0 L, kn1 L, kn2 L, kn3 L,....},
        KSL={ks0 L, ks1 L, ks2L, ks3 L,....};
```
`KNL` and `KSL` are normal and skew components multiplied by the magnetic length. Leading zeros must be filled for components that do not exist (the position in the list sets the order). `LRAD` is a fictitious length used only for synchrotron radiation; for lattice functions it can be a dummy value (p. 7). Thin quadrupole, thin dipole, general order-n element (p. 7):
```
QFT: MPM, LRAD=0, KNL={0, kn1 L, 0, 0 };
MBT: MPM, LRAD=0, KNL={kn0 L, 0, 0, 0 };
NL:  MPM, LRAD=0, KNL={0, 0, ..., kn L, 0, 0, 0 };
```
More than one non-linear strength may be given (combined function elements).

3.5 Markers (p. 7). `MARKER` is an inactive element used as a reference:
```
START IP: MARKER, AT = 1839.872;
```
(printed with a space in the name, an underscore is meant: `START_IP`). Lattice functions are calculated at markers if they are in a sequence; they matter for matching. A complete list of keywords and predefined classes is in the reference manual.

3.6 Element position in a SEQUENCE (pp. 7-8). The machine is a sequence, defining element order.
```
seq name: SEQUENCE, REFER=CENTRE, LENGTH=6912.00;
...
...
MQF05 : MQL, AT = 256.0000;
BPMH05 : MONITOR, AT = 1.75, FROM=MQF05;
MCH05 : HKICKER, AT = 2.10, FROM=MQF05;
MBL05.002: MBL, AT = 265.9000;
MBL05.002: MBL, AT = 278.1000;
MQD05 : MQL, AT = 288.0000;
BPMV05 : MONITOR, AT = 1.75, FROM=MQD05;
MCV05 : VKICKER, AT = 2.10, FROM=MQD05;
MBL05.003: MBL, AT = 297.9000;
MBL05.004: MBL, AT = 310.1000;
...
...
ENDSEQUENCE;
```
(As printed: `seq name` stands for a single name, and the two `MBL05.002` lines are printed with the same name, which violates the unique-name rule the note states; the second is presumably a typo.) `SEQUENCE`/`ENDSEQUENCE` open and close the definition. `AT` is the position relative to the beginning of the sequence; `FROM=element` makes `AT` relative to an existing element. `LENGTH` (also written `L`) is the total length, given in the header line. `REFER` is `CENTRE`, `ENTRY` or `EXIT`: the point of each element that `AT` refers to. Element names must be unique within the sequence. Several sequences with different names can be in one file (p. 8).

Alternative: use class names as element names (all elements then share the class name and cannot be told apart by name), assuming `BPM`, `MCV` etc. were defined as classes (p. 8):
```
...
MBL: MBL, AT = 278.1000;
MQD: MQD, AT = 288.0000;
BPM: BPM, AT = 1.75, FROM=MQD05;
MCV: MCV, AT = 2.10, FROM=MQD05;
MBL: MBL, AT = 297.9000;
MBL: MBL, AT = 310.1000;
...
```
A previously defined sequence can be inserted (nested sequences) (p. 8). Example 1 (appendix) defines the machine with these commands, dipoles thin, quadrupoles and sextupoles thick.

3.7 Repetitive definition for periodic machines (pp. 8-9). Use a `while` loop (macro-language control) after defining `lcell`, `lquad2` (half quad length) and `ncell`:
```
    n = 1;
    while (n < ncell+1) {
    qf: qf,         at=(n-1)*lcell+lquad2;
    lsf: lsf,       at=(n-1)*lcell+lquad2+2.5;
    ch: ch,         at=(n-1)*lcell+lquad2+3.1;
    bpm: bpm,       at=(n-1)*lcell+lquad2+3.2;
    mbsps: mbsps,   at=(n-1)*lcell+lquad2+3.50;
    mbsps: mbsps,   at=(n-1)*lcell+lquad2+9.90;
    mbsps: mbsps,   at=(n-1)*lcell+lquad2+22.10;
    mbsps: mbsps,   at=(n-1)*lcell+lquad2+28.50;
    qd: qd,         at=(n-1)*lcell+lquad2+32.00;
    lsd: lsd,       at=(n-1)*lcell+lquad2+34.50;
    cv: cv,         at=(n-1)*lcell+lquad2+35.10;
    bpm: bpm,       at=(n-1)*lcell+lquad2+35.20;
    mbsps: mbsps,   at=(n-1)*lcell+lquad2+35.50;
    mbsps: mbsps,   at=(n-1)*lcell+lquad2+41.90;
    mbsps: mbsps,   at=(n-1)*lcell+lquad2+54.10;
    mbsps: mbsps,   at=(n-1)*lcell+lquad2+60.50;

    n = n + 1;
}
```
The two sequence definition types are "entirely equivalent". Example 2 (appendix 1.2) uses this and gives output identical to example 1 (p. 9).

### 4 MAD-X commands (pp. 9-11)

4.1 BEAM (p. 9).
```
BEAM, PARTICLE=name, ENERGY=xxx, SEQUENCE=sname;
```
Particle type by name (mass and charge of the most important particles are known) or by `MASS=` and `CHARGE=`. With `SEQUENCE=` the beam is assigned only to that sequence, else to the active sequence. Defaults: particle proton, energy 1 GeV (the note gives no unit; the example uses 450.0 for 450 GeV total energy, see the header `ENERGY 450` on p. 23). Not all attributes matter for optics since normalised values are used, but "it is recommended to specify relevant properties correctly to avoid unexpected problems". Full list of beam quantities in the reference manual.

4.2 Input (pp. 9-10). Statements and commands can be typed on standard input or read from a file:
```
CALL,FILE="filename";
```
The file can contain one or more sequences, part of a sequence, or commands; it is inserted at the position of the call. After a sequence is read:
```
USE, PERIOD=sname;
```
expands the named sequence, inserts the drift spaces and makes it active (p. 10). (The examples also use `use, sequence=cassps;`, p. 27, 39.)

4.3 Actions (p. 10). `TWISS;` computes the linear lattice functions around the machine and operates on the sequence of the last `USE`; a sequence can also be named explicitly on the TWISS command. A summary table is printed after execution.

4.4 Output (p. 10).
```
SELECT,FLAG=TWISS,COLUMN=NAME,S,MUX,BETX,MUY,BETY;
TWISS,FILE="twiss.out";
```
`SELECT` chooses the lattice functions written (full list in the manual). Restricting to a range or element type:
```
SELECT,FLAG=TWISS,RANGE=beg/end;
or: SELECT,FLAG=TWISS,PATTERN="^Q.*";
```
(the pattern is printed as `"ˆQ.*"`, meaning `"^Q.*"`: element names starting with Q). `SELECT` commands act for the `FLAG=` action and can be accumulated or overwritten.

4.5 Graphics (p. 10).
```
SELECT,FLAG=TWISS;
TWISS,FILE="twiss.beta";
PLOT, HAXIS=S, VAXIS=BETX, BETY;
```
plots $\beta_x$ and $\beta_y$ against $s$. `RANGE` can be used with `PLOT`. An output file and a PostScript file are written together.

4.6 Example and TWISS summary (pp. 10-12). After each `TWISS` a summary table `summ` is printed. The SPS example 1 output (pp. 10-11, repeated p. 22):
```
++++++ table: summ

         length                orbit5                  alfa              gammatr
  6.9120000e+03        -0.0000000e+00         1.6807003e-03        2.4392418e+01

             q1                   dq1               betxmax                dxmax
  2.6580000e+01        -3.3561557e+01         1.0754431e+02        2.5680113e+00

          dxrms                xcomax                xcorms                   q2
  1.9304378e+00         0.0000000e+00         0.0000000e+00        2.6620000e+01

            dq2               betymax                 dymax                dyrms
 -3.3598479e+01         1.0749730e+02         0.0000000e+00        0.0000000e+00

         ycomax                ycorms                deltap
  0.0000000e+00         0.0000000e+00         0.0000000e+00
```
Columns: `q1, q2` tunes, `dq1, dq2` chromaticities, `betxmax, betymax`, `dxmax, dxrms`, closed orbit `xcomax, xcorms, ycomax, ycorms`, `alfa` and `gammatr`, `deltap`. Note (not in source): $\gamma_{tr}=1/\sqrt{\alpha}$ gives $1/\sqrt{1.6807\times10^{-3}} = 24.39$, consistent with the table, so `alfa` is the usual positive momentum compaction factor here.

Fig. 2 (p. 12). Two plots from the example-1 commands. Upper: $\beta_x$ and $\beta_y$ (m) against $s$ (m), $s$ from 600 to 900 m, vertical axis 10 to 110 m. Two curves (black and red) oscillate in antiphase, maxima about 107 m (read from figure, approx.) and minima about 20 m. About 11 periods are visible between 600 and 900 m (one per 32 m half-cell pair; the curves peak at the F and D quadrupoles, which are 32 m apart). Lower: $D_x$ (m) against $s$ from 600 to about 1800 m, vertical axis 1.2 to 2.6 m; oscillation between about 1.3 m (minimum) and 2.57 m (maximum), consistent with `dxmax` = 2.568 m (read from figure, approx.). The text says the functions are plotted "between the 10th and 16th quadrupole of the class QD" (the commands in the appendix use `qd[10]/qd[16]` for beta and `qd[10]/qd[36]` for dispersion). Each plot has a small element layout strip on top (quadrupoles and dipoles).

The lattice functions are also written to `twiss.out` (format shown in appendix 10.1.4).

### 5 Matching (pp. 13-14)

Matching adjusts element parameters so that machine properties (Twiss functions at defined positions) meet targets (p. 9, 13). A tutorial on matching exists elsewhere (reference not given in the note).

5.1 Global matching (p. 13). Tune and chromaticity:
```
MATCH, SEQUENCE=CASSPS;
VARY,NAME=KQF, STEP=0.00001;   ! define the elements to be varied
VARY,NAME=KQD, STEP=0.00001;    ! define the elements to be varied
GLOBAL,SEQUENCE=CASSPS,Q1=26.58;        ! define the sequence and the target values
GLOBAL,SEQUENCE=CASSPS,Q2=26.62;        ! define the sequence and the target values
LMDIF, CALLS=10, TOLERANCE=1.0E-21;       ! define the matching method
ENDMATCH;


MATCH, SEQUENCE=CASSPS;
VARY,NAME=KSF, STEP=0.00001;
VARY,NAME=KSD, STEP=0.00001;
GLOBAL,SEQUENCE=CASSPS,DQ1=0.0;
GLOBAL,SEQUENCE=CASSPS,DQ2=0.0;
LMDIF, CALLS=10, TOLERANCE=1.0E-21;
ENDMATCH;
```
The matching commands sit between `MATCH` and `ENDMATCH`. `VARY` names the variable and the initial step; `GLOBAL` gives targets (`Q1`, `Q2` tunes; `DQ1`, `DQ2` chromaticities); `LMDIF` selects the Levenberg-Marquardt method with the maximum number of calls and the tolerance (the target-difference quality). After the match the new strengths are associated with the sequence and a following `TWISS` uses them.

Pitfall (p. 13): this holds only when the strengths are deferred expressions, e.g. `QF: QUADRUPOLE, K1:=KQF;`. Otherwise `KQF`, `KQD` are computed but not assigned to the elements and are not used in later calculations such as TWISS.

5.2 Local and insertion matching (pp. 13-14). To avoid disturbing the rest of the machine, restrict matching to the local region and add constraints for a smooth continuation into the periodic part. Simple constraints use `CONSTRAINT` (p. 13):
```
CONSTRAINT,RANGE=RIGHT,SEQUENCE=CASCELL5,BETX=28.2,BETY=87.0;
```
Three attributes: sequence name, `RANGE` (a single position or a range), and the optical functions to constrain. Symmetric low-beta insertion with four independent quadrupoles, matched only between the elements `left` and `right` (p. 14):
```
MATCH, SEQUENCE=CASCELL5,RANGE=LEFT/RIGHT,BETX=28.2,BETY=87.0;
VARY,NAME=KQ1.L, STEP=0.00001;
VARY,NAME=KQ2.L, STEP=0.00001;
VARY,NAME=KQ3.L, STEP=0.00001;
VARY,NAME=KQ4.L, STEP=0.00001;
CONSTRAINT,RANGE=RIGHT,SEQUENCE=CASCELL5,BETX=28.2,BETY=87.0;
CONSTRAINT,RANGE=IP,SEQUENCE=CASCELL5,BETX=10.0,BETY=1.0;
LMDIF, CALLS=100, TOLERANCE=1.0E-21;
ENDMATCH;
```
The `BETX=28.2,BETY=87.0` on the `MATCH` line are the initial conditions (the lattice parameters at `LEFT`); the constraint at `RIGHT` returns to the same values; at `IP` the targets are $\beta_x$ = 10.0 m, $\beta_y$ = 1.0 m (units m, Note (not in source): the usual MAD-X unit). The note gives no further detail ("For more details on this example see." with the reference missing).

5.3 Matching a vertical orbit bump (p. 14). A 5 mm bump at a monitor, closed with three vertical correctors. At the monitors outside the bump orbit and angle must be zero (closure). `RANGE` names a single position.
```
// Match a vertical orbit bump of 5 mm at monitor BPMV8
MATCH,ORBIT;
CONSTRAINT,RANGE=BPMV5,Y=0.0,PY=0.0;                      // make sure bump is closed
CONSTRAINT,RANGE=BPMV8,Y=0.005;                       // bump is 5 mm vertical
CONSTRAINT,RANGE=BPMV11,Y=0.0,PY=0.0;                     // make sure bump is closed
VARY,NAME=KCV7,STEP=0.0001;
VARY,NAME=KCV9,STEP=0.0001;
VARY,NAME=KCV10,STEP=0.0001;
LMDIF,CALLS=100,TOLERANCE=1.0E-20;
ENDMATCH;
```
This is example 3 in the appendix, using the sequence of example 4 (macro). Fig. 3 (p. 15): vertical orbit $y$ (m) against $s$ (m), $s$ from 100 to about 700 m, $y$ from -0.001 to 0.011 m. The orbit is flat (0) from about 100 to 300 m, rises to a single peak of 0.005 m near $s\approx 400$ m (about 485 m is the position of BPMV8 in the table, p. 29) and returns to zero by about 500 to 600 m (read from figure, approx.). Plot title reads "cassps MAD-X 1.11 03/03/04 11.39.03". The tabulated result is in appendix 10.3 (below).

### 6 Error definition (pp. 14-15)

Alignment and field errors can be assigned to all elements; calculations then include them, and correction procedures are available (p. 14).

6.1 Alignment errors (pp. 14-15).
```
SELECT, FLAG= ERROR, CLASS=MQ;
EALIGN, DX:=GAUSS()*0.0005; DY:=GAUSS()*0.0002;
```
(the first `EALIGN` statement is printed with `;` between `DX` and `DY`; the usual form is a comma.) Assigns misalignments to all quadrupoles of class `MQ` with r.m.s. 0.5 mm horizontal and 0.2 mm vertical, Gaussian. Deferred expressions are essential: the program steps through the sequence and evaluates DX and DY for each selected element each time. With a normal expression they are evaluated once and all elements of the class get the same error (p. 15). A complete list of misalignment options is in the reference manual.

6.2 Angular misalignment (p. 15), also with `EALIGN`, in rad: `DTHETA` rotation around the y axis; `DPHI` rotation around the x axis; `DPSI` rotation around the s axis.

6.3 Field errors (p. 15).
```
SELECT, FLAG= ERROR, CLASS=MB;
EFCOMP, RADIUS:=0.017, ORDER:=0,
DKNR:={0,0,GAUSS()*7E-4,GAUSS()*1E-4,0,0},
DKSR:={0,0,GAUSS()*3E-4,GAUSS()*6E-4,0,0},
```
(printed as shown, ending with a comma; a terminating `;` is needed.) Normal and skew sextupole and octupole components are assigned to dipoles of class `MB`. Errors can be absolute or relative (normalised to the strength of the element); `RADIUS` (reference radius of the measurement, here 0.017 m) and `ORDER` (here 0, i.e. relative to the main dipole field) control which. Details in the manual. The lists `DKNR` and `DKSR` are indexed from order 0: positions 3 and 4 are the sextupole ($n=2$) and octupole ($n=3$) components (Note (not in source): follows from the index-from-zero list convention of KNL).

### 7 Orbit correction (p. 16)

The input comes from the last `TWISS` table, so `TWISS` must run before a correction. Basic statements:
```
CORRECT, PLANE=X, NCORR=20, ERROR=1.0E-04;
```
or
```
CORRECT, MODE=SVD;
```
Details are in the manual.

### 8 Advanced options (pp. 16-18)

Mentioned but not described: beam parameters with radiation, geometrical survey, tracking, physical and dynamic aperture. (SURVEY is named only here, p. 16; no command syntax is given.)

8.1 Particle tracking (pp. 16-17). 20 particles on a circle of radius $100\times10^{-6}$ m in $(x,p_x)$ phase space. Commands between `TRACK` and `ENDTRACK`; initial coordinates by `START`, execution by `RUN`. MAD-X tracking uses thin lenses: a thick lattice must first be converted with `MAKETHIN` (details in the manual). If the whole sequence is already thin, `MAKETHIN` is not needed.
```
MAKETHIN,SEQUENCE=CASSPS;
USE,SEQUENCE=CASSPS;
TRACK;
NSTEP = 20;
RAD = 100.0E-06;
ANGSTP = 2*PI/NSTEP;

N = 0;
WHILE(N <= NSTEP) {
ANG = N*ANGSTP;
XS = RAD*COS(ANG);
XPS = RAD*SIN(ANG);
VALUE, XS,XPS;
START,X=XS,PX=XPS;
N = N + 1;
}
RUN,TURNS=1024;
ENDTRACK;

STOP;
```
Beam-beam elements in tracking may need extra `BEAM` attributes (p. 17). Note (not in source): the loop runs N = 0..20, so 21 particles are started, the first and last coincide.

8.2 PTC tracking (p. 17). PTC allows thick elements:
```
ptc_create_universe;
ptc_create_layout,model=2,method=6,nst=10,exact;

ptc_start, x= 3e-2, px=0, y= 3e-2, py=0;
ptc_start, x= 6e-2, px=0, y= 6e-2, py=0;
ptc_start, x= 9e-2, px=0, y= 9e-2, py=0;
ptc_start, x=12e-2, px=0, y=12e-2, py=0;
ptc_start, x=15e-2, px=0, y=15e-2, py=0;
ptc_start, x=18e-2, px=0, y=18e-2, py=0;
ptc_start, x=21e-2, px=0, y=21e-2, py=0;
ptc_start, x=24e-2, px=0, y=24e-2, py=0;
ptc_start, x=27e-2, px=0, y=27e-2, py=0;

ptc_track,icase=4,closed_orbit,dump,
       turns=1000 ,ffile=1; //onetable, turns=1000, norm_no=4; norm_out

plot, file="PTC_TRACK",table=track,haxis=x,vaxis=px,
      particle=1,2,3,4,5,6,7,8,9, colour=1000, multiple, symbol=3;
plot, file="PTC_TRACK",table=track,haxis=y,vaxis=py,
      particle=1,2,3,4,5,6,7,8,9, colour=1000, multiple, symbol=3;

ptc_track_end;
ptc_end;
```
No explanation of the PTC attributes is given in the note (`model=2`, `method=6`, `nst=10` integration slices per element, `exact`; the meaning of these is not stated).

8.3 Macros (pp. 17-18). Example 2 is rewritten with a macro (example 4, appendix 10.4). Some tasks need distinct element names (orbit correction treats all elements as separate objects). Editing example 1 (every element on its own line) works; the while loop of example 2 fails because two elements must not have the same name. Using macros the while loop gives numbered names (example 3 plus the macro `inst` of example 4). The cell is defined inside the macro `inst`, which takes input parameters from the calling input and can change element names. The correctors, their strength parameters and the monitors get sequence numbers (`ch1`, `kch1`, `bpmh1`, ...). In the example the quadrupoles are misaligned in two planes with Gaussian errors of 0.1 mm (horizontal) and 0.2 mm (vertical) r.m.s. (p. 17); so horizontal and vertical orbits are distorted, with maximum and r.m.s. in the TWISS summary (p. 18).

### 9 How to run MAD-X (p. 18)
- Interactive: start MAD-X and type statements on standard input, or read files with `CALL,FILE="filename";`.
- Batch: redirect an input file to standard input, on UNIX/Linux `madx < inputfile`. Output goes to standard output unless redirected.

### 10 Appendix 1 (pp. 19-42): worked SPS examples

Each example has a sequence file and a MAD-X input file. All use proton, energy 450.0 (GeV).

#### 10.1 Example 1: simplest case, every element listed (pp. 19-24)

Sequence file `spsall.seq` (pp. 19-21), transcribed as printed. The body repeats a 64 m cell 108 times; only the first cell, the first positions of the second and the last positions are transcribed here, the middle is elided in the source by `...` (p. 20).
```
// define the total length
circum=6912.00;

// define number of cells and therefore cell length
ncell = 108;
lcell = circum/ncell;

// define lengths of elements and half lengths
lquad = 3.085;
lmb   = 6.260;
lsex = 1.0;

// forces and other constants;
// element definitions;

// define bending magnet as multipole
mbsps: multipole, lrad=dummy, knl={2.0*pi/(8*ncell)};

// define quadrupole and their strengths
qsps: quadrupole, l=lquad;
qf: qsps, k1:=kqf;
qd: qsps, k1:=kqd;
kqf = 1.4631475E-02;
kqd = -1.4643443E-02;

// define sextupoles for chromaticity correction
lsf: sextupole, l=lsex,k2:=ksf;
lsd: sextupole, l=lsex,k2:=ksd;
ksf = 2.0284442E-02;
ksd = -3.8394267E-02;

// define orbit correctors and beam position monitors
bpm: monitor, l=0.1;
ch: hkicker, l=0.1;
cv: vkicker, l=0.1;

cassps: sequence, refer=centre, l = circum;
start_machine: marker, at = 0;
qf, at = 1.5425;
lsf, at = 4.0425;
ch, at = 4.6425;
bpm, at = 4.7425;
mbsps, at = 5.0425;
mbsps, at = 11.4425;
mbsps, at = 23.6425;
mbsps, at = 30.0425;
qd, at = 33.5425;
lsd, at = 36.0425;
cv, at = 36.6425;
bpm, at = 36.7425;
mbsps, at = 37.0425;
mbsps, at = 43.4425;
mbsps, at = 55.6425;
mbsps, at = 62.0425;
qf, at = 65.5425;
lsf, at = 68.0425;
ch, at = 68.6425;
bpm, at = 68.7425;
mbsps, at = 69.0425;
mbsps, at = 75.4425;
mbsps, at = 87.6425;
mbsps, at = 94.0425;
qd, at = 97.5425;
lsd, at = 100.0425;
cv, at = 100.6425;
bpm, at = 100.7425;
mbsps, at = 101.0425;
mbsps, at = 107.4425;
mbsps, at = 119.6425;
mbsps, at = 126.0425;
qf, at = 129.5425;
lsf, at = 132.0425;
ch, at = 132.6425;
bpm, at = 132.7425;
mbsps, at = 133.0425;
mbsps, at = 139.4425;
mbsps, at = 151.6425;
mbsps, at = 158.0425;
qd, at = 161.5425;
lsd, at = 164.0425;
cv, at = 164.6425;
bpm, at = 164.7425;
mbsps, at = 165.0425;
mbsps, at = 171.4425;
...
...
...
mbsps, at = 6775.6425;
mbsps, at = 6782.0425;
qf, at = 6785.5425;
lsf, at = 6788.0425;
ch, at = 6788.6425;
bpm, at = 6788.7425;
mbsps, at = 6789.0425;
mbsps, at = 6795.4425;
mbsps, at = 6807.6425;
mbsps, at = 6814.0425;
qd, at = 6817.5425;
lsd, at = 6820.0425;
cv, at = 6820.6425;
bpm, at = 6820.7425;
mbsps, at = 6821.0425;
mbsps, at = 6827.4425;
mbsps, at = 6839.6425;
mbsps, at = 6846.0425;
qf, at = 6849.5425;
lsf, at = 6852.0425;
ch, at = 6852.6425;
bpm, at = 6852.7425;
mbsps, at = 6853.0425;
mbsps, at = 6859.4425;
mbsps, at = 6871.6425;
mbsps, at = 6878.0425;
qd, at = 6881.5425;
lsd, at = 6884.0425;
cv, at = 6884.6425;
bpm, at = 6884.7425;
mbsps, at = 6885.0425;
mbsps, at = 6891.4425;
mbsps, at = 6903.6425;
mbsps, at = 6910.0425;
end_machine: marker, at = 6912.00;
endsequence;
```
Structure of one 64 m cell (from the positions above, Note (not in source): offsets are relative to the cell start; `refer=centre`; the cell is "half cell + half cell", each half cell 32 m with 4 bends): QF centre at 1.5425 m (length 3.085 m), sextupole LSF at +2.5 m from the QF centre (4.0425), corrector CH 4.6425, BPM 4.7425, four bends at 5.0425, 11.4425, 23.6425, 30.0425 (spacing 6.4, 12.2, 6.4 m), QD at 33.5425, LSD 36.0425, CV 36.6425, BPM 36.7425, four bends at 37.0425, 43.4425, 55.6425, 62.0425, then the next QF at 65.5425. Bends are thin multipoles (kick 2 pi/(8 ncell) = 7.272e-3 rad each), positions are the bend centres; the thin bends have no length in the sequence, so the drift between elements is what makes the 64 m cell (drift lengths DRIFT_2 etc. in the Twiss table below).

MAD-X input (pp. 21-22):
```
TITLE, s='MAD-X test';

// Read input file with machine description
call file="spsall.seq";
option,-echo;

// Define the beam for the machine
Beam, particle = proton, sequence=cassps, energy = 450.0;

// Use the sequence with the name: cassps
use, period=cassps;

// Define the type and amount of output for the action TWISS
select,flag=twiss,column=name,s,x,y,mux,betx,muy,bety,dx,dy;

// Execute the Twiss command to calculate the Twiss parameters
// Compute at the centres of the elements and write to: twiss.out
twiss,centre,file=twiss.out;

// Plot the horizontal and vertical beta function between the
// 10th and 16th occurence of a defocussing quadrupole
plot, haxis=s, vaxis=x, betx, bety,colour=100,
      range=qd[10]/qd[16];
plot, haxis=s, vaxis=dx, colour=100,
      range=qd[10]/qd[36];

stop;
```
(The comment says beta is plotted, the `vaxis=x, betx, bety` as printed lists `x` first; and `twiss,centre` computes at element centres.) `option,-echo;` switches off echoing of the input. `QD[10]/QD[16]` selects a range by the 10th and 16th occurrence of the class `QD`.

TWISS summary (p. 22) is the same as the table in section 4.6 above. Written `twiss.out` header (p. 23), with the particle data MAD-X computed:
```
@ NAME                 %05s "TWISS"
@ TYPE                 %05s "TWISS"
@ SEQUENCE             %06s "CASSPS"
@ PARTICLE             %06s "PROTON"
@ MASS                 %le              0.938271998
@ CHARGE               %le                         1
@ ENERGY               %le                       450
@ PC                   %le            449.999021827
@ GAMMA                %le            479.605062241
@ KBUNCH               %le                         1
@ BCURRENT             %le                         0
@ SIGE                 %le                         0
@ SIGT                 %le                         0
@ NPART                %le                         0
@ EX                   %le                         1
@ EY                   %le                         1
@ ET                   %le                         1
@ LENGTH               %le                     6912
@ ALFA                 %le        0.00168070032886
@ ORBIT5               %le                        -0
@ GAMMATR              %le            24.3924182122
@ Q1                   %le                    26.58
@ Q2                   %le                    26.62
@ DQ1                  %le           -33.5615573373
@ DQ2                  %le           -33.5984799903
@ DXMAX                %le             2.5680113011
@ DYMAX                %le                         0
@ XCOMAX               %le                         0
@ YCOMAX               %le                         0
@ BETXMAX              %le            107.544319159
@ BETYMAX              %le            107.497305443
@ XCORMS               %le                         0
@ YCORMS               %le                         0
@ DXRMS                %le            1.93043782638
@ DYRMS                %le                         0
@ DELTAP               %le                         0
@ TITLE                %01s "s"
@ ORIGIN               %16s "MAD-X 1.11 Linux"
@ DATE                 %08s "23/10/03"
@ TIME                 %08s "11.36.14"
```
The table header printed (the column selection shown in the file is `NAME S BETX DX`; the input asked for more columns, the note shows only these four; p. 23):
```
* NAME                   S                   BETX                DX
$ %s                     %le                 %le                 %le
```
Table rows (pp. 23-24; `S` is the element centre in m because of the `centre` option; BETX in m, DX in m). First cell and start of the second, as printed:

| NAME | S (m) | BETX (m) | DX (m) |
|---|---|---|---|
| CASSPS$START | 0 | 103.8655173 | 2.523441048 |
| START_MACHINE | 0 | 103.8655173 | 2.523441048 |
| QF | 1.5425 | 107.5443192 | 2.568011301 |
| DRIFT_0 | 3.11375 | 103.7300292 | 2.521784419 |
| LSF | 3.6425 | 101.2568359 | 2.491316849 |
| DRIFT_1 | 4.5925 | 96.90195183 | 2.43657606 |
| MBSPS | 5.0425 | 94.87888064 | 2.410646213 |
| DRIFT_2 | 8.2425 | 81.22989411 | 2.249527296 |
| MBSPS | 11.4425 | 68.87370326 | 2.08840838 |
| DRIFT_3 | 17.5425 | 48.90078374 | 1.825635993 |
| MBSPS | 23.6425 | 33.62561103 | 1.562863606 |
| DRIFT_2 | 26.8425 | 27.4909994 | 1.448286904 |
| MBSPS | 30.0425 | 22.64918345 | 1.333710202 |
| DRIFT_4 | 31.02125 | 21.42644598 | 1.305783529 |
| QD | 33.5425 | 19.51348873 | 1.255914454 |
| DRIFT_0 | 35.11375 | 20.35528979 | 1.278677181 |
| LSD | 35.6425 | 20.93741261 | 1.293764004 |
| DRIFT_1 | 36.5925 | 22.07198555 | 1.320870352 |
| MBSPS | 37.0425 | 22.64918345 | 1.333710202 |
| DRIFT_2 | 40.2425 | 27.4909994 | 1.448286904 |
| MBSPS | 43.4425 | 33.62561103 | 1.562863606 |
| DRIFT_3 | 49.5425 | 48.90078374 | 1.825635993 |
| MBSPS | 55.6425 | 68.87370326 | 2.08840838 |
| DRIFT_2 | 58.8425 | 81.22989411 | 2.249527296 |
| MBSPS | 62.0425 | 94.87888064 | 2.410646213 |
| DRIFT_4 | 63.02125 | 99.31172846 | 2.467043631 |
| QF | 65.5425 | 107.5443192 | 2.568011301 |
| DRIFT_0 | 67.11375 | 103.7300292 | 2.521784419 |
| LSF | 67.6425 | 101.2568359 | 2.491316849 |
| DRIFT_1 | 68.5925 | 96.90195183 | 2.43657606 |

The printout continues for the next cells with identical values shifted by 64 m (QD 97.5425: 19.51348873; QF 129.5425: 107.5443192), then ends with `.........` (p. 24). The rows with names `DRIFT_n` are automatic drifts that `USE` inserted between elements, with the centre positions shown. Note (not in source): the S column of a LSF row (3.6425) differs from the sequence `at` of 4.0425; the Twiss `centre` position of the sextupole is its centre with length 1.0, while `at=4.0425` in the sequence is also the centre; the table value 3.6425 is 0.4 m smaller, and the same offset appears for LSD (35.6425 vs 36.0425). The note does not explain this; the table row may refer to the element entry or the values may come from a different element ordering. Do not rely on it.

#### 10.2 Example 2: use of WHILE (pp. 25-26)

Sequence file `sps.seq`: the same element definitions as example 1 (with `lquad2 = lquad/2.;` added, and without `lmb`), then the sequence uses the loop of section 3.7 (printed on p. 25-26):
```
// sequence declaration;
cassps: sequence, refer=centre, l:=circum;
start_machine: marker, at = 0;

// This defines ONE cell, repeat NCELL times
// to get the full machine
// SPS has 8 bending magnets per cell
   n = 1;
   while (n < ncell+1) {
   qf: qf,         at=(n-1)*lcell+lquad2;
   lsf: lsf,       at=(n-1)*lcell+lquad2+2.5;
   ch: ch,         at=(n-1)*lcell+lquad2+3.1;
   bpm: bpm,       at=(n-1)*lcell+lquad2+3.2;
   mbsps: mbsps,   at=(n-1)*lcell+lquad2+3.50;
   mbsps: mbsps,   at=(n-1)*lcell+lquad2+9.90;
   mbsps: mbsps,   at=(n-1)*lcell+lquad2+22.10;
   mbsps: mbsps,   at=(n-1)*lcell+lquad2+28.50;
   qd: qd,         at=(n-1)*lcell+lquad2+32.00;
   lsd: lsd,       at=(n-1)*lcell+lquad2+34.50;
   cv: cv,         at=(n-1)*lcell+lquad2+35.10;
   bpm: bpm,       at=(n-1)*lcell+lquad2+35.20;
   mbsps: mbsps,   at=(n-1)*lcell+lquad2+35.50;
   mbsps: mbsps,   at=(n-1)*lcell+lquad2+41.90;
   mbsps: mbsps,   at=(n-1)*lcell+lquad2+54.10;
   mbsps: mbsps,   at=(n-1)*lcell+lquad2+60.50;

   n = n + 1;
}
end_machine: marker at=circum;
endsequence;
```
Here the sequence length is a deferred expression `l:=circum`. The input file (p. 26) is identical to example 1 except `call file="sps.seq";`. It gives the same results as example 1 (p. 9).

#### 10.3 Example 3: local orbit bump with the macro-built sequence (pp. 27-37)

MAD-X input (p. 27):
```
// Read input file with machine description
// This machine is constructed with macro
// subroutine INST()
// Match a vertical orbit bump at monitor BPMV8
call file="spsmac.seq";
option,-echo;

// Define the beam for the machine
Beam, particle = proton, sequence=cassps, energy = 450.0;

// Use the sequence with the name: cassps
use, sequence=cassps;

// Match a vertical orbit bump of 5 mm at monitor BPMV8
match,orbit;
constraint,range=bpmv5,y=0.0,py=0.0;
constraint,range=bpmv8,y=0.005;
constraint,range=bpmv11,y=0.0,py=0.0;
vary,name=kcv7,step=0.0001;
vary,name=kcv9,step=0.0001;
vary,name=kcv10,step=0.0001;
lmdif,calls=100,tolerance=1.0E-20;
endmatch;

// Define the type and amount of output
select,flag=twiss,class=monitor,column=name,s,x,px,y,py;
select,flag=twiss,class=hkicker,column=name,s,x,px,y,py;
select,flag=twiss,class=vkicker,column=name,s,x,px,y,py;

// Execute the Twiss command to calculate the Twiss parameters
// Compute at the centre of the element and write to: twiss.out
twiss,save,centre,file=twiss.out;

// Plot the vertical orbit between the
// 1st and 20th beam position monitor
plot, haxis=s, vaxis=y,colour=100,
      vmin=-0.001,vmax=0.011,
      range=bpmv3/bpmv13;

stop;
```
`twiss,save` stores the Twiss results in the sequence for later use.

Result header (p. 28; MAD-X "5.03.06 Linux 64", 01/08/17). Values after the bump match:
| Parameter | Value | Unit |
|---|---|---|
| MASS | 0.9382720814 | GeV |
| ENERGY | 450 | GeV |
| PC | 449.9990218 | GeV/c |
| GAMMA | 479.6050196 | - |
| SIGE | 0.001 | (relative, units not printed) |
| SIGT | 1 | (units not printed) |
| ET | 0.001 | (units not printed) |
| LENGTH | 6912 | m |
| ALFA | 0.001680700304 | - |
| GAMMATR | 24.3924184 | - |
| Q1 | 26.57999179 | - |
| Q2 | 26.62000381 | - |
| DQ1 | 3.56978883e-06 | - |
| DQ2 | -1.062607425e-06 | - |
| DXMAX | 2.568038742 | m |
| DYMAX | 0.004818103644 | m |
| XCOMAX | 1.013227688e-05 | m |
| YCOMAX | 0.00528014163 | m |
| BETXMAX | 107.5573834 | m |
| BETYMAX | 107.5069128 | m |
| XCORMS | 5.241594426e-06 | m |
| YCORMS | 0.0003734569232 | m |
| DXRMS | 1.935785939 | m |
| DYRMS | 0.0003269756843 | m |

(`DQ1`, `DQ2` are near zero because the sextupoles zero the chromaticity in this sequence, unlike example 1 where `DQ1`, `DQ2` are -33.6; the cause is not explained in the note and it may come from the `spsmac.seq` file having different settings than `spsall.seq`; the strengths `ksf`, `ksd` are the same in the listing. Do not rely on this.) Beam header lines `KBUNCH 1, BCURRENT 0, NPART 0, EX 1, EY 1` as in example 1.

Table `* NAME S Y PY` (pp. 28-37): for each of the 108 cells, entries `CHn`, `BPMHn` at s = 4.6425 + 32 (n-1)... (CH n at 4.6425 + 64 (n-1) m for odd rows; specifically CH1 4.6425, BPMH1 4.7425, CV1 36.6425, BPMV1 36.7425, CH2 68.6425, ... CV108 6884.6425, BPMV108 6884.7425). Orbit values: far from the bump they are numerical zero (order 1e-17 m, 1e-19 rad). The bump region (values `S` m, `Y` m, `PY` rad):

| NAME | S (m) | Y (m) | PY (rad) |
|---|---|---|---|
| CV7 | 420.6425 | -1.504250985e-17 | 3.459950221e-19 |
| BPMV7 | 420.7425 | 5.18792727e-06 | 5.18792727e-05 |
| CH8 | 452.6425 | 0.001871650615 | 0.0001210944256 |
| BPMH8 | 452.7425 | 0.001883760057 | 0.0001210944256 |
| CV8 | 484.6425 | 0.005011605378 | -0.0001160537807 |
| BPMV8 | 484.7425 | 0.005 | -0.0001160537807 |
| CH9 | 516.6425 | 0.001538294684 | -3.938736489e-05 |
| BPMH9 | 516.7425 | 0.001534355948 | -3.938736489e-05 |
| CV9 | 548.6425 | 0.0002215207514 | -5.700893845e-05 |
| BPMV9 | 548.7425 | 0.0002209976398 | -5.231115858e-06 |
| CH10 | 580.6425 | 6.43383062e-05 | -1.977576676e-06 |
| BPMH10 | 580.7425 | 6.414054853e-05 | -1.977576676e-06 |
| CV10 | 612.6425 | -9.145202973e-18 | -2.293145808e-06 |
| BPMV10 | 612.7425 | -9.116700315e-18 | 2.850265868e-19 |

So the bump peaks at 5.000 mm at BPMV8 (s = 484.7425 m), and Y returns to numerical zero after the third corrector (CV10 at 612.6425). Here the `CV7`/`CV9`/`CV10` positions are s = 420.6425, 548.6425, 612.6425 m. Units of the table: `Y` in m, `PY` in rad. The remaining rows (cells 11 to 108) are numerical zero, at 1e-17 to 1e-19 level, and are omitted here; the pattern of S positions continues at 32 m steps (CH, BPMH, CV, BPMV).

#### 10.4 Example 4: macros and imperfections (pp. 38-42)

Sequence file `spsmac.seq` (pp. 38-39):
```
// define a subroutine "inst" to insert elements
// with numbering
// all strings "nx" in the macro are replaced by
// the input value of nx.
inst(nx,n,lcell,lquad2): macro = {
   qf: qf,         at=(n-1)*lcell+lquad2;
   lsf: lsf,       at=(n-1)*lcell+lquad2+2.5;
   chnx: hkicker,l=0.0,kick:=kchnx,
                   at=(n-1)*lcell+lquad2+3.1;
   bpmhnx: monitor,l=0.0,
                   at=(n-1)*lcell+lquad2+3.2;
   mbsps: mbsps,   at=(n-1)*lcell+lquad2+3.50;
   mbsps: mbsps,   at=(n-1)*lcell+lquad2+9.90;
   mbsps: mbsps,   at=(n-1)*lcell+lquad2+22.10;
   mbsps: mbsps,   at=(n-1)*lcell+lquad2+28.50;
   qd: qd,         at=(n-1)*lcell+lquad2+32.00;
   lsd: lsd,       at=(n-1)*lcell+lquad2+34.50;
   cvnx: vkicker,l=0.0,kick:=kcvnx,
                   at=(n-1)*lcell+lquad2+35.10;
   bpmvnx: monitor,l=0.0,
                   at=(n-1)*lcell+lquad2+35.20;
   mbsps: mbsps,   at=(n-1)*lcell+lquad2+35.50;
   mbsps: mbsps,   at=(n-1)*lcell+lquad2+41.90;
   mbsps: mbsps,   at=(n-1)*lcell+lquad2+54.10;
   mbsps: mbsps,   at=(n-1)*lcell+lquad2+60.50;

    n = n + 1;
}

// define the total length
circum=6912.0;

// define number of cells and therefore cell length
ncell = 108;
lcell = circum/ncell;

// define lengths of elements and half lengths
lquad = 3.085;
lquad2 = lquad/2.;
lquad3 = 0.0;
lmb   = 6.260;
lmb2 = lmb/2.;
lsex = 1.0;

// forces and other constants;
// element definitions;


// define bending magnet as multipole
mbsps: multipole, lrad=dummy, l=lmb, knl={2.0*pi/(8*ncell)};

// define quadrupole and their strengths
qsps: quadrupole, l=lquad;
qf: qsps, k1:=kqf;
qd: qsps, k1:=kqd;
kqf = 1.4631475E-02;
kqd = -1.4643443E-02;

// define sextupoles for chromaticity correction
lsf: sextupole, l=lsex,k2:=ksf;
lsd: sextupole, l=lsex,k2:=ksd;
ksf = 2.0284442E-02;
ksd = -3.8394267E-02;

// define orbit correctors and beam position monitors
bpm: monitor, l=0.1;
ch: hkicker, l=0.1;
cv: vkicker, l=0.1;

// sequence declaration;
cassps: sequence, refer=centre, l=circum;
start_machine: marker, at = 0;

// This defines ONE cell, repeat NCELL times
// to get the full machine
// SPS has 8 bending magnets per cell
   n = 1;
   while (n < ncell+1) {
// here we call the macro, cell number n is argument
// and used for numbering the elements
      exec inst($n,n,lcell,lquad2);
}
end_machine: marker at=circum;
endsequence;
```
Macro rules shown: a macro is declared `name(arg1,arg2,...): macro = { ... }`; every occurrence of the string `nx` inside the macro text (for example in `chnx`, `kchnx`, `bpmhnx`) is replaced by the argument value, so `exec inst($n,n,lcell,lquad2);` with `n=3` creates `ch3`, `kch3`, `bpmh3`, `cv3`, `kcv3`, `bpmv3`. `$n` passes the current value of `n` as a string for substitution. In the macro the correctors and monitors have `l=0.0` (thin), so the elements `mbsps: multipole ... l=lmb` and the correctors differ from example 1 (`l=0.1`). The correctors' strengths `kchn`, `kcvn` are deferred (`kick:=kchnx`) and are the matching variables of example 3. Pitfall noted: the macro must be used when elements need distinct names; a bare while loop with repeated names fails (p. 17).

Note (not in source): the listing as printed has `n = n + 1;` inside the macro and no increment in the outer `while`; it increments the loop variable through the macro body, which is what makes the loop end. Because `n` is a macro argument and also changed inside, this works only if arguments are passed by name; the note does not discuss it.

MAD-X input (pp. 39-40), including errors:
```
TITLE, s='MAD-X test';

// Read input file with machine description
// This machine is constructed with macro
// subroutine INST()
call file="spsmac.seq";
option,-echo;

// Define the beam for the machine
Beam, particle = proton, sequence=cassps, energy = 450.0;

// Use the sequence with the name: cassps
use, sequence=cassps;

eoption,add=false,seed=62971100;
select,flag=error,pattern="q.*";
ealign,dx:=tgauss(3.0)*1.0e-4,dy:=tgauss(3.0)*2.0e-4;
eprint;

// Define the type and amount of output
select,flag=twiss,class=monitor,column=name,s,x,betx;
select,flag=twiss,class=vkicker,column=name,s,x,betx;
select,flag=twiss,class=hkicker,column=name,s,x,betx;

// Execute the Twiss command to calculate the Twiss parameters
// Compute at the centre of the element and write to: twiss.out
twiss,save,centre,file=twiss.out;

stop;
```
`eoption,add=false,seed=62971100;` sets the random seed (`add=false`: new errors replace earlier ones, not add to them) so the error set is reproducible. `tgauss(3.0)` is a Gaussian truncated at 3 sigma. `select,flag=error,pattern="q.*"` selects all elements whose names start with q (the quadrupoles `qf`, `qd`). `dx` has r.m.s. 0.1 mm (1.0e-4 m) and `dy` 0.2 mm (2.0e-4 m). `eprint;` prints the errors assigned. (The explanations of `eoption`, `tgauss`, `eprint` are mine; the note gives only the input, p. 40. Note (not in source).)

TWISS summary with these misalignments (p. 40):
```
         length           orbit5              alfa         gammatr
  6.9120000e+03   -0.0000000e+00     1.6804423e-03   2.4394290e+01

             q1              dq1           betxmax           dxmax
  2.6580085e+01   -1.2827690e-04     1.0808509e+02   2.6296100e+00

          dxrms             xcomax          xcorms              q2
  1.9361006e+00      3.1098580e-03   1.0489137e-03   2.6620213e+01

           dq2             betymax           dymax           dyrms
-5.1039987e-04       1.0787781e+02   4.0349793e-01   1.5327251e-01

         ycomax             ycorms          deltap
  8.6691696e-03      2.8727246e-03   0.0000000e+00
```
Same data from the file header (p. 41): `ALFA 0.00168044235319`, `GAMMATR 24.3942904601`, `Q1 26.5800856671`, `Q2 26.6202187135`, `DQ1 -0.000128276909332`, `DQ2 -0.000510399876937`, `DXMAX 2.629610492`, `DYMAX 0.403497938523`, `XCOMAX 0.00310985806321`, `YCOMAX 0.0086691696294`, `BETXMAX 108.085099015`, `BETYMAX 107.877818541`, `XCORMS 0.00104891378772`, `YCORMS 0.0028727246142`, `DXRMS 1.93610068609`, `DYRMS 0.153272554514`, MASS 0.938271998, ENERGY 450, PC 449.999021827, GAMMA 479.605062241, LENGTH 6912; ORIGIN "MAD-X 1.11 Linux", DATE "23/10/03", TIME "10.54.36". Effect of the errors relative to example 1 (arithmetic from the numbers): $\beta_{x,max}$ 107.54 to 108.09 m, $\beta_{y,max}$ 107.50 to 107.88 m, $D_x^{max}$ 2.568 to 2.630 m, tune shifts +0.0000085 (Q1) and +0.0002187 (Q2), orbit peak 3.1 mm (x) and 8.7 mm (y), r.m.s. 1.05 mm (x) and 2.87 mm (y), vertical dispersion appears (max 0.40 m, r.m.s. 0.15 m). Note that the chromaticity is about 0 here, as in example 3.

Table `* NAME S X BETX` (pp. 41-42) at the correctors and monitors (selected rows, m):

| NAME | S (m) | X (m) | BETX (m) |
|---|---|---|---|
| CH1 | 4.6425 | 7.270283965e-05 | 96.71513054 |
| BPMH1 | 4.7425 | 7.074377128e-05 | 96.26414369 |
| CV1 | 36.6425 | -0.000609759073 | 22.16791457 |
| BPMV1 | 36.7425 | -0.0006136057601 | 22.29453352 |
| CH2 | 68.6425 | -0.001619774866 | 96.60029697 |
| BPMH2 | 68.7425 | -0.001616493006 | 96.15012782 |
| CV2 | 100.6425 | -0.0006806900062 | 22.20590744 |
| BPMV2 | 100.7425 | -0.0006809745368 | 22.33285114 |
| CH3 | 132.6425 | -0.0006702055164 | 96.69082398 |
| BPMH3 | 132.7425 | -0.0006672287746 | 96.23936818 |
| CV3 | 164.6425 | 0.0002920301383 | 22.11019753 |
| BPMV3 | 164.7425 | 0.0002953017665 | 22.23679301 |
| CH4 | 196.6425 | 0.001157348134 | 96.6649292 |
| BPMH4 | 196.7425 | 0.001154759396 | 96.21335536 |
| CV4 | 228.6425 | 0.000373991881 | 22.08455422 |
| BPMV4 | 228.7425 | 0.0003728320023 | 22.21117154 |
| CH5 | 260.6425 | 1.317974197e-05 | 96.71965263 |
| BPMH5 | 260.7425 | 1.236758651e-05 | 96.26877918 |
| CV5 | 292.6425 | -0.0002913559575 | 22.1823912 |
| BPMV5 | 292.7425 | -0.0002936789916 | 22.30912451 |
| CH6 | 324.6425 | -0.0009131218543 | 96.62975425 |
| BPMH6 | 324.7425 | -0.0009115133179 | 96.17889384 |
| CV6 | 356.6425 | -0.0004721562615 | 22.1454883 |
| BPMV6 | 356.7425 | -0.0004729356669 | 22.27221019 |
| CH7 | 388.6425 | -0.0006096356393 | 96.67763938 |
| BPMH7 | 388.7425 | -0.0006068161018 | 96.22676343 |
| CV7 | 420.6425 | 0.0003186361334 | 22.16647139 |
| BPMV7 | 420.7425 | 0.0003222988135 | 22.29331691 |
| CH8 | 452.6425 | 0.001319551812 | 96.69719699 |
| BPMH8 | 452.7425 | 0.001317680986 | 96.2448662 |
| CV8 | 484.6425 | 0.0008399337545 | 22.0183191 |
| BPMV8 | 484.7425 | 0.0008419042414 | 22.14474739 |
| CH9 | 516.6425 | 0.00127367779 | 96.72628201 |
| BPMH9 | 516.7425 | 0.001269314367 | 96.27522738 |
| CV9 | 548.6425 | -0.0001569946883 | 22.16736164 |
| BPMV9 | 548.7425 | -0.0001625635013 | 22.29406121 |
| CH10 | 580.6425 | -0.001695832426 | 96.63883761 |
| BPMH10 | 580.7425 | -0.001693540175 | 96.18855903 |
| CV10 | 612.6425 | -0.001134640886 | 22.21084481 |
| BPMV10 | 612.7425 | -0.001137909267 | 22.33761433 |
| CH11 | 644.6425 | -0.001891788389 | 96.60737231 |
| BPMH11 | 644.7425 | -0.001885758488 | 96.15696162 |
| CV11 | 676.6425 | 2.602143671e-05 | 22.18437067 |
| BPMV11 | 676.7425 | 3.164251283e-05 | 22.31133474 |
| CH12 | 708.6425 | 0.001604718692 | 96.724361 |
| BPMH12 | 708.7425 | 0.001603215697 | 96.27158303 |
| CV12 | 740.6425 | 0.00126167154 | 21.98294563 |
| BPMV12 | 740.7425 | 0.001264627726 | 22.10929259 |
| CH13 | 772.6425 | 0.001934577849 | 96.74062223 |

The table continues (`.......`) beyond that (p. 42). The beta values at the correctors alternate between about 96.7 m (horizontal correctors, at the QF side, where $\beta_x$ is large) and about 22.2 m (vertical correctors at the QD side).

### References (p. 43)

[1] The CERN Accelerator School Home Page, http://cern.ch/CAS. [2] The MAD-X Home Page, http://cern.ch/madx (reference manual).

## Design recipes and rules

Skeleton of a MAD-X session for a ring, assembled from the note (the order is the note's):
1. Define parameters and element classes (`QUADRUPOLE`, `RBEND`/`SBEND`, `SEXTUPOLE`, `HKICKER`/`VKICKER`, `MONITOR`, `MARKER`), with strengths as deferred expressions (`K1:=KQF`) for everything that will be matched (pp. 4-6, 13).
2. Build the `SEQUENCE` with `REFER=CENTRE` (or `ENTRY`/`EXIT`), `L=` equal to the ring length, one `AT=` per element (optionally `FROM=`), unique element names, closing `ENDSEQUENCE;` (pp. 7-8).
3. Set `BEAM, PARTICLE=PROTON, ENERGY=<total energy GeV>, SEQUENCE=<name>;` (p. 9). Then `USE, SEQUENCE=<name>;` (or `USE, PERIOD=`) (p. 10).
4. Run `SELECT,FLAG=TWISS,COLUMN=...;` then `TWISS,FILE="twiss.out";` and read the summary table (`q1`, `q2`, `dq1`, `dq2`, `betxmax`, `betymax`, `dxmax`, `alfa`, `gammatr`) (pp. 10-11).
5. Match tunes with `MATCH, SEQUENCE=...; VARY, NAME=KQF, STEP=...; GLOBAL, Q1=..; Q2=..; LMDIF, CALLS=.., TOLERANCE=..; ENDMATCH;` (p. 13). Match chromaticity with sextupole strengths and `DQ1=0, DQ2=0`.
6. For insertions: restrict `MATCH` to `RANGE=left/right`, give initial `BETX/BETY` there, add `CONSTRAINT` at the end of the range and at the target point (p. 14).
7. Errors and correction: `SELECT,FLAG=ERROR,CLASS=...;` then `EALIGN`/`EFCOMP` with deferred random expressions; run `TWISS`; then `CORRECT` (pp. 14-16, 40). Set the random seed with `EOPTION,SEED=...` for reproducibility (p. 40).
8. Tracking: `MAKETHIN` then `TRACK ... START ... RUN ... ENDTRACK`, or PTC for thick elements (pp. 16-17).

Pitfalls the note names:
- Variables used in matching must be deferred (`:=`) in the element definition, or the matched value is not applied (p. 13).
- Random errors need `:=` or all elements get the same error (pp. 4, 15).
- Element names in a sequence must be unique (p. 8); a plain while loop with repeated names fails for tasks that need distinct names (e.g. orbit correction), use a macro with name substitution (p. 17).
- Omitted attributes take defaults, which can be unphysical; set beam and element properties explicitly (pp. 4, 9).
- `TWISS` must run before `CORRECT` (p. 16).
- Keywords are protected and cannot be used as names (p. 3). Thin lenses lose accuracy for long magnets (p. 4). Tracking needs thin lenses (`MAKETHIN`) (p. 16).
- All lengths in m, angles in rad, SI units (p. 2).

## Relevance to the Booster replacement design

Requirement numbers refer to `master_prompt.txt`.
- 3 (stable TWISS solution in MAD-X): the note gives the complete command chain from element definition to `TWISS` and the summary table to check stability (tunes `q1`, `q2`, `betxmax`, `betymax`, `dxmax`) (pp. 9-11, 21-22). The SPS example output is a working test case (Q1 = 26.58, Q2 = 26.62, betxmax 107.5 m, `gammatr` 24.39).
- 1 (circumference 474.2 m): `SEQUENCE ... L=` and the cell-length approach `lcell = circum/ncell` with a periodic WHILE loop (pp. 8-9, 25) give the way to enforce the length; a closing marker at `at=circum` is used in the examples.
- 6 (no transition crossing) and 10 (peak beta): `TWISS` writes `gammatr`, `alfa`, `betxmax`, `betymax`, `dxmax` in the summary table (p. 11, 22). Run it at each energy from 0.8 to 8 GeV via the `BEAM` `ENERGY` attribute (total energy, GeV; the note shows energy 450 for 450 GeV; whether kinetic or total for other values is not discussed beyond the table showing `ENERGY 450` with `PC 449.999`, so ENERGY is total energy; p. 23).
- 5 (0.8 to 8 GeV protons): `BEAM, PARTICLE=PROTON, ENERGY=...` (p. 9). Note (not in source): MAD-X `ENERGY` is total energy including the rest mass 0.938 GeV, as the output header here shows. A kinetic energy of 0.8 GeV is a total energy of about 1.738 GeV (arithmetic).
- 2 (magnet fields), 4 (spacing), 8 (injection straight): the note does not give field limits; it gives the `k0 = angle/L`, `k1 = 1/(l f)` definitions so that field = k times $B\rho$ can be computed (pp. 5-6). Element lengths are not auto-checked for overlap by anything in the note; the thin-bend sequence of the SPS (bends as zero-length multipoles at centre positions with explicit drifts) shows how drifts are inserted by `USE` (p. 10, 23). For real magnet lengths use `RBEND`/`SBEND` with `L=` and `ANGLE=` (p. 5). The note does not say what happens if elements overlap.
- 10 (minimize beta): `MATCH` with `CONSTRAINT` on `BETX`, `BETY`, `DX` and `VARY` on quadrupole strengths (pp. 13-14).
- Not covered by the note: RF cavities, `SURVEY`, `SAVE`, space charge, ramping (changing energy), PTC details, `APERTURE`, `RBEND` attribute defaults (`E1`, `E2`, `FINT`), `TWISS` options such as `RMATRIX` or `CHROM`, `TWISS` initial conditions for a non-periodic line (`BETX0`...) other than the `MATCH`-line form.

Not applicable: energy (450 GeV), circumference (6912 m), cell structure and element dimensions of the SPS example; use only the syntax.

## Caveats

- The example numbers are for the SPS and do not apply to the Booster.
- The note was written for MAD-X 1.11 (2003 outputs) and 5.03.06 (2017 output for example 3); older commands may differ in current versions.
- Typos in the source (listed where they occur): `GAUSS()*001`, `START IP`, `seq name`, duplicated element name `MBL05.002`, `;` between the `EALIGN` attributes, missing `;` at the end of the `EFCOMP` statement, `lrad=dummy` (a symbol that is not defined in the listing; MAD-X accepts it because the value is unused by `TWISS`).
- The `twiss.out` `S` column values of the sextupoles (3.6425, 35.6425) differ by 0.4 m from the sequence positions (4.0425, 36.0425); the note does not explain this.
- Example 3's output shows `DQ1`, `DQ2` near zero while example 1 shows about -33.6; the cause is not stated.
- Only a short section of each long table is transcribed; the omitted rows are numerically zero (example 3) or periodic repetition (examples 1 and 4). The vertical-bump table was transcribed from CH/BPM/CV rows 1 to 20 only in pattern, the nonzero rows in full.
- The note does not describe `SURVEY`, `SAVE`, `RBEND` defaults, `MARKER`-less matching of periodic solutions or `TWISS` failure modes (unstable lattice messages).

## References cited in the source

[1] The CERN Accelerator School Home Page, http://cern.ch/CAS
[2] The MAD-X Home Page, http://cern.ch/madx
