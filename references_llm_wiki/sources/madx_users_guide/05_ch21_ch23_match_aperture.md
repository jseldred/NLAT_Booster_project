---
title: "The MAD-X Program, User's Guide (version 5.08.01): Chapter 21 Matching Module and Chapter 23 Physical Aperture"
authors: CERN (MAD-X team; authors not printed in these pages)
year: unknown (not printed on these pages)
identifier: MAD-X 5.08.01 User's Guide
source_file: references/MADX_Users_Guide.pdf
pages: 143-156, 159-171
part: Chapter 21 (MATCH, PDF 143-156) and Chapter 23 (Physical Aperture, PDF 159-171). Chapter 22 (EMIT, PDF 157-158) is not covered; TWISS (Ch. 20) and makethin (Ch. 24) are in other pages of the wiki.
type: tutorial
topics: [madx, lattice-optimization, lattice-design, apertures, beam-loss]
---

# MAD-X User's Guide: Matching (Ch. 21) and Physical Aperture (Ch. 23)

PDF page = printed page + 2. All page references below are PDF pages.

## Summary
Chapter 21 describes the MATCH ... ENDMATCH block: how to select sequences, set initial conditions (periodic cell, or insertion/transfer line with fixed initial values from SAVEBETA or explicit numbers), define free variables (VARY), targets (CONSTRAINT, GLOBAL, WEIGHT, GWEIGHT) and the minimiser (LMDIF, MIGRAD, SIMPLEX, JACOBIAN). It also covers user-defined constraint variables (MVAR1..4) and matching of arbitrary expressions with USE_MACRO. Chapter 23 describes how to attach physical apertures to elements (APERTYPE, APERTURE, APER_OFFSET, APER_TOL) and the APERTURE command, which computes the beam stay-clear n1 (in sigma) along a sequence from the last TWISS table and the BEAM emittances. The APERTURE defaults are LHC values and must be overridden for a different machine. The manual gives no Booster-specific numbers. All MAD-X syntax below is transcribed as printed.

## Key numbers

| Quantity | Value | Units | Context | Page |
|---|---|---|---|---|
| LMDIF CALLS default | 1000 | calls | max penalty function calls | 151 |
| LMDIF TOLERANCE default | 1E-6 | - | | 151 |
| MIGRAD CALLS / TOLERANCE / STRATEGY default | 1000 / 1E-6 / 1 | - | | 151 |
| SIMPLEX CALLS / TOLERANCE default | 1000 / 1E-6 | - | | 152 |
| JACOBIAN CALLS / TOLERANCE / REPEAT / STRATEGY default | 30 / 1E-6 / 1 / 3 | - | | 152 |
| Max "rescalings" of a parameter outside LOWER/UPPER before match stops | 20 | times | VARY limits | 147 |
| Default weights BETX, BETY | 1.0 | - | Table 21.1 | 151 |
| Default weights ALFX, ALFY, MUX, MUY | 10.0 | - | | 151 |
| Default weights X, Y, T, DX, DY | 10.0 | - | | 151 |
| Default weights PX, PY, PT, DPX, DPY | 100.0 | - | | 151 |
| Default weights Q1, Q2, MVARi | 10.0 | - | | 151 |
| Default weights DQ1, DQ2 | 1.0 | - | | 151 |
| APERTURE DQF default | 2.086 | m | peak dispersion d x / d pt, LHC value | 163 |
| APERTURE DPARX, DPARY default | 0.273 | fraction | parasitic dispersion | 163 |
| APERTURE BETAQFX default | 170.25 | m | beta x in standard QF | 163 |
| APERTURE BBEAT default | 1.1 | factor on beam size | beta-beat | 163 |
| APERTURE DP default | 0.0015 | pt | bucket edge | 163 |
| APERTURE COR default | 0.004 | m | radial closed orbit uncertainty | 163 |
| APERTURE NCO default | 5 | azimuths per quadrant | halo scan | 163 |
| APERTURE HALO default | {6, 8.4, 7.3, 7.3} | sigma | {n, r, h, v} | 163 |
| APERTURE INTERVAL default | 1.0 | m | slice length | 164 |
| APERTURE RANGE default | #s/#e | - | whole sequence | 163 |

## Content

### Chapter 21 Matching Module (p. 143-156)

At least one sequence must be selected with USE before matching. Matching starts with MATCH and ends with ENDMATCH; between them MAD-X accepts the matching commands. The module can act on several sequences at once. The mathematical description of the minimisers is in the manual's reference [17] (not given in these pages) (p. 143). The module can: define the sequences, set initial conditions for transfer line matching, define constraints, define varied parameters, and match by different methods. The command groups are (p. 143):

- Enter and leave: MATCH, ENDMATCH
- Variables: VARY
- Constraints: CONSTRAINT (simple), CONSTRAINT (user-defined variables), WEIGHT, GLOBAL, GWEIGHT
- Methods: LMDIF (fast gradient), MIGRAD (gradient), SIMPLEX, JACOBIAN (Newton)
- Expression matching with USE_MACRO

#### 21.1 MATCH ... ENDMATCH (p. 144)
MATCH matches either a periodic cell or an insertion to another part of the machine. ENDMATCH terminates the matching section and deletes all tables related to the matching run:

```
ENDMATCH;
```

#### 21.2 Cell matching (periodic matching) (p. 144)
```
MATCH, SEQUENCE='name1', 'name2', ..., 'name-n',
       SLOW=logical;
```
With only the SEQUENCE attribute, the periodicity of the optics functions at the beginning and end of the selected range is enforced (periodic solution, no initial values):
```
MATCH, SEQUENCE='name1', 'name2', ...,'name-n';
```

#### 21.3 Insertion matching (initial-value matching) (p. 144-145)
The initial values are taken as exact (fixed). Two forms:
```
MATCH, SEQUENCE= 'name1', 'name2', ..., 'name-n',
       BETA0= 'beta01', 'beta02', ..., 'beta0n',
       SLOW=logical;
```
or
```
MATCH, SEQUENCE='seqname',
       BETX=real, ALFX=real, MUX=real, BETY=real, ALFY=real, MUY=real,
       X=real, PX=real, Y=real, PY=real, DX=real, DPX=real, DY=real, DPY=real,
       DELTAP=real, SLOW=logical;
```
The initial values can be given as a SAVEBETA block (BETA0=name) or as explicit values after MATCH (p. 145):
```
MATCH, SEQUENCE= 'name1', 'name2',.., 'name-n',
       BETA0= 'beta01', 'beta02',..., 'beta0n';
```
or
```
MATCH, SEQUENCE='seqname',
       BETX=real, ALFX=real, MUX=real,
       BETY=real, ALFY=real, MUY=real,
       X=real, PX=real, Y=real, PY=real,
       DX=real, DY=real, DPX=real, DPY=real,
       DELTAP=real;
```
Attribute summary for the explicit form (all real; units are those of TWISS, not stated on these pages):

