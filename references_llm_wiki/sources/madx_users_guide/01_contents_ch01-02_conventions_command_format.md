---
title: "The MAD-X Program (Methodical Accelerator Design), Version 5.08.01, User's Reference Manual (title page, contents, Chapters 1 and 2)"
authors: Laurent Deniau (editor), Hans Grote, Ghislain Roy, Frank Schmidt (CERN)
year: 2023 (title page date: December 15, 2023)
identifier: CERN program library entry T5001; contact mad@cern.ch
source_file: references/MADX_Users_Guide.pdf
pages: 1-39
part: Title page, copyright, table of contents (PDF 1-12); Part I Chapter 1 "Conventions" (PDF 14-25) and Chapter 2 "Command Format" (PDF 26-39). Chapters 3-9 of Part I start at PDF 40 (next page of this series).
type: tutorial
topics: [madx, lattice-design, beam-parameters, lattice-optimization, transition-energy, momentum-compaction]
---

# The MAD-X Program, User's Reference Manual v5.08.01: contents, Chapter 1 Conventions, Chapter 2 Command Format

Page offset: PDF page = printed page + 2 for the main text (printed page 1 of the contents is PDF 3; printed Chapter 1 starts on printed p. 12 = PDF 14). The front matter (title page, copyright) is PDF 1-2, the contents PDF 3-12 (printed pages 1-10, lists of tables and figures included), Part I title page PDF 13 (printed 11). All page references below are PDF pages.

## Summary

MAD-X is a general-purpose tool for charged-particle optics design in alternating-gradient accelerators and beam lines, successor of MAD-8, adapted for the LHC, with the PTC library embedded (p. 1). This page covers the front matter and the first two chapters of the user's manual. Chapter 1 defines the conventions: the local and global reference systems, the sign convention of magnetic fields and multipole strengths, the canonical variables (x, px, y, py, t, pt), the names and definitions of optical functions, chromatic functions, the SUMM table variables (including ALFA and GAMMATR, which are the momentum compaction factor and the transition energy), the TRACK table variables, and the unit table. Chapter 2 defines the input syntax: statements, comments, labels, attribute types, immediate (`=`) versus deferred (`:=`) assignment, operators, built-in functions, random generators, table access functions, predefined constants, regular expressions. For a MAD-X lattice for the Booster replacement, the key points are: deferred assignment for strengths that are matched, the dispersion and chromatic functions are derivatives with respect to PT (not DELTAP), and the units (GeV, MV, MHz, emittance in pi*1e-3 m rad).

## Key numbers

| Quantity | Value | Units | Context | Page |
|---|---|---|---|---|
| Version of the manual | 5.08.01 | | title page | 1 |
| Value of `VERSION` keyword for release 5.02.07 | 50207 | | `value VERSION;` prints `version = 50207`; earlier versions give 0 | 27 |
| Max label length | 16 characters (letter + up to 15 letters, digits, `.`, `_`) | | extra characters are dropped | 28 |
| Proton mass PMASS | 0.93827208816 | GeV | predefined constant | 35 |
| Electron mass EMASS | 0.51099895000e-3 | GeV | predefined constant | 35 |
| Neutron mass NMASS | 0.93956542052 | GeV | | 35 |
| Atomic mass unit UMASS | 0.93149410242 | GeV | | 35 |
| Muon mass MUMASS | 0.1056583715 | GeV | | 35 |
| Speed of light CLIGHT | 2.99792458e8 | m/s | | 35 |
| Elementary charge QELECT | 1.602176634e-19 | A.s | | 35 |
| HBAR | 6.582119569e-25 | MeV.s | | 35 |
| Classical electron radius ERAD | 2.8179403262e-15 | m | | 35 |
| Classical proton radius PRAD | ERAD*EMASS/PMASS | m | | 35 |
| Default random seed (best generator) | 123456789 | | restored with seed value 0 | 32 |
| Number of independent random streams (RAND=best) | 10 | | selected by RANDID=1..10 | 32 |
| Default random generator initial id | 1 | | | 32 |

## Front matter (PDF 1-2)

Title page (p. 1): "The MAD-X Program (Methodical Accelerator Design), Version 5.08.01, User's Reference Manual", Laurent Deniau (editor), Hans Grote, Ghislain Roy, Frank Schmidt, European Laboratory for Particle Physics, Geneva, December 15, 2023. Abstract (p. 1): MAD-X is a general-purpose tool for charged-particle optics design and studies in alternating-gradient accelerators and beam lines. It can handle medium size to very large accelerators. It is the successor of MAD-8 and was specifically adapted to the needs of the design of the LHC. The PTC library of E. Forest is embedded in MAD-X to better support small and low-energy accelerators. A large part of the document is based on the MAD-8 documentation originally written and published by F.C. Iselin. The documentation is updated regularly and is also on the MAD-X website. Comments to mad@cern.ch.

Copyright notice (p. 2): CERN, European Organisation for Nuclear Research, program name MAD-X, CERN program library entry T5001, contact Laurent Deniau, Beams Department, CERN, CH-1211 Geneva 23. Copyright CERN 1990. Collaborating organisations may receive the program and documentation freely and without charge. CERN accepts no liability. The program may not be copied or distributed without permission; the material cannot be sold; CERN should be given credit in all references.

## Table of contents: all 40 chapters (PDF 3-12)

Printed page = PDF page - 2. The page range of a chapter is from its first page to the page before the next chapter (or Part) starts; it is derived from the table of contents. "In wiki" says whether the wiki ingests the chapter (decision of the orchestrator).

| Ch. | Title | Printed pages | PDF pages | In wiki |
|---|---|---|---|---|
| | **Part I Control** | | | |
| 1 | Conventions | 12-23 | 14-25 | yes |
| 2 | Command Format | 24-37 | 26-39 | yes |
| 3 | Program Flow Statements | 38-40 | 40-42 | yes |
| 4 | General Control Statements | 41-47 | 43-49 | yes |
| 5 | File Handling Statements | 48-50 | 50-52 | yes |
| 6 | Table Handling Statements | 51-55 | 53-57 | yes |
| 7 | Beam Handling Statements | 56-61 | 58-63 | yes |
| 8 | Sequence Editor | 62-67 | 64-69 | yes |
| 9 | Save state | 68 | 70 | yes |
| | **Part II Elements, Beamlines and Sequences** | | | |
| 10 | Definition of Elements | 70-72 | 72-74 | yes |
| 11 | Element Types | 73-101 | 75-103 | yes |
| 12 | Range and Class Selection Format | 102-103 | 104-105 | yes |
| 13 | Beam Lines | 104-107 | 106-109 | yes |
| 14 | Sequences | 108-111 | 110-113 | yes |
| | **Part III Input and Output** | | | |
| 15 | TFS File Format | 113 | 115 | yes |
| 16 | Conversion to SixTrack | 114-115 | 116-117 | no |
| 17 | SXF file format | 116 | 118 | no |
| 18 | Plotting data | 117-126 | 119-128 | yes |
| | **Part IV MAD-X Modules** | | | |
| 19 | SURVEY | 128-129 | 130-131 | yes |
| 20 | Twiss Module | 130-140 | 132-142 | yes |
| 21 | Matching Module | 141-154 | 143-156 | yes |
| 22 | EMIT: Equilibrium emittances | 155-156 | 157-158 | no |
| 23 | Physical Aperture | 157-169 | 159-171 | yes |
| 24 | Slicing a sequence into thin lenses | 170-173 | 172-175 | yes |
| 25 | Error Definitions | 174-182 | 176-184 | yes |
| 26 | Orbit Correction | 183-188 | 185-190 | yes |
| 27 | TAPER: strength tapering for energy variation | 189-190 | 191-192 | no |
| 28 | SODD: Second Order Detuning and Distortion | 191-193 | 193-195 | no |
| 29 | Touschek Lifetime and Scattering Rates | 194-196 | 196-198 | no |
| 30 | Intra-Beam Scattering | 197-199 | 199-201 | no |
| 31 | Particle Tracking | 200-221 | 202-223 | no |
| | **Part V PTC Commands** | | | |
| 32 | PTC Set-up Parameters | 223-234 | 225-236 | no |
| 33 | Thick-Lens Tracking Module | 235-242 | 237-244 | no |
| 34 | Ripken Optics Parameters | 243-250 | 245-252 | no |
| 35 | Non-Linear Machine Parameters | 251-253 | 253-255 | no |
| 36 | MAD-X-PTC Auxiliaries | 254-264 | 256-266 | no |
| | **Part VI Trailing Material** | | | |
| 37 | Known Differences to Other Programs | 266 | 268 | yes |
| 38 | MAD-X recipes and pitfalls | 267-269 | 269-271 | yes |
| 39 | Relation between pt and delta p | 270-271 | 272-273 | yes |
| 40 | Contributors to MAD-X | 272-273 | 274-275 | no |

