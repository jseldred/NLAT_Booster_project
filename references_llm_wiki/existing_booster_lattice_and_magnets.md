---
topic: existing_booster_lattice_and_magnets
scope: The present Fermilab Booster as a machine - parameters, the 1970 SYNCH lattice of one period element by element with its optics functions and MAD-X form, the combined-function magnets (strengths, apertures, cross sections, field quality), correctors, the 15 Hz resonant magnet power system and its 20 Hz conversion, vacuum, BPMs, and the booster_simplified.madx script with its errors.
sources: [booster_1973/01_p001-053, booster_1973/02_p054-097, booster_1973/03_p098-122, booster_rookie_book/01_p001-046, booster_rookie_book/02_p047-086, booster_simplified_madx, pip2_cdr/01_ch1-2.1_goals_linac, pip2_cdr/02_sec2.2-2.3_transport_booster_modifications, pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems, bar_rf_booster_tunnel, tang_ring_design, wei_ring_design/01_p001-028, wei_ring_design/02_p026-050, eldred_valishev_rcs, protondriver2_2002/01_ch01-03_layout_optics, madx_primer, madx_users_guide/01_contents_ch01-02_conventions_command_format, madx_users_guide/02_ch03-09_control_beam_seqedit, madx_users_guide/03_ch10-14_elements_beamlines_sequences, madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss, madx_users_guide/05_ch21_ch23_match_aperture, madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls, johnson_pip2_injection, kapin_extraction, eldred_shiltsev_sc]
updated: 2026-12-10
---

# The existing Fermilab Booster: lattice and magnets

## What this page covers

The present Fermilab Booster as a machine: its parameters as given by the
1973 design report (TM-405), the 1998 operations manual ("Rookie Book"), the
2017 PIP-II Conceptual Design Report and other references; the lattice of one
of its 24 identical periods, element by element, from the 1970 SYNCH listing
(TM-405 Table B-I), with the full table of optics functions, the
check values, and a MAD-X translation; the combined-function gradient magnets
(strengths, effective lengths, cross sections, apertures, acceptances, field
quality, construction); the correction magnets (dipole, quadrupole, skew
quadrupole, sextupole, octupole, transition-jump quadrupoles); the 15 Hz
resonant magnet power system and its conversion to 20 Hz; the vacuum system
(no beam pipe in the magnets); beam position monitors; magnet alignment; and
the script `booster_simplified.madx` reproduced in full with its explanation
and its errors. Added in the 2026-12-10 revision: the present-day lattice
numbers of the PIP-II MAD-X model (flange-to-flange straights of 0.88 m and
5.68 m, base tunes 6.78 / 6.81, Twiss at the L11 foil and at the painting
magnet locations, the lengthened 6.82 m L11 straight with shortened D
magnets) from the 2024 Johnson review talk; the $s$ positions of the magnets
in periods 2 and 3 and the aperture requirement for new F and D magnets at
extraction from the 2019 Kapin study; and the operational parameter table
(Table I) and measured tunes and chromaticities of the 2020 Eldred, Lebedev,
Seiya, Shiltsev paper.

Neighbouring pages (file names):
- `existing_booster_rf_injection_extraction.md`: RF system and cavities,
  acceleration cycle, transition crossing and the gamma-t jump in operation,
  injection (200 MeV, 400 MeV, the PIP-II 800 MeV plan), extraction, dampers,
  what occupies each long straight, PIP-II modifications. This page gives only
  the key numbers of these topics (including the ORBUMP chicane, painting
  magnets, extraction kickers and septum of the 2019 and 2024 talks).
- `injection_straight_and_h_minus_injection.md` and
  `extraction_and_downstream_requirements.md`: general injection and
  extraction design.
- `booster_tunnel_and_footprint.md`: tunnel cross section (10 ft versus 12 ft
  width), beam position in the tunnel, services, aisle. This page gives only
  the magnet cross section and its placement on the girders.
- `transition_energy_and_momentum_compaction.md`: theory of $\gamma_t$ and
  transition crossing.
- `magnets_rapid_cycling.md`, `vacuum_chambers_and_component_spacing.md`,
  `instabilities_and_impedance.md`, `space_charge_apertures_and_beam_parameters.md`:
  general treatment of the subjects for which this page gives the Booster
  numbers.
- `lattice_optimization_and_madx_validation.md`: MAD-X workflow and benchmark
  cases; it also treats the MAD-X script.
- `madx_reference.md`: general MAD-X syntax and conventions (BEAM, elements,
  LINE and SEQUENCE, USE, TWISS, MATCH, MAKETHIN, TRACK, the PT convention of
  the dispersion). This page uses only what the Booster translation and the
  script need, with the manual pages for each point.
- `machine_parameter_survey.md`: the Booster row in the multi-machine tables.

## Conventions and notation

- Units: SI unless stated; kG and inches are converted where they appear
  (1 kG = 0.1 T, 1 in = 25.4 mm, 1 ft = 0.3048 m). Energies are kinetic
  energies unless written as total energy $E$ or momentum $p$ (GeV/c).
  Proton mass $m_p c^2 = 0.938272$ GeV.
- Coordinates: $x$ horizontal (radial), $y$ vertical, $s$ along the design
  orbit. "F" is a combined-function magnet that focuses horizontally and
  defocuses vertically; "D" the opposite.
- The SYNCH period starts and ends at the centre of the 1.2 m straight between
  the two F magnets ("short straight", "mid-F straight"). The 6 m straight
  between the two D magnets is the "long straight" ("mid-D straight"). The
  sources write the period as FOFDOOD or DOODFOF
  [booster_rookie_book/01_p001-046 p. 3, p. 15] and as FDooDFo
  [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 53]; all describe
  the same F D (long) D F (short) sequence. The 2024 PIP-II talk writes
  "D-F-O-F-D-OO-D-F-O" with "O" the short and "OO" the long straight
  [johnson_pip2_injection p. 8], and Eldred et al. write "FOFDOOD"
  [eldred_shiltsev_sc p. 2]; same sequence. Long straight N is followed by
  short straight N in the beam direction; Long 1 is the old injection straight
  [booster_rookie_book/01_p001-046 p. 15]. The Kapin extraction study uses
  the same order: ... FMAGD02, short straight 02 (corrector package CPS02),
  FMAGU03, DMAGU03, Long 03, DMAGD03 ... [kapin_extraction p. 11]; "U" and
  "D" mean the magnet upstream and downstream of long straight N (my reading
  of the names). Magnet names in the PIP-II talk: GMF (gradient magnet F),
  GMDS (short gradient magnet D); planned new types BGMD, BGMF, BGDS (short
  D), BGDW (wide-gap D) [johnson_pip2_injection p. 10],
  [kapin_extraction p. 6].
- Lengths of straights: the 1970 SYNCH model measures drifts between the ends
  of 2.889612 m model magnets (6 m, 1.2 m, 0.5 m). Later sources give
  flange-to-flange free space (5.68 m, 0.88 m). Both are kept, with their
  origin; see section 1.2.
- Quadrupole strength: MAD-X convention $K_1 = B'/(B\rho)$, $K_1 > 0$
  focusing in $x$. TM-405 uses instead the gradient normalized to the dipole
  field, $k = (1/B_0)\,dB/dx$ in m$^{-1}$ [booster_1973/01_p001-053 p. 11];
  $K_1 = k/\rho$ with $\rho$ the bending radius. In a sector combined-function
  magnet the horizontal focusing is $K_x = K_1 + h^2$ with $h = 1/\rho$, the
  vertical $K_y = -K_1$.
- Dispersion $D$ (or $D_x$) is with respect to $\delta = \Delta p/p$, as in
  SYNCH. MAD-X `DX` is the derivative with respect to $p_t = \Delta E/(p_0c)$
  [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 22],
  [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 135], and
  $p_t \approx \beta_0\,\delta$
  [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 272-273],
  so `DX` $= D/\beta_0$ with $\beta_0$ the relativistic velocity of the
  reference particle of the MAD-X `BEAM`
  [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 269];
  the MAD-X script multiplies by $\beta_{rel}$ to get $D$
  [booster_simplified_madx l. 14-16]. The same holds for the MAD-X
  chromaticities `DQ1`, `DQ2` ($\partial Q/\partial p_t$; the usual
  $\xi = \partial Q/\partial\delta = \beta_0\,$`DQ1`)
  [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 22-23].
- MAD-X signs: `K1` $> 0$ focuses horizontally for either charge
  [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 76, p. 79];
  a positive `ANGLE` bends to the right, towards negative $x$
  [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 76],
  [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 17],
  so with positive angles $x$ points away from the centre of curvature
  ("positive to the outside" [madx_primer p. 2]) and `DX` $> 0$.
- Momentum compaction $\alpha_c = 1/\gamma_t^2$; slip factor
  $\eta = \alpha_c - 1/\gamma^2$ ($\eta > 0$ above transition), the convention
  of [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 72].
- Emittances are given as each source prints them. TM-405 acceptances
  ("90$\pi$ mm mrad") are unnormalized, area/$\pi$
  [booster_1973/01_p001-053 p. 12]. PIP-II emittances are 95 % normalized
  unless stated [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52].
- Origins: `[<slug> p. N]` with the PDF page of the source; for the MAD-X file
  `[booster_simplified_madx l. N]` with the line number in the 184-line file
  (line 1 is empty). Lines starting with `Note (not in source):` are my
  arithmetic or checks. "Read from figure, approx." marks values read from
  plots.
- Three epochs of the machine appear: as built (200 MeV injection, 15 Hz
  design, 1970-1973), as operated in 1998 (400 MeV injection since 1993,
  17 RF cavities), and the PIP-II plan (800 MeV injection, 20 Hz, 2017). The
  lattice (24 combined-function periods) is the same in all three.

## Short answers for the designer

1. Ring: 24 identical periods, no superperiodicity, period length
   19.75845 m, circumference $24 \times 19.75845 = 474.203$ m, average radius
   75.47 m [booster_1973/01_p001-053 p. 7, p. 10, p. 14]. Average radius and
   474.2 m are confirmed by $h = 84$ at 52.81 MHz
   [booster_rookie_book/01_p001-046 p. 3] and by
   [bar_rf_booster_tunnel p. 10, p. 11].
2. One period (SYNCH, 1970): 0.6 m | F 2.889612 m | 0.5 m | D 2.889612 m |
   6.0 m | D | 0.5 m | F | 0.6 m. All 96 magnets are combined-function sector
   magnets with parallel end faces (edge angle = half the bend angle)
   [booster_1973/01_p001-053 p. 11, p. 14]. The full element table and a MAD-X
   translation are in "The period lattice" below.
3. Strengths at $B\rho = 296.5$ kG m = 29.65 T m (8 GeV): F: $B = 7.2588$ kG,
   $B' = 16.0761$ kG/m; D: $B = 6.1727$ kG, $B' = -17.1101$ kG/m
   [booster_1973/01_p001-053 p. 14]. Note (not in source): $K_1 = +0.054220$
   (F), $-0.057707$ m$^{-2}$ (D); bend angles 70.742 mrad (F), 60.157 mrad (D);
   $\rho$ = 40.847 m (F), 48.034 m (D).
4. Optics of the period (SYNCH): $Q_x = 6.6998$, $Q_y = 6.8000$; phase advance
   per period 100.5 deg (x), 102.0 deg (y); $\beta_x$ 33.66 m (mid short
   straight) to 6.12 m (mid long straight); $\beta_y$ 5.27 m (mid short) to
   20.46 m (D ends at the long straight); $D$ 3.189 m (mid short) to 1.841 m
   (flat over the long straight); $\gamma_t = 5.445831$
   [booster_1973/01_p001-053 p. 14]. These are the "numbers to beat" for
   requirement 10. Nominal tunes in the text: 6.7 / 6.8
   [booster_1973/01_p001-053 p. 10], [booster_rookie_book/02_p047-086 p. 51];
   present-day model 6.78 / 6.81 [johnson_pip2_injection p. 8]; measured at
   injection 6.78 / 6.88 [eldred_shiltsev_sc p. 5].
5. The present lattice crosses transition: $\gamma_t = 5.446$ is a kinetic
   energy of 4.17 GeV (Note, not in source: $(5.446-1)\times0.938272$), about
   17 ms into the 33 ms 15 Hz ramp [booster_rookie_book/01_p001-046 p. 29] and
   about 12 ms into the 25 ms 20 Hz ramp
   [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 65]. Other
   printed values: 5.45 [booster_rookie_book/01_p001-046 p. 3],
   5.47 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 78],
   5.4783 [bar_rf_booster_tunnel p. 11].
6. The long straights are dispersive ($D = 1.84$ m in SYNCH); RF cavities
   sit in dispersive straights, listed as a problem by
   [protondriver2_2002/01_ch01-03_layout_optics p. 12].
7. Magnets: 96 (48 F, 48 D), 10 ft (3.048 m) physical length, 13 in x 18 in
   (0.33 m x 0.46 m) cross section, about 5 tons, 0.025 in laminations inside a
   stainless-steel vacuum skin, no separate beam pipe
   [booster_1973/01_p001-053 p. 20-23], [booster_rookie_book/01_p001-046 p. 20].
8. Apertures at magnet centre: F full gap 1.64 in (41.7 mm), good-field width
   4.3 in (109 mm); D full gap 2.25 in (57.2 mm), good-field width 3.0 in
   (76 mm) [booster_1973/01_p001-053 p. 12, p. 32]. Acceptance 90$\pi$ (H) and
   40$\pi$ (V) mm mrad [booster_1973/01_p001-053 p. 12]; with the extraction
   septum 15 mm above centre the vertical acceptance drops to 23$\pi$ mm mrad
   [booster_1973/03_p098-122 p. 118].
9. Peak field at 8 GeV on the design orbit: 0.726 T (F), 0.615 T (D)
   [booster_1973/01_p001-053 p. 14, p. 18], about half of the 1.4 T limit of
   requirement 2. Note (not in source): at the edge of the good-field width the
   field is about 0.81 T (F, $x$ = 54.6 mm) and 0.68 T (D, $x$ = 38.1 mm).
10. Magnet length fills 58.5 % of the ring. Note (not in source): $96 \times
    2.8896 = 277.4$ m of 474.2 m; free drift per period in the model is
    $2\times0.6 + 2\times0.5 + 6 = 8.2$ m.
11. No straight reaches 8 m: long straights are 6 m in the model
    [booster_1973/01_p001-053 p. 10], "~5.7 m" and 5.6804 m flange to flange
    in PIP-II [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 53,
    p. 54]. The 800 MeV injection insert fills the 5.68 m completely; PIP-II
    found the absorber dose unacceptable and proposed lengthening the straight
    by about 0.86 m by shortening the gradient magnets about 30 %
    [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 179]. The
    2024 design lengthens L11 by 1 m to 6.82 m flange to flange and fits the
    four-magnet ORBUMP chicane, foil, absorber and corrector into it
    [johnson_pip2_injection p. 9, p. 10]; still below 8 m.
12. Every one of the 48 straights has a BPM and a nested air-core corrector
    package (H dipole, V dipole, quadrupole, skew quadrupole)
    [booster_1973/02_p054-097 p. 54, p. 68], [booster_rookie_book/02_p047-086 p. 48, p. 76].
    Sextupoles and octupoles were added later; 12 transition-jump quadrupoles
    sit in the even-numbered short straights
    [booster_rookie_book/02_p047-086 p. 47, p. 52-53].
13. Resonant magnet power: 48 cells (1 F + 1 D magnet, 40 mH choke, 8341
    $\mu$F) in series, 4 supplies, $I(t) = 548 - 475\cos(2\pi\cdot15\,t)$ A,
    74 A to 1023 A, Q about 40 [booster_1973/01_p001-053 p. 43-47]. For 20 Hz
    the capacitor per girder goes from about 8.33 mF to 4.69 mF, power rises
    3.9 %, capacitor voltage 32 %, and all 4 supplies are needed
    [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 77].
14. No beam pipe in the magnets because a metal chamber would have to be about
    0.005 in thick at 15 Hz [booster_1973/02_p054-097 p. 61]. Consequence: the
    laminations are the beam-facing wall and dominate the impedance
    (about 300-400 $\Omega$ per magnet resistive, about 35 k$\Omega$ ring
    total) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 67-71].