| Attribute | Meaning (Note (not in source): standard TWISS meaning) |
|---|---|
| SEQUENCE | sequence name(s) |
| BETA0 | name(s) of SAVEBETA block(s), one per sequence |
| BETX, BETY | initial beta functions |
| ALFX, ALFY | initial alpha functions |
| MUX, MUY | initial phase advance |
| X, PX, Y, PY | initial orbit |
| DX, DPX, DY, DPY | initial dispersion and its slope |
| DELTAP | momentum offset |
| SLOW | logical, old slow procedure (see 21.5) |

Example 1 (p. 145), verbatim:
```
CELL:   SEQUENCE=(...) ;
INSERT: SEQUENCE=(...) ;
USE, PERIOD=cell;
SAVEBETA, LABEL=bini, PLACE=#e;
TWISS, SEQUENCE=cell;
USE, PERIOD=insert;
MATCH, SEQUENCE=insert, BETA0=bini;
CONSTRAINT, SEQUENCE=insert, RANGE=#e, MUX=9.345, MUY=9.876;
```
This matches the sequence INSERT with initial conditions to a new phase advance. The initial conditions are the periodic solution of the sequence CELL (the text says CELL1) (p. 145).

Example 2 (p. 145), verbatim:
```
USE, PERIOD=insert;
MATCH, SEQUENCE=insert;
CONSTRAINT, SEQUENCE=insert, RANGE=#e, MUX=9.345, MUY=9.876;
```
This matches the beam line INSERT with periodic boundary conditions to a new phase advance.

SAVEBETA values and explicit values can be combined (explicit values override), p. 145:
```
USE, cell1;
SAVEBETA, LABEL=bini, PLACE=#E;
TWISS, SEQUENCE=cell1;
USE, PERIOD=line1;
MATCH, SEQUENCE=line1, BETA0=bini, MUX=1.234, MUY=4.567;
```
All values of the SAVEBETA array bini are passed as initial values, and the initial phases are overridden by the given values. Additional CONSTRAINTs may be imposed in other places, for example intermediate or end values of the optics functions at the transition point (the text says "transition point" in the sense of the junction between sections) (p. 145).

#### 21.4 More than one active sequence (multi-sequence matching) (p. 146)
Several sequences after MATCH are matched simultaneously:
```
MATCH, SEQUENCE=line1, CELL1, BETA0=bini1, bini2;
```
Matching mode is started for LINE1 and CELL1. The Twiss functions of the two sequences are computed with fixed initial conditions: SAVEBETA array bini1 for LINE1, bini2 for CELL1. Without initial conditions the module works in cell (periodic) mode. A two-beam LHC example (LHCB1, LHCB2 with GLOBAL constraints on each) is in 21.13.4.

#### 21.5 SLOW attribute (p. 146)
The SLOW logical flag forces the old, slow matching procedure. It allows the special columns mvar1, ..., mvar4 if they are added to the twiss table. Newer quantities, such as RE56, can now be matched without SLOW, but some parameters may only be available with SLOW.

#### 21.6 Useful TWISS attributes (p. 146-147)
These TWISS attributes can be given on the MATCH command and are passed to TWISS each time it is called internally.

| Attribute | Effect |
|---|---|
| RMATRIX | One-turn map at every element is computed and stored in the TWISS table. Targets for matrix elements at given positions are set with CONSTRAINT keywords RE, RE11...RE16...RE61...RE66 (REij = component ij). |
| CHROM | Passes CHROM to TWISS: chromatic functions and synchrotron radiation integrals are computed, and the alternative computation of chromaticities (see TWISS). Chromatic functions at every element are stored in the TWISS table. Targets via CONSTRAINT with keywords WX, PHIX, WY, PHIY, ... |
| TAPERING | Adjusts quadrupole and sextupole strengths to compensate for the energy offset. Triggers a call to TAPER with default parameters and no output file. |

Example (p. 147), verbatim:
```
MATCH, RMATRIX, SEQUENCE='name', BETA0='beta-block-name';
CONSTRAINT, SEQUENCE=insert, RANGE=#e, RE11=-2.808, RE22=2.748;
VARY, NAME=kqf, STEP=1.0e-6;
VARY, NAME=kqd, STEP=1.0e-6;
```
This matches the sequence with initial conditions to new values of RE11 and RE22 by varying the main quadrupole circuits.

#### 21.7 VARY (p. 147-148)
```
VARY, NAME=variable, STEP=real, LOWER=real, UPPER=real
      SLOPE=integer, OPT=real;
```
(printed without a comma before SLOPE; the text says "six attributes".)

| Attribute | Meaning |
|---|---|
| NAME | Name of the parameter or attribute to vary |
| STEP | Approximate initial step size. If absent, MAD-X tries to find a step, "but this may not always work" |
| LOWER | Lower limit (optional) |
| UPPER | Upper limit (optional) |
| SLOPE | Allowed change direction (optional, JACOBIAN only): SLOPE=1 lets the parameter only increase, SLOPE=-1 only decrease |
| OPT | Optimal value of the parameter (optional, JACOBIAN only); used in the COOL/BALANCE transformation |

Examples (verbatim):
```
VARY, NAME=PAR1, STEP=1.0E-4;          ! vary global parameter PAR1
VARY, NAME=QL11->K1, STEP=1.0E-6;      ! vary attribute K1 of the QL11
VARY, NAME=Q15->K1, STEP=0.0001, LOWER=0.0, UPPER=0.08; ! vary with limits
```
Rules about limits:
- If UPPER < LOWER the two are interchanged. If the current value is outside the limits it is brought back into range.
- If a parameter leaves the limits during matching, the module resets it to a value inside the limits and prints a message. After more than 20 such "rescalings" the match terminates; the user should remove that parameter from the VARY list or change its limits and restart.
- After matching, all varied attributes keep the value from the last successful iteration.
- With JACOBIAN, STRATEGY=3, when the number of parameters exceeds the number of constraints, a parameter that leaves its limits is excluded automatically from the variable set and a new solution is searched.

#### 21.8 CONSTRAINT (simple constraints) (p. 148-149)
The CONSTRAINT command has three kinds of attributes:
- SEQUENCE: the sequence the constraint applies to.
- RANGE: where the constraint must hold. Either a single element name or a range between two element names separated by `/`: `RANGE=name1/name2`. Normally RANGE refers to a single position (p. 149).
- The optics functions to constrain.

A function can be constrained four ways (p. 148):
1. lower limit: `BETX > value`
2. upper limit: `BETX < value`
3. lower and upper limits: `BETX < value1, BETX > value2`
4. target value: `BETX=value`

If an element is affected by more than one CONSTRAINT command, the last one is used. To set a maximum over a range and a target at one element inside the range, give the range constraint first and the single-element constraint after, so the target overrides the limit (p. 148). Example (verbatim): limit BETX to 200 m between marker1 and marker2 and require 100 m at name1:
```
CONSTRAINT, SEQUENCE=seqname, RANGE='marker1'/'marker2', BETX<200.0;
CONSTRAINT, SEQUENCE=seqname, RANGE='name1'/'marker2', BETX=100.0;
```
If the two statements are interchanged (and name1 lies inside marker1/marker2), BETX at name1 is only limited to less than 200 m, not constrained to 100 m (p. 148).