Other parts of the contents (printed page / PDF page): Part I Control p. 11 / 13; Part II Elements, Beamlines and Sequences p. 69 / 71; Part III Input and Output p. 112 / 114; Part IV MAD-X Modules p. 127 / 129; Part V PTC Commands p. 222 / 224; Part VI Trailing Material p. 265 / 267; Change Log p. 274 / 276; Index p. 282 / 284 (to the end of the file, PDF 291).

Lists of tables (p. 11-12): Table 1.1 Physical Units (printed 23); 2.1 Predefined Symbolic Constants (33); 4.1 Flags available to OPTION (43); 7.1 Default Beam Data (59); 15.1 Column Formats in TFS Tables (113); 21.1 Default Matching Weights (149); 23.1 Definition of aperture types (158); 24.1 Best choice of options in MAKETHIN (172).
Lists of figures: 1.1 Local Reference System (12); 1.2 Global Reference System (13); 1.3 Straight Beam Elements (15); 1.4 Rectangular Bending Magnet (16); 1.5 Sector Bending Magnet (17); 11.1-11.3 (83, 96, 97); 23.1-23.7 (160-169); 25.1-25.4 (175-177); 31.1-31.5 (212-216).

Sections of the chapters 3 to 9 that matter for lattice work are listed here only by title; the next page of this series transcribes them: 3 Program Flow (IF/ELSEIF/ELSE, WHILE, MACRO), 4 General Control (EXIT/QUIT/STOP, HELP, SHOW, VALUE, OPTION, EXEC, SET, SYSTEM, TITLE, USE, SELECT, Add2expr), 5 File Handling (ASSIGN, CALL, CHDIR, RETURN, PRINT, PRINTF, RENAMEFILE, COPYFILE, REMOVEFILE), 6 Table Handling (CREATE, DELETE, READTABLE, READMYTABLE, WRITE, SETVARS, SETVARS LIN/KNOB/CONST, FILL, FILL KNOB, SHRINK), 7 Beam Handling (BEAM, RESBEAM, referring to BEAM data, BV FLAG), 8 Sequence Editor (SEQEDIT, FLATTEN, CYCLE, REFLECT, INSTALL, MOVE, REMOVE, REPLACE, EXTRACT, ENDEDIT, SAVE, DUMPSEQU), 9 Save state. Part II: 10 Definition of Elements, 11 Element Types (marker, drift, bending magnet, dipole edge, quadrupole, sextupole, octupole, multipole, solenoid, ..., RF cavity p. 86 printed), 12 Range and Class, 13 Beam Lines, 14 Sequences. Part IV: 19 SURVEY, 20 Twiss (20.1 Twiss parameters for a period, 20.2 initial values from a periodic line, 20.3 given initial values, 20.4 SAVEBETA, 20.5 BETA0, 20.6 sectormap, 20.7 beam threader, 20.8 closed orbit guess, 20.9 coupling, 20.10 intermediate values), 21 Matching (MATCH...ENDMATCH, cell matching, insertion matching, SLOW, VARY, CONSTRAINT, GLOBAL, WEIGHT, LMDIF, MIGRAD, SIMPLEX, JACOBIAN, USE MACRO, examples), 23 Physical Aperture, 24 MAKETHIN, 25 Error definitions, 26 Orbit correction.

# Chapter 1. Conventions (PDF 14-25)

## 1.1 Reference System (p. 14)

The accelerator or beam line is described as a sequence of beam elements placed along a reference orbit. The reference orbit is the path of a charged particle having the central design momentum through idealised magnets with no fringe fields (Figure 1.1). It consists of a series of straight line segments and circular arcs and is defined assuming all elements are perfectly aligned. The tripod of the reference orbit spans a local curvilinear right-handed coordinate system $(x,y,s)$. The local $s$-axis is the tangent to the reference orbit. The two other axes are perpendicular to it: $x$ is in the bend plane and $y$ is perpendicular to the bend plane.

Figure 1.1 (p. 14), "Local Reference System": a sketch of a curved reference orbit with the local axes $x$, $y$, $s$ and the vector $d\vec r$ from the reference orbit to an actual orbit, and the bend radius $\rho$ pointing to the centre of curvature. No numbers or units are printed.

## 1.2 Closed Orbit (p. 14)

Misalignments, field errors, fringe fields and the momentum error make the closed orbit differ from the reference orbit. The closed orbit is described with respect to the reference orbit in the local system $(x,y,s)$ and is evaluated including nonlinear effects. MAD-X computes betatron and synchrotron oscillations with respect to the closed orbit; results are given in the local $(x,y,s)$ system defined by the reference orbit.

## 1.3 Global Reference System (p. 15-16)

The local system $(x,y,s)$ is referred to a global Cartesian system $(X,Y,Z)$ (Figure 1.2). Positions between beam elements are indexed $i=0,\dots,n$. The local system $(x_i,y_i,s_i)$ at position $i$ is defined with respect to $(X,Y,Z)$ by three displacements $(X_i,Y_i,Z_i)$ and three angles $(\theta_i,\phi_i,\psi_i)$.

Figure 1.2 (p. 15): the global axes $X,Y,Z$ in black and the local axes $x,y,s$ in red after translation $(X_i,Y_i,Z_i)$ and rotation $(\theta_i,\phi_i,\psi_i)$. Blue dashed lines show the projections of the local axes on the horizontal $ZX$ plane, green dashed lines show the intersections of the local planes $ys$, $xy$, $xs$ with the $ZX$ plane. The angle $\theta_i$ is drawn in the $ZX$ plane, $\phi_i$ as the elevation of $s$ above that plane, $\psi_i$ as the roll about $s$. No numbers.

Definitions (p. 15-16):

