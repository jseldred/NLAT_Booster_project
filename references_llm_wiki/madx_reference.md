---
topic: madx_reference
scope: How to write, run and read MAD-X input for the Booster replacement ring (474.2 m proton synchrotron, 0.8 to 8 GeV kinetic energy): conventions and units, input syntax, BEAM, elements, sequences, TWISS and SUMM, the PT versus delta-p conversion, MATCH, SURVEY, APERTURE, MAKETHIN, errors and orbit correction, pitfalls, example input.
sources: [madx_primer, madx_users_guide/01_contents_ch01-02_conventions_command_format, madx_users_guide/02_ch03-09_control_beam_seqedit, madx_users_guide/03_ch10-14_elements_beamlines_sequences, madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss, madx_users_guide/05_ch21_ch23_match_aperture, madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls, booster_simplified_madx]
updated: 2026-12-08
---

# MAD-X reference for the Booster replacement ring

## What this page covers

This page is a working manual of MAD-X for an agent that must write a complete MAD-X lattice of a proton ring of 474.2 m circumference that accelerates protons from 0.8 GeV to 8 GeV kinetic energy, run TWISS on it, and read the results correctly. It is written from two references only: the MAD-X User's Guide version 5.08.01 (CERN, December 15, 2023), which the wiki ingested in six parts (Ch. 1 to 26 and 37 to 39, with Ch. 16, 17, 22 and 27 to 36 and 40 left out), and the MAD-X Primer of W. Herr and G. Sterbini (CERN, 2017), which teaches the language on a model of the CERN SPS (6912 m, 450 GeV). The repository driver script `references/booster_simplified.madx` is used as an example of real syntax and real errors.

Content: conventions and units; input syntax; program flow, macros and loops; BEAM; every element type that a proton synchrotron needs (combined-function SBEND, RBEND, edges and fringe fields, quadrupoles, sextupoles, correctors, RF cavity, monitors, markers, collimators); LINE; SEQUENCE and how drifts are generated and how to close the circumference; SEQEDIT and SAVE; TWISS and its SUMM table; the conversion between the PT-based dispersion and chromaticity of MAD-X and the usual delta-p definitions; MATCH; SURVEY; APERTURE; MAKETHIN; errors and orbit correction; the pitfalls listed in the manual and the Primer; example input blocks.

Neighbouring topic pages:
- `lattice_optimization_and_madx_validation.md` owns the optimization workflow, the benchmark lattices with known answers for checking a MAD-X setup, and the full analysis of the errors in `booster_simplified.madx`. This page gives only a short list of those errors (section "The repository driver script").
- `lattice_design_principles.md` owns the physics of cell design (FODO, doublet, DBA, phase advance, dispersion suppression, chromaticity correction strategy).
- `transition_energy_and_momentum_compaction.md` owns the theory of the momentum compaction factor, gamma_t and the slip factor. This page only says how MAD-X reports them.
- `existing_booster_lattice_and_magnets.md` describes `booster_simplified.madx` as part of the present machine.
- `requirements_checklist.md` gives the kinematics of the ring.

## Conventions and notation