Constraints can use explicit values or a SAVEBETA block (p. 148-149). Explicit form:
```
CONSTRAINT, SEQUENCE=seqname, RANGE=position,
            BETX=real, ALFX=real, MUX=real,
            BETY=real, ALFY=real, MUY=real,
            X=real, PX=real, Y=real, PY=real,
            DX=real, DY=real, DPX=real, DPY=real;
```
All linear lattice functions (BETX, BETY, ALFX, ALFY, MUX, MUY, DX, DY, DPX, DPY) or chromatic functions (WX, XY [sic, presumably WY], PHIX, PHIY, DMUX, DUMY [sic, presumably DMUY], DDX, DDY, DDPX, DDPY) can be constrained at the selected range. Matrix elements RE11..RE66 are constrained when RMATRIX is set (see 21.6). SAVEBETA form:
```
CONSTRAINT, SEQUENCE=seqname, RANGE=position,
            BETA0=beta0-name, MUX=real, MUY=real;
```
All of BETX, BETY, ALFX, ALFY, MUX, MUY, DX, DY, DPX, DPY are constrained at the selected points to the values in the pre-calculated SAVEBETA block; the phases MUX, MUY are overridden by the numerical values given (p. 149).

#### 21.9 User-defined matching constraints (p. 149)
Four user variables MVAR1, MVAR2, MVAR3, MVAR4 can be defined with deferred expressions (:=), for example the normalised dispersion or the mechanical aperture. Example (verbatim):
```
MVAR1 := table(twiss,dx)/sqrt(table(twiss,betx));
```
Then select the variable for the TWISS output and run TWISS:
```
SELECT, FLAG=twiss, CLEAR;
SELECT, FLAG=twiss, COLUMN=keyword, name, s, betx, dx, mvar1;
TWISS, SEQUENCE=seqname, FILE=twissfile;
```
Then use it as any TWISS variable:
```
CONSTRAINT, SEQUENCE=seqname, RANGE=range, MVAR1=targetvalue;
```
(The SLOW attribute is mentioned in 21.5 in connection with mvar columns.)

#### 21.10 GLOBAL (global constraints: tunes, chromaticities) (p. 149-150)
Global optics parameters (overall tune, chromaticity) are constrained with GLOBAL:
```
GLOBAL, SEQUENCE=seqname,
        Q1=real, DQ1=real,
        Q2=real, DQ2=real;
```
All attributes are optional:

| Attribute | Meaning (as printed) |
|---|---|
| SEQUENCE | Sequence on which to operate the matching |
| Q1, Q2 | Enable a correction of tunes in presence of magnetic imperfections or misalignments (horizontal, vertical; target tune values) |
| DQ1, DQ2 | Enable a correction of chromaticities in presence of imperfections or misalignments (target chromaticities) |

Note (not in source): in the LHC example in 21.13.4, `GLOBAL,SEQUENCE=LHCB1,DQ1=QPRIME` sets the target chromaticity to the value QPRIME, so the attributes are target values. This chapter has no GLOBAL attribute for gamma_t, the momentum compaction factor or the transition energy. To match gamma_t with the standard commands, use USE_MACRO (21.13) with an expression on the TWISS summary table (see Design recipes). The manual's list of constraintable quantities in this chapter does not include gamma_t.

#### 21.11 WEIGHT, GWEIGHT (p. 150)
The minimisers fulfil the constraints in the least-squares sense. The penalty function is the sum of squares of all errors, each multiplied by its weight. Larger weight means a more important constraint. Weights are taken from a table of current values, initially set to the defaults (Table 21.1) and valid until changed again.

Note (not in source): written as an equation, the penalty is $F=\sum_i w_i\,(f_i-t_i)^2$, with $f_i$ the computed value, $t_i$ the target and $w_i$ the weight. The text states this in words only; whether the weight multiplies the error or its square is not specified on the page.

```
WEIGHT, BETX=real, ALFX=real, MUX=real,
        BETY=real, ALFY=real, MUY=real,
        X=real, PX=real, Y=real, PY=real,
        DX=real, DPX=real, DY=real, DPY=real;
```
Weights use the same names as the linear lattice functions and orbit coordinates. They are often used to select a restricted set of functions to match. For global constraints:
```
GWEIGHT, Q1=real, DQ1=real,
         Q2=real, DQ2=real;
```

Table 21.1 Default matching weights (p. 151):

| NAME | WEIGHT | NAME | WEIGHT | NAME | WEIGHT |
|---|---|---|---|---|---|
| BETX | 1.0 | ALFX | 10.0 | MUX | 10.0 |
| BETY | 1.0 | ALFY | 10.0 | MUY | 10.0 |
| X | 10.0 | PX | 100.0 | | |
| Y | 10.0 | PY | 100.0 | | |
| T | 10.0 | PT | 100.0 | | |
| DX | 10.0 | DPX | 100.0 | | |
| DY | 10.0 | DPY | 100.0 | | |
| WX | 1.0 | PHIX | 1.0 | DMUX | 1.0 |
| WY | 1.0 | PHIY | 1.0 | DMUY | 1.0 |
| DDX | 1.0 | DDPX | 1.0 | | |
| DDY | 1.0 | DDPY | 1.0 | | |
| MVARi | 10.0 | | | | |
| Q1 | 10.0 | DQ1 | 1.0 | | |
| Q2 | 10.0 | DQ2 | 1.0 | | |

(The table is on PDF p. 151; the text before it is on p. 150.)

#### 21.12 Matching methods (p. 150-152)
MAD-X has four algorithms, each a command with its own attributes. Place the method command after VARY and CONSTRAINT statements, before ENDMATCH.

**LMDIF, fast gradient minimisation (p. 151).** Minimises the sum of squares of the constraint functions using numerical derivatives. "It is the fastest minimisation method available in MAD-X."
```
LMDIF, CALLS=integer, TOLERANCE=real;
```
| Attribute | Meaning | Default |
|---|---|---|
| CALLS | max number of calls to the penalty function | 1000 |
| TOLERANCE | desired tolerance for the minimum | 1E-6 |

**MIGRAD, gradient minimisation (p. 151).** Minimises the penalty function using numerical derivatives of the sum of squares.
```
MIGRAD, CALLS=integer, TOLERANCE=real, STRATEGY=integer;
```
| Attribute | Meaning | Default |
|---|---|---|
| CALLS | max number of penalty function calls | 1000 |
| TOLERANCE | desired tolerance for the minimum | 1E-6 |
| STRATEGY | strategy (details in ref. [17]) | 1 |

**SIMPLEX, simplex minimisation (p. 151-152).** Minimises the penalty function by the simplex method (details in [17]).
```
SIMPLEX, CALLS=integer, TOLERANCE=real;
```
| Attribute | Meaning | Default |
|---|---|---|
| CALLS | max number of penalty function calls | 1000 |
| TOLERANCE | desired tolerance for the minimum | 1E-6 |

