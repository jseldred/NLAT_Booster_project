---
title: The MAD-X Program, User's Guide (version 5.08.01), Part II Elements, Beamlines and Sequences (Chapters 10 to 14)
authors: CERN (as printed; individual authors not recorded in this page range)
year: unknown (not printed in these pages; document version 5.08.01)
identifier: none in this page range
source_file: references/MADX_Users_Guide.pdf
pages: 71-113
part: Part II, Chapters 10 (Definition of Elements), 11 (Element Types), 12 (Range and Class Selection Format), 13 (Beam Lines), 14 (Sequences)
type: tutorial
topics: [madx, lattice-design, magnets, rf-acceleration, apertures, collimation]
---

# MAD-X User's Guide, Part II: Elements, Beamlines and Sequences

Offset: PDF page = printed page + 2 (PDF 71 is the Part II title page, printed 69). All `(p. N)` below are PDF pages.

## Summary

Part II of the MAD-X manual defines the input syntax for lattice elements (Ch. 10, 11), range and class selection (Ch. 12), beam lines built with `LINE` (Ch. 13) and sequences (Ch. 14). Internally MAD-X works only with sequences; lines are expanded into flat sequences by `USE` (p. 106). A sequence places elements by `AT` (and optionally `FROM`) with a `REFER` convention (entry, centre or exit). Drift spaces between elements are generated automatically on `USE` (pp. 111-112). This page transcribes every element type. Detail is full for elements used in a proton synchrotron; solenoid, elliptic lens, travelling-wave cavity, RF multipole, crab cavity, AC dipole, electrostatic separator, beam-beam, wire and SixTrack marker are shortened to syntax and attributes (see Caveats).

## Key numbers

| quantity | value | units | context | page |
|---|---|---|---|---|
| Default element length L | 0 | m | all elements | pp. 77-98 |
| Drift auto-generation threshold | 1 | micrometre | gap between exit of previous element and entry of next must exceed this for an explicit drift | p. 111 |
| Drift re-use tolerance | 1e-12 | m | an existing drift of equal length (within this) is reused | p. 111 |
| Overlap limit | -1 | micrometre | gap more negative than this: fatal "negative drift length" | p. 112 |
| FINT, linear field drop-off | 1/6 | dimensionless | fringe field integral | p. 78 |
| FINT, clamped Rogowski | 0.4 | dimensionless | | p. 78 |
| FINT, unclamped Rogowski | 0.7 | dimensionless | | p. 78 |
| FINT, square-edged non-saturating magnet | 0.45 | dimensionless | | p. 78 |
| FINT keyword given without value | 0.5 | dimensionless | | p. 78 |
| FINT, HGAP default | 0, 0 m | | hard-edge approximation | p. 78 |
| Max ADD_ANGLE / ADD_PASS | 5 | | multi-pass RBEND | pp. 76, 110 |
| Max multipole order in KNL/KSL | 20 | | MULTIPOLE, RFMULTIPOLE | p. 82 |
| Default REFER | centre | | SEQUENCE | p. 110 |
| Default TILT | 0 | rad | all magnets | pp. 76-86 |

## Content

### Chapter 10. Definition of Elements

#### 10.1 Element input format (p. 72)

Elements are defined by `label: keyword {,attribute};`. An attribute is `name = value` or `name := value`. `=` assigns the value at definition time and later changes of the right-hand side have no effect. `:=` re-evaluates the expression each time the attribute is used (deferred expression). For constant right-hand sides the two are equivalent. Omitted attributes get the default value.

```
QF: QUADRUPOLE, L=1.8, K1=0.015832;
```

A multipole uses a special positional format. KN and KS are integrated normal and skew strengths. The commas are mandatory, each strength can be an expression, and position sets the order (p. 72):

```
M: MULTIPOLE, KN= kn0, kn1, kn2, ..., knmax,
              KS= ks0, ks1, ks2, ..., ksmax;
M: MULTIPOLE, KN=0,0,0,myoct*lrad, KS=0,0,0,0,-1.e-5;
```

The last line defines a multipole with a normal octupole component and a skew decapole component. (Chapter 11 later writes the same thing with braces, `KNL={...}`, `KSL={...}`; see 11.8.)

#### 10.2 Editing element definitions (pp. 72-73)

Two ways: enter a new full definition (replaces the element in the main beam line expansion), or enter the element name with new attributes (updated in place). When the element type stays the same, replacing an attribute is more efficient. Changes only reach already defined objects of its class if `option, update_from_parent` is used (then all elements of that class are updated).

```
QF: QUADRUPOLE, L = 1, K1 = 0.01;            !    Original definition of QF

QF: QUADRUPOLE, L = 2, K1 = 0.02;            !    Replace whole definition of QF

QF, K1 = 0.03;                               !    Replace value of K1 for QF
```

#### 10.3 Element classes (pp. 73-74)

For each element keyword MAD-X keeps a class of the same name. A defined element becomes itself a class that can be used to define new objects. A new object inherits all attributes from its class and may override some. Class and object names can be used in range selections, for matching constraints and printing.

```
MQF: QUADRUPOLE, L = LQM, K1 = KQD;           !    Focussing quadrupoles
MQD: QUADRUPOLE, L = LQM, K1 = KQF;           !    Defocussing quadrupoles
MQT: QUADRUPOLE, L = LQT;                     !    Skewed quadrupoles
QD1:   MQD;                 !   Defocussing quadrupoles
QD2:   MQD;
QF1:   MQF;                 !   Focussing quadrupoles
QF2:   MQF;
QT1:   MQT, K1S = KQT1;     !   Skewed quadrupoles
QT2:   MQT, K1S = KQT2;
SELECT, FLAG=twiss, CLASS = QUADRUPOLE; !  Select all quadrupoles for the Twiss TFS file
```

Note (not in source): in the source example KQD is assigned to MQF and KQF to MQD, which looks like a swap of names; the intent of the example is class inheritance only.

By default, changing a parent does not change its children:

```
mb: sbend,l:=lenseq, angle =0.001;
mb2: mb;
apertype=ellipse, aperture:= 1,4 ;
```

The aperture statement above (as printed) modifies `mb` but not `mb2`. To propagate, use `option, update_from_parent`. This is "only changing the direct parent" and should be used with care (p. 74).

### Chapter 11. Element types

Straight reference system (Cartesian) applies to drift, quadrupole, sextupole, octupole, solenoid, orbit correctors, cavities, separator, monitors, instruments, collimators. Bends use a curved reference system.

#### 11.1 Marker (p. 75)

`label: MARKER;` Zero length, no effect on the beam. Used to identify a position, e.g. for a matching constraint. Example: `M27: MARKER;`

#### 11.2 Drift space (p. 75)

`label: DRIFT, L=real;` One attribute, L (default 0 m).

```
DR1:    DRIFT, L=1.5;
DR2:    DRIFT, L=DR1->L;
```

The length of DR2 always equals that of DR1.

#### 11.3 Bending magnet (pp. 75-78)