- `X`, `Y`, `Z`: displacement of the local origin in the $X$-, $Y$-, $Z$-direction.
- `THETA` ($\theta$): angle of rotation (azimuth) about the global $Y$-axis, between the global $Z$-axis and the projection of the reference orbit onto the $(Z,X)$-plane. A positive angle forms a right-hand screw with the $Y$-axis.
- `PHI` ($\phi$): elevation angle, the angle between the reference orbit and its projection onto the $(Z,X)$-plane. A positive angle corresponds to increasing $Y$. If only horizontal bends are present, the reference orbit stays in the $(Z,X)$-plane and PHI is always zero.
- `PSI` ($\psi$): roll angle about the local $s$-axis, the angle between the line defined by the intersection of the $(x,y)$-plane and the $(Z,X)$-plane, and the local $x$-axis. A positive angle forms a right-hand screw with the $s$-axis.

The angles $(\theta,\phi,\psi)$ are not the Euler angles. The reference orbit starts at the origin and points by default along $+Z$. The initial local axes $(x,y,s)$ coincide with $(X,Y,Z)$ in this order. The initial values $(X_0,Y_0,Z_0,\theta_0,\phi_0,\psi_0)$ are zero unless the user gives other initial conditions.

Internally the displacement is a vector $V$ and the orientation a unitary matrix $W$ whose column vectors are the unit vectors of the local axes in the order $(x,y,s)$ (p. 16):

$$V=\begin{pmatrix}X\\Y\\Z\end{pmatrix},\qquad W=\Theta\,\Phi\,\Psi \tag{1.1}$$

$$\Theta=\begin{pmatrix}\cos\theta&0&\sin\theta\\0&1&0\\-\sin\theta&0&\cos\theta\end{pmatrix},\quad
\Phi=\begin{pmatrix}1&0&0\\0&\cos\phi&\sin\phi\\0&-\sin\phi&\cos\phi\end{pmatrix},\quad
\Psi=\begin{pmatrix}\cos\psi&-\sin\psi&0\\\sin\psi&\cos\psi&0\\0&0&1\end{pmatrix} \tag{1.2}$$

The reference orbit should be closed and not twisted: the displacement of the local system must be periodic with the revolution frequency, and the position angles must be periodic modulo $2\pi$. If $\psi$ is not periodic modulo $2\pi$, coupling effects are introduced. Advancing through element $i$, MAD-X computes

$$V_i=W_{i-1}R_i+V_{i-1},\qquad W_i=W_{i-1}S_i \tag{1.3}$$

where $R_i$ is the displacement vector and $S_i$ the rotation matrix of the local system at the exit of element $i$ with respect to its entrance.

## 1.4 Local Reference Systems (p. 16-17)

### 1.4.1 Straight beam elements (p. 16-17)

The local system is translated by the element length $L$ along the local $s$-axis. This holds for drift spaces, quadrupoles, sextupoles, octupoles, solenoids, crab cavities, RF cavities, electrostatic separators, closed orbit correctors and beam position monitors.

$$R=\begin{pmatrix}0\\0\\L\end{pmatrix},\qquad S=\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix} \tag{1.4}$$

A rotation of the element about the $s$-axis has no effect on $R$ and $S$ because the rotations before and after the element cancel. Figure 1.3 (p. 17): a rectangle of length $L$ along $s$ with $x_1,y_1$ at entrance and $x_2,y_2$ at exit; no numbers.

### 1.4.2 Bending magnets (p. 17)

For rectangular and sector bends, $R$ and $S$ are functions of the bend angle $\alpha$:

$$R=\begin{pmatrix}\rho(\cos\alpha-1)\\0\\\rho\sin\alpha\end{pmatrix},\qquad S=\begin{pmatrix}\cos\alpha&0&-\sin\alpha\\0&1&0\\\sin\alpha&0&\cos\alpha\end{pmatrix} \tag{1.5}$$

A positive bend angle is a bend to the right, i.e. towards negative $x$. For sector bends $\rho$ is the bend radius; for rectangular bends $\rho=L/(2\sin(\alpha/2))$. If the magnet is rotated about the $s$-axis by an angle $\psi$:

$$\overline R=T R,\qquad \overline S=T S T^{-1} \tag{1.6}$$

$$T=\begin{pmatrix}\cos\psi&-\sin\psi&0\\\sin\psi&\cos\psi&0\\0&0&1\end{pmatrix} \tag{1.7}$$

The special value $\psi=\pi/2$ represents a bend down.

Figures 1.4 and 1.5 (p. 18-19): reference systems of a rectangular bend (Fig. 1.4, straight chord of length $L$, entrance and exit frames $(x_1,y_1,s_1)$, $(x_2,y_2,s_2)$ with pole-face angles $e_1$, $e_2$, bend radius $\rho$ at both ends, bend angle $\alpha$ at the centre of curvature, local $x$ axis at the middle) and of a sector bend (Fig. 1.5, same labels, arc length $L$, radial coordinate $r$ at the middle). The caption of both says the signs of the pole-face rotations $e_1$, $e_2$ are positive as shown (the sign convention is defined only by the drawing and the caption). No numbers.

## 1.5 Sign Conventions for Magnetic Fields (p. 17-19)

Taylor expansion of the field on the mid-plane $y=0$ (note the factorial in the denominator):

$$B_y(x,0)=\sum_{n=0}^{\infty}\frac{B_n x^n}{n!} \tag{1.8}$$

Coefficients (p. 18):

- $B_0$: dipole field, positive in the positive $y$ direction; a positive field bends a positively charged particle to the right.
- $B_1=\partial B_y/\partial x$: quadrupole coefficient; a positive value is horizontal focusing of a positively charged particle.
- $B_2=\partial^2B_y/\partial x^2$: sextupole coefficient.
- $B_3=\partial^3B_y/\partial x^3$: octupole coefficient.

With $h$ the curvature of the reference orbit, the longitudinal component of the vector potential to order 4 is (p. 18):

$$\begin{aligned}A_s=&+B_0\left(x-\frac{h x^2}{2(1+hx)}\right)\\
&+B_1\left(\frac12(x^2-y^2)-\frac h6x^3+\frac{h^2}{24}(4x^4-y^4)+\cdots\right)\\
&+B_2\left(\frac16(x^3-3xy^2)-\frac h{24}(x^4-y^4)+\cdots\right)\\
&+B_3\left(\frac1{24}(x^4-6x^2y^2+y^4)\cdots\right)+\cdots\end{aligned}\tag{1.9}$$

Taking $\vec B=\nabla\times\vec A$ in curvilinear coordinates (p. 19):

$$\begin{aligned}B_x(x,y)=&+B_1\left(y+\frac{h^2}{6}y^3+\cdots\right)\\
&+B_2\left(xy-\frac h6y^3+\cdots\right)\\
&+B_3\left(\frac16(3x^2y-y^3)+\cdots\right)+\cdots\\
B_y(x,y)=&+B_0\\
&+B_1\left(x-\frac h2y^2+\frac{h^2}{2}xy^2+\cdots\right)\\
&+B_2\left(\frac12(x^2-y^2)-\frac h2xy^2+\cdots\right)\\
&+B_3\left(\frac16(x^3-3xy^2)+\cdots\right)+\cdots\end{aligned}\tag{1.10}$$

Both $\nabla\times\vec B$ and $\nabla\cdot\vec B$ vanish up to the order of the $B_3$ term (p. 19). With the magnetic rigidity $B\rho=p_s/q$ (momentum divided by charge), the normalised multipole coefficients are

$$K_n=\frac{qB_n}{p_s}=\frac{B_n}{B\rho} \tag{1.11}$$

Units of $K_n$: m$^{-(n+1)}$ ($K_0=1/\rho$ in m$^{-1}$, $K_1$ in m$^{-2}$, $K_2$ in m$^{-3}$), see Table 1.1 (the table lists "Multipole coefficient, 2n poles: m$^{-n}$"). Note (not in source): the source gives the unit of $K_n$ only through Table 1.1 (p. 25).