**JACOBIAN, Newton minimisation (p. 152-153).** Calculates the Jacobian and solves the linear problem. A QR or LQ decomposition is performed when the system is over- or under-determined. Before the matching starts, two optional transformations (COOL and RANDOM) are performed.
```
JACOBIAN, CALLS=integer, TOLERANCE=real, REPEAT=integer,
          STRATEGY=integer, COOL=real, BALANCE=real,
          RANDOM=real;
```
(BISEC is described in the text but is missing from the printed syntax line.)

| Attribute | Meaning | Default |
|---|---|---|
| CALLS | max number of calls to the penalty function | 30 |
| TOLERANCE | desired tolerance for the minimum | 1E-6 |
| REPEAT | number of calls of the JACOBIAN routine | 1 |
| BISEC | max number of iterations used to find the step length that reduces the penalty function in the main iteration. A large number (e.g. 6) reduces the probability of diverging from the solution but increases the probability of being trapped in a local minimum | not given |
| STRATEGY | strategy code, see below | 3 |
| COOL, BALANCE | factors of the transformation below | not given |
| RANDOM | factor of the random transformation below | not given |

STRATEGY values: 1 = the routine resets the values of the variables that exceed their limits; 2 = the routine prints the Jacobian and exits without matching; 3 = the routine disables the variables that exceed the limits, keeping the number of variables greater than or equal to the number of constraints.

COOL and BALANCE transformation (p. 152), verbatim:
```
if "balance" >=0
   newval = (1-cool)*oldval + &
            cool*((1-balance)*maxval + balance*minval)
else
   newval = (1-cool)*oldval + cool*optval
```
Written as equations (checked against the page text): for BALANCE $\ge 0$,
$$v_\mathrm{new}=(1-c)\,v_\mathrm{old}+c\,\big[(1-b)\,v_\mathrm{max}+b\,v_\mathrm{min}\big],$$
for BALANCE $<0$,
$$v_\mathrm{new}=(1-c)\,v_\mathrm{old}+c\,v_\mathrm{opt},$$
with $c$=COOL, $b$=BALANCE, $v_\mathrm{old}$ the previous value, $v_\mathrm{max}$, $v_\mathrm{min}$, $v_\mathrm{opt}$ the maximum (UPPER), minimum (LOWER) and optimal (OPT) values given in the VARY command.

RANDOM transformation (p. 152-153):
$$v_\mathrm{new}=\big(1+r\,u\big)\,v_\mathrm{old},$$
where $r$=RANDOM and $u$=rand() is a uniform stochastic variable on $(-0.5,\,0.5)$.

When to use each (what the page states): LMDIF is the fastest (p. 151). JACOBIAN has VARY attributes SLOPE and OPT, automatic exclusion of out-of-limit variables with STRATEGY=3, and works with over- or under-determined systems; its default call limit is 30 (Newton iterations). BISEC larger gives robustness against divergence at the cost of local minima. MIGRAD and SIMPLEX are alternatives described only by their attributes; the page gives no further guidance. For the mathematics the manual refers to its ref. [17] (not reproduced).

#### 21.13 USE_MACRO (p. 153-155)
User-defined expressions can be matched with the USE_MACRO keyword (written `USE MACRO` with a space in the printed text; the MAD-X keyword has an underscore, as in the examples).

General structure (p. 153), verbatim:
```
MATCH,USE_MACRO;
... VARY statements ...
USE_MACRO, NAME=macro1;
     or
macro1: MACRO={ ... madx statements};
CONSTRAINT, expr= "lhs1 < | = | > rhs1";
CONSTRAINT, weight=2, expr= "lhs2 < | = | > rhs2";
... CONSTRAINT statements ...
MACRO 2 definition
... CONSTRAINT statements ...
MACRO n definition
... CONSTRAINT statements ...
... METHODS statements ...
ENDMATCH;
```
Penalty function evaluation:
1. Execute the first macro.
2. Evaluate and compute the difference between left-hand side (lhs) and right-hand side (rhs) of the first set of expressions.
3. For further macros, evaluate in order the macro and its expressions.
4. The set of differences is minimised by the selected method, using the variables defined in the VARY statements.

21.13.1: `MATCH, USE_MACRO;` allows matching of any quantity that can be defined through an expression; it needs a slightly different syntax (p. 153).
21.13.2: VARY follows the same rules as in the other modes (p. 153).
21.13.3: A macro is defined either with `USE_MACRO, NAME=macro1;` or on the fly with the usual MACRO syntax. After a macro definition, a set of constraints is given (p. 154):
```
CONSTRAINT, expr = "lhs = rhs";
CONSTRAINT, expr = "lhs < rhs";
CONSTRAINT, expr = "lhs > rhs";
```
lhs and rhs are well-defined MAD-X expressions. Another macro and constraint set can follow. The CONSTRAINT command accepts `weight=` in this mode (p. 153 example).

21.13.4 Examples (p. 154-155). USE_MACRO can emulate a matching script in normal syntax. Normal syntax, verbatim (two-beam LHC chromaticity, multi-sequence):
```
MATCH,SEQUENCE=LHCB1,LHCB2;
    VARY, NAME=KSF.B1, STEP=0.00001;
    VARY, NAME=KSD.B1, STEP=0.00001;
    VARY, NAME=KSF.B2, STEP=0.00001;
    VARY, NAME=KSD.B2, STEP=0.00001;
    GLOBAL,SEQUENCE=LHCB1,DQ1=QPRIME;
    GLOBAL,SEQUENCE=LHCB1,DQ2=QPRIME;
    GLOBAL,SEQUENCE=LHCB2,DQ1=QPRIME;
    GLOBAL,SEQUENCE=LHCB2,DQ2=QPRIME;
    LMDIF, CALLS=10, TOLERANCE=1.0E-21;
ENDMATCH;
```
USE_MACRO syntax, verbatim (the ENDMATCH is on the next page, p. 155):
```
MATCH,USE_MACRO;
    VARY, NAME=KSF.B1, STEP=0.00001;
    VARY, NAME=KSD.B1, STEP=0.00001;
    VARY, NAME=KSF.B2, STEP=0.00001;
    VARY, NAME=KSD.B2, STEP=0.00001;
    M1: MACRO={ TWISS,SEQUENCE=LHCB1; };
    CONSTRAINT, EXPR= TABLE(SUMM,DQ1)=QPRIME;
    CONSTRAINT, EXPR= TABLE(SUMM,DQ2)=QPRIME;
    M2: MACRO={ TWISS,SEQUENCE=LHCB2; };
    CONSTRAINT, EXPR= TABLE(SUMM,DQ1)=QPRIME;
    CONSTRAINT, EXPR= TABLE(SUMM,DQ2)=QPRIME;
    LMDIF, CALLS=10, TOLERANCE=1.0E-21;
ENDMATCH;
```