Two keywords, distinguished only by the reference system. SBEND is a sector bend: the planes of the pole faces intersect at the centre of curvature of the curved sbend reference system. RBEND is "a specific case of SBEND": the pole faces are parallel and the reference system is the curved rbend reference system (p. 75).

```
label:  SBEND, L=real, ANGLE=real, TILT=real,
               K0=real, K1=real, K2=real, K1S=real,
               E1=real, E2=real, FINT=real, FINTX=real,
               HGAP=real, H1=real, H2=real,
               KTAP=real, THICK=logical;

label:  RBEND, L=real, ANGLE=real, TILT=real,
               K0=real, K1=real, K2=real, K1S=real,
               E1=real, E2=real, FINT=real, FINTX=real,
               HGAP=real, H1=real, H2=real,
               KTAP=real, THICK=logical,
               ADD_ANGLE='array';
```

Attributes (pp. 76-78):

| attribute | default | unit | meaning |
|---|---|---|---|
| L | 0 | m | Sector bend: arc length of the reference orbit. Rectangular bend: normally the length of the straight line joining entry and exit points ("as in the Figure"; no figure is on the page). Internally MAD-X uses only the arc length of the reference orbit for both types. To declare RBENDs with length equal to the arc length of the reference orbit, set `Option, RBARC=false;` beforehand. |
| ANGLE | 0 | rad | Bend angle. Positive = bend to the right, i.e. towards negative x. ANGLE defines the bend strength K0. For a roll use TILT. |
| ADD_ANGLE | none | rad | Array of at most 5 bending angles for multiple passes (see ADD_PASS of SEQUENCE). RBEND only, ignored for SBEND. |
| TILT | 0 | rad | Roll about the longitudinal axis. Positive = clockwise rotation. TILT=pi/2 turns a horizontal into a vertical bend, and positive ANGLE then deflects downwards. |
| K1 | 0 | m^-2 | $K_1 = (1/B\rho)\,\partial B_y/\partial x$. Positive = horizontal focusing for either charge. K1 is taken into account in the thick bend transfer map. Only K0 and K1 enter the thick transfer map; K2, K1S and other strengths do not. This is how a combined-function bend is made. |
| E1 | 0 | rad | Rotation angle of the entrance pole face. |
| E2 | 0 | rad | Rotation angle of the exit pole face. Pole face angles refer to the magnet model for rectangular and sector bend respectively. If E1 and E2 have the same sign as the bend angle they reduce the external length (the side opposite to the centre of curvature). To get an SBEND with parallel faces (an RBEND) set E1 = E2 = half the bend angle. To get an RBEND with sector faces (an SBEND) set E1 = E2 = minus half the bend angle. |
| FINT | 0 | none | Fringe field integral at entrance and exit (eq. 11.1). |
| FINTX | = FINT | none | If defined and positive, the fringe field integral at the exit, overriding FINT for the exit. Allows different values at entrance and exit. |
| HGAP | 0 | m | Half gap of the magnet. |
| K2 | 0 | m^-3 | $K_2 = (1/B\rho)\,\partial^2 B_y/\partial x^2$. Not taken into account in the bend transfer map. |
| K1S | 0 | m^-2 | Skew quadrupole coefficient $K_{1s} = 1/(2B\rho)\,(\partial B_x/\partial x - \partial B_y/\partial y)$ in a coordinate system rotated by -45 deg around s. Positive = defocusing in the (x,s) plane rotated by 45 deg (particles with x = y > 0). Not taken into account in the bend map. |
| H1 | 0 | m^-1 | Curvature of the entrance pole face. |
| H2 | 0 | m^-1 | Curvature of the exit pole face. A positive pole face curvature induces a negative sextupole component; for positive H1, H2 the centres of curvature of the pole faces are inside the magnet. |
| K0 | n/a | m^-1 | K0 and K0S are left in the database but no longer used for the bend map; ANGLE and TILT are used exclusively. K0 is used for normalisation when assigning relative field errors (see EFCOMP). $K_0 = (1/B\rho)B_y$, and $K_0 = \mathrm{ANGLE}/\text{arclength}$. |
| KTAP | 0 | none | Relative change of dipole strength to account for energy change of the reference particle due to RF or synchrotron radiation. Actual strength: $K_0 L = \mathrm{ANGLE}\,(1+\mathrm{KTAP})$. See the TAPER command. |
| THICK | false | logical | If true the bend stays thick instead of being converted to thin lenses after MAKETHIN. Without MAKETHIN in tracking it stays thick even if false. |
| KILL_ENT_FRINGE | false | logical | If true the entrance fringe field is not calculated. |
| KILL_EXI_FRINGE | false | logical | If true the exit fringe field is not calculated. |

Additional bend attributes useful for PTC are defined in the manual section 32.9 (outside this page range) (p. 78).

Fringe fields (p. 78). FINT and HGAP specify the finite extent of the fringe field as defined in SLAC-75 (ref. [1] in the source, bibliographic entry not in this page range):

$$\mathrm{FINT}=\int_{-\infty}^{\infty}\frac{B_y(s)\,\big(B_0-B_y(s)\big)}{g\,B_0^{2}}\,\mathrm{d}s,\qquad g = 2\cdot\mathrm{HGAP}\qquad (11.1)$$

with $B_y(s)$ the vertical field along the magnet axis, $B_0$ the central field, $g$ the full gap (m). Default zero is the hard-edge (rectangular field) approximation. For other models give the correct half gap and a FINT value:

| field model | FINT |
|---|---|
| Linear field drop-off | 1/6 |
| Clamped "Rogowski" fringing field | 0.4 |
| Unclamped "Rogowski" fringing field | 0.7 |
| "Square-edged" non-saturating magnet | 0.45 |

Entering the keyword FINT alone sets it to 0.5, "a reasonable average". Setting both FINT and FINTX allows different values at entrance and exit, for example zero on one side only when slicing a dipole.

Examples (p. 78):

```
BR: RBEND, L=5., ANGLE=+0.001;             !  Deflection to the right
BD: RBEND, L=5., ANGLE=+0.001, TILT= pi/2; !  Deflection down
BL: RBEND, L=5., ANGLE=+0.001, TILT= pi;   !  Deflection to the left
BU: RBEND, L=5., ANGLE=+0.001, TILT=-pi/2; !  Deflection up
```

#### 11.4 Dipole edge (pp. 78-79)

A thin element for edge focusing of a dipole with pole face angles, for tracking. Only linear terms are kept, since higher orders would make tracking non-symplectic. Transformation to thin lenses (MAKETHIN) leaves DIPEDGE untouched and splits SBENDs correctly. A DIPEDGE alone makes no sense; it is specified at the entrance and the exit of an SBEND.

```
label:  DIPEDGE, H=real, E1=real, FINT=real,
                 HGAP=real, TILT=real;
```

Zero length, five attributes:

| attribute | default | unit | meaning |
|---|---|---|---|
| H | 0 | m^-1 | angle/length = 1/rho. With the default the element has no effect. Must equal that of the associated SBEND. |
| E1 | 0 | rad | Pole face rotation angle. Sign convention as for an SBEND. It differs between entrance and exit. |
| FINT | 0 | none | Field integral as for the SBEND. Each DIPEDGE has its own FINT, so FINTX is not needed. |
| HGAP | 0 | m | Half gap height of the associated SBEND. |
| TILT | 0 | rad | Roll about the longitudinal axis, positive clockwise. |

#### 11.5 Quadrupole (pp. 79-80)

```
label:  QUADRUPOLE, L=real, K1=real, K1S=real, TILT=real,
                    KTAP=real, THICK=logical;
```

| attribute | default | unit | meaning |
|---|---|---|---|
| L | 0 | m | length |
| K1 | 0 | m^-2 | $K_1=\frac{1}{B\rho}\partial B_y/\partial x$. Positive = horizontal focusing, irrespective of charge. |
| K1S | 0 | m^-2 | $K_{1s}=\frac{1}{2B\rho}(\partial B_x/\partial x-\partial B_y/\partial y)$ in a system rotated by -45 deg around s. Positive = defocusing in the (x,s) plane rotated by 45 deg (x = y > 0). |
| TILT | 0 | rad | Roll about the longitudinal axis, positive clockwise. TILT=pi/4 turns a positive normal quadrupole into a negative skew quadrupole. Contrary to MAD-8 the TILT must be given explicitly; otherwise it is 0. |
| KTAP | 0 | none | Relative change of K1 and K1S for the energy change of the reference particle: $K_{1,\mathrm{act}} = K_1 (1+\mathrm{KTAP})$. See TAPER. |
| THICK | false | logical | Keep thick after MAKETHIN (the printed text says "bending magnet", an error copied from the bend entry). |

K1 or K1S are the normal or skew components on the bench, TILT is an alignment error in the machine. A positive K1 with TILT = 0 is equivalent to a positive K1S with TILT = +pi/4 (p. 80). Quadrupoles cannot carry attributes of other magnetic elements (K0, K2, K2S); use a MULTIPOLE for that. PTC attributes: section 32.9.

```
QF: QUADRUPOLE, L=1.5, K1=0.001, THICK=true;
```

#### 11.6 Sextupole (pp. 80-81)

```
label:  SEXTUPOLE, L=real, K2=real, K2S=real, TILT=real, KTAP=real;
```

| attribute | default | unit | meaning |
|---|---|---|---|
| L | 0 | m | length |
| K2 | 0 | m^-3 | $K_2=\frac{1}{B\rho}\partial^2B_y/\partial x^2$ |
| K2S | 0 | m^-3 | Skew sextupole coefficient $K_{2S}=\frac{1}{B\rho}\partial^2B_x/\partial x^2$ in a system rotated by -30 deg around s. Positive = defocusing in the (x,s) plane rotated by 30 deg (x > 0, y > 0). (Normalisation $1/(B\rho)$ as read from the page text; the extracted text is garbled.) |
| TILT | 0 | rad | Roll, positive clockwise. TILT = pi/6 turns a positive normal sextupole into a negative skew sextupole. Must be given explicitly. |
| KTAP | 0 | none | Relative change of K2 and K2S: $K_{2,\mathrm{act}}=K_2(1+\mathrm{KTAP})$. |

A positive K2 with TILT = 0 equals a positive K2S with TILT = +pi/6. Sextupoles cannot carry K0, K1 or K1S attributes; use MULTIPOLE.

```
S: SEXTUPOLE, L=0.4, K2=0.00134;
```

#### 11.7 Octupole (pp. 81-82)

```
label:  OCTUPOLE, L=real, K3=real, K3S=real, TILT=real;
```

| attribute | default | unit | meaning |
|---|---|---|---|
| L | 0 | m | length |
| K3 | 0 | m^-4 | $K_3=\frac{1}{B\rho}\partial^3B_y/\partial x^3$ |
| K3S | 0 | m^-4 | $K_{3S}=\frac{1}{2B\rho}(\partial^3B_x/\partial x^3-\partial^3B_y/\partial y^3)$ in a system rotated by -22.5 deg around s. Positive = defocusing in the (x,s) plane rotated by 22.5 deg (x > 0, y > 0). |
| TILT | 0 | rad | Roll, positive clockwise. TILT = pi/8 turns a positive normal octupole into a negative skew octupole. |

A positive K3 with TILT = 0 equals a positive K3S with TILT = +pi/8 (the printed text calls them "quadrupole components", a typo). Octupoles are normally treated as thin lenses, except when tracking by Lie-algebraic methods (p. 82).

```
O3: OCTUPOLE, L=0.3, K3=0.543;
```

#### 11.8 General thin multipole (pp. 82-83)

```
label:  MULTIPOLE, LRAD=real, TILT=real,
                   KNL={real, ...}, KSL={real, ...};
```

Integrated strengths (eq. 11.2, checked against the page image), each in m^-n:

$$K_{N,n}L=\frac{L}{B\rho}\frac{\partial^nB_y}{\partial x^n},\qquad K_{S,n}L=\frac{L}{B\rho}\frac{\partial^nB_x}{\partial x^n}$$

where $B\rho$ is the magnetic rigidity and $n$ the multipole order (n=0 dipole, 1 quadrupole, 2 sextupole, 3 octupole).

| attribute | default | meaning |
|---|---|---|
| LRAD | | Fictitious length, originally used only to compute synchrotron radiation. A non-zero LRAD with `OPTION, THIN_FOC=true` takes into account the weak focusing of bending magnets. |
| TILT | 0 rad | Roll, positive clockwise, applied to all components. |
| KNL | | Array of integrated normal coefficients from order 0 up to maximum order 20. Positional: zeros must be filled in. Entry i is $K_iL=B_iL/(B\rho)$. The first entry, $K_0L$, is the horizontal rotation angle of the thin dipole. |
| KSL | | Same for skew components. |

KNL and KSL may be given together. TILT must be explicit (default 0). A multipole without dipole component does not change the reference orbit. With a dipole component it acts on the reference orbit as a zero-length dipole with (eq. 11.3, checked against the image):

$$\mathrm{angle}=\sqrt{\mathrm{KNL}(0)^2+\mathrm{KSL}(0)^2},\qquad \mathrm{tilt}=\mathrm{TILT}-\arctan\big(\mathrm{KSL}(0)/\mathrm{KNL}(0)\big)$$

The TILT of the MULTIPOLE is added to the intrinsic tilt computed from KNL and KSL.

```
ms:    MULTIPOLE, KNL={0, 0, k2l};
mso:    MULTIPOLE, KSL={0, 0, 0, k3sl};
mod:    MULTIPOLE, KNL={0,0,0,myoct*lrad}, KSL={0,0,0,0,-1.e-5};
hvbend:    MULTIPOLE, KNL={1.414e-3}, KSL={1.414e-3};
hvbend:    MULTIPOLE, KNL={2.e-3}, TILT= pi/4;
hvbend:    MULTIPOLE, KSL={2.e-3}, TILT=-pi/4;
```