## 1.6 Generalisation to normal and skew components (p. 20)

The previous section assumed an expansion at the mid-plane $y=0$, symmetry about the mid-plane, and only the vertical field component. With complex notation for position $(x+iy)$ and field:

$$B_y+iB_x=\sum_{n=0}^{\infty}(b_n+ia_n)\frac{(x+iy)^n}{n^{\,n-1}} \tag{1.12}$$

(The page image shows the denominator as $n^{n-1}$, typeset as in the source; this is not $n!$. Note (not in source): equations (1.15) below use $n!$, so the denominator of (1.12) looks like a typesetting error in the source. I report it as printed.)

Normal and skew multipole coefficients at order $n$:

$$KN_n=q\,b_n/p_s=b_n/B\rho \tag{1.13}$$
$$KS_n=q\,a_n/p_s=a_n/B\rho \tag{1.14}$$

The kicks in each plane are the sum over all components:

$$\Delta P_x-i\Delta P_y=\sum_{n=0}^{\infty}-(KN_n+iKS_n)\frac{(x+iy)^n}{n!} \tag{1.15}$$

The source adds a remark: "need to add references to the $(a_n,b_n)$ field conventions in the magnet world" (p. 20).

## 1.7 Variables (p. 20-25)

Units are given in square brackets, $[1]$ is dimensionless (p. 20).

### 1.7.1 Canonical variables describing orbits (p. 20-21)

| Name | Definition | Units |
|---|---|---|
| `X` | horizontal position $x$ of the (closed) orbit, referred to the ideal orbit | [m] |
| `PX` | horizontal canonical momentum $p_x$ of the (closed) orbit, divided by the reference momentum: $\mathrm{PX}=p_x/p_0$ | [1] |
| `Y` | vertical position $y$ of the (closed) orbit, referred to the ideal orbit | [m] |
| `PY` | vertical canonical momentum: $\mathrm{PY}=p_y/p_0$ | [1] |
| `T` | velocity of light times the negative time difference with respect to the reference particle: $T=-c\Delta t$. A positive T means the particle arrives ahead of the reference particle | [m] |
| `PT` | energy error divided by reference momentum times velocity of light: $\mathrm{PT}=\Delta E/(p_s c)$ with $p_s=p_0(1+\mathrm{DELTAP})$. Non-zero only when synchrotron motion is present. It describes the deviation of the particle from the orbit of a particle with momentum error DELTAP | [1] |
| `DELTAP` | difference between the reference momentum and the design momentum divided by the design momentum: $\mathrm{DELTAP}=\Delta p/p_0$. Used to normalise all element strengths | [1] |
| `S` | independent variable: arc length $s$ along the reference orbit | [m] |

For fully relativistic particles ($\gamma\gg1$, $v=c$, $pc=E$), T and PT agree with the longitudinal variables of reference [2]: T becomes the negative path length difference and PT the fractional momentum error. The reference momentum $p_s$ must be constant to keep the system canonical (p. 21).

### 1.7.2 Normalised variables and other derived quantities (p. 21-22)

Units in brackets as printed ([sqrt(m)] for normalised displacement and momentum, [m] for the invariants, [1] for phases). $E_i$ are the three complex eigenvectors, $Z$ the phase-space vector and $S$ the symplectic unit matrix (Eq. 1.16). The superscript $T$ is the transpose.

| Name | Definition | Units |
|---|---|---|
| `XN` | $x_n=\mathrm{Re}(E_1^T S Z)$ | sqrt(m) |
| `PXN` | $p_{xn}=\mathrm{Im}(E_1^T S Z)$ | sqrt(m) |
| `WX` | horizontal Courant-Snyder invariant $\mathrm{WX}=x_n^2+p_{xn}^2$ | m |
| `PHIX` | $\phi_x=-\arctan(p_{xn}/x_n)/2\pi$ | 1 |
| `YN` | $y_n=\mathrm{Re}(E_2^T S Z)$ | sqrt(m) |
| `PYN` | $p_{yn}=\mathrm{Im}(E_2^T S Z)$ | sqrt(m) |
| `WY` | $\mathrm{WY}=y_n^2+p_{yn}^2$ | m |
| `PHIY` | $\phi_y=-\arctan(p_{yn}/y_n)/2\pi$ | 1 |
| `TN` | $t_n=\mathrm{Re}(E_3^T S Z)$ | sqrt(m) |
| `PTN` | $p_{tn}=\mathrm{Im}(E_3^T S Z)$ | sqrt(m) |
| `WT` | longitudinal invariant $\mathrm{WT}=t_n^2+p_{tn}^2$ | m |
| `PHIT` | $\phi_t=-\arctan(p_{tn}/t_n)/2\pi$ | 1 |

$$Z=\begin{pmatrix}x\\p_x\\y\\p_y\\t\\p_t\end{pmatrix},\qquad
S=\begin{pmatrix}0&1&0&0&0&0\\-1&0&0&0&0&0\\0&0&0&1&0&0\\0&0&-1&0&0&0\\0&0&0&0&0&1\\0&0&0&0&-1&0\end{pmatrix} \tag{1.16}$$

### 1.7.3 Linear lattice functions (optical functions) (p. 22)

Because MAD-X uses the canonical momenta $(p_x,p_y)$ instead of the slopes $(x',y')$, the definitions differ slightly from Courant and Snyder [3]. In MAD-X, PT replaces DELTAP as the longitudinal variable, so dispersive and chromatic functions are derivatives with respect to PT. Since $\mathrm{PT}\approx\mathrm{BETA}\cdot\mathrm{DELTAP}$ (derivation in Chapter 39), where BETA is called "the relativistic Lorentz factor" in the source (Note (not in source): this is the relativistic velocity $\beta=v/c$, as $\mathrm{PT}\approx\beta\,\Delta p/p$), the functions given by MAD-X must be multiplied by BETA a number of times equal to the order of the derivative to get the functions given in the literature.

| MAD-X name | Definition | Units |
|---|---|---|
| `BETX` | amplitude function $\beta_x$ | m |
| `ALFX` | correlation function $\alpha_x=-\tfrac12\,\partial\beta_x/\partial s$ | 1 |
| `MUX` | phase function $\mu_x=\int ds/\beta_x$ | 2$\pi$ |
| `DX` | dispersion of $x$: $D_x=\partial x/\partial p_t$ | m |
| `DPX` | dispersion of $p_x$: $D_{px}=(\partial p_x/\partial p_t)/p_s$ | 1 |
| `BETY` | amplitude function $\beta_y$ | m |
| `ALFY` | $\alpha_y=-\tfrac12\,\partial\beta_y/\partial s$ | 1 |
| `MUY` | $\mu_y=\int ds/\beta_y$ | 2$\pi$ |
| `DY` | $D_y=\partial y/\partial p_t$ | m |
| `DPY` | $D_{py}=(\partial p_y/\partial p_t)/p_s$ | 1 |
| `R11, R12, R21, R22` | coupling matrix | (no definition or units given) |