#### 21.14 Matching examples (p. 155-156)
The sample jobs are in the examples directory at https://github.com/MethodicalAcceleratorDesign/madx-examples (as printed). Listed titles (the files themselves are not in these pages):
- Simple periodic cell: match a simple cell to given phase advances (FIVE-CELL).
- Simple periodic cell: match the matrix elements of the linear transfer matrix at the end of a sequence of 5 periodic cells (RMATRIX).
- Transfer line with initial conditions: match 5 periodic cells with initial conditions to given beta functions at the end.
- Global tune matching in a sequence of 5 periodic cells.
- Global tune matching for the LHC (beam 1).
- Global chromaticity matching for the LHC (beam 1), and for both beams.
- IR8 insertion matching for beam 1, with fixed values at the IP and the end of the insertion; also with upper limits on all beta functions inside the insertion.
- Simultaneous orbit matching at IP8 for beam 1 and beam 2.
- IR8 beta squeeze for beam 1 using the JACOBIAN routine, starting from 10 m.
- Matching first and second order chromaticity of the LHC using USE_MACRO (macros using TWISS or PTC).
- Matching s positions using the VLENGTH flag, and using USE_MACRO (element positions and total sequence length of a sample sequence).

### Chapter 23 Physical Aperture (p. 159-171)

Physical apertures can be attached to most elements. The APERTURE command computes the beam stay-clear (n1) values. During tracking, particle excursion is checked against the aperture and the particle is lost if outside (p. 159).

#### 23.1 Aperture definition (p. 159-162)
Apertures are set at element or class definition or instantiation (instantiation can happen at declaration in a sequence). They can be set on any element or class except drift spaces. Form:
```
..., APERTYPE=string, APERTURE={values},
     APER_OFFSET={values}, APER_TOL={values},...
```
Minimum definition: APERTYPE and APERTURE.

APERTYPE selects the shape. Predefined types (p. 159):
- CIRCLE
- RECTANGLE
- ELLIPSE
- RECTCIRCLE: superposition of a CIRCLE and a RECTANGLE
- LHCSCREEN: alias for RECTCIRCLE
- RECTELLIPSE: superposition or intersection of an ELLIPSE and a RECTANGLE
- RACETRACK: the union of an ELLIPSE and a RECTANGLE forming a racetrack shape with four quarters of ellipse, one per quadrant, connected by straight lines
- OCTAGON: a simply connex octagon

If a filename is given as APERTYPE, the file contains x and y coordinates, one pair per line, outlining the complete aperture shape (no symmetry assumed). To speed up tracking a rectangle can be provided that is checked before the polygon; if the rectangle is bigger than the polygon, the polygon is not checked (p. 159-160). With a filename, the APERTURE attribute is ignored for geometry (p. 160), but see Table 23.1: two optional values define the rectangle.

Table 23.1 Definition of aperture types (APERTURE values, p. 160; lengths in m, angles in rad):

| APERTYPE | # of values | meaning of values |
|---|---|---|
| CIRCLE | 1 | radius of circle |
| RECTANGLE | 2 | half width and half height of rectangle |
| ELLIPSE | 2 | horizontal and vertical semi-axes of ellipse |
| RECTCIRCLE or LHCSCREEN | 3 | half width and half height of rectangle, radius of circle |
| RECTELLIPSE | 4 | half width and half height of rectangle, horizontal and vertical semi-axes of ellipse |
| RACETRACK | 4 | full half width and full half height along main axes, and horizontal and vertical semi-axes of ellipse for the rounding of the corners |
| OCTAGON | 4 | half width and half height along main axes, two angles sustaining the cut corner in the first quadrant, in radians and in order of increasing values |
| "FileName" | 2 | in addition to the points in the file, two parameters can be added to APERTURE; they are used for a check identical to the RECTANGLE check |

Equivalence examples (p. 160), verbatim:
```
..., APERTYPE=ellipse, APERTURE={APH, APV};
..., APERTYPE=rectellipse, APERTURE={APH, APV, APH, APV};
..., APERTYPE=racetrack, APERTURE={APH, APV, APH, APV};
```
Equivalent rectangular apertures with APX, APY and APR:=SQRT(APX**2+APY**2):
```
..., APERTYPE=rectangle, APERTURE={APX,APY};
..., APERTYPE=rectellipse, APERTURE={APX, APY, APR, APR};
..., APERTYPE=racetrack, APERTURE={APX, APY, 0.0, 0.0};
```
File-defined aperture (p. 160-161):
```
MB: SBEND, L=l.MB, APERTYPE="MB-aper.txt", APERTURE={APH, APV} ;
```
where "MB-aper.txt" contains the x-y coordinates (format `x0 y0`, `xi yi`, ..., `xn yn`), and APX, APY (the text writes APH, APV in the statement and APX, APY in the explanation; inconsistent in the source) are the optional rectangle checked first, used only to speed up tracking checks.

Polygons can also be given with attributes APER_VX and APER_VY, alone or combined with standard apertures. The standard aperture is checked first; if the particle is outside it, the polygon is checked (p. 161). (The manual links an example not reproduced here.)

Notes (p. 161-162):
- Parameter definitions are inconsistent between types, for historical reasons (backward compatibility). Check parameters carefully.
- Good practice: always set the first two APERTURE values of predefined shapes to the maximum horizontal and vertical extents; this helps plotting stay-clear. Use `APERTYPE=rectellipse, APERTURE=APX, APY, APX, APY;` rather than `APERTURE=100, 100, APX, APY;`.
- MAKETHIN: all thin slices inherit the aperture of their thick original.
- SIXTRACK: apertures are ignored by default; set the APERTURE flag in C6T to convert them.
- Aperture parameters are inherited by derived elements and can be overridden.
- Aperture data in the TWISS table via SELECT (verbatim):
```
Select, flag=twiss, clear;
Select, flag=twiss, column=name,s,betx,alfx,mux,bety,alfy,muy,
                           apertype,aper_1,aper_2;
```
followed by TWISS (the PDF text shows `aper 1` for `aper_1`; underscores were lost in extraction).
- The minimum n1 along the beamline is printed to standard output and is available as the BEAM variable N1MIN:
```
Value, beam->n1min;
nmin = beam->n1min;
```

#### 23.2 Aperture tolerance definition (p. 162)
The tolerance is the sum of the mechanical tolerance (maximal error margin of the element body that reduces the aperture) and the alignment tolerance (misalignment of the element that reduces the aperture). It is given in the transverse plane as in Figure 23.1. Vector, one per element:
```
APER_TOL = {r, g, s};
```
Example:
```
MB: SBEND, L=l.MB, APER_TOL={1.5, 1.1, 0};
```
Figure 23.1 (p. 162): sketch of a rounded-rectangle (racetrack-like) aperture in the x-y plane. A rectangle is drawn from the centre to the upper-right area. The quantity g is marked as a horizontal length (brace below the x-axis, from centre to the right edge of the inner rectangle), s as a vertical length (brace on the left, along y), and r as a horizontal length at the right (brace from the inner rectangle edge to the outer edge). No numeric values and no axis units printed. The mapping of r, g, s to a physical meaning (radial/horizontal/vertical) is not written in the text. Note (not in source): this is my reading of the sketch; the text does not define r, g, s.