The three `hvbend` lines are equivalent definitions of a thin dipole bending right and down by a total of 2 mrad with tilt pi/4.

#### 11.9 Solenoid (pp. 83-84) (shortened)

```
label:  SOLENOID, L=real, KS=real;           ! thick version
label:  SOLENOID, L=0,    KS=real, KSI=real; ! thin version
```

Attributes: L (default 0 m); KS = $B_0/B\rho$ (default 0 rad/m; positive KS with positive charge: field along increasing s); KSI = $K_sL$ (default 0 rad), needed only for the thin version with L=0. KNL, KSL can be set but are used only in PTC.

#### 11.10 Nonlinear lens with elliptic potential (pp. 84-86) (shortened)

`label: NLLENS, KNLL=real, CNLL=real;` Thin lens with "elliptic" potential (source ref. [9]) used for integrable nonlinear lattices. Recognised by the thin tracking module; the quadrupole term is in the transport map and affects tunes and Twiss. KNLL: integrated strength (m), with quadrupole term $k_1 = 2\,\mathrm{KNLL}/\mathrm{CNLL}^2$. CNLL: dimensional parameter (m), singularities at X = -CNLL, +CNLL, Y = 0. Potential is eq. 11.4 to 11.6 in the source (not transcribed). Figure 11.1 (p. 85) is a contour plot of the scalar potential (content not transcribed). The source also gives a 20-lens example macro (not transcribed).

#### 11.11 Closed orbit corrector (pp. 86-87)

```
label:  HKICKER,L=real, KICK=real, TILT=real;
label:  VKICKER,L=real, KICK=real, TILT=real;
label:  KICKER, L=real, HKICK=real, VKICK=real, TILT=real;
```

KICKER should not be used when a corrector kicks in one plane only.

| attribute | default | meaning |
|---|---|---|
| L | 0 m | length |
| KICK | 0 | $\delta P_X=\delta p_x/p_0$ (HKICKER) or $\delta P_Y=\delta p_y/p_0$ (VKICKER) |
| HKICK | 0 | $\delta p_x/p_0$ for a corrector acting in both planes |
| VKICK | 0 | $\delta p_y/p_0$ for a corrector acting in both planes |
| TILT | 0 rad | Roll, positive clockwise |

A positive kick increases px or py. A positive horizontal kick bends to the left (positive x), the opposite of the sign for bends. The deviation angle $\theta$ obeys $\sin\theta=\delta P=\delta p/p_0$. Kick values assigned to a corrector are not overwritten by the CORRECT command: CORRECT kicks and assigned values are added.

```
HK1:    HKICKER,      KICK = 0.001;
VK3:    VKICKER,      KICK = 0.0005;
VK4:    VKICKER,      KICK := AVK4;
KHV1:   KICKER,       HKICK = 0.001,   VKICK = 0.0005;
KHV2:   KICKER,       HKICK := AKHV2H, VKICK := AKHV2V;
```

Deferred expressions (`:=`) allow the values to be changed at any time and matched.

Sinusoidal exciter option (added by S. Sorge, GSI), p. 87:

```
xykick:    KICKER, SINKICK=integer, SINPEAK=real, SINTUNE=real, SINPHASE=real;
xkick :    HKICKER,SINKICK=integer, SINPEAK=real, SINTUNE=real, SINPHASE=real;
ykick :    VKICKER,SINKICK=integer, SINPEAK=real, SINTUNE=real, SINPHASE=real;
```

Kick as a function of revolution number n: $dp_z(n)=\mathrm{SINPEAK}\,\sin(2\pi\,\mathrm{SINTUNE}\,n+\mathrm{SINPHASE})$, $p_z=p_x,p_y$. SINKICK must be 1 to switch on (default 0). SINPEAK: amplitude (rad, default 0). SINTUNE: signal frequency in units of the revolution frequency (default 0). SINPHASE: initial phase (rad, default 0). One kicker has one frequency; a finite bandwidth is approximated by several thin kickers at the same s.

#### 11.12 Transverse kicker (pp. 87-88)

`TKICKER` is physically equivalent to KICKER but is not used by CORRECT. Intended uses listed: fast kickers for injection, dump and tune; magnetic septa towards a dump; transverse dampers; undulator and wiggler magnets. Attributes as for KICKER.

#### 11.13 RF cavity (pp. 88-89)

```
label:  RFCAVITY, L=real, VOLT=real, LAG=real,
                  FREQ=real, HARMON=integer,
                  N_BESSEL=integer, NO_CAVITY_TOTALPATH=logical;
```

| attribute | default | unit | meaning |
|---|---|---|---|
| L | 0 | m | length |
| VOLT | 0 | MV | Peak RF voltage. Effect: $\Delta E=\mathrm{VOLT}\,\sin\!\big(2\pi(\mathrm{LAG}-\mathrm{HARMON}\,f_0t)\big)$ with $f_0$ the revolution frequency |
| LAG | 0 | 2 pi | Phase lag |
| FREQ | none | MHz | Frequency. If not given, it is computed from HARMON and the revolution frequency $f_0$. For accelerating structures that makes no sense and FREQ is mandatory. |
| HARMON | none | | Harmonic number h, used only if FREQ is not given. |
| N_BESSEL | 0 | | PTC only. Order of the transverse focusing calculation in the cavity: 0 ignores it, correct as n_bessel goes to infinity. |
| NO_CAVITY_TOTALPATH | false | logical | PTC only. false: transit time factor considered; true: particle kept at constant RF phase through the cavity. |

Caveats listed in the source (p. 88): MAD-8 attributes BETRF, PG, SHUNT, TFILL are not implemented. TWISS is 4D only, so Twiss parameters in the plane of non-zero dispersion may not close; best run TWISS in 4D with cavities off; for 6D use PTC_TWISS (see PTC_SETSWITCH, TIME and TOTALPATH switches). Charge is not taken into account by the cavity. For tracking the cavity must be thin; MAKETHIN does this but always uses a single slice. A cavity needs particle ENERGY and CHARGE set by a BEAM command before any calculation (p. 89).

```
BEAM, PARTICLE=ELECTRON, ENERGY=50.0;
CAVITY: RFCAVITY, L=10.0, VOLT=150.0, LAG=0.0, HARMON=31320;
```

#### 11.14 Travelling wave cavity (p. 89) (shortened)

`label: TWCAVITY, L=real, VOLT=real, FREQ=real, LAG=real, PSI=real, DELTA_LAG=real;` PTC only, treated as a drift by native MAD-X; phase velocity fixed to c. L (0 m), VOLT (0 MV), FREQ (MHz, no default), LAG (2 pi, default 0; zero lag = crest, different from RFCAVITY). PSI and DELTA_LAG are listed without description.

#### 11.15 Thin RF multipole (pp. 89-91) (shortened)