Note (not in source): a tune in units of 2$\pi$ is the usual tune $Q=\mu(\text{circumference})$; for $\mathrm{PT}\approx\beta\,\mathrm{DELTAP}$ the dispersion of MAD-X is $D_x^{\mathrm{MAD}}=D_x^{\mathrm{literature}}/\beta$, i.e. $D_x^{\mathrm{literature}}=\beta\,D_x^{\mathrm{MAD}}$ (p. 22), with $D^{\mathrm{lit}}=\partial x/\partial(\Delta p/p)$. At 0.8 GeV kinetic energy ($\beta=0.8418$) MAD-X prints a dispersion 1.188 times the literature value.

### 1.7.4 Chromatic functions (p. 22-23)

Same remarks as in 1.7.3: canonical momenta instead of slopes (definitions differ from [4]), derivatives with respect to PT, multiply by BETA once per order of derivative to get literature values. The chromatic functions ([5] and references therein) are:

| MAD-X name | Definition | Units |
|---|---|---|
| `WX` | chromatic amplitude function $W_x=\sqrt{a_x^2+b_x^2}$ with $b_x=\dfrac1{\beta_x}\dfrac{\partial\beta_x}{\partial p_t}$, $a_x=\dfrac{\partial\alpha_x}{\partial p_t}-\dfrac{\alpha_x}{\beta_x}\dfrac{\partial\beta_x}{\partial p_t}$ | 1 |
| `PHIX` | chromatic phase function $\Phi_x=\arctan(a_x/b_x)$ | 2$\pi$ |
| `DMUX` | chromatic derivative of the phase function $\mathrm{DMUX}=\partial\mu_x/\partial p_t$ | 2$\pi$ |
| `DDX` | chromatic derivative of dispersion $D_x$: $\mathrm{DDX}=\tfrac12\,\partial^2x/\partial p_t^2$ | m |
| `DDPX` | $\mathrm{DDPX}=\tfrac12(\partial^2p_x/\partial p_t^2)/p_s$ | 1 |
| `WY` | $W_y=\sqrt{a_y^2+b_y^2}$ with $b_y=\dfrac1{\beta_y}\dfrac{\partial\beta_y}{\partial p_t}$, $a_y=\dfrac{\partial\alpha_y}{\partial p_t}-\dfrac{\alpha_y}{\beta_y}\dfrac{\partial\beta_y}{\partial p_t}$ | 1 |
| `PHIY` | $\Phi_y=\arctan(a_y/b_y)$ | 2$\pi$ |
| `DMUY` | $\mathrm{DMUY}=\partial\mu_y/\partial p_t$ | 2$\pi$ |
| `DDY` | $\mathrm{DDY}=\tfrac12\,\partial^2y/\partial p_t^2$ | m |
| `DDPY` | $\mathrm{DDPY}=\tfrac12(\partial^2p_y/\partial p_t^2)/p_s$ | 1 |

Note: the names WX, WY, PHIX, PHIY are used twice in the manual: in 1.7.2 for the Courant-Snyder invariants and phases of tracking, in 1.7.4 for the chromatic functions (as printed).

### 1.7.5 Variables in the SUMM table (p. 23-24)

After a successful TWISS command a summary table named SUMM is created with:

| Name | Meaning | Units |
|---|---|---|
| `LENGTH` | length of the machine | m |
| `ORBIT5` | the ($\mathrm{ORBIT5}=-T=c\Delta t$) component of the closed orbit | m |
| `ALFA` | momentum compaction factor $\alpha_c$ | 1 |
| `GAMMATR` | transition energy $\gamma_{tr}$ | 1 |
| `Q1` | horizontal tune | 1 |
| `DQ1` | horizontal chromaticity $dq_1=\partial Q_1/\partial p_t$ | 1 |
| `BETXMAX` | largest horizontal $\beta_x$ | m |
| `DXMAX` | maximum of the absolute horizontal dispersion $D_x$ | m |
| `DXRMS` | r.m.s. of the horizontal dispersion $D_x$ | m |
| `XCOMAX` | maximum of the absolute horizontal closed orbit deviation | m |
| `XRMS` | r.m.s. of the horizontal closed orbit deviation | m |
| `Q2` | vertical tune | 1 |
| `DQ2` | vertical chromaticity $dq_2=\partial Q_2/\partial p_t$ | 1 |
| `BETYMAX` | largest vertical $\beta_y$ | m |
| `DYMAX` | maximum of the absolute vertical dispersion $D_y$ | m |
| `DYRMS` | r.m.s. of the vertical dispersion $D_y$ | m |
| `YCOMAX` | maximum of the absolute vertical closed orbit deviation | m |
| `YCORMS` | r.m.s. of the vertical closed orbit deviation | m |
| `DELTAP` | $\Delta p/p_0$ | 1 |
| `SYNCH_1` ... `SYNCH_5` | first to fifth synchrotron radiation integrals | not printed |
| `SYNCH_6` | sixth synchrotron radiation integral | not printed |
| `SYNCH_8` | eighth synchrotron radiation integral | not printed |