#### 23.3 Aperture offset definition (p. 162)
```
APER_OFFSET = {real, real};
```
Horizontal and vertical offsets of the aperture inside the element. Used only by the MAD-X tracking module; ignored by the APERTURE command and by PTC_TRACK.

#### 23.4 APERTURE command (p. 163-164)
The module was developed specifically for the LHC and its default parameter values are LHC values. It computes n1 for a piece of machine. Each element is sliced into thick sub-elements at given intervals and the available aperture is computed at the end of each slice. The geometric emittances come from the BEAM command (given or calculated). The computation uses the last Twiss table from TWISS. BEAM must be defined properly, and TWISS and APERTURE must be run on the same period or sequence. The minimum n1 is written to the last Twiss table, so matching by aperture is possible.
```
APERTURE, RANGE=range,
          DQF=real, DPARX=real, DPARY=real,
          BETAQFX=real, BBEAT=real, DP=real,
          COR=real, NCO=integer,
          HALO={real,real,real,real}, HALOFILE=filename,
          INTERVAL=real, SPEC=real, NOTSIMPLE=logical,
          TRUEPROFILE=filename, OFFSETELEM=filename,
          FILE=filename;
```

| Attribute | Meaning | Units | Default |
|---|---|---|---|
| RANGE | Range given by elements | - | #s/#e |
| DQF | Peak linear dispersion ($\partial x/\partial p_t$) | m | 2.086 |
| DPARX | Fractional horizontal parasitic dispersion | fraction | 0.273 |
| DPARY | Fractional vertical parasitic dispersion | fraction | 0.273 |
| BETAQFX | Beta x in the standard QF | m | 170.25 |
| BBEAT | Beam size increase; can include beta-beat, but is an increase of the beam size (not of beta) | factor | 1.1 |
| DP | Bucket edge at the current beam energy. Must be given in $p_t$, not deltap (no difference for high-energy machines such as the LHC) | $p_t$ | 0.0015 |
| COR | Maximum radial closed orbit uncertainty | m | 0.004 |
| NCO | Number of azimuths per quadrant for the halo radial scan | integer | 5 |
| HALO | Halo parameters {n, r, h, v}: n = radius of the primary halo, r = radial part of the secondary halo, h and v = horizontal and vertical cuts in the secondary halo | sigma (not stated on the page; LHC halo values) | {6, 8.4, 7.3, 7.3} |
| HALOFILE | Input file with halo polygon coordinates; suppresses the HALO parameter | - | none |
| INTERVAL | Approximate length between measurements. nslice = nodelength/interval, rounded down to the nearest integer; actual interval = nodelength/nslice | m | 1.0 |
| SPEC | Aperture specification, for plotting only (draws the spec line) | sigma | 0.0 |
| NOTSIMPLE | Use only if one or more beam screens are not "simply connex". All predefined MAD-X types are simply connex, so this is only possible with a coordinate input file | logical | false |
| TRUEPROFILE | File with list of magnets and, per magnet, horizontal and vertical deviations from the ideal magnet axis (for example from measurements) | - | none |
| OFFSETELEM | File with a reference point and a list of magnets with their offsets from this point as a parabola. The reference point must be inside the range | - | none |
| FILE | Output file with the aperture table | - | none |

The n1 calculation inputs, in summary: emittances from BEAM; design beta and dispersion from the last TWISS; halo shape {n, r, h, v}; beta-beating via BBEAT (beam size factor); closed-orbit tolerance COR (m, radial); momentum offset DP; parasitic dispersion via DQF, DPARX, DPARY, BETAQFX; element tolerances APER_TOL and offsets (TRUEPROFILE, OFFSETELEM). The page does not give a closed formula for n1 itself; it gives the halo-enlargement algorithm (23.5) and the spurious dispersion formula (23.6).

#### 23.5 Not simply connex beam pipe profiles (p. 164)
Algorithm for the largest possible halo: compute the distance $l_i$ from the halo centre to the first apex (i = 0) of the halo, and the line through the centre and this apex. Intersect this line with all lines of the pipe polygon; the distance $h_i$ between the halo centre and the intersection is divided by $l_i$ to give the enlargement ratio (Figure 23.2). Repeat for all apexes $i$ of the halo polygon. The smallest ratio over all apexes is the maximal enlargement ratio for which the halo just touches the pipe at that longitudinal position. Note (not in source): in the notation of the text, $n_1 = n_\mathrm{halo}\cdot\min_i (h_i/l_i)$ is the natural reading, but the page does not write this equation.

Complication: pipe polygons that are not simply connex (a figure where any two points can be joined by a segment lying inside the figure). Then the halo is enlarged so that it overlaps the external polygon where the latter has an inward dent (Figure 23.3). The logical attribute NOTSIMPLE handles such polygons: apexes are added to the halo polygon wherever the pipe polygon may have an inward dent (a line is drawn from the halo centre to each apex of the pipe polygon; an apex at the line-halo intersection is added to the table of halo apexes), see Figure 23.4. This adds "excessive" points on straight sections but avoids missing a dent. NOTSIMPLE significantly increases computation time.

Figure 23.2 (p. 165): x-y sketch of a rounded-rectangle beam pipe ("Beam pipe") with axes x, y, a small rectangular halo near the upper right with a line from the centre through the halo apex to the pipe, labelled f (distance centre to halo apex) and h (distance centre to pipe). Units not printed, no numbers. Figure 23.3 (p. 166) shows the problem for a pipe with an inward dent, Figure 23.4 (p. 167) the solution with added apexes (not read as images in detail; captions only: "Not connex beam pipe profile: problem" and "solution").

#### 23.6 Dispersion (p. 165)
The module uses the parasitic dispersion (from APERTURE inputs) and the design dispersion from TWISS. The spurious dispersion is (Eq. 23.1, checked against the page image):
$$D_\mathrm{spur}(s)=D_m(s)\,(\sigma_\mathrm{increase}-1)+\frac{\sigma_\mathrm{increase}\,\sqrt{\beta_m(s)}\,f_{dqf}\,D_\mathrm{para}}{\sqrt{\beta_\mathrm{arc}}}$$
where $D_m(s)$ and $\beta_m(s)$ are the dispersion and beta function from TWISS at the location (m), $f_{dqf}$ = DQF (m), $D_\mathrm{para}$ = DPARX (or DPARY) (fraction), $\beta_\mathrm{arc}$ = BETAQFX (m), $\sigma_\mathrm{increase}$ = BBEAT (factor). The units follow from the definitions: the result has the units of dispersion (m).

When the aperture is computed, the two extreme points for the model dispersion are checked, $+$DP and $-$DP. The spurious dispersion is added to the point such that it reduces the aperture the most for the given angle. The same method is used for the mechanical tolerances. With NOTSIMPLE, 10 points between $+$DP and $-$DP are evaluated (needed only for concave apertures; slows the calculation).

Figure 23.5 (p. 168, printed p. 166): x-y sketch of the closed orbit (black dot) at the origin and blue dots displaced by the design dispersion, $p_t D_{model,x}$ (horizontal) and $p_t D_{model,y}$ (vertical). Green rectangles (the halo shape) show the spurious dispersion added, labelled $p_t D_{spurious,x}$ and $p_t D_{spurious,y}$. The points in the left corner have the same parameters with $p_t$ negative. No numeric values, units not printed.