`label: RFMULTIPOLE, L=real, VOLT=real, LAG=real, FREQ=real, HARMON=integer, LRAD=real, TILT=real, KNL={real,...}, KSL={real,...}, PNL={real,...}, PSL={real,...};` Cavity plus multipole oscillating at RF frequency; $\Delta E=\mathrm{VOLT}\sin(2\pi(\mathrm{LAG}-\mathrm{HARMON}f_0t))$. Needs ENERGY and CHARGE from BEAM. A dipole component does not bend the reference orbit. In PTC at least one cavity with non-zero voltage is needed or all RF elements are disabled. VOLT (default 0 MV), LAG (2 pi, 0), FREQ (MHz, mandatory unless HARMON given), HARMON, LRAD, TILT (0 rad), KNL/KSL (max order 20, positional), PNL/PSL (phases per component, positional). Source example: a crab cavity equals `RFMULTIPOLE, L=Lcrab, KNL={Vcrab/PC0}, PNL={0.25+LAGcrab}`.

#### 11.16 Crab cavity (pp. 91-92) (shortened)

`label: CRABCAVITY, L=real, TILT=real, VOLT=real, LAG=real, FREQ=real, HARMON=integer, RV1=integer, RV2=integer, RV3=integer, RV4=integer, RPH1=integer, RPH2=integer, LAGF=real;` L (0 m), TILT (rad; pi/2 exports to SixTrack as vertical), VOLT (0 MV), LAG (2 pi, 0), FREQ (MHz), HARMON; ramps: RV1 initial turns at zero voltage, RV2 turns ramping up, RV3 turns at nominal, RV4 turns ramping down, LAGF final phase lag, RPH1 initial turns at nominal phase, RPH2 turns to ramp phase (all default 0). Tracking only, TWISS ignores it. Tracking effect: $\delta p_x=\mathrm{VOLT}\sin(\mathrm{PHI}-\mathrm{OMEGA}\,t)$, $\delta E=-\mathrm{VOLT}\,\mathrm{OMEGA}\,x\cos(\mathrm{PHI}-\mathrm{OMEGA}\,t)$, $\mathrm{PHI}=2\pi(\mathrm{LAG}-\mathrm{HARMON}f_0t)$, $\mathrm{OMEGA}=2\pi\mathrm{FREQ}/c$ (checked against the image).

#### 11.17 AC dipole (pp. 92-94) (shortened)

`HACDIPOLE` and `VACDIPOLE`: `label: HACDIPOLE, L=real, VOLT=real, FREQ=real, LAG=real, RAMP1=integer, RAMP2=integer, RAMP3=integer, RAMP4=integer;` (same for VACDIPOLE). Time-varying orbit corrector that does not change the reference frame. VOLT: kick amplitude (0); FREQ: oscillation tune in 2 pi units (0; the name is said to be misleading); RAMP1/2: first/last turn of ramp up; RAMP3/4: first/last turn of ramp down (all default 0). Not in TWISS. In TRACK: zero-length, $\delta p=(0.3\,\mathrm{VOLT}/p_0c)\sin(2\pi\,\mathrm{FREQ}\,\mathrm{turn})$; with all ramps zero it has no effect in TRACK. In PTC, MODULATION must be true in PTC_SETSWITCH, else it is a drift; at most three distinct frequencies; LAG ignored in the PTC translation; with all ramps zero PTC tracking uses maximum amplitude.

#### 11.18 Electrostatic separator (p. 94) (shortened)

`label: ELSEPARATOR, L=real, EX=real, EY=real, TILT=real;` L (0 m), EX and EY horizontal/vertical field (0 MV/m; positive increases px, py for positive particles), TILT (0 rad). EX_L, EY_L: integrated fields (MV), used only in THINTRACK, ignored by TWISS. Needs ENERGY and CHARGE from BEAM. No thin elseparator in TWISS. Source example: `SEP: ELSEPARATOR, L=5.0, EY=0.5;`

#### 11.19 Beam position monitor (pp. 94-95)

Acts as a drift and records the beam position for closed orbit correction. Types: HMONITOR (horizontal), VMONITOR (vertical), MONITOR (both).

```
label:  HMONITOR, L=real;
label:  VMONITOR, L=real;
label:  MONITOR, L=real;
MH: HMONITOR, L = 1;
MV: VMONITOR;
```

One real attribute: L (default 0 m).

#### 11.20 Instrument and placeholder (p. 95)

Both behave as drift spaces and return no beam observation. They are classes independent of drifts and monitors and are not used for orbit correction. INSTRUMENT: place holder for any beam instrumentation. PLACEHOLDER: place holder for any element; internally equivalent to INSTRUMENT.

```
label:  INSTRUMENT, L=real;
label:  PLACEHOLDER, L=real;
```

One attribute: L (default 0 m).

#### 11.21 Collimator (pp. 95-96)

Behaves as a drift for optics.

```
label:  COLLIMATOR, L=real,
                    APERTYPE=string, APERTURE={values},
                    APER_OFFSET={values}, APER_TOL={values};
```

L (default 0 m). Like any element except DRIFT, a COLLIMATOR can have the aperture attributes defined in the section "Defining aperture in MAD-X" (outside this page range). In MAD-X tracking, loss is checked at the element entrance by comparing particle coordinates with the aperture, provided the APERTURE flag of TRACK is true and APERTYPE is one of the predefined types. An aperture from an external file (APERTYPE=filename) is not used for loss checks. APER_OFFSET displaces the collimator transversally (asymmetric collimator); losses are then reported in the displaced frame.

```
COLLIM: COLLIMATOR, L=0.5, APERTYPE=ellipse, APERTURE=0.01,0.005;
```

Obsolete: ECOLLIMATOR (elliptic) and RCOLLIMATOR (rectangular) behave as drifts: `label: ECOLLIMATOR, L=real, XSIZE=real, YSIZE=real;` XSIZE, YSIZE are half-apertures (default unlimited), parsed and stored but not used, also ignored by APERTURE and tracking. The manual strongly advises replacing them by COLLIMATOR; they will be removed (p. 96).

#### 11.22 Beam-beam interaction (pp. 96-99) (shortened)

`label: BEAMBEAM, CHARGE=real, XMA=real, YMA=real, NPART=integer, SIGX=real, SIGY=real, WIDTH=real, BBSHAPE=integer, BBDIR=integer;` Thin 4D kick element (J.M. Veuillen 1987, extended by S. Sorge 2007). CHARGE: charge of opposite beam in elementary charges (+1). NPART: particles (default taken from BEAM). XMA, YMA: displacement of opposite beam (0 m). SIGX, SIGY: extent of opposite beam (1 m), meaning set by BBSHAPE. WIDTH: edge region width relative to SIGX, SIGY. BBSHAPE: 1 Gaussian (default; SIGX, SIGY are standard deviations), 2 trapezoidal (circular beam, edge width WIDTH < 2.0), 3 hollow parabolic (circular, WIDTH < sqrt(2)). BBDIR: -1 opposite directions (default), 0 opposite beam at rest, 1 same direction (electron cooler). Interaction time $\tau=\text{length}/(2\beta c)$ for BBDIR=-1 and $\tau=\text{length}/(\beta c)$ for BBDIR=1. Needs ENERGY, CHARGE, NPART from BEAM. Figures 11.2 and 11.3 (pp. 98-99) show the radial density shapes (not transcribed). Example (p. 100): `beam, particle = positron, npart = 1.e12, energy = 50.0; bb: beambeam, sigx = 1.e-3, sigy = 5.e-4, charge = 1.;`