- Units are those of MAD-X (Table 1.1 of the manual) [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 25]: length m, angle rad, quadrupole strength m^-2, multipole strength of 2n poles m^-n (Note (not in source): by Eq. 1.11 the order-n coefficient K_n has units m^-(n+1); the table's "m^-n" counts the poles, see the units section), voltage MV, field strength MV/m, frequency MHz, phase 2 pi (a value of 1 means one full turn), particle energy GeV, mass GeV/c^2, momentum GeV/c, current A, charge in elementary charges, emittance "pi x 1e-3 m rad" in Table 1.1 but m in the BEAM chapter (see BEAM section), RF power MW.
- Energy: E is the total energy, T = E - m_p the kinetic energy, m_p = PMASS = 0.93827208816 GeV [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 35]. beta_rel = v/c, gamma_rel = E/m_p. The manual writes BETA for v/c and once calls it "the relativistic Lorentz factor" [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 22]; on this page beta_rel always means v/c and beta_x, beta_y mean the betatron functions.
- delta = Delta p / p_0 is the fractional momentum deviation (MAD-X name DELTAP). p_t = Delta E / (p_s c) is the MAD-X longitudinal momentum variable (MAD-X name PT). D_x^MAD = dx/dp_t is the dispersion that MAD-X prints (column DX); D_x = dx/d delta is the dispersion of the textbooks and of the other wiki pages. The same distinction holds for chromaticity: DQ1^MAD = dQ_x/dp_t versus xi_x = dQ_x/d delta. The conversion is the subject of a separate section below.
- Momentum compaction alpha_c = (dC/C)/delta, transition gamma gamma_t, slip factor eta = 1/gamma_rel^2 - 1/gamma_t^2 (sign as in Eq. 7.3 of the manual, eta > 0 below transition) [madx_users_guide/02_ch03-09_control_beam_seqedit p. 60]. Theory: `transition_energy_and_momentum_compaction.md`.
- Page references: `[madx_users_guide/<part> p. N]` gives the PDF page of the User's Guide (PDF page = printed page + 2); `[madx_primer p. N]` gives the Primer page (PDF = printed).
- MAD-X input is not case sensitive outside quoted strings [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 26]. Commands are written in upper case in this page for readability; both cases work.
- Lines that start with "Note (not in source):" are arithmetic or checks added by the writer of this page. Blocks of input that the writer assembled from pieces of different source examples are marked the same way, with the pieces cited.

## Short answers for the designer

1. BEAM: `BEAM, PARTICLE=PROTON, ENERGY=T+PMASS, SEQUENCE=ring;`. ENERGY is the TOTAL energy in GeV: 1.738272 GeV at T = 0.8 GeV and 8.938272 GeV at T = 8 GeV. The default particle is the positron in the User's Guide (the Primer says proton): always set PARTICLE. BEAM must come before USE [madx_users_guide/02_ch03-09_control_beam_seqedit p. 58-59]. Note (not in source): B rho = 4.881 T m and 29.650 T m, beta_0 = 0.8418 and 0.9945.
2. Every strength that MATCH varies or that you change later must be deferred: `K1 := kqf`. With `=` the match result is not used by TWISS [madx_primer p. 13] [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 38].
3. Undefined variables are zero without an error; put `OPTION, VERIFY;` at the top [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 38] [madx_users_guide/02_ch03-09_control_beam_seqedit p. 45].
4. Combined-function dipole: `SBEND, L=arc, ANGLE=theta, K1:=kb;`. Only ANGLE (K0) and K1 enter the thick bend map; K2 and K1S in a bend are ignored by TWISS [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 76].
5. RBEND L is the chord by default (`OPTION, RBARC=true`), converted internally to the arc length; `OPTION, RBARC=false;` makes L the arc length. The Primer says the opposite. Prefer SBEND with E1 = E2 = ANGLE/2 for a parallel-faced magnet [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 76-77] [madx_primer p. 5].
6. Fringe fields need both HGAP (half gap, m) and FINT (0.5 if given without value; 1/6, 0.4, 0.7, 0.45 for typical field shapes); the default HGAP = 0 means hard edge [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 78].
7. Sign conventions: positive ANGLE bends to -x (right), positive K1 focuses horizontally, positive corrector KICK deflects to +x, TILT positive clockwise [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 17-18] [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 76-86].
8. SEQUENCE: `ring: SEQUENCE, L=474.2, REFER=centre;` AT is the element centre (default), FROM is relative to the centre of another element; drifts are generated by USE for gaps above 1 micrometre; overlaps beyond 1 micrometre are fatal; element names must be unique [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 110-112].
9. Closing the circumference: compute AT values from `lcell = circum/ncell`, put markers at 0 and at circum, and check `table(summ,length)` = 474.2 after TWISS and the SURVEY closure [madx_primer p. 19, 25] [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 23].
10. Numbered element names (needed for correctors and errors) come from a macro with string substitution called in a WHILE loop inside the sequence (`exec inst($n,...)`) [madx_primer p. 17, 38-39] [madx_users_guide/02_ch03-09_control_beam_seqedit p. 41-42].
11. `TWISS;` gives the periodic solution of the last USEd sequence and fills tables TWISS and SUMM. It is 4D only: keep RF cavities at VOLT = 0 [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 134-135].
12. SUMM: LENGTH (m), ORBIT5 (m), ALFA, GAMMATR, Q1, Q2, DQ1, DQ2, BETXMAX, BETYMAX (m), DXMAX, DYMAX, DXRMS, DYRMS (m, per p_t), XCOMAX, YCOMAX, XCORMS, YCORMS (m), DELTAP. Read with `table(summ, name)` [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 23-24, 32].
13. DX, DPX and DQ1, DQ2 are derivatives with respect to p_t = Delta E/(p_s c), not delta = Delta p/p. To first order p_t = beta_0 delta, so D_x(per delta) = beta_0 DX: 0.8418 DX at 0.8 GeV (the printout is 18.8 percent too large), 0.9945 DX at 8 GeV [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 22] [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 269, 272-273].
14. The chromaticity basis is contradictory in the manual: DQ1 = dQ/dp_t (p. 23) but CHROM computes tunes at DELTAP and DELTAP + 1e-6 and divides by 1e-6 (p. 133). Settle it with the finite-difference test of this page before quoting xi [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 23] [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 133].
15. ALFA is "momentum compaction factor", GAMMATR "transition energy"; the manual gives no formula, no sign convention, no statement for alpha_c < 0, and no description of TWISS failure for an unstable lattice. In the SPS example ALFA = 1.6807e-3 > 0 and GAMMATR = 24.39 = 1/sqrt(ALFA) [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 23] [madx_primer p. 22]. Check these in the first runs; design on ALFA, not GAMMATR.
16. No transition crossing between 0.8 and 8 GeV means alpha_c < 0, or gamma_t > 9.526 (alpha_c < 0.01102), or gamma_t < 1.853. Note (not in source): arithmetic from gamma = 1.8526 and 9.5263.
17. MATCH for a ring: `MATCH, SEQUENCE=ring;` (periodic mode) with VARY (STEP, LOWER, UPPER), GLOBAL Q1, Q2, DQ1, DQ2, CONSTRAINT on BETX, BETY, DX, DPX, MUX, MUY at markers or ranges (`<`, `>`, `=`), and LMDIF; the last constraint on an element wins [madx_users_guide/05_ch21_ch23_match_aperture p. 144-151].
18. There is no direct constraint for gamma_t or alpha_c. Use `MATCH, USE_MACRO;` with `m1: MACRO={TWISS;}; CONSTRAINT, EXPR= table(summ,alfa) < value;` (the manual's example uses `TABLE(SUMM,DQ1)`) [madx_users_guide/05_ch21_ch23_match_aperture p. 153-155]. The same route constrains BETXMAX, BETYMAX, DXMAX.
19. Minimiser: LMDIF (fastest, 1000 calls, 1e-6 by default); JACOBIAN with STRATEGY=3 when variables hit limits or the system is under- or over-determined; SIMPLEX and MIGRAD as alternatives [madx_users_guide/05_ch21_ch23_match_aperture p. 151-153].
20. ENDMATCH keeps the last values even if the constraints are not met; always re-run TWISS and read the final penalty [madx_users_guide/05_ch21_ch23_match_aperture p. 147].
21. SURVEY uses the last USE (its SEQUENCE attribute is ignored), gives X, Y, Z, THETA, PHI, PSI at the END of each element, counts only SBEND, RBEND and thin MULTIPOLE/RFMULTIPOLE angles, starts at the origin along +Z unless X0..PSI0 are given; use only the thick sequence [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 130-131].
22. APERTURE defaults are LHC values (DQF 2.086 m, BETAQFX 170.25 m, COR 4 mm, DP 1.5e-3 in p_t, BBEAT 1.1, HALO {6, 8.4, 7.3, 7.3}); reset all of them and set real emittances in BEAM (defaults 1 m); run it right after TWISS of the same sequence [madx_users_guide/05_ch21_ch23_match_aperture p. 163-164, 169].
23. MAKETHIN only for tracking: it changes the circumference and the tunes, replaces the sequence in memory, needs USE afterwards, and blocks EALIGN/EFCOMP until save and reload. For thick optics after slicing use THICK=true with MAKEDIPEDGE=false [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 130-131] [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 172-174].
24. Errors: USE, then `EOPTION, SEED=..., ADD=false; SELECT, FLAG=ERROR, ...; EALIGN, DX:=TGAUSS(3)*sigma;`, TWISS, then `CORRECT, PLANE=x, MODE=micado, COND=1;` and the same for y. Any later USE erases errors. CORRLIM only warns [madx_primer p. 15-16, 40] [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 176-188].
25. USE resets errors and corrections; `SET, SEQUENCE=name;` switches sequence without that [madx_users_guide/02_ch03-09_control_beam_seqedit p. 46-47].
26. The binaries in the repository root (`madx-macosx64-gnu`, `madx-linux64-gnu`, `madx-win64-gnu.exe`) have not been checked against manual version 5.08.01; run `value, VERSION;` first and run the SPS check (block 2) [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 27] [madx_primer p. 22].

## MAD-X binaries in the repository and the manual version

The repository root holds three MAD-X executables: `madx-macosx64-gnu` (macOS), `madx-linux64-gnu` (Linux) and `madx-win64-gnu.exe` (Windows). The version of these binaries has not been checked against the manual version 5.08.01 that this page is written from. The first run should print the version: the keyword `VERSION` holds the version number as a decimal integer, e.g. `value, VERSION;` prints `version = 50207` for release 5.02.07; versions before 5.02.07 print 0 [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 27]. The banner at start-up also shows it. If the binary is older or newer than 5.08.01, attribute names and defaults on this page may differ.

How to run [madx_primer p. 18]:
- Batch: redirect a file to standard input, `madx < inputfile` (on this machine `./madx-macosx64-gnu < ring.madx > ring.out`). Output goes to standard output unless redirected.
- Interactive: start the program and type statements, or read files with `CALL, FILE="filename";`.

The Primer's example outputs come from MAD-X 1.11 (2003) and 5.03.06 (2017) [madx_primer p. 23, 28]; the SPS example 1 is a check of a working installation: Q1 = 26.58, Q2 = 26.62, DQ1 = -33.5615573, DQ2 = -33.5984800, ALFA = 1.6807003e-03, GAMMATR = 24.3924182, BETXMAX = 107.54431 m, DXMAX = 2.5680113 m [madx_primer p. 22]. The `spsall.seq` listing in the Primer is not complete (the middle of the 108 cells is elided), but example 2 (`sps.seq`, WHILE loop) is complete and gives the same results [madx_primer p. 25-26]; it is reproduced in the example section below.

## Coordinates, sign conventions and units

### Reference orbit and local frame

The reference orbit is the path of a particle with the design momentum through ideal, perfectly aligned magnets without fringe fields; it is a chain of straight segments and circular arcs [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 14]. The local right-handed frame (x, y, s): s is tangent to the reference orbit, x is in the bend plane (positive outward in a ring, i.e. away from the centre of curvature for a bend to the right), y is perpendicular to the bend plane (positive up) [madx_primer p. 2] [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 14]. The closed orbit, betatron and synchrotron motion are all given relative to the reference orbit in this local frame [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 14].

Global frame (used by SURVEY): Cartesian (X, Y, Z), with the reference orbit starting at the origin pointing along +Z; initial local axes (x, y, s) coincide with (X, Y, Z). The orientation is given by three angles: THETA (azimuth, rotation about global Y, between Z and the projection of the orbit on the ZX plane), PHI (elevation; zero for a ring with only horizontal bends), PSI (roll about s). They are not Euler angles. The orientation matrix is W = Theta Phi Psi with

Theta = [[cos th, 0, sin th], [0, 1, 0], [-sin th, 0, cos th]], Phi = [[1, 0, 0], [0, cos ph, sin ph], [0, -sin ph, cos ph]], Psi = [[cos ps, -sin ps, 0], [sin ps, cos ps, 0], [0, 0, 1]],

and through element i: V_i = W_{i-1} R_i + V_{i-1}, W_i = W_{i-1} S_i [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 15-16]. For a straight element of length L: R = (0, 0, L), S = identity. For a bend of angle alpha:

R = (rho (cos alpha - 1), 0, rho sin alpha), S = [[cos alpha, 0, -sin alpha], [0, 1, 0], [sin alpha, 0, cos alpha]],

with rho the bend radius for a sector bend and rho = L / (2 sin(alpha/2)) for a rectangular bend (L the chord) [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 17]. The reference orbit must be closed: the position must be periodic and the angles periodic modulo 2 pi; a non-periodic psi introduces coupling [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 16].

### Sign conventions

- A positive bend angle bends to the right, toward negative x [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 17] [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 76]. Note (not in source): for a ring built from positive-angle bends, the beam circulates clockwise seen from above (+Y), and the SURVEY angle THETA decreases by 2 pi over one turn (the sign of THETA after a turn follows from the rotation matrix S above; check it in the first SURVEY run).
- A positive dipole field B_0 points along +y and bends a positive particle to the right [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 18].
- A positive K1 = (1/B rho) dB_y/dx focuses horizontally (for either sign of charge, as the quadrupole attribute table says) [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 18] [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 79].
- TILT is a roll about s, positive clockwise. TILT = pi/4 makes a positive normal quadrupole a negative skew quadrupole; TILT = pi/2 turns a horizontal bend into a vertical one bending down [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 76, 80] [madx_primer p. 5].
- A positive corrector kick increases p_x (or p_y), so a positive horizontal kick deflects to the left (positive x), the opposite of the bend sign [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 86].
- Pole-face angles E1, E2 are positive as drawn in Figs. 1.4 and 1.5 of the manual (no numbers); if E1, E2 have the same sign as the bend angle they shorten the outer side of the magnet (the side away from the centre of curvature) [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 18-19] [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 77].

### Field expansion and normalized strengths

On the mid-plane B_y(x, 0) = sum_n B_n x^n / n!, B_0 dipole field, B_1 = dB_y/dx, B_2 = d^2B_y/dx^2, B_3 = d^3B_y/dx^3 [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 17-18]. With the magnetic rigidity B rho = p_s/q the normalized coefficients are

K_n = B_n / (B rho)   (Eq. 1.11) [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 19].

So K0 = 1/rho = ANGLE/L [m^-1], K1 [m^-2], K2 [m^-3], K3 [m^-4] [madx_primer p. 5-6] [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 76-82]. Normal and skew coefficients: KN_n = b_n / B rho, KS_n = a_n / B rho, and the thin-lens kicks are Delta P_x - i Delta P_y = sum_n -(KN_n + i KS_n)(x + i y)^n / n! [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 20]. The manual itself notes that references to the (a_n, b_n) conventions "of the magnet world" still have to be added [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 20].

Conversion to fields: B [T] = K0 B rho, gradient G [T/m] = K1 B rho, B'' [T/m^2] = K2 B rho, with B rho [T m] = PC [GeV] / (0.299792458 |CHARGE|) [madx_users_guide/02_ch03-09_control_beam_seqedit p. 59].

Note (not in source): numbers for this ring, with m_p = 0.93827208816 GeV:

| quantity | injection, T = 0.8 GeV | extraction, T = 8 GeV |
|---|---|---|
| ENERGY = E = T + m_p (GeV) | 1.738272088 | 8.938272088 |
| PC = sqrt(E^2 - m_p^2) (GeV) | 1.463296 | 8.888889 |
| gamma_rel = E/m_p | 1.852631 | 9.526311 |
| beta_rel = PC/E | 0.841811 | 0.994475 |
| beta_rel gamma_rel | 1.55956 | 9.47368 |
| B rho = PC/0.299792458 (T m) | 4.88103 | 29.65014 |
| 1/beta_rel | 1.18792 | 1.00556 |
| revolution frequency beta_rel c / 474.2 m (MHz) | 0.53220 | 0.62871 |

The field limit of 1.4 T at 8 GeV means rho >= 29.650/1.4 = 21.18 m, so the total dipole length (for 2 pi total bend) is at least 2 pi x 21.18 = 133.1 m. A quadrupole of K1 = 0.1 m^-2 has a gradient of 0.1 x 29.65 = 2.97 T/m at 8 GeV. Field limits, magnet lengths and pole-tip fields are treated in `magnets_rapid_cycling.md` and `requirements_checklist.md`.

### Canonical variables

| name | definition | units |
|---|---|---|
| X, Y | position of the (closed) orbit relative to the reference orbit | m |
| PX, PY | canonical transverse momentum divided by the reference momentum, p_x/p_0 | 1 |
| T | -c Delta t; positive T means the particle arrives ahead of the reference particle | m |
| PT | Delta E / (p_s c), with p_s = p_0 (1 + DELTAP); non-zero only with synchrotron motion | 1 |
| DELTAP | Delta p / p_0, difference of reference and design momentum over design momentum; used to normalize all strengths | 1 |
| S | arc length along the reference orbit | m |

[madx_users_guide/01_contents_ch01-02_conventions_command_format p. 20-21]. Because MAD-X uses canonical momenta p_x, p_y and not slopes x', y', the optical functions differ slightly from the Courant-Snyder definitions [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 22].

## Input syntax

### Statements, comments, labels

- Free format, commas separate attributes, each statement ends with `;`. A statement may span several lines; several statements may be on one line. A `{...}` block may replace the terminating semicolon. Blank lines have no effect [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 26] [madx_primer p. 2-3].
- Comments: `!` or `//` to the end of the line; `/* ... */` for several lines [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 26] [madx_primer p. 3].
- General command form: `label: keyword {, attribute};` with attributes `name = value`. An attribute without a value takes the default from the command dictionary [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 26-27].
- Labels: a letter followed by up to 15 letters, digits, `.` or `_` (16 characters in total). Characters beyond the 16th are dropped, and the truncated name must still be unique [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 28].
- Keywords (command and element type names, predefined constants) are protected: using one as a label or variable name is a fatal error [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 27-28] [madx_primer p. 3].
- Strings: case is kept only inside quotes. `CALL, FILE=my.file;` and `CALL, FILE=MY.FILE;` both read `my.file`; `"MY.FILE"` or `'MY.FILE'` read `MY.FILE` [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 28-29].
- Logical attributes: `flag` or `flag = true` sets, `-flag` or `flag = false` resets, e.g. `OPTION, -ECHO;` [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 29].
- Integer attributes given a real value are truncated, e.g. `HARMON = num` [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 30].

### Immediate (=) and deferred (:=) assignment

This is the most important syntax rule for design work.

- `x = expr;` evaluates now and stores the number; later changes of the right-hand side have no effect. `x := expr;` stores the expression and re-evaluates it each time x is used [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 28, 38].
- Element attributes follow the same rule. For a strength that MATCH must vary or that depends on a parameter changed later, the definition must be `QD: QUADRUPOLE, K1 := ak1;`, not `K1 = ak1;`; with `=` K1 is frozen at the value of ak1 at declaration [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 38] [madx_primer p. 13]. The Primer states the consequence: after a MATCH on KQF, KQD, a later TWISS uses the new values only if the elements were defined with `K1 := KQF`; otherwise the variables are computed but not used [madx_primer p. 13].
- Parameters not yet defined at evaluation time have the value zero [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 38]. `OPTION, VERIFY;` issues a warning when an undefined variable is used [madx_users_guide/02_ch03-09_control_beam_seqedit p. 45]. Note (not in source): use `OPTION, VERIFY;` at the top of every design file, because a mistyped strength name silently gives zero.
- `x = x + 1;` is valid (increment). `x := x + 1;` is an infinite loop and ends MAD-X abnormally. Circular deferred definitions (`a := b + 2; b := a * b;`) are an error; successive immediate ones are allowed [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 35-36, 39].
- Example of the difference: with `x := 1.0; d1: DRIFT, L = x; d2: DRIFT, L := 2.0 - x;`, changing x later leaves d1 unchanged and recomputes d2 [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 36].
- Random values: `a := 3*ranf();` gives a new value every time a is used; `=` gives one value that is kept. Error assignment needs `:=` so that each element gets its own random error [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 36] [madx_primer p. 4, 15].
- Variable declarations: `real`, `int` (truncates), `const` (cannot change in matching) [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 28, 34].
- Definitions may come in any order; MAD-X evaluates them in the right order before computing, but all operands must have values at evaluation time [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 30].

### Expressions, functions, constants

- Operators `+ - * / ^` [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 30].
- Functions: SQRT, LOG, LOG10, EXP, SIN, COS, TAN, ASIN, ACOS, ATAN, SINH, COSH, TANH, SINC, ABS, ERF, ERFC, FLOOR, CEIL, ROUND, FRAC [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 31]. Angles in rad (Table 1.1).
- Random generators: RANF() uniform in [0, 1], GAUSS() unit Gaussian, TGAUSS(x) unit Gaussian truncated at x sigma. Seeds are set with EOPTION (errors) or COPTION. `OPTION, RAND=best, RANDID=id;` selects the newer generator with 10 independent streams (default seed 123456789; seed value 0 restores the special initial seed of the best generator) [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 31-32].
- Literal numbers as in FORTRAN: `1, 10.35, 5E3, 314.1592E-2` [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 34].
- Predefined constants (Table 2.1) [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 35]: PI, TWOPI, DEGRAD = 180/pi, RADDEG = pi/180, E = exp(1), EMASS = 0.51099895000e-3 GeV, PMASS = 0.93827208816 GeV, NMASS = 0.93956542052 GeV, UMASS = 0.93149410242 GeV, MUMASS = 0.1056583715 GeV, CLIGHT = 2.99792458e8 m/s, QELECT = 1.602176634e-19 A s, HBAR = 6.582119569e-25 MeV s, ERAD = 2.8179403262e-15 m, PRAD = ERAD EMASS/PMASS. User constants: `CONST name = expr;` [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 34]. Conflict: the VALUE example in Ch. 4 prints `pmass = 0.938272046` [madx_users_guide/02_ch03-09_control_beam_seqedit p. 44], and the Primer's outputs show 0.938271998 (MAD-X 1.11) and 0.9382720814 (MAD-X 5.03.06) [madx_primer p. 23, 28]. The value depends on the version; it changes E by at most 5e-8 GeV, which does not matter for optics.
- Attributes of elements and commands are operands: `D2: DRIFT, L = 2.0 - D1->L;`, `beam->ex`, `beam%seqname->bv` [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 36-37].

### Table access functions

[madx_users_guide/01_contents_ch01-02_conventions_command_format p. 32-34]
- `table(summ, q1)`: a SUMM variable after TWISS (equivalent to `table(summ, q1, 1)`).
- `table(twiss, qf1, betx)`: column betx at the first row named qf1. `table(twiss, mb.12[23], betx)`: the 23rd occurrence (old form `mb.12->23`). If the occurrence number is too large the return value is "arbitrarily small".
- `table(twiss, betx, 370)`: column betx at row 370 (rows start at 1; returns 0 out of range). The row must be a number, not a variable; to use a variable, wrap the call in a macro and pass `$row`.
- `tabindex(table, column, row, key)`: row of the first string in column starting with key, from row on. `tabstring(table, column, row)`: string value (returns `_void_` if none).
- `table(tablename, tablelength)`: number of rows [madx_users_guide/02_ch03-09_control_beam_seqedit p. 56].
- Unnamed (automatic) drifts are not in the name database, so `table(twiss, drift_3, betx)` fails; named drifts can be found. An element that cannot be found in the table is a fatal error [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 33].
- A deferred user variable can be added as a TWISS column: `myvar := sqrt(table(twiss,betx)); SELECT, FLAG=twiss, COLUMN=name, s, myvar, betx;` [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 33]; similarly `sig1 := sqrt(beam->ex*table(twiss,betx)); SELECT, FLAG=twiss, FULL, COLUMN=sig1;` adds the beam size to the default columns [madx_users_guide/02_ch03-09_control_beam_seqedit p. 49].

### Regular expressions

PATTERN attributes use Unix regexp in quotes: `^` start, `$` end, `.` any character, `[abc]`, `[a-z]`, `[^a-z]`, `*` zero or more, `\c` literal c. `SELECT, FLAG=twiss, PATTERN="^d..$";` selects three-character names starting with d; `"^k.*qd.*\.r1$"` selects names starting with k, containing qd, ending with .r1 [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 37-38]. The Primer's `PATTERN="^Q.*"` selects names starting with Q [madx_primer p. 10].

### Matching constraint expressions

Inside MATCH, constraints are `name = expr` (equality), `name < expr` (upper limit), `name > expr` (lower limit), or both limits on the same name [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 36].

## Program flow, macros, loops and parameter scans

### IF and WHILE

```
IF (logical expression) { statements; }
ELSEIF (logical expression) { statements; }
ELSE { statements; }

WHILE (logical condition) { statements; }
```

Comparison operators `==`, `<>`, `<`, `>`, `<=`, `>=`; combine with `&&` and `||`. Nesting to at least six levels [madx_users_guide/02_ch03-09_control_beam_seqedit p. 40-41]. Warning: a MACRO or LINE definition inside IF or WHILE can give silent or catastrophic errors, because their closing brace unbalances the block [madx_users_guide/02_ch03-09_control_beam_seqedit p. 40-41]. Define macros and lines outside loops.

### MACRO and EXEC

```
label: MACRO = { statements; };
label(arg1, ..., argn): MACRO = { statements; };
EXEC, label;
EXEC, label(a, b);
```

The second form replaces the argument strings anywhere in the text before execution. A `$` in front of an argument passes the truncated integer value of a variable as a string: `EXEC, thismacro($n1, $n2);` works, `EXEC, thismacro($99, $129);` fails (macros take only string arguments; pass numbers through variables) [madx_users_guide/02_ch03-09_control_beam_seqedit p. 41-42]. Only one level of IF, WHILE or MACRO may be nested inside a MACRO [madx_users_guide/02_ch03-09_control_beam_seqedit p. 42]. Example: `simple(xx,yy): MACRO = { xx = yy*yy + xx; VALUE, xx; }; a = 3; b = 5; EXEC, simple(a,b);` yields `a = 28` [madx_users_guide/02_ch03-09_control_beam_seqedit p. 41]. Name-building example [madx_users_guide/02_ch03-09_control_beam_seqedit p. 42]:

```
tricky(xx,yy,zz): MACRO = {mzz.yy: xx, l = 1.yy, kzz = k.yy;};
n=0;
WHILE (n < 3) {
      n = n+1;
      EXEC, tricky(quadrupole, $n, 1);
      EXEC, tricky(sextupole, $n, 2);
};
```

Any labelled command can be re-run: `tw: TWISS, FILE, SAVE; ... EXEC, tw;` [madx_users_guide/02_ch03-09_control_beam_seqedit p. 44].

The Primer uses a macro to place a whole cell with numbered corrector and monitor names (needed because orbit correction treats each element separately and names must be unique); every occurrence of the string `nx` in the macro body is replaced by the argument [madx_primer p. 17, 38-39]:

```
inst(nx,n,lcell,lquad2): macro = {
   qf: qf,         at=(n-1)*lcell+lquad2;
   chnx: hkicker,l=0.0,kick:=kchnx, at=(n-1)*lcell+lquad2+3.1;
   bpmhnx: monitor,l=0.0,           at=(n-1)*lcell+lquad2+3.2;
   ...
   n = n + 1;
}
...
   n = 1;
   while (n < ncell+1) {
      exec inst($n,n,lcell,lquad2);
   }
```

Note (not in source): the counter n is incremented inside the macro body, which is what ends the outer loop; the Primer does not discuss it [madx_primer p. 38-39]. Incrementing n in the WHILE body is clearer.

### Printing and collecting results

- `VALUE, expr {, expr};` prints current values, e.g. `value, table(summ,q1), table(summ,gammatr);` [madx_users_guide/02_ch03-09_control_beam_seqedit p. 43-44].
- `SHOW, name;` prints a command or element with all current attribute values, e.g. `SHOW, BEAM;` [madx_users_guide/02_ch03-09_control_beam_seqedit p. 43, 62].
- `PRINTF, TEXT="Q1=%f gt=%.4g", VALUE=q1v, gtv;` prints formatted doubles (max 100 values; integer and string formats not supported; output cannot be read back) [madx_users_guide/02_ch03-09_control_beam_seqedit p. 51].
- `SET, FORMAT="22.14e";` changes the float format of SAVE, SHOW, VALUE and tables (default "10d", "18.10g", "-18s") [madx_users_guide/02_ch03-09_control_beam_seqedit p. 45].
- Scan tables: `CREATE, TABLE=scan, COLUMN=var1, var2;` then `FILL, TABLE=scan;` in the loop (appends a row with the current values of the column variables) and `WRITE, TABLE=scan, FILE="scan.tfs";` at the end. WRITE writes only rows and columns selected by a preceding `SELECT, FLAG=scan, ...`; with no SELECT only the header is written [madx_users_guide/02_ch03-09_control_beam_seqedit p. 53, 56]. Note (not in source): `SELECT, FLAG=scan, FULL;` before WRITE is the safe choice. Other table commands: READTABLE, DELETE, SETVARS (set variables from a row), SETVARS_LIN (interpolate between rows), SHRINK [madx_users_guide/02_ch03-09_control_beam_seqedit p. 53-57].
- File handling: CALL (read a file, nesting to any depth), RETURN (stop reading a called file), ASSIGN (redirect VALUE, SHOW and PRINT output), CHDIR, RENAMEFILE, COPYFILE, REMOVEFILE, SYSTEM (pass a string to the shell, not portable) [madx_users_guide/02_ch03-09_control_beam_seqedit p. 46, 50-52].
- Stop: EXIT, QUIT or STOP [madx_users_guide/02_ch03-09_control_beam_seqedit p. 43].

## Control statements: OPTION, USE, SELECT

### OPTION flags (Table 4.1)

[madx_users_guide/02_ch03-09_control_beam_seqedit p. 44-45]. The text layer of the manual prints the multi-word flags with spaces; in input they are written with underscores (e.g. `TWISS_PRINT`, `NO_FATAL_STOP`, `THIN_FOC`).

| flag | default | effect if true |
|---|---|---|
| ECHO | true | echo input to standard output |
| WARN | true | print warnings |
| INFO | true | print information messages |
| DEBUG | false | debugging output |
| ECHOMACRO | false | print macro expansion |
| VERBOSE | false | extra output in MAKETHIN |
| TRACE | false | print system time after each command |
| VERIFY | false | warn when an undefined variable is used |
| TELL | false | print all options |
| RESET | false | reset all options |
| MISSING_FILE_FATAL | false | a missing file is fatal (row cut off in the source) |
| NO_FATAL_STOP | false | do not stop on a fatal error ("use at your own risk") |
| KEEP_EXP_MOVE | true | keep the position expression after MOVE |
| RBARC | true | convert the RBEND straight length (chord) into the arc length |
| THIN_FOC | true | include the 1/rho^2 focusing of thin dipoles |
| BBORBIT | false | beam-beam kicks change the closed orbit |
| SYMPL | true | symplectify all element matrices in TWISS |
| TWISS_PRINT | true | TWISS produces printed output |
| THREADER | false | use the threader for closed-orbit finding in TWISS |

RBARC exists for backward compatibility with MAD-8 up to 8.23.06, where the RBEND length was taken as the arc length of an SBEND with inclined faces [madx_users_guide/02_ch03-09_control_beam_seqedit p. 44].

### USE

```
USE, SEQUENCE=name, RANGE=range, SURVEY=logical;
```

Loads and expands a sequence (or LINE) and inserts the drifts; later commands act on it. PERIOD is an alias of SEQUENCE for MAD-8 compatibility (give only one) [madx_users_guide/02_ch03-09_control_beam_seqedit p. 46-47] [madx_primer p. 10]. USE without a preceding BEAM command is a fatal error [madx_users_guide/02_ch03-09_control_beam_seqedit p. 58]. USE always reloads a bare sequence: errors (EALIGN, EFCOMP) and orbit corrections assigned before are discarded. To switch to an already used sequence without losing them use `SET, SEQUENCE=name;` [madx_users_guide/02_ch03-09_control_beam_seqedit p. 46-47]. SURVEY=true stores survey data in the element nodes on the first pass.

### SELECT

```
SELECT, FLAG=string, RANGE=string, CLASS=string, PATTERN=string,
        SEQUENCE=string, FULL, CLEAR, COLUMN=string{,string},
        SLICE=integer, THICK=logical, STEP=real, AT={real,...};
```

FLAG is one of SEQEDIT, ERROR, MAKETHIN, SECTORMAP, SAVE, INTERPOLATE, or a table name (twiss, track, survey, ...). Within one SELECT the criteria are ANDed; different SELECT statements are ORed; a selection stays until `SELECT, FLAG=..., CLEAR;`. Good practice: start with CLEAR [madx_users_guide/02_ch03-09_control_beam_seqedit p. 47-48]. FULL selects all positions (and for twiss all standard columns, so `SELECT, FLAG=twiss, FULL, COLUMN=var1;` adds a column to the defaults). COLUMN lists output columns (`_name` is the element name). SLICE and THICK are for MAKETHIN; STEP and AT for TWISS interpolation [madx_users_guide/02_ch03-09_control_beam_seqedit p. 48]. Examples [madx_users_guide/02_ch03-09_control_beam_seqedit p. 49]:

```
SELECT, FLAG=twiss, CLEAR;
SELECT, FLAG=twiss, CLASS=MQ;
SELECT, FLAG=twiss, RANGE=MQ[5]/MQ[7];
SELECT, FLAG=ERROR, CLASS=quadrupole, RANGE=mb[1]/mb[5];
SELECT, FLAG=ERROR, PATTERN="^mqw.*";
SELECT, FLAG=SAVE, CLASS=variable, PATTERN="abc.*";
```

### RANGE and CLASS formats

`RANGE = position` or `RANGE = position1/position2` (both included; position1 must come first). A position is a unique element name, or a class name with an occurrence count `mb[17]`. `#S` and `#E` are the start and end of the expanded sequence (or of the USE range) [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 104]. `CLASS = MQ` selects every element derived from MQ, including derived-of-derived [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 105]. The Primer uses `range=qd[10]/qd[16]` (10th to 16th occurrence of class QD) [madx_primer p. 22].

## BEAM: the particle and the energy

### Syntax and attributes

```
BEAM, PARTICLE=string, MASS=real, CHARGE=real,
      ENERGY=real, PC=real, GAMMA=real, BETA=real, BRHO=real,
      EX=real, EXN=real, EY=real, EYN=real,
      ET=real, SIGT=real, SIGE=real,
      KBUNCH=integer, NPART=real, BCURRENT=real,
      BUNCHED=logical, RADIATE=logical, BV=integer,
      SEQUENCE=string;
```

[madx_users_guide/02_ch03-09_control_beam_seqedit p. 58-60]

| attribute | default | unit | meaning |
|---|---|---|---|
| PARTICLE | POSITRON | | particle name; PROTON sets m_p and charge +1 |
| MASS | m_e | GeV | rest mass (ignored if PARTICLE is a known name) |
| CHARGE | 1 | e | charge (ignored if PARTICLE is a known name) |
| ENERGY | 1 | GeV | TOTAL energy per particle, must exceed the rest mass |
| PC | derived | GeV | momentum times c |
| GAMMA | derived | 1 | ENERGY/MASS, must exceed 1 |
| BETA | derived | 1 | v/c, must be below 1 |
| BRHO | derived | T m | magnetic rigidity, PC/(abs(CHARGE) c 1e-9) |
| EX, EY | 1 | m (Table 7.1 prints rad m) | geometric emittances |
| EXN, EYN | derived | m | normalized emittances, beta_rel gamma_rel EX (one-sigma) |
| ET | 1 | m | longitudinal emittance |
| SIGT | | m | bunch length c sigma_t |
| SIGE | | 1 | relative energy spread sigma_E/E |
| KBUNCH | 1 | | number of bunches |
| NPART | 0 | | particles per bunch |
| BCURRENT | 0 | A | bunch current |
| BUNCHED | true | | |
| RADIATE | false | | synchrotron radiation in dipoles |
| BV | +1 | | direction of motion; +1 for a single ring |
| SEQUENCE | default beam | | attach the beam to this sequence |

Rules:
- The default particle is the POSITRON. PARTICLE=PROTON must be set [madx_users_guide/02_ch03-09_control_beam_seqedit p. 58, 61]. The Primer gives "proton, 1 GeV" as defaults [madx_primer p. 9]; the User's Guide (Table 7.1) says positron. Do not rely on any default; set the particle explicitly.
- ENERGY is the TOTAL energy, not the kinetic energy [madx_users_guide/02_ch03-09_control_beam_seqedit p. 58-59]. The Primer's output confirms it: ENERGY 450 gives PC 449.999021827 GeV and GAMMA 479.605062241 [madx_primer p. 23].
- Precedence: `energy -> pc -> gamma -> beta -> brho`. Only the first one given defines the energy; the others are computed. `particle -> (mass+charge)`, `ex -> exn`, `ey -> eyn`, `current -> npart` [madx_users_guide/02_ch03-09_control_beam_seqedit p. 59-60].
- A BEAM command changes only the attributes it names and recomputes the dependent ones; it does not reset the others. RESBEAM resets to defaults [madx_users_guide/02_ch03-09_control_beam_seqedit p. 60-61]. Changing the mass after the energy keeps ENERGY and recomputes PC and GAMMA [madx_users_guide/02_ch03-09_control_beam_seqedit p. 59].
- `beam->energy = ...` changes the stored number without updating PC, GAMMA, BRHO and is strongly discouraged; issue a new BEAM command instead [madx_users_guide/02_ch03-09_control_beam_seqedit p. 61-62].
- A beam attached to a sequence must be updated with the SEQUENCE attribute every time [madx_users_guide/02_ch03-09_control_beam_seqedit p. 59].
- Up to MAD-X 5.02.04 EXN was 4 beta_rel gamma_rel EX (two-sigma definition); now it is the one-sigma beta_rel gamma_rel EX in all modules [madx_users_guide/02_ch03-09_control_beam_seqedit p. 59].
- Beam-block variables filled by modules (not settable): CIRC (m), FREQ0 (revolution frequency, MHz), DTBYDS (phase slip factor), DELTAP, ALFA, U0, QS, ARAD, PDAMP, N1MIN (set by APERTURE) [madx_users_guide/02_ch03-09_control_beam_seqedit p. 60-61].
- Synchrotron relations used by some modules: sigma_E/(p_0 c) = sqrt(eps_t 2 pi Q_s/(eta C)), c sigma_t = sqrt(eps_t eta C/(2 pi Q_s)), eta = 1/gamma^2 - 1/gamma_t^2 (Eqs. 7.1-7.3) [madx_users_guide/02_ch03-09_control_beam_seqedit p. 59-60]. Note (not in source): below transition eta > 0 in this convention; with eta < 0 (above transition, or alpha_c < 0, see the ALFA section below) the square roots of 7.1 and 7.2 have a negative argument unless Q_s is signed. This matters only for modules that compute bunch length (EMIT, IBS); TWISS does not use it.

### The Booster energies

Note (not in source): ENERGY = T + PMASS. For this ring:

```
! injection: kinetic energy 0.8 GeV, total energy 1.738272088 GeV
BEAM, PARTICLE=PROTON, ENERGY=0.8+PMASS, SEQUENCE=ring;
! extraction: kinetic energy 8 GeV, total energy 8.938272088 GeV
BEAM, PARTICLE=PROTON, ENERGY=8.0+PMASS, SEQUENCE=ring;
```

Equivalent: `PC=1.463296` or `PC=8.888889` (GeV). The numbers in the table of the units section (B rho 4.881 and 29.650 T m, beta_rel 0.8418 and 0.9945) are what `SHOW, BEAM;` should print. The linear optics computed by TWISS with strengths given as K1 (not as fields) does not depend on the energy, except through the PT normalization of DX, DPX and DQ1, DQ2 (next sections). So the beta functions and tunes are the same at 0.8 and at 8 GeV for fixed K values, but the printed DX, DQ1, DQ2 are not. Note (not in source): this follows from MAD-X normalizing all strengths to the reference momentum (DELTAP normalizes all element strengths [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 21]) and is consistent with the PT definitions; check it in the first run by running TWISS at both energies.

Example with sequence attachment and update, from the manual [madx_users_guide/02_ch03-09_control_beam_seqedit p. 62]:

```
BEAM, PARTICLE=ELECTRON, ENERGY=50, EX=1.E-6, EY=1.E-8, SIGE=1.E-3;
BEAM, RADIATE;      ! changes only RADIATE
RESBEAM;            ! back to defaults: positron, 1 GeV, ...
BEAM, EX=2.E-5, EY=3.E-7, SIGE=4.E-3;
```

## Elements

### General rules

- Definition: `label: keyword {, attribute};`. Omitted attributes take defaults (L = 0 for all elements, TILT = 0) [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 72]. The Primer warns that defaults can give unphysical behaviour; set what matters [madx_primer p. 4].
- Classes: every keyword is a class, and every defined element is itself a class. `MQF: QUADRUPOLE, L=LQM, K1:=KQF; QF1: MQF; QF2: MQF;` makes QF1, QF2 inherit L and K1; a child can override attributes [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 73] [madx_primer p. 4-6]. Changing a parent later does not change existing children unless `OPTION, UPDATE_FROM_PARENT;` is set (direct parent only, "use with care") [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 72-74]. Note (not in source): to change all focusing quadrupoles at once, make their K1 a deferred expression of one variable (`K1 := kqf`) and change the variable, rather than editing the parent.
- Editing: a new full definition replaces the element; `QF, K1 = 0.03;` changes one attribute in place [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 72-73].
- Element types with a straight local frame: drift, quadrupole, sextupole, octupole, solenoid, correctors, cavities, separator, monitors, instruments, collimators. Bends have a curved frame [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 75] [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 16-17].

### MARKER and DRIFT

`label: MARKER;` zero length, no effect, marks a position for matching constraints, ranges, CYCLE and output; optical functions are computed at markers that are in a sequence [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 75] [madx_primer p. 7]. `label: DRIFT, L=real;`, e.g. `DR2: DRIFT, L=DR1->L;` [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 75]. In a SEQUENCE drifts are not written; USE generates them (see Sequences).

### Bending magnets: SBEND and RBEND

```
label: SBEND, L=real, ANGLE=real, TILT=real,
              K0=real, K1=real, K2=real, K1S=real,
              E1=real, E2=real, FINT=real, FINTX=real,
              HGAP=real, H1=real, H2=real,
              KTAP=real, THICK=logical;
label: RBEND, (same attributes), ADD_ANGLE='array';
```

[madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 75-78]

| attribute | default | unit | meaning |
|---|---|---|---|
| L | 0 | m | SBEND: arc length of the reference orbit. RBEND: by default the chord (straight line between entry and exit); internally MAD-X uses the arc length for both |
| ANGLE | 0 | rad | bend angle, positive to the right (toward -x); defines the bend strength |
| TILT | 0 | rad | roll, positive clockwise; pi/2 makes a vertical bend (positive ANGLE then bends down) |
| K1 | 0 | m^-2 | quadrupole component, positive = horizontally focusing. Included in the thick bend map: this is how a combined-function magnet is made |
| K2 | 0 | m^-3 | sextupole component; NOT included in the bend transfer map |
| K1S | 0 | m^-2 | skew quadrupole; NOT included in the bend map |
| E1, E2 | 0 | rad | entrance, exit pole-face rotation |
| FINT | 0 | 1 | fringe-field integral (entrance and exit) |
| FINTX | = FINT | 1 | exit fringe-field integral, if given and positive |
| HGAP | 0 | m | half gap of the magnet |
| H1, H2 | 0 | m^-1 | curvature of entrance, exit pole face; positive gives a negative sextupole component |
| K0 | | m^-1 | kept in the database but no longer used for the bend map (ANGLE and TILT are used); used only to normalize relative field errors (EFCOMP). K0 = B_y/(B rho) = ANGLE/arc length |
| KTAP | 0 | 1 | relative strength change for energy change of the reference particle: K0 L = ANGLE (1 + KTAP) |
| THICK | false | | keep the bend thick through MAKETHIN |
| KILL_ENT_FRINGE, KILL_EXI_FRINGE | false | | do not compute the entrance, exit fringe field |
| ADD_ANGLE | | rad | RBEND only: up to 5 angles for multi-pass sequences |

Combined-function bends. Only K0 (from ANGLE) and K1 enter the thick transfer map of a bend; K2 and K1S do not [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 76]. A combined-function gradient magnet like those of the present Booster is therefore written as `SBEND, L=..., ANGLE=..., K1:=k1f;` with K1 > 0 for a horizontally focusing magnet and K1 < 0 for a defocusing one. A sextupole component of a combined-function magnet (K2) is not used in the linear optics or the chromaticity of the thick bend; to include it, add a thin MULTIPOLE or a SEXTUPOLE (Note (not in source): for example by splitting the magnet in two halves with a thin `MULTIPOLE, KNL={0,0,k2*L}` between them; this is not shown in the sources).

SBEND and RBEND geometry:
- SBEND: the pole-face planes meet at the centre of curvature (sector magnet). RBEND: parallel pole faces; "a specific case of SBEND" [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 75].
- Converting: an SBEND with E1 = E2 = ANGLE/2 has parallel faces (an RBEND). An RBEND with E1 = E2 = -ANGLE/2 has sector faces (an SBEND) [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 77]. Pole-face angles of an RBEND are measured from the parallel faces of the RBEND model, those of an SBEND from the sector faces [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 77].
- RBEND length. With the default `OPTION, RBARC=true` the L of an RBEND is the chord and MAD-X converts it to the arc length; with `OPTION, RBARC=false;` given before the RBEND is defined, L is taken as the arc length [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 76] [madx_users_guide/02_ch03-09_control_beam_seqedit p. 45]. The Primer says the opposite in one sentence: "The length of a rectangular bending magnet is by default the arc length" [madx_primer p. 5]. The User's Guide is the reference; check the arc length in the TWISS or SURVEY table of the first run (column L or the S step over the magnet). Note (not in source): chord c and arc length l are related by c = 2 rho sin(theta/2), l = rho theta, so l = c (theta/2)/sin(theta/2). For a bend of theta = 2 pi/96 = 0.0654 rad, l/c = 1 + theta^2/24 = 1.000178; for a 3 m chord this is 0.53 mm per magnet, or 51 mm for 96 magnets. This is enough to miss 474.2 m by more than any closure tolerance, so the sequence positions must be computed with the length MAD-X actually uses.
- Note (not in source): for a ring, SBEND with the arc length is the simplest choice: L is then the path length that enters the circumference, and edge angles are added explicitly when the magnet has parallel faces.

Fringe fields. FINT and HGAP describe the finite extent of the fringe field (definition from SLAC-75):

FINT = integral over s of B_y(s) (B_0 - B_y(s)) / (g B_0^2) ds, with g = 2 HGAP the full gap   (Eq. 11.1)

[madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 78]. FINT = 0 (default) is the hard-edge model. Typical values:

| field model | FINT |
|---|---|
| linear field drop-off | 1/6 |
| clamped Rogowski fringing field | 0.4 |
| unclamped Rogowski fringing field | 0.7 |
| square-edged non-saturating magnet | 0.45 |
| keyword FINT given without a value | 0.5 ("a reasonable average") |

[madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 78]. Give FINT and FINTX separately to set different values at entrance and exit, e.g. zero on one side when a dipole is sliced. For a model other than hard edge the manual says to give "the correct half gap and a FINT value" [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 78]. Note (not in source): the full gap g = 2 HGAP enters Eq. 11.1, so a FINT value without the real HGAP of the magnet does not describe the fringe field; always set both.

Examples [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 78] [madx_primer p. 5]:

```
BR: RBEND, L=5., ANGLE=+0.001;             ! deflection to the right
BD: RBEND, L=5., ANGLE=+0.001, TILT= pi/2; ! deflection down
MB001: RBEND, L=14.3, ANGLE=2*PI/1132;     ! 1132 equal dipoles close 2 pi
```

### DIPEDGE

`label: DIPEDGE, H=real, E1=real, FINT=real, HGAP=real, TILT=real;` A thin element for the edge focusing of a dipole with pole-face angles, used in tracking; only linear terms are kept so that tracking stays symplectic. H = ANGLE/L = 1/rho must equal that of the associated SBEND (default 0: no effect). E1 is the pole-face angle, sign as for an SBEND, different at entrance and exit. Each DIPEDGE has its own FINT and HGAP. A DIPEDGE alone makes no sense; it is placed at the entrance and the exit of an SBEND. MAKETHIN leaves DIPEDGE untouched [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 78-79]. For TWISS on a thick lattice the E1, E2, FINT, HGAP attributes of the SBEND are enough; DIPEDGE is relevant after MAKETHIN (see MAKETHIN).

### QUADRUPOLE

```
label: QUADRUPOLE, L=real, K1=real, K1S=real, TILT=real, KTAP=real, THICK=logical;
```

L (m), K1 = (1/B rho) dB_y/dx (m^-2, positive = horizontal focusing, either charge), K1S skew (m^-2), TILT (rad, must be explicit; 0 by default, unlike MAD-8), KTAP (K1 actual = K1 (1 + KTAP)), THICK (keep thick in MAKETHIN). A quadrupole cannot carry K0, K2 or K2S; use a MULTIPOLE [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 79-80]. The Primer gives k1 = 1/(l f) with f the focal length [madx_primer p. 5]. Examples:

```
QF: QUADRUPOLE, L=1.5, K1=0.001, THICK=true;   ! [madx_users_guide/03 p. 80]
qsps: quadrupole, l=lquad;                     ! class with the length
qf: qsps, k1:=kqf;                             ! deferred: can be matched
qd: qsps, k1:=kqd;                             ! [madx_primer p. 19]
```

### SEXTUPOLE and OCTUPOLE

`label: SEXTUPOLE, L=real, K2=real, K2S=real, TILT=real, KTAP=real;` K2 = (1/B rho) d^2B_y/dx^2 (m^-3); TILT = pi/6 turns a positive normal sextupole into a negative skew one [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 80-81]. `label: OCTUPOLE, L=real, K3=real, K3S=real, TILT=real;` K3 in m^-4; octupoles are normally treated as thin lenses [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 81-82]. Examples: `S: SEXTUPOLE, L=0.4, K2=0.00134;`, `lsf: sextupole, l=lsex, k2:=ksf;` [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 81] [madx_primer p. 19].

### MULTIPOLE (thin)

```
label: MULTIPOLE, LRAD=real, TILT=real, KNL={real, ...}, KSL={real, ...};
```

KNL and KSL are integrated normal and skew strengths K_n L = (L/B rho) d^nB/dx^n, in m^-n, positional from order 0 up to order 20 (leading zeros must be written). KNL(0) is the horizontal kick angle of a thin dipole. A multipole with a dipole component bends the reference orbit (angle = sqrt(KNL(0)^2 + KSL(0)^2)). LRAD is a fictitious length used only for synchrotron radiation, and, if non-zero with `OPTION, THIN_FOC=true`, for the weak focusing of the thin dipole [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 82-83] [madx_primer p. 7]. Examples:

```
ms:  MULTIPOLE, KNL={0, 0, k2l};                ! thin sextupole
QFT: MULTIPOLE, KNL={0, kn1l};                  ! thin quadrupole
mbsps: multipole, lrad=dummy, knl={2.0*pi/(8*ncell)};   ! thin dipole (SPS model)
```

[madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 83] [madx_primer p. 7, 19]. Note (not in source): the SPS model of the Primer uses thin multipole dipoles of zero length, so its sequence has drifts where the dipoles are; this gives correct optics only when the magnets are short compared with the betatron wavelength, and it does not represent the real space taken by the dipoles. For a Booster design with real magnet lengths, use thick SBENDs.

### Orbit correctors

```
label: HKICKER, L=real, KICK=real, TILT=real;
label: VKICKER, L=real, KICK=real, TILT=real;
label: KICKER,  L=real, HKICK=real, VKICK=real, TILT=real;
```

KICK is delta p_x/p_0 (HKICKER) or delta p_y/p_0 (VKICKER); sin(theta) = delta p/p_0. A positive horizontal kick deflects to +x (left). KICKER (both planes) should not be used for single-plane correctors. Kick values assigned by the user are not overwritten by CORRECT; the CORRECT kicks are added to them [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 86-87]. Use deferred kicks so that MATCH and CORRECT can change them: `MCV01: VKICKER, L=0.1, KICK:=KCV01;` [madx_primer p. 6]. TKICKER is the same physics as KICKER but CORRECT does not use it: intended for injection and extraction kickers, septa, dampers [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 87-88].

### RFCAVITY

```
label: RFCAVITY, L=real, VOLT=real, LAG=real, FREQ=real, HARMON=integer,
                 N_BESSEL=integer, NO_CAVITY_TOTALPATH=logical;
```

| attribute | default | unit | meaning |
|---|---|---|---|
| L | 0 | m | length |
| VOLT | 0 | MV | peak voltage; Delta E = VOLT sin(2 pi (LAG - HARMON f_0 t)) |
| LAG | 0 | 2 pi | phase lag (0.25 is 90 degrees) |
| FREQ | none | MHz | frequency; if absent, computed from HARMON and f_0. "For accelerating structures that makes no sense and FREQ is mandatory" |
| HARMON | none | | harmonic number, used only if FREQ is not given |
| N_BESSEL | 0 | | PTC only, transverse focusing order |
| NO_CAVITY_TOTALPATH | false | | PTC only |

[madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 88-89]. Caveats in the manual [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 88-89]: TWISS is 4D only, so optical functions in the plane with non-zero dispersion may not close with a cavity on; run TWISS in 4D with the cavities off (VOLT = 0), and use PTC_TWISS for 6D. The cavity needs ENERGY and CHARGE from a BEAM command. MAKETHIN always makes a cavity a single thin slice. MAD-8 attributes BETRF, PG, SHUNT, TFILL are not implemented. Example (electrons, from the manual): `CAVITY: RFCAVITY, L=10.0, VOLT=150.0, LAG=0.0, HARMON=31320;` [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 89].

Note (not in source): for the Booster replacement the RF cavities are placeholders that reserve length in the straight sections. Define them with L and VOLT := 0 for TWISS (or as `PLACEHOLDER`/`INSTRUMENT` of the cavity length). MAD-X TWISS does not model the 20 Hz ramp; the RF voltage needed for the ramp is computed outside MAD-X (`rf_acceleration_and_ramp.md`). Harmonic number of the present Booster: 84 (see `existing_booster_rf_injection_extraction.md`), giving FREQ = 84 x 0.5322 = 44.7 MHz at injection and 84 x 0.6287 = 52.8 MHz at extraction for 474.2 m.

### Monitors, instruments, placeholders, collimators

- `HMONITOR`, `VMONITOR`, `MONITOR` (both planes), attribute L only (default 0 m); act as drifts and record the orbit for CORRECT [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 94-95].
- `INSTRUMENT`, `PLACEHOLDER`: drifts that reserve space; not monitors, not drifts as a class; not used by CORRECT [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 95]. Note (not in source): these are suitable for kickers, septa, injection foils, bellows, flanges and other hardware that must occupy a defined length in the sequence; they make the reserved length visible in the TWISS and SURVEY tables.
- `COLLIMATOR, L=real, APERTYPE=string, APERTURE={values}, APER_OFFSET={values}, APER_TOL={values};` acts as a drift for optics; losses checked in tracking at the entrance if APERTURE in TRACK is true. ECOLLIMATOR and RCOLLIMATOR are obsolete (attributes parsed but ignored) and will be removed. Example: `COLLIM: COLLIMATOR, L=0.5, APERTYPE=ellipse, APERTURE={0.01,0.005};` [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 95-96].

### Other elements

- `MATRIX, L=real, KICK1..KICK6, RM11..RM66, TM111..TM666`: arbitrary first- and second-order map; RM defaults to identity [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 100-101].
- Frame rotations YROTATION, XROTATION, SROTATION (angle positive clockwise, small for X and Y rotation), TRANSLATION, CHANGEREF: no effect on the beam, change the reference frame [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 101-103].
- SOLENOID, NLLENS, TWCAVITY, RFMULTIPOLE, CRABCAVITY, HACDIPOLE/VACDIPOLE, ELSEPARATOR, BEAMBEAM, WIRE, SIXMARKER exist but are not needed for this ring [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 83-103].

## Beam lines (LINE)

Internally MAD-X works only with sequences; a LINE is expanded into a flat sequence of the same name by USE. Only sequences can be SAVEd, and editing a sequence expanded from a line is strongly discouraged; the manual recommends converting lines to sequences (with SAVE) early in the design [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 106]. A LINE contains drifts explicitly; its length is the sum of the element lengths.

```
label(arg, arg): LINE = (member, member);
exmp1: LINE = (a,b,c,d,a,d);
top:   LINE = (2*S, 2*(e,f), -S, -(a,b), -2*c);   ! repetition and reflection
fodo(Q1,Q2): LINE = (Q1, d, Q2, d);               ! replaceable arguments
top2:  LINE = (fodo(qf12, qd23), fodo(qd34, qf45));
USE, SEQUENCE=top;
```

[madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 106-108]. `n*X` repeats, `-X` reflects a sub-line (reversed order, nested sub-lines reflected too; a single element is not reflected, so `-2*c` equals `2*c`). Sub-lines may be defined in any order but must exist at USE [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 107-108]. A repeated sub-line such as `(3*sl)` cannot be passed as an actual argument to a line with arguments: `rpl((3*sl),(3*sl))` is wrong, `(3*sl, 3*sl)` is fine [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 109].

To turn a LINE into a SEQUENCE: `USE, SEQUENCE=line; SAVE, SEQUENCE=line, FILE=t1, BARE; CALL, FILE=t1;` [madx_users_guide/02_ch03-09_control_beam_seqedit p. 68-69].

Note (not in source): LINE is convenient for a ring built of identical cells (`ring: LINE = (24*cell);`) because the circumference is then exactly the sum of the lengths, with no position arithmetic; the price is that all cells share element names, so element-specific errors and correctors need a SEQUENCE (see the Primer's macro).

## Sequences

### Declaration

```
name: SEQUENCE, L=real, REFER=string, REFPOS=string, ADD_PASS=integer, NEXT_SEQU=string;
   label: class, AT=real, FROM=string {, attributes};
   class, AT=real, FROM=string {, attributes};
   seqname, AT=real, FROM=string;
ENDSEQUENCE;
```

[madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 110]

| attribute | default | meaning |
|---|---|---|
| L | 0 | total length (m); this is the circumference of a ring |
| REFER | centre | which point of each element AT refers to: ENTRY, CENTRE or EXIT |
| REFPOS | none | element of this sequence placed at AT when the sequence is inserted into another |
| ADD_PASS | 0 | additional passes (max 5) |
| NEXT_SEQU | none | sequence concatenated at the end |

- AT is mandatory: the position of the element's reference point, from the start of the sequence, or relative to the centre of the FROM element if FROM is given (the manual says "center of the element given by FROM", regardless of REFER). Only simple elements should be used as FROM [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 111]. The Primer: `BPMH05: MONITOR, AT = 1.75, FROM=MQF05;` [madx_primer p. 7].
- Element names must be unique within a sequence; defining the same labelled element twice in a sequence is a fatal error (one object cannot sit at two places) [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 110-111] [madx_primer p. 8]. Instances of a class written as `class, AT=...;` may appear many times; they share the class name and are reached in ranges as `qf[n]` [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 110-111, 104]. The Primer's loop writes `qf: qf, at=...` 108 times (label equal to the class name) and reports correct TWISS output [madx_primer p. 9, 25-26], but says such a sequence fails for tasks that need distinct names, such as orbit correction [madx_primer p. 17]. Note (not in source): the Primer's sequence listing shows `MBL05.002` twice, which contradicts its own unique-name rule; it is a typo [madx_primer p. 7-8].
- Sub-sequences can be inserted with `seqname, AT=...;` [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 111]; use FLATTEN in SEQEDIT before CYCLE, REFLECT or SAVE of such nested sequences.
- Several sequences can be in one file [madx_primer p. 8].

### How drifts are generated on USE

[madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 111-112]
1. A gap between the exit of one element and the entry of the next that is positive and larger than 1 micrometre gets an explicit drift (named automatically, e.g. DRIFT_0, DRIFT_1 in the Primer's output [madx_primer p. 23]); an existing drift of the same length within 1e-12 m is reused.
2. A gap with absolute value below 1 micrometre: no drift, the elements are taken as contiguous. These small errors can accumulate, so the actual length can differ slightly from the declared L.
3. A gap below -1 micrometre (overlap): fatal error "negative drift length".
4. MAD-X also checks that the computed sequence length and every element length are not negative.

Example of item 2 [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 112-113]: a 1.000001 m quadrupole centred at 1.5 m in a sequence of L = 2 m expands to 2.0000005 m without an error.

Once a sequence is expanded, positions and lengths are fixed; to change a position or length, change the parameter and USE again. MATCH has a flag VLENGTH to vary element lengths [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 112].

### Closing the circumference exactly

The ring length is the sequence L if the last element ends at or before L (the remaining gap is filled with a drift). Rules, from the drift rules above:
- Put a MARKER at `AT = L` (the Primer's `end_machine: marker, at = circum;`) and a MARKER at 0 (`start_machine: marker, at = 0;`) [madx_primer p. 19, 25].
- Every element must end at or before L. An element that ends beyond L by more than 1 micrometre gives a negative drift (fatal). Note (not in source): this follows from rule 3; the manual does not discuss an element that crosses L.
- Check after TWISS: `value, table(summ, length);` must print 474.2 [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 23, 32].
- Compute positions from parameters: `lcell = circum/ncell;` and `at = (n-1)*lcell + offset` [madx_primer p. 8-9, 19, 25]. The sequence length can itself be a deferred expression, `l := circum` [madx_primer p. 25].
- For REFER = CENTRE (default) the position of an element is its centre. A quadrupole of length lq whose entrance is at the start of a cell is at `AT = lq/2` (the Primer's `lquad2 = lquad/2`) [madx_primer p. 25].
- RBEND lengths: positions must be computed with the length MAD-X uses (see the RBARC discussion above).

Manual example of a full cell with all gaps positive (REFER not given, so centre) [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 112]:

```
b:  sbend, l = 35.09, angle = 0.011306116;
qf: quadrupole, l = 1.6, k1 = -0.02268553;
qd: quadrupole, l = 1.6, k1 = 0.022683642;
sf: sextupole, l = 0.4, k2 = -0.13129;
sd: sextupole, l = 0.76, k2 = 0.26328;
sequ: sequence, l = 79;
   b1:   b,  at = 19.115;
   sf1:  sf, at = 37.42;
   qf1:  qf, at = 38.70;
   b2:   b,  at = 58.255, angle = b1->angle;
   sd1:  sd, at = 76.74;
   qd1:  qd, at = 78.20;
   endm: marker, at = 79.0;
endsequence;
```

Note (not in source): checking the gaps: b1 spans 1.570 to 36.660 m, sf1 37.22 to 37.62, qf1 37.90 to 39.50, b2 40.710 to 75.800, sd1 76.36 to 77.12, qd1 77.40 to 79.00; qd1 ends exactly at L = 79. The source's qf has negative k1 and qd positive k1, as printed.

## Editing and saving sequences: SEQEDIT, SAVE

### SEQEDIT

```
SEQEDIT, SEQUENCE=name;
   FLATTEN;
   ... edit commands ...
   FLATTEN;
ENDEDIT;
USE, SEQUENCE=name;
```

The editor acts on the sequence as written (before USE); USE again afterwards. FLATTEN at start and end is recommended (resolves nested sequences and turns positions into numbers relative to the start, discarding the user's expressions). No element can be defined inside SEQEDIT; define it before [madx_users_guide/02_ch03-09_control_beam_seqedit p. 64-66]. ENDEDIT renumbers the nodes [madx_users_guide/02_ch03-09_control_beam_seqedit p. 67].

| command | syntax and meaning |
|---|---|
| CYCLE | `CYCLE, START=marker;` the sequence starts at the named location, which must be a MARKER. Use FLATTEN first if there are nested sequences. FLATTEN adds a marker named from the sequence, the start name and `_P_` [madx_users_guide/02_ch03-09_control_beam_seqedit p. 65] |
| REFLECT | `REFLECT;` reverses the element order (FLATTEN first) [madx_users_guide/02_ch03-09_control_beam_seqedit p. 65] |
| INSTALL | `INSTALL, ELEMENT=name, CLASS=class, AT=real, FROM={place|SELECTED}, LAST=logical;` inserts an element at AT (absolute, or relative to FROM); FROM=SELECTED inserts after every element chosen with `SELECT, FLAG=seqedit, ...` [madx_users_guide/02_ch03-09_control_beam_seqedit p. 65-66] |
| MOVE | `MOVE, ELEMENT={name|SELECTED}, BY=real, TO=real, FROM=place;` (BY alone, or TO with optional FROM) [madx_users_guide/02_ch03-09_control_beam_seqedit p. 66] |
| REMOVE | `REMOVE, ELEMENT={name|SELECTED};` never remove the start marker or markers added by CYCLE; removing all markers is dangerous [madx_users_guide/02_ch03-09_control_beam_seqedit p. 66] |
| REPLACE | `REPLACE, ELEMENT={name|SELECTED}, BY=name;` [madx_users_guide/02_ch03-09_control_beam_seqedit p. 66-67] |
| EXTRACT | `EXTRACT, SEQUENCE=s, FROM=e1, TO=e2, NEWNAME=s2;` makes a shared sub-sequence; FROM must precede TO (CYCLE a ring first) [madx_users_guide/02_ch03-09_control_beam_seqedit p. 67] |

Note (not in source): CYCLE is the tool to start the ring at the centre of the injection straight, so that TWISS tables and SURVEY start there.

### SAVE, SAVE STATE, DUMPSEQU

```
SAVE, SEQUENCE=name{,name}, FILE=filename, BEAM=logical, BARE=logical,
      MAD8=logical, NOEXPR=logical, NEWNAME=string, CSAVE=logical;
```

Writes sequences (with element definitions unless BARE) to a file (default "save"). Always name the sequence: without SEQUENCE all sequences are written and internal inconsistencies can give spurious entries. BEAM writes the attached beams at the top. NOEXPR writes numbers instead of expressions ("use with care, not deeply checked"). CSAVE writes corrector strengths. Precision follows `SET, FORMAT`. `SELECT, FLAG=save, ...` restricts what is written. With BARE=false the saved file may define an element twice (once as `label: type` and once in the sequence), which MAD-X ignores with a warning on reading [madx_users_guide/02_ch03-09_control_beam_seqedit p. 67-68]. `SELECT, FLAG=SAVE, CLASS=variable, PATTERN="abc.*"; SAVE, FILE=mysave;` saves only variables [madx_users_guide/02_ch03-09_control_beam_seqedit p. 49].

`SAVE STATE, SEQUENCE=..., FILE=..., BEAM=true, FOLDER="save_state", CSAVE=true;` saves sequence, beam, errors and macros in hexadecimal (no loss) with a MAD-X file to load them [madx_users_guide/02_ch03-09_control_beam_seqedit p. 70]. `DUMPSEQU, SEQUENCE=name, LEVEL=0;` prints the cumulative length of an expanded sequence; LEVEL > 0 lists element names, > 2 with parameters [madx_users_guide/02_ch03-09_control_beam_seqedit p. 69].

Note (not in source): for the deliverable lattice file, `SET, FORMAT="22.14e"; SAVE, SEQUENCE=ring, FILE="ring_saved.seq", BEAM, NOEXPR;` gives a self-contained file with numbers that can be re-read and checked independently of the design script.

## TWISS: computing and reading the optics

### Syntax and options

```
TWISS, SEQUENCE=seqname, LINE=linename, RANGE=range,
       DELTAP=real{,real}||initial:final:step,
       CHROM=logical, RMATRIX=logical, TAPERING=logical,
       CENTRE=logical, TOLERANCE=real,
       FILE=filename, TABLE=tabname, NOTABLE=logical,
       SECTORMAP=logical, SECTORTABLE=tabname, SECTORFILE=filename, SECTORPURE=logical,
       EIGENVECTOR=tabname, EIGENFILE=filename,
       KEEPORBIT=name, USEORBIT=name, COUPLE=logical, EXACT=logical, RIPKEN=logical;
```

[madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 132-134]

| attribute | default | meaning |
|---|---|---|
| SEQUENCE / LINE | the last USE | what to compute (exclusive) |
| RANGE | #S/#E | restrict the calculation |
| DELTAP | 0.0 | relative momentum error Delta p/p_0: one value, a list `0.001,0.005`, or `initial:final:step` (`0.001:0.007:0.002` gives 4 values) |
| CHROM | off | compute chromatic functions (WX, PHIX, DMUX, DDX, DDPX and y) and radiation integrals; chromaticities are then computed from tunes at DELTAP and DELTAP + 1e-6 (see the PT section); computed without coupling (warning for coupled lattices) |
| CENTRE | false | values at element centres instead of element ends; the orbit then includes the element's misalignment |
| TOLERANCE | 1e-6 | maximum closed-orbit error tolerated in the closed-orbit search |
| FILE | twiss | write a TFS file; columns chosen by `SELECT, FLAG=twiss` |
| TABLE | twiss | name of the internal table; if TABLE is given, SELECT column selection is ignored, and with FILE the file holds all columns |
| NOTABLE | false | no internal table, no file |
| RMATRIX | off | one-turn map at every element, columns RE11..RE66 (select `COLUMN=RE` for all) |
| SECTORMAP | false | first- and second-order maps between selected elements |
| EXACT | false | expand drifts around the actual closed orbit |
| RIPKEN | off | Mais-Ripken coupled parameters |
| TAPERING | off | adjust quadrupole and sextupole strengths for an energy offset (calls TAPER) |
| COUPLE | | obsolete; TWISS is always computed in coupled mode (Edwards-Teng) |

"Twiss calculation is 4D only!" With an active cavity TWISS computes an approximate 6D closed orbit but the optical functions are 4D, which can give apparent non-closure of beta in the plane with dispersion; full 6D needs PTC_TWISS [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 134]. For the ring: keep cavity VOLT at 0 for TWISS.

### The common forms

- Periodic solution of a ring, DELTAP = 0, tables TWISS and SUMM in memory, no file: `TWISS;` [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 135]. With a file: `TWISS, FILE="ring.twiss";` [madx_primer p. 10].
- With chromatic functions at several momenta: `TWISS, DELTAP=0.001, CHROM;` or `TWISS, DELTAP=-0.002:0.002:0.001, CHROM, TABLE=tw;` [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 132, 135].
- Periodic solution of one line used as the start of another: `USE, SEQUENCE=insert; TWISS, LINE=cell, DELTAP=0.0:0.003:0.001, CHROM, FILE;` [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 135-136].
- Given initial values (transfer line or a section): `TWISS, BETX=..., ALFX=..., BETY=..., ALFY=..., DX=..., DPX=..., ...;` BETX and BETY are required; the initial values cannot depend on DELTAP [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 136].
- SAVEBETA and BETA0 [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 136-138]: `SAVEBETA, LABEL=end, PLACE=#E, SEQUENCE=cell;` before a TWISS stores all optical functions at the END of PLACE in a BETA0 block (once per SAVEBETA). Then `USE, SEQUENCE=insert; TWISS, BETA0=end;`. A BETA0 block can also be written by hand: `initial: BETA0, BETX=10., ALFX=0.0, MUX=0.0, BETY=10., ALFY=0.0, MUY=0.0, DX=1., DPX=0.0;` and values overridden on the TWISS line, or used one by one (`BETX=initial->BETX`).
- Closed-orbit help: `COGUESS, X=..., PX=..., ..., TOLERANCE=...;` gives a starting guess for all later closed-orbit searches (CLEAR resets) [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 141]. `OPTION, THREADER;` enables the beam threader, which corrects the first-turn trajectory with upstream correctors when the closed orbit does not converge in a machine with errors (`THREADER, VECTOR={xmax, ymax, att};`, defaults 0.005, 0.005, 1.0) [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 140].
- Optics inside elements: `SELECT, FLAG=interpolate, CLASS=..., SLICE=n;` (or STEP in m, or AT fractions); each selection uses one of CLEAR, SLICE, STEP, AT; may behave unexpectedly with CENTRE [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 142]. `SELECT, FLAG=twiss, ..., STEP=...` is the equivalent SELECT attribute [madx_users_guide/02_ch03-09_control_beam_seqedit p. 48].
- Labelled TWISS re-run: `tw: TWISS, FILE, SAVE; ... EXEC, tw;` [madx_users_guide/02_ch03-09_control_beam_seqedit p. 44]. The Primer uses `twiss, save, centre, file=twiss.out;` where SAVE stores the results in the sequence [madx_primer p. 27].

Coupling: TWISS uses the Edwards-Teng parametrisation M = V U V^-1; for weak coupling mode 1 (larger tune) is called x [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 141-142]. Near full coupling the Edwards-Teng parameters fail (very large or negative betas); RIPKEN does too, and PTC_TWISS is then needed [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 142]. Not relevant for an uncoupled ring without skew elements.

### The TWISS table

TFS format: descriptor lines `@ NAME %s value`, a column-name line `* NAME S BETX ...`, a format line `$ %s %le ...`, then data lines; MAD-X writes COMMENT (title), ORIGIN (version), DATE, TIME, TYPE in every table [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 115]. The header of a TWISS file also holds the beam data and the SUMM values; the Primer's example 1 header lists PARTICLE, MASS, CHARGE, ENERGY, PC, GAMMA, KBUNCH, BCURRENT, SIGE, SIGT, NPART, EX, EY, ET, LENGTH, ALFA, ORBIT5, GAMMATR, Q1, Q2, DQ1, DQ2, DXMAX, DYMAX, XCOMAX, YCOMAX, BETXMAX, BETYMAX, XCORMS, YCORMS, DXRMS, DYRMS, DELTAP, TITLE, ORIGIN, DATE, TIME [madx_primer p. 23]. Note (not in source): the ORIGIN line gives the MAD-X version of the run; keep it in the logbook.

The manual gives no complete list of TWISS columns. Columns defined in Ch. 1 [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 20-23]:

| column | meaning | units |
|---|---|---|
| NAME, KEYWORD | element name, type | |
| S | position at the END of the element (centre with CENTRE) | m |
| L | element length | m |
| BETX, BETY | beta functions | m |
| ALFX, ALFY | -1/2 d beta/ds | 1 |
| MUX, MUY | phase advance integral of ds/beta | 2 pi (1 = one full oscillation) |
| DX, DY | dx/dp_t, dy/dp_t (PT-based) | m |
| DPX, DPY | (dp_x/dp_t)/p_s (PT-based) | 1 |
| X, PX, Y, PY, T, PT | closed orbit | m, 1 |
| R11, R12, R21, R22 | coupling matrix | |
| WX, PHIX, DMUX, DDX, DDPX (and y) | chromatic functions with CHROM (PT-based) | 1, 2 pi, 2 pi, m, 1 |
| RE11 ... RE66 | one-turn map with RMATRIX | |
| K0L, K1L, K2L, ... | integrated strengths (used in examples, e.g. `k1l`, `k0l`) [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 34] [madx_users_guide/05_ch21_ch23_match_aperture p. 169] | |
| APERTYPE, APER_1 ... APER_4 | aperture data if selected [madx_users_guide/05_ch21_ch23_match_aperture p. 162] | m |

Names WX, WY, PHIX, PHIY are also used in the tracking tables for different quantities (Courant-Snyder invariant and phase) [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 21-23]. The S column refers to the element end unless CENTRE is given; in the Primer's `twiss, centre` output the automatic drifts appear as rows named DRIFT_0, DRIFT_1, ... [madx_primer p. 23]. Note (not in source): the Primer's table shows sextupole rows at S = 3.6425 m while the sequence puts their centres at 4.0425 m; the Primer does not explain this 0.4 m offset [madx_primer p. 23-24]. Do not use that table to learn what S means; trust the manual (S at element end, or centre with CENTRE) and check with a one-element test.

Output control: `SELECT, FLAG=twiss, CLEAR; SELECT, FLAG=twiss, COLUMN=name, keyword, s, l, betx, alfx, mux, bety, alfy, muy, dx, dpx, x, y, k0l, k1l;` then `TWISS, FILE="ring.twiss";` [madx_primer p. 10] [madx_users_guide/02_ch03-09_control_beam_seqedit p. 48-49]. `SELECT, FLAG=twiss, FULL;` writes all standard columns.

Note (not in source): to read the optics into the agent's own analysis, write the full table (`SELECT, FLAG=twiss, FULL;`) and parse the TFS file: skip lines starting with `@` (keep them as header key-value pairs), take column names from the `*` line, skip the `$` line, split the rest on whitespace (strings are quoted).

### The SUMM table

After every successful TWISS MAD-X creates table SUMM, one row per DELTAP value [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 134-135]. Variables [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 23-24]:

| variable | meaning | units | comment for this ring |
|---|---|---|---|
| LENGTH | length of the machine | m | must be 474.2 |
| ORBIT5 | -T = c Delta t component of the closed orbit | m | |
| ALFA | momentum compaction factor alpha_c | 1 | definition, sign and PT-or-delta basis not given in the manual; see below |
| GAMMATR | transition gamma gamma_tr | 1 | behaviour for alpha_c < 0 not given; see below |
| Q1, Q2 | horizontal, vertical tune | 1 | full tune (integer part included) |
| DQ1, DQ2 | chromaticity, defined as dQ/dp_t | 1 | conflict on p_t versus delta, see below |
| BETXMAX, BETYMAX | largest beta_x, beta_y | m | requirement 10 |
| DXMAX, DYMAX | maximum of abs(D_x), abs(D_y) | m | PT-based: multiply by beta_rel |
| DXRMS, DYRMS | r.m.s. of D_x, D_y | m | PT-based |
| XCOMAX, YCOMAX | maximum abs closed-orbit deviation | m | |
| XCORMS (printed XRMS in the variable list), YCORMS | r.m.s. closed orbit | m | |
| DELTAP | Delta p/p_0 of this row | 1 | |
| SYNCH_1 ... SYNCH_6, SYNCH_8 | radiation integrals (no SYNCH_7) | | irrelevant for protons |

Reading SUMM: `value, table(summ, q1), table(summ, q2), table(summ, dq1), table(summ, alfa), table(summ, gammatr), table(summ, betxmax), table(summ, betymax), table(summ, dxmax), table(summ, length);` [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 32] [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 135]. Note: the manual's variable list says XRMS for the horizontal orbit r.m.s.; the Primer's output and the SUMM printout use XCORMS [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 23] [madx_primer p. 11, 23].

Note (not in source): BETXMAX, BETYMAX and DXMAX are taken over the rows of the TWISS table, i.e. at element ends (or centres with CENTRE). A beta maximum inside a long quadrupole or a dispersion maximum inside a long bend can be slightly higher than the tabulated value; use `SELECT, FLAG=interpolate, STEP=0.1;` when the exact peak matters for requirement 10.

Primer SPS example of a SUMM printout (6912 m, 450 GeV) [madx_primer p. 10-11, 22]:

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

Note (not in source): 1/sqrt(1.6807003e-3) = 24.392, equal to GAMMATR, and ALFA is positive for this FODO lattice, so in this example ALFA is the usual positive momentum compaction and GAMMATR = 1/sqrt(ALFA). At 450 GeV beta_rel = 0.999998, so this example cannot tell whether ALFA, DQ1 and DX are per p_t or per delta.

## PT versus delta-p: converting MAD-X dispersion and chromaticity

This section matters most at injection. Getting it wrong changes the dispersion by 16 percent at 0.8 GeV.

### What the manual says

1. MAD-X uses PT = Delta E/(p_s c) as longitudinal variable, not DELTAP = Delta p/p_0. "In MAD-X, DELTAP is converted to PT, which is used as longitudinal variable. Dispersive and chromatic functions are hence derivatives with respect to PT" [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 135] [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 22].
2. Definitions: DX = dx/dp_t, DPX = (dp_x/dp_t)/p_s, DDX = (1/2) d^2x/dp_t^2, DMUX = d mu_x/dp_t, and in SUMM DQ1 = dQ_1/dp_t, DQ2 = dQ_2/dp_t [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 22-23].
3. Rule: since PT is approximately BETA x DELTAP, "the functions given by MAD-X must be multiplied by BETA a number of times equal to the order of the derivative to get the functions given in the literature" [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 22-24]. BETA is v/c of the reference particle (the manual mislabels it "the relativistic Lorentz factor"; Chapter 39 shows it is v_0/c).
4. Derivation (Chapter 39, with c = 1) [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 272-273] [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 135]:
   - p_t = (E - E_0)/P_0 (39.1), delta = (P - P_0)/P_0 (39.2), E = sqrt(P^2 + m_0^2) = sqrt(P_0^2 (1 + delta)^2 + m_0^2) (39.3), E = P_0 p_t + E_0 = P_0 p_t + P_0/beta_0 (39.4).
   - Squaring and using P_0^2/beta_0^2 = P_0^2 + m_0^2 (39.6): 1 + delta = sqrt(p_t^2 + 2 p_t/beta_0 + 1) (39.8), i.e. 2 delta + delta^2 = p_t^2 + 2 p_t/beta_0 (39.9).
   - To first order: p_t = beta_0 delta (39.10).
5. The conflicting statement about CHROM: with the CHROM flag, the chromaticities "are recomputed by calculating tunes explicitly at DELTAP and at DELTAP+1.e-6; the tune difference divided by 1.e-6 gives the chromaticity" [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 132-133]. Read literally, that is dQ/d delta, not dQ/dp_t as the SUMM definition says (p. 23). The manual does not say whether the 1e-6 step is converted to PT before dividing. The two statements cannot both be literally true at beta_0 < 1. They also leave open whether DQ1 without CHROM (from the first- and second-order maps, p. 132-133) and DQ1 with CHROM use the same basis.
6. Chapter 38 (recipes and pitfalls) restates it for the dispersion: "the derivative giving the dispersion is not taken with respect to Delta p/p but with respect to PT, so the dispersion is divided by the relativistic beta", "annoying for low energy machines" [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 269]. It also notes that with coupling MAD-X "seems to ignore the coupling in the chromaticity" (under investigation) [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 269].
7. The repository script `booster_simplified.madx` applies the correction for the dispersion: `etax := beta*table(twiss,dx); detax := beta*table(twiss,dpx);` with `beta = momentum/etotal`, selected as TWISS columns, under the comment "Define dispersion correctly" [booster_simplified_madx l. 14-16, 21]. It does not convert the chromaticity (its targets are zero, where the convention does not matter) [booster_simplified_madx l. 31].

### Conversion formulas

With beta_0 = v/c of the reference particle and delta = Delta p/p_0:

- Dispersion: D_x = dx/d delta = (dx/dp_t)(dp_t/d delta) = beta_0 DX. So D_x(literature) = beta_0 x DX(MAD-X). Same for DY, DXMAX, DXRMS, DYMAX, DYRMS.
- Dispersion slope: D'_x = beta_0 DPX.
- Chromaticity, if DQ1 is dQ/dp_t (definition on p. 23): xi_x = dQ_x/d delta = beta_0 DQ1. If instead DQ1 from CHROM is already dQ/d delta (p. 133 read literally), then xi_x = DQ1. The test below decides.
- Second order. DDX = (1/2) d^2x/dp_t^2 [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 23]. The general rule of the manual gives the literature value as beta_0^2 times the MAD-X value. Chapter 38 adds that DDX, DDPX, DDY, DDPY are "not the second-order derivative with respect to Delta p/p"; "to get the second-order derivative multiply the value by 2"; PTC_TWISS and PTC_NORMAL give proper derivatives to all orders [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 269]. Note (not in source): the exact chain rule also has a term from the curvature of p_t(delta). Expanding 39.8, p_t = -1/beta_0 + sqrt(1/beta_0^2 + 2 delta + delta^2) = beta_0 delta + beta_0 delta^2/(2 gamma_0^2) + O(delta^3) (expand sqrt(A + u) with A = 1/beta_0^2, u = 2 delta + delta^2: sqrt(A + u) = 1/beta_0 + beta_0 u/2 - beta_0^3 u^2/8 + ..., and beta_0 (1 - beta_0^2) = beta_0/gamma_0^2). With x = DX p_t + DDX p_t^2 + ..., the coefficient of delta^2 is D2_x = beta_0^2 DDX + beta_0 DX/(2 gamma_0^2), and d^2x/d delta^2 = 2 beta_0^2 DDX + beta_0 DX/gamma_0^2. At 0.8 GeV, 1/gamma_0^2 = 0.291, so the extra term is not small; the "multiply by 2" and "multiply by beta_0^2" rules are only the leading term.
- Chapter 38 also states that the TWISS module works internally in (x, x'), not in the advertised canonical (x, p_x) [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 269], and Chapter 37 gives beta_x(MAD) = beta_x(Courant-Snyder) (1 + delta), alpha equal, gamma_x(MAD) = gamma_x(CS)/(1 + delta): identical on momentum (delta = 0) [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 268].
- PTC alternative: PTC_CREATE_LAYOUT with `time=false` uses Delta p/p as the longitudinal variable and "delivers the proper dispersion" (the sentence is cut off in the manual) [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 269]. PTC commands are not covered by the wiki (Ch. 32 to 36 left out).
- Momentum offsets entered as DELTAP are Delta p/p_0 (by definition [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 21]), but quantities entered as PT (APERTURE DP, TWISS PT=, tracking PT) are energy offsets: p_t = beta_0 delta to first order [madx_users_guide/05_ch21_ch23_match_aperture p. 163].

Note (not in source): numbers for this ring.

| | injection T = 0.8 GeV | extraction T = 8 GeV |
|---|---|---|
| beta_0 | 0.841811 | 0.994475 |
| D_x(literature) / DX(MAD-X) | 0.8418 | 0.9945 |
| DX(MAD-X) / D_x(literature) | 1.1879 | 1.0056 |
| example: MAD-X prints DXMAX = 3.000 m | true D_x max = 2.525 m | true D_x max = 2.983 m |
| example: MAD-X prints DQ1 = -6.00 (if per p_t) | xi_x = -5.05 | xi_x = -5.97 |
| delta to enter as PT for delta = 1e-3 | p_t = 0.842e-3 | p_t = 0.994e-3 |

So the same lattice (same K values) prints different DX and DQ1 at the two energies, although the physical dispersion D_x and chromaticity xi_x (per delta) are the same. The printed DX at injection is 18.8 percent larger than the true dispersion (the true dispersion is 15.8 percent smaller than the printout). Always state which convention a number is in. The other wiki pages (and the reference lattice papers) quote dispersion as dx/d delta.

Consequences:
- Beam size from dispersion: sigma_x = sqrt(beta_x eps_x + (D_x sigma_delta)^2) with D_x = beta_0 DX and sigma_delta = Delta p/p; or equivalently with DX and sigma_pt = beta_0 sigma_delta.
- Momentum compaction by hand: alpha_c = (1/C) integral of D_x/rho ds with D_x = beta_0 DX (Note (not in source): standard definition, see `transition_energy_and_momentum_compaction.md`).
- MATCH targets on DX: a target of zero (dispersion-free straight) is the same in both conventions. A non-zero target must be converted: DX_target = D_x(wanted)/beta_0. A chromaticity target in GLOBAL (DQ1=...) is in MAD-X's convention.
- Many lattice codes and papers quote dispersion and chromaticity per delta; comparisons with the reference lattices must convert.

### Test run that settles the conventions (Note (not in source))

The test uses only commands documented in the manual: TWISS with DELTAP (which by definition is Delta p/p_0), the closed-orbit columns X, and the SUMM variables. Run it on the actual lattice (or any periodic cell with bends) at injection energy, where beta_0 = 0.8418 and the two conventions differ by 18.8 percent.

```
! Note (not in source): assembled from TWISS DELTAP and table access
! [madx_users_guide/04 p. 132-135] [madx_users_guide/01 p. 32]
! units: GeV, m; delta = Delta p / p_0
BEAM, PARTICLE=PROTON, ENERGY=0.8+PMASS, SEQUENCE=ring;   ! beta_0 = 0.841811
USE, SEQUENCE=ring;
d = 1.0e-4;                                    ! momentum step (Delta p / p_0)

TWISS;                                         ! on momentum, no CHROM
q1_0 = table(summ,q1);  dq1_map = table(summ,dq1);
dx_mad = table(twiss,qf1,dx);                  ! DX at a chosen element (named, not an auto drift)
alfa_0 = table(summ,alfa);  gtr_0 = table(summ,gammatr);

TWISS, CHROM;                                  ! same, with CHROM
dq1_chrom = table(summ,dq1);

TWISS, DELTAP=+d;                              ! off-momentum closed orbit and tune
q1_p = table(summ,q1);  x_p = table(twiss,qf1,x);
TWISS, DELTAP=-d;
q1_m = table(summ,q1);  x_m = table(twiss,qf1,x);

xi_fd = (q1_p - q1_m)/(2*d);                   ! dQ1/d delta by finite difference
dx_fd = (x_p - x_m)/(2*d);                     ! dx/d delta by finite difference
beta0 = beam%ring->beta;                       ! v/c of the beam attached to ring, read only [madx_users_guide/02 p. 61-62]
value, beta0, xi_fd, dq1_map, dq1_chrom, dx_fd, dx_mad, beta0*dx_mad, beta0*dq1_map;
value, alfa_0, gtr_0, 1/sqrt(abs(alfa_0));
```

Reading the result:
- If dx_fd = beta0 x dx_mad, DX is per p_t, as the manual says. If dx_fd = dx_mad, DX is per delta.
- If xi_fd = beta0 x dq1_map, DQ1 without CHROM is per p_t. If xi_fd = dq1_chrom, CHROM gives dQ/d delta (p. 133 literal); if xi_fd = beta0 x dq1_chrom, CHROM gives dQ/dp_t (p. 23).
- Repeat with ENERGY = 8.0 + PMASS: for the same K values, xi_fd and dx_fd (per delta) must be unchanged, while the per-p_t quantities change by the ratio of beta_0 (0.9945/0.8418 = 1.181).
- Repeat for ALFA: if ALFA is a pure lattice property per delta, it is the same at both energies. Compare it with the hand value (1/C) sum over bends of (beta0 x DX at the bend centre) x ANGLE (use `TWISS, CENTRE` for bend-centre values).
- A step d = 1e-4 keeps second-order terms (DDX d, of order 1e-4 relative) well below the 19 percent effect that is being measured. Note: `table(twiss,qf1,x)` needs a uniquely named element; unnamed drifts cannot be accessed [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 33].

Write the outcome into the logbook of the design and use the same convention everywhere afterwards.

## ALFA, GAMMATR, negative momentum compaction and unstable lattices: what to check

The theory of momentum compaction and transition is in `transition_energy_and_momentum_compaction.md`. What MAD-X documents about the numbers it prints:

- SUMM lists ALFA as "momentum compaction factor alpha_c" and GAMMATR as "transition energy gamma_tr", both dimensionless; the manual gives no formula for either, no sign convention for ALFA, and does not say whether ALFA is per delta or per p_t [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 23] [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 134-135].
- The BEAM chapter gives the slip factor eta = 1/gamma^2 - 1/gamma_t^2 (Eq. 7.3), so eta > 0 below transition, and treats gamma_t as real [madx_users_guide/02_ch03-09_control_beam_seqedit p. 60]. The beam block holds ALFA and DTBYDS (phase slip factor) as variables "computed by modules" [madx_users_guide/02_ch03-09_control_beam_seqedit p. 60-61]; which module fills them is not stated.
- In the only printed example (SPS, FODO), ALFA = +1.6807e-3 and GAMMATR = 24.392 = 1/sqrt(ALFA) [madx_primer p. 22]. With errors, ALFA = 1.6804423e-3 and GAMMATR = 24.394290 [madx_primer p. 40].
- The manual does not say what GAMMATR is when alpha_c < 0 (imaginary gamma_t in the usual notation). It also does not say what TWISS does when no stable periodic solution exists (e.g. a cell phase advance above 180 degrees, |Tr M| > 2), and gives no message text [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 140-142]. It documents only that the closed orbit may not converge in a machine with errors (use THREADER or COGUESS) and that Edwards-Teng parameters fail near full coupling.

Note (not in source): numerical conditions for no transition crossing between 0.8 and 8 GeV kinetic energy, from gamma_t = 1/sqrt(alpha_c) and the gamma values above: either alpha_c < 0 (no real gamma_t), or gamma_t > 9.526 (0 < alpha_c < 1/9.526^2 = 0.01102), or gamma_t < 1.853 (alpha_c > 0.2914, above transition at injection). Margins and the choice between these are in `transition_energy_and_momentum_compaction.md`.

Things to check in the first runs (Note (not in source)):
1. Sign of ALFA: run a plain FODO ring (positive alpha_c expected) and confirm ALFA > 0 and GAMMATR = 1/sqrt(ALFA).
2. Negative momentum compaction: build or tune a lattice to alpha_c < 0 (for a flexible-momentum-compaction cell see `transition_free_lattices.md`) and record what MAD-X prints for ALFA and GAMMATR (negative number, zero, NaN, or a warning). Until this is known, use ALFA (not GAMMATR) as the design quantity and in MATCH constraints, because a GAMMATR target has no meaning when alpha_c < 0.
3. Basis of ALFA: as in the PT test above, compare ALFA at 0.8 and 8 GeV for the same strengths, and with the hand integral of beta_0 DX/rho over the bends.
4. Unstable lattice: deliberately set a quadrupole family too strong (cell phase advance above 180 degrees) and record the message, whether the TWISS and SUMM tables are created, and what `table(summ,q1)` returns afterwards. In scans and in MATCH with USE_MACRO, a failed TWISS must not be mistaken for a good one: check that the SUMM table was refreshed (for example set a sentinel variable before TWISS and test LENGTH or Q1 after it).
5. Tunes: Q1, Q2 in SUMM are the full tunes (integer included, e.g. 26.58 in the SPS example [madx_primer p. 22]); MUX at the last element equals Q1 [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 22].

## MATCH: tunes, chromaticity, periodic optics, beta limits, gamma_t

### Structure

```
MATCH, SEQUENCE=name;          ! periodic (cell) mode: no initial values
   VARY, NAME=kqf, STEP=1.0e-6, LOWER=..., UPPER=...;
   CONSTRAINT, SEQUENCE=name, RANGE=..., BETX<..., DX=...;
   GLOBAL, SEQUENCE=name, Q1=..., Q2=...;
   LMDIF, CALLS=1000, TOLERANCE=1.0e-10;
ENDMATCH;
```

At least one sequence must be USEd before MATCH [madx_users_guide/05_ch21_ch23_match_aperture p. 143]. ENDMATCH ends the block and deletes the matching tables; after it, varied attributes keep the value from the last successful iteration [madx_users_guide/05_ch21_ch23_match_aperture p. 144, 147]. The variables must enter the elements through deferred expressions (`K1 := kqf`), or the result is not used by later TWISS [madx_primer p. 13] [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 38]. Note (not in source): end every MATCH with a fresh `TWISS;` and print the result, and read the final penalty value in the MATCH output; LMDIF stops at CALLS even if the constraints are not met.

Modes [madx_users_guide/05_ch21_ch23_match_aperture p. 144-146]:
- Periodic (cell) matching: `MATCH, SEQUENCE=s;` with no initial values; periodicity of the optical functions at the start and end of the range is enforced. This is the mode for a ring or a ring cell.
- Initial-value (insertion) matching: `MATCH, SEQUENCE=s, BETA0=bini;` (from SAVEBETA) or `MATCH, SEQUENCE=s, BETX=..., ALFX=..., BETY=..., ALFY=..., DX=..., DPX=...;`. Explicit values override BETA0 values.
- Several sequences at once: `MATCH, SEQUENCE=line1, cell1, BETA0=bini1, bini2;`.
- `SLOW` flag: old procedure, needed for MVAR columns and some parameters.
- TWISS options passed to every internal TWISS: RMATRIX (constraints on RE11..RE66), CHROM (constraints on WX, PHIX, ... and the CHROM chromaticity computation), TAPERING [madx_users_guide/05_ch21_ch23_match_aperture p. 146-147].
- `VLENGTH` flag: vary element lengths (s positions) during matching; an example in the madx-examples repository matches s positions with VLENGTH and with USE_MACRO [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 112] [madx_users_guide/05_ch21_ch23_match_aperture p. 156].

### VARY

`VARY, NAME=variable, STEP=real, LOWER=real, UPPER=real, SLOPE=integer, OPT=real;` NAME is a global parameter (`kqf`) or an element attribute (`QL11->K1`). STEP is the initial step (MAD-X guesses one if absent, "this may not always work"). LOWER and UPPER are limits; a parameter leaving the limits is put back inside, and after more than 20 such rescalings the match stops (remove the variable or change the limits). SLOPE (+1 only increase, -1 only decrease) and OPT are for JACOBIAN only [madx_users_guide/05_ch21_ch23_match_aperture p. 147-148]. Example with limits: `VARY, NAME=Q15->K1, STEP=0.0001, LOWER=0.0, UPPER=0.08;` [madx_users_guide/05_ch21_ch23_match_aperture p. 147]. Note (not in source): use LOWER and UPPER to keep the quadrupole gradients within what a conventional magnet can do: UPPER = G_max/(B rho) at 8 GeV, e.g. G_max = 10 T/m gives |K1| < 10/29.65 = 0.337 m^-2. Gradient limits are in `magnets_rapid_cycling.md`.

### CONSTRAINT (local)

`CONSTRAINT, SEQUENCE=s, RANGE=position or pos1/pos2, <function> = | < | > value;` Constrainable: BETX, ALFX, MUX, BETY, ALFY, MUY, X, PX, Y, PY, DX, DPX, DY, DPY; with CHROM WX, WY, PHIX, PHIY, DMUX, DMUY, DDX, DDY, DDPX, DDPY; with RMATRIX RE11..RE66; and MVAR1..MVAR4 [madx_users_guide/05_ch21_ch23_match_aperture p. 148-149]. Forms: `BETX > v` (lower limit), `BETX < v` (upper limit), `BETX < v1, BETX > v2` (both), `BETX = v` (target) [madx_users_guide/05_ch21_ch23_match_aperture p. 148]. A SAVEBETA block can be the target: `CONSTRAINT, ..., BETA0=name, MUX=..., MUY=...;` constrains all functions to the block values [madx_users_guide/05_ch21_ch23_match_aperture p. 149].

Order rule: when several CONSTRAINTs act on the same element, the last one is used. Put a range limit first and the single-element target after it [madx_users_guide/05_ch21_ch23_match_aperture p. 148]:

```
CONSTRAINT, SEQUENCE=seqname, RANGE=marker1/marker2, BETX<200.0;
CONSTRAINT, SEQUENCE=seqname, RANGE=name1/marker2, BETX=100.0;
```

User variables: `MVAR1 := table(twiss,dx)/sqrt(table(twiss,betx));` (normalized dispersion), selected into the TWISS table (`SELECT, FLAG=twiss, COLUMN=keyword, name, s, betx, dx, mvar1;`) and constrained as `CONSTRAINT, ..., MVAR1=target;` (four are available, MVAR1 to MVAR4; may need SLOW) [madx_users_guide/05_ch21_ch23_match_aperture p. 146, 149].

### GLOBAL (tunes and chromaticities)

`GLOBAL, SEQUENCE=s, Q1=real, DQ1=real, Q2=real, DQ2=real;` gives target tunes and chromaticities of the whole sequence [madx_users_guide/05_ch21_ch23_match_aperture p. 149-150] [madx_primer p. 13]. DQ1, DQ2 targets are in MAD-X's convention (see the PT section). There is no GLOBAL or CONSTRAINT keyword for ALFA, GAMMATR, BETXMAX or DXMAX [madx_users_guide/05_ch21_ch23_match_aperture p. 149-150].

### WEIGHT and GWEIGHT

The penalty is the sum of squared constraint errors, each multiplied by its weight [madx_users_guide/05_ch21_ch23_match_aperture p. 150]. `WEIGHT, BETX=..., DX=..., ...;` and `GWEIGHT, Q1=..., DQ1=..., ...;` change the weights, valid until changed again. In USE_MACRO mode, `CONSTRAINT, WEIGHT=2, EXPR=...;` [madx_users_guide/05_ch21_ch23_match_aperture p. 153]. Default weights (Table 21.1) [madx_users_guide/05_ch21_ch23_match_aperture p. 151]:

| name | weight | name | weight | name | weight |
|---|---|---|---|---|---|
| BETX, BETY | 1 | ALFX, ALFY | 10 | MUX, MUY | 10 |
| X, Y, T | 10 | PX, PY, PT | 100 | | |
| DX, DY | 10 | DPX, DPY | 100 | | |
| WX, WY, PHIX, PHIY, DMUX, DMUY | 1 | DDX, DDY, DDPX, DDPY | 1 | MVARi | 10 |
| Q1, Q2 | 10 | DQ1, DQ2 | 1 | | |

Note (not in source): the weights multiply errors in different units (beta in m, alpha dimensionless); a 1 m error on a 20 m beta and a 0.1 error on alpha count the same with the default weights 1 and 10. Adjust weights when a constraint is not met.

### Minimisers

[madx_users_guide/05_ch21_ch23_match_aperture p. 150-153]

| method | syntax | defaults | what the manual says |
|---|---|---|---|
| LMDIF | `LMDIF, CALLS=integer, TOLERANCE=real;` | 1000, 1e-6 | least squares with numerical derivatives; "the fastest minimisation method available in MAD-X" |
| MIGRAD | `MIGRAD, CALLS=, TOLERANCE=, STRATEGY=;` | 1000, 1e-6, 1 | gradient minimisation |
| SIMPLEX | `SIMPLEX, CALLS=, TOLERANCE=;` | 1000, 1e-6 | simplex method |
| JACOBIAN | `JACOBIAN, CALLS=, TOLERANCE=, REPEAT=, STRATEGY=, BISEC=, COOL=, BALANCE=, RANDOM=;` | 30, 1e-6, 1, 3 | Newton method; QR or LQ decomposition for over- or under-determined systems. STRATEGY 1 resets variables beyond limits, 2 prints the Jacobian and exits, 3 disables variables beyond limits while keeping at least as many variables as constraints. BISEC (e.g. 6) lowers the chance of divergence but raises the chance of a local minimum. COOL/BALANCE pull variables toward the middle of their limits or toward OPT; RANDOM perturbs them by (1 + r u), u uniform in (-0.5, 0.5) |

Choice (from the manual's statements; Note (not in source) for the combination): LMDIF first. If variables run into their limits or the system has more variables than constraints, JACOBIAN with STRATEGY=3. If LMDIF stalls in a local minimum, SIMPLEX or a JACOBIAN with RANDOM, then LMDIF again. The Primer uses `LMDIF, CALLS=10, TOLERANCE=1.0E-21;` for tunes and chromaticity and `CALLS=100` for an insertion [madx_primer p. 13-14]; a tolerance of 1e-21 is effectively "use all CALLS".

### USE_MACRO: matching any expression (route for gamma_t, alpha_c, peak beta)

```
MATCH, USE_MACRO;
   VARY, ...;
   m1: MACRO = { TWISS, SEQUENCE=s; };
   CONSTRAINT, EXPR = lhs = rhs;
   CONSTRAINT, WEIGHT=2, EXPR = lhs < rhs;
   LMDIF, ...;
ENDMATCH;
```

Each evaluation of the penalty runs the macros in order and evaluates the constraints after each macro; lhs and rhs are any MAD-X expressions [madx_users_guide/05_ch21_ch23_match_aperture p. 153-154]. The manual's example matches chromaticities through the SUMM table [madx_users_guide/05_ch21_ch23_match_aperture p. 154-155]:

```
MATCH,USE_MACRO;
    VARY, NAME=KSF.B1, STEP=0.00001;
    VARY, NAME=KSD.B1, STEP=0.00001;
    M1: MACRO={ TWISS,SEQUENCE=LHCB1; };
    CONSTRAINT, EXPR= TABLE(SUMM,DQ1)=QPRIME;
    CONSTRAINT, EXPR= TABLE(SUMM,DQ2)=QPRIME;
    LMDIF, CALLS=10, TOLERANCE=1.0E-21;
ENDMATCH;
```

The manual has no direct constraint for gamma_t or alpha_c [madx_users_guide/05_ch21_ch23_match_aperture p. 149-150]. Since ALFA, GAMMATR, BETXMAX, BETYMAX and DXMAX are SUMM variables, the same TABLE(SUMM, ...) route applies to them. Note (not in source): assembled from the example above and the SUMM variable list [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 23]; the manual shows only DQ1, DQ2 in this form:

```
! Note (not in source): assembled from [madx_users_guide/05 p. 153-155] and [madx_users_guide/01 p. 23]
MATCH, USE_MACRO;
   VARY, NAME=kqf, STEP=1.0e-6, LOWER=0.0,  UPPER=0.3;     ! m^-2
   VARY, NAME=kqd, STEP=1.0e-6, LOWER=-0.3, UPPER=0.0;
   VARY, NAME=kqt, STEP=1.0e-6, LOWER=-0.3, UPPER=0.3;     ! a third family that shapes the dispersion
   m1: MACRO = { TWISS; };
   CONSTRAINT, EXPR = table(summ,q1) = 6.80;
   CONSTRAINT, EXPR = table(summ,q2) = 6.75;
   CONSTRAINT, EXPR = table(summ,alfa) < -0.001;           ! negative momentum compaction, or:
!  CONSTRAINT, EXPR = table(summ,gammatr) > 11.0;          ! real gamma_t above 9.53 with margin
   CONSTRAINT, WEIGHT=0.1, EXPR = table(summ,betxmax) < 25.0;   ! m, requirement 10
   CONSTRAINT, WEIGHT=0.1, EXPR = table(summ,betymax) < 25.0;
   LMDIF, CALLS=2000, TOLERANCE=1.0e-12;
ENDMATCH;
TWISS;
value, table(summ,q1), table(summ,q2), table(summ,alfa), table(summ,gammatr),
       table(summ,betxmax), table(summ,betymax), table(summ,dxmax);
```

The tune values, limits and the third family here are placeholders, not recommendations; the working point is discussed in `space_charge_apertures_and_beam_parameters.md` and `lattice_design_principles.md`. Use the ALFA form until the GAMMATR behaviour for alpha_c < 0 has been checked (previous section). Whether ALFA is per delta or per p_t (previous sections) changes the target value; establish it first.

Other routes to gamma_t (Note (not in source)): (a) constrain the dispersion pattern instead: for a given layout alpha_c follows from D_x in the bends, so a periodic cell match with DX targets at chosen points sets alpha_c; (b) MVARi as per-element user columns cannot hold a SUMM value directly but can hold expressions of TWISS columns such as normalized dispersion.

### Matching recipes for a ring

From the manual and the Primer (the grouping is the writer's):
1. Cell phase advance (periodic): `USE, SEQUENCE=cell; MATCH, SEQUENCE=cell; VARY, NAME=kqf, STEP=1e-6; VARY, NAME=kqd, STEP=1e-6; CONSTRAINT, SEQUENCE=cell, RANGE=#E, MUX=0.25, MUY=0.25; LMDIF, CALLS=1000, TOLERANCE=1e-10; ENDMATCH;` [madx_users_guide/05_ch21_ch23_match_aperture p. 144-145]. (0.25 = 90 degrees per cell, a placeholder.)
2. Ring tunes [madx_primer p. 13]:
```
MATCH, SEQUENCE=CASSPS;
VARY,NAME=KQF, STEP=0.00001;
VARY,NAME=KQD, STEP=0.00001;
GLOBAL,SEQUENCE=CASSPS,Q1=26.58;
GLOBAL,SEQUENCE=CASSPS,Q2=26.62;
LMDIF, CALLS=10, TOLERANCE=1.0E-21;
ENDMATCH;
```
3. Chromaticity with sextupole families [madx_primer p. 13]:
```
MATCH, SEQUENCE=CASSPS;
VARY,NAME=KSF, STEP=0.00001;
VARY,NAME=KSD, STEP=0.00001;
GLOBAL,SEQUENCE=CASSPS,DQ1=0.0;
GLOBAL,SEQUENCE=CASSPS,DQ2=0.0;
LMDIF, CALLS=10, TOLERANCE=1.0E-21;
ENDMATCH;
```
4. Dispersion-free straight in a periodic ring: periodic mode plus `CONSTRAINT, SEQUENCE=ring, RANGE=mid_ls, DX=0, DPX=0;` at a marker in the straight (zero is the same in both conventions). Note (not in source): assembled from the CONSTRAINT syntax [madx_users_guide/05_ch21_ch23_match_aperture p. 148-149].
5. Upper limits on beta over the whole ring: `CONSTRAINT, SEQUENCE=ring, RANGE=#S/#E, BETX<25, BETY<25;` placed before any point targets (order rule). Note (not in source): this is the CONSTRAINT range syntax with `#S/#E` [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 104]; constraints are evaluated at element ends (or interpolation points), not inside elements.
6. Insertion matched between periodic cells: `SAVEBETA, LABEL=bini, PLACE=#E, SEQUENCE=cell; TWISS;` on the cell, then `USE, SEQUENCE=insert; MATCH, SEQUENCE=insert, BETA0=bini; CONSTRAINT, SEQUENCE=insert, RANGE=#E, BETA0=bini, MUX=..., MUY=...;` [madx_users_guide/05_ch21_ch23_match_aperture p. 145, 149]. The Primer's symmetric insertion [madx_primer p. 14]:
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
7. Closed orbit bump with correctors (orbit matching) [madx_primer p. 14, 27]:
```
MATCH,ORBIT;
CONSTRAINT,RANGE=BPMV5,Y=0.0,PY=0.0;
CONSTRAINT,RANGE=BPMV8,Y=0.005;
CONSTRAINT,RANGE=BPMV11,Y=0.0,PY=0.0;
VARY,NAME=KCV7,STEP=0.0001;
VARY,NAME=KCV9,STEP=0.0001;
VARY,NAME=KCV10,STEP=0.0001;
LMDIF,CALLS=100,TOLERANCE=1.0E-20;
ENDMATCH;
```
The SPS result: Y = 5.000 mm at BPMV8, back to 1e-17 m after CV10; Q1, Q2 unchanged to 1e-5 [madx_primer p. 28-29]. Note (not in source): this is the tool for the injection painting bump and the extraction bump.

## SURVEY: geometry, closure and the tunnel

```
SURVEY, SEQUENCE=string, FILE=string, PERM_ALIGN_SURVEY=logical,
        X0=real, Y0=real, Z0=real, THETA0=real, PHI0=real, PSI0=real;
```

[madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 130-131]
- Computes the global coordinates of all elements for installation. Results go to the internal table "survey" and to FILE (default name "survey"). Each row gives the global coordinates at the END of the element.
- X0, Y0, Z0 (m, default 0) and THETA0, PHI0, PSI0 (rad, default 0) are the start position and angles. Default: start at the origin heading along +Z.
- SEQUENCE is "actually ignored in favor of the previous USE": always USE the ring first.
- Only the element lengths and the bend angles of SBEND, RBEND, thin MULTIPOLE and thin RFMULTIPOLE count. Angles given through KNL/KSL of other elements are ignored by SURVEY.
- PERM_ALIGN_SURVEY=true includes permanent misalignments, with entry (.ENT) and exit (.EXI) rows.
- Warning: converting a thick lattice to thin lenses with MAKETHIN changes the circumference; "only the thick-lens structure must be used for practical purposes" [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 130-131].
- The manual does not list the columns of the survey table. It defines X, Y, Z, THETA, PHI, PSI (Chapter 1) and uses `tabstring(survey,name,10)` [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 15-16, 33]. Note (not in source): the column selection by `SELECT, FLAG=survey, COLUMN=...` works by analogy with twiss but is not stated; with no SELECT, write the default columns and read the header.
- LHC example with real site coordinates [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 130]:
```
REAL CONST R0 = 1.0;
USE, SEQUENCE=lhcb1;
SURVEY, X0=-2202.21027, Y0=2359.00656, Z0=2710.63882,
        THETA0=-4.315508007, PHI0=0.0124279564, PSI0=-0.0065309236,
        FILE=survey.lhcb1;
```
- Element-placement test from the manual: a 1.000001 m quadrupole in a 2 m sequence; SURVEY shows 2.0000005 m [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 112-113].

Fitting the ring in the tunnel (Note (not in source); the commands are the manual's, the procedure is the writer's):
1. Start the ring at a marker in a straight section (CYCLE if needed) and run `USE, SEQUENCE=ring; SURVEY, FILE="ring.survey";`.
2. Closure: the last row must return to X = X0, Z = Z0 within the requirement tolerance, and THETA must have changed by 2 pi in magnitude (by the sign convention of the bend matrix, a ring of positive bends turns THETA by -2 pi; verify). Y and PHI stay 0 for a flat ring. A non-closure means the bend angles do not sum to 2 pi or the orbit geometry is inconsistent with the straight-section layout.
3. Compare the X, Z of each row with the tunnel centre line. For a ring with equal arcs the reference orbit is a polygon with rounded corners; the radial distance r = sqrt((X - Xc)^2 + (Z - Zc)^2) from the ring centre (Xc, Zc) along the ring gives the radial excursion that must fit in the tunnel width. SURVEY gives only the reference orbit; the transverse size of magnets and the aisle must be added by hand. Tunnel dimensions and the present Booster geometry: `booster_tunnel_and_footprint.md`.
4. The entrance coordinates of an element are the exit coordinates of the previous row.

## APERTURE: physical aperture and beam stay-clear n1

### Attaching apertures to elements

`..., APERTYPE=string, APERTURE={values}, APER_OFFSET={values}, APER_TOL={values}, ...` on any element or class except DRIFT; minimum APERTYPE and APERTURE. Derived elements inherit them; MAKETHIN slices inherit the aperture of their thick original [madx_users_guide/05_ch21_ch23_match_aperture p. 159-162]. Types (Table 23.1, lengths m, angles rad) [madx_users_guide/05_ch21_ch23_match_aperture p. 160]:

| APERTYPE | values |
|---|---|
| CIRCLE | radius |
| RECTANGLE | half width, half height |
| ELLIPSE | horizontal, vertical semi-axes |
| RECTCIRCLE (= LHCSCREEN) | half width, half height of rectangle, circle radius |
| RECTELLIPSE | half width, half height of rectangle, horizontal and vertical ellipse semi-axes |
| RACETRACK | half width, half height, horizontal and vertical semi-axes of the corner ellipses |
| OCTAGON | half width, half height, two angles of the cut corner (increasing) |
| "file name" | file of x y points of the outline; 2 optional values for a quick rectangle check |

Good practice in the manual: make the first two values the full horizontal and vertical extents (`APERTYPE=rectellipse, APERTURE={APX, APY, APX, APY}`); parameter meanings are inconsistent between types for historical reasons, so check them [madx_users_guide/05_ch21_ch23_match_aperture p. 161]. APER_TOL = {r, g, s} combines mechanical and alignment tolerance (meaning of r, g, s shown only in a sketch, Fig. 23.1) [madx_users_guide/05_ch21_ch23_match_aperture p. 162]. APER_OFFSET = {dx, dy} is used only by MAD-X tracking, ignored by APERTURE [madx_users_guide/05_ch21_ch23_match_aperture p. 162]. Example: `MB: SBEND, L=l.MB, APER_TOL={1.5, 1.1, 0};` (units as printed) [madx_users_guide/05_ch21_ch23_match_aperture p. 162].

### The APERTURE command

```
APERTURE, RANGE=range, DQF=real, DPARX=real, DPARY=real, BETAQFX=real, BBEAT=real,
          DP=real, COR=real, NCO=integer, HALO={real,real,real,real}, HALOFILE=filename,
          INTERVAL=real, SPEC=real, NOTSIMPLE=logical, TRUEPROFILE=filename,
          OFFSETELEM=filename, FILE=filename;
```

The module was written for the LHC and its defaults are LHC values. It slices each element (INTERVAL), takes the geometric emittances from BEAM and the optics from the LAST TWISS table, and computes n1, the largest halo (in beam sigma) that fits in the aperture, at each slice. BEAM must be defined properly; TWISS and APERTURE must be run on the same sequence with no USE in between (USE deletes the Twiss table). The minimum n1 is written to the Twiss table and to `beam->n1min` [madx_users_guide/05_ch21_ch23_match_aperture p. 162-164, 169].

| attribute | meaning | LHC default | what to set for this ring |
|---|---|---|---|
| DQF | peak linear dispersion dx/dp_t in the arc | 2.086 m | the ring's DXMAX (MAD-X units) |
| DPARX, DPARY | fractional parasitic dispersion | 0.273 | estimate from errors |
| BETAQFX | beta_x in the standard QF | 170.25 m | the ring's beta_x at the focusing quadrupole |
| BBEAT | beam-size increase factor (not beta) | 1.1 | from the beta-beat budget |
| DP | bucket edge momentum offset, in p_t (not delta) | 0.0015 | beta_0 x (Delta p/p)_max at the energy studied |
| COR | maximum radial closed-orbit uncertainty | 0.004 m | the corrected-orbit budget |
| NCO | azimuths per quadrant for the halo scan | 5 | |
| HALO | {n, r, h, v}: primary halo radius, secondary halo radial, horizontal, vertical cut (sigma) | {6, 8.4, 7.3, 7.3} | from the collimation design |
| INTERVAL | slice length | 1.0 m | |
| SPEC | specification line for plots | 0 | required n1 |
| FILE | output file | none | |

[madx_users_guide/05_ch21_ch23_match_aperture p. 163-164]. Spurious dispersion used (Eq. 23.1): D_spur(s) = D_m(s)(BBEAT - 1) + BBEAT sqrt(beta_m(s)) DQF DPARX / sqrt(BETAQFX); both +DP and -DP are checked [madx_users_guide/05_ch21_ch23_match_aperture p. 165]. The manual gives no closed formula for n1 [madx_users_guide/05_ch21_ch23_match_aperture p. 164]. Note (not in source): the emittances EX, EY in BEAM default to 1 m; without real emittances n1 is meaningless. For the Booster beam parameters (emittances at 0.8 and 8 GeV, momentum spread) see `space_charge_apertures_and_beam_parameters.md`; DP in p_t is beta_0 times the momentum offset, which at 0.8 GeV is 0.842 x Delta p/p.

Example (LHC) [madx_users_guide/05_ch21_ch23_match_aperture p. 169-170]:

```
use, period=lhcb1;
select, flag=twiss,range=mb.a14r1.b1/mb.a17r1.b1,column=keyword,name,
parent,k0l,k1l,s,betx,bety,n1;
twiss, file=twiss.b1.data, betx=beta.ip1, bety=beta.ip1, x=+x.ip1,
y=+y.ip1, py=+py.ip1;
select, flag=aperture, column=name,n1,x,dy;
aperture, range=mb.b14r1.b1/mb.a17r1.b1, spec=5.235;
plot,table=aperture,noline,vmin=0,vmax=10,haxis=s,vaxis=n1,spec,
on_elem,style=100;
```

Aperture table columns: name, n1 (sigma), n1x_m, n1y_m (m), apertype, aper_1..aper_4, rtol, xtol, ytol, s, betx, bety, dx, dy, x, y (interpolated), on_ap, on_elem, spec [madx_users_guide/05_ch21_ch23_match_aperture p. 170]. Print the minimum with `value, beam->n1min;` [madx_users_guide/05_ch21_ch23_match_aperture p. 162].

## PLOT (optional)

`PLOT, HAXIS=s, VAXIS1=betx, bety, VAXIS2=dx, RANGE=..., COLOUR=100, FILE="name";` plots table columns (up to 4 vertical axes, 10 variables; VAXIS and VAXIS1..4 are exclusive) through GNUPLOT into PostScript (`name.ps`); with HAXIS=s a drawing of the elements is put on top. INTERPOLATE interpolates the optics inside elements (calls TWISS internally with a range, which loses an earlier USE range and replaces stored expressions by values, "not yet fixed"). `SETPLOT, POST=2;` gives one EPS per plot [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 119-123]. The Primer: `plot, haxis=s, vaxis=betx, bety, colour=100, range=qd[10]/qd[16];` [madx_primer p. 22]. Note (not in source): plotting the TFS file with an external tool avoids the INTERPOLATE side effects.

## MAKETHIN: thin-lens slicing (only where needed)

MAKETHIN converts a thick sequence into thin slices (or simple thick slices) for MAD-X tracking or SixTrack export [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 172]. TWISS, MATCH, SURVEY and APERTURE work on thick elements and do not need it [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 174] [madx_primer p. 16]. For the Booster design, do not use MAKETHIN for the optics, the circumference or the geometry:
- Converting thick to thin changes the circumference; "this is unavoidable"; "only the thick-lens structure must be used for practical purposes" [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 130-131].
- With thin dipoles and no edge elements, tunes and phase advances can differ significantly from the thick sequence [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 174]. Thin lenses lose accuracy when magnets are long compared with the machine or when fringe fields matter [madx_primer p. 4].
- The new sequence has the same name and REPLACES the original in memory; reload the original if needed. USE is needed after MAKETHIN [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 172, 174].
- EALIGN and EFCOMP do not work on a MAKETHIN sequence until it is saved to a file and reloaded [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 172, 271].
- The sequence must use REFER=centre (the default) [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 172].

```
MAKETHIN, SEQUENCE=seqname, STYLE=string, MAKEDIPEDGE=logical;
SELECT, FLAG=makethin, RANGE=..., CLASS=..., PATTERN=..., THICK=logical, SLICE=integer;
```

- STYLE: TEAPOT (default except collimators; "a clear improvement over SIMPLE"), SIMPLE (equal slices at equidistant positions), COLLIM (collimators), HYBRID (default up to 5.02.05: TEAPOT up to 4 slices, SIMPLE above) [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 172].
- Default: one thin slice at the centre of every element, THICK=false. SLICE < 1 turns slicing off for the selected elements. THICK=true applies only to dipoles and quadrupoles (quadrupoles are cut into thick pieces with markers between them) [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 173].
- MAKEDIPEDGE (default true) generates DIPEDGE elements at bend ends to keep edge focusing from E1, E2, FINT, FINTX [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 172-173].
- Naming: a single thin element keeps its name; several thin slices are `name..1`, `name..2`, ... with a marker named `name` at the centre; thick slices get suffixes EN, BO, EX [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 175].
- RF cavities always become one thin slice [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 88].

Table 24.1, best choice for dipoles [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 174]:

| | THICK=false | THICK=true |
|---|---|---|
| MAKEDIPEDGE=false | backward compatibility (thin bends, no edges; optics can change a lot) | thick optics calculations (edge effects to second order, non-symplectic; TWISS very close to the original) |
| MAKEDIPEDGE=true | thin tracking (thin slices between DIPEDGE pairs, first-order edges) | thick tracking (thick bodies, edges in DIPEDGE) |

Hints [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 175]: compare tunes before and after and rematch tune and chromaticity; turn slicing off class by class to find the source of a change; one slice is enough for sextupoles and octupoles; more than four slices are rarely needed even for strong quadrupoles; FLATTEN before slicing if there are problems.

Examples [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 173]:

```
SELECT, FLAG=makethin, CLASS=rbend, THICK=true;              ! keep bends thick
SELECT, FLAG=makethin, CLASS=quadrupole, THICK=true, SLICE=3; ! 3 thick slices, 2 markers
SELECT, FLAG=makethin, CLASS=sextupole, SLICE=0;              ! no slicing for sextupoles
```

The Primer's tracking sequence: `MAKETHIN, SEQUENCE=CASSPS; USE, SEQUENCE=CASSPS; TRACK; ... START, X=..., PX=...; RUN, TURNS=1024; ENDTRACK;` [madx_primer p. 16-17]. Tracking (Ch. 31) and PTC (Ch. 32 to 36) were not ingested into the wiki; the Primer gives only the example `ptc_create_universe; ptc_create_layout, model=2, method=6, nst=10, exact; ptc_start, ...; ptc_track, icase=4, closed_orbit, dump, turns=1000, ffile=1; ptc_track_end; ptc_end;` without explaining the attributes [madx_primer p. 17].

## Errors and orbit correction

### General rules

[madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 176]
- Errors attach only to elements; FLATTEN a sequence that contains sub-sequences first.
- Assign errors after USE. Any later USE destroys them; ESAVE and SETERR save and restore them. `SET, SEQUENCE=...;` changes the active sequence without losing errors [madx_users_guide/02_ch03-09_control_beam_seqedit p. 46-47].
- Random errors must be deferred (`DX := ...` or `DX = 0.001*GAUSS()` inside EALIGN, where the error module evaluates the expression per element). The Primer: with a normal expression "all elements of the class get the same error" [madx_primer p. 15]. The manual's EALIGN examples write `DX = 0.001*TGAUSS(2.5)` with `=` and say this assigns errors to all selected elements [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 179]. Note (not in source): the two sources differ on whether `=` gives the same value to every element; use `:=` (Primer form), which is correct in both readings.
- Seeds: `EOPTION, SEED=integer, ADD=logical;` (default seed 123456789; the seed is shared with TRACK and COPTION). ADD=true adds new errors to existing ones; the default of ADD is true if ADD is omitted in an EOPTION command, false if there is no EOPTION at all, and once set it is not reset by later EOPTION commands without ADD [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 182]. The Primer uses `eoption, add=false, seed=62971100;` [madx_primer p. 40].
- The BV flag is not applied to the field strengths of the ERROR tables [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 176].

### EALIGN (misalignments)

```
SELECT, FLAG=ERROR, RANGE=range, CLASS=name, PATTERN=string;
EALIGN, DX=real, DY=real, DS=real, DPHI=real, DTHETA=real, DPSI=real,
        MREX=real, MREY=real, MSCALX=real, MSCALY=real, AREX=real, AREY=real;
```

DX, DY, DS (m) are displacements at the element entry (positive along +x, +y, +s); DPHI (rotation about x, positive gives larger y at the exit), DTHETA (about y), DPSI (about s) in rad; MREX, MREY (m) and MSCALX, MSCALY (relative) are monitor read and scale errors, used only by CORRECT; AREX, AREY (m) displace an aperture. Not for drifts. Effects in linear approximation. Each new EALIGN replaces the errors in its range unless ADD [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 176-179]. Examples [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 179] [madx_primer p. 15, 40]:

```
SELECT, FLAG=ERROR, CLASS=MQ;
EALIGN, DX:=GAUSS()*0.0005, DY:=GAUSS()*0.0002;      ! 0.5 mm, 0.2 mm r.m.s.
SELECT, FLAG=ERROR, PATTERN="QF.*";
EALIGN, DX = 0.001*TGAUSS(2.5), DY = 0.0001*RANF();
eoption, add=false, seed=62971100;
select, flag=error, pattern="q.*";
ealign, dx:=tgauss(3.0)*1.0e-4, dy:=tgauss(3.0)*2.0e-4;
eprint;
```

Permanent misalignments can be written in the sequence (`q1, at=5, dx=0.04, ds:=a;`); they add to EALIGN values; SURVEY ignores them unless PERM_ALIGN_SURVEY [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 177-178].

### EFCOMP (field errors)

```
SELECT, FLAG=ERROR, ...;
EFCOMP, ORDER=integer, RADIUS=real,
        DKN={dkn(0), dkn(1), ...}, DKS={...},
        DKNR={dknr(0), dknr(1), ...}, DKSR={...};
```

DKN(i), DKS(i): absolute errors of the integrated normal and skew strength of the (2i+2)-pole, units m^-i. DKNR(i), DKSR(i): relative errors at reference radius RADIUS (m, default 1), relative to the normal component of order ORDER (default 0), Delta K_i = DKNR(i) k_ref R^(n-j) j!/n! (the index j is not defined in the manual). For a bend, k0 (not ANGLE) is used for the normalization, so K0 must be given to assign relative errors to bends. Each new EFCOMP replaces the field errors in its range unless ADD. HYSTER, HCOEFFN, HCOEFFS add a third-order polynomial correction in k_ref [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 180-181]. There is no global relative excitation error for a combined-function magnet; enter the same relative error for each component [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 180].

Which components act in TWISS (thick elements) [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 181, 269-270]:

| element | normal components used | skew components used |
|---|---|---|
| bend | dipole, quadrupole, sextupole (Ch. 25 text: K0 and K1 in the map, K2 and K1S for radiation only) | none (K1S only in the edge, for radiation) |
| HKICKER | dipole | none |
| VKICKER | none | dipole |
| quadrupole | quadrupole | quadrupole |
| sextupole | sextupole | sextupole |
| octupole | octupole | octupole |
| thin MULTIPOLE | all orders | all orders |

Note: Chapter 38's table lists the sextupole as a normal component used in bends, while Chapter 25 says only K0 and K1 enter the bend transfer map. Higher-order errors in thick magnets are therefore not seen by TWISS; put them in thin MULTIPOLEs.

Primer example [madx_primer p. 15]: `SELECT, FLAG=ERROR, CLASS=MB; EFCOMP, RADIUS:=0.017, ORDER:=0, DKNR:={0,0,GAUSS()*7E-4,GAUSS()*1E-4,0,0}, DKSR:={0,0,GAUSS()*3E-4,GAUSS()*6E-4,0,0};` (sextupole and octupole errors relative to the dipole; the printed statement lacks the final `;`).

Printing and saving: `EPRINT;` (absolute values; `EPRINT, FULL=TRUE;` lists all elements), `ESAVE, FILE=err.file;`, `ETABLE, TABLE=name;`, and to restore after USE: `READTABLE, FILE=err.file, TABLE=errtab; SETERR, TABLE=errtab;` (needs unique element names; unknown names are ignored) [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 182-184].

Effect in the Primer's SPS example (quadrupole misalignments 0.1 mm horizontal and 0.2 mm vertical, truncated at 3 sigma): closed-orbit peak 3.1 mm (x) and 8.7 mm (y), r.m.s. 1.05 mm and 2.87 mm; vertical dispersion max 0.40 m; BETXMAX from 107.54 to 108.09 m [madx_primer p. 40-41]. Note (not in source): that is for a 6.9 km machine with 216 quadrupoles; the numbers do not transfer.

### CORRECT

```
CORRECT, SEQUENCE=seqname, FLAG=ring|line, MODE=LSQ|MICADO|SVD, PLANE=x|y,
         COND=integer, NCORR=integer, SNGVAL=real, SNGCUT=real,
         MONERROR=integer, MONON=real, MONSCALE=real, CORRLIM=real,
         CORZERO=integer, ERROR=real, ORBIT=table, MODEL=table, TARGET=table,
         EXTERN=logical, CLIST=filename, MLIST=filename, RESOUT=integer, TWISSUM=integer;
```

[madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 185-188]
- A TWISS must run first; CORRECT takes the optics and the distorted orbit from the most recent TWISS table [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 185] [madx_primer p. 16].
- MODE: MICADO (default, "best kick"), LSQ (all correctors), SVD. Precede LSQ and MICADO by SVD conditioning (COND=1) to avoid artificial local bumps; COND depends on SNGVAL (2.0) and SNGCUT (50.0), tuned for large machines.
- PLANE: x (default) or y; one plane per command.
- NCORR: correctors used by MICADO (0 = all).
- ERROR: target r.m.s. orbit (default 1e-5 m).
- CORRLIM: 1 mrad by default; exceeding it gives a WARNING only, the strengths are not limited.
- CORZERO > 0: reset correctors before correcting; 0: add to existing settings.
- MONERROR=1, MONSCALE=1 use the EALIGN monitor errors; MONON is the fraction of working monitors.
- CLIST, MLIST: files of corrector settings (rad) and monitor readings (m) before and after.
- Only HKICKER, VKICKER, KICKER and MONITOR, HMONITOR, VMONITOR are used (TKICKER is not) [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 87-88]. `USEKICK, STATUS=off, RANGE=...;` and `USEMONITOR, STATUS=off, ...;` disable correctors and monitors [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 189-190]. `COPTION, SEED=..., PRINT=...;` sets the seed for random monitor failures [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 190].
- Corrector names must be unique (orbit correction treats all elements as separate objects); build the sequence with a macro that numbers them [madx_primer p. 17].

Examples [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 188-189] [madx_primer p. 16]:

```
CORRECT, PLANE = x;                                   ! MICADO, last Twiss table
CORRECT, PLANE = x, MODE = lsq, CLIST = corr.out, MLIST = mon.out;
CORRECT, PLANE = x, MONERROR = 1, MONSCALE = 1, MONON = 0.85;
CORRECT, PLANE=X, NCORR=20, ERROR=1.0E-04;
CORRECT, MODE=SVD;
CORRECT, TWISSUM = 1;                                 ! print orbit summary only
```

Note (not in source): after CORRECT run TWISS again to see the corrected orbit and optics; CORRECT changes the kicks of the correctors (added to the existing ones unless CORZERO).

## Pitfalls

From the manual (mainly Ch. 38) and the Primer, grouped by subject. Each item states the consequence.

Syntax and variables
1. Strengths to be matched or changed later must be deferred (`K1 := kqf`); with `=` MATCH computes the variable but TWISS does not use it [madx_primer p. 13] [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 38].
2. Random errors need `:=` in the Primer's reading, else all elements get one value [madx_primer p. 4, 15].
3. `x := x + 1;` loops forever; circular deferred definitions are errors [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 35, 39].
4. Undefined variables are silently zero; use `OPTION, VERIFY;` [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 38] [madx_users_guide/02_ch03-09_control_beam_seqedit p. 45].
5. Labels longer than 16 characters are truncated and must stay unique; keywords cannot be labels [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 27-28].
6. MACRO or LINE definitions inside IF or WHILE can fail silently; only one level of IF/WHILE/MACRO nesting inside a MACRO; macro arguments must be strings or `$variable` [madx_users_guide/02_ch03-09_control_beam_seqedit p. 40-42].
7. `table(twiss, element, column)` fails for unnamed drifts and is fatal for an unknown element; the row argument must be a number, not a variable [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 32-33].
8. File names: unquoted names are lower-cased [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 28-29].

Beam
9. Default particle is POSITRON (User's Guide); set PARTICLE=PROTON [madx_users_guide/02_ch03-09_control_beam_seqedit p. 58]. The Primer says the default is a 1 GeV proton [madx_primer p. 9]; do not rely on either.
10. ENERGY is total energy, not kinetic [madx_users_guide/02_ch03-09_control_beam_seqedit p. 58-59].
11. BEAM must precede USE (fatal otherwise) [madx_users_guide/02_ch03-09_control_beam_seqedit p. 58]. A beam attached to a sequence must be updated with SEQUENCE=name [madx_users_guide/02_ch03-09_control_beam_seqedit p. 59]. `beam->energy = ...` does not update PC, GAMMA, BRHO [madx_users_guide/02_ch03-09_control_beam_seqedit p. 62]. BEAM does not reset unnamed attributes; RESBEAM does [madx_users_guide/02_ch03-09_control_beam_seqedit p. 60].
12. Default emittances are 1 m; set them before APERTURE or any beam-size use [madx_users_guide/02_ch03-09_control_beam_seqedit p. 61].

Elements and sequences
13. RBEND L is the chord by default (RBARC=true); the Primer says arc length. Positions must use the length MAD-X uses [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 76] [madx_primer p. 5].
14. K2 and K1S in a bend are not in the transfer map; only K0 (ANGLE) and K1 [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 76].
15. K0 of a bend no longer sets the bend; ANGLE does. But K0 is used to normalize relative field errors [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 76] [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 180].
16. HGAP = 0 (default) disables the fringe-field correction regardless of FINT [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 78].
17. TILT must be explicit; default 0 (unlike MAD-8) [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 80].
18. Corrector kick sign is opposite to the bend sign; user kicks and CORRECT kicks add [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 86].
19. Element overlaps beyond -1 micrometre are fatal; gaps below 1 micrometre are dropped and can make the length differ slightly from L [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 111-112].
20. Unique element names in a sequence; the same labelled element twice is fatal [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 110-111].
21. FROM refers to the centre of the reference element whatever REFER is [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 111].
22. Changing a parent class does not update children unless `OPTION, UPDATE_FROM_PARENT` [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 72-74].
23. Positions and lengths are frozen at USE; change them and USE again [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 112].
24. A sequence expanded from a LINE should not be edited; SAVE it as a sequence first [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 106].
25. Never REMOVE the start marker or CYCLE markers; no element definitions inside SEQEDIT; CYCLE needs a marker [madx_users_guide/02_ch03-09_control_beam_seqedit p. 65-66].
26. SAVE without SEQUENCE can write spurious entries; NOEXPR is "not deeply checked" [madx_users_guide/02_ch03-09_control_beam_seqedit p. 68].

TWISS and output
27. TWISS is 4D only; an active cavity gives apparent non-closure of beta in the dispersive plane. Keep VOLT = 0 or use PTC_TWISS [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 269] [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 88].
28. DX, DPX, DQ1, DQ2 are derivatives with respect to p_t, so the dispersion is divided by beta_0 (a factor 1.188 at 0.8 GeV); the CHROM text contradicts the DQ1 definition (PT section) [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 133, 135] [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 269].
29. DDX, DDPX, DDY, DDPY are not second derivatives with respect to Delta p/p; multiply by 2 (leading order) [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 269].
30. TWISS internally uses (x, x'), not the canonical (x, p_x) of the documentation; with CENTRE the orbit includes the element misalignment [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 269].
31. Chromaticity with coupling: MAD-X "seems to ignore the coupling" [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 269]. Edwards-Teng parameters fail near full coupling [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 270-271].
32. If TABLE is given on TWISS, SELECT column choices are ignored [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 133]. WRITE writes only selected rows and columns [madx_users_guide/02_ch03-09_control_beam_seqedit p. 53].
33. ALFA, GAMMATR: no definition, no sign convention, no statement for alpha_c < 0; failure behaviour of TWISS undocumented (section above).
34. PLOT with INTERPOLATE replaces stored expressions by their values and loses a USE range [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 120].

MATCH
35. ENDMATCH keeps the values of the last successful iteration, even if the constraints are not met; check the penalty and run TWISS [madx_users_guide/05_ch21_ch23_match_aperture p. 147].
36. More than 20 rescalings of a variable at its limits stop the match [madx_users_guide/05_ch21_ch23_match_aperture p. 147].
37. Of several constraints on the same element, the last one wins [madx_users_guide/05_ch21_ch23_match_aperture p. 148].
38. Some parameters are only matchable with SLOW; check with SLOW if a result is in doubt [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 270].
39. No direct constraint for gamma_t or alpha_c; use USE_MACRO [madx_users_guide/05_ch21_ch23_match_aperture p. 149-153].

Errors, correction, MAKETHIN, APERTURE, PTC
40. USE deletes errors and corrections; use SET, SEQUENCE or ESAVE/SETERR [madx_users_guide/02_ch03-09_control_beam_seqedit p. 47] [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 176, 184].
41. TWISS must run before CORRECT [madx_primer p. 16]. CORRLIM only warns [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 187]. Use COND=1 with MICADO and LSQ [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 186].
42. MAKETHIN changes the circumference and the tunes, replaces the sequence in memory, needs USE afterwards, and blocks EALIGN/EFCOMP until save and reload [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 130-131] [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 172-174, 271].
43. APERTURE defaults are LHC values; APERTURE needs the last TWISS of the same sequence, with no USE in between; its DP is in p_t [madx_users_guide/05_ch21_ch23_match_aperture p. 163, 169].
44. PTC gets only numbers at PTC_CREATE_LAYOUT; later changes of deferred expressions are ignored until the next PTC_CREATE_LAYOUT. A cavity with HARMON instead of FREQ is "highly discouraged" for PTC_TWISS [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 270].
45. SURVEY ignores its SEQUENCE attribute (uses the last USE) and ignores KNL/KSL bend angles of non-multipole elements [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 130].

Primer typos that must not be copied [madx_primer p. 4, 7-8, 15]: `GAUSS()*001` (means 0.001), `START IP` (one name), duplicate `MBL05.002`, `;` between EALIGN attributes, missing `;` after EFCOMP, `lrad=dummy` (undefined symbol, unused by TWISS).

## The repository driver script booster_simplified.madx

`references/booster_simplified.madx` (184 lines) is a driver for the present Booster at 8 GeV kinetic energy without a lattice: it uses a sequence `booster` and variables `k1Lfs`, `k11dl`, `k2lfs`, `k2ldl` that are defined nowhere in the file and has no CALL [booster_simplified_madx l. 19, 27-30]. Correct syntax it shows: total energy from kinetic (`etotal = pmass + kinetic; Beam, particle = proton, energy = etotal;`) [booster_simplified_madx l. 2-12]; dispersion corrected for beta_0 (`etax := beta*table(twiss,dx);`) [booster_simplified_madx l. 14-16]; periodic TWISS with a column SELECT; tune and chromaticity match with GLOBAL q1 = 6.785, q2 = 6.810, dq1 = dq2 = 0 and LMDIF [booster_simplified_madx l. 24-33]; MAKETHIN with STYLE=teapot and default slicing before tracking [booster_simplified_madx l. 54-55]. Errors in it: `k11dl` probably for `k1ldl`; `tab;e(...)` for `table(...)` (l. 74, 76); a line of `*` without a comment mark (l. 46); undefined `x0, px0, y0, py0, pts`; the active PLOT that the comment says is off [booster_simplified_madx l. 28, 46, 74, 76, 135-152, 165-176]. The full analysis is in `lattice_optimization_and_madx_validation.md`; the script as a part of the present machine is in `existing_booster_lattice_and_magnets.md`.

## Example input blocks

All blocks below are assembled from source examples and syntax. Every block is "Note (not in source)" as a whole unless stated as verbatim; the pieces are cited in the comments. The numbers in block 1 are geometry placeholders that close 474.2 m and respect the field limit; they are not an optics design and the initial quadrupole strengths are not matched.

### Block 1: a complete proton ring file (assembled)

```
! Note (not in source): assembled from [madx_primer p. 19, 25, 38-39],
! [madx_users_guide/03 p. 75-95, 110-112], [madx_users_guide/02 p. 58-61, 64-68],
! [madx_users_guide/04 p. 132-135], [madx_users_guide/05 p. 149-151].
! Units: m, rad, GeV; strengths K1 in m^-2, K2 in m^-3. REFER=centre (default).
TITLE, "Booster replacement: syntax skeleton";
OPTION, -ECHO, VERIFY, WARN, INFO;

! ---------- global parameters ----------
circum = 474.2;            ! m, requirement 1
ncell  = 24;               ! number of identical cells (placeholder)
lcell  = circum/ncell;     ! 19.758333 m
lq     = 0.6;              ! quadrupole length, m
lb     = 4.5;              ! dipole arc length, m (SBEND: L is the arc length)
gap    = 0.5;              ! magnet-to-magnet space, m (requirement 4: see vacuum page)
ls     = lcell - 2*lq - 2*lb - 3*gap;   ! long straight = 8.0583 m (requirement 8)
nbend  = 2*ncell;
ang    = TWOPI/nbend;      ! 0.1309 rad per dipole, sum = 2 pi

! ---------- strengths (deferred so that MATCH can change them) ----------
kqf =  0.30;  kqd = -0.30;     ! m^-2, placeholders, to be matched
kbf =  0.0;                    ! m^-2, gradient in the dipole (combined function), placeholder
ksf =  0.0;   ksd =  0.0;      ! m^-3, chromaticity sextupoles
vrf =  0.0;                    ! MV, RF off for TWISS (TWISS is 4D only)

! ---------- element classes ----------
mq:  QUADRUPOLE, L=lq;
qf:  mq, K1:=kqf;
qd:  mq, K1:=kqd;
mb:  SBEND, L=lb, ANGLE=ang, K1:=kbf, E1=0, E2=0, HGAP=0.035, FINT=0.5;
     ! sector magnet; for parallel faces use E1=ang/2, E2=ang/2 [madx_users_guide/03 p. 77]
     ! HGAP (half gap, m) is a placeholder; FINT=0.5 is the manual's average value
sf:  SEXTUPOLE, L=0.25, K2:=ksf;
sd:  SEXTUPOLE, L=0.25, K2:=ksd;
bpm: MONITOR, L=0;
rfc: RFCAVITY, L=2.0, VOLT:=vrf, LAG=0.0, FREQ=52.81;   ! MHz, h=84 at 8 GeV (placeholder)
inj: MARKER;

! ---------- one cell, numbered names through a macro ----------
! layout from the cell start: QF, gap, B, gap, QD, gap, B, long straight
cellmac(nn): MACRO = {
   qfnn:  qf,  AT=(nn-1)*lcell + lq/2;
   sfnn:  sf,  AT=(nn-1)*lcell + lq + 0.25;
   bpmhnn: bpm, AT=(nn-1)*lcell + lq + 0.42;
   chnn:  HKICKER, L=0, KICK:=kchnn, AT=(nn-1)*lcell + lq + 0.46;
   b1nn:  mb,  AT=(nn-1)*lcell + lq + gap + lb/2;
   qdnn:  qd,  AT=(nn-1)*lcell + lq + gap + lb + gap + lq/2;
   sdnn:  sd,  AT=(nn-1)*lcell + 2*lq + 2*gap + lb + 0.25;
   bpmvnn: bpm, AT=(nn-1)*lcell + 2*lq + 2*gap + lb + 0.42;
   cvnn:  VKICKER, L=0, KICK:=kcvnn, AT=(nn-1)*lcell + 2*lq + 2*gap + lb + 0.46;
   b2nn:  mb,  AT=(nn-1)*lcell + 2*lq + 3*gap + lb + lb/2;
   mssnn: MARKER, AT=(nn-1)*lcell + 2*lq + 3*gap + 2*lb + ls/2;   ! centre of long straight
};

ring: SEQUENCE, L=circum, REFER=centre;
   ringstart: MARKER, AT=0;
   n = 1;
   WHILE (n <= ncell) {
      EXEC, cellmac($n);
      n = n + 1;
   }
   ringend: MARKER, AT=circum;
ENDSEQUENCE;

! ---------- install RF and the injection point with SEQEDIT ----------
SEQEDIT, SEQUENCE=ring;
   FLATTEN;
   INSTALL, ELEMENT=rf1, CLASS=rfc, AT=0, FROM=mss2;   ! cavity centred in straight 2
   INSTALL, ELEMENT=inj1, CLASS=inj, AT=0, FROM=mss1;
   FLATTEN;
ENDEDIT;

! ---------- beam at extraction (total energy = kinetic + PMASS) ----------
BEAM, PARTICLE=PROTON, ENERGY=8.0+PMASS, SEQUENCE=ring;   ! E = 8.938272 GeV, Brho = 29.650 T m
USE, SEQUENCE=ring;

! ---------- periodic optics ----------
dxl  := beam%ring->beta*table(twiss,dx);    ! dispersion per delta (literature), m
dpxl := beam%ring->beta*table(twiss,dpx);
SELECT, FLAG=twiss, CLEAR;
SELECT, FLAG=twiss, COLUMN=name, keyword, s, l, angle, k1l, betx, alfx, mux,
                           bety, alfy, muy, dx, dpx, dxl, dpxl, x, y;
TWISS, FILE="ring_8gev.twiss";
value, table(summ,length), table(summ,q1), table(summ,q2),
       table(summ,dq1), table(summ,dq2), table(summ,alfa), table(summ,gammatr),
       table(summ,betxmax), table(summ,betymax), table(summ,dxmax);

! ---------- tunes, then chromaticity ----------
MATCH, SEQUENCE=ring;
   VARY, NAME=kqf, STEP=1.0e-6, LOWER=0.0,  UPPER=0.5;
   VARY, NAME=kqd, STEP=1.0e-6, LOWER=-0.5, UPPER=0.0;
   GLOBAL, SEQUENCE=ring, Q1=6.80, Q2=6.75;      ! placeholders
   LMDIF, CALLS=2000, TOLERANCE=1.0e-12;
ENDMATCH;
MATCH, SEQUENCE=ring;
   VARY, NAME=ksf, STEP=1.0e-5;
   VARY, NAME=ksd, STEP=1.0e-5;
   GLOBAL, SEQUENCE=ring, DQ1=0.0, DQ2=0.0;
   LMDIF, CALLS=2000, TOLERANCE=1.0e-12;
ENDMATCH;
TWISS, FILE="ring_8gev_matched.twiss";

! ---------- same strengths at injection ----------
BEAM, PARTICLE=PROTON, ENERGY=0.8+PMASS, SEQUENCE=ring;   ! E = 1.738272 GeV, Brho = 4.881 T m
TWISS, FILE="ring_0p8gev.twiss";       ! betas and tunes unchanged; DX, DQ printed per p_t
value, beam%ring->beta, table(summ,dxmax), beam%ring->beta*table(summ,dxmax);

! ---------- geometry ----------
SURVEY, FILE="ring.survey";

! ---------- deliverable ----------
SET, FORMAT="22.14e";
SAVE, SEQUENCE=ring, FILE="ring_saved.seq", BEAM;
STOP;
```

Comments on block 1 (Note (not in source)):
- Check of the cell (positions from the cell start, REFER=centre, so each AT is the entry plus L/2): QF 0 to 0.6, SF 0.725 to 0.975, B1 1.1 to 5.6, QD 6.1 to 6.7, SD 6.825 to 7.075, B2 7.2 to 11.7, straight 11.7 to 19.7583 m; the last cell ends at 474.2 m exactly.
- The macro replaces every string `nn` in its body by the argument, so element names and corrector variables are numbered (qf1, kch1, ...), as in the Primer's `inst` macro [madx_primer p. 38-39]; do not use the string `nn` in any other name inside the macro.
- The kicker strengths kch1, kcv1, ... are undefined (zero) until set; `OPTION, VERIFY` will warn about them. Define them, e.g. in a WHILE loop before the sequence, or remove VERIFY.
- With lb = 4.5 m and ang = 0.1309 rad, rho = 34.38 m and B = 29.650/34.38 = 0.862 T at 8 GeV.
- The match targets and K limits are placeholders. With these placeholder strengths TWISS may find no stable solution; match a single cell first (`USE` a one-cell sequence, periodic MATCH on MUX, MUY) and then the ring.
- FREQ is fixed at the 8 GeV value; with VOLT = 0 it does not matter for TWISS.

### Block 2: the Primer's complete SPS check (verbatim except that comment lines were removed; `sps.seq` and input)

Use it to check the installed binary: the expected SUMM values are Q1 = 26.58, Q2 = 26.62, DQ1 = -33.5615573, DQ2 = -33.5984800, ALFA = 1.6807003e-03, GAMMATR = 24.3924182, BETXMAX = 107.54431 m, BETYMAX = 107.49731 m, DXMAX = 2.5680113 m, DXRMS = 1.9304378 m [madx_primer p. 22]. File `sps.seq` [madx_primer p. 19, 25-26]:

```
circum=6912.00;
ncell = 108;
lcell = circum/ncell;
lquad = 3.085;
lquad2 = lquad/2.;
lsex = 1.0;
mbsps: multipole, lrad=dummy, knl={2.0*pi/(8*ncell)};
qsps: quadrupole, l=lquad;
qf: qsps, k1:=kqf;
qd: qsps, k1:=kqd;
kqf = 1.4631475E-02;
kqd = -1.4643443E-02;
lsf: sextupole, l=lsex,k2:=ksf;
lsd: sextupole, l=lsex,k2:=ksd;
ksf = 2.0284442E-02;
ksd = -3.8394267E-02;
bpm: monitor, l=0.1;
ch: hkicker, l=0.1;
cv: vkicker, l=0.1;
cassps: sequence, refer=centre, l:=circum;
start_machine: marker, at = 0;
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

Input file [madx_primer p. 21-22, 26]:

```
TITLE, s='MAD-X test';
call file="sps.seq";
option,-echo;
Beam, particle = proton, sequence=cassps, energy = 450.0;
use, period=cassps;
select,flag=twiss,column=name,s,x,y,mux,betx,muy,bety,dx,dy;
twiss,centre,file=twiss.out;
plot, haxis=s, vaxis=x, betx, bety,colour=100, range=qd[10]/qd[16];
plot, haxis=s, vaxis=dx, colour=100, range=qd[10]/qd[36];
stop;
```

Notes: `end_machine: marker at=circum;` lacks a comma before `at` as printed; the Primer reports that example 2 gives the same output as example 1 [madx_primer p. 9, 26]. The dipoles are thin multipoles, so this checks the parser and TWISS, not thick-bend handling. The chromaticity is -33.56 although sextupole strengths are set: the listed sextupole strengths do not correct it in example 1, but example 3 (same strengths in `spsmac.seq`) prints DQ1 = 3.6e-6; the Primer does not explain the difference [madx_primer p. 22, 28]. Use only the example-1 numbers above as the check.

### Block 3: a parameter scan into a TFS table (assembled)

```
! Note (not in source): assembled from WHILE [madx_users_guide/02 p. 41], CREATE/FILL/WRITE
! [madx_users_guide/02 p. 53, 56], table access [madx_users_guide/01 p. 32], BEAM [madx_users_guide/02 p. 58-60]
! Scan the dipole gradient kbf and record tunes, alpha_c and peak optics. Units: m^-2, m.
CREATE, TABLE=scan, COLUMN=kbf, q1v, q2v, alfav, gtrv, bxmax, bymax, dxmax_l;
kb0 = -0.02; kb1 = 0.02; nstep = 20;
i = 0;
WHILE (i <= nstep) {
   kbf = kb0 + i*(kb1 - kb0)/nstep;
   TWISS;
   q1v = table(summ,q1);   q2v = table(summ,q2);
   alfav = table(summ,alfa); gtrv = table(summ,gammatr);
   bxmax = table(summ,betxmax); bymax = table(summ,betymax);
   dxmax_l = beam%ring->beta*table(summ,dxmax);    ! per delta
   FILL, TABLE=scan;
   i = i + 1;
}
SELECT, FLAG=scan, FULL;
WRITE, TABLE=scan, FILE="scan_kbf.tfs";
```

Note (not in source): if a TWISS in the loop fails (unstable point), the table may receive stale values from the previous step; see "things to check". A variant scans the energy with `BEAM, ..., ENERGY=ek+PMASS, SEQUENCE=ring;` inside the loop.

### Block 4: errors and orbit correction (assembled)

```
! Note (not in source): assembled from [madx_primer p. 15-16, 40], [madx_users_guide/06 p. 176-190]
USE, SEQUENCE=ring;                        ! errors must come after the last USE
EOPTION, ADD=false, SEED=62971100;         ! reproducible error set
SELECT, FLAG=ERROR, CLEAR;
SELECT, FLAG=ERROR, PATTERN="^q[fd][0-9]*$";
EALIGN, DX:=TGAUSS(3.0)*1.0e-4, DY:=TGAUSS(3.0)*1.0e-4;   ! 0.1 mm r.m.s., cut at 3 sigma
EPRINT;
ESAVE, FILE="errors.tfs";
TWISS, FILE="ring_err.twiss";              ! distorted orbit; CORRECT reads this table
value, table(summ,xcomax), table(summ,ycomax);
CORRECT, PLANE=x, MODE=micado, COND=1, NCORR=0, ERROR=1.0e-4, CLIST="cx.out", MLIST="mx.out";
CORRECT, PLANE=y, MODE=micado, COND=1, NCORR=0, ERROR=1.0e-4, CLIST="cy.out", MLIST="my.out";
TWISS, FILE="ring_corr.twiss";
value, table(summ,xcomax), table(summ,xcorms), table(summ,ycomax), table(summ,ycorms);
```

### Block 5: thin lattice for tracking only (assembled)

```
! Note (not in source): assembled from [madx_users_guide/06 p. 172-175], [madx_primer p. 16]
USE, SEQUENCE=ring;  TWISS;  q1thick = table(summ,q1);  q2thick = table(summ,q2);
SELECT, FLAG=makethin, CLEAR;
SELECT, FLAG=makethin, CLASS=sbend, THICK=true;            ! keep bends thick
SELECT, FLAG=makethin, CLASS=quadrupole, SLICE=4;
SELECT, FLAG=makethin, CLASS=sextupole, SLICE=1;
MAKETHIN, SEQUENCE=ring, STYLE=teapot, MAKEDIPEDGE=true;
USE, SEQUENCE=ring;                                        ! required after MAKETHIN
TWISS;
value, q1thick, table(summ,q1), q2thick, table(summ,q2), table(summ,length);
! rematch tunes and chromaticity on the thin sequence before tracking;
! never use this sequence for circumference or SURVEY
```

### Block 6: matching an insertion and its use of SAVEBETA (verbatim pieces)

```
USE, PERIOD=CELL;
SAVEBETA, LABEL=END, PLACE=#E, SEQUENCE=CELL;
TWISS;
USE, PERIOD=INSERT;
TWISS, BETA0=END;
```
[madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 137]

```
USE, PERIOD=cell;
SAVEBETA, LABEL=bini, PLACE=#e;
TWISS, SEQUENCE=cell;
USE, PERIOD=insert;
MATCH, SEQUENCE=insert, BETA0=bini;
CONSTRAINT, SEQUENCE=insert, RANGE=#e, MUX=9.345, MUY=9.876;
```
[madx_users_guide/05_ch21_ch23_match_aperture p. 145] (VARY, method and ENDMATCH must be added.)

## Consequences for the Booster replacement

Requirement by requirement (numbers of `master_prompt.txt`), what the MAD-X material implies:

1. Circumference 474.2 m. Set `SEQUENCE, L=474.2` with markers at 0 and 474.2, compute every AT from parameters, use SBEND (arc length) or account for the RBEND chord-to-arc conversion (51 mm over 96 magnets of 3 m chord at 3.75 degrees, Note above), and check `table(summ,length)` = 474.2 and SURVEY closure. Gaps under 1 micrometre are dropped, overlaps over 1 micrometre are fatal [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 111-112]. Do not use a MAKETHIN sequence for the length [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 130-131].
2. Peak dipole field below 1.4 T. MAD-X takes ANGLE and K1, not fields. B = B rho ANGLE/L with B rho = 29.650 T m at 8 GeV; rho >= 21.18 m, total dipole length >= 133.1 m. Gradients G = K1 B rho; limit them with VARY UPPER/LOWER (K1 limit = G_max/29.650). Add `k0l`, `k1l`, `l` to the TWISS columns and compute fields from them.
3. Stable TWISS solution. Plain `TWISS;` on the USEd ring gives the periodic solution; check that SUMM is created and Q1, Q2 are non-integer and that the failure behaviour of the binary is known (things-to-check list). Keep cavities at VOLT = 0 (4D TWISS).
4. Minimum spacing. MAD-X checks only for overlaps (> 1 micrometre); it does not enforce a minimum gap. Put flanges, bellows and BPM lengths in the sequence as explicit gaps or PLACEHOLDER elements and check drift lengths from the TWISS table (rows of keyword DRIFT, column L). Spacing rules: `vacuum_chambers_and_component_spacing.md`.
5. 0.8 to 8 GeV protons. `BEAM, PARTICLE=PROTON, ENERGY=T+PMASS` (1.738272 and 8.938272 GeV). The linear optics for fixed K is the same at both energies; printed DX and DQ change by the beta_0 factor (0.8418 versus 0.9945). Run TWISS at both energies and report dispersion as beta_0 DX.
6. No transition crossing. Read ALFA (and GAMMATR when alpha_c > 0); condition alpha_c < 0, or gamma_t > 9.526, or gamma_t < 1.853. MAD-X does not document ALFA's basis and sign or GAMMATR for alpha_c < 0: run the checks first; match with `MATCH, USE_MACRO` on `table(summ,alfa)`.
7. RF real estate for 20 Hz. MAD-X TWISS does not model the ramp; reserve the RF length with RFCAVITY (VOLT = 0) or PLACEHOLDER elements in straights and count it from the sequence. Voltage and cavity length: `rf_acceleration_and_ramp.md`.
8. Injection straight of at least 8 m. Mark both ends of the free length with markers; the free length is the distance between the exit of the last magnet and the entry of the next (drift L in the TWISS table). Optics at the foil: `injection_straight_and_h_minus_injection.md`; constrain it with CONSTRAINT at a marker in the straight (for example DX = 0 or a given DX target converted by 1/beta_0).
9. Fit in the 10 ft tunnel with aisle. SURVEY gives the reference orbit in global coordinates (element ends); compare with the tunnel geometry (`booster_tunnel_and_footprint.md`) and add magnet widths by hand.
10. Minimize peak beta. BETXMAX, BETYMAX in SUMM (at element ends; use interpolation for the true peak); constrain with `CONSTRAINT, RANGE=#S/#E, BETX<..., BETY<...` or with USE_MACRO on `table(summ,betxmax)`.

## Open points and gaps in the references

- The version of the repository binaries (`madx-macosx64-gnu`, `madx-linux64-gnu`, `madx-win64-gnu.exe`) has not been checked against the manual version 5.08.01. Print `VERSION` first.
- Chromaticity basis: the User's Guide defines DQ1 = dQ/dp_t (p. 23) but describes the CHROM computation as a tune difference over a DELTAP step of 1e-6 (p. 133); the two statements disagree for beta_0 < 1. Settle by the finite-difference test.
- ALFA and GAMMATR: no formula, no sign convention, no statement on whether ALFA is per delta or per p_t, and no statement on GAMMATR for alpha_c < 0. Settle by test runs.
- TWISS failure behaviour (no stable solution, no closed orbit) and the message text are not documented in the ingested chapters; whether SUMM keeps stale values after a failure is unknown.
- RBEND length default: User's Guide says chord (RBARC=true), Primer says arc length. Settle in the first run (or use SBEND).
- Default particle: User's Guide says positron, Primer says proton.
- Proton mass: 0.93827208816 GeV (Table 2.1), 0.938272046 (VALUE example), 0.938271998 and 0.9382720814 (Primer outputs from older versions). Negligible for optics.
- Second-order dispersion: the "multiply by 2" (Ch. 38) and "multiply by beta_0^2" (Ch. 1) rules are leading-order; the exact relation has an extra term beta_0 DX/(2 gamma_0^2) (Note above). PTC with time=false gives exact derivatives, but PTC chapters (32 to 36) were not ingested.
- Random errors with `=` versus `:=` in EALIGN: the Primer says `=` gives every element the same value, the manual's examples use `=`.
- Survey table columns and the Twiss table column list are not given in the ingested chapters.
- Not covered by the wiki at all: tracking (Ch. 31), PTC (Ch. 32 to 36), EMIT (Ch. 22), TAPER (Ch. 27), IBS and Touschek, SixTrack and SXF conversion. Ramped optics, eddy currents and time-dependent fields are outside MAD-X TWISS.
- The Primer's TWISS table puts the sextupole S values 0.4 m from the sequence positions, without explanation; do not use it to infer the S convention.
- The manual's MATCH chapter gives no guidance on choosing between MIGRAD and SIMPLEX beyond their attributes; the mathematics is in its ref. [17], not ingested.