#### 23.7 Trueprofile file syntax (p. 165-166)
The file lists magnet names and axis displacements for an arbitrary number of positions S, where $S_0$ is the magnet start and $S_n$ its end. The interval between successive S must be regular; X and Y are in meters. The magnet name must be identical to that in the sequence. The displacements apply only to that magnet, not to a family. n1 is computed for as many slices as there are $S_i$. Layout:
```
magnet.name1
So     X   Y
Si     X   Y
Si     X   Y
Sn     X   Y

magnet.name2
So   X Y
Si   X Y
Si   X Y
Sn   X Y

etc.
```
Example file (verbatim):
```
mb.a14r1.b1
0        0.0002             0.000004
7.15     1.4e-5             0.3e-3
14.3     0.0000000032       4e-6

mq.22r1.b1
0      0.3e-5         1.332e-4
1.033 0.00034         0.3e-9
2.066 0               0.00e-2
3.1    4.232e-4       0.00000003
```

#### 23.8 Offsetelem file syntax (p. 167-169)
The file describes where elements actually lie with respect to a reference element. Coordinate systems {s,x} and {s,y} with origin at the reference point; s, x, y in meters. The actual magnetic axis in each plane is a parabola:
```
X_act(s) = DDX_OFF * s**2 + DX_OFF * s + X_OFF
Y_act(s) = DDY_OFF * s**2 + DY_OFF * s + Y_OFF
```
i.e. $X_\mathrm{act}(s)=\mathrm{DDX\_OFF}\,s^2+\mathrm{DX\_OFF}\,s+\mathrm{X\_OFF}$, and the same for $Y$. The reference position $X_\mathrm{ref}(s)$, $Y_\mathrm{ref}(s)$ is computed by an internal SURVEY call with the reference element as origin. The offset used in the aperture calculation:
```
X_offset(s) = X_ref(s) - X_act(s)
Y_offset(s) = Y_ref(s) - Y_act(s)
```
Offsets are computed only for elements listed in the file. The file is in TFS format with the mandatory header and one data line per element. Template (verbatim):
```
@ NAME              %06s "OFFSET"
@ TYPE              %06s "OFFSET"
@ REFERENCE         %10s "reference-element-name"
* NAME          S_IP        X_OFF     DX_OFF    DDX_OFF   Y_OFF    DY_OFF      DDY_OFF
$ %s            %le         %le       %le       %le       %le      %le         %le
"elementname"   real        real      real      real      real     real        real
```
The column S_IP is not used and its values are ignored, but it must be present, otherwise an error is raised. Example (verbatim):
```
@ NAME              %06s "OFFSET"
@ TYPE              %06s "OFFSET"
@ REFERENCE         %10s "mq.12r1.b1"
* NAME          S_IP        X_OFF     DX_OFF   DDX_OFF    Y_OFF    DY_OFF      DDY_OFF
$ %s            %le         %le       %le      %le        %le      %le         %le
"mq.12r1.b1"    0.0         -3.0      -2.56545  0.0       0.0      -2.344366   0.0
"mcbxa.3r2"     0.0         -0.84     32.443355 0.3323    0.0      32.554363   0.2522
```
Figure 23.6 (p. 169): illustrates that the horizontal axes of elements m1 and m2 do not coincide with the reference trajectory (caption text on p. 168; figure image not described numerically; units not printed).

Before MAD-X version 4 the layout was not TFS (p. 168-169):
```
reference-element-name

elementname
DDX_OFF DX_OFF X_OFF
DDY_OFF DY_OFF Y_OFF
```
Example:
```
!   Reference point
mq.12r1.b1

! List of elements and their displacement w.r.t. reference point.
mcbxa.3l2
0 -2.5654500 -3
0 -2.3443666 0

! The next element uses the same reference point.
! Elements offset w.r.t. another point must be given in another file,
! together with the new reference point.
mcbxa.3r2
0.3323 32.443355 -0.84
0.2522 32.554363 0.0
```

#### 23.9 Aperture command example (p. 169-171)
APERTURE needs a Twiss table. Do not USE another period or sequence between TWISS and APERTURE, or the table is lost. TWISS and APERTURE ranges can be chosen freely (need not be equal). Example (verbatim, LHC):
```
use, period=lhcb1;
select, flag=twiss,range=mb.a14r1.b1/mb.a17r1.b1,column=keyword,name,
parent,k0l,k1l,s,betx,bety,n1;
twiss, file=twiss.b1.data, betx=beta.ip1, bety=beta.ip1, x=+x.ip1,
y=+y.ip1, py=+py.ip1;
plot,haxis=s,vaxis=betx,bety,colour=100;
select, flag=aperture, column=name,n1,x,dy;
aperture, range=mb.b14r1.b1/mb.a17r1.b1, spec=5.235;
plot,table=aperture,noline,vmin=0,vmax=10,haxis=s,vaxis=n1,spec,
on_elem,style=100;
```
Output columns selectable with SELECT, FLAG=aperture (p. 170):

| Column | Meaning |
|---|---|
| name | element name |
| n1 | maximum beam size in sigma (beam stay-clear) |
| n1x_m, n1y_m | n1 in SI units (m) in x and y |
| apertype | aperture type (selecting it also selects aper_1..aper_4) |
| aper_1, aper_2, aper_3, aper_4 | aperture parameters |
| rtol, xtol, ytol | tolerances (from APER_TOL; the page does not define them separately) |
| s | longitudinal position |
| betx, bety | interpolated beta functions used for the aperture computation |
| dx, dy | dispersion (interpolated) |
| x, y | closed orbit (interpolated) |
| on_ap | whether the node has a valid aperture |
| on_elem | whether the node is an element or a drift |
| spec | the SPEC value |

(Underscores restored by me; the extracted text showed spaces, e.g. `n1x m`.) `SELECT, FLAG=aperture, COLUMN=apertype;` is equivalent to `SELECT, FLAG=aperture, COLUMN=apertype, aper_1, aper_2, aper_3, aper_4;`. For RECTELLIPSE: aper_1 = half width of rectangle, aper_2 = half height of rectangle, aper_3 = half horizontal axis of ellipse (or radius if circle), aper_4 = half vertical axis of ellipse. The Twiss parameters in the table are interpolated values used in the aperture computation. To plot the aperture, `TABLE=aperture` is needed; the usual hardware-symbol line is incompatible, so include NOLINE and plot ON_ELEM along the vertical axis to get a simple picture of the hardware. SPEC gives a limit line for n1.