#### 11.23 Wire (p. 100) (shortened)

`label: WIRE, CURRENT={real,...}, L=real, L_INT={real,...}, L_PHY={real,...}, XMA={real,...}, ..., YMA={real,...};` Several wires can be defined at once. L: length in the sequence; CURRENT: amperes; L_PHY: physical wire length; L_INT: length where field integration stops (>= L_PHY); XMA, YMA: offsets relative to the reference orbit. Implemented as a thin kick placed at the middle with drifts on each side. A collimator has the same attributes, so it can contain a wire.

#### 11.24 Arbitrary matrix element (pp. 100-101)

```
label:  MATRIX, TYPE=string, L=real,
                KICK1=real,..., KICK6=real,
                RM11=real, ..., RM66=real,
                TM111=real, ..., TM666=real;
```

L: length, may be zero. KICKi: kick on the six phase-space coordinates. RMik: 6x6 linear transfer matrix. TMikl: 6x6x6 second-order terms. Entries not given: RM defaults to the identity, KICK and TM to zero. The thin-lens tracking module accepts non-zero length but no non-zero second-order terms (to avoid non-symplectic tracking; the run is aborted otherwise).

#### 11.25 to 11.27 Rotations of the reference system (pp. 101-102)

All three have no effect on the beam, but refer it to a new coordinate system. Positive angle = new system rotated clockwise about the local axis with respect to the old one.

```
label:  YROTATION, ANGLE=real;
label:  XROTATION, ANGLE=real;
label:  SROTATION, ANGLE=real;
```

YROTATION (about vertical y), $\theta$ default 0 rad (eq. 11.7):

$$x_2=x_1\cos\theta-s_1\sin\theta,\qquad s_2=x_1\sin\theta+s_1\cos\theta$$

XROTATION (about horizontal x; the printed text says "vertical (x) axis", an error in the source) (eq. 11.8):

$$y_2=y_1\cos\theta-s_1\sin\theta,\qquad s_2=y_1\sin\theta+s_1\cos\theta$$

SROTATION (about s), $\psi$ default 0 rad (eq. 11.9):

$$x_2=x_1\cos\psi-y_1\sin\psi,\qquad y_2=x_1\sin\psi+y_1\cos\psi$$

For YROTATION and XROTATION the angle must be small, at most comparable to the transverse angles of the orbit (pp. 101-102). Examples:

```
KINK: YROTATION, ANGLE = 0.0001;
KINK: XROTATION, ANGLE = 0.0001;
ROLL1: SROTATION, ANGLE= PI/2.;
ROLL2: SROTATION, ANGLE= -PI/2.;
HBEND: SBEND, L=6.0, ANGLE=0.01;
VBEND: LINE=(ROLL1,HBEND,ROLL2);
```

The VBEND line is a bend down in the vertical plane; the source says it could be defined more simply as `VBEND: SBEND, L=6.0, K0S=0.01/6;` (p. 102). Note (not in source): elsewhere in the same chapter (p. 76) the roll of a bend is given by TILT, and K0 and K0S are said no longer to set the bend map; the K0S form is as printed.

#### 11.28 Coordinate translation (p. 102)

`label: TRANSLATION, DX=real, DY=real, DS=real;` Translates the reference system. DX and DY translate the position, DS introduces a virtual drift. No units or defaults printed (Note, not in source: presumably metres).

#### 11.29 Change of reference system (pp. 102-103)

`label: CHANGEREF, PATCH_ANG=real, real, real, PATCH_TRANS=real, real, real;` No effect on the beam; refers it to a new coordinate system with both translations and rotations. No further description is printed.

#### 11.30 SixTrack marker (p. 103) (shortened)

`label: SIXMARKER, ELTYPE=real, ATTR={real,...}, F3STRING=string, F3VECTOR={real,...};` No effect in MAD-X; converted for SixTrack. ELTYPE: SixTrack element type number (first column of fc.2); ATTR: remaining columns of fc.2; F3STRING: string written to fc.3 where `{newline}` is a line break and `{0}...{10}` are replaced by F3VECTOR values; F3VECTOR: the values. Source example:

```
sm1:SIXMARKER, ELTYPE=2, ATTR={0.1,2,3,4,5,6,7},
,F3STRING="NEW ELEMENT {newline} {0}, {1} {newline} NEXT",
F3VECTOR={0.2, 0.5};
```

writes to fc.3: `NEW ELEMENT`, `2.00000000e-01, 5.00000000e-01`, `NEXT`.

### Chapter 12. Range and class selection format (pp. 104-105)

12.1 RANGE. A range is selected from a start element to an end element, both included: `RANGE = position;` (one element) or `RANGE = position1 / position2;`. position1 must appear before position2 in the sequence. A position is a single element name if unique in the sequence, or a class name followed by an occurrence count in square brackets (nth occurrence of that class). Two special positions: `#S` is the start of the beam line or sequence expanded by USE, `#E` is the end. If a range is given in a USE statement, `#S` and `#E` refer to the start and end of that range.

```
mq.ir5.l6..1      !   unique element in the sequence
mb[17]            !   17th occurence of an element of class mb
USE, PERIOD=lhcb1, RANGE=ir1/ir5;
.., RANGE=#S;           !          first element
.., RANGE=#S/#E;        !          full expansion range
.., RANGE=mb[5]/#E;     !          from 5th mb to end
.., RANGE=mq.ir5.l6..1; !          first occurrence of element mq.ir5.l6..1
```

12.2 CLASS. The single name of a class (no occurrence counts): the name of an element or basic type from which others are derived.

```
MQ: quadrupole; !       makes the element MQ
Q1: MQ;         !       makes the element Q1 from class MQ
Q2: MQ;         !       makes the element Q2 from class MQ
Q1..A: Q1;      !       makes an element from class Q1
Q2..B: Q2;      !       makes an element from class Q2
```

Selection with `CLASS="MQ"` selects Q1, Q2, Q1..A and Q2..B.

### Chapter 13. Beam lines (pp. 106-109)

MAD-X accepts a sequence of elements (sequence) or a hierarchical list (beam line). Internally only sequences exist; lines are converted to flat sequences of the same name on expansion. Only sequences can be SAVEd. Lines are kept for backward compatibility; the manual recommends converting lines to sequences (for example with SAVE) as soon as possible in the design phase, and warns that sequence editing on a sequence expanded from a line is strongly discouraged (p. 106).