15. `booster_simplified.madx` contains no lattice; it expects a sequence
    `booster` and four strength variables from a file that is not in the
    repository, and has syntax errors (`tab;e`, `k11dl`, an uncommented row
    of `*`) [booster_simplified_madx l. 19, 28, 46, 74, 76]. By the manual's
    comment rules the row of `*` is not a comment and merges with the
    `makethin` statement that follows (section 9.4). A runnable
    lattice can be written from the SYNCH listing (MAD-X block below, checked
    statement by statement against the MAD-X User's Guide, section 3.5).
16. Check values for a MAD-X model of the SYNCH period (Note, not in source,
    recomputed): $Q_x = 6.6998$, $Q_y = 6.7999$; at the period start
    $\beta_x = 33.662$ m, $\beta_y = 5.2736$ m, $D = 3.1890$ m (MAD-X `DX` =
    3.2067 m at 8 GeV); at the long-straight centre $\beta_x = 6.1217$ m,
    $\beta_y = 20.0067$ m; $\alpha_c = 0.033718$, $\gamma_t = 5.4459$. To
    compare a MAD-X `DX` with the SYNCH $D$, multiply `DX` by $\beta_0$ of the
    MAD-X `BEAM` (0.994475 at 8 GeV, the energy of the SYNCH run)
    [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 269].
17. Tunes to avoid, from operating experience: the half-integer 6.5
    (stopband, space charge at injection) [booster_1973/02_p054-097 p. 55],
    the third-order 6.667 (harmonic sextupole correction)
    [booster_rookie_book/02_p047-086 p. 52], the sum resonance
    $\nu_x + \nu_y = 13$ [booster_1973/02_p054-097 p. 55-56], and "a
    fourth-order sum resonance right through the booster operating point"
    [booster_1973/02_p054-097 p. 58]. Tunes are kept different
    ($\nu_x \neq \nu_y$) because multiturn injection makes $\epsilon_x >
    \epsilon_y$ [booster_1973/01_p001-053 p. 10].
18. Average $\beta$ in the magnets (used for impedance weighting):
    $(\beta_{xF}, \beta_{yF}, \beta_{xD}, \beta_{yD}) = (30, 7, 11, 18)$ m
    [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 78]. Note (not
    in source): from SYNCH, (29.2, 7.2, 11.1, 17.9) m.
19. Eddy-current figure of merit $\chi = \max\beta/\rho^2$ of the Booster
    lattice: 0.017 m$^{-1}$, against the 0.012 m$^{-1}$ limit Eldred and
    Valishev set for an Inconel pipe at 15 Hz [eldred_valishev_rcs p. 16-17].
20. Problems of the present Booster listed by Proton Driver II: small magnet
    aperture, linac too close to the ring, shallow tunnel (13.5 ft), transition
    crossing, large lattice functions ($\beta_{max}$ 33.7 m, $D_{max}$ 3.2 m),
    small RF aperture (2-1/4 in), RF in dispersive regions, no RF shield in
    the magnets, limited orbit correction
    [protondriver2_2002/01_ch01-03_layout_optics p. 12]. Eldred and Valishev:
    "significant field errors that reduce dynamic aperture"
    [eldred_valishev_rcs p. 6].
21. Straight lengths disagree by definition: 6.0 m (long) and 1.2 m (short)
    between model magnet ends [booster_1973/01_p001-053 p. 10],
    [johnson_pip2_injection p. 5], [kapin_extraction p. 11]; 5.68 m and
    0.88 m flange to flange in the 2024 PIP-II talk
    [johnson_pip2_injection p. 8], 5.6804 m and "~0.9 m" in the PIP-II CDR
    [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 53, p. 54].
    The magnet $s$ positions in the 2019 MAD-X extraction model reproduce the
    SYNCH geometry to 0.01 m (2.89 m magnets, 0.50 m F-D gaps, 1.20 m short
    and 6.00 m long straights) [kapin_extraction p. 11] (section 3.2).
22. PIP-II lengthens the injection straight L11 by 1 m to 6.82 m flange to
    flange by shortening the two adjacent D magnets by about 0.75 m (drawn
    "~2.1 m" against "~2.9 m" for the F magnet) [johnson_pip2_injection
    p. 9, p. 10]. Present-day model: base tunes $Q_x \approx 6.78$,
    $Q_y \approx 6.81$; at the L11 foil $\beta_x$ = 6.17 m, $\beta_y$ = 20.3 m
    (equations) or 20.03 m (plot table), $D_x \approx 2.2$ m
    [johnson_pip2_injection p. 8, p. 11].
23. Operational parameter table (2020): 474.20 m, 0.4 to 8 GeV, 15 Hz,
    $h$ = 84, 1.1 MV, $\gamma_{tr}$ = 5.478 (4.2 GeV, crossed at 17 ms), 24
    FOFDOOD cells "96 deg/cell", $\beta_{max}$ 33.7 / 20.5 m, $D_{max}$
    3.2 m, 4.5e12 protons in 81 bunches, 2.0 $\pi$ $\mu$m rms normalized
    emittance (12 $\pi$ $\mu$m 95 %) [eldred_shiltsev_sc p. 2]. Nominal
    injection tunes 6.78 / 6.88 and chromaticities $-4$ / $-16$
    [eldred_shiltsev_sc p. 5]. The paper states there is "no dedicated
    $\gamma_t$-jump system" [eldred_shiltsev_sc p. 2], against the 12
    gamma-T quadrupoles of 1998 [booster_rookie_book/02_p047-086 p. 47].
24. Aperture is the limit at extraction: with the PIP-II 16 $\pi$ mm mrad
    (95 %, normalized) beam at 8 GeV the kicked beam passes 20 to 25 mm above
    the axis in the F and D magnets just upstream of the L03 septum, against
    half gaps of 20.8 mm (F) and 28.6 mm (D); clearing the loss needs at
    least 5 mm larger half gaps in both (+10 mm full gap). Working
    specification for new gradient magnets: 2.5 to 3 in full gap
    [kapin_extraction p. 4, p. 8, p. 11-20].

## 1. Machine parameters

### 1.1 Parameter lists as printed

TM-405 Table A-1 (as built) [booster_1973/01_p001-053 p. 7]:

| parameter | value |
|---|---|
| Injection energy | 200 MeV (linac described as 203 MeV, p. 3, p. 12) |
| Extraction energy | 8 GeV |
| Average radius | 75.47 m |
| Circumference factor | 1.7 m (meaning not explained in the source) |
| Peak intensity | 4 x 10^12 protons/pulse |
| Cycling rate | 15 Hz |
| Injection field | 488 G |
| Extraction field | 6.7 kG |
| Average vacuum | 5 x 10^-7 Torr |

Rookie Book parameter list (1998, 400 MeV injection)
[booster_rookie_book/01_p001-046 p. 3]:

| parameter | value as printed |
|---|---|
| Circumference | 2$\pi$ x 74.47 m (see note) |
| Injection energy | 400 MeV kinetic |
| Extraction energy | 8 GeV kinetic |
| Cycle time | 1/15 s |
| Harmonic number | 84 |
| Transition gamma | 5.45 |
| Injection / extraction RF frequency | 37.77 / 52.81 MHz |
| Maximum RF voltage | 0.86 MV |
| Longitudinal emittance | 0.25 eV s |
| Horizontal / vertical $\beta_{max}$ | 33.7 / 20.5 m |
| Maximum dispersion | 3.2 m |
| Tune $\nu_x = \nu_y$ | 6.7 |
| Transverse emittance (normalized) | 12$\pi$ mm rad (as printed) |
| Bend magnet length | 2.9 m |
| Standard cell length | 19.76 m |
| Bend magnets per cell / total | 4 / 96 |
| Typical bunch intensity | 3 x 10^10 |
| Phase advance per cell | 96 deg |
| Cell type | FOFDOOD (DOODFOF) |

Note (not in source): $2\pi\times74.47 = 467.9$ m disagrees with
$24\times19.76 = 474.24$ m and with $h\beta c/f = 84\times0.99448\times c /
52.81$ MHz $= 474.2$ m; 74.47 is most likely a misprint of 75.47
[booster_rookie_book/01_p001-046 p. 3]. The "96 deg per cell" disagrees with
tune 6.7 over 24 cells (100.5 deg) and with the SYNCH listing (100.5 / 102.0
deg). The page also gives $\nu_x = 6.7$, $\nu_y = 6.8$ elsewhere
[booster_rookie_book/02_p047-086 p. 51].

Eldred, Lebedev, Seiya, Shiltsev 2020, Table I, "main operational
parameters" (400 MeV injection, Summer 2019 studies), transcribed completely
[eldred_shiltsev_sc p. 2]:

| parameter | value | comment as printed |
|---|---|---|
| Circumference $C$ | 474.20 m | |
| Injection energy (kinetic) $E_i$ | 400 MeV | $\beta_i$ = 0.701, $\gamma_i$ = 1.426 |
| Extraction energy (kinetic) $E_f$ | 8 GeV | $\beta_f$ = 0.994, $\gamma_f$ = 9.526 |
| Cycle time $T_0 = 1/f_0$ | 1/15 s | 20,000 turns |
| Harmonic number $h$ | 84 | |
| RF frequency $f_{RF}$ | 37.77-52.81 MHz | injection to extraction |
| Maximum RF voltage $V_{RF}$ | 1.1 MV | |
| Transition energy $E_{tr}$ | 4.2 GeV | $\gamma_{tr}$ = 5.478, at $t$ = 17 ms |
| Number of cells, magnets | 24, 96 | FOFDOOD, 96 deg/cell |
| Total intensity $N_p$ | 4.5e12 | $N_b$ = 81 bunches |
| Rms normalized emittance $\varepsilon_{x,y}$ | 2.0 $\pi$ $\mu$m | 12 $\pi$ $\mu$m for 95 % |
| $\beta$ functions $\beta_{x,y}$ | 33.7 / 20.5 m | maximum |
| Dispersion $D_x$ | 3.2 m | maximum |

Further numbers in the same paper: magnets and capacitor banks form a
resonant network with $Q$ = 40 excited by a 15 Hz biased sine; acceleration
0.4 to 8 GeV takes 33.3 ms (half the magnet cycle, about 20,000 turns)
[eldred_shiltsev_sc p. 2]. Note (from the source page): the printed
$\beta_i$ = 0.701 should be 0.713 for 400 MeV; $\gamma_{tr}$ = 5.478 gives
$E_{tr}$ = 4.20 GeV and $\alpha_c$ = 0.0333. The "96 deg/cell" repeats the
Rookie Book value and disagrees with the 100.5 / 102.0 deg of the SYNCH
listing and with tunes 6.7 to 6.9 over 24 cells (Note, not in source:
$6.78\times360/24 = 101.7$ deg, $6.88\times360/24 = 103.2$ deg).

PIP-II review talk 2024, "Booster Lattice" [johnson_pip2_injection p. 5,
p. 8]: 24 periods of 19.8 m, 474.2 m (also printed "474 m");
D-F-O-F-D-OO-D-F-O combined-function lattice; symmetric straights, short
"O" 0.88 m and long "OO" 5.68 m; base tunes $Q_x \sim 6.78$, $Q_y \sim 6.81$;
injection 400 to 800 MeV; "resonant rep rate" 15 to 20 Hz; injected beam
power 4.5 to 17 kW. The cell drawing on p. 5 of the same talk labels a
"LONG SECTION 6.0m" and a "1.2m SHORT SECTION".

PIP-II requirements for the Booster (Table 2.13)
[pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52]: 800 MeV
H$^-$ in, 8.0 GeV out, 6.7e12 injected / 6.5e12 extracted protons per pulse,
20 Hz, RF 44.7 MHz (injection) to 52.8 MHz (extraction), total RF voltage
1.2 MV, injection 0.55 ms / 292 turns, 16 mm mrad (95 %, normalized), Laslett
tune shift at most -0.17, 0.1 eV s (97 %), 12.2 MeV, 8.2 ns. Present loss
limit 525 W ring-wide. Further RF, injection and extraction numbers are in
`existing_booster_rf_injection_extraction.md`.

### 1.2 Comparison of lattice-level numbers between sources

| quantity | TM-405 (1970 design, 1973) | Rookie Book (1998) | PIP-II CDR (2017) | others |
|---|---|---|---|---|
| periods | 24, no superperiod [booster_1973/01_p001-053 p. 10] | 24 [booster_rookie_book/01_p001-046 p. 15] | 24 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 53] | 24 [bar_rf_booster_tunnel p. 9], [wei_ring_design/01_p001-028 p. 10] |
| period length (m) | 19.75845 [booster_1973/01_p001-053 p. 14] | 19.76 [booster_rookie_book/01_p001-046 p. 3] | not printed | |
| circumference (m) | 474.203 (24 periods), $2\pi\times75.47$ [booster_1973/01_p001-053 p. 7, p. 14] | $2\pi\times74.47$ as printed [booster_rookie_book/01_p001-046 p. 3] | not printed in the Booster section | 474.2 [bar_rf_booster_tunnel p. 10]; 474 [eldred_valishev_rcs p. 7] |
| magnet length (m) | 2.889612 model, 2.916-2.942 effective, 3.048 physical [booster_1973/01_p001-053 p. 14, p. 15, p. 22] | 2.9 bend length [booster_rookie_book/01_p001-046 p. 3] | 2.89 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 69] | |
| long straight (m) | 6 [booster_1973/01_p001-053 p. 10] | 6 [booster_rookie_book/01_p001-046 p. 15] | ~5.7; 5.6804 flange to flange [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 53, p. 54] | |
| short straight (m) | 1.2 [booster_1973/01_p001-053 p. 10] | 1.2 [booster_rookie_book/01_p001-046 p. 15] | ~0.9 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 53] | |
| F-D gap (m) | 0.5 [booster_1973/01_p001-053 p. 10] | not printed | not printed | |
| tunes | 6.7 / 6.8 nominal; 6.6998 / 6.8000 SYNCH [booster_1973/01_p001-053 p. 10, p. 14] | 6.7 = 6.7 (p. 3); 6.7 / 6.8 (p. 51) [booster_rookie_book/01_p001-046 p. 3], [booster_rookie_book/02_p047-086 p. 51] | 6.8 / 6.81 used in painting simulation [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 61] | 6.785 / 6.810 matching target [booster_simplified_madx l. 31]; 6.7 / 6.8 [wei_ring_design/01_p001-028 p. 10] |
| $\gamma_t$ | 5.445831 (SYNCH), 5.446 [booster_1973/01_p001-053 p. 11, p. 14] | 5.45 [booster_rookie_book/01_p001-046 p. 3] | 5.47 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 78] | 5.4783 [bar_rf_booster_tunnel p. 11]; 5.45 [protondriver2_2002/01_ch01-03_layout_optics p. 12]; $E_t$ = 4.2 GeV [eldred_valishev_rcs p. 7] |
| $\beta_x$ max / min (m) | 33.66 / 6.12 [booster_1973/01_p001-053 p. 14] | 33.7 max [booster_rookie_book/01_p001-046 p. 3] | 33 (short) / ~6 (long) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 53]; 34 at the short-straight trim quads (p. 72) | 33.7 [protondriver2_2002/01_ch01-03_layout_optics p. 12] |
| $\beta_y$ max / min (m) | 20.46 / 5.27 [booster_1973/01_p001-053 p. 14] | 20.5 max [booster_rookie_book/01_p001-046 p. 3] | 20 (long) / ~5.3 (short) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 53] | |
| $D$ max / min (m) | 3.189 / 1.841 [booster_1973/01_p001-053 p. 14] | 3.2 max [booster_rookie_book/01_p001-046 p. 3]; fig. 2.3 reads 3.4 / 2.0-2.1 (approx.) [booster_rookie_book/01_p001-046 p. 20] | 2.2 (short) / ~1.2 (long) (p. 53, Fig. 2.46); 2.18 at the foil in the long straight (Table 2.17, p. 60) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications] | 3.2 [protondriver2_2002/01_ch01-03_layout_optics p. 12] |
| injection energy | 200 MeV | 400 MeV | 800 MeV | |
| repetition rate | 15 Hz | 15 Hz | 20 Hz | ran at 2.5 Hz, planned 7.5 Hz in 2002 [protondriver2_2002/01_ch01-03_layout_optics p. 18]; 7.5 Hz [tang_ring_design p. 3], [wei_ring_design/02_p026-050 p. 41] |

The same quantities in the three later references (Kapin 2019 MAD-X
extraction model; Eldred et al. 2020 operational table and measurements;
Johnson 2024 PIP-II MAD-X model):

| quantity | Kapin 2019 [kapin_extraction] | Eldred et al. 2020 [eldred_shiltsev_sc] | Johnson 2024 [johnson_pip2_injection] |
|---|---|---|---|
| periods, period length | 24 (p. 22); magnet starts repeat every 19.758 m (Note, from the $s$ labels of p. 11) | 24 cells, 96 magnets (p. 2) | 24, 19.8 m (p. 5) |
| circumference | not printed | 474.20 m (p. 2) | 474.2 m (p. 5), "474 m" (p. 8) |
| magnet length | 2.89 m for DMAGD02, FMAGU03, DMAGD03 (p. 11) | not printed | GMF "~2.9 m", short GMDS "~2.1 m" (schematic, p. 10) |
| long straight | 6.00 m (DMAGU03 end, printed 48.40, geometry 46.40, to DMAGD03 start 52.40 m, p. 11) | not printed | 5.68 m "OO" (p. 8); 6.0 m on the cell drawing (p. 5); L11 6.82 m f-f after the PIP-II change (p. 10) |
| short straight | 1.20 m (about 38.92 to 40.12 m, p. 11) | not printed | 0.88 m "O" (p. 8); 1.2 m on the cell drawing (p. 5) |
| F-D gap | 0.50 m (35.53 to 36.03, 43.01 to 43.51 m, p. 11) | not printed | not printed |
| tunes | $\nu$ = 6.7 / 6.8 (p. 8); vertical ~6.8, 0.283 x $2\pi$ = 101.88 deg per cell (1979 Brown, p. 22) | 6.78 / 6.88 nominal at injection (p. 5); measured over the cycle 6.73-6.82 / 6.82-6.90 (Fig. 3, p. 3, read from figure) | 6.78 / 6.81 base (p. 8) |
| $\gamma_t$ | not printed | 5.478, $E_{tr}$ = 4.2 GeV at 17 ms (p. 2) | not printed |
| $\beta_x$ max / min | not printed | 33.7 max (p. 2) | 33 to 34.5 / about 6 (read from figure, p. 8); 32.4 to 35 at the short straights S09-S12 (table, p. 18) |
| $\beta_y$ max / min | $\sigma_y$ = 2.4 mm at the D magnet implies about 20 m (Note on the source page, p. 9) | 20.5 max (p. 2) | 20 to 20.5 / about 5.2 (read from figure, p. 8, p. 18); 5.15 to 5.25 at S09-S12 (table, p. 18) |
| $D$ max | not printed | 3.2 m (p. 2) | 2.2 m at the L11 foil (p. 8); maximum not printed |
| optics at a long-straight point | | IPM: $\beta_x$ = 6.0, $\beta_y$ = 20.3, $D_x$ = 1.8 m (p. 6) | L10, L12 centres: $\beta_x$ 6.1 / 6.0, $\beta_y$ 20 / 20 (p. 18); L11 foil: 6.17, 20.3 (or 20.03), $D_x$ 2.2 (p. 11) |

Notes (not in source) on the later references:
- Kapin's $s$ coordinate coincides with the SYNCH coordinate of section 3.2
  with $s$ = 0 at the centre of the short straight before period 1:
  FMAGU03 starts at 40.12 m = $2\times19.75845 + 0.6$ = 40.117 m; DMAGD02
  starts at 32.64 m = $19.75845 + 12.87922$ = 32.638 m; DMAGD03 starts at
  52.40 m = $2\times19.75845 + 12.87922$ = 52.396 m; FMAGD02 starts at
  36.03 m = $19.75845 + 16.26884$ = 36.027 m. So the 2019 MAD-X model still
  has the SYNCH geometry. The printed end of DMAGU03 (48.40 m) must be
  46.40 m (2.89 m magnet, then the 6.00 m Long 03 to 52.40 m), and the
  printed end of DMAGU02 (25.84 m) does not fit the geometry, which gives
  $19.75845 + 6.87922 = 26.638$ m; the labels on the source slide are small
  and blurred [kapin_extraction p. 11].
- The 2024 flange-to-flange lengths and the SYNCH lengths are both
  consistent with the 3.048 m physical magnet: $6.0 - 0.158 = 5.84$ m and
  $1.2 - 0.158 = 1.04$ m between physical magnet ends; flanges, bellows and
  end frames take a further 0.16 m to give 5.68 m and 0.88 m. The sources do
  not give this breakdown.
- The 2024 $\beta_x$ of 35 m at HPMS09 is above the SYNCH maximum of
  33.67 m; the 2024 model includes the lengthened L11 and the shortened D
  magnets, which perturb the optics near L11 (the source says only that the
  injection lattice "has not functionally changed")
  [johnson_pip2_injection p. 6, p. 18].

Note (not in source) on the disagreements:
- Straight lengths: the SYNCH drifts are measured between the ends of the
  2.8896 m model magnets. The physical magnets are 3.048 m, 0.158 m longer;
  with centres fixed the physical gaps are 6 - 0.158 = 5.84 m (long),
  1.2 - 0.158 = 1.04 m (short), 0.5 - 0.158 = 0.34 m (F-D). The PIP-II
  5.68 m is flange to flange, which also excludes the end flanges and bellows
  of the magnets (TM-405 describes 1 in end frames, a bellows at one end and
  disc flanges at both ends [booster_1973/01_p001-053 p. 22-23]).
- $\gamma_t$: 5.446 is the 1970 design model; 5.47, 5.4783 and 5.478
  [eldred_shiltsev_sc p. 2] come from later models of the real machine; the
  sources do not describe those models.
- Phase advance per cell: "96 deg" in the Rookie Book and in Eldred et al.
  [booster_rookie_book/01_p001-046 p. 3], [eldred_shiltsev_sc p. 2]; 100.5 /
  102.0 deg in SYNCH; 101.88 deg vertical in the 1979 Brown report quoted by
  Kapin [kapin_extraction p. 22]. Kicker-to-septum vertical phase: about
  90 deg (1968 design), about 93 deg (1973), about 102 deg (2019 MAD-X)
  [kapin_extraction p. 7, p. 8, p. 22].
- Dispersion: PIP-II's 2.2 m / 1.2 m (Fig. 2.46) are about 0.69 times the
  SYNCH values, while its Table 2.17 gives 2.18 m in the long straight. A
  possible reading: $1.8414/\beta_{rel}(0.8\ \mathrm{GeV}) = 1.8414/0.8418 =
  2.187$ m, which is the MAD-X `DX` at 800 MeV; if Table 2.17 lists MAD-X
  `DX` at 800 MeV, it agrees with SYNCH. The source does not say which
  definition it uses, and nothing in the sources explains the 0.69 factor in
  Fig. 2.46.

### 1.3 Kinematics used on this page

Note (not in source), $m_pc^2 = 0.938272$ GeV, $B\rho = p/0.299792458$:

| kinetic energy | $p$ (GeV/c) | $\beta_{rel}$ | $\gamma$ | $B\rho$ (T m) | F field on orbit (T) | D field on orbit (T) | magnet current (A, linear) |
|---|---|---|---|---|---|---|---|
| 0.2 GeV | 0.644445 | 0.566160 | 1.213158 | 2.1496 | 0.0526 | 0.0448 | 74 (printed) |
| 0.4 GeV | 0.954263 | 0.713056 | 1.426316 | 3.1831 | 0.0779 | 0.0663 | 110 |
| 0.8 GeV | 1.463296 | 0.841811 | 1.852631 | 4.8810 | 0.1195 | 0.1016 | 168 |
| 8 GeV | 8.888889 | 0.994475 | 9.526312 | 29.6501 | 0.7259 | 0.6173 | 1023 (printed) |

Fields scale the SYNCH 8 GeV values by $p$; currents scale 1023 A by $p$ and
ignore saturation. Average dipole field over the 277.4 m of magnet:
$2\pi B\rho/277.4$ m = 0.0487 T at 200 MeV (printed injection field 488 G) and
0.672 T at 8 GeV (printed extraction field 6.7 kG)
[booster_1973/01_p001-053 p. 7].

## 2. Ring layout, numbering and use of the straights

- 96 combined-function magnets in 24 identical periods; each period has two
  F and two D magnets, one 6 m long straight (between the D magnets) and one
  1.2 m short straight (between the F magnets), and two 0.5 m F-D gaps used
  for vacuum pump connections [booster_1973/01_p001-053 p. 10].
- Mechanical module: a girder (25 ft box girder) carries one F and one D
  magnet, a choke, a capacitor bank, an ion pump, a corrector package and a
  beam position detector; 48 modules, two mirror-image modules plus a 6 m
  straight per period [booster_1973/01_p001-053 p. 6, p. 20],
  [booster_rookie_book/01_p001-046 p. 15]. Fig. 2.1 of the Rookie Book puts the
  choke under the F magnet, the ion pump between the magnets and the capacitor
  banks under the D magnet [booster_rookie_book/01_p001-046 p. 16]. Three
  supports per period: one under the mid-F straight, to which the mid-F ends of
  both girders are pinned, one under the other end of each girder
  [booster_1973/01_p001-053 p. 20].
- Beam detectors and orbit correctors are at the downstream end of each 6 m
  and each 1.2 m straight [booster_1973/01_p001-053 p. 10].
- Use of the straights as built: 16 RF cavities in 8 long straights, 2 long
  straights for injection, 2 for extraction [booster_1973/01_p001-053 p. 3].
  In 1998: injection at Long 1, extraction kickers at Long 2 and Long 12,
  septa at Long 3 (to MI-8) and Long 13 (to the dump), 17 RF cavities (two in
  each of L14, 15, 16, 19, 21, 22, 23, 24 and one in L17), ramped sextupoles
  in L4, L10, L18, harmonic sextupoles in L4, L5, L7 (and L6 or L8), octupoles
  in L8 and L20, transition-jump quadrupoles in the even short straights,
  sextupoles in the odd short straights
  [booster_rookie_book/02_p047-086 p. 47, p. 52-53, p. 63-65, p. 78-83]. In
  2020: 22 RF cavities [bar_rf_booster_tunnel p. 9]; PIP-II moves injection to
  Long 11 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54]. The
  full straight-by-straight table is in
  `existing_booster_rf_injection_extraction.md`.
- Use of the straights in the 2024 PIP-II plan (ring map, positions read
  from figure, approx.) [johnson_pip2_injection p. 5, p. 8]: present 400 MeV
  injection at P24/P1; extraction septum MP02 at P3; collimators P5 to P7;
  "New 2SC" next to P8 (not explained); future 800 MeV injection in L11;
  notch kickers and one extraction kicker in L12; notch absorber P12/P13; RF
  stations RF1 to RF22 in P14 to P24 (RF20 new, RF21 and RF22 future, in P18
  and P20). Painting magnets in short straights S09 to S12 and in L10, L12
  and at both ends of L11 [johnson_pip2_injection p. 18]. Extraction in 2019:
  4 or 5 vertical kickers in L02, dogleg magnets, corrector and septum in L03
  [kapin_extraction p. 11]. Eldred et al.: IPMs near periods 3-4, collimators
  near 5-6 (the BLM at S06 sees the largest loss), extraction near 3
  [eldred_shiltsev_sc p. 1, p. 3].
- Beam direction: in the Rookie Book plan view the period numbers increase
  counterclockwise [booster_rookie_book/01_p001-046 p. 5], and the numbering
  follows the beam [booster_rookie_book/01_p001-046 p. 15]; so the beam
  circulates counterclockwise in that view (inference on the source page).
  Eldred et al. Fig. 1 also numbers counterclockwise [eldred_shiltsev_sc
  p. 1]; the 2024 ring map numbers clockwise from the top, but its north
  arrow points to the right, so the drawing may be mirrored or rotated
  relative to the others [johnson_pip2_injection p. 5]. Beam direction is
  not resolvable from these drawings.
- Beam elevation: unbumped proton closed orbit at 221.431 m, H$^-$ in the
  BTL at 221.641 m (210 mm higher) at the L11 injection
  [johnson_pip2_injection p. 10].
- Placement in the tunnel: magnets against the inner wall of the 10 ft wide,
  8 ft high tunnel, utilities behind them, aisle on the outer side
  [booster_1973/01_p001-053 p. 5, p. 6, p. 9]. Details and the 10 ft versus
  12 ft disagreement are in `booster_tunnel_and_footprint.md`.

## 3. The period lattice (1970 SYNCH listing, TM-405 Table B-I)

TM-405 prints the SYNCH run that defines the design lattice: "SYNCH RUN 8004
... BOOSTER LATTICE TUNE INCLUDING EDGE FUCUSING 2/16/70" (as printed), a
faint rotated line-printer listing [booster_1973/01_p001-053 p. 14].

### 3.1 Element definitions (as printed)

[booster_1973/01_p001-053 p. 14]

| name | SYNCH type | length (m) | parameters as printed |
|---|---|---|---|
| OO | DRF (drift) | 0.3 | |
| O | DRF | 0.25 | (printed label looks like "D" or "O") |
| OOO | DRF | 1.5 | |
| D | MAG | 0.722403 | $B'$ = -17.1101, $B\rho$ = 296.502, $B$ = 6.1727, 200. |
| F | MAG | 0.722403 | $B'$ = 16.0761, $B\rho$ = 296.500, $B$ = 7.2588, 200. |
| ED | CRD (thin matrix) | 0 | x: rows (1, 0, 0) and (0.00062639, 1, 0); y: rows (1, 0, 0) and (-0.00062639, 1, 0) |
| EF | CRD (thin matrix) | 0 | x: rows (1, 0, 0) and (0.00086636, 1, 0); y: rows (1, 0, 0) and (-0.00086636, 1, 0) |

- The MAG column headers are faint; the source page reads them as $B'$,
  $B\rho$, $B$. Units are not printed; kG/m, kG m and kG are inferred because
  $B\rho = 296.5$ kG m is the rigidity of an 8 GeV proton and $B'/B$ = 2.215
  (F) and 2.772 (D) m$^{-1}$ match the quoted normalized gradients. The last
  value "200." is not explained [booster_1973/01_p001-053 p. 14].
- The third significant digit of the CRD values is hard to read in the scan;
  0.00062639 and 0.00086636 are the readings that reproduce the printed tunes
  and betas, and they equal $\tan(\theta/2)/\rho$ of each magnet
  [booster_1973/01_p001-053 p. 14]. In the CRD matrix the element (2,1) is
  $+a$ horizontally (defocusing) and $-a$ vertically (focusing): the edge
  focusing of a curved magnet whose end faces are parallel (laminations
  stacked along the curved orbit but all parallel)
  [booster_1973/01_p001-053 p. 11].
- Ring definition "OOO CYA 36 24": a 36-element period repeated 24 times
  [booster_1973/01_p001-053 p. 14].

Period sequence (36 elements, as printed in three lines)
[booster_1973/01_p001-053 p. 14]:

```
OO OO EF F F F F EF O O ED D
D D D ED OOO OOO OOO OOO ED D
D D D ED O O EF F F F F EF OO OO
```

### 3.2 Element-by-element layout of one period

Each magnet is four sector slices of 0.722403 m with no edges between them,
so a single sector magnet of 2.889612 m is equivalent.

| # | element(s) | length (m) | $s$ at exit (m) | description |
|---|---|---|---|---|
| 1-2 | OO, OO | 0.3 + 0.3 | 0.6 | second half of the 1.2 m short (mid-F) straight |
| 3 | EF | 0 | 0.6 | entrance edge of F |
| 4-7 | F x 4 | 2.889612 | 3.48961 | F magnet |
| 8 | EF | 0 | 3.48961 | exit edge of F |
| 9-10 | O, O | 0.25 + 0.25 | 3.98961 | 0.5 m F-D gap |
| 11 | ED | 0 | 3.98961 | entrance edge of D |
| 12-15 | D x 4 | 2.889612 | 6.87922 | D magnet |
| 16 | ED | 0 | 6.87922 | exit edge of D |
| 17-20 | OOO x 4 | 6.0 | 12.87922 | 6 m long (mid-D) straight |
| 21 | ED | 0 | 12.87922 | entrance edge of D |
| 22-25 | D x 4 | 2.889612 | 15.76884 | D magnet |
| 26 | ED | 0 | 15.76884 | exit edge of D |
| 27-28 | O, O | 0.5 | 16.26884 | F-D gap |
| 29 | EF | 0 | 16.26884 | entrance edge of F |
| 30-33 | F x 4 | 2.889612 | 19.15845 | F magnet |
| 34 | EF | 0 | 19.15845 | exit edge of F |
| 35-36 | OO, OO | 0.6 | 19.75845 | first half of the next short straight |

[booster_1973/01_p001-053 p. 14]. Period length 19.75845 m; ring
474.203 m.

The same layout in absolute $s$ in the 2019 MAD-X extraction model, header
"FNAL Booster (Extraction - Cells 02-03)" [kapin_extraction p. 11] (labels
small and partly blurred on the slide; the right-hand column is the SYNCH
position of the same edge, Note, not in source, with $s$ = 0 at the centre
of the short straight before period 1):

| element | $s$ labels printed (m) | SYNCH position (m) |
|---|---|---|
| DMAGU02 (D upstream of L02), exit | about 25.84 (pair 25.84 / 25.95) | 26.638 |
| L02: 4 kicker boxes MKS02 ("4(5) Vkickers"), IBEX02, corrector package CPL02 | about 25.95 to 32.6 | 26.638 to 32.638 |
| DMAGD02 | 32.64 to 35.53 | 32.638 to 35.528 |
| FMAGD02 | 36.03 to about 38.9 | 36.027 to 38.917 |
| short straight 02: corrector package CPS02 | about 39.5 to 40.1 | 38.917 to 40.117 |
| FMAGU03 | 40.12 to 43.01 | 40.117 to 43.007 |
| DMAGU03 | 43.51 to 48.40 (as read; 46.40 fits) | 43.507 to 46.396 |
| L03: dog03_1, CPL03, dog03_2, septum BSE (SEPT03, centre 49.93), dog03_3, dog03_4, BPML03, IBEX03 | 48.4 to 52.40 | 46.396 to 52.396 |
| DMAGD03 | 52.40 to 55.29 | 52.396 to 55.286 |

The extraction line leaves L03 rising at "> 2.5 deg" over DMAGD03 (3.3 deg
on the 2008 assembly drawing) [kapin_extraction p. 11, p. 20, p. 26]. The
$s$ axis of the header drawing is not linear [kapin_extraction p. 11].

Derived element parameters. Note (not in source), from the printed values:

| quantity | F | D |
|---|---|---|
| magnetic length $L$ (m) | 2.889612 | 2.889612 |
| field on orbit $B$ (T) at 29.65 T m | 0.72588 | 0.61727 |
| gradient $B'$ (T/m) | +1.60761 | -1.71101 |
| bend angle $\theta = LB/(B\rho)$ (rad) | 0.07074238 (4.053 deg) | 0.06015713 (3.447 deg) |
| bending radius $\rho$ (m) | 40.84697 | 48.03441 |
| $h = 1/\rho$ (m$^{-1}$) | 0.02448162 | 0.02081841 |
| $K_1 = B'/(B\rho)$ (m$^{-2}$) | +0.05421956 | -0.05770652 |
| $K_x = K_1 + h^2$ (m$^{-2}$) | +0.0548189 | -0.0572731 |
| $B'/B$ (m$^{-1}$) | 2.215 | 2.772 |
| edge angle $\theta/2$ (rad) | 0.03537119 | 0.03007856 |
| $\tan(\theta/2)/\rho$ (m$^{-1}$) | 0.00086631 | 0.00062638 |
| integrated gradient $K_1L$ (m$^{-1}$) | +0.156674 | -0.166750 |

- Total bend: $48(\theta_F + \theta_D) = 6.283176$ rad, $2\pi - 9\times10^{-6}$.
  The handwritten "DESIGN CASE" note on the listing states the same closure
  condition, "$48\times2.8896\,(B_F + B_D) = 2\pi\times296.5$", together with
  "$\frac{1.64}{24}B_F = \frac{2.25}{28}B_D$" (F and D in series at equal
  current, gaps 1.64 and 2.25 in, 24 and 28 turns), giving $B_F$ = 7.2588 kG
  and $B_D$ = 6.1727 kG [booster_1973/01_p001-053 p. 14].
- The text values of the normalized gradient are $k$ = 2.20 m$^{-1}$ (F) and
  -2.76 m$^{-1}$ (D) [booster_1973/01_p001-053 p. 11].

### 3.3 Optics functions through one period (as printed)

Columns: $s$ (m); NAME; $\psi_x/2\pi$; $\beta_x$ (m); $\alpha_x$; $D$ (m,
printed XEQ); $D'$ (printed DXEQ); $\sqrt{\beta_x}$ (m$^{1/2}$); $\psi_y/2\pi$;
$\beta_y$ (m); $\alpha_y$; $\sqrt{\beta_y}$ (m$^{1/2}$). The vertical
dispersion columns YEQ, DYEQ are 0.0 in every row and are omitted
[booster_1973/01_p001-053 p. 14].

Location of each row. The source page states that values are at the exit of
the named element. Note (not in source): recomputing the period shows instead
that each row is at the point where the named element begins (row 3, "EF",
has $\alpha_x$ before the edge kick; row 4, "F", after it), and row 37 is the
period end. The "location" column below gives the physical point, which is
what a MAD-X comparison needs.

| row | $s$ | name | location | $\psi_x/2\pi$ | $\beta_x$ | $\alpha_x$ | $D$ | $D'$ | $\sqrt{\beta_x}$ | $\psi_y/2\pi$ | $\beta_y$ | $\alpha_y$ | $\sqrt{\beta_y}$ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 0.0 | OO | period start, centre of short straight | 0.0 | 33.66233 | 0.00000 | 3.18908 | 0.00000 | 5.80192 | 0.0 | 5.27346 | 0.00000 | 2.29643 |
| 2 | 0.30000 | OO | short straight | 0.00142 | 33.66590 | -0.00891 | 3.18908 | 0.00000 | 5.80215 | 0.00904 | 5.29053 | -0.05689 | 2.30012 |
| 3 | 0.60000 | EF | F entrance, before edge | 0.00284 | 33.67302 | -0.01782 | 3.18908 | 0.00000 | 5.80285 | 0.01803 | 5.34173 | -0.11378 | 2.31122 |
| 4 | 0.60000 | F | F entrance, after edge | 0.00284 | 33.67302 | -0.04700 | 3.18908 | 0.00276 | 5.80285 | 0.01803 | 5.34173 | -0.10915 | 2.31122 |
| 5 | 1.32240 | F | F, 1/4 | 0.00628 | 32.80085 | 1.24278 | 3.15193 | -0.10537 | 5.72720 | 0.03893 | 5.75479 | -0.46803 | 2.39892 |
| 6 | 2.04481 | F | F centre | 0.00992 | 30.14996 | 2.39172 | 3.03757 | -0.21049 | 5.49090 | 0.05754 | 6.7198 | -0.88038 | 2.59226 |
| 7 | 2.76721 | F | F, 3/4 | 0.01400 | 26.02082 | 3.26953 | 2.84927 | -0.3095 | 5.10106 | 0.07299 | 8.34702 | -1.39331 | 2.88912 |
| 8 | 3.48961 | EF | F exit, before edge | 0.01891 | 20.88146 | 3.77677 | 2.59239 | -0.39988 | 4.56962 | 0.08516 | 10.82230 | -2.06544 | 3.28973 |
| 9 | 3.48961 | O | F exit, after edge | 0.01891 | 20.88146 | 3.75868 | 2.59239 | -0.39763 | 4.56962 | 0.08516 | 10.82230 | -2.05606 | 3.28973 |
| 10 | 3.73961 | O | centre of F-D gap | 0.02091 | 19.04740 | 3.57756 | 2.49298 | -0.39763 | 4.36433 | 0.08867 | 11.88052 | -2.17681 | 3.44681 |
| 11 | 3.98961 | ED | D entrance, before edge | 0.02310 | 17.30389 | 3.39645 | 2.39357 | -0.39763 | 4.15979 | 0.09187 | 12.99912 | -2.29757 | 3.60543 |
| 12 | 3.98961 | D | D entrance, after edge | 0.02310 | 17.30389 | 3.38561 | 2.39357 | -0.39613 | 4.15979 | 0.09187 | 12.99912 | -2.28943 | 3.60543 |
| 13 | 4.71202 | D | D, 1/4 | 0.03074 | 13.21627 | 2.32902 | 2.14720 | -0.28743 | 3.63542 | 0.09978 | 16.10139 | -1.96176 | 4.01265 |
| 14 | 5.43442 | D | D centre | 0.04059 | 10.43932 | 1.55367 | 1.97622 | -0.18733 | 3.23095 | 0.10640 | 18.55471 | -1.40014 | 4.30752 |
| 15 | 6.15682 | D | D, 3/4 | 0.05277 | 8.63678 | 0.96592 | 1.87527 | -0.09285 | 2.93884 | 0.11233 | 20.06651 | -0.67155 | 4.47957 |
| 16 | 6.87922 | ED | D exit, before edge | 0.06706 | 7.59194 | 0.49481 | 1.84140 | -0.00115 | 2.75535 | 0.11798 | 20.45649 | 0.13714 | 4.52289 |
| 17 | 6.87922 | OOO | D exit, after edge (long straight start) | 0.06706 | 7.59194 | 0.49005 | 1.84140 | 0.00000 | 2.75535 | 0.11798 | 20.45649 | 0.14995 | 4.52289 |
| 18 | 8.37922 | OOO | long straight +1.5 m | 0.10133 | 6.48931 | 0.24503 | 1.84140 | 0.00000 | 2.54741 | 0.12976 | 20.11911 | 0.07498 | 4.48543 |
| 19 | 9.87922 | OOO | centre of long straight | 0.13958 | 6.12177 | -0.00000 | 1.84140 | 0.00000 | 2.47422 | 0.14167 | 20.00664 | -0.00000 | 4.47288 |
| 20 | 11.37922 | OOO | long straight +4.5 m | 0.17782 | 6.48931 | -0.24503 | 1.84140 | 0.00000 | 2.54741 | 0.15358 | 20.11911 | -0.07498 | 4.48543 |
| 21 | 12.87922 | ED | long straight end, before D edge | 0.21210 | 7.59194 | -0.49005 | 1.84140 | 0.00000 | 2.75535 | 0.16536 | 20.45649 | -0.14995 | 4.52289 |
| 22 | 12.87922 | D | D entrance, after edge | 0.21210 | 7.59194 | -0.49481 | 1.84140 | 0.00115 | 2.75535 | 0.16536 | 20.45649 | -0.13714 | 4.52289 |
| 23 | 13.60163 | D | D, 1/4 | 0.22639 | 8.63678 | -0.96592 | 1.87527 | 0.09285 | 2.93884 | 0.17100 | 20.06651 | 0.67155 | 4.47957 |
| 24 | 14.32403 | D | D centre | 0.23857 | 10.43932 | -1.55367 | 1.97622 | 0.18733 | 3.23095 | 0.17693 | 18.55471 | 1.40014 | 4.30752 |
| 25 | 15.04643 | D | D, 3/4 | 0.24842 | 13.21627 | -2.32902 | 2.14720 | 0.28743 | 3.63542 | 0.18355 | 16.10139 | 1.96176 | 4.01265 |
| 26 | 15.76884 | ED | D exit, before edge | 0.25606 | 17.30389 | -3.38561 | 2.39357 | 0.39613 | 4.15979 | 0.19146 | 12.99912 | 2.28943 | 3.60543 |
| 27 | 15.76884 | O | D exit, after edge | 0.25606 | 17.30389 | -3.39645 | 2.39357 | 0.39763 | 4.15979 | 0.19146 | 12.99912 | 2.29757 | 3.60543 |
| 28 | 16.01884 | O | centre of F-D gap | 0.25825 | 19.04740 | -3.57756 | 2.49298 | 0.39763 | 4.36433 | 0.19467 | 11.88052 | 2.17681 | 3.44681 |
| 29 | 16.26884 | EF | F entrance, before edge | 0.26024 | 20.88146 | -3.75868 | 2.59239 | 0.39763 | 4.56962 | 0.19818 | 10.82230 | 2.05606 | 3.28973 |
| 30 | 16.26884 | F | F entrance, after edge | 0.26024 | 20.88146 | -3.77677 | 2.59239 | 0.39988 | 4.56962 | 0.19818 | 10.82230 | 2.06544 | 3.28973 |
| 31 | 16.99124 | F | F, 1/4 | 0.26515 | 26.02082 | -3.26953 | 2.84927 | 0.3095 | 5.10106 | 0.21034 | 8.34702 | 1.39331 | 2.88912 |
| 32 | 17.71364 | F | F centre | 0.26924 | 30.14996 | -2.39172 | 3.03757 | 0.21049 | 5.49090 | 0.22579 | 6.7198 | 0.88038 | 2.59226 |
| 33 | 18.43605 | F | F, 3/4 | 0.27288 | 32.80085 | -1.24278 | 3.15193 | 0.10537 | 5.72720 | 0.24441 | 5.75479 | 0.46803 | 2.39892 |
| 34 | 19.15845 | EF | F exit, before edge | 0.27632 | 33.67302 | 0.04700 | 3.18908 | -0.00276 | 5.80285 | 0.26530 | 5.34173 | 0.10915 | 2.31122 |
| 35 | 19.15845 | OO | F exit, after edge | 0.27632 | 33.67302 | 0.01782 | 3.18908 | 0.00000 | 5.80285 | 0.26530 | 5.34173 | 0.11378 | 2.31122 |
| 36 | 19.45845 | OO | short straight | 0.27774 | 33.66590 | 0.00891 | 3.18908 | 0.00000 | 5.80215 | 0.27429 | 5.29053 | 0.05689 | 2.30012 |
| 37 | 19.75845 | OO | period end, centre of short straight | 0.27916 | 33.66233 | -0.00000 | 3.18908 | 0.00000 | 5.80192 | 0.28333 | 5.27346 | -0.00000 | 2.29643 |

Footer as printed: "QX = 6.65976051" (as the scan reads), "XRMS =
2.55919215", "QY = 6.80000680", "YRMS = 0.0", "TRANSITION GAMMA = 5.445831"
[booster_1973/01_p001-053 p. 14]. XRMS is not defined in the source.

Transcription notes [booster_1973/01_p001-053 p. 14] (from the source page):
the scan is faint; unreadable digits were fixed with the mirror symmetry of
the period (row $n$ and row $38-n$ have equal $\beta$, $D$ and opposite
$\alpha$, $D'$) and the transfer relations between rows: row 2 $\psi_x$ (scan
0.00162, fixed 0.00142), row 16 $\alpha_x$ (scan 0.45481, fixed 0.49481), row
24 $\psi_x$, rows 26/27 $s$, rows 6/32 $\beta_y$ last digit, rows 7/31 $D'$
last digit. The printed QX = 6.65976 conflicts with $24\times0.27916 = 6.6998$
and with the nominal 6.7; the second digit is probably a 9 (6.69976).

### 3.4 Recomputation and check values

Note (not in source): I rebuilt the period from the element table (sector
combined-function slices with $K_x = K_1 + h^2$, $K_y = -K_1$; thin edges
with horizontal $M_{21} = +a$, vertical $M_{21} = -a$) in an independent
transfer-matrix code. All 37 rows agree with the printout to better than
4e-5 relative. The source page did the same check and found $Q_x = 6.6998$,
$Q_y = 6.8000$, $\gamma_t = 5.446$ [booster_1973/01_p001-053 p. 14].

Check values (Note, not in source; "printed edges" uses the CRD values
0.00086636 / 0.00062639, "MAD-X edges" uses $E_1 = E_2 = \theta/2$):

| quantity | printed edges | MAD-X edges | printed in source |
|---|---|---|---|
| $Q_x$ | 6.699807 | 6.699820 | 6.65976 (misread, see above); $\psi_x$ = 0.27916 per period |
| $Q_y$ | 6.799930 | 6.799925 | 6.80000680 |
| phase advance per period x / y (deg) | 100.50 / 102.00 | 100.50 / 102.00 | |
| $\beta_x$, $\beta_y$ at period start (m) | 33.6622, 5.27356 | 33.6622, 5.27357 | 33.66233, 5.27346 |
| $D$, $D'$ at period start | 3.18903, 0 | 3.18902, 0 | 3.18908, 0 |
| MAD-X `DX` at period start, 8 GeV (m) | 3.2067 | 3.2067 | |
| MAD-X `DX` at period start, 0.8 GeV (m) | 3.7883 | 3.7883 | |
| $\beta_x$, $\beta_y$, $D$ at long-straight centre (m) | 6.1217, 20.0067, 1.84137 | 6.1217, 20.0067, 1.84137 | 6.12177, 20.00664, 1.84140 |
| max $\beta_x$ (m), location | 33.674, F entrance/exit | 33.674 | 33.67302 (rows 3, 34) |
| max $\beta_y$ (m), location | 20.473, inside D near the long-straight end | 20.473 | 20.45649 (rows 16, 22, at the D end) |
| $\alpha_c$ | 0.0337181 | 0.0337180 | |
| $\gamma_t$ | 5.44588 | 5.44589 | 5.445831 |
| average $\beta_x$, $\beta_y$ in F (m) | 29.18, 7.17 | same | (30, 7) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 78] |
| average $\beta_x$, $\beta_y$ in D (m) | 11.10, 17.94 | same | (11, 18) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 78] |

$\alpha_c$ was computed as $\frac{1}{C}\oint D\,h\,ds$. The quantities do not
depend on beam energy when the strengths are normalized ($K_1$, angle), except
the MAD-X `DX`, which is $D/\beta_{rel}$.

Acceptance check from the TM-405 page (Note, not in source, on
[booster_1973/01_p001-053 p. 12]): F half good-field width 2.15 in = 54.6 mm
at $\beta_x = 33.66$ m gives $54.6^2/33.66 = 89$ mm mrad; D half gap 1.125 in
= 28.6 mm at $\beta_y = 20.46$ m gives 40 mm mrad. Both match the quoted
90$\pi$ and 40$\pi$ mm mrad (dispersion ignored).

### 3.5 MAD-X form of the SYNCH period

Note (not in source): a MAD-X translation of Table B-I written for this wiki.
It was not run in MAD-X (no MAD-X binary was available on the machine where
this page was written; the repository holds only a Windows executable). The
same element definitions give the check values above in an independent
matrix code. Every statement was checked against the MAD-X User's Guide
(version 5.08.01) and the MAD-X Primer; the check is the table "Statement
check" below. General MAD-X syntax is in `madx_reference.md`.

How the SYNCH elements map onto MAD-X elements:

- Magnet body. SYNCH describes each magnet as four sector slices of
  0.722403 m with gradient (MAG elements, section 3.1). In MAD-X this is one
  `SBEND` per magnet: `L` is the arc length of the reference orbit for a
  sector bend, `ANGLE` the bend angle, `K1` $= (1/B\rho)\,\partial B_y/\partial x$
  in m$^{-2}$. `K1` given in a bend is used in the thick bend transfer map,
  "this is how a combined-function bend is made"; `K2` and `K1S` in a bend are
  not in the map
  [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 76]. So
  `L` = 2.889612 m (the SYNCH length, 4 x 0.722403 m), `ANGLE` = $LB/(B\rho)$,
  `K1` = $B'/(B\rho)$.
- Sign of `K1`. Positive `K1` is horizontal focusing for either charge
  [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 76, p. 79].
  The F magnet focuses horizontally [booster_1973/01_p001-053 p. 11], so
  `K1F` $> 0$ and `K1D` $< 0$; this follows from the role of the magnet, not
  from the sign of $x$ in TM-405.
- Weak focusing of the bend. The thick sector-bend map adds $h^2 = 1/\rho^2$
  to the horizontal focusing, $K_x = K_1 + h^2$, $K_y = -K_1$ (convention of
  this page; the recomputation of section 3.4 uses it). The MAD-X manual
  pages in the wiki do not print the bend matrix; they state only that the
  $1/\rho^2$ focusing of thin dipoles is switched on by `OPTION, THIN_FOC`
  (default true)
  [madx_users_guide/02_ch03-09_control_beam_seqedit p. 45]. Do not add
  $h^2$ to `K1` by hand.
- Edges. The SYNCH CRD thin matrices with $a = \tan(\theta/2)/\rho$ are the
  edge focusing of parallel end faces. In MAD-X: `E1` = `E2` = `ANGLE`/2 on
  the `SBEND`; the manual states that `E1` = `E2` = half the bend angle gives
  an `SBEND` with parallel faces (an `RBEND`)
  [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 77], which is
  the Booster lamination geometry [booster_1973/01_p001-053 p. 11]. With the
  defaults `FINT` = 0, `HGAP` = 0 the fringe field is the hard-edge
  approximation [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 78],
  as in SYNCH, whose CRD values equal $\tan(\theta/2)/\rho$ exactly (section
  3.1). The edge matrix itself ($M_{21} = +\tan(E)/\rho$ in $x$,
  $-\tan(E)/\rho$ in $y$ for $FINT = 0$) is not printed in the manual pages of
  the wiki; it is the matrix used in the recomputation of section 3.4. Do not
  also add `DIPEDGE` elements: a `DIPEDGE` is a thin edge for tracking that
  belongs next to an `SBEND`, and `MAKETHIN` generates it from `E1`, `E2`
  itself (`MAKEDIPEDGE` = true by default)
  [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 78-79],
  [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 172-173].
- `RBEND` instead of `SBEND`. An `RBEND` is an `SBEND` with parallel faces
  [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 75, p. 77], so
  `BF: RBEND, ANGLE:=ANGF, K1:=K1F, L=...;` without `E1`, `E2` describes the
  same magnet. But the `L` of an `RBEND` is by default the straight chord
  between entry and exit, converted internally to the arc length; with
  `OPTION, RBARC=false` it is the arc length
  [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 76],
  [madx_users_guide/02_ch03-09_control_beam_seqedit p. 45]. The Primer says
  instead that "the length of a rectangular bending magnet is by default the
  arc length" [madx_primer p. 5]; this contradicts the manual. Note (not in
  source): the chords are $2\rho\sin(\theta/2)$ = 2.889009 m (F) and
  2.889176 m (D); an `RBEND` with `L` = 2.889612 under the manual's default
  would be 0.60 mm (F) and 0.44 mm (D) too long in arc length, and the ring
  $48\times(0.60 + 0.44)$ = 49.8 mm too long. The `SBEND` form avoids the
  question and keeps `L` equal to the SYNCH length, so it is used below.
