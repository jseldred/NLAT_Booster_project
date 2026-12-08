---
title: The MAD-X Program, User's Guide (version 5.08.01), Chapters 24-26 and 37-39 (MAKETHIN, error definitions, orbit correction, known differences, recipes and pitfalls, pt versus delta-p)
authors: CERN (MAD-X team), as printed in the guide
year: unknown (version 5.08.01)
identifier: none
source_file: references/MADX_Users_Guide.pdf
pages: 172-190 and 268-273 (of 291)
part: Chapter 24 (Slicing a sequence into thin lenses), Chapter 25 (Error Definitions), Chapter 26 (Orbit Correction), Chapter 37 (Known Differences to Other Programs), Chapter 38 (MAD-X recipes and pitfalls), Chapter 39 (Relation between pt and delta-p). Chapters 27-36 (PDF 191-267) are not covered here.
type: tutorial
topics: [madx, lattice-design, lattice-optimization, beam-parameters, momentum-compaction, transition-energy, apertures]
---

# MAD-X User's Guide, Chapters 24-26 and 37-39

PDF page = printed page + 2. All page references below are PDF pages.
Chapter start pages: Ch. 24 p. 172, Ch. 25 p. 176, Ch. 26 p. 185, Ch. 37 p. 268, Ch. 38 p. 269, Ch. 39 p. 272 (ends p. 273).

## Summary

Reference manual text for six MAD-X chapters. MAKETHIN converts a thick sequence into thin-lens slices (needed for tracking and SixTrack export). The error chapter defines misalignments (EALIGN, permanent misalignments in the sequence) and field errors (EFCOMP), with seeds, printing and saving. The orbit correction chapter defines CORRECT (LSQ, MICADO, SVD), USEMONITOR, USEKICK and COPTION. Chapter 37 states how MAD-X optics functions differ from Courant-Snyder ones. Chapter 38 is a list of pitfalls: TWISS is 4D, dispersion is defined with respect to pt (so it is divided by beta0), DDX etc. are not true second derivatives, chromaticity with coupling, which field errors act in which element. Chapter 39 derives the exact relation between pt and delta-p and its approximation $p_t \approx \beta_0 \delta_p$. For a proton ring at 0.8 GeV kinetic energy ($\beta_0 \approx 0.84$) the factor $1/\beta_0$ in MAD-X dispersion is about 19 percent (Note, not in source: see the table below).

## Key numbers

| Quantity | Value | Units | Context | Page |
|---|---|---|---|---|
| MAKETHIN default slices | 1 slice, THICK=false | - | every element, slice at the element centre | 173 |
| MAKETHIN default style | TEAPOT (except collimators: COLLIM) | - | HYBRID was default up to 5.02.05 | 172 |
| MAKEDIPEDGE default | true | - | | 172-173 |
| Recommended slices for sextupoles, octupoles | 1 | - | hint 3 | 175 |
| Recommended max slices for mini-beta quadrupoles | about 4 | - | hint 4 | 175 |
| EOPTION SEED default | 123456789 | - | range 0...999999999; effective seed ABS(seed)%1.e10 | 182 |
| EFCOMP RADIUS default | 1 | m | | 180 |
| EFCOMP ORDER default | 0 | - | | 180 |
| EALIGN DX, DY, DS defaults | 0 | m | | 178 |
| EALIGN DPHI, DTHETA, DPSI defaults | 0 | rad | | 178 |
| CORRECT FLAG default | ring | - | | 185 |
| CORRECT MODE default | MICADO | - | | 186 |
| CORRECT PLANE default | x | - | | 186 |
| CORRECT NCORR default | 0 (all correctors) | - | MICADO only | 186 |
| CORRECT SNGVAL default | 2.0 | - | | 186 |
| CORRECT SNGCUT default | 50.0 | - | | 186 |
| CORRECT MONERROR, MONSCALE defaults | 0 | - | | 186 |
| CORRECT MONON default | 1.0 | fraction | | 186 |
| CORRECT CORRLIM default | 1.0 | mrad | warning only, strengths are not limited | 187 |
| CORRECT CORZERO default | 0 | - | | 187 |
| CORRECT ERROR default | 1.e-5 | m (RMS orbit target) | | 187 |
| CORRECT NAME_COL, X_COL, Y_COL defaults | "name", "X", "Y" | - | | 187 |
| COPTION PRINT default | 1 | - | | 190 |
| Proton at 0.8 GeV kinetic: $\gamma_0$, $\beta_0$, $1/\beta_0$, $1/\beta_0^2$ | 1.8526, 0.8418, 1.1879, 1.4111 | - | Note (not in source): computed with $m_p c^2 = 938.272$ MeV | - |
| Proton at 8 GeV kinetic: $\gamma_0$, $\beta_0$, $1/\beta_0$, $1/\beta_0^2$ | 9.5263, 0.99448, 1.00556, 1.01114 | - | Note (not in source): same mass | - |

## Content

### Chapter 24. Slicing a sequence into thin lenses (pp. 172-175)

The module takes a sequence with thick elements and creates another with similar functionality made of thin (zero length) slices or simplified thick slices, as required by MAD-X tracking or conversion to SixTrack input (p. 172).

Disclaimer (p. 172): commands such as EALIGN and EFCOMP do not work directly on sequences made by MAKETHIN. To use them on a thin sequence, save the sequence to a file and reload it. After MAKETHIN a new USE command is needed. (The text prints "ELIGN"; EALIGN is meant, as in Chapter 38, p. 271.)

#### 24.1 MAKETHIN (pp. 172-173)

```
MAKETHIN, SEQUENCE=seqname, STYLE=string, MAKEDIPEDGE=logical;
```

| Attribute | Meaning | Default | Page |
|---|---|---|---|
| SEQUENCE | Name of the sequence to slice. It must be active (already loaded with USE) and must use the default positioning of elements (REFER=centre). To use the sliced sequence, issue USE again with the sequence name. | none | 172 |
| STYLE | Slicing style used for all active elements except corrector magnets. Correctors and inactive elements are sliced so that there is a slice at the beginning and at the end of the location of the thick element. | TEAPOT (COLLIM for collimators) | 172 |
| MAKEDIPEDGE | Logical flag. Generates DIPEDGE elements at the start and/or end of bending magnets, to conserve edge focusing from pole-face angles E1, E2 or extra fields (FINT, FINTX) when bends are sliced to thin multipole slices. With THICK=true, a complex thick RBEND or SBEND including edge effects is translated to a simple thick SBEND with the edge focusing moved to extra DIPEDGE elements. | true | 172-173 |