Syntax: `label( arg ,arg ): LINE=( member ,member );` The argument list is optional. A member is an element label, a beam line label, a sub-line in parentheses, a formal argument name or a replacement list label. Lines nest to any level.

13.1 Simple beam lines (pp. 106-107). `USE` loads and expands the line into a sequence in memory; later calculations use that sequence.

```
exmp1:    LINE=(a,b,c,d,a,d);
USE,      PERIOD=exmp1;
```

13.2 Nested beam lines (p. 107). Lines and sub-lines may be entered in any order but all sub-lines must be known at expansion.

```
top:    LINE=(a,b,S,b,a,S,a,b);
S:      LINE=(c,d,e);
USE,    PERIOD=top;
```

Expansion: `(a, b, (c,d,e), b, a, (c,d,e), a, b)`, then `a, b, c, d, e, b, a, c, d, e, a, b`.

13.3 Reflection and repetition (pp. 107-108). An unsigned count and `*` repeat a member (elements or sub-lines). A minus prefix reflects: all elements of the sub-line are taken in reverse order, and sub-lines of reflected lines are also reflected. Single physical elements are not reflected head to tail, so a negative count on a single element acts as positive. For reflection plus repetition the minus sign must precede the count.

```
R:   LINE= (g, h);
S:   LINE= (c, R, d);
top: LINE= (2*S, 2*(e,f), -S, -(a,b), -2*c);
USE, PERIOD=top;
```

Steps: 1. `( (c,R,d), (c,R,d), (e,f), (e,f), (d,-R,c), (b,a), c, c)`. 2. `( (c, (g,h), d), (c, (g,h), d), (e,f), (e,f), (d, (h,g), c), (b,a), c, c)`. 3. `c, g, h, d, c, g, h, d, e, f, e, f, d, h, g, c, b, a, c, c`. The inner line R is reflected together with S. `-2*c` equals `2*c`; so do `2*(c)` and `-2*(c)`.

13.4 Replaceable arguments (p. 108). `label( arg {,arg} ): LINE= ( member {,member} );` where a member may be one of the args. Arguments can be beam lines or element names. The number of actual arguments must equal the number of formal ones; each formal argument is replaced everywhere on the right-hand side.

```
fodo(Q1,Q2): LINE=(Q1, d, Q2, d);
top:          LINE = ( fodo(qf12, qd23), fodo(qd34,qf45) );
USE, PERIOD=top;
```

Expands to `qf12, d, qd23, d, qd34, d, qf45, d`.

```
s:      LINE = (a,b,c);
l(x,y): LINE = (d,x,e,3*y);
l4f:    LINE = (4*f);
lm2s:   LINE = (-2*s);
res:    LINE = l(l4f,lm2s);
```

Expansion: `d, f, f, f, f, e, c, b, a, c, b, a, c, b, a, c, b, a, c, b, a, c, b, a`.

13.5 Limits of construction of beam lines (p. 109). The manual gives a running example of valid and invalid cases:

```
beam, PARTICLE=electron, energy=1;

qf: QUADRUPOLE, L:=1,K1:=1;
qd: QUADRUPOLE, L:=1,K1:=-1;
d: DRIFT, l=1;
m: MARKER;

rpl(a,b): LINE=(a,b);
sl: LINE=(qf,d,qd);
test0: LINE=(rpl(sl,sl));               !OK
test1: LINE=(rpl((sl),(sl)));           !OK
test2: LINE=(rpl((sl),(-sl)));          !OK
test3: LINE=(sl,-sl);                   !OK

test4: LINE=(rpl((3*sl),(3*sl)));       ! WRONG

test5: LINE=(3*sl,3*sl);                !OK

test6: LINE=(rpl((3*sl),(-3*sl))); ! WRONG

test7: LINE=(3*sl,-3*sl);               !OK

use, period=test0; twiss,BETX=1,bety=1;
use, period=test1; twiss,BETX=1,bety=1;
use, period=test2; twiss,BETX=1,bety=1;
use, period=test3; twiss,BETX=1,bety=1;
use, period=test4; twiss,BETX=1,bety=1;
use, period=test5; twiss,BETX=1,bety=1;
use, period=test6; twiss,BETX=1,bety=1;
use, period=test7; twiss,BETX=1,bety=1;
```

Rule from the examples: a repeated sub-line (`3*sl`) cannot be passed as an actual argument of a replaceable-argument line; it works when written directly in a line.

### Chapter 14. Sequences (pp. 110-113)

Sequences are the only accelerator description used internally. Declaration (p. 110):

```
name:  SEQUENCE, L=real, REFER=string, REFPOS=string,
                 ADD_PASS=integer, NEXT_SEQU=string;
       ...
       label: class, AT=real, FROM=string {, add. attributes};
       ...
       class, AT=real, FROM=string {, add. attributes};
       ...
       seqname,       AT=real, FROM=string;
       ...
ENDSEQUENCE;
```

Sequence attributes:

| attribute | default | meaning |
|---|---|---|
| L | 0 | Total length of the sequence in m. |
| REFER | centre | One of entry, centre, exit: which part of each element is the reference point at which its position AT is given. |
| REFPOS | none | Name of an element in this sequence used as the reference point when this sequence is inserted in another sequence. |
| ADD_PASS | 0 | Number of additional passes through the structure (max 5). For an RBEND the angle is overwritten in SURVEY by the i-th component (1 <= i <= add_pass <= 5) of its ADD_ANGLE array. |
| NEXT_SEQU | none | Name of a sequence concatenated at the end of this one. |

ENDSEQUENCE ends the declaration. Inside, three kinds of statements occur (pp. 110-111):

- Element declaration with label: `label: class, AT=real, FROM=string {, attributes};` An existing definition with the same name is replaced; defining the same element twice inside one sequence is a fatal error (one object at two positions).
- Instance from a class: `class, AT=real, FROM=string {, attributes};` creates an instance of the class; inside ranges instances of a class are reached with an occurrence count.
- Sub-sequence: `seqname, AT=real, FROM=string;` Depending on the REFER of the containing sequence, the entry, centre or exit of the inserted sequence is put at the given position. If the inserted sequence has a REFPOS naming one of its elements, that element is placed at the given location instead.

Position attributes:

| attribute | meaning |
|---|---|
| AT | Mandatory. Location of the reference point (entry, centre or exit per REFER) of the element. Absolute with zero at the start of the sequence, unless FROM is given. |
| FROM | Optional. Name of an element of the same sequence. AT is then relative to the centre of that element (the source says "center of the element given by FROM", regardless of REFER). Only simple elements should be used in FROM; a sequence as FROM reference can give erroneous expansion. |

Drift generation on USE (pp. 111-112):