- Beam. `ENERGY` in `BEAM` is the total energy in GeV and must exceed the
  rest mass; `PARTICLE` must be given as `PROTON` (the manual's default is
  `POSITRON` [madx_users_guide/02_ch03-09_control_beam_seqedit p. 58-59]; the
  Primer says the default is proton [madx_primer p. 9]; setting it
  explicitly removes the conflict). A `BEAM` command must precede `USE`
  [madx_users_guide/02_ch03-09_control_beam_seqedit p. 58]. The strengths are
  normalized (`ANGLE`, `K1`), so the optics do not depend on the `BEAM`
  energy, except the PT-based columns (`DX`, `DPX`, `DQ1`, `DQ2`) through
  $\beta_0$.

```madx
! Fermilab Booster, 1970 design lattice (SYNCH run 8004, 2/16/70),
! TM-405 Table B-I. Not in source: MAD-X translation for this wiki.
! Units: m, rad, m^-2. Strengths normalized to Brho = 296.5 kG m = 29.65 T m
! (8 GeV kinetic protons); the optics do not depend on the BEAM energy.
LMAG := 2.889612;                ! magnetic length of F and D (4 x 0.722403 m)
ANGF := LMAG*7.2588/296.500;     ! F bend angle 0.07074238 rad (B = 7.2588 kG)
ANGD := LMAG*6.1727/296.502;     ! D bend angle 0.06015713 rad (B = 6.1727 kG)
K1F  :=  16.0761/296.500;        ! F gradient, +0.05421956 m^-2 (B' = 16.0761 kG/m)
K1D  := -17.1101/296.502;        ! D gradient, -0.05770652 m^-2 (B' = -17.1101 kG/m)

! combined-function sector magnets; parallel end faces: edge angle = angle/2
! L = arc length (SBEND); K1 > 0 focuses in x; FINT = HGAP = 0 (hard edge,
! as SYNCH). Do not add h^2 to K1: the bend map contains it.
BF: SBEND, L:=LMAG, ANGLE:=ANGF, K1:=K1F, E1:=ANGF/2, E2:=ANGF/2;
BD: SBEND, L:=LMAG, ANGLE:=ANGD, K1:=K1D, E1:=ANGD/2, E2:=ANGD/2;

OSS: DRIFT, L=0.6;   ! half of the 1.2 m short (mid-F) straight
OFD: DRIFT, L=0.5;   ! F-D gap (vacuum pump connections)
OLS: DRIFT, L=3.0;   ! half of the 6 m long (mid-D) straight
MSS: MARKER;         ! centre of short straight: beta_x max, D max
MLS: MARKER;         ! centre of long straight: beta_x min, beta_y about max

CELL:    LINE=(MSS, OSS, BF, OFD, BD, OLS, MLS, OLS, BD, OFD, BF, OSS);
BOOSTER: LINE=(24*CELL);

! ENERGY is the TOTAL energy in GeV: kinetic 8 GeV + proton mass.
! (pmass is predefined in MAD-X; ENERGY = pmass + 8.0 is the same to 1e-7.)
BEAM, PARTICLE=PROTON, ENERGY=0.938272+8.0;   ! total energy, GeV
USE, PERIOD=BOOSTER;          ! expands the LINE into a sequence named BOOSTER
! Optional: turn the expanded LINE into a real SEQUENCE (needed for SEQEDIT;
! recommended by the manual). BARE writes only the sequence; the element
! definitions above stay in memory.
! SAVE, SEQUENCE=BOOSTER, FILE="booster_synch.seq", BARE;
! CALL, FILE="booster_synch.seq";
! USE, SEQUENCE=BOOSTER;
SELECT, FLAG=TWISS, CLEAR;
SELECT, FLAG=TWISS, COLUMN=NAME,S,BETX,ALFX,MUX,DX,DPX,BETY,ALFY,MUY;
TWISS, FILE="booster_synch.tfs";   ! periodic solution, rows at element exits
! expected: Q1 = 6.6998, Q2 = 6.7999, ALFA = 0.033718, GAMMATR = 5.4459;
! at MSS: BETX = 33.662, BETY = 5.2736, DX = 3.2067 (= 3.1890/0.994475);
! at MLS: BETX = 6.1217, BETY = 20.007, DX = 1.8516 (= 1.8414/0.994475).
! DX is dx/dPT: multiply by beta0 = 0.994475 (BEAM above) to compare with
! the SYNCH dispersion D = dx/(dp/p).
```

Statement check (Note, not in source: my reading of the manual and the
Primer against each statement of the block):

| statement | rule in the sources | result |
|---|---|---|
| `LMAG := 2.889612;` and the other variables | `:=` makes a variable depend on its expression, `=` takes the value once [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 28], [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 72] | correct; `:=` lets a change of `LMAG` or of a field propagate to the elements |
| `ANGF := LMAG*7.2588/296.500;` | $B$ in kG and $B\rho$ in kG m: the ratio is in m$^{-1}$, so the angle is in rad, the MAD-X unit [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 76] | correct |
| `K1F := 16.0761/296.500;` | `K1` in m$^{-2}$, positive = horizontal focusing [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 76] | correct; kG/m over kG m gives m$^{-2}$ |
| `BF: SBEND, L:=LMAG, ANGLE:=ANGF, K1:=K1F, E1:=ANGF/2, E2:=ANGF/2;` | attributes `L` (arc length), `ANGLE`, `K1`, `E1`, `E2` of `SBEND`; `E1` = `E2` = half angle gives parallel faces [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 75-77] | correct |
| `OSS: DRIFT, L=0.6;` | [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 75] | correct |
| `MSS: MARKER;` | [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 75] | correct |
| `CELL: LINE=(...);` `BOOSTER: LINE=(24*CELL);` | `LINE` syntax and `n*` repetition [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 106-108] | correct; `USE` converts the line into a flat sequence of the same name [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 106] |
| `BEAM, PARTICLE=PROTON, ENERGY=0.938272+8.0;` | `ENERGY` = total energy in GeV; `PARTICLE=PROTON` sets mass and charge [madx_users_guide/02_ch03-09_control_beam_seqedit p. 58-59]; `BEAM` before `USE` [madx_users_guide/02_ch03-09_control_beam_seqedit p. 58] | correct. `pmass` = 0.938272046 GeV in the manual's `VALUE` example [madx_users_guide/02_ch03-09_control_beam_seqedit p. 44], 0.93827208816 GeV in the 5.08.01 constant table [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 35] |
| `USE, PERIOD=BOOSTER;` | `PERIOD` is an alias of `SEQUENCE` [madx_users_guide/02_ch03-09_control_beam_seqedit p. 46-47] | correct |
| `SAVE, SEQUENCE=..., FILE=..., BARE;` then `CALL` | the manual's own recipe to turn a `LINE` into a "real" sequence [madx_users_guide/02_ch03-09_control_beam_seqedit p. 68-69] | optional; see the notes below |
| `SELECT, FLAG=TWISS, CLEAR;` / `COLUMN=...` | [madx_users_guide/02_ch03-09_control_beam_seqedit p. 47-49] | correct |
| `TWISS, FILE=...;` | without initial values, `TWISS` gives the periodic solution of the last `USE`d line or sequence [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 135] | correct |

No syntax error, wrong attribute name or wrong unit was found in the block.
The changes made in this revision are comments only (the `ENERGY`
convention, the optional `SAVE`/`CALL` lines, the $\beta_0$ factor for `DX`).

Comparing the MAD-X output with Table B-I (section 3.3):

- Dispersion. SYNCH prints $D = \partial x/\partial\delta$. MAD-X `DX` is
  $\partial x/\partial p_t$ [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 22],
  and $p_t \approx \beta_0\delta$
  [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 272-273],
  so the MAD-X dispersion "is divided by the relativistic beta"
  [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 269].
  Multiply `DX` and `DPX` by $\beta_0$ before comparing with the SYNCH
  columns XEQ, DXEQ. $\beta_0$ is that of the `BEAM` of the MAD-X run. The
  SYNCH run is at $B\rho$ = 296.5 kG m, 8 GeV kinetic, $\beta_0$ = 0.994475;
  with the block above, $D$ = 0.994475 x `DX` (`DX` = 3.2067 m at the short
  straight centre gives $D$ = 3.1890 m). Note (not in source): the SYNCH $D$
  is with respect to $\Delta p/p$ and is the same at every energy for fixed
  normalized strengths; if MAD-X is run at 0.8 GeV, use $\beta_0$ = 0.841811
  (`DX` = 3.7883 m at the short straight centre, section 3.4).
- Chromaticity. `DQ1`, `DQ2` are $\partial Q/\partial p_t$; the usual
  chromaticity is $\beta_0$ x `DQ1`
  [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 22-23].
  `DDX`, `DDPX` are $\tfrac12\partial^2x/\partial p_t^2$
  [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 23],
  [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 269].
- Momentum compaction. `ALFA` and `GAMMATR` in the SUMM table are called
  "momentum compaction factor" and "transition energy", without a formula
  [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 23]; the
  TWISS chapter gives no formula either
  [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 134-135]. The
  manual pages do not say whether `ALFA` is computed from `DX` or from
  $\beta_0\,$`DX`. The expected values 0.033718 / 5.4459 assume the usual
  $\alpha_c = \frac1C\oint D\,h\,ds$. Note (not in source): if MAD-X used
  `DX` without the $\beta_0$ factor, it would print 0.033905 / 5.4308 at
  8 GeV and 0.040054 / 4.9966 at 0.8 GeV. Test: run the block at
  `ENERGY = 0.938272+0.8` as well; the linear optics do not depend on the
  energy, so `ALFA` must stay 0.033718 if it is the usual $\alpha_c$.
- Positions. `TWISS` rows are at the exit of each element unless `TWISS,
  CENTRE` is used [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 133];
  the SYNCH rows are at the entry of the named element (section 3.3). So the
  MAD-X row of an element matches the SYNCH row of the next element: the
  `$START` row and the `MSS` row ($s$ = 0) match SYNCH row 1; the row of the
  first `BF` ($s$ = 3.48961 m, after the exit edge) matches SYNCH row 9; the
  `MLS` row matches row 19.

Choices that the manual leaves open (Note, not in source, except where cited):

- Fringe fields. `FINT` = `HGAP` = 0 reproduces the SYNCH hard-edge model.
  The real magnets have shaped ends and full gaps of 1.64 in (F) and 2.25 in
  (D) at the centre (section 4.4). A more physical model would set `HGAP`
  (half gap) = 0.0208 m (F) and 0.0286 m (D) and a `FINT` from the manual's
  list (1/6 linear drop-off, 0.4 clamped Rogowski, 0.7 unclamped Rogowski,
  0.45 square-edged non-saturating, 0.5 if `FINT` is given without value)
  [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 78]. No
  source gives a measured fringe-field integral for the Booster magnets. A
  non-zero `FINT` changes the vertical edge focusing, so the tunes move away
  from the SYNCH values; it is not part of the 1970 design model.
- Magnet length. `L` = 2.889612 m (SYNCH model) or the measured effective
  lengths of Table B-II (section 3.6); the tunes differ by up to 0.2.
- `SBEND` or `RBEND` (see above; `SBEND` used).
- `LINE` or `SEQUENCE`. The manual keeps lines for backward compatibility,
  recommends converting them to sequences (for example with `SAVE`) early in
  the design, and strongly discourages sequence editing on a sequence
  expanded from a line; only sequences can be saved
  [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 106].
  `SEQEDIT` commands such as `CYCLE` (start the ring at another marker)
  need a sequence [madx_users_guide/02_ch03-09_control_beam_seqedit p. 64-65].
  `MAKETHIN` needs an active (`USE`d) sequence with the default positioning
  `REFER=centre`
  [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 172];
  whether a sequence expanded from a `LINE` meets this is not stated. The
  `SAVE ... BARE` / `CALL` lines in the block give a real sequence; check
  that the saved file uses `REFER=centre` (the default
  [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 110]) before
  `MAKETHIN`. For `TWISS` and `MATCH` the line is enough: the manual's matching
  examples use `USE, PERIOD=insert; MATCH, SEQUENCE=insert;` on a beam line
  [madx_users_guide/05_ch21_ch23_match_aperture p. 145].
- Start point. The line starts at the centre of the short straight (`MSS`).
  To start at the centre of the long straight (as the commented start values
  of the script suggest, section 9), write the period as
  `CELL: LINE=(MLS, OLS, BD, OFD, BF, OSS, MSS, OSS, BF, OFD, BD, OLS);`, or
  use `SEQEDIT` with `CYCLE, START=...`, which needs a marker as start
  [madx_users_guide/02_ch03-09_control_beam_seqedit p. 65].
- Bend direction. All 96 bends have the same sign. Positive angles bend to
  the right [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 76],
  that is clockwise seen from above (Note: follows from "to the right" with
  $y$ up), and give `DX` > 0. The real beam circulates counterclockwise in
  the Rookie Book plan view (section 2). This matters for `SURVEY`, not for
  `TWISS`. A lattice written with negative angles gives `DX` < 0; this
  would explain the script's `etax` plot axis from -3.5 to 0 (inference).

Notes on this translation (not in source):
- Centre positions for a `SEQUENCE` with `REFER=CENTRE` in one period
  (add $n\times19.758448$ m for period $n$ = 0 to 23): F at 2.044806 m, D at
  5.434418 m, D at 14.324030 m, F at 17.713642 m, marker MLS at 9.879224 m;
  period length 19.758448 m, ring 474.202752 m.
- The ring bends $2\pi - 9\times10^{-6}$ rad with the printed fields. TWISS
  does not need geometric closure; to close exactly multiply both angles by
  $1 + 1.5\times10^{-6}$.