Slicing styles (p. 172):

| STYLE | Meaning |
|---|---|
| TEAPOT | Default for all elements except collimators; described in reference [19] of the guide (see also IPAC'13 MOPWO027, p. 175). "A clear improvement over the SIMPLE algorithm". |
| SIMPLE | Slices of equal strength and length at equidistant positions. |
| COLLIM | Default for collimators. One slice: placed in the middle of the old element. Two slices: placed at either end. Three or more: treated as one slice. |
| HYBRID | Previous default (up to version 5.02.05 when STYLE was not given). Standard slicing for all elements except collimators: TEAPOT if the number of slices is at most four, SIMPLE otherwise. |

Example (p. 173):

```
! keep translated rbend as thick sbend
SELECT, FLAG=makethin, CLASS=rbend, THICK=true;
```

#### 24.2 Controlling the number of slices (p. 173)

The number of slices is set per element or group of elements with SELECT:

```
SELECT, FLAG=makethin,
        RANGE=range, CLASS=class, PATTERN=pattern[,FULL][,CLEAR],
        THICK=logical, SLICE=integer;
```

SLICE is the number of slices for the selected elements. Default: one slice and THICK=false for all elements, that is, every thick element becomes a single thin slice at the centre of the original element. THICK=true applies only to dipole or quadrupole magnetic elements and is ignored otherwise.

MAKETHIN can slice thick quadrupoles with thin MULTIPOLE elements inserted between thick slices. Positions are given by markers between slices; the thick quadrupole pieces fill the whole length.

Examples (p. 173):

```
! slice quadrupoles in three thick slices, insert 2 markers per quadrupole
SELECT, FLAG=makethin, CLASS=quadrupole, THICK=true, SLICE=3;

! thick slicing for quadrupoles named mqxa, insert one marker in the middle
SELECT, FLAG=makethin, PATTERN=mqxa\., THICK=true, SLICE=2;
```

Slicing is turned off for elements or classes by giving SLICE < 1:

```
! turn off slicing for sextupoles
SELECT, FLAG=makethin, CLASS=sextupole, SLICE=0;

! keep elements unchanged with names starting by mbxw
SELECT, FLAG=makethin, PATTERN=mbxw\., SLICE=0;
```

This allows introducing slicing step by step and monitoring the changes in optics parameters. Tracking generally requires full slicing, with a possible exception for dipole and quadrupole magnets (p. 173).

#### 24.3 Choice of options for dipoles (p. 174)

Table 24.1: best choice of options in MAKETHIN (p. 174)

| | THICK=false | THICK=true |
|---|---|---|
| MAKEDIPEDGE=false | backward compatibility | thick optics calculations |
| MAKEDIPEDGE=true | thin tracking | thick tracking |

- THICK=false and MAKEDIPEDGE=false: dipoles become thin lenses and no DIPEDGE elements are inserted. The Twiss parameters can differ significantly from the original sequence, most obviously the tune and phase advance. Kept for backward compatibility with MAKETHIN versions before DIPEDGE existed (p. 174).
- THICK=true and MAKEDIPEDGE=false: dipoles stay thick elements (possibly sliced) with the edge effects up to second order, "although non-symplectic". TWISS parameters are very comparable to the original. Stated as the best combination for optics studies without tracking, for example with TWISS (p. 174).
- THICK=false and MAKEDIPEDGE=true: dipoles become one or several thin slices without edge effect, surrounded by a pair of DIPEDGE elements at the original entrance and exit. DIPEDGE contains only first-order effects, for tracking (p. 174).
- THICK=true and MAKEDIPEDGE=true: thick dipole bodies only, with the edge effects moved to DIPEDGE elements (first order only, for symplectic tracking) (p. 174).

#### 24.4 Additional information (pp. 174-175)

Properties of the generated thin-lens sequence:

- The new sequence has the same name as the original and replaces it in memory. Reload the original if it is needed again (p. 174).
- Sub-sequences inserted in the main sequence are also processed and keep their names (p. 174).
- An element turned into a single thin element keeps its name (p. 175).
- An element sliced into more than one thin slice: slices are named `<basename>..1`, `..2`, etc., and a marker with the original element name is placed at the centre of the original element (p. 175).
- An element sliced into more than one thick slice: slices have the base name plus suffix `EN` for the first, `EX` for the last, `BO` for those in between (p. 175).

Hints (p. 175):

1. Compare the main optics parameters, such as tunes, before and after slicing. Rematch tunes and chromaticity as needed after MAKETHIN.
2. In tests, turn slicing off for some main element classes to identify the main sources of changes.
3. For sextupoles and octupoles a single slice should always be sufficient.
4. Increase the number of slices for critical elements such as mini-beta quadrupoles. Even there, more than four slices should rarely be required.
5. In case of problems, consider FLATTEN on the sequence before slicing.
6. See the examples for makethin and the presentations "LCU makethin 2012 09 18.pdf" and "LCU makethin 2013 04 19.pdf". TEAPOT is documented in IPAC'13 MOPWO027.

### Chapter 25. Error Definitions (pp. 176-184)

Commands that assign alignment and field errors to single elements, ranges or classes, and print them. Elements are selected with SELECT (p. 176). Rules and warnings (p. 176):

- Errors attach only to machine elements, so a sequence that includes other sequences must be FLATTENed first.
- Errors can be constant or random.
- Error definitions are four types of statements (EALIGN, EFCOMP, EOPTION, and the print/save commands), entered after selecting a beam line with USE.
- Any further USE command destroys the assigned errors. Use ESAVE to save and reload errors.
- For a thin sequence from MAKETHIN, save the sequence to a file and reload it so that MAD-X reinitialises its data structures.
- The BV flag is not considered in the magnetic field strengths of the ERROR tables.

#### 25.1 EALIGN: alignment errors and permanent misalignments (pp. 176-179)

There are two ways to introduce misalignments.

**25.1.1 EALIGN (pp. 176-177).** Misalignments refer to the local reference system of a perfectly aligned machine. They are displacements along the three axes and rotations about the three axes. They can be assigned to all beam elements except drift spaces. The effect is treated in linear approximation. Beam position monitors can also get readout errors and readout scaling errors in both planes; these are ignored for all other elements. Each new EALIGN replaces the misalignment errors of all elements in its range, unless the logical ADD attribute of EOPTION was set.

```
SELECT, FLAG=ERROR, RANGE=range, CLASS=name, PATTERN=string;
EALIGN, DX=real, DY=real, DS=real,
        DPHI=real, DTHETA=real, DPSI=real,
        MREX=real, MREY=real,
        MSCALX=real, MSCALY=real,
        AREX=real, AREY=real;
```

Attributes (pp. 178-179):

| Attribute | Meaning | Default | Units |
|---|---|---|---|
| DX | Misalignment in x at the entry of the element. DX>0 displaces the element in +x. | 0 | m |
| DY | Misalignment in y at the entry. DY>0 displaces in +y. | 0 | m |
| DS | Misalignment in s at the entry. DS>0 displaces in +s. | 0 | m |
| DPHI | Rotation around the x axis. A positive angle gives a greater y at the exit than at the entry. | 0 | rad |
| DTHETA | Rotation around the y axis, right-hand rule. | 0 | rad |
| DPSI | Rotation around the s axis, right-hand rule. | 0 | rad |
| MREX | Horizontal read error of a monitor. MREX>0: reading of x is too high. Ignored for non-monitors. Ignored by TWISS and TRACK, used only by the orbit correction command. | 0 | m |
| MREY | Vertical read error of a monitor. MREY>0: reading of y is too high. Same restrictions. | 0 | m |
| MSCALX | Relative horizontal scaling error of a monitor. MSCALX>0: reading too high. A value of 0.5 means the reading is multiplied by 1.5. Same restrictions. | 0 | none |
| MSCALY | Relative vertical scaling error of a monitor. A value of -0.3 means the reading is multiplied by 0.7. Same restrictions. | 0 | none |
| AREX | Misalignment in x at the entry of an aperture limit. AREX>0 displaces in +x. | 0 | m |
| AREY | Misalignment in y at the entry of an aperture limit. AREY>0 displaces in +y. | 0 | m |

Figures (pp. 177-179). The figures have no numeric axes (units not printed); they are sketches:
- Fig. 25.1 (p. 177): alignment errors in the (x,s)-plane. Original beam line along s, original magnet entrance at the origin; the displaced and rotated magnet (rectangle) is shown with DX (shift along x), DS (shift along s) and DTHETA (rotation angle).
- Fig. 25.2 (p. 177): alignment errors in the (x,y)-plane, magnet cross-section rotated by DPSI about s; a line labelled ROT is drawn at the rotated angle. Note (not in source): x points to the left in this drawing.
- Fig. 25.3 (p. 178): alignment errors in the (y,s)-plane with DY, DS, DPHI.
- Fig. 25.4 (p. 179): readout errors in a monitor in the (x,y)-plane. True beam position at the origin, monitor-reported position displaced by MREX in x and MREY in y.

Examples (p. 179):

```
SELECT, FLAG = ERROR, CLASS = MQ;
EALIGN, DX = 0.002, DY = 0.0004*RANF(), DPHI = 0.0002*GAUSS();
```
Assigns alignment errors to all elements of class MQ.

```
SELECT, FLAG = ERROR, PATTERN = "QF.*";
EALIGN, DX = 0.001*TGAUSS(2.5), DY = 0.0001*RANF();
```
Assigns alignment errors to all elements starting with "QF". TGAUSS(2.5) is a Gaussian distribution cut at 2.5 sigma.

**25.1.2 Permanent misalignments (pp. 177-178).** The second way is to define misalignments directly in the creation of the sequence. Names and effects are the same as for EALIGN. If EALIGN and permanent misalignment are both used, the values add component by component. SURVEY ignores permanent misalignment by default; adding PERM_ALIGN_SURVEY gives the start and end location of each element (p. 177). They must be defined in the creation of the sequence; deferred expressions are allowed (p. 178). Example (pp. 177-178):

```
a=0.06;
q1:quadrupole, l=1, k1=0.01;
myseq: sequence, l=10;
q1, at=5, dtheta=0.1, dphi=0.2, dpsi=0.3, dx=0.04, dy=0.05, ds:=a;
endsequence;
```

#### 25.2 EFCOMP: field errors (pp. 180-182)

Field errors can be relative or absolute, chosen per multipole component. In MAD-8, EFIELD and EFCOMP existed; only EFCOMP was kept in MAD-X because it has the full functionality (p. 180). All field errors are given as the integrated value $K_i\,ds$ ... as printed: "integrated value $\int K\,ds$ of the field components along the magnet axis in $\mathrm{m}^{-i}$" (p. 180). There is no way to specify a global relative excitation error for all components of a combined-function magnet; it must be entered as the same relative error for every component (p. 180).

```
SELECT, FLAG=ERROR, RANGE=range, CLASS=name, PATTERN=string;
EFCOMP, ORDER=integer, RADIUS=real,
        DKN= {dkn(0), dkn(1), dkn(2),...},
        DKS= {dks(0), dks(1), dks(2),...},
        DKNR= {dknr(0), dknr(1), dknr(2),...},
        DKSR= {dksr(0), dksr(1), dksr(2),...};
```

Each new EFCOMP replaces the field errors of all elements in its range; previous errors are discarded or incremented depending on the ADD flag of EOPTION (p. 180).

| Attribute | Meaning | Default | Units | Page |
|---|---|---|---|---|
| ORDER | Order of the base component to which relative errors refer. The reference strength $k_{ref}$ always refers to the normal component. To use a skew component as reference, give RADIUS as a negative number. To assign relative errors to a bend, k0 must be specified, because k0 and NOT ANGLE is used for the normalisation. | 0 | - | 180 |
| RADIUS | Reference radius $R$ where DKNR(i) or DKSR(i) are specified, for $0 \le i \le 20$. Required if DKNR or DKSR are given. If $R<0$ the skew component is the reference strength. | 1 | m | 180 |
| DKN(i) | Absolute error of the normal multipole strength with $(2i+2)$ poles | 0 | $\mathrm{m}^{-i}$ | 180 |
| DKS(i) | Absolute error of the skew multipole strength with $(2i+2)$ poles | 0 | $\mathrm{m}^{-i}$ | 180 |
| DKNR(i) | Relative error of the normal multipole strength with $(2i+2)$ poles (formula below) | 0 | none | 181 |
| DKSR(i) | Relative error of the skew multipole strength with $(2i+2)$ poles (formula below) | 0 | none | 181 |
| HYSTER | If 1, applies the time-memory correction term derived from $k_{ref}$ and the coefficients | 0 (not stated; Note: assumed off) | - | 181 |
| HCOEFFN, HCOEFFS | Normal and skew coefficients of the correction polynomial | none | - | 181 |

Absolute error from a relative one (checked against the page image, p. 181):

$$\Delta K_i = \mathrm{DKNR(i)} \cdot k_{ref} \cdot R^{\,n-j} \cdot \frac{j!}{n!}, \qquad
\Delta K_i = \mathrm{DKSR(i)} \cdot k_{ref} \cdot |R|^{\,n-j} \cdot \frac{j!}{n!}$$

with $n$ the order of the reference strength $k_{ref}$ given in ORDER and $R$ the RADIUS. The source does not define $j$; Note (not in source): $j$ is presumably the multipole index $i$ of the component the error is applied to, so that the second formula for DKSR uses $|R|$.

Which components act (p. 181): any order can be entered for any element, but only those defined for the element are used. For BEND (transfer map) only K0 and K1; in addition K2 and K1S for the radiation effect. For QUADRUPOLE only K1 and K1S. For SEXTUPOLE only K2 and K2S. Only THIN MULTIPOLE takes errors of all orders. (Same table as Chapter 38, p. 270.)

Time memory effects (p. 181): the relative errors can be corrected for time memory (hysteresis) effects. A correction term is added to the relative error, parametrised as a third-order polynomial in the reference strength:

$$\Delta = \sum_{i=0}^{3} c_i\, k_{ref}^{\,i}$$

The coefficients $c_i$ must be given in the command. HCOEFFN and HCOEFFS hold four coefficients per order of field error, in increasing order starting with the 0th. Trailing zeros may be omitted, preceding zeros must be given.

Examples (pp. 181-182):

```
SELECT, FLAG=error, PATTERN="q.*";
EFCOMP, ORDER=1, RADIUS=0.010,
        DKNR={ 0, 4e-1, 1e-1, 2e-3, 0, 0, 0, 0, 0, 0,
               0, 0, 0, 0, 0, 0, 0, 0, 0, 0},
        DKSR={ 0, 4e-1, 1e-1, 2e-3, 0, 0, 0, 0, 0, 0,
               0, 0, 0, 0, 0, 0, 0, 0, 0, 0};
```

```
SELECT, FLAG=error, PATTER="q^.*"; [FIXME]
EFCOMP, ORDER=1, RADIUS=0.020, HYSTER=1,
        DKNR={ 0, 1e-2, 2e-4, 4e-5, 1.e-5, 0, 0, 0, 0, 0,
               0, 0, 0, 0, 0, 0, 0, 0, 0, 0},
        DKSR={ 0, 1e-2, 2e-4, 4e-5, 1.e-5, 0, 0, 0, 0, 0,
               0, 0, 0, 0, 0, 0, 0, 0, 0, 0},
        HCOEFFN={0.000, 0.000, 0.000, 0.000, ! coeff. mult. order 0
                 0.001, 0.000, 0.000, 0.000, ! coeff. mult. order 1
                 0.000, 0.000, 0.002, 0.000}; ! coeff. mult. order 2
```

The second example is transcribed from the text layer; the pattern string "PATTER" (sic) and the "[FIXME]" marker are printed in the guide as they are (the character before ".*" is garbled in the text layer, I read it as a caret). See also random values and deferred expressions.

#### 25.3 EOPTION (p. 182)

```
EOPTION, SEED=integer, ADD=logical;
```

| Attribute | Meaning | Default |
|---|---|---|
| SEED | Seeds a particular sequence of random values. Integer in [0...999999999] or an expression evaluating to such an integer. Effective seed is ABS(seed)%1.e10. The seed is shared with TRACK and COPTION. | 123456789 |
| ADD | If true, EALIGN or EFCOMP add errors on top of existing ones; if false, new errors overwrite. Default is TRUE if ADD is omitted in an EOPTION command; false if no EOPTION command is used. The default applies only as long as ADD has not been set explicitly; once set, it is NOT reset when omitted in later EOPTION calls. | see text |

Example:
```
EOPTION, SEED = 987456321;
```
The random generator is taken from reference [20] of the guide.

#### 25.4 EPRINT: list machine imperfections (pp. 182-183)

Prints a table of the errors assigned to elements in a range. Field errors are printed as absolute errors, since relative errors are converted to absolute at definition time.

```
SELECT, FLAG=ERROR, RANGE=range, CLASS=name, PATTERN=string;
EPRINT;
```
A listing of ALL elements (SELECT has no effect then):
```
EPRINT, FULL=TRUE;
```

#### 25.5 ESAVE: write errors to a file (p. 183)

```
ESAVE, FILE=string;
```
Saves a table of the errors of the selected elements to a file in a format that can be read back, so errors can be reloaded after a new USE. For field errors the absolute errors are saved, not the relative ones.

```
SELECT, FLAG=ERROR, RANGE=range, CLASS=name, PATTERN=string; ESAVE, FILE=err.file;
```
All elements:
```
SELECT, FLAG = ERROR, FULL;
ESAVE, FILE = err.file;
```

#### 25.6 ETABLE: save the errors to a table (p. 183)

The heading and syntax line in the guide read `ESAVE, TABLE=string;` (as printed, apparently a typo for ETABLE). Example:

```
SELECT, FLAG=myerrortable, RANGE=range, CLASS=name, PATTERN=string;
ETABLE, TABLE=myerrortable;
```

#### 25.7 SETERR: read errors from a table or file (p. 184)

USE deletes all errors attached to a sequence, so errors must be re-assigned after it. Errors in an internal table `errtab` are attached with:

```
SETERR, TABLE=errtab;
```
`errtab` can be made internally or read from a file with READTABLE:
```
READTABLE, file=errfile, table=errtab;
SETERR, TABLE=errtab;
```
`errfile` can come from ESAVE or any utility following the ESAVE format. Notes (p. 184): (1) all elements must have individual names, or identification is impossible; elements in the file not found in the active sequence are ignored. (2) Errors are assigned to ALL elements found in the file and FLAG=ERROR is set, so the number of elements selected by SELECT, FLAG=ERROR,... can differ after SETERR.

### Chapter 26. Orbit Correction (pp. 185-190)

Commands to correct a closed orbit or a trajectory. The initial orbit can come from an internal or external TFS table. The module gives basic tools to assess an orbit correction system in the design phase; it is not a full online steering program (p. 185).

#### 26.1 CORRECT (pp. 185-189)

```
CORRECT, SEQUENCE=seqname,
         FLAG=string, MODE=string, PLANE=string,
         COND=integer, NCORR=integer,
         SNGVAL=real, SNGCUT=real,
         MONERROR=integer, MONON=real, MONSCALE=real,
         CORRLIM=real, TWORING=logical, UNITS=real,
         CORZERO=integer, ERROR=real,
         ORBIT=table, MODEL=table, TARGET=table,
         BEAM1TAB=table, BEAM2TAB=table,
         EXTERN=logical,
         NAME_COL=string, X_COL=string, Y_COL=string,
         CLIST=filename, MLIST=filename,
         RESOUT=integer, TWISSUM=integer;
```
(The text layer prints NAME COL, X COL, Y COL with a space; the underscore is lost in typesetting.) CORRECT must be preceded by TWISS commands that generate Twiss tables. The most recent Twiss table is taken to hold the optics and the distorted orbit (p. 185).

| Attribute | Meaning | Default | Page |
|---|---|---|---|
| FLAG | `ring` (circular machine) or `line` (trajectory) | ring | 185 |
| MODE | LSQ (least squares with all correctors), MICADO ("best kick" algorithm), SVD (singular value decomposition using all correctors; also used to condition the response matrix for LSQ or MICADO with COND=1). It is highly recommended to precede an LSQ correction by SVD conditioning (COND=1). Naive use of MICADO, or with many correctors (see NCORR), can give unexpected results; to avoid local bumps, precede MICADO by SVD conditioning (COND=1). | MICADO | 185-186 |
| PLANE | x: horizontal correction; y: vertical correction (differs from the MAD-8 implementation) | x | 186 |
| COND | COND=1: SVD is done and the response matrix is conditioned to avoid linearly dependent correctors (avoids artificial bumps in LSQ or MICADO). Not robust: depends on SNGVAL and SNGCUT, which depend on the machine and may need adjustment. Defaults are adjusted to large machines and give "reasonable" performance for smaller ones. | not stated (COND=0 implied) | 186 |
| NCORR | Number of correctors used by MICADO. 0 = all available. MICADO only. | 0 | 186 |
| SNGVAL | Threshold for finding singular values with COND (smaller number finds fewer). Use with care. | 2.0 | 186 |
| SNGCUT | Threshold for finding redundant correctors with COND (larger number finds fewer). Use with extreme care. | 50.0 | 186 |
| MONERROR | 1: MREX and MREY errors on monitors set by EALIGN are used; otherwise ignored. | 0 | 186 |
| MONSCALE | 1: MSCALX and MSCALY errors set by EALIGN are used; otherwise ignored. | 0 | 186 |
| MONON | Real between 0.0 and 1.0. Each monitor is valid with probability MONON; on average a fraction (1.0 - MONON) is disabled. Used to study missing monitors. | 1.0 | 186 |
| CORRLIM | Limit on the maximum corrector strength. A WARNING is issued if exceeded; the computed strengths are NOT limited. | 1.0 mrad | 187 |
| TWORING | If true, two rings are corrected at once. Only MICADO is available. ORBIT is ignored; BEAM1TAB and BEAM2TAB are used. | false | 187 |
| UNITS | Multiplier; guide text: "[TO BE COMPLETED]", "Default unknown" | unknown | 187 |
| CORZERO | CORZERO>0: corrector settings are reset to zero before correcting. CORZERO=0: calculated settings are added to the existing ones. | 0 | 187 |
| ERROR | Maximum RMS orbit (m) to be reached by the algorithm, e.g. ERROR=1.e-3 for 1 mm RMS | 1.e-5 m | 187 |
| ORBIT | Named table holding the orbit to correct | last Twiss table | 187 |
| MODEL | Named Twiss table used as the correction model | last Twiss table | 187 |
| TARGET | Named, pre-computed target orbit (from TWISS); correct to this orbit | zero orbit | 187 |
| BEAM1TAB, BEAM2TAB | Tables for the two beams when TWORING is true | none | 187 |
| EXTERN | false: ORBIT and TARGET tables were computed by MAD-X with a previous TWISS. true: tables imported from an external file (READTABLE), e.g. measured BPM data; such a table may hold coordinates only at the monitors. The list must be in order and no monitor locations can be skipped. | false | 187 |
| NAME_COL | Column with monitor names in the tables | "name" | 187 |
| X_COL | Column with x readings | "X" | 187 |
| Y_COL | Column with y readings | "Y" | 187 |
| CLIST | File name for corrector settings (rad) before and after correction | none | 188 |
| MLIST | File name for monitor readings (m) before and after correction | none | 188 |
| RESOUT | If integer argument > 0, outputs results for all monitors and correctors in computer-readable form; the argument is added to the output. Useful for loops with large statistics. May produce huge output for large machines. | none | 188 |
| TWISSUM | If > 0, prints maximum orbit and RMS values for both planes from the Twiss summary table in computer-readable form. For analysis at elements that are not monitors or correctors. Only output: no correction is made, other attributes ignored. | none | 188 |

Example of CORRECT to reproduce a measured orbit (p. 188):

```
! To have a refererence optical model
twiss, table=twiss_ref;

! The bpm.tsv is a reduced Twiss file containing only lines for the BPMs
readtable, file="bpm.tsv", table="twiss_bpm";

! correct orbit using external measurements
correct, flag=ring, mode=micado, ncorr=5, cond=1 ,plane=x, extern,
         model=twiss_ref, orbit=twiss_ref, target=twiss_bpm,
         error=1.0e-21;
```

Obsolete commands or options (p. 188), with the guide's replacement notes:

| Obsolete | Note in guide |
|---|---|
| ITERATE, ITERMAX | done with the loop feature in MAD commands |
| THREADER, THRTOL, WRORBIT | not part of the orbit correction module |
| M1LIST, M2LIST | replaced by MLIST |
| C1LIST, C2LIST | replaced by CLIST |
| GETORBIT, PUTORBIT | replaced by generic TFS access |
| GETKICK, PUTKICK | replaced by generic TFS access |

Examples (pp. 188-189):

Example 1: correct the orbit in the horizontal plane, taken from the most recent Twiss table, default algorithm (MICADO).
```
CORRECT, PLANE = x;
```
Example 2: no correction, only output of the Twiss summary.
```
CORRECT, TWISSUM = 1;
```
Example 3: horizontal correction, corrector and monitor output to files.
```
CORRECT, PLANE = x, MODE = lsq, CLIST = corr.out, MLIST = mon.out;
```
Example 4: horizontal correction, use alignment and scaling errors, 15% of monitors faulty (the guide text says "orbit correctors faulty" but the attribute MONON=0.85 disables monitors, see MONON above).
```
CORRECT, PLANE = x, MONERROR = 1, MONSCALE = 1, MONON = 0.85;
```
Example 5: horizontal correction for a two-beam machine, MICADO without SVD conditioning, correctors zeroed before correction.
```
CORRECT, FLAG=ring,
         TWORING, BEAM1TAB=twb1, BEAM2TAB=twb2,
         MODE=micado, COND=0, NCORR=4, ERROR=1E-6, PLANE=x,
         MLIST='mx12.tab', CLIST='cx12.tab', RESOUT=1, CORZERO=1;
```

#### 26.2 USEMONITOR, USEKICK (pp. 189-190)

```
USEMONITOR, STATUS=flag, SEQUENCE=sequence, RANGE=range,
            CLASS=class, PATTERN=regex;

USEKICK,    STATUS=flag, SEQUENCE=sequence, RANGE=range,
            CLASS=class, PATTERN=regex;
```
USEMONITOR activates or deactivates beam position monitors (types MONITOR, HMONITOR, VMONITOR). USEKICK activates or deactivates orbit correctors (types KICKER, HKICKER, VKICKER). Attributes: STATUS (true/on activates the selected elements; active monitor readings are considered and active correctors may change strength in later correction commands; inactive elements are ignored); SEQUENCE (default: the current sequence); RANGE, CLASS, PATTERN (usual selection). Example (pp. 189-190):

```
USE,...                                ! set working beam line
...                                    ! define imperfections
USEKICK, STATUS = OFF, RANGE = ...;    ! deactivate selected correctors
USEMONITOR, STATUS = OFF, RANGE = ...; ! deactivate selected monitors
CORRECT, NCORR = 32;                      ! uses different set of correctors
USEKICK, STATUS = OFF, RANGE = ...;       ! deactivate different set of correctors
CORRECT, NCORR = 32;                      ! uses different set of correctors
```

#### 26.3 CSAVE and 26.4 SETCORR (p. 190)

"Under construction, options presently only available in MADX development version." No attributes given.

#### 26.5 COPTION (p. 190)

```
COPTION, SEED=integer, PRINT=integer;
```
In the orbit program monitors can be randomly disabled; COPTION sets seeds for the random values.

| Attribute | Meaning | Default |
|---|---|---|
| SEED | Integer in [0...999999999] or expression giving one. Effective seed ABS(seed)%1.e10. Shared with TRACK and EOPTION. | 123456789 |
| PRINT | Integer controlling printout; higher means more output; 0 means none | 1 (correction summary) |

Example:
```
COPTION, SEED=987456321, PRINT=2;
```
The random generator is taken from reference [20] of the guide.

### Chapter 37. Known Differences to Other Programs (p. 268)

#### 37.1 Definitions in MAD-8 (p. 268)

MAD-8 uses full 6x6 matrices (coupling allowed) and the canonical variables $(x, p_x/p_0)$, $(y, p_y/p_0)$, $(-ct, \delta E/p_0 c)$. Other programs mostly use $(x,x')$, $(y,y')$, $(-\delta s)$, $\delta p/p_0$. Like Dragt (reference [45]), MAD-8 uses the relative energy error $p/p_0$, which equals the relative momentum error $\mathrm{delta} = \delta p/p_0$ multiplied by $\beta = v/c$ (as printed; the page text reads "$p/p_0$" here and the statement is the guide's). From version 8.13 MAD-8 used an additional constant momentum error `deltas` in all optical calculations, with exact dependence in the transfer maps, so tunes for large deviations are accurate.

The canonical variables of MAD-X still give slightly different definitions of the lattice functions. In MAD-X the Courant-Snyder invariant has the form (checked against page image)

$$W_x = \gamma_x x^2 - 2\alpha_x\, x\, p_x + \beta_x\, p_x^2 ,$$

to be compared with the original

$$W_x = \gamma_x x^2 - 2\alpha_x\, x\, x' + \beta_x\, x'^2 ,$$

so the orbit functions cannot be the same. Using $x' = p_x/(1+\delta)$, all formulas become consistent if the MAD functions (index M) are related to the Courant-Snyder functions (index C) by

$$\beta_{xM} = \beta_{xC}\,(1+\delta), \qquad \alpha_{xM} = \alpha_{xC}, \qquad \gamma_{xM} = \gamma_{xC}/(1+\delta).$$

Here $\delta$ is the relative momentum deviation and $\beta_x,\alpha_x,\gamma_x$ are the usual Twiss functions (beta function in m, alpha dimensionless, gamma in 1/m). For constant $\delta_s$ along the beam line and $\delta=0$ the lattice functions are the same. Where $\delta$ varies along the machine (linac, electron-positron ring) the Courant-Snyder invariants must be generalised; the MAD-8 invariants stay invariant along the line even for variable $\delta$. With the new method the problem appears in the Twiss module only for non-constant $\delta$ (the guide refers to its Chapter 20 on TWISS).

#### 37.2 Treatment of energy error in TWISS (p. 268)

Milutinovic and Ruggiero (reference [46]) noted that MAD-8 returned tunes too low for non-zero $\delta$; the difference was quadratic in delta with a negative coefficient. This is removed by the new treatment of momentum errors from MAD-8 version 8.13 onwards.

### Chapter 38. MAD-X recipes and pitfalls (pp. 269-271)

A loose list of pitfalls for new and experienced users (p. 269).

**TWISS is 4D only (p. 269).** With an active cavity, TWISS computes an approximate 6D closed orbit, but the Twiss parameters are 4D only. This can give apparent non-closure of the beta functions in a plane with non-zero dispersion. Full 6D Twiss parameters need PTC_TWISS. The thin-lens tracking module needs the true 6D closed orbit and not the approximate one from TWISS, so it suffers from this. The Twiss module coordinate system is $(x, x')$ in the horizontal plane (same vertical), not the advertised canonical $(x, p_x)$. With TWISS and the CENTRE attribute (looking inside the element), the closed orbit includes the misalignment of the element.

**Dispersion for machines with small relativistic beta (p. 269).** MAD-X uses PT as the canonical longitudinal momentum. The derivative giving the dispersion is therefore not taken with respect to $\delta_p = \Delta p/p$ but with respect to PT, so the dispersion is divided by the relativistic beta, "annoying for low energy machines". PTC allows the coordinate system to be changed to $\Delta p/p$ with the `time=false` option of PTC_CREATE_LAYOUT, which gives "the proper dispersion". (The sentence ends "which delivers the proper dispersion with the" and is cut off in the source.) With Chapter 39: $D_{MAD-X} = D_{\delta_p}/\beta_0$ at leading order (see below).

**Non-standard definition of DDX, DDPX, DDY, DDPY (p. 269).** The MAD-X definition is not the second-order derivative with respect to $\Delta p/p$. To get the second-order derivative multiply the value by 2. The values from PTC_NORMAL and PTC_TWISS are the proper derivatives to all orders.

**Chromaticity in presence of coupling (p. 269).** Chromaticity calculations are typically fine and agree with PTC and other codes. Recently found: with coupling MAD-X seems to ignore the coupling in the chromaticity, although the eigentunes Q1, Q2 are correct for a given small dp/p. Under investigation.

**Field errors in thick elements (pp. 269-270).** Only a very limited set of field error components is used in TWISS for thick elements. BENDs also accept a skew quadrupole component K1S, but NOT in the body of the magnet; it is active only in the edge effect for radiation (expert use only). Table (p. 270):

| Magnet type | Normal field components | Skew field components |
|---|---|---|
| Bend | Dipole, Quadrupole, Sextupole | none |
| HKicker | Dipole | none |
| VKicker | none | Dipole |
| Quadrupole | Quadrupole | Quadrupole |
| Sextupole | Sextupole | Sextupole |
| Octupole | Octupole | Octupole |

**MAD-X versus PTC (p. 270).** PTC exists inside MAD-X as a library; MAD-X provides the interface and the MAD-X input is the PTC input. They have independent databases linked via the interface. PTC_CREATE_LAYOUT transfers only numerical values from the MAD-X database to PTC. Any later change in the MAD-X database, for example a deferred expression, is ignored in PTC until the next PTC_CREATE_LAYOUT. A cavity with HARMON instead of FREQ (highly discouraged) causes a problem for PTC_TWISS, since HARMON is transferred to FREQ too late. A TWISS before PTC start-up helps; avoiding HARMON is better.

**SLOW attribute in matching (p. 270).** SLOW forces the old matching procedure and is considerably slower, so it is not the default. Parameters such as RE56 were added to the matchable parameters of the default (fast) version, but some parameters are only available with SLOW. Check with SLOW if in doubt about a matching result.

**Validity of Twiss parameters (pp. 270-271).** The standard Teng-Edwards Twiss parameters fail near full coupling: the "donuts" of linear motion in x-x' and y-y' lose their hole, all energy is transferred between planes, and the Twiss parameters and the coupling matrix (R11, R12, R21, R22) become large or infinite, or the beta functions become negative. Ripken-Mais Twiss parameters are always defined (average amplitude functions); at full coupling beta11 ~ beta12 and beta21 ~ beta22. With the RIPKEN flag TWISS computes the Mais-Ripken parameters by transformation from the Teng-Edwards ones, which fails when those are ill defined. Then PTC_TWISS must be used.

**MAKETHIN might invalidate a sequence (p. 271).** EALIGN and EFCOMP do not work on sequences produced by MAKETHIN. Save the sequence to a file and reload it.

### Chapter 39. Relation between pt and delta-p (pp. 272-273)

The chapter gives the exact relation of $p_t$ and $\delta_p$ and its approximation. $c=1$ throughout (p. 272).

Definitions (eqs. 39.1, 39.2, p. 272; checked against page image):

$$p_t = \frac{E - E_0}{P_0}, \qquad \delta_p = \frac{P - P_0}{P_0}$$

with $E$ the total energy of the particle, $E_0$ the energy of the reference particle, $P$ the momentum of the particle, $P_0$ the momentum of the reference particle. Both are dimensionless (units of $P_0 c$ for $p_t$ with $c=1$). The guide also uses $E = P/\beta = P_0(1+\delta_p)/\beta$.

Derivation (pp. 272):

$$E = \sqrt{P^2 + m_0^2} = \sqrt{P_0^2(1+\delta_p)^2 + m_0^2} \qquad (39.3)$$

where $m_0$ is the rest mass. Rearranging 39.1, with $E_0 = P_0/\beta_0$:

$$E = P_0\, p_t + E_0 = P_0\, p_t + \frac{P_0}{\beta_0} \qquad (39.4)$$

Squaring 39.3 and 39.4:

$$P_0^2(1+\delta_p)^2 + m_0^2 = \left(P_0 p_t + \frac{P_0}{\beta_0}\right)^2 = P_0^2 p_t^2 + \frac{2P_0^2 p_t}{\beta_0} + \frac{P_0^2}{\beta_0^2} \qquad (39.5)$$

With $\beta_0 = P_0/E_0 = P_0/\sqrt{P_0^2+m_0^2}$:

$$\frac{P_0^2}{\beta_0^2} = P_0^2 + m_0^2 \qquad (39.6)$$

Substituting 39.6 in 39.5:

$$P_0^2(1+\delta_p)^2 + m_0^2 = P_0^2 p_t^2 + \frac{2P_0^2 p_t}{\beta_0} + P_0^2 + m_0^2 \qquad (39.7)$$

Cancel $m_0^2$, divide by $P_0^2$, take the square root. Exact relation:

$$1 + \delta_p = \sqrt{p_t^2 + \frac{2 p_t}{\beta_0} + 1} \qquad (39.8)$$

Approximation (p. 273): square again and subtract 1,

$$2\delta_p + \delta_p^2 = p_t^2 + \frac{2 p_t}{\beta_0} \qquad (39.9)$$

For $p_t \ll 1$, $p_t \gg p_t^2$, so keep the leading order in $p_t$ and $\delta_p$: $2p_t/\beta_0 \approx 2\delta_p$, giving

$$p_t \approx \beta_0\, \delta_p \qquad (39.10)$$

Note (not in source): arithmetic on 39.9 for the booster case. Solving 39.9 for $p_t$ gives $p_t = -1/\beta_0 + \sqrt{1/\beta_0^2 + 2\delta_p + \delta_p^2}$, whose expansion is $p_t = \beta_0\delta_p + \beta_0\delta_p^2/(2\gamma_0^2) + O(\delta_p^3)$ (using $1-\beta_0^2 = 1/\gamma_0^2$), with $\gamma_0$ the Lorentz factor of the reference particle. The relative size of the second-order term to the first is $\delta_p/(2\gamma_0^2)$. For a proton at 0.8 GeV kinetic energy, $\gamma_0^2 = 3.432$, so the ratio is $0.146\,\delta_p$; at 8 GeV, $\gamma_0^2 = 90.75$ and the ratio is $0.0055\,\delta_p$.

Numbers for the Booster energies (Note, not in source; $m_p c^2 = 938.272$ MeV):

| Kinetic energy | $\gamma_0$ | $\beta_0$ | $1/\beta_0$ | $1/\beta_0^2$ |
|---|---|---|---|---|
| 0.8 GeV | 1.8526 | 0.8418 | 1.1879 | 1.4111 |
| 8 GeV | 9.5263 | 0.99448 | 1.00556 | 1.01114 |

#### How MAD-X dispersion and momentum compaction relate to the usual delta-p definitions

What the source states (pp. 269, 272-273): MAD-X uses PT as the longitudinal canonical momentum, the derivative defining dispersion is taken with respect to PT, and PT $\approx \beta_0 \delta_p$. The source says the resulting dispersion is "divided by the relativistic beta".

Note (not in source), consequences by arithmetic on 39.10: with $x = D_\delta\,\delta_p = D_\delta\,p_t/\beta_0$, the MAD-X dispersion is
$$D_{x}^{\mathrm{MAD\text{-}X}} = \frac{\mathrm{d}x}{\mathrm{d}p_t} \approx \frac{D_x^{\delta_p}}{\beta_0}, \qquad D_x^{\delta_p} \approx \beta_0\, D_x^{\mathrm{MAD\text{-}X}},$$
and the same for DPX (and for the vertical plane). At 0.8 GeV kinetic energy the TWISS DX is about 1.19 times the dispersion with respect to $\Delta p/p$; at 8 GeV about 1.006 times. When the dispersion is used for the beam size, aperture, or $\gamma_t$, the usual $D^{\delta_p}$ is $\beta_0$ times the MAD-X column. The source does not discuss momentum compaction or ETA/ALFA output columns; the guide's chapter on TWISS (not in this page range) must be checked for the definition of ALFA, ETA and GAMMATR. The source states that PTC with `time=false` in PTC_CREATE_LAYOUT gives the dispersion with respect to $\Delta p/p$ (p. 269). Also, the factor $1+\delta$ in the Chapter 37 relation $\beta_{xM}=\beta_{xC}(1+\delta)$ is relevant only for off-momentum optics ($\delta \neq 0$) and is 1 at $\delta=0$.

## Design recipes and rules

1. Thin-lens conversion for tracking: USE the sequence, then `SELECT, FLAG=makethin, CLASS=..., SLICE=n, THICK=...;` for each class, then `MAKETHIN, SEQUENCE=..., STYLE=teapot, MAKEDIPEDGE=true;`, then USE again. Compare tunes before and after, rematch tunes and chromaticity (pp. 172-175).
2. For optics with TWISS only: keep dipoles thick (THICK=true) with MAKEDIPEDGE=false (Table 24.1, p. 174).
3. Slices: one for sextupoles and octupoles; up to four for strong or critical quadrupoles (p. 175). Turn slicing off by SLICE=0 to find which class causes a tune change (p. 175).
4. Errors: FLATTEN the sequence if it contains sub-sequences; assign EALIGN and EFCOMP after USE; do not USE again (it erases errors) or use ESAVE and SETERR; for MAKETHIN output save and reload the sequence first (pp. 176, 184).
5. Orbit correction study: TWISS with errors, then `CORRECT, MODE=micado, COND=1, PLANE=x` (and y); check the CORRLIM warning against the planned corrector limit (default 1 mrad; strengths are not clipped); use MONERROR, MONSCALE, MONON to include BPM imperfections (pp. 185-187).
6. For a low-energy ring read TWISS dispersion as $D_{\delta_p}\approx\beta_0\,\mathrm{DX}$ (Chapter 38 and 39, pp. 269, 273), or compute with PTC with `time=false`.
7. DDX, DDPX, DDY, DDPY from TWISS must be multiplied by 2 to be second derivatives with respect to $\delta_p$ (p. 269; the guide also says they are defined with the PT convention).

## Relevance to the Booster replacement design

- Requirement 3 (stable TWISS solution): TWISS is 4D, the Twiss output with an active cavity can show non-closure of the beta function in a dispersive plane (p. 269). Do not read this as an instability.
- Requirement 5 (0.8 to 8 GeV protons): $\beta_0$ at injection is 0.8418, so the MAD-X dispersion columns differ from the usual $\Delta p/p$ dispersion by $1/\beta_0 = 1.188$ (Chapter 39, pp. 269, 273). Any aperture estimate from $D_x\,\delta_p$ with MAD-X DX needs the factor $\beta_0$ (Note: not in source).
- Requirement 6 (no transition crossing): the pt-versus-delta-p relation affects how MAD-X defines ETA and momentum compaction. The source gives no formula for these; use the TWISS chapter and PTC for it, and check by comparing with PTC `time=false`.
- Requirement 10 (minimise peak beta): Chapter 37 states $\beta_{xM}=\beta_{xC}(1+\delta)$, so MAD-X beta equals the usual beta at $\delta=0$ (p. 268).
- Orbit correctors and monitors (Chapter 26) and errors (Chapter 25) can be used to assess alignment tolerances and corrector strength for the new lattice. Not needed for the minimum requirements.
- MAKETHIN (Chapter 24) is needed only for tracking or SixTrack conversion, not for TWISS.
- Does not apply: the LHC-style examples (mini-beta quadrupoles, two-beam correction) are for other machines.

## Caveats

- The guide is version 5.08.01; defaults may differ in other releases.
- Text of the guide has typos that are reproduced here as printed where it matters: "ELIGN" for EALIGN (p. 172), `ESAVE, TABLE=` for ETABLE (p. 183), the "[FIXME]" in the second EFCOMP example (p. 182), "(Default: ...)" for COND not stated, UNITS "[TO BE COMPLETED]" (p. 187), and the truncated sentence on PTC dispersion (p. 269).
- The EFCOMP formula uses an undefined index $j$ (p. 181).
- Example 4 in Chapter 26 describes "15% of orbit correctors faulty" while the attribute MONON acts on monitors (p. 189).
- Pages 268-273 were read as page images for equations (Ch. 37 and Ch. 39) and the text layer is otherwise good. Figures 25.1 to 25.4 are schematic and were read from the images of pp. 177 and 179; Figures 25.2 and 25.3 were taken from the text layer and the caption only.
- Notes marked "not in source" (values of $\gamma_0$, $\beta_0$, expansion of $p_t$ to second order) are my arithmetic and were not checked against another code.

## References cited in the source

- Reference [19] (TEAPOT slicing algorithm), [20] (random number generator), [3] (Courant-Snyder invariants), [45] (Dragt), [46] (Milutinovic and Ruggiero, tunes at non-zero energy error): numbers as printed in the guide; the bibliography is outside this page range and was not transcribed.
- IPAC'13 MOPWO027 (TEAPOT, p. 175); presentations "LCU makethin 2012 09 18.pdf" and "LCU makethin 2013 04 19.pdf" (p. 175).