(The printed names carry an underscore, `SYNCH 1` in the text layer is `SYNCH_1`; the page image shows the subscript as a space or underscore. I write `SYNCH_n`.) The same remark as in 1.7.3 applies: functions given by MAD-X must be multiplied by BETA once per order of derivative (so DQ1, DQ2 as given by MAD-X are $\partial Q/\partial p_t$, and the literature chromaticity $\partial Q/\partial(\Delta p/p)=\beta\,\mathrm{DQ}$; Note (not in source): this is what the source's rule gives for a first derivative). The first five radiation integrals are defined and computed with the expressions of [6]; they assume the beam goes through the centre of each element and ignore non-zero closed orbits including chromatic orbits, so they are for ideal machines, and the EMIT module should be used in the general case. Integrals 6 and 8 as defined in [7] capture phenomena not in the first five: integral 6 is needed for the radiation in quadrupoles, integral 8 shows how the partition function varies for off-momentum beams. They should be used with caution, EMIT is more precise (p. 24).

### 1.7.6 Variables in the TRACK table (p. 24-25)

RUN writes tables with `X` [m], `PX`, `Y` [m], `PY`, `T` [m] ($T=-c\Delta t$, positive T means arrival ahead of the reference particle) and `PT` (energy difference divided by reference momentum times velocity of light, [1]); `PX`, `PY` are the canonical momenta divided by the reference momentum. For tracking Lyapunov companions the TRACK table defines these dependent expressions: `DISTANCE` (relative Lyapunov distance between the two particles), `LYAPUNOV` (estimated Lyapunov exponent), `LOGDIST` (natural logarithm of the relative distance), `LOGTURNS` (natural logarithm of the turn number).

## 1.8 Physical Units (p. 25)

MAD-X uses units derived from the SI. Table 1.1:

| Quantity | Unit |
|---|---|
| Length | m |
| Angle | rad |
| Quadrupole coefficient | m$^{-2}$ |
| Multipole coefficient, 2n poles | m$^{-n}$ |
| Electric voltage | MV |
| Electric field strength | MV/m |
| Frequency | MHz |
| Phase angles | 2$\pi$ |
| Particle energy | GeV |
| Particle mass | GeV/$c^2$ |
| Particle momentum | GeV/$c$ |
| Beam current | A |
| Particle charge | e (elementary charges) |
| Impedance | M$\Omega$ |
| Emittance | $\pi\times10^{-3}$ m rad |
| RF power | MW |
| Higher order mode loss factor | V/pc |

# Chapter 2. Command Format (PDF 26-39)

## 2.1 Input Statements (p. 26)

Input follows broadly the MAD-9 format: free format, commas as separators; blanks may be separators outside `{...}` enclosures. Blank lines do not matter. Input is not case sensitive except for strings in double quotes. The input is a sequence of statements. A statement may span several lines, several statements may be on one line, and each statement ends with a semicolon. Statements may be grouped in a `{...}` block; then the terminating semicolon can be omitted. Both forms are valid:

```
      if (a < 3) { a=b*b; b=2*b+4; };
```
or
```
      if (a < 3) { a=b*b; b=2*b+4; }
```

## 2.2 Comments (p. 26)

An exclamation mark `!` or a double forward slash `//` makes the rest of the line a comment. A multi-line comment starts with `/*` and ends with `*/`.

## 2.3 Commands (p. 26-27)

General format (the braces are not part of the command; items in braces can be omitted or repeated):

```
        label:      keyword {,attribute} ;
```

Three parts: `label` (required for a definition statement; names the stored command), `keyword` (the action), `attributes` (normally `attribute-name = attribute-value`; the name selects the attribute and the value provides its value). If a value is assigned to an attribute, the attribute name is mandatory. An attribute without an explicit value takes the default from the command dictionary (p. 27).

## 2.4 Keywords (p. 27)

A keyword begins with a letter and consists of letters and digits. Keywords are protected: using one as a label is a fatal error. The keyword `VERSION` (since 5.02.07) contains the version number as a decimal; earlier versions report 0:

```
      X:> value VERSION;
      version = 50207 ;
```

## 2.5 Attribute Types (p. 27)

String, logical, integer, real, expression, range selection. Any integer or real attribute can be replaced by a real expression; expressions are normally deferred, except in the definition of constants where they are evaluated immediately. When a command has a label, MAD-X keeps it in memory, so it can be run again with `EXEC label;` (can be nested).

## 2.6 Variable Declarations (p. 28)

`=` gives the variable the current value of the expression, with no further dependence. `:=` makes the variable depend on the expression: every time the expression changes the variable is re-evaluated, except for `const` variables.

```
       var = expression;
       var := expression;
       real var = expression;        // identical
       real var := expression;       // to above
       int var = expression;         // truncated if expression is real
       int var := expression;
       const var = expression;
       const var := expression;
       const real var = expression;     // identical
       const real var := expression;    // to above
       const int var = expression;      // truncated if expression is real
       const int var := expression;
```

## 2.7 Identifiers or Labels (p. 28)

A label begins with a letter, followed by up to fifteen letters, digits, decimal points (`.`) or underscores (`_`). Characters beyond the sixteenth are dropped (avoid this), and the resulting name must be unique. A label can refer to a keyword, element, beam line, sequence, etc. Keywords are protected (fatal error if used as label).

## 2.8 Command Attributes (p. 28)

- A name or string attribute refers to an object or a string.
- A logical attribute selects or deselects an option.
- An integer attribute is stored as integer data.
- A real attribute is stored as double precision.
- A real expression defines a datum for a command; it may be varied in matching. It is built from operators and operands.
- A constraint specifies a matching constraint.
- A variable name selects a variable to be matched.

## 2.9 Name or String Attributes (p. 28-29)

A name or string attribute often selects one of a set of options, may refer to a user-defined object, or may define a string:

```
      USE, PERIOD=lhc;         // expand the LHC sequence
```
```
      TWISS, FILE=optics;          // specifies the name of the OPTICS output file
```
```
      TITLE, "LHC version 6.2";
```

Case is significant only inside quotes; otherwise all characters are converted to lower case at reading. Strings without blanks need no quotes.

```
      CALL, FILE = "my.file";
      CALL, FILE = my.file;
      CALL, FILE = MY.FILE;
      CALL, FILE = "MY.FILE";
      CALL, FILE = 'MY.FILE';
```

In the first three cases MAD-X reads a file named `my.file`; in the last two it reads `MY.FILE`. A string attribute can contain any characters enclosed in single or double quotes, except quotes of the delimiter type:

```
      TITLE, 'This is a title for the program run "test"';

      SYSTEM, "ln -fns some-lengthy-directory-name local-link";
```

## 2.10 Logical Attributes (p. 29)

A flag is set by `flag` or `flag = true`, reset by `-flag` or `flag = false`.

```
      OPTION, -ECHO; // switch off copying the input to the standard output
```

The default is normally false; for options it can be found with

```
      HELP, option;
```

## 2.11 Integer Attributes (p. 30)

An integer attribute usually denotes a count.

```
      myline:    LINE = ( -3 * (a,b,c) );
```

Here a literal integer is required. In the following, `num` may be an integer variable, a real variable or an expression; real values are truncated:

```
      rfc:    RFCAVITY, HARMON = 12345;
```
```
      rfc:    RFCAVITY, HARMON = num;
```

## 2.12 Real Attributes (p. 30)

Most attributes are REAL (double precision), set by integer values, real values or expressions.

```
      ddd:     drift, l = 1.2345;
      dddd:    drift, l = ddd->l-0.3;
```

## 2.13 Real Expressions (p. 30-36)

Any real or integer value can be an arithmetic expression. When a value used in an expression is redefined by the user or changed in matching, the expression is re-evaluated. Definitions may be entered in any order; MAD-X evaluates them in the correct order before computing. At evaluation time all operands must have values. An expression may contain random generators.

### 2.13.1 Operators in arithmetic expressions (p. 30-34)

Arithmetic operators: `+` addition, `-` subtraction, `*` multiplication, `/` division, `^` exponentiation (p. 30).

Ordinary functions (p. 31):

| Function | Meaning |
|---|---|
| `SQRT(x)` | square root |
| `LOG(x)` | natural logarithm |
| `LOG10(x)` | logarithm base 10 |
| `EXP(x)` | exponential |
| `SIN(x)`, `COS(x)`, `TAN(x)` | sine, cosine, tangent |
| `ASIN(x)`, `ACOS(x)`, `ATAN(x)` | arc sine, arc cosine, arc tangent |
| `SINH(x)`, `COSH(x)`, `TANH(x)` | hyperbolic sine, cosine, tangent |
| `SINC(x)` | cardinal sine function |
| `ABS(x)` | absolute value |
| `ERF(x)` | Gauss error function |
| `ERFC(x)` | complementary error function |
| `FLOOR(x)` | largest previous integer |
| `CEIL(x)` | smallest next integer |
| `ROUND(x)` | closest integer |
| `FRAC(x)` | fractional part of number |

The source does not state whether trigonometric functions use radians (Note (not in source): angles are in rad per Table 1.1).

Random number generators (p. 31):

| Function | Meaning |
|---|---|
| `RANF()` | uniform random number in [0,1] |
| `GAUSS()` | gaussian random number, unit standard deviation |
| `TGAUSS(x)` | gaussian, unit standard deviation, truncated at x standard deviations |

"x" can be any expression. The MAD-X random generator is initialised with the EOPTION or COPTION command. TRACK with QUANTUM=true may set or reset the seed too (p. 31).

The OPTION command has two attributes for the new random generator (p. 32): `RAND` takes `default` (backward compatible) or `best` (new generator). The `best` generator supports 10 independent streams numbered 1 to 10, selected with `RANDID=id` together with `RAND`. If RANDID is not given and RAND=best, the last id set is used (initially 1). The user can switch streams at will. A new seed set through EOPTION, COPTION or TRACK only affects the currently selected stream. The special initial seed of the best generator is restored by using the value zero instead of the default 123456789. Example printing the first 10 random numbers of the 10 streams with the default initial seed:

```
option, -info;
i = 1;
while (i <= 10) {
  option, rand=best, randid=i;
  j = 1;
  while(j <= 10) {
    value, i, j, ranf();
    j = j+1;
  }
  i = i+1;
}
```

Table access functions (p. 32-34):

- `TABLE(x,z)`: identical to `TABLE(x,z,1)`; e.g. `table(summ,q1)` returns the horizontal tune of the Twiss summary table `summ`.
- `TABLE(x,y,z)`: value of the named column `z` for element `y` (first table row with that name) of table `x`; e.g. `table(twiss,mb.12,betx)` is $\beta_x$ at element `mb.12` of the table `twiss`. For the NNN-th occurrence append `[NNN]`: `table(twiss,mb.12[23],betx)` gives betx of the 23rd occurrence of `mb.12`. The old form `table(twiss,mb.12->23,betx)` still works. If NNN exceeds the maximum occurrence number the return value is arbitrarily small.
- `TABLE(x,z,N_row)`: value of column `z` at row `N_row` of table `x` (rows start at 1); e.g. `table(twiss,betx,370)` is $\beta_x$ at row 370. Returns zero if `N_row` is outside the range.
- `TABINDEX(x,z,key)`: identical to `TABINDEX(x,z,1,key)`.
- `TABINDEX(x,z,N_row,key)`: index of the first occurrence of a string starting with `key` in the string column `z`, starting at row `N_row` of table `x`; e.g. `tabindex(survey,name,102,bpm)` returns the row number of the first element found from row 102 with a name beginning with `bpm` in table `survey`.
- `TABSTRING(x,z,N_row)`: value of the string column `z` at row `N_row`; e.g. `tabstring(survey,name,10)` is the name of the 10th element of table `survey`. Row count starts at 1. Usable wherever a string appears; with no match it returns `_void_` (printed as " void " in the text layer).

`N_row` has to be a number, not a variable, but the macro facility allows a variable:

```
gettab(tblname, colname, rowidx) : macro = {
  gettab.val = table(tblname, colname, rowidx) ;
}
getidx(tblname, colname, rowidx, keyname) : macro = {
  getidx.val = tabindex(tblname, colname, rowidx, keyname) ;
}
row = 10 ;
exec, gettab(twiss,betx,$row) ;
exec, getidx(twiss,name,$row,qf) ;
value, gettab.val, getidx.val ;
```

Warnings (p. 33): unnamed drifts are not in the table name database (to speed up the search), so they cannot be found; named drifts can. If an element cannot be found in the table, the program throws a fatal error.

Examples (p. 33-34). Adding the square root of betx (user variable `myvar`) to the twiss table:

```
myvar := sqrt(table(twiss,betx));
select, flag=twiss, column=name, s, myvar, betx;
twiss, file;
```

Another test case, adding k1l taken from the Twiss table. Define a macro:

```
mymacro(xx,yy,zz): macro = {myval = table(xx,yy,zz);};
```

Use the macro in a loop:

```
i = 0;
incval = 0;
while (i < 100) {
     value, i;
     exec, mymacro(twiss,k1l,$i);
     incval = incval + myval;
     value, i, myval, incval;
     i = i + 1;
}
```

### 2.13.2 Operands in arithmetic expressions (p. 34-36)

Literal constants: numbers are entered like FORTRAN constants; integer or real format accepted; decimal exponent marked by `D` or `E` is allowed. Examples: `1, 10.35, 5E3, 314.1592E-2` (p. 34).

Symbolic constants (p. 34): MAD-X recognises mathematical and physical constants whose names must not be used as labels. Additional ones are defined with

```
         CONST name=constant-expression;
```

(a real constant; an existing one can be redefined but cannot change in matching). Example:

```
       CONST IN = 0.0254;
```

Physical constants follow the values of the Particle Data Group [8]. `NMASS` is now really the neutron mass and the atomic mass unit is `UMASS` (p. 34).

Table 2.1, predefined symbolic constants (p. 35):

| MAD-X name | symbol | value | unit |
|---|---|---|---|
| PI | $\pi$ | 4 * atan(1) | 1 |
| TWOPI | $2\pi$ | 2 * PI | 1 |
| DEGRAD | $180/\pi$ | 180 / PI | deg/rad |
| RADDEG | $\pi/180$ | PI / 180 | rad/deg |
| E | $e$ | exp(1) | 1 |
| EMASS | $m_e$ | 0.51099895000e-3 | GeV |
| PMASS | $m_p$ | 0.93827208816 | GeV |
| NMASS | $m_n$ | 0.93956542052 | GeV |
| UMASS | $u$ | 0.93149410242 | GeV |
| MUMASS | $m_\mu$ | 0.1056583715 | GeV |
| CLIGHT | $c$ | 2.99792458e8 | m/s |
| QELECT | $e$ | 1.602176634e-19 | A.s |
| HBAR | $\hbar$ | 6.582119569e-25 | MeV.s |
| ERAD | $r_e$ | 2.8179403262e-15 | m |
| PRAD | $r_e(m_e/m_p)$ | ERAD*EMASS/PMASS | m |

Note (not in source): in the page image the name for $\pi/180$ is `RADDEG`; the text layer of the first row pair is `DEGRAD` and `RADDEG`, and the unit column of RADDEG is rad/deg. Masses in GeV are used with the beam command (energy, mass, momentum in GeV, GeV/c^2, GeV/c, Table 1.1).

Parameter labels (p. 35-36): a set of numerical values that depends on a common variable parameter must be defined as a global parameter. A global parameter always has a current value, which is re-evaluated or not depending on the definition:

```
x = a;
```

sets `x` to the current value of `a`, not changed when `a` changes. So

```
x = x + 1;
```

is valid (it replaces the deprecated `SET` instruction). The deferred expression

```
x := a;
```

gives `x` the current value of `a` each time `x` is used. Therefore

```
x := x + 1;
```

gives an infinite loop when `x` is used and ends MAD-X abnormally. These two definitions are equivalent:

```
x = 0.1;
x := 0.1;
```

When such a parameter is used in a deferred expression, MAD-X uses its current value:

```
     x := 1.0;
     d1: drift, l = x;
     d2: drift, l := 2.0 - x;
```

When `x` changes, the length of `d1` stays unchanged and the length of `d2` is recalculated (p. 36).

Element or command attributes (p. 36): in arithmetic expressions, attributes of physical elements or commands are operands, written `element-name->attribute-name` or `command-name->attribute-name`.

```
     D1:       DRIFT, L= 1.0;
     D2:       DRIFT, L= 2.0 - D1->L;
```

`D1->L` is the length `L` of drift `D1`.

### 2.13.3 Expressions and random values (p. 36)

Random imperfections need expressions with random functions. They are evaluated like any other expression when used: once if a `=` assignment refers to it, every time if the assignment is `:=` (the latter is used by the error generation routines).

```
     a := 3*ranf();
```

Every time `a` is used it gets a new random value, uniform between 0 and 3.

```
     error:    ealign, range, dx:=sigma*gauss();
```

All elements in the range get independent random displacements from a Gaussian with standard deviation `sigma`.

## 2.14 Logical Expressions (p. 36)

For matching, constraints are equalities or lower and upper limits:

```
         name = expression                    !          equality constraint
         name < expression                    !          upper limit
         name > expression                    !          lower limit
         name < expression, name > expression !          both upper and lower limit
                                              !          for the same name
```

## 2.15 Variable Names (p. 37)

Formats of a variable name:

```
        parameter-name
        element-name->attribute-name
        command-name->attribute-name
        beam%sequence-name->attribute-name
        table(table-name,..,..)
```

The first is the value of the global parameter. The second and third are the real attribute of the element or command. The fourth is for beams belonging to a particular sequence (see sequences and beams). The fifth extracts variables from existing tables (table access above).

## 2.16 Regular Expressions (p. 37-38)

Some commands select items by regular expression strings, enclosed in single or double quotes; MAD-X follows Unix `regexp`. "Search string" is the pattern, "target string" is the string searched.

| Pattern | Meaning |
|---|---|
| `^` at the start of the search string | match at the start of the target; otherwise the pattern can start anywhere. A literal `^` is `\^` |
| `$` at the end of the search string | match at the end of the target; otherwise anywhere. A literal `$` is `\$` |
| `.` | any one character; a literal `.` is `\.` |
| `[xyz]` | one character from the bracketed list (`[abc]` is a, b or c) |
| `[a-ex-z]` | ranges (`[a-zA-Z]` is any letter) |
| `[^xyz]` | exclusion (`[^a-z]` is any character but a lower-case letter) |
| `*` | zero or more repetitions of the preceding character or list (`a*`, `[A-Z]*`) |
| `\c` | removes the special meaning of character `c` (e.g. `\.`) |

All other characters stand for themselves (p. 38). Example:

```
     SELECT, FLAG=twiss, PATTERN="^d..$" ;
     SELECT, FLAG=twiss, PATTERN="^k.*qd.*\.r1$" ;
```

The first selects all elements whose names have exactly three characters and begin with the letter "d". The second selects elements beginning with "k", containing "qd" and ending with ".r1"; the two `.*` stand for any number (including zero) of any character and `\.` for a literal period.

## 2.17 Relations between Variable Parameters (p. 38-39)

A relation between variables is set by one of two statements:

```
       parameter-name = expression;
       parameter-name := expression;
```

`=` is an immediate assignment: the expression is evaluated now and the value assigned. `:=` is a deferred assignment: the expression is evaluated each time the parameter is used. This holds for element parameters too. To modify a quadrupole strength later (in a match or by changing a parameter it depends on), the definition must be

```
     QD: QUADRUPOLE, K1 := ak1;
```

and not

```
     QD: QUADRUPOLE, K1 = ak1;
```

In the latter case K1 is set to the current value of `ak1` at declaration and does not change when `ak1` changes. Parameters not yet defined at evaluation time have value zero (p. 38).

```
     gev = 100;
     BEAM, ENERGY=gev;
```

The parameter on the left may appear on the right (computer-science assignment): `x = x+1;` increases `x` by 1. Successive definitions are allowed in immediate assignments (p. 39):

```
      a = b + 2;
      b = a * b;
```

Circular definitions are forbidden in deferred assignments; the following gives an error:

```
      a := b + 2;
      b := a * b;
```

## Design recipes and rules

1. Strengths or lengths that a MATCH will vary, or that depend on other parameters, must be defined with `:=` (for example `QD: QUADRUPOLE, K1 := ak1;`). With `=` the value is frozen at declaration (p. 38).
2. Never write `x := x + 1;` (infinite loop). Use `x = x + 1;` (p. 35).
3. Check circumference and element sums with `value, table(summ,length);` and read tune, chromaticity, momentum compaction and transition energy as `table(summ,q1)`, `table(summ,dq1)`, `table(summ,alfa)`, `table(summ,gammatr)` after TWISS (p. 23, 32). Note (not in source): that SUMM variables are available is stated on p. 23; the `table(summ,...)` usage is the example of p. 32 (`table(summ,q1)`).
4. Remember that MAD-X dispersion and chromatic functions are derivatives with respect to PT, not DELTAP. For a non-relativistic beam (0.8 GeV proton injection) multiply by BETA once per derivative order to compare with literature (p. 22). Note (not in source): at 0.8 GeV kinetic energy, $\beta\approx0.842$ (arithmetic from $\gamma=1.8526$ with $m_p=0.93827$ GeV), so DX differs from $\partial x/\partial(\Delta p/p)$ by about 16 percent.
5. Reading a sign convention: positive $K_1$ focuses horizontally for a positive particle; positive bend angle bends toward negative $x$ (right) (p. 17-18).
6. Use `SELECT, FLAG=twiss, PATTERN="..."` with Unix regular expressions to pick elements (p. 38).
7. Length of labels: at most 16 characters, unique after truncation (p. 28).

## Relevance to the Booster replacement design

Requirement 3 (stable TWISS solution): the SUMM table gives tunes Q1, Q2, chromaticities DQ1, DQ2, BETXMAX, BETYMAX, DXMAX, ALFA, GAMMATR (p. 23-24). Requirement 6 (no transition crossing): ALFA ($\alpha_c$) and GAMMATR ($\gamma_{tr}$) are written in SUMM; the source does not state sign conventions or whether $\gamma_{tr}$ is imaginary for $\alpha_c<0$ (Chapters 20 / 39 are the place to look). Requirement 10 (minimise peak beta functions): BETXMAX and BETYMAX in SUMM, and `table(twiss,betx,N)` for any element (p. 24, 32). Requirement 1 (circumference 474.2 m): LENGTH in SUMM [m] (p. 23). Requirement 2 (field below 1.4 T): $K_0=B_0/B\rho$, $K_1=B_1/B\rho$ with $B\rho=p_s/q$; units m$^{-n}$ (p. 19, 25). Requirement 5 (0.8 to 8 GeV): energy, mass and momentum are in GeV, GeV/$c^2$, GeV/$c$; the constant PMASS = 0.93827208816 GeV (p. 25, 35). Requirement 7 (RF): voltage in MV, frequency in MHz, phase in 2$\pi$ (p. 25). Requirement 4 and 8 (spacing, 8 m straight): reference orbit is a sequence of straight segments and arcs; lengths in m (p. 14, 16). Not applicable: SixTrack, SXF, LHC-specific examples.

## Caveats

- The source writes BETA for "the relativistic Lorentz factor" in the PT/DELTAP relation; it means the velocity $v/c$ by the formula $\mathrm{PT}\approx\mathrm{BETA}\,\mathrm{DELTAP}$ (derivation in Chapter 39, not on these pages).
- Eq. (1.12) is printed with denominator $n^{n-1}$ (as read from the page image); this may be a typesetting error. Eq. (1.15) uses $n!$.
- The names `WX`, `WY`, `PHIX`, `PHIY` appear twice with different meanings (1.7.2 and 1.7.4).
- The SUMM table list does not give definitions or units of SYNCH_1 to SYNCH_8; those are in refs [6], [7].
- Figures 1.1 to 1.5 have no numbers; their content is given in words above.
- The manual states "Remark: need to add references to the $(a_n,b_n)$ field conventions" (p. 20): the normal/skew convention is not fully documented here.
- This page does not cover Chapters 3-9 and the rest of the manual.

## References cited in the source

The bibliography of Chapters 1 and 2 is cited as bracket numbers [1] to [8] in the text; the reference list itself is at the end of the manual and is not part of these pages: [1] field expansion convention (Taylor expansion of $B_y$ with factorials, p. 17); [2] longitudinal variables $T$, $P_T$ (p. 21); [3] Courant and Snyder (optical functions, p. 22); [4] and [5] chromatic functions (p. 22-23); [6] synchrotron radiation integrals 1-5 (p. 24); [7] integrals 6 and 8 (p. 24); [8] Particle Data Group (constant values, p. 34). Their full text is not printed on PDF 1-39.