- The driver script `booster_simplified.madx` uses `use, sequence=booster`,
  `BOOSTER$START` and the variables `k1Lfs`, `k11dl`, `k2lfs`, `k2ldl`
  (section 9). `USE` converts a `LINE` into a sequence of the same name
  [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 106], so
  `use, sequence=booster`, `BOOSTER$START`, `twiss` and `match,
  sequence=booster` work on it (matching on a `USE`d beam line is the
  manual's own example [madx_users_guide/05_ch21_ch23_match_aperture p. 145]).
  For `makethin` use the `SAVE ... BARE` / `CALL` route of the block above
  (see "LINE or SEQUENCE"). The source does not say what the four variables
  are. One assignment that makes the script runnable (an illustration, not
  the real machine), written in the Primer's pattern of an immediate
  variable that enters the element through a deferred expression
  (`kqf = ...;` with `k1:=kqf` [madx_primer p. 19]): `k1Lfs = K1F*LMAG;`
  and `k1ldl = K1D*LMAG;` with `K1:=k1Lfs/LMAG` in BF and `K1:=k1ldl/LMAG`
  in BD (and the script's `k11dl` corrected to `k1ldl`), plus thin
  sextupoles `SXF: MULTIPOLE, KNL:={0,0,k2lfs};` next to MSS and
  `SXD: MULTIPOLE, KNL:={0,0,k2ldl};` next to MLS (both markers then need a
  `MULTIPOLE` beside them in `CELL`), with `k2lfs = 0; k2ldl = 0;` as start
  values. `KNL` lists integrated strengths from order 0, so the third entry
  is $K_2L$ in m$^{-2}$
  [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 82]. The
  element strengths must be deferred (`:=`); otherwise `MATCH` computes the
  variables but the elements do not use them [madx_primer p. 13]. The
  earlier version of this note wrote `k1Lfs := K1F*LMAG;`; a variable that
  `VARY` changes should be a plain value (`=`), as in the Primer; the manual
  pages do not say what `VARY` does to a variable defined by an expression.
  The real machine has its chromaticity sextupoles in the odd short
  straights and in L4, L10, L18 [booster_rookie_book/02_p047-086 p. 52].
- The commented-out start values in the script, $\beta_x = 6.138$ m,
  $\beta_y = 20.082$ m, $\alpha = 0$ [booster_simplified_madx l. 69-72],
  are close to the SYNCH long-straight centre (6.122 m, 20.007 m). So the
  missing lattice file probably started at the centre of a long straight.
  The script's plot range for `etax` is -3.5 to 0 m
  [booster_simplified_madx l. 41], which suggests negative bend angles in
  that file. Both are inferences.
- Natural chromaticity: not printed in any source. Compute it in MAD-X from
  this lattice (`DQ1`, `DQ2` times $\beta_0$, see above); the real magnets
  have a sextupole component in the pole shape and shaped ends
  [booster_1973/01_p001-053 p. 11], so the linear model does not give the
  machine chromaticity. A `K2` given in the `SBEND` would not help: `K2` is
  not used in the bend transfer map
  [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 76]; a
  sextupole component must be a thin `MULTIPOLE` or a `SEXTUPOLE`.

### 3.6 Variant built from the measured magnet data

TM-405 Table B-II gives measured effective lengths and radii at 8 GeV
[booster_1973/01_p001-053 p. 15]:

| magnet | $k = (1/B_0)dB/dx$ (m$^{-1}$), average 4-8 GeV | $L_B$ effective dipole length (m) | $\rho$ (m) | $L_G$ effective gradient length (m) |
|---|---|---|---|---|
| F | 2.204 | 2.917 | 41.211 | 2.904 |
| D | 2.767 | 2.916 | 48.488 | 2.942 |

Fig. B-3 prints $k_1(F) = 2.2006$ m$^{-1}$, $k_1(D) = -2.7627$ m$^{-1}$,
$B_0(F) = 7259$ G, $B_0(D) = 6152$ G [booster_1973/01_p001-053 p. 18].

Note (not in source): $48(2.917/41.211 + 2.916/48.488) = 6.2842$ rad (0.02 %
above $2\pi$). A period built from these numbers (magnet centres at the SYNCH
positions, $L = L_B$, $h = 1/\rho$, $K_1 = (k/\rho)(L_G/L_B)$) gives
$Q_x = 6.480$, $Q_y = 6.901$; with $L_G = L_B$ it gives $Q_x = 6.622$,
$Q_y = 6.781$. So the tunes move by up to 0.2 between plausible models; the
machine reaches its working point with the trim quadrupoles (section 5). The
sources give no "as built" lattice file; the SYNCH design lattice is the
only complete one.

### 3.7 Optics as read from other sources

- Rookie Book Fig. 2.3 (one period, read from figure, approx.): $\beta_h$
  about 32.5 m at the ends and 6.8 m in the long straight; $\beta_v$ about
  4.2 m at the ends and 21 m in the long straight; $D$ about 3.4 m at the ends,
  2.0-2.1 m across the long straight; phase advance about 98-100 deg (x) and
  100-103 deg (y) per period. The magnet positions in the drawing do not
  reproduce 6 m and 1.2 m straights; the drawing is not to scale
  [booster_rookie_book/01_p001-046 p. 20].
- TM-405 Fig. B-1 (read from figure, approx.): $\sqrt{\beta_H}$ 5.8 at the
  ends, 2.5 in the long straight; $\sqrt{\beta_V}$ 2.3 at the ends, 4.5 through
  the long straight; $\psi_x$ near 100 deg and $\psi_y$ near 102 deg at the
  period end [booster_1973/01_p001-053 p. 16].
- PIP-II Fig. 2.46 (period containing Long 1, read from figure, approx.):
  $\beta_x$ 33.5 m at the ends, 6.2 m at the long-straight centre; $\beta_y$
  5.3 m at the ends, plateau 20.5 m; $|D|$ 2.2 m at the ends, 1.25 m over the
  long straight; dispersion labels printed negative. "All periods have almost
  the same optics; differences come from optics errors and from the focusing
  of the extraction dogleg, which is negligible above 1.5 GeV"
  [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 53].
- PIP-II Table 2.17, Booster Twiss at the stripping foil (Long 11): $\beta_x$
  = 6.17 m, $\alpha_x$ = -0.095, $\beta_y$ = 20.03 m, $\alpha_y$ = -0.028,
  $D_x$ = 2.18 m, $D'_x$ = 0 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60].
- Kick-response numbers: kicker to septum one period, 102 deg of vertical
  phase [booster_rookie_book/02_p047-086 p. 65]; 93 deg and
  $\sqrt{\beta_{y,k}\beta_{y,s}} \approx 20.9$ m (derived on the source page)
  [booster_1973/03_p098-122 p. 117]; horizontal quarter wavelength to the next
  straight implies about 90 deg per period [booster_1973/03_p098-122 p. 108].
- The Booster "does not get the full benefit of its 24-fold symmetry"; modern
  optics correction gives beta-beating below 5 % [eldred_valishev_rcs p. 14].
- Eldred et al. 2020, optics at the diagnostics: IPMs in the ring at
  $\beta_x$ = 6.0 m, $\beta_y$ = 20.3 m, $D_x$ = 1.8 m (a long-straight
  point; beta at the IPMs varies within about 10 % over the cycle);
  multiwires in the extraction line at $\beta_x$ = 16.2 m, $\beta_y$ =
  25.9 m, $D_x$ = -1.65 m. "Booster is well decoupled, vertical dispersion
  small" [eldred_shiltsev_sc p. 6-8].
- Kapin 2019, beam sizes for the PIP-II beam (16 $\pi$ mm mrad, 95 %,
  normalized) at 8 GeV: $\sigma_y$ = 2.4 mm (rms), 5.9 mm (95 %), 7.2 mm
  (99 %), 9.0 mm (100 %) at the D magnet and the septum; $\sigma_x$ = 2.6 /
  5.6 / 6.8 / 8.4 mm at the D magnet and 1.9 / 3.8 / 4.6 / 5.6 mm at the
  septum in L03 [kapin_extraction p. 9]. Note (from the source page):
  $\sigma_y$ = 2.4 mm implies $\beta_y \approx$ 20 m at the D magnet.

### 3.8 Present-day MAD-X model and the PIP-II L11 injection insert (2024)

The PIP-II team keeps a MAD-X description of the Booster that PyORBIT
(J.-F. Ostiguy) and Synergia (E. Stern) use for multiturn simulations of
painting, large-angle scattering, acceleration, transition and gamma-t
studies; "the injection lattice has not functionally changed". It is being
updated: obsolete components removed, component placement verified, elements
defined by flange-to-flange lengths; component "types" with insertion points
generate a 3D CAD model in Fermilab site coordinates, and the MAD-X survey
is post-processed into a beam sheet [johnson_pip2_injection p. 6]. The file
is not in the repository and its element list is not printed.

Optics of that model, read from the MAD-X plots (read from figure, approx.)
[johnson_pip2_injection p. 8, p. 18]: $\beta_x$ 24 regular maxima of 33 to
34.5 m at the short straights and minima about 6 m (6.1 to 6.3 m) at the
long-straight centres; $\beta_y$ flat-topped maxima 20 to 20.6 m through the
long straights and minima about 5.2 m at the short straights; in L11, after
the lengthening, $\beta_y \approx$ 19 to 19.5 m flat and $\beta_x$ minimum
about 6.3 m.

Twiss at specific points, printed [johnson_pip2_injection p. 8, p. 11,
p. 18]:

| location | $\beta_x$ (m) | $\alpha_x$ | $\beta_y$ (m) | $\alpha_y$ | $D_x$ (m) | origin |
|---|---|---|---|---|---|---|
| L11 foil (slide text) | ~6.3 | | ~19 | | ~2.2 | p. 8 |
| L11 foil (equations) | 6.17 | -0.09 | 20.3 | -0.022 | | p. 11 |
| L11 foil (plot table) | 6.17 | -0.095 | 20.03 | -0.028 | | p. 11 |
| L11 foil, PIP-II CDR Table 2.17 | 6.17 | -0.095 | 20.03 | -0.028 | 2.18 ($D'$ = 0) | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60] |
| S09 (HPMS09) | 35 | | 5.15 | | | p. 18 |
| S10 (HPMS10) | 32.4 | | 5.25 | | | p. 18 |
| S11 (HPMS11) | 34 | | 5.25 | | | p. 18 |
| S12 (HPMS12) | 33.6 | | 5.2 | | | p. 18 |
| L10 centre (VPML10) | 6.1 | | 20 | | | p. 18 |
| L11 upstream end (VPMG11U) | 16.8 | | 13.1 | | | p. 18 |
| L11 downstream end (VPMG11D) | 17.5 | | 12.6 | | | p. 18 |
| L12 centre (VPML12) | 6 | | 20 | | | p. 18 |
| SYNCH, for comparison: short-straight centre / long-straight centre / long-straight end | 33.66 / 6.12 / 7.59 | 0 / 0 / $\pm$0.49 | 5.27 / 20.01 / 20.46 | 0 / 0 / $\pm$0.15 | 3.19 / 1.84 / 1.84 | [booster_1973/01_p001-053 p. 14] |

Note (not in source): the L11-end values (16.8 / 13.1 m) are much further
from the long-straight values than SYNCH gives at the ends of a 6 m
straight (7.6 / 20.5 m); the source does not say where exactly VPMG11U and
VPMG11D sit (named "G11", perhaps in the gap of the shortened D magnet,
"PMG11U" is "a short gap between two gradient magnets" on p. 17). The
three foil $\beta_y$ values (19, 20.3, 20.03 m) are all printed in the same
talk and are not reconciled there; 20.03 m agrees with the PIP-II CDR.

The L11 insert [johnson_pip2_injection p. 9, p. 10, p. 13], lattice part:

- L11 straight lengthened by 1 m; the two adjacent D magnets shortened by
  about 0.75 m ("Reduce adjacent CFMs to L11 by 3/4 m"; an older slide
  version says "Reduce GM length by ~0.75 m"). New flange-to-flange length
  6.82 m. Note (not in source): $6.82 - 5.68 = 1.14$ m.
- Order along the beam (schematic, not to scale): GMF ("~2.9 m"),
  corrector, GMDS ("~2.1 m") on a new CFM girder with a 600 l ion pump
  under the GMF-GMDS gap; about 1 m gap; ORBUMP 1; spool (ion pump);
  ORBUMP 2; foil (ion pump); ORBUMP 3; spool (ion pump); ORBUMP 4;
  absorber; BMA corrector package with sector valve and pump-out port;
  GMDS; GMF on a new CFM girder. The four ORBUMPs sit on a new injection
  girder. Positions read from the envelope plot (approx.): ORBUMP 1 at 6.6 to
  7.2 m, ORBUMP 2 at 8.5 to 9.1 m, foil at 9.25 m, ORBUMP 3 at 9.6 to
  10.2 m, ORBUMP 4 at 11.5 to 12.1 m, absorber 12.25 to 12.8 m, corrector
  13.0 to 13.25 m, gradient magnets ending at about 6.4 m and starting at
  about 13.35 m (cartoon over the plot; indicative only).
- The ORBUMP bump is vertical, 97 mm, plus 16 mm vertical painting; 6 mm
  horizontal painting; "lattice distortion due to the ORBUMP dipole
  negligible"; "small orbit x-y coupling only during injection, due to the
  off-axis orbit through the CFM" [johnson_pip2_injection p. 8, p. 9].
  Injection hardware and painting are treated in
  `existing_booster_rf_injection_extraction.md`.
- Comparison with the CDR plan: the CDR proposed about 0.86 m more length
  by shortening the gradient magnets about 30 %
  [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 179]; the 2024
  design gives +1 m (1.14 m by the flange numbers) with D magnets about
  0.75 m shorter. Note (not in source): $0.75/2.89 = 26$ %. Neither source
  says how the bend and focusing lost in the shorter D magnets are restored
  (higher field, or a different gradient), only that the short D magnet
  ("BGDS") has a 2D map, a 3D OPERA model and a preliminary magnetic design
  [johnson_pip2_injection p. 23, p. 24].
- Painting magnets need free space in the straights: in a short straight
  "Size approx. +/- 6" H & V and ~9.8" longitudinal" (152 mm, 249 mm) next
  to the BMA corrector; bellows and BPM inner diameter 4.5 in (114 mm); the
  spool piece in a short straight for the present correctors is 11.00 in
  (279 mm) long with a 7.26 in (184.4 mm) section [johnson_pip2_injection
  p. 17, p. 20]. The photos of L09 to L12 show "little free beam pipe"
  [johnson_pip2_injection p. 17].

## 4. Combined-function gradient magnets

### 4.1 Design and strengths

- 96 combined-function magnets, 10 ft long, that bend and focus; F and D have
  different apertures sized to the beam at their positions
  [booster_1973/01_p001-053 p. 3, p. 12], [booster_rookie_book/01_p001-046 p. 16].
- Most of the focusing comes from the wedge shape of the pole gap. Laminations
  are stacked along the curved beam path but all laminations are parallel,
  which gives a small edge focusing at each end [booster_1973/01_p001-053 p. 11].
- Normalized gradients $k = (1/B_0)\,dB/dx$ = 2.20 m$^{-1}$ (F) and
  -2.76 m$^{-1}$ (D), $B_0$ the field on the design orbit, $x$ radial
  [booster_1973/01_p001-053 p. 11].
- A small sextupole component is built into the pole shape to reduce the
  momentum dependence of the tunes (ref. B1 of TM-405). Pole tips are
  contoured so that the gradient on the median plane is within 1 % of design
  over the good-field width, with poles as narrow as possible (ref. B2)
  [booster_1973/01_p001-053 p. 11]. The Rookie Book adds that the tapered end
  laminations create the sextupole that offsets "much of the natural
  chromaticity" [booster_rookie_book/01_p001-046 p. 20],
  [booster_rookie_book/02_p047-086 p. 52].
- After the pole profiles were fixed, residual field-shape errors gave tune
  shifts above $\pm0.1$ over the momentum width of the aperture; special end
  shapes (90 shaped laminations at each end) brought the momentum dependence of
  the tune below $\pm0.1$ [booster_1973/01_p001-053 p. 11-12, p. 22].
- Fields on the design orbit at 8 GeV: 7.2588 kG (F), 6.1727 kG (D) in the
  design [booster_1973/01_p001-053 p. 14]; measured 7259 G (F), 6152 G (D)
  [booster_1973/01_p001-053 p. 18]. The Rookie Book quotes "about 740 G" at
  injection (400 MeV) and "7000 G" at extraction
  [booster_rookie_book/01_p001-046 p. 3].
- F and D are powered in series at equal current; the different gaps (1.64 /
  2.25 in) and turns (24 / 28) give the field ratio
  [booster_1973/01_p001-053 p. 14, p. 43].
- The GMPS was designed for 10 GeV and "is still capable of running Booster to
  10 GeV" [booster_rookie_book/01_p001-046 p. 4],
  [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 77].

Note (not in source), pole-tip and edge fields: $B(x) = B_0(1 + kx)$. At the
edge of the good-field width, F: $7.2588\times(1 + 2.215\times0.0546) =
8.14$ kG; D: $6.1727\times(1 + 2.772\times0.0381) = 6.82$ kG. Field from the
ampere-turns, $\mu_0 NI/g$: F $4\pi\times10^{-7}\times24541/0.04166 = 0.740$ T,
D $4\pi\times10^{-7}\times28631/0.05715 = 0.630$ T, close to the measured
0.726 / 0.615 T [booster_1973/01_p001-053 p. 43] (arithmetic from the source
page).

### 4.2 Field quality measurements

- Fig. B-3, measured normalized gradient relative to nominal versus $x$
  (read from figure, approx.): within about $\pm1$ % over roughly -1.8 to
  +1.9 in for F and -1.7 to +1.6 in for D; flat at about 0.997 from -1.4 to
  -0.5 in, local maximum about 1.009-1.012 near +0.9 in; steep fall-off beyond
  about $\pm$1.8-2.1 in [booster_1973/01_p001-053 p. 18].
- Figs. B-4, B-5, effective gradient length $L_G(x) - L_G(0)$ (read from
  figure, approx.): D, $L_G(0) = 115.83$ in (2.942 m), rising monotonically
  from about -2.3 in at $x$ = -1.9 in to +2.0 in at $x$ = +1.9 in; F,
  $L_G(0) = 114.34$ in (2.904 m), +0.4 in at -2.0 in, minimum about -0.85 in
  at +0.8 in, +0.4 in at +2.0 in [booster_1973/01_p001-053 p. 19].
- No multipole (harmonic) tables are given in any source. Eldred and
  Valishev state that the Booster has "significant field errors that reduce
  dynamic aperture" [eldred_valishev_rcs p. 6]. Field quality improves as the
  current rises [booster_rookie_book/02_p047-086 p. 49].
- PIP-II magnet work (2024): 2D field maps of the standard "D", the short
  "D" and the wide-"gap" D magnet; 3D OPERA models of all three D types;
  the impact of random field errors of the two new D magnets was determined
  for 50- and 100-unit errors, and "all can be compensated with Booster
  correctors" [johnson_pip2_injection p. 23]. The unit is not defined in the
  source (Note, not in source: usually $10^{-4}$ of the main field). A
  detailed 3D model of the standard D magnet was built from the 1970
  assembly drawings together with the OPERA 3D model; a vacuum-pressure
  impregnation (VPI) prototype core, stacking plan and outgassing studies of
  candidate epoxies are planned before the final design review
  [johnson_pip2_injection p. 24]. No field maps, harmonics or gradient
  values are printed.

### 4.3 Cross section and dimensions

TM-405 Fig. C-2, half sections above the midplane, inches
[booster_1973/01_p001-053 p. 32]; the Rookie Book Fig. 2.2.1 gives the same
numbers [booster_rookie_book/01_p001-046 p. 17]:

| dimension (in) | F | D |
|---|---|---|
| total width | 18 | 18 |
| half height (midplane to top) | 6.5 | 6.5 |
| half gap at magnet centre (beam position) | 0.82 (full gap 1.64) | 1.125 (full gap 2.25) |
| pole width (between coil windows) | 6.5 | 6.0 |
| coil window width | 3.25 | 3.75 |
| outer leg (return yoke) width | 2.5 | 2.25 |
| coil height (two pancakes, one side) | 2.25 | 2.25 |
| steel above coil | 2.75 | 2.5 |
| coil bottom above midplane | 1.5 | 1.75 |
| vertical distance between upper and lower coils | 3.00 | 3.50 |
| turns drawn per coil side | 24 | 28 |

- Overall 13 in x 18 in (0.330 m x 0.457 m), 10 ft (3.048 m) long, about
  5 tons [booster_1973/01_p001-053 p. 22], [booster_rookie_book/01_p001-046 p. 20].
  Note (not in source): $2.5 + 3.25 + 6.5 + 3.25 + 2.5 = 18$ in (F),
  $2.25 + 3.75 + 6.0 + 3.75 + 2.25 = 18$ in (D).
- H-shaped one-piece lamination, wedge pole gap (gap larger on one side;
  which side faces the ring centre is not labelled), key slots top and bottom,
  clamping recesses on the sides [booster_1973/01_p001-053 p. 17, p. 32].
- Kapin's transcription of Rookie Book v4.1 Fig. 2.2.1 adds the half gap
  $b$ and the coil spacing $2a$: F: $2b$ = 1.64 in (41.7 mm), $b$ = 20.8 mm,
  $2a$ = 6.50 in (165.1 mm), $a$ = 82.6 mm, 24 turns per coil; D: $2b$ =
  2.25 in (57.2 mm), $b$ = 28.6 mm, $2a$ = 6.0 in (152.4 mm), $a$ = 76.2 mm,
  28 turns per coil; overall 18.0 in wide, $2\times6.50$ in (165.10 mm) high;
  pole faces tapered ("hyperbolic-like gradient profile"), gap values at the
  beam centre [kapin_extraction p. 8]. The coil spacing $2a$ equals the pole
  width of the table above. Kapin also lists the TM-405 Fig. C-2 values for
  D (18, 6.5, 2.25, 2.5, 1.75, 1.125, 6, 3.75, 2.25 in, 28 turns)
  [kapin_extraction p. 22], the same as above.
- The 1968 design report had larger magnets, 24 in wide x 16 in high, with
  full gaps 2.0 in (F, half gap 25.4 mm) and 2.5 in (D, half gap 31.8 mm),
  and a 10 GeV extraction [kapin_extraction p. 2, p. 7]. The built magnets
  (18 x 13 in, 1.64 / 2.25 in) are smaller.
- The 2024 talk shows an end view of the CFM (rectangular core, pole tips
  inside a round opening, coil leads on one side) and the drawing "CFM VPI
  PROTOTYPE CORE ASSEMBLY" with core, end poles, mid pole, bag sealing
  plate, feedthroughs and side plates; no dimensions are readable
  [johnson_pip2_injection p. 24].
- PIP-II impedance model (Table 2.18): magnet length 2.89 m, half gap $a$ =
  2.1 cm (F), 2.9 cm (D), lamination half-height $b$ = 15.2 cm, lamination
  thickness 0.64 mm, dielectric crack width 45 $\mu$m, steel conductivity
  2.3e6 $\Omega^{-1}$m$^{-1}$, permittivity 2.5
  [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 69]. Note (not
  in source): 2.1 and 2.9 cm are larger than the centre half gaps 2.08 cm and
  2.86 cm of Fig. C-2 only by rounding.

### 4.4 Apertures and acceptances

| quantity | value | origin |
|---|---|---|
| F vertical aperture at centre (full gap) | 1.64 in = 41.7 mm | [booster_1973/01_p001-053 p. 12] |
| D vertical aperture at centre (full gap) | 2.25 in = 57.2 mm (pole tips $\pm$28.6 mm) | [booster_1973/01_p001-053 p. 12], [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 55] |
| F horizontal good-field width | 4.3 in = 109 mm | [booster_1973/01_p001-053 p. 12] |
| D horizontal good-field width | 3.0 in = 76 mm | [booster_1973/01_p001-053 p. 12] |
| acceptance H / V (as built) | 90$\pi$ / 40$\pi$ mm mrad | [booster_1973/01_p001-053 p. 12] |
| vertical acceptance with extraction septum 15 mm above centre | 23$\pi$ mm mrad | [booster_1973/03_p098-122 p. 118] |
| vertical aperture of F magnets (Rookie Book) | about 50 mm; about 35 mm usable below the septum plate at +10 mm | [booster_rookie_book/02_p047-086 p. 67] |
| limiting aperture in mid-F straight | 4.5 in diameter round pipe | [booster_1973/01_p001-053 p. 13] |
| corrector package bore | 4.5 in beam pipe | [booster_1973/02_p054-097 p. 56] |
| fast kickers and RF cavities in 6 m straights | 2.25 in diameter | [booster_1973/01_p001-053 p. 13], [booster_1973/02_p054-097 p. 75] |
| present cavity bore (new cavities) | 3.25 in | [bar_rf_booster_tunnel p. 6] |
| RF cavity full aperture | 5.7 cm | [eldred_valishev_rcs p. 18] |
| BPM apertures | 3 x 3 in (long straight), 2 x 5 in (short straight) | [booster_1973/02_p054-097 p. 69] |
| physical / collimation acceptance | 24.3$\pi$ / 15.0$\pi$ mm mrad (normalization not stated) | [tang_ring_design p. 8] |
| total aperture | "just under 3 sigma vertically" | [eldred_valishev_rcs p. 15] |
| PIP-II envelope acceptance used for the painting bump | 25 mm mrad normalized | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 58] |
| vertical acceptance, collimator-limited (2019 operation) | $A_y \simeq$ 20-25 $\pi$ mm mrad (normalization not stated) | [eldred_shiltsev_sc p. 10] |
| F / D half gap at beam centre | 20.8 / 28.6 mm | [kapin_extraction p. 8] |
| D full gap (Pellico 2017) | "present 2.24 in vertical" (Kapin: 2.25 in) | [kapin_extraction p. 4] |
| bellows and BPM inner diameter in a short straight | 4.5 in (114 mm) | [johnson_pip2_injection p. 17] |
| L03 extraction septum bottom above axis | 12 mm (0.47 in); 15 mm in 1973; about 10 mm (Rookie Books) | [kapin_extraction p. 9, p. 22, p. 23, p. 26] |

- In the 6 m straights beam width and height are nearly equal, because the
  small $\beta_x$ nearly compensates the larger horizontal emittance; the
  2.25 in circular apertures there reduce the horizontal acceptance below
  90$\pi$ for particles not centred vertically [booster_1973/01_p001-053 p. 13].
- Linac emittance 10$\pi$ mm mrad at 203 MeV damps as $1/p$ to 0.725$\pi$ at
  8 GeV; filling the 90$\pi$ horizontal acceptance corresponds to 6.5$\pi$ mm
  mrad at 8 GeV [booster_1973/01_p001-053 p. 12].
- Space charge: with the 40$\pi$ vertical acceptance filled, the ring holds
  8e12 protons at an incoherent tune depression of 1/4
  [booster_1973/01_p001-053 p. 13].
- Disagreement: Proton Driver II writes "vertical 1.6 in (D magnet) / 2.2 in
  (F magnet); horizontal good field region about 2 in"
  [protondriver2_2002/01_ch01-03_layout_optics p. 12]. TM-405 and the Rookie
  Book give 1.64 in for F and 2.25 in for D
  [booster_1973/01_p001-053 p. 12], [booster_rookie_book/01_p001-046 p. 17];
  the PD2 statement swaps F and D, and its "about 2 in" good-field region
  matches neither 4.3 nor 3.0 in (it may be a half width; the source does not
  say).
- Note (not in source): the PIP-II beam (16 mm mrad, 95 %, normalized) at
  0.8 GeV has a 95 % geometric emittance of $16/1.5596 = 10.3$ mm mrad; at
  $\beta_x = 33.7$ m the 95 % half width is $\sqrt{10.3\times33.7} = 18.6$ mm
  before dispersion and orbit allowance, and at $\beta_y = 20.5$ m the 95 %
  half height is 14.5 mm against 28.6 mm in the D gap. Aperture formulas and
  the full chain are in `space_charge_apertures_and_beam_parameters.md`.
- Early-cycle losses in 2019 operation are attributed to space-charge-driven
  vertical size growth onto the collimator-limited aperture ($A_y \simeq$
  20-25 $\pi$ mm mrad); at transition the vertical size is small and the
  horizontal size, dominated by $D_x\,\delta p/p$, is large, so transition
  losses are assumed to be at the horizontal aperture [eldred_shiltsev_sc
  p. 9-10]. Measured space-charge tune shift peaks at about 0.65 (4.6e12)
  and 0.75 (6.2e12) about 1 ms after 400 MeV injection
  [eldred_shiltsev_sc p. 9]; full treatment in
  `space_charge_apertures_and_beam_parameters.md`.

#### 4.4.1 Aperture of the gradient magnets at extraction (Kapin 2019)

Study: MAD-X Twiss of single trajectories and tracking of 10,000 Gaussian
particles with the PIP-II emittance (16 $\pi$ mm mrad, 95 %, normalized,
8 GeV), circulating beam assumed exactly on the axis; kick from the vertical
kickers in L02 (5.23 $\mu$rad/kV each, 48 kV nominal, 60 kV maximum; 1.0
mrad with 4, 1.26 mrad with 5), optional 0.5 mrad bump from the vertical
dipole in short straight 02 (CPS02); vertical Lambertson-type septum in L03
deflecting 44 mrad upward [kapin_extraction p. 6, p. 9, p. 10, p. 22, p. 23].
Loss is computed on FMAGU03 (F magnet just upstream of L03), DMAGU03 (D
magnet just upstream of L03) and on the septum.

Results (kicked beam centre at the septum and losses; values partly read
from figures, approx.) [kapin_extraction p. 11-19]:

| variant | kick | CPS02 | $y$ at septum (mm) | optimal septum bottom $d$ (mm) | loss F / D at present gaps (%) | half-gap increase to clear F / D (mm) |
|---|---|---|---|---|---|---|
| 1 | 0.8 $V_{nom}$ | off | 19.8 | > about 8, no safety gap | 0.04 / 0.01 | not needed; septum limits |
| 2 | $V_{nom}$ | off | 24.8 | 9 to 11 | 8.06 / 2.90 | 5 / 6 |
| 3 | 0.8 $V_{nom}$ | 0.5 mrad | 23.5 | about 11, no safety gap | 0.69 / 1.47 | 4 / 4 to 5 |
| 4 | 0.92 $V_{nom}$ | 0.5 mrad | 23.5 (as printed) | about 13, safety gap about 2 | 10.95 / 11.37 | 5 / 6 |

- Opening only one magnet moves the loss to the other: in variant 2 with
  the D magnet unchanged, raising the F half gap by 5 mm drops F loss from
  8.06 % to 0 but raises D loss from 2.90 % to 10.02 % [kapin_extraction
  p. 15].
- Specification: "new D and F magnets need at least 5 mm increased
  half-gaps (+10 mm full gaps)" to remove losses upstream of the septum;
  safety gaps about 2 mm; larger safety gaps increase the gaps further; two D
  and two F magnets are needed at downstream Long 3 to keep the symmetry
  [kapin_extraction p. 2, p. 20].
- Height limit of a D magnet under the rising extraction pipe
  [kapin_extraction p. 20]:
  $$L_{new} \le L_{old} - \frac{h_{new} - H_{old}}{\tan\alpha},\qquad \alpha = 2.5^\circ \approx 0.044,$$
  with $L$ the magnet length and $H_{old}$, $h_{new}$ the old and new
  external heights. Example: 13 in to 16 in at $L_{old}$ = 3 m gives
  $L_{new}$ = 1.3 m, "too short".
- Earlier specifications quoted by Kapin [kapin_extraction p. 4, p. 5]:
  Pellico (BD-5942, 2017): shorter D magnets to lengthen the long straights
  where needed (more dogleg separation, raise the septum), apertures no
  smaller than the present vertical one, working specification for the new
  gradient magnet aperture 2.5 to 3 in; Bhat (BD-5936, 2017): injection D
  magnet aperture +1/4 in (about 6 mm), shorter length; Seiya: short D
  magnets must preserve symmetry, a shortened D next to a long straight
  makes a "mini straight"; Bhat (BD-7088, 2019): three wide-aperture D
  magnets for extraction (two installed); radiation in the extraction region
  about 600 mR at 1 ft at 15 Hz from tail scraping in the D magnets, +33 %
  expected at 20 Hz; 2.25 to 3 in D aperture cuts the scraping loss by
  about 33 %. Measured loss at the D exit about 1 % (Chaurize)
  [kapin_extraction p. 6].
- Note (not in source): in variant 2 the central kicked trajectory is at
  about 11 to 17 mm in FMAGU03 (40 to 43 m) and about 20 to 25 mm in
  DMAGU03 (43.5 to 46.4 m) (read from figure, approx., p. 13); adding a 95 %
  half height of about 5.9 mm gives a beam edge near 17 to 23 mm in F
  (half gap 20.8 mm) and 26 to 31 mm in D (half gap 28.6 mm). Both magnets
  are touched; the F magnet, whose 1.64 in gap was sized for the small
  $\beta_y$ (5.3 to 10.8 m in F, SYNCH section 3.3), is hit even though the
  trajectory there is lower. Kicker and septum details belong to
  `existing_booster_rf_injection_extraction.md`.

### 4.5 Construction

- Laminations: about 4400 per magnet, 0.025 in M-22 silicon transformer steel,
  phosphate coated, bonded with heat-cured epoxy (NMA chosen for radiation
  resistance and vacuum properties); stacking factor required 96 %, achieved
  about 98.5 % [booster_1973/01_p001-053 p. 21-24].
- No inner vacuum chamber: the magnet is enclosed in a stainless-steel skin
  (concept from Cornell); skins 1/16 in top and bottom, 1/8 in sides, 1/32 in
  end covers; 1 in stainless end frames; bellows at one end; thin disc flanges
  at both ends, welded and reweldable [booster_1973/01_p001-053 p. 21-23].
- Tolerances: horizontal-plane trueness within 0.005 in overall, local
  deviation below 0.001 in/ft; azimuthal dimensions within 0.010 in
  [booster_1973/01_p001-053 p. 21].
- Coils: 0.460 in square copper conductor with 0.250 in round cooling hole;
  4 flat pancakes per magnet off the midplane (shielded from radiation), F 12
  turns per pancake, D 14; mica-glass turn insulation 0.014 in (figure:
  0.015 in); conductors through ceramic/copper vacuum feedthroughs; four water
  circuits in parallel; pancakes in a crossed series/parallel connection to
  reduce peak voltage to ground [booster_1973/01_p001-053 p. 23, p. 25, p. 33],
  [booster_rookie_book/01_p001-046 p. 20-21]. Note (from the source page): the
  24 / 28 turns of Table D-I correspond to two parallel paths of 24 / 28 turns
  (4 pancakes x 12 or 14 turns).
- Production: coil fabrication, stacking under 50 psi, skin welding, vacuum
  impregnation (45-55 C, NMA under vacuum, silicone bag at 30 psi, cure 75-85 C
  then 100-110 C), two weeks of hot pumping; bake-out at about 150 F for nearly
  two weeks [booster_1973/01_p001-053 p. 24-26], [booster_1973/02_p054-097 p. 62].

### 4.6 Alignment and closed orbit

- 24 vertical and 24 radial monuments, one at the centre of each long
  straight; radial monuments form a 24-sided regular polygon; level circuit
  closed to 0.010 in, angle circuit to 5 arcsec [booster_1973/01_p001-053 p. 27-28].
- Magnet twist typically 0.020-0.030 in side to side; magnets aligned for zero
  average roll; longitudinal setting error typically 0.025 in
  [booster_1973/01_p001-053 p. 28].
- Optical alignment gave rms closed-orbit deviations at high field of 6.4 mm
  (radial) and more than 3.2 mm (vertical); iterative realignment from orbit
  measurements reduced them to 2.0 mm and 1.6 mm [booster_1973/01_p001-053 p. 29].
  Figs. C-6 and C-7 show optical-alignment orbit extremes of about -19 mm
  (radial) and -9 mm (vertical), corrected to within about $\pm5$ and $\pm4$ mm
  (read from figure, approx.) [booster_1973/01_p001-053 p. 35-36].

## 5. Correction magnets

### 5.1 As built (TM-405 Section E)

- Error types: dc errors (remanent and stray fields), constant in the cycle;
  ac errors proportional to momentum (effective-length variation, tilts,
  misalignments), corrected by realigning magnets [booster_1973/02_p054-097 p. 54].
- One correction assembly in each short and each long straight (48): H dipole,
  V dipole, quadrupole, skew quadrupole, all air-core, coils nested around a
  4.5 in beam pipe, held by brackets on the girders. Air core was chosen to
  keep the option of pulsing them [booster_1973/02_p054-097 p. 54, p. 56].
- Dipoles: 3000 G cm, designed for 1.4 cm displacement over 10 m (the
  distance between successive trim magnets) at injection; local bumps with
  three dipoles in three successive mid-D or mid-F straights
  [booster_1973/02_p054-097 p. 54-55]. Note (from the source page): at 200 MeV
  $B\rho$ = 2.150 T m, 0.003 T m gives 1.40 mrad. Note (not in source): at
  0.8 GeV the same 3000 G cm gives 0.61 mrad.
- Quadrupoles: tune shift 0.6 at injection; 8.9 G/cm (220 G integrated) in the
  long straights, 5.6 G/cm (138 G) in the short straights (implied length
  about 25 cm); independent control of all 48 to make any harmonic, notably the
  13th (half-integer $\nu \approx 6.5$) [booster_1973/02_p054-097 p. 55].
- Skew quadrupoles: against the sum resonance $\nu_x + \nu_y = 13$ (13th
  harmonic) and the difference resonance (zeroth harmonic); cancelling a 5 mrad
  roll of all magnets in the same sense would need 24 skew quads of 33 cm at
  2.4 G/cm [booster_1973/02_p054-097 p. 55-56].
- Sextupoles: not in the original design; 12 air-core Main-Ring-type
  sextupoles, 4 in each of three symmetric 6 m straights, dc, in series on
  one supply, added to stop losses before transition above 1.5e11
  protons/pulse; strength $\int B''\,dl$ = 9.15 kG/m (text) or 15 kG/m (Table
  E-1); all twelve change $(\Delta\nu_x/\nu)/(\Delta p/p)$ by 1.4 at 200 MeV
  [booster_1973/02_p054-097 p. 57-59].
- Octupoles were not installed in 1973; a fourth-order sum resonance runs
  through the operating point, driven by the 24th harmonic; space in the long
  straights was kept [booster_1973/02_p054-097 p. 58].
- Power: one supply per half of the correctors in each gallery; individual
  regulators [booster_1973/02_p054-097 p. 57].

Table E-1, correcting magnets [booster_1973/02_p054-097 p. 59]:

| magnet | inner radius (cm) | outer radius (cm) | wire | turns/section | resistance ($\Omega$) | current (A) | $\int B\,dl$ or $\int B'\,dl$ |
|---|---|---|---|---|---|---|---|
| quadrupole | 5.87 | 6.22 | 18 RD | 259 | 14.1 | 1.01 | 220 G |
| skew quadrupole | 7.14 | 7.40 | 20 RD | 118 | 11.1 | 0.27 | 24 G |
| inner dipole | 7.62 | 10.0 | 13 SQ | 496 | 4.03 | 3.24 | 3000 G cm |
| outer dipole | 10.16 | 12.57 | 11 SQ | 455 | 2.32 | 5.6 | 3000 G cm |
| sextupole | 7.0 | (blank) | (blank) | (blank) | 0.1 | 40 | 15 kG/m |

Note (from the source page): 2.4 G/cm x 33 cm = 79 G differs from the 24 G of
the table; the source does not explain it.

### 5.2 As operated in 1998 (Rookie Book)

- Five types: dipoles, quadrupoles, skew quadrupoles, sextupoles (also skew
  sextupoles), octupoles. The nested package (V dipole, H dipole, skew quad,
  quad) sits in every long and short straight. Eight bulk supplies at four
  points in the galleries feed all elements except sextupoles and octupoles
  [booster_rookie_book/02_p047-086 p. 48-49].
- Dipoles: design 1.4 cm at 10 m at injection; run dc, so the kick falls as
  $1/p$. Bumps: horizontal bumps in the short straights (HS) and vertical bumps
  in the long straights (VL), because $\beta_x$ is large in the short and
  $\beta_y$ in the long straights; three-bumps span 60 m (three correctors);
  ramped three-bumps VL03:3 and VL13:3 for aperture restrictions
  [booster_rookie_book/02_p047-086 p. 49-51].
- Quadrupoles: ramped with momentum, tune range about 0.6; long-straight quads
  act on the vertical tune about twice as much as on the horizontal, short
  straight quads the reverse [booster_rookie_book/02_p047-086 p. 51].
- Sextupoles: separate elements; "sextupole shorts" in the odd-numbered short
  straights (horizontal chromaticity; originally in every short straight, half
  removed for the gamma-t quads); "sextupole longs" in L4, L10, L18 (vertical
  chromaticity; four elements each in the text, three coils drawn); ramped
  supplies. Harmonic normal and skew sextupole pairs correct the third-order
  resonance at 6.667, in the long straights of periods 4, 5, 7 and 6 (text) or
  4, 5, 7, 8 (drawings) [booster_rookie_book/02_p047-086 p. 52-53, p. 79-80].
- Octupoles: four, in the long straights of periods 8 and 20 (the drawings show
  four coils in each), dc on one supply, against amplitude-dependent tune
  [booster_rookie_book/02_p047-086 p. 53, p. 80, p. 83].
- PIP-II: present horizontal correctors give 9 kG cm and slew at 3.24 kG cm/ms
  [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 58]. Note (not in
  source): this is three times the 3000 G cm of 1973; the sources do not say
  when the correctors were changed.

#### 5.2.1 In 2019 to 2024

- Over the cycle the currents in trim dipoles, trim quadrupoles, skew
  quadrupoles, sextupoles and octupoles all vary [eldred_shiltsev_sc p. 2].
  (The Rookie Book describes the octupoles as dc, section 5.2.)
- Corrector package: the 2024 talk calls the long-straight package "BMA"
  and places it at the downstream end of the straight, with a sector vacuum
  valve and a pump-out port; another corrector sits between the F and the
  short D magnet on the new CFM girder [johnson_pip2_injection p. 10, p. 13].
  The 2019 extraction model has corrector packages CPL02 and CPL03 in the
  long straights and CPS02 in short straight 02; CPS02 contains a vertical
  dipole VS02 used up to about 0.5 mrad at 8 GeV as an extraction bump
  [kapin_extraction p. 8, p. 11, p. 16]. Note (not in source): 0.5 mrad at
  29.65 T m is $0.5\times10^{-3}\times29.65 = 0.0148$ T m = 14.8 kG cm,
  above the 9 kG cm quoted by PIP-II for the horizontal correctors; the
  sources do not give the vertical corrector strength.
- Measured tunes and chromaticities over the 15 Hz cycle at 4.5e12 (read
  from figure, approx.) [eldred_shiltsev_sc p. 3]: $Q_x$ 6.73 at injection,
  6.78 at 4.5 ms, about 6.76 from 7 to 15 ms, peak 6.82 at about 20.5 ms,
  6.73 at 29.5 ms; $Q_y$ 6.855 at injection, 6.83 at 6-7 ms, 6.825 at 12-15
  ms, peak 6.90 at about 21.5 ms, 6.82 at 27-30 ms. $Q'_x$ from $-13$ at
  injection (minimum $-16$ at 3 ms) to about 0 near transition (17-19 ms)
  and $+17$ to $+19$ at 26-29 ms; $Q'_y$ about $-4.5$ to $-6$ before
  transition, $+8$ to $+12$ after. Nominal injection setting $Q'_{x,y}$ =
  $-4$ / $-16$ (text) [eldred_shiltsev_sc p. 5]. So the operating
  chromaticity is negative before transition and positive after, set by the
  ramped sextupoles; the natural chromaticity is not given.
- Losses in the first ms scale roughly as $(Q'_{avg}/10)^{1.9}$ and as
  $N_p^3$, Eq. (2); there is a lower limit on operational chromaticity from
  coherent stability [eldred_shiltsev_sc p. 5].
- Tune scans (first ms, 400 MeV): the low-loss region is bounded below by
  fractional tunes near 0.62-0.67 ($Q_x$) and 0.64-0.74 ($Q_y$), depending
  on intensity and chromaticity; best points at 4.3e12 are $Q_x/Q_y$ =
  0.74/0.87 to 0.80/0.90; losses are more sensitive to $Q_y$ (stronger
  vertical resonance) [eldred_shiltsev_sc p. 5]. Table II and the scan
  details are in `space_charge_apertures_and_beam_parameters.md`.
- Painting magnets (PIP-II, 2024): one universal C-magnet design (70 mm gap,
  laminated core, ceramic beam pipe, 0.0046 T m design integrated field) at
  eight locations (S09 to S12 horizontal, L10, both ends of L11, L12
  vertical); a 1 mm Inconel pipe would give $\pm$10 % field errors at the
  0.55 ms painting time scale, hence ceramic [johnson_pip2_injection p. 18-21].
  Details in `existing_booster_rf_injection_extraction.md`.

### 5.3 Transition-jump quadrupoles

- Gamma-T system: 12 pulsed quadrupoles in the even-numbered short straights,
  6 focusing and 6 defocusing, arranged for little or no net tune shift; they
  lower $\gamma_t$ quickly so that transition is crossed 25 times faster; the
  RF phase-jump time moves nearly 1 ms earlier when they pulse; useful against
  bunch-length oscillations, not against microwave or negative-mass
  instabilities [booster_rookie_book/02_p047-086 p. 47].
- Disagreement: Eldred et al. (2020) write that the Booster has "no
  dedicated $\gamma_t$-jump system"; trim quadrupole currents, RF voltage and
  RF frequency curves are tuned at transition instead; ESME and BLonD
  simulations of $\gamma_t$ jumps for PIP-II were under way
  [eldred_shiltsev_sc p. 2, p. 10]. The Rookie Book (1998) describes the 12
  pulsed gamma-T quadrupoles above. Note (not in source): the sources do not
  say whether the system was removed or is unused.
- Cost of transition in 2019 operation: loss below 0.5 % up to about 6e12,
  then rising to 7 % at 7e12; bunching factor peaks at about 15 at
  transition; emittance spikes [eldred_shiltsev_sc p. 4, p. 7, p. 8].
- TM-405 planned a tune jump with pulsed quadrupoles in the 1.2 m straights if
  space charge were a problem at transition [booster_1973/01_p001-053 p. 13].
- PIP-II Q-jump: the 24 existing trim quadrupoles in the short straights
  ($\beta_x$ = 34 m) switched from positive to negative current at 170 V,
  63.7 A/ms, 1.58 kG/ms; $d\alpha/dn = 7.56\times10^{-6}$ per turn; a 200-turn
  ramp shifts $Q_x$ by about 0.09; the rate of change of $\eta$ rises by 1.8
  [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 72-73].
- Transition crossing and its cost are in
  `existing_booster_rf_injection_extraction.md` and
  `transition_energy_and_momentum_compaction.md`. A replacement that does not
  cross transition does not need these magnets.

## 6. Magnet power system (GMPS)

### 6.1 Resonant circuit

Waveforms [booster_1973/01_p001-053 p. 37], [booster_rookie_book/01_p001-046 p. 22]:

$$B(t) = B_{dc} - B_{ac}\cos 2\pi f t,\qquad I(t) = I_{dc} - I_{ac}\cos 2\pi f t,$$

with $B$ the guide field, $I$ the magnet current, $f$ = 15 Hz; $B$ is linear
in $I$ apart from saturation. Design current
$i = 548 - 475\cos(2\pi\,15\,t)$ A, 74 A (injection, 200 MeV) to 1023 A
(8 GeV) [booster_1973/01_p001-053 p. 43].

- 48 resonant cells in series, each one F and one D magnet, a choke and a
  capacitor bank, mounted as one girder module; a distributed choke system
  carries the dc current around the capacitors and couples the cells. The
  series connection of 48 cells limits the voltage to ground to 700 V (text) or
  710 V (Table D-II), important because the coils and terminals are in vacuum.
  Each cell has a trimmer capacitor (taps 1/8, 1/8, 1/4, 1/2 of nominal) for
  tuning to resonance [booster_1973/01_p001-053 p. 37-38],
  [booster_rookie_book/01_p001-046 p. 23].
- Choke secondaries are connected in parallel around the ring to equalize the
  ac voltages. 12-phase supplies (720 Hz ripple) and a 5000 $\Omega$ ground
  avoid transmission-line (delay-line) modes [booster_1973/01_p001-053 p. 38].
- Four programmed SCR supplies in series with the ring, one per 12 cells, two
  in each utility yard, fed from 13.8 kV; each has two 3-phase bridges with
  transformer secondaries 30 deg apart; L-C output filter; free-wheeling
  diodes; driven by a 15 Hz biased trapezoid synchronized to the 60 Hz line so
  that the minimum current stays controlled [booster_1973/01_p001-053 p. 38-40],
  [booster_rookie_book/01_p001-046 p. 22-23].
- Regulation: reference magnet in series with the ring, $\dot B$ coil for
  timing, current transductor; slow loop (max/min current) and fast loop (line
  voltage); cycle-to-cycle tolerance $\Delta I/I < 10^{-4}$ at the maximum
  (for Main Ring capture) and about $2\times10^{-4}$ at the minimum
  [booster_1973/01_p001-053 p. 40-42]. PIP-II: regulation about 1 part in
  4000; longitudinal painting needs about 1e-4 pulse to pulse at injection,
  about 10 times better than now [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 76-77].
- 2020 description: magnets and capacitor banks form a resonant network
  with $Q$ = 40 excited with a 15 Hz biased sine wave [eldred_shiltsev_sc
  p. 2]; the 2024 talk lists the "resonant rep rate" change 15 to 20 Hz
  [johnson_pip2_injection p. 8].
- Operating frequencies 30, 15 and 7.5 Hz were studied; 15 Hz was chosen for
  economy [booster_rookie_book/01_p001-046 p. 23]. The system can run on 3 of
  4 supplies at 15 Hz [booster_rookie_book/01_p001-046 p. 24].

Table D-I, magnet parameters [booster_1973/01_p001-053 p. 43]:

| parameter | D magnet | F magnet |
|---|---|---|
| excitation | $i = 548 - 475\cos 2\pi\,15t$ A | same |
| current at extraction / injection | 1023 A / 74 A | same |
| peak current density in conductor | 3148 A/in$^2$ | same |
| peak ampere-turns | 28631 | 24541 |
| number of turns | 28 | 24 |
| inductance at peak field | 10.2 mH | 10.2 mH |
| dc resistance | 15.9 m$\Omega$ | 13.6 m$\Omega$ |
| maximum ac voltage | 455 V | 455 V |
| dc voltage | 8.7 V | 7.5 V |
| peak stored energy | 5.34 kJ | 5.34 kJ |
| dc power loss | 4.8 kW | 4.1 kW |
| ac power loss | 3.6 kW | 3.2 kW |

Table D-II, resonant cell parameters [booster_1973/01_p001-053 p. 44]:

| parameter | value |
|---|---|
| resonant cells | 48 |
| magnets / chokes / capacitor banks per cell | 1F + 1D / 1 / 1 |
| magnet inductance per cell | 20.4 mH |
| choke inductance per cell | 40 mH |
| capacitance per cell | 8341 $\mu$F |
| magnet dc resistance per cell | 29.5 m$\Omega$ |
| choke dc resistance per cell | 25 m$\Omega$ |
| magnet effective ac resistance per cell | 60.3 m$\Omega$ |
| choke effective ac resistance per cell | 94 m$\Omega$ |
| choke Q | 40 |
| peak voltage per cell | 926 V |
| maximum voltage to ground | 710 V |
| magnet / choke / capacitor peak stored energy | 10.68 / 12.5 / 3.6 kJ |
| magnet / choke / capacitor ac power loss | 6.8 / 2.75 / 1.0 kW |
| magnet / choke dc power loss | 8.9 / 7.5 kW |

Table D-III, total system parameters [booster_1973/01_p001-053 p. 45]:

| parameter | value |
|---|---|
| total magnet / choke / capacitor stored energy | 512 / 600 / 173 kJ |
| ac / dc power losses | 510 / 790 kW |
| distributed power supplies | 4 |
| supply peak voltage / peak current | 890 V / 1023 A |
| total dc resistance of ring | 2.6 $\Omega$ |
| supply filter capacitance (5 x 480 $\mu$F) / inductance | 2400 $\mu$F / 1 mH |

- Measured resonance curve: Q = 40.6 and 43.6 at 66.7 ms period (15 Hz)
  [booster_1973/01_p001-053 p. 47]. Supply voltage waveform: mean 359 V,
  amplitude 532 V, peak 891 V; current mean 548 A, amplitude 475 A
  [booster_1973/01_p001-053 p. 50].
- Note (from the source page): $L = (20.4\times40)/(20.4+40) = 13.51$ mH;
  $f = 1/(2\pi\sqrt{0.01351\times0.008341}) = 14.99$ Hz;
  $\frac12 L I^2 = 0.5\times0.0102\times1023^2 = 5.34$ kJ; totals are 48 times
  the per-cell values.

### 6.2 Conversion to 20 Hz (PIP-II)

- 96 magnets in 24 cells driven by four Main-Ring-style 720 Hz SCR supplies;
  sinusoidal drive of a resonant system with Q about 40 at 15 Hz; regulation
  on a reference magnet; loss and line-voltage corrections by a VXI card
  [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 76].
- A 20 Hz test on a gradient magnet and a choke: about 3.9 % more power for the
  same current range; resonant capacitor per girder from about 8.33 mF to
  about 4.69 mF; capacitor voltage up about 32 %; small increase of rms
  currents; girder drive voltage up about 9.2 V peak to peak; 20 Hz needs all
  4 supplies (15 Hz runs on 3) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 77].
  The higher rate is obtained by decreasing the capacitors
  [pip2_cdr/01_ch1-2.1_goals_linac p. 7].
- Note (not in source): $4.69/8.33 = 0.563 = (15/20)^2$, as for
  $f \propto 1/\sqrt{LC}$. With the same current swing the ac voltage per
  magnet scales with $f$: $455\times20/15 = 607$ V. For a 0.8 to 8 GeV
  sinusoid the current would run from about 168 A to 1023 A
  ($I_{dc}$ = 596 A, $I_{ac}$ = 427 A, linear scaling, no saturation). Peak
  ramp rate of the F field at 20 Hz for 0.12 to 0.726 T:
  $2\pi\times20\times(0.726-0.120)/2 = 38$ T/s (29.5 T/s for the 1998
  740 G to 7000 G swing at 15 Hz, a figure from the Rookie Book source page
  arithmetic [booster_rookie_book/01_p001-046 p. 22]).

## 7. Vacuum system

- Gas scattering is negligible below 2e-6 Torr; the design pressure 5e-7 Torr
  was chosen against coherent instabilities at high intensity
  [booster_1973/02_p054-097 p. 61].
- No separate chamber in the magnets: a continuous metal chamber in a 15 Hz
  magnet would be limited by eddy currents to about 0.005 in wall and would
  need ribs against collapse; ceramic chambers would have been expensive and
  would have cut the aperture; omitting the chamber also reduced stored
  energy and the cost of the resonant power supply. The epoxy-impregnated
  lamination edges, epoxy and coils form the vacuum wall inside a stainless
  skin; inner surfaces painted with conductive graphite
  [booster_1973/02_p054-097 p. 61-62], [booster_rookie_book/02_p047-086 p. 59].
- Pumping: one 600 l/s sputter-ion pump per girder (per magnet pair), one
  160 l/s turbomolecular pump per period between the girders (in the short
  straight region), extra ion pumps in the RF, injection and extraction
  straights; 8 sectors with bellows-sealed (later pneumatic) gate valves; four
  roughing stations at the gallery corners (157 CFM Roots + 88 CFM rotary);
  2 in forevacuum line, 3 in roughing pipes [booster_1973/02_p054-097 p. 61, p. 63-64, p. 66],
  [booster_rookie_book/02_p047-086 p. 60].
- Performance: ring average 5e-7 Torr after one year (1973)
  [booster_1973/02_p054-097 p. 65]; "normal range" 1e-7 Torr in 1998
  [booster_rookie_book/02_p047-086 p. 60].
- Joints: welded where possible; reweldable disc flanges at magnet ends;
  indium-coated metal C-rings near the beam, polyurethane O-rings elsewhere
  [booster_1973/02_p054-097 p. 62-63].
- Impedance consequence: the laminated dipoles dominate the ring impedance;
  model and measurements give about 300-450 $\Omega$ per magnet (resistive,
  100-800 MHz) and about 35 k$\Omega$ for the ring; transverse ring impedance
  about 10-20 M$\Omega$/m at low frequency; horizontal coupled-bunch growth
  time 80 $\mu$s without damper
  [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 67-71, p. 78-80].
  Impedance gives about 200 kV deceleration near transition; above PIP-II
  intensity a beam pipe in the dipoles would be needed
  [eldred_valishev_rcs p. 6]. Wei lists the FNAL Booster as the example of
  using the magnet pole faces as the chamber [wei_ring_design/01_p001-028 p. 23].
  Eldred et al. attribute the transition losses above 6e12 mostly to
  longitudinal beam loading and the voltage induced by the large
  longitudinal impedance of the laminated chamber [eldred_shiltsev_sc p. 4].
- 2024: 600 l/s ion pumps under the gaps between gradient magnets and under
  the spools and foil of the injection girder; sector vacuum valve and
  pump-out port with the BMA corrector at the end of the L11 straight; an
  epoxy vacuum-impregnation test and outgassing studies of candidate epoxies
  for new CFMs [johnson_pip2_injection p. 10, p. 13, p. 24].
  Full treatment: `instabilities_and_impedance.md` and
  `vacuum_chambers_and_component_spacing.md`.

## 8. Beam position monitors

- One BPM in each 6 m and each 1.2 m straight (48). As built: rectangular
  ferrite-core transformers inside the vacuum, apertures 3 x 3 in (long
  straights) and 2 x 5 in (short straights), calibration 32 % / 28 % of sum
  per inch (V / H, long) and 30 % / 23 % (short)
  [booster_1973/02_p054-097 p. 68-69].
- 1998: four 50 $\Omega$ striplines per BPM, 60 deg arcs, 6 in long; 48 in the
  ring, 26 in the 400 MeV line [booster_rookie_book/02_p047-086 p. 74-76].

## 9. The MAD-X script `booster_simplified.madx`

### 9.1 What it is

A 184-line MAD-X driver script for the Booster at 8 GeV kinetic energy. It
contains no lattice: no element definitions, no sequence, no `call`
statement. It refers to a sequence `booster` and to four strength variables
`k1Lfs`, `k11dl`, `k2lfs`, `k2ldl` that must come from a file that is not in
the repository [booster_simplified_madx l. 19, 27-30]. It (1) defines a
proton beam of 8 GeV kinetic energy, (2) computes the Twiss functions with a
dispersion corrected by $\beta_{rel}$, (3) matches the tunes to 6.785 / 6.810
and both chromaticities to zero, (4) plots $\sqrt\beta$ and dispersion over
0-475 m, (5) converts the lattice to thin elements, (6) tracks 10 protons for
10 turns from a truncated Gaussian with a 95 % normalized emittance of 16e-6
[booster_simplified_madx l. 2-183]. Circumference, number of cells, bend
angles and dipole fields cannot be computed from the file.

### 9.2 The file in full

[booster_simplified_madx l. 1-184], reproduced verbatim from the source page
(line 1 is the empty first line):

```madx

kinetic = 8.;

etotal    = pmass + kinetic ;
momentum  = sqrt( etotal^2-pmass^2 ) ;
beta      = momentum/etotal ;
betagamma = momentum/pmass ;

value, kinetic ;
value, etotal, momentum, beta, betagamma ;

Beam, particle = proton, energy = etotal ;

! Define dispersion correctly:
etax  :=beta*table(twiss,dx); 
detax :=beta*table(twiss,dpx); 

! unperturbed "base" lattice functions
use, sequence = booster;
select, flag=twiss, clear;
select, flag=twiss, column=name,s,betx,alfx,mux,etax,detax,bety,alfy,muy;
twiss , table=TWISS, file='booster.outx';

! adjusting tunes & chromaticity to some desired values
use, sequence = booster ;
match, sequence = booster ;
vary, name = k1Lfs, step = 1.e-4 ;
vary, name = k11dl, step = 1.e-4 ;
vary, name = k2lfs, step = 1.e-4 ;
vary, name = k2ldl, step = 1.e-4 ;
global, sequence = booster, q1 = 6.785, q2 = 6.810, dq1 = 0., dq2 = 0. ;
lmdif, tolerance = 1.e-12 ;
endmatch ;

! twiss functions after adjusting tunes & chromaticity
select, flag=twiss, clear;
select, flag=twiss, column=name,s,betx,alfx,mux,etax,detax,bety,alfy,muy;
twiss , table=TWISS, file='match.outx';

! plot a picture of the lattice functions
plot, haxis=s, hmin=0, hmax=475, vaxis1=rbetx, rbety, vaxis2=etax, vmin=0,-3.5, vmax=8, 0, noline=false, colour=100, 
style=1,interpolate=true,file="booster_twiss",title = "Booster Twiss",noversion=true;


!stop ;
****************************

! This next bit is selecting the line and turning it into thin elements for tracking

!select, flag = makethin, class = sbend, slice = 11 ;
!select, flag = makethin, class = quadrupole, slice = 3;
!select, flag = makethin, class = sbend, thick=true;
!select, flag = makethin, class = quadrupole, thick=true ;
makethin,  sequence = booster,style = teapot;
use, sequence = booster ; 

! lattice functions of the thin element lattice description
select, flag = twiss, clear ;
select, flag = twiss, column = name, s, betx,alfx, mux, etax, detax, bety, alfy, muy;
twiss, sequence=booster, table = twiss, file= 'booster_thin.tfs';


! These are just example values -- no true significance
e95n   : = 16.e-6 ;   !! 95% normalized emittance
e95    : = e95n * pmass/momentum ;  !! 95% geometric emittance
sigmap  : = 0.100/100 ;

! values of betas & alphas at start of line:
!bx0  : = 6.138 ;
!ax0  : = 0.000 ;
!by0  : = 20.082 ;
!ay0  : = 0.000 ;
bx0 : = table(twiss, BOOSTER$START, betx );
ax0 : = tab;e(twiss, BOOSTER$START, alfx );
by0 : = table(twiss, BOOSTER$START, bety );
ay0 : = tab;e(twiss, BOOSTER$START, alfy );
value, bx0, ax0, by0, ay0 ;

! sigma beam sizes in x & y
sigmax : = sqrt( bx0*e95/6. ) ;
sigmay : = sqrt( by0*e95/6. ) ;

value, sigmax, sigmay ;

!****************************************************************
! Invoking the tracking module
track, update  = true, onetable = true,  dump = true,  file = track, 
       recloss = true, onepass  = true , aperture = true ; 


!*******************************************************************
! this tr$macro module is very useful -- it's a way to change parameters as functions
! of the turn #  "tr$turni". (Don't know if we'll have any use for it in your case, though)

tr$macro(tr$turni) : macro = {

};

!end of macro definition

!********************************************************
! # of protons to track plus the total number of turns
nprotons : =10 ;
nturns   = 10 ;

!******************************************************
! this bit generates random Gaussian phase space distributions to launch
! truncate at 99% emittance

! choosing some seed for the random number generator -- pick your favorite number here.

eoption, seed = 32754 ; 

! going to truncate the transverse distributions at the 99% value of Gaussian
! distributions

sigx_max := 3.035 * sigmax ;
sigy_max := 3.035 * sigmay ;
value, sigx_max, sigy_max ;

n = 1 ;
while(n <= nprotons ) {


! these next bits generate Gaussian-distributed phase-space points in the transverse 
! horizontal x-x' & vertical y-y' planes:

! x-x'
 
radiusx   = sigmax * sqrt(-2*log(ranf())) ; 
anglex    = twopi * ranf() ;
xs      : = radiusx * cos(anglex) ;
pxs     : = radiusx * sin(anglex) ;
pxs       = (pxs - ax0*xs)/bx0 ;
xs        = xs + x0 ;
pxs       = pxs + px0 ;

! y-y'

if(radiusx <= sigx_max) {
radiusy   = sigmay * sqrt(-2*log(ranf())) ; 
angley    = twopi * ranf() ;
ys      : = radiusy * cos(angley) ;
pys     : = radiusy * sin(angley) ;
pys       = (pys - ay0*ys)/by0 ;
ys        = ys + y0 ;
pys       = pys + py0 ;

if(radiusy <= sigy_max) {
n          = n+1 ;

start, x=xs, px=pxs, y=ys, py=pys, pt=pts ;

}} ;

};


!******************************************************
! tracking
run, turns = nturns, ffile = 1 , maxaper = {0.5, 1,1,1,100000,1} ;

write, table= trackloss, file = "lost.tfs" ;

! I've commented this next bit out because the Gnuplot installed on my computer
! doesn't recognize it.

setplot, post = 1 ;

plot, haxis =  x, hmin = -.05 , hmax = +.05 ,
      vaxis = px, vmin = -.005, vmax = +.005,
      title = whatever,
      style = 0, colour = 1, symbol = 4,
      table = track,
      multiple = true, 
      file = "trackx" ;

endtrack ;


!*** that was end of tracking ***

stop ;

 
```

### 9.3 Explanation, block by block

- Beam (l. 2-12): `kinetic = 8.` (GeV); `etotal = pmass + kinetic`,
  `momentum`, `beta`, `betagamma` computed and printed; `Beam, particle =
  proton, energy = etotal`. No emittance, intensity or bunch length in the
  `Beam` command [booster_simplified_madx l. 2-12]. This is the correct use of
  `BEAM`: `ENERGY` is the total energy in GeV, `PARTICLE=proton` sets mass
  and charge [madx_users_guide/02_ch03-09_control_beam_seqedit p. 58-59], and
  `pmass` is a predefined constant in GeV
  [madx_users_guide/02_ch03-09_control_beam_seqedit p. 44]. Note (from the source
  page): $E$ = 8.938272 GeV, $pc$ = 8.888889 GeV, $\beta_{rel}$ = 0.994475,
  $\gamma$ = 9.526312, $\beta\gamma$ = 9.473680, $B\rho$ = 29.650 T m.
- Dispersion (l. 14-16): `etax := beta*table(twiss,dx)` and
  `detax := beta*table(twiss,dpx)`, comment "Define dispersion correctly".
  These are deferred expressions evaluated row by row when listed as Twiss
  columns. MAD-X `DX` is $dx/dp_t$; $D = \beta_{rel}\,$`DX` is the dispersion
  with respect to $\Delta p/p$. The correction is 0.55 % at 8 GeV and 16 % at
  0.8 GeV ($\beta_{rel}$ = 0.8418) [booster_simplified_madx l. 14-16]. The
  manual confirms both points: `DX` is $\partial x/\partial p_t$ and must be
  multiplied by $\beta$ to give the dispersion of the literature
  [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 22],
  [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 269];
  a user variable defined with `:=` from `table(twiss, column)` and listed in
  `SELECT, FLAG=twiss, COLUMN=...` is written row by row into the Twiss table
  (manual example `sig1 := sqrt(beam->ex*table(twiss,betx));`)
  [madx_users_guide/02_ch03-09_control_beam_seqedit p. 49].
- Base Twiss (l. 18-22): periodic Twiss of `booster` (closed solution, no
  initial conditions), columns name, s, betx, alfx, mux, etax, detax, bety,
  alfy, muy, written to `booster.outx` [booster_simplified_madx l. 18-22].
- Matching (l. 24-33): four variables (`k1Lfs`, `k11dl`, `k2lfs`, `k2ldl`,
  step 1e-4), four `global` constraints ($Q_1$ = 6.785, $Q_2$ = 6.810,
  $dQ_1 = dQ_2 = 0$), `lmdif` with tolerance 1e-12; result written to
  `match.outx` [booster_simplified_madx l. 24-38]. The variable names suggest
  integrated quadrupole ($k_1L$) and sextupole ($k_2L$) strengths of two
  families "fs" and "dl"; the file does not say (inference on the source
  page). MAD-X names are case-insensitive.
- Plot (l. 40-42): $s$ from 0 to 475 m, `rbetx`, `rbety` ($\sqrt{\beta}$,
  m$^{1/2}$) on axis 1 from 0 to 8 (that is, $\beta$ up to 64 m), `etax` on
  axis 2 from -3.5 to 0; file `booster_twiss` [booster_simplified_madx l. 41-42].
  475 m is just above the 474.2 m circumference.
- `!stop ;` (l. 45) is commented out, so the script continues.
- Thin lattice (l. 48-60): the `select, flag=makethin` lines are all commented
  out; `makethin, sequence = booster, style = teapot;` then `use` and a Twiss
  of the thin lattice to `booster_thin.tfs`. With no active select, MAD-X uses
  its default slicing (one slice per element, per the source page). The
  manual gives the defaults: one thin slice at the element centre,
  `THICK=false`, `STYLE=teapot`, `MAKEDIPEDGE=true`; the sliced sequence
  replaces the original under the same name and needs a new `USE`
  [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 172-174].
  The script's `makethin` and `use` lines follow this syntax.
- Beam distribution (l. 63-83): "These are just example values -- no true
  significance": `e95n = 16e-6` (95 % normalized emittance), `e95 = e95n *
  pmass/momentum` (95 % geometric), `sigmap = 0.1/100` (not used later);
  `bx0`, `by0` from `table(twiss, BOOSTER$START, betx/bety)` (the manual form
  `table(table, element, column)`
  [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 32-34];
  `<name>$START` is the marker MAD-X puts at the start of an expanded
  sequence, as in the row `FIVECELL$START` of a manual example
  [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 138-139]); commented
  fixed values `bx0 = 6.138`, `ax0 = 0`, `by0 = 20.082`, `ay0 = 0`;
  `sigmax = sqrt(bx0*e95/6)`, `sigmay = sqrt(by0*e95/6)`
  [booster_simplified_madx l. 63-83]. Note (from the source page): for a 2D
  Gaussian the 95 % emittance is $-2\ln(0.05)\,\epsilon_{rms} = 5.99\,
  \epsilon_{rms}$, hence the factor 6. At 8 GeV, $\epsilon_{95}$ =
  16e-6/9.47368 = 1.689e-6 m rad; with the commented betas $\sigma_x$ =
  1.31 mm, $\sigma_y$ = 2.38 mm.
- Tracking (l. 85-178): `track` with `update`, `onetable`, `dump`, `recloss`,
  `onepass`, `aperture` all true; an empty per-turn macro `tr$macro`; 10
  protons, 10 turns; seed `eoption, seed = 32754` (the `EOPTION` seed
  initialises the MAD-X random generator used by `ranf()` and is shared with
  `TRACK` and `COPTION`
  [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 182],
  [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 31]); truncation at 3.035
  $\sigma$ ("99 % value of Gaussian": $\sqrt{2\ln100} = 3.0349$); a `while`
  loop draws $r = \sigma\sqrt{-2\ln u_1}$, $\phi = 2\pi u_2$, sets
  $x = r\cos\phi$, $p_x = (r\sin\phi - \alpha_0 x)/\beta_0$, adds offsets
  `x0`, `px0`, and accepts the particle if $r_x$ and $r_y$ are below the cut,
  then `start`; `run, turns = nturns, ffile = 1, maxaper = {0.5, 1, 1, 1,
  100000, 1}` (limits on $x, p_x, y, p_y, t, p_t$ in m and rad); losses
  written to `lost.tfs`; phase-space plot $x$ = $\pm0.05$ m, $p_x$ =
  $\pm0.005$; `endtrack`; `stop` [booster_simplified_madx l. 85-183].

### 9.4 Errors and problems in the script

From [booster_simplified_madx] (line numbers of the file); none are fixed in
the source:

1. No lattice (l. 19, 27-30): `booster` and the four `k` variables are not
   defined; the script cannot run on its own.
2. `k11dl` (l. 28), digit-one digit-one, is probably a typo for `k1ldl`
   (digit one, letter l), by analogy with `k1Lfs`, `k2lfs`, `k2ldl`. If the
   lattice defines `k1ldl`, the match varies an unused variable and has only
   one quadrupole family for two tunes. Not confirmable without the lattice
   file.
3. `tab;e(...)` instead of `table(...)` (l. 74, 76): the `;` ends the
   statement [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 26],
   so `ax0` and `ay0` are set to an undefined variable `tab` (zero
   if MAD-X treats undefined variables as zero; the manual pages do not say,
   but `OPTION, VERIFY` "issues a warning if an undefined variable is used"
   and is false by default, so no warning is printed
   [madx_users_guide/02_ch03-09_control_beam_seqedit p. 45]), and
   `e(twiss, ...)` is an invalid statement. Effect: $\alpha_{x0} = \alpha_{y0} = 0$ in the
   distribution, correct only if the sequence starts at a symmetry point (which
   the SYNCH-type lattice does at both straight centres).
4. Line 46 is a row of `*` without `!` or `//`. MAD-X comments are only `!`
   or `//` (rest of the line) and `/* ... */`
   [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 26],
   [madx_primer p. 3], so the row is not a comment. A statement ends only at
   `;` and may span several lines
   [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 26];
   lines 48-53 are `!` comments, so the row of `*` and the `makethin` command
   of l. 54 form one statement,
   `****************************makethin, sequence = booster,style = teapot;`.
   The manual does not say how MAD-X reacts; the likely result is an error
   message for that statement and no `MAKETHIN`, so the following `use`,
   `twiss` and `track` would run on the thick lattice, while MAD-X tracking
   needs thin lenses [madx_primer p. 16]. Fix: put `!` in front of l. 46.
5. The comment on l. 165-166 says the following plot is commented out, but
   `setplot` and `plot` (l. 168-176) are active.
6. `e95n : = ...` and `nprotons : =10` (and `bx0 : = ...`, `sigmax : = ...`)
   write `:=` with a space. The manual says blanks may act as separators
   outside `{...}` [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 26]
   and defines only `=` and `:=` for variables
   [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 28];
   whether `: =` is read as `:=` is not stated. Write `:=` without a blank.
7. `x0`, `px0`, `y0`, `py0`, `pts` (l. 135, 136, 146, 147, 152) are not
   defined; if undefined MAD-X variables are taken as zero (the manual pages
   in the wiki do not say; see item 3), the beam is centred
   with $p_t = 0$.
8. `sigmap` (l. 66) is defined but unused; there is no longitudinal
   distribution.
9. Emittance and plot axes have no units in the file.

Further points (Note, not in source):
- With default `makethin` slicing, each 2.89 m combined-function magnet would
  become one thin kick ($K_1L \approx 0.16$ m$^{-1}$); the thin-lattice tunes
  and betas will then differ from the thick ones. Using the commented
  `select, flag=makethin, class=sbend, slice=...` lines with several slices is
  safer; compare `booster.outx` with `booster_thin.tfs` before tracking.
  The manual's guidance for bends: `THICK=false`, `MAKEDIPEDGE=true` for
  thin tracking (thin slices plus `DIPEDGE` edges); `THICK=true`,
  `MAKEDIPEDGE=false` for optics studies with `TWISS` only; compare tunes
  before and after slicing and rematch tunes and chromaticity
  [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 174-175].
  The script's commented line `select, flag = makethin, class = sbend,
  thick=true;` would keep the bends thick; "tracking generally requires full
  slicing, with a possible exception for dipole and quadrupole magnets"
  [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 173].
  The script's `class = quadrupole` lines do nothing for the SYNCH-type
  lattice, which has no `QUADRUPOLE` elements. Thin dipole slices keep the
  $1/\rho^2$ weak focusing only with `OPTION, THIN_FOC` = true (the default)
  [madx_users_guide/02_ch03-09_control_beam_seqedit p. 45].
- `match` (l. 26-33) follows the Primer's form (`VARY`, `GLOBAL` with `Q1`,
  `Q2`, `DQ1`, `DQ2`, `LMDIF`) [madx_primer p. 13]. The matched variables are
  used by later `TWISS` runs only if the lattice file puts them into the
  elements through deferred expressions (`K1:=...`) [madx_primer p. 13]. The
  targets `dq1 = dq2 = 0` are zero in either convention ($\partial Q/\partial
  p_t$ or $\partial Q/\partial\delta$); non-zero chromaticity targets would
  need the factor $1/\beta_0$ (MAD-X `DQ1` = $\xi/\beta_0$,
  [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 22-23]).
- The `plot` command sits inside the `track ... endtrack` block (l. 170-176).
  I would need to check whether MAD-X accepts `plot` there or only after
  `endtrack`.
- The script never prints `alfa` or `gammatr`; MAD-X writes them to the Twiss
  summary table, and they are needed for requirement 6.
- For 0.8 GeV injection the script needs `kinetic = 0.8`; then the
  $\beta_{rel}$ factor in `etax` (0.8418) matters.

### 9.5 Use of the script with the SYNCH lattice

Note (not in source): load the MAD-X block of section 3.5 before this script
(with `BOOSTER` defined, the matching variables tied to the magnet strengths
or to sextupole families as described there, `k11dl` corrected, the
`tab;e` typos fixed, `!` added in front of the row of `*` on l. 46, and
`: =` written as `:=`). Remove the `BEAM` and `USE` of the section 3.5 block
or keep them; the script issues its own `Beam` and `use`. General MAD-X
syntax for the commands of the script is in `madx_reference.md`. The base Twiss should then reproduce the check values of
section 3.4 ($Q_x$ = 6.6998, $Q_y$ = 6.7999, `etax` = 3.1890 m at the short
straight centre). The match target 6.785 / 6.810 is close to the tunes used in
the PIP-II painting simulation (6.8 / 6.81)
[pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 61]. The
script's `e95n` = 16e-6 equals the PIP-II Booster emittance of 16 mm mrad
(95 %, normalized) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52].

## 10. Statements about the present Booster in other references

- Proton Driver II, problems of the present Booster: (a) magnet aperture too
  small (vertical 1.6 / 2.2 in, see the disagreement in 4.4); (b) linac too
  close to the ring; (c) tunnel only 13.5 ft deep, offices on top; (d)
  transition crossing ($\gamma_t$ = 5.45); (e) large lattice functions
  ($\beta_{max}$ 33.7 m, $D_{max}$ 3.2 m); (f) small RF aperture (2-1/4 in);
  (g) RF in dispersive regions; (h) no RF shield in the magnets; (i) limited
  orbit correction. PD2's answers: good-field region 4 in x 6 in, $\gamma_t$ =
  13.8, $\beta_x$ 15.1 m, $\beta_y$ 20.3 m, $D$ 2.5 m, 5 in RF aperture,
  zero-dispersion straights, perforated liner, ac correctors
  [protondriver2_2002/01_ch01-03_layout_optics p. 12-13]. PD2 also notes that
  the Booster, designed for 15 Hz, had never delivered beam at 15 Hz
  continuously (2.5 Hz, planned 7.5 Hz for MiniBooNE) and lists 84 bunches,
  5e12 protons per cycle, 15$\pi$ mm mrad normalized transverse and 0.1 eV s
  longitudinal emittance [protondriver2_2002/01_ch01-03_layout_optics p. 18].
- Eldred and Valishev: the Booster is over 45 years old, limited by magnets and
  RF; dipoles serve as vacuum chambers; impedance gives 200 kV deceleration
  near transition; above PIP-II intensity a beam pipe would be needed; field
  errors reduce the dynamic aperture [eldred_valishev_rcs p. 6]; $\chi$ =
  0.017 m$^{-1}$ [eldred_valishev_rcs p. 17]; total aperture just under
  3 $\sigma$ vertically [eldred_valishev_rcs p. 15]; PIP-II Booster 474 m,
  0.8 to 8 GeV, transition at 4.2 GeV, 6.5e12, 15 mm mrad, 20 Hz
  [eldred_valishev_rcs p. 7]. Note (not in source): $\chi = 33.7/44.15^2 =
  0.0173$ m$^{-1}$ with the average magnet bending radius $277.4/2\pi =
  44.15$ m, consistent with 0.017.
- Wei: FNAL Booster superperiodicity 24, tunes (6.7, 6.8), 5e12 protons per
  pulse [wei_ring_design/01_p001-028 p. 10]; it crosses transition, like the
  AGS, CERN PS and SPS, KEK PS, with loss and emittance growth
  [wei_ring_design/01_p001-028 p. 17]; "MiniBooNE (FNAL)" 0.5e13 per pulse,
  7.5 Hz, 8 GeV, 0.05 MW [wei_ring_design/02_p026-050 p. 41].
- Tang: FNAL Booster commissioned 1971; 8 GeV, 0.4 GeV injection, 7.5 Hz,
  0.45e13 particles, 0.043 MW (operating); Booster-U 15 Hz, 0.9e13, 0.086 MW
  [tang_ring_design p. 1, p. 3]; physical acceptance 24.3$\pi$, collimation
  acceptance 15.0$\pi$ mm mrad [tang_ring_design p. 8].
- Eldred, Lebedev, Seiya, Shiltsev (2020): the laminated vacuum chamber
  gives large transverse and longitudinal impedances; space charge is
  strongest in the first several ms, $\Delta Q_{SC} \ge 0.5$; transmission
  is now about 95 % at (4.5-5)e12 against about 70-75 % at (3.5-4)e12 in the
  1980s and 1990s; administrative loss limit 525 W (35 J per cycle at
  15 Hz), equal to 13 % loss at injection, 1.2 % at transition or 0.6 % at
  extraction for 4.5e12; plans to exceed 2.4 MW "after replacing the 8 GeV
  Booster"; listed paths to higher intensity include "enforcing perfect
  periodicity of the focusing optics" [eldred_shiltsev_sc p. 2, p. 3,
  p. 10, p. 11].
- Kapin (2019): present 18 x 13 in magnets versus the 24 x 16 in magnets of
  the 1968 design (2.0 / 2.5 in gaps); extraction losses on the gradient
  magnets upstream of the septum are the high-loss problem at extraction
  [kapin_extraction p. 2, p. 7, p. 20].

## Consequences for the Booster replacement

Requirement by requirement (numbers from `master_prompt.txt`):

1. Circumference 474.2 m. The existing ring is $24\times19.75845 = 474.203$ m
   [booster_1973/01_p001-053 p. 14]; $h = 84$ at 52.81 MHz (8 GeV) and
   44.705 MHz (0.8 GeV) are tied to it
   [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52, p. 57],
   [bar_rf_booster_tunnel p. 10]. Survey monuments mark the 24 long-straight
   centres on a regular 24-gon [booster_1973/01_p001-053 p. 27]. A
   replacement in the same tunnel that keeps 24-fold geometry can reuse the
   19.758 m period length as its cell or half-cell length. Later references
   confirm 474.2 m and 24 periods of 19.8 m [eldred_shiltsev_sc p. 2],
   [johnson_pip2_injection p. 5]; the 2019 MAD-X model still has magnet
   starts at the SYNCH positions to 0.01 m [kapin_extraction p. 11]
   (section 1.2).
2. Dipole field below 1.4 T. The existing magnets reach 0.726 T (F) and
   0.615 T (D) at 8 GeV with 277.4 m of combined-function magnet (Note: 58.5 %
   fill). Note (not in source): $\oint B\,dl = 2\pi\times29.65 = 186.3$ T m;
   at 1.4 T the minimum total dipole length is 133.1 m, so separated-function
   dipoles near 1.4 T would free about 144 m of the 277 m now occupied by
   bending, for quadrupoles, drifts and straights. The PIP-II short D magnet
   (about 0.75 m shorter) must carry its share of the bend in less length
   [johnson_pip2_injection p. 9]; the sources give no field for it.
3. Stable Twiss. The SYNCH period is a complete reference solution
   (section 3) for validating the MAD-X setup before a new lattice is built;
   the check values are in section 3.4. Working point experience: avoid 6.5,
   6.667 and the coupling resonances; keep $\nu_x \neq \nu_y$
   [booster_1973/01_p001-053 p. 10], [booster_1973/02_p054-097 p. 55-58],
   [booster_rookie_book/02_p047-086 p. 52]. Present operating tunes are
   6.78 / 6.81 (model) and 6.78 / 6.88 (measured at injection), with
   losses more sensitive to $Q_y$; fractional tunes below about 0.62-0.74
   lose beam at 400 MeV [johnson_pip2_injection p. 8],
   [eldred_shiltsev_sc p. 5].
4. Component spacing. Model gaps are 0.5 m (F-D), 1.2 m (short) and 6 m
   (long), but the physical magnets are 0.158 m longer than the model
   magnets, so the physical F-D gap is about 0.34 m (Note, not in source), and
   the long straight is 5.68 m flange to flange
   [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54]. Each short
   straight held a BPM, a corrector package (4.5 in bore), a sextupole or
   gamma-t quadrupole and the turbo pump connection; each long straight a BPM
   and a corrector package plus its main device. PIP-II lists the space of
   ancillary items: corrector package 0.6 m, vacuum bypass and valve 0.45 m,
   ion pump 0.2 m, painting dipole about 0.2 m, diagnostics about 0.25 m
   [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56].
   The 2024 talk gives the short straight as 0.88 m flange to flange and
   the long as 5.68 m [johnson_pip2_injection p. 8], and measures the
   free space for a painting magnet in a short straight as about $\pm$6 in
   transverse and 9.8 in (249 mm) long; a short-straight corrector spool is
   11.00 in (279 mm) long; bellows and BPM bores 4.5 in
   [johnson_pip2_injection p. 17, p. 20]. Note (not in source): the
   0.88 m short straight therefore holds a BPM, a corrector spool and a
   bellows with little left; a new lattice that wants sextupoles and
   correctors in the short straights needs more than 0.88 m flange to
   flange.
5. 0.8 to 8 GeV. The momentum ratio falls from 13.8 (0.2-8 GeV) and 9.3
   (0.4-8 GeV) to 6.07 (Note, section 1.3). Correctors run dc lose strength as
   $1/p$ [booster_rookie_book/02_p047-086 p. 49]. At 0.8 GeV the existing
   magnets would sit at 0.12 T (F), 0.10 T (D) and about 168 A.
6. No transition crossing. The existing lattice has $\gamma_t$ = 5.45
   ($\alpha_c$ = 0.0337) and needs a transition-jump system (12 pulsed quads),
   an RF phase jump and tuned sextupoles; PIP-II simulations need a Q-jump,
   1.2 MV and a 70-turn delayed phase jump
   [booster_rookie_book/02_p047-086 p. 47],
   [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 72-75]. A
   replacement needs $\gamma_t > \gamma(8\ \mathrm{GeV}) = 9.526$ or imaginary
   $\gamma_t$. Note (not in source): the existing 24-period structure with
   about 100 deg per period gives 5.45, far below 9.53, so a replacement
   cannot be a rescaled copy of this period. Methods are in
   `transition_free_lattices.md`. Freeing the 12 gamma-t short straights is a
   side benefit. Measured cost of crossing in 2019 ($\gamma_{tr}$ = 5.478,
   4.2 GeV, 17 ms, no dedicated $\gamma_t$ jump in use): loss below 0.5 %
   up to about 6e12, 7 % at 7e12, bunching factor peak about 15, emittance
   spikes [eldred_shiltsev_sc p. 2, p. 4, p. 7].
7. RF real estate for 20 Hz. The magnet system has been shown to run at
   20 Hz (capacitors 8.33 to 4.69 mF, +3.9 % power, +32 % capacitor voltage,
   all four supplies) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 77];
   a new magnet system will have to be designed with the same resonant-cell
   approach (cells of magnet + choke + capacitor, several distributed supplies,
   voltage to ground about 700 V) [booster_1973/01_p001-053 p. 37-38]. RF
   occupies 9 to 11 of the 24 dispersive 6 m straights now; numbers are in
   `existing_booster_rf_injection_extraction.md`. In the 2024 ring map the
   RF stations fill the long straights of periods 14 to 24
   [johnson_pip2_injection p. 5].
8. Injection straight of at least 8 m. No straight of the existing lattice
   is longer than 6 m (5.68 m flange to flange); the PIP-II injection insert
   fills it completely and still needs about 0.86 m more
   [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56],
   [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 179]. The
   2024 design takes L11 to 6.82 m flange to flange by shortening the two
   adjacent D magnets about 0.75 m, and fits four ORBUMPs, two spools, the
   foil, the absorber and the BMA corrector with valve and pump-out port in
   it [johnson_pip2_injection p. 9, p. 10, p. 13]. This is the only worked
   example in the references of the real Booster's injection in less than
   8 m. Note (not in source): the 24 identical 19.758 m periods leave 8.2 m
   of drift per period split into 6 + 1.2 + 2 x 0.5 m, so an 8 m straight
   needs a different cell structure or a superperiod; the PIP-II solution
   breaks the 24-fold symmetry locally, which Seiya's remark that short D
   magnets "must preserve symmetry" [kapin_extraction p. 4] and the
   "perfect periodicity" path of [eldred_shiltsev_sc p. 11] warn against.
9. Tunnel fit. Existing magnet cross section 13 in x 18 in (0.33 m x 0.46 m)
   on girders that also hold the choke, capacitor bank and ion pump, against
   the inner wall [booster_1973/01_p001-053 p. 6, p. 22, p. 31]. New magnets
   with a vacuum chamber, a liner or larger aperture will be larger; compare
   with the available width in `booster_tunnel_and_footprint.md`. The L11
   photo shows the magnets and vacuum parts along the inner wall and the
   aisle along the other [johnson_pip2_injection p. 5]. At L03 the
   extraction pipe rises at 2.5 to 3.3 deg over the downstream D magnet and
   limits its height [kapin_extraction p. 20, p. 26]: a new ring with taller
   magnets must keep the extraction line clear of them.
10. Peak beta. The values to beat: $\beta_x$ = 33.66 m (33.67 m at the F ends),
    $\beta_y$ = 20.46 m, $D$ = 3.19 m [booster_1973/01_p001-053 p. 14];
    33.7 / 20.5 / 3.2 m in the 2020 table [eldred_shiltsev_sc p. 2]; up to
    35 m ($\beta_x$ at S09) in the 2024 model with the L11 insert
    [johnson_pip2_injection p. 18]. PD2 reached 15.1 / 20.3 / 2.5 m in the
    same circumference
    [protondriver2_2002/01_ch01-03_layout_optics p. 13]. The large $\beta_x$
    at the F magnets is the reason the F magnets need a 4.3 in good-field
    width; the large $\beta_y$ in the long straights is what makes vertical
    extraction cheap (1.1 mrad kick) [booster_1973/03_p098-122 p. 117].
11. Realistic magnet design, 2D cross section and FEA through the ramp. The
    existing magnet is the reference design for a combined-function RCS
    magnet: H-shaped lamination 18 x 13 in, 10 ft long, hyperbolic-like
    tapered poles, full gaps 1.64 in (F) / 2.25 in (D) at the beam,
    24 / 28 turns, 1023 A peak, 0.726 / 0.615 T on orbit, gradient within
    1 % over the good-field width 4.3 / 3.0 in, sextupole built into the
    pole shape and into the 90 shaped end laminations, no beam pipe
    [booster_1973/01_p001-053 p. 11-12, p. 22, p. 32, p. 43],
    [kapin_extraction p. 8]. Section 4.3 gives every cross-section
    dimension to build a 2D model and check it (Note in 4.1: $\mu_0NI/g$ gives
    0.740 / 0.630 T against 0.726 / 0.615 T). PIP-II made 2D maps and 3D
    OPERA models of the standard, short and wide-gap D magnets and found
    50- and 100-unit random errors correctable with the Booster correctors
    [johnson_pip2_injection p. 23]; no field harmonics are printed anywhere.
    The fast-ramped painting magnet study shows the ramp effect a FEA must
    capture: a 1 mm Inconel pipe in a pulse peaking at 0.6 ms gives $\pm$10 % field
    distortion across $\pm$3 cm and delays the field; without a pipe < 1 %
    [johnson_pip2_injection p. 19]. Note (not in source): the main magnets
    ramp in 25 ms at 20 Hz, about 40 times slower, so eddy effects in a
    metal pipe are smaller but not zero; the $\chi$ figure of merit of
    section 10 applies.
12. 2D bird's-eye and 3D mockup. Inputs from the existing machine:
    magnet edges in absolute $s$ (section 3.2, SYNCH and Kapin agree to
    0.01 m); physical magnet 3.048 m long, 0.457 m wide, 0.330 m high, on a
    25 ft girder per F-D pair with choke under F and capacitors under D
    [booster_1973/01_p001-053 p. 20, p. 22], [booster_rookie_book/01_p001-046
    p. 16]; flange-to-flange straights 5.68 / 0.88 m
    [johnson_pip2_injection p. 8]; beam elevation 221.431 m
    [johnson_pip2_injection p. 10]. PIP-II generates its 3D CAD model in site
    coordinates from the MAD-X survey with component "types" and insertion
    points [johnson_pip2_injection p. 6], a workflow a replacement design can
    copy. Note (not in source): physical F-D gap about 0.34 m between magnet
    bodies at the SYNCH centres.
13. Emittance no worse than the PIP-II era Booster; 8e12 at 0.8 GeV. PIP-II
    era values: 16 $\pi$ mm mrad 95 % normalized painted at 0.8 GeV
    (10.259 $\pi$ mm mrad unnormalized) [johnson_pip2_injection p. 11],
    also used for the 8 GeV extraction study [kapin_extraction p. 6]; 2019
    operation: 2.0 $\pi$ $\mu$m rms (12 $\pi$ $\mu$m 95 %) normalized at
    4.5e12 [eldred_shiltsev_sc p. 2], with extracted rms emittance
    $\approx 1.7 + 2.1\,(N_p/7\times10^{12})^4$ $\pi$ mm mrad
    [eldred_shiltsev_sc p. 8]. Apertures of the existing ring: F half gap
    20.8 mm, D 28.6 mm, collimator-limited $A_y$ about 20-25 $\pi$ mm mrad,
    and at extraction the kicked beam already scrapes the F and D magnets
    [kapin_extraction p. 8, p. 20], [eldred_shiltsev_sc p. 10]. Measured
    space-charge tune shift at 400 MeV: 0.65 at 4.6e12, 0.75 at 6.2e12,
    against 0.2-0.4 typical in operating RCSs [eldred_shiltsev_sc p. 9]. For
    tracking, the only working-point data are the 400 MeV scans (section
    5.2.1) and the resonances of short answer 17; no multipole errors are
    given for the existing magnets. Full treatment in
    `space_charge_apertures_and_beam_parameters.md`.
14. $D_x' = 0$ at the injection centre, symmetric 4-bump chicane, painting,
    BTL matching. In the existing lattice every long straight has
    $D' = 0$ at its centre by mirror symmetry but $D \neq 0$: 1.84 m
    (SYNCH), 2.18 to 2.2 m at the L11 foil in the PIP-II models
    [booster_1973/01_p001-053 p. 14], [johnson_pip2_injection p. 8],
    [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60]. The
    PIP-II chicane is a symmetric 4-magnet vertical ORBUMP bump of 97 mm in
    the 6.82 m L11; painting uses eight separate magnets in the
    neighbouring straights placed at large $\beta_x$ (short straights,
    32 to 35 m) for horizontal and large $\beta_y$ (long straights, 20 m)
    for vertical painting [johnson_pip2_injection p. 8-10, p. 18]. The BTL
    is matched to $\beta_x$ = 3.24 m, $\beta_y$ = 10.7 m at the foil (the
    ring values times $(\epsilon_L/\epsilon_B)^{1/3}$ = 0.525) with eight
    quadrupoles and six correctors at the end of the BTL, and with zero
    dispersion in the BTL at the foil although the ring has 2.2 m there
    [johnson_pip2_injection p. 11, p. 12, p. 14]. Details in
    `existing_booster_rf_injection_extraction.md` and
    `injection_straight_and_h_minus_injection.md`.
15. Sextupoles and chromaticity. Existing practice: part of the sextupole is
    in the pole shape and the shaped ends; separate sextupoles in the odd
    short straights ($\beta_x$ 33.7 m, $\beta_y$ 5.3 m, $D$ 3.19 m) for the
    horizontal and in L4, L10, L18 ($\beta_y$ 20 m, $\beta_x$ 6.1 m, $D$
    1.84 m) for the vertical chromaticity; harmonic sextupoles against the
    third-order resonance at 6.667; all ramped
    [booster_1973/01_p001-053 p. 11, p. 14], [booster_rookie_book/02_p047-086
    p. 52-53], [eldred_shiltsev_sc p. 2]. The machine is run at
    $Q'$ = $-4$ / $-16$ at injection, not zero; losses grow as about
    $Q'^{1.9}$, and a lower limit on $|Q'|$ comes from coherent stability
    [eldred_shiltsev_sc p. 5]. Note (not in source): requirement 15 asks
    for zero chromaticity; the Booster experience says that at high
    intensity some chromaticity may be needed for coherent stability, which
    the replacement must then handle with a damper or accept. The natural
    chromaticity of the existing lattice is not in any source; compute it
    from the MAD-X block of section 3.5.
16. Extraction kicker and septum without high-field losses. The existing
    vertical extraction (kickers in L02, Lambertson septum in L03, about
    90 to 102 deg of vertical phase, $\beta_y \approx$ 20 m in the long
    straights) loses beam on the F and D gradient magnets just upstream of
    the septum, 8.06 % / 2.90 % in the nominal-kick model with the PIP-II
    beam; clearing it needs half gaps 5 mm (F) and 5 to 6 mm (D) larger,
    and the septum bottom must sit 9 to 13 mm above the axis with a 2 to
    3 mm safety gap [kapin_extraction p. 12-20]. Consequence for a new
    lattice: the aperture of the magnets between kicker and septum must be
    sized for the kicked trajectory plus the 95 % (or 99 %) beam, not for
    the circulating beam; magnets under the rising extraction line are
    height-limited ($L_{new} \le L_{old} - (h_{new}-H_{old})/\tan\alpha$,
    $\alpha$ = 2.5 deg) [kapin_extraction p. 20]. Kicker rise time about
    70 ns requires a 3-of-84-bunch gap [eldred_shiltsev_sc p. 4]. Details
    in `existing_booster_rf_injection_extraction.md` and
    `extraction_and_downstream_requirements.md`.

## Open points and gaps in the references

- No lattice file of the machine as it is now. The SYNCH listing (1970 design)
  is the only element-by-element lattice; the later values of $\gamma_t$
  (5.47, 5.4783) and dispersion (PIP-II Fig. 2.46, Table 2.17) come from
  models that are not described. The lattice file that `booster_simplified.madx`
  expects is missing from the repository. A present-day MAD-X model exists
  (used by PyORBIT and Synergia, being converted to flange-to-flange
  lengths) but only its plots and a few Twiss values are in the references
  [johnson_pip2_injection p. 6, p. 8, p. 11, p. 18]; the 2019 extraction
  model has the SYNCH magnet positions [kapin_extraction p. 11].
- Natural chromaticity of the lattice and of the real magnets is not given;
  the sextupole content of the pole shape and of the shaped ends is described
  only qualitatively [booster_1973/01_p001-053 p. 11]. Only the operating
  chromaticity over the cycle is measured ($-4$ / $-16$ at injection,
  positive after transition) [eldred_shiltsev_sc p. 3, p. 5].
- No field-harmonic (multipole) tables, no fringe-field integrals (only
  effective lengths), no tolerance budget for the gradient magnets.
- Meaning of the SYNCH parameter "200.", of the footer "XRMS", and of the
  "Circumference Factor 1.7 meters" in Table A-1 is not explained
  [booster_1973/01_p001-053 p. 7, p. 14].
- Measured magnet data (Table B-II) and the SYNCH design differ (2.917 m
  versus 2.890 m, 41.2 m versus 40.8 m for F); a model built from Table B-II
  does not give the nominal tunes (section 3.6). How the machine reaches
  6.7 / 6.8 (trim quadrupole settings) is not documented.
- Physical positions of flanges, bellows and end frames along the period are
  not given; the only flange-to-flange lengths are the long straight
  (5.6804 m [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54],
  5.68 m [johnson_pip2_injection p. 8]), the short straight (0.88 m
  [johnson_pip2_injection p. 8], "~0.9 m" in the CDR) and the new L11
  (6.82 m [johnson_pip2_injection p. 10]). The 0.16 m difference between
  "physical magnet end" and "flange" lengths is inferred, not stated.
- The 2024 L11 insert: exact length of the short D magnets (0.75 m shorter
  as written; "~2.1 m" on a schematic), their field and gradient, and the
  optics change in the neighbouring periods are not printed; the positions
  of VPMG11U and VPMG11D, where $\beta_x$ = 16.8 to 17.5 m and $\beta_y$ =
  12.6 to 13.1 m, are not given [johnson_pip2_injection p. 9, p. 10, p. 18].
- Units of the 50- and 100-unit random field errors of the new D magnets
  are not defined [johnson_pip2_injection p. 23].
- Disagreements kept unresolved: F/D vertical apertures in PD2 (swapped);
  turbo roughing pressure 5e-6 versus 5e-5 Torr; sextupole strength 9.15
  versus 15 kG/m; skew quad 79 G versus 24 G; corrector dipole 3000 G cm
  (1973) versus 9 kG cm (PIP-II, present); harmonic sextupole locations (L6
  versus L8); circumference printed as $2\pi\times74.47$ m in the Rookie
  Book; 96 deg per cell (Rookie Book and [eldred_shiltsev_sc p. 2]) versus
  100.5 deg (SYNCH) and 101.88 deg vertical ([kapin_extraction p. 22]);
  straights 6.0 / 1.2 m (model) versus 5.68 / 0.88 m (flange to flange)
  [johnson_pip2_injection p. 5, p. 8]; $\beta_y$ at the L11 foil 19 m,
  20.3 m and 20.03 m in the same talk [johnson_pip2_injection p. 8, p. 11];
  existence of a $\gamma_t$-jump system (12 gamma-T quads in 1998 versus
  "no dedicated $\gamma_t$-jump system" in 2020)
  [booster_rookie_book/02_p047-086 p. 47], [eldred_shiltsev_sc p. 2];
  octupoles dc (1998) versus varying over the cycle (2020); D magnet gap
  "2.24 in" (Pellico, quoted) versus 2.25 in [kapin_extraction p. 4];
  septum bottom 15 mm (1973), about 10 mm (Rookie Books) and 12 mm (2008
  drawing) above the axis [kapin_extraction p. 22, p. 23, p. 26]; Kapin's
  $s$ labels 48.40 m and 25.84 m that do not fit the geometry
  [kapin_extraction p. 11]; ring numbering drawn counterclockwise
  [booster_rookie_book/01_p001-046 p. 5], [eldred_shiltsev_sc p. 1] and
  clockwise [johnson_pip2_injection p. 5].
- The PIP-II proposal to shorten the gradient magnets by about 30 % does not
  say how their bending and focusing would be restored
  [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 179]; nor does
  the 2024 talk for its 0.75 m shorter D magnets [johnson_pip2_injection
  p. 9].
- The extraction aperture study assumes the circulating beam exactly on the
  axis and models 4 kickers scaled to 5 [kapin_extraction p. 9, p. 10]; it
  gives no orbit-error allowance beyond the 2 to 3 mm safety gap.
- The MAD-X translation in section 3.5 has not been run in MAD-X; an
  independent matrix calculation checked its optics, and its syntax was
  checked against the MAD-X User's Guide 5.08.01 and the Primer. Points the
  manual pages leave open and that only a run can settle: whether `ALFA` is
  computed from `DX` or from $\beta_0\,$`DX`; whether a sequence expanded
  from a `LINE` is accepted by `MAKETHIN`; how MAD-X reacts to the row of
  `*` and to `: =` in `booster_simplified.madx`. The Primer and the manual
  disagree on the default `BEAM` particle and on the default meaning of the
  `RBEND` length (section 3.5).