1. Gap between exit of previous element and entrance of next that is positive and larger than 1 micrometre: an explicit, named drift is generated, unless an existing drift of the same length (within 1e-12 m) can be reused.
2. Absolute gap below 1 micrometre: no drift, elements treated as contiguous. This can accumulate small errors, so the actual length can differ slightly from the declared L (see the second example).
3. Gap more negative than -1 micrometre: overlap, fatal "negative drift length" error.

MAD-X also checks that the calculated sequence length and every element length are positive or zero; otherwise fatal error.

Restriction (p. 112): once a sequence is expanded, element positions and lengths are fixed. To vary a position or length one must re-expand. The MATCH command has the flag VLENGTH to vary element lengths during matching.

Example (p. 112), a simple cell:

```
! Define element classes for a simple cell:
b:   sbend, l = 35.09, angle = 0.011306116;
qf: quadrupole, l = 1.6, k1 = -0.02268553;
qd: quadrupole, l = 1.6, k1 = 0.022683642;
sf: sextupole, l = 0.4, k2 = -0.13129;
sd: sextupole, l = 0.76, k2 = 0.26328;

! define the cell as a sequence:
sequ: sequence, l = 79;
   b1:    b,      at = 19.115;
   sf1:   sf,     at = 37.42;
   qf1:   qf,     at = 38.70;
   b2:    b,      at = 58.255, angle = b1->angle;
   sd1:   sd,     at = 76.74;
   qd1:   qd,     at = 78.20;
   endm: marker, at = 79.0;
endsequence;
```

Note (not in source): REFER is not given, so the default centre applies. Check of the example: b1 spans 19.115 +- 17.545 = 1.570 to 36.660; sf1 spans 37.22 to 37.62; qf1 spans 37.90 to 39.50; b2 spans 40.710 to 75.800; sd1 spans 76.36 to 77.12; qd1 spans 77.40 to 79.00. All gaps are positive, and qd1 ends exactly at L = 79. Note also that the source's qf has negative k1 and qd positive k1 as printed.

Example of a very small drift ignored (pp. 112-113):

```
QTEST: QUADRUPOLE, L=1.000001;

TEST: SEQUENCE, REFER=centre, L=2.;
  QTEST, AT=1.5;
ENDSEQUENCE;

USE, SEQUENCE=TEST;
SURVEY, FILE='test';
```

The sequence expands to a total length of 2.0000005 m, half a micron longer than the declared 2 m, but does not fail.

## Design recipes and rules

1. Combined-function bend in MAD-X: give `K1` in the SBEND or RBEND together with `ANGLE`; K1 is used in the thick bend map, K2 and K1S are not (p. 76). Keep the bend THICK or use a sliced model; if thin-lens conversion is used set THICK as needed (p. 77).
2. SBEND with edge angles: E1, E2 = +half the bend angle makes parallel faces (RBEND-like); RBEND with sector faces needs E1, E2 = minus half the angle (p. 77).
3. RBEND length: by default L is the chord (straight line between entry and exit), internally the arc length is used. To declare the arc length, set `Option, RBARC=false;` before defining the RBEND (p. 76).
4. Fringe fields: set HGAP (half gap, m) and FINT; typical values in the table above (p. 78). Use FINTX to set exit different from entrance, or zero on one side when slicing.
5. Place elements in a sequence with `AT` and `REFER=centre` (default) or `REFER=entry`; use `FROM` for positions relative to another element. Positions of consecutive elements must not overlap by more than 1 micrometre (pp. 110-112).
6. Set the sequence `L` to the target circumference; the sum of element lengths plus generated drifts must equal it within the 1 micrometre tolerance behaviour described (pp. 111-112).
7. Use deferred expressions (`:=`) for strengths to be varied or matched (pp. 72, 86-87).
8. Run TWISS in 4D with the cavity off; 6D needs PTC (p. 88).

## Relevance to the Booster replacement design

1. Circumference 474.2 m: the sequence `L=474.2` and the AT positions must close to that length; element and drift-generation tolerances are in pp. 111-112. Note that `L` of an RBEND is a chord unless `RBARC=false` (p. 76), which changes the sum of lengths.
2. Dipole and quadrupole fields: MAD-X works with ANGLE, K1 (strengths per $B\rho$); conversion to Tesla is not in this section. Combined-function magnets: K1 inside SBEND/RBEND (p. 76).
3. Stable TWISS: element syntax, thick/thin and the 4D TWISS restriction with RF (p. 88).
4. Minimum spacing: explicit drifts generated for gaps above 1 micrometre, overlaps below -1 micrometre are fatal (pp. 111-112); this gives an automatic check for overlapping components.
5. 0.8 to 8 GeV: handled in BEAM and magnet-strength commands, not in this part. The RFCAVITY attributes (VOLT in MV, FREQ in MHz, LAG in 2 pi, HARMON) are on pp. 88-89, and KTAP and TAPER scale strengths with energy (pp. 76-80).
7. RF real estate (20 Hz ramp): RFCAVITY with `L` gives the length of the cavity in the sequence (p. 88).
8. Injection straight of at least 8 m: sequence placement with AT/FROM, drifts and kickers (KICKER, HKICKER, TKICKER: pp. 86-88) for injection elements.
10. Peak beta minimisation: TWISS-related; not in this part. SELECT with CLASS and RANGE syntax (pp. 73, 104-105) helps select elements for matching constraints.

Not applicable: LHC-specific names in examples, electrons at 50 GeV in the cavity and beam-beam examples, SixTrack elements.

## Caveats

- Shortened to syntax and attributes only, without examples or full equations: solenoid (11.9), elliptic lens NLLENS (11.10; eq. 11.4 to 11.6, Figure 11.1 and the 20-lens macro not transcribed), travelling-wave cavity (11.14), RF multipole (11.15), crab cavity (11.16), AC dipole (11.17), electrostatic separator (11.18), beam-beam (11.22; Figures 11.2 and 11.3 not transcribed), wire (11.23), SixTrack marker (11.30; example kept).
- The text says the RBEND length is the chord "as in the Figure"; no figure appears on that page (p. 76) in the PDF.
- Source typos retained or flagged: the class example swaps KQD and KQF between MQF and MQD (p. 73); the quadrupole THICK entry says "bending magnet" (p. 80); the octupole equivalence text says "quadrupole components" (p. 82); XROTATION is called "rotation about the vertical (x) axis" (p. 101); the K2S and K3S definitions are partially garbled in the text layer and were read from the page text only for K2S normalisation (the K3S and K3 forms were consistent with the layout).
- Units for TRANSLATION DX, DY, DS and CHANGEREF are not printed.
- Not covered here (other parts of the manual): BEAM, USE, TWISS, MATCH, SAVE, SURVEY, TAPER, EFCOMP, aperture definition, PTC attributes (section 32.9), OPTION flags other than those named.
- `Option, RBARC` default is not stated in these pages (only that false makes L the arc length).

## References cited in the source

- SLAC-75, cited for the fringe field integral FINT (p. 78); full entry is in the bibliography, outside this page range.
- Source ref. [9] for the elliptic nonlinear lens potential (p. 84); bibliography entry not in this page range.