Figure 23.7 (p. 171): "Example of plot showing aperture limits and n1", LHC IR2 (title: `V6.5: IR2, mb.a14r1.b1/mb.a17r1.b1`, MAD-X 2.12 plot, momentum offset 0.00 %). Horizontal axis s (m), about 540 to 740 (read from figure, approx.). Left axis n1 and onelem, 0 to 30; right axis beta_x, beta_y (m), 0 to 300. Beta_x (green) and beta_y (blue) oscillate between about 30 m and 180 m in antiphase, with a period of about 55 m (read from figure, approx.). The n1 points (grey) lie between about 6.5 and 10 outside the magnet gaps (read from figure, approx.), and spike to 30 at the element boundaries. The red `onelem` trace at the bottom marks elements (low level, about 1). Identification of the grey trace as n1 is mine.

## Design recipes and rules

Matching procedures taken from the chapter (Note (not in source): combination into recipes is mine, based on the printed rules).

1. Periodic cell match (tunes per cell, optics of a ring cell):
   - `USE, SEQUENCE=...;` then `MATCH, SEQUENCE=cell;` with no BETA0. Periodic conditions are enforced at the start and end of the range.
   - Constrain the end of the range for phase advance: `CONSTRAINT, SEQUENCE=cell, RANGE=#e, MUX=..., MUY=...;`
   - Vary quadrupole strengths: `VARY, NAME=kqf, STEP=1.0e-6;` and similarly kqd. Add LOWER/UPPER to keep k within the realistic magnet strength.
   - Finish with `LMDIF, CALLS=..., TOLERANCE=...;` and `ENDMATCH;`.
2. Insertion or transfer-line match: run TWISS on the cell with SAVEBETA at the interface (`SAVEBETA, LABEL=bini, PLACE=#e;`), then `MATCH, SEQUENCE=insert, BETA0=bini;` and constrain the end of the insertion.
3. Limits on beta functions over a range: put the range constraint with `<` first, then specific targets inside the range afterwards (order matters, last constraint on an element wins) (p. 148).
4. Global tune and chromaticity: `GLOBAL, SEQUENCE=seq, Q1=..., Q2=...;` with the quadrupole families as VARY variables, and `DQ1=..., DQ2=...;` with sextupole families.
5. Quantities not directly constrainable (for example gamma_t or normalised dispersion): use `MVAR1 := expression;` and select it into the TWISS table (21.9), or use `MATCH, USE_MACRO;` with `CONSTRAINT, EXPR= ...` on a table value (21.13). In the USE_MACRO form, any value in a TWISS summary table, for example `TABLE(SUMM,DQ1)`, can be used. Note (not in source): the summary column name for gamma_t is not given in these pages; check the TWISS chapter.
6. Choice of minimiser: LMDIF first (fastest, defaults 1000 calls, tol 1E-6). If it fails or the problem has more variables than constraints with bounds on variables, use JACOBIAN with STRATEGY=3 (variables hitting limits are dropped, at least as many variables as constraints are kept) and larger BISEC (e.g. 6) when the iteration diverges. Use SIMPLEX or MIGRAD as alternatives (page gives no further guidance).
7. If a varied parameter leaves its limits more than 20 times the match stops: widen limits or drop that variable (p. 147).
8. Aperture check of a design: define APERTYPE/APERTURE for every element class (not drifts); define BEAM with the correct emittance and energy; run TWISS on the same sequence; then `APERTURE, RANGE=..., DP=..., COR=..., BBEAT=..., DQF=..., DPARX=..., DPARY=..., BETAQFX=..., HALO={...}, INTERVAL=...;`. Override all LHC defaults (DQF, DPARX, DPARY, BETAQFX, BBEAT, DP, COR, HALO) for the Booster. Read `beam->n1min` for the minimum stay-clear. Use `SELECT, FLAG=aperture, COLUMN=name,s,n1,...;` to select the output columns.

## Relevance to the Booster replacement design

- Requirement 3 (stable TWISS solution): the periodic MATCH mode (21.2) with VARY on quadrupole strengths and CONSTRAINT on MUX/MUY, or GLOBAL Q1/Q2, is the tool to obtain a stable solution and set the working point (p. 144-150).
- Requirement 6 (not crossing transition): matching gamma_t or the momentum compaction directly has no keyword in this chapter. It can be done with `MVARi` (21.9, p. 149) or `USE_MACRO` with a constraint expression on a summary table value (21.13, p. 153-155); the table column name must be taken from the TWISS chapter. CONSTRAINT with inequalities (21.8, p. 148) applies to the optics functions listed there, which do not include gamma_t.
- Requirement 10 (minimise peak beta functions): inequality constraints `BETX<value`, `BETY<value` over a range (21.8, p. 148) and low weights on non-critical constraints (Table 21.1, p. 151) support this. Peak beta can also be minimised by the penalty function through USE_MACRO with an expression such as a maximum taken from a table (Note (not in source): the pages do not show this).
- Requirement 2 (realistic quadrupole fields) and 4 (spacing): VARY LOWER/UPPER on k1 limits the quadrupole strengths during matching (p. 147, example with LOWER=0.0, UPPER=0.08 on Q15->K1).
- Requirement 9 (fit in the tunnel) and aperture: the aperture module (Ch. 23) gives n1 stay-clear from beam emittance, beta and dispersion at each slice and can check the vacuum chamber size versus beam size; it applies to the physical aperture and beam-loss side of the design. All APERTURE defaults are LHC values and are not appropriate for a 0.8-8 GeV machine: DQF 2.086 m, BETAQFX 170.25 m, COR 4 mm, DP 1.5e-3, BBEAT 1.1, HALO {6, 8.4, 7.3, 7.3} must be reset (p. 163).
- Not applicable: the chromatic matching examples of the LHC, EMIT (not covered), tracking-only aperture parameters (APER_OFFSET), OFFSETELEM, TRUEPROFILE (measured magnet data for LHC), SixTrack conversion.

## Caveats
- This manual does not give numbers for any proton synchrotron; all defaults are LHC values (p. 163). The examples in the chapter use LHC element names.
- The page prints "XY" and "DUMY" in the chromatic function list (p. 149); these look like typos for WY and DMUY (Table 21.1 lists WY and DMUY). Marked [sic] above.
- The JACOBIAN syntax line (p. 152) omits BISEC, which appears in the text. Defaults for BISEC, COOL, BALANCE, RANDOM are not given.
- The weights are said to multiply the squared errors; the exact form of the penalty function is not written as an equation on the page. The reference [17] for the minimisation mathematics is not reproduced in this page range, and its bibliography entry was not read.
- Underscores in the PDF text layer were lost (APER OFFSET, USE MACRO, aper 1); the underscored forms follow the standard MAD-X names and the examples in the manual that show underscores (for example `USE_MACRO` in code blocks, `aper 1` shown with underscores restored by me).
- Figures 23.3, 23.4 and 23.6 were only read as captions and the descriptions in the text; Figures 23.1, 23.2, 23.5, 23.7 were viewed as images and described qualitatively; they carry no numeric labels except the axes of Figure 23.7.
- The "n1" formula itself is not given in these pages (the manual describes the halo scaling algorithm and the dispersion formula only).

## References cited in the source
- Ref. [17] in the manual's bibliography is cited for the mathematical description of the minimisation procedures (pp. 143, 151); its entry is not in the pages covered here and is not reconstructed.
