---
topic: vacuum_chambers_and_component_spacing
scope: Longitudinal space between components and what fills it (spacing rules, coil end overhang, flanges, bellows, BPMs, valves, pumps, correctors, collimators, kickers) and vacuum chamber options for rapid-cycling magnets with their eddy-current and impedance consequences.
sources: [protondriver2_2002/01_ch01-03_layout_optics, protondriver2_2002/03_ch05_technical_systems, protondriver2_2002/04_ch06-12_loss_injection_civil, protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump, protondriver2_2002/06_ch17-21_mi_magnets_systems, nagaitsev_lebdev_rcs, padidar_lattice_optimization, wei_ring_design/01_p001-028, wei_ring_design/02_p026-050, jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies, jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport, jparc_tdr/10_sec3.3_mr_components, jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout, jparc_tdr/12_ch10a_parameter_list, jparc_tdr/13_ch10b_parameter_list, booster_1973/01_p001-053, booster_1973/02_p054-097, booster_rookie_book/01_p001-046, booster_rookie_book/02_p047-086, bar_rf_booster_tunnel, pip2_cdr/01_ch1-2.1_goals_linac, pip2_cdr/02_sec2.2-2.3_transport_booster_modifications, pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems, tang_ring_design, eldred_valishev_rcs, chou_rcs, teng_transition_design, gupta_transition_design]
updated: 2026-12-08
---

# Vacuum chambers and component spacing

## What this page covers

This page collects what the references say about the longitudinal space
between ring elements and what must fit in it:

- stated minimum spacing rules between magnets, with their reasons;
- the drift lengths actually used in real machines and in detailed designs;
- the difference between magnetic length, iron (core) length, coil length and
  flange-to-flange length, i.e. coil end overhang and fringe-field extension;
- the lengths of the small components that sit in the drifts: flanges,
  bellows, beam position monitors (BPMs), gate valves, pumps, correctors,
  sextupoles, collimators, kicker modules, septa, bump magnets, RF cavities;
- vacuum chamber options for rapid-cycling magnets (no chamber with the
  magnet in vacuum, thin metal chamber, ceramic chamber with RF shield) with
  the eddy-current, heating, mechanical and impedance consequences, and the
  aperture stack-up;
- pumping, pressure and vacuum sectors.

It serves requirement 4 of `master_prompt.txt` ("reasonable minimum spacing
between components, to allow for flanges etc.").

Neighbouring pages (material there is only summarized here):

- `magnets_rapid_cycling.md`: magnet design, laminations, eddy currents in
  coils and cores, field quality, coil design.
- `instabilities_and_impedance.md`: impedance budgets and instability
  thresholds in full.
- `existing_booster_lattice_and_magnets.md`: the existing Booster period and
  gradient magnets in full.
- `rf_acceleration_and_ramp.md`: RF cavities, voltage, how many are needed.
- `collimation_and_beam_loss.md`: collimation system design.
- `injection_straight_and_h_minus_injection.md`: injection insert in full.
- `extraction_and_downstream_requirements.md`: extraction kickers and septa.
- `booster_tunnel_and_footprint.md`: transverse sizes, tunnel and aisle.
- `space_charge_apertures_and_beam_parameters.md`: beam size and aperture.
- `reference_lattices.md`, `lattice_design_principles.md`,
  `transition_free_lattices.md`: full lattice descriptions.

## Conventions and notation

- Lengths in m unless stated; mm where the source gives mm. Inch values are
  converted with 1 in = 25.4 mm (conversions are marked as notes).
- **Magnetic length** $L_{mag}$: the hard-edge length used in the optics code
  ($\int B\,dl / B_0$). **Core (iron) length** $L_{iron}$: length of the
  lamination stack or yoke. **Coil overall length**: iron plus the coil ends
  that stick out. **Flange-to-flange length**: the vacuum envelope of one
  device, from the sealing face of one flange to the other.
- **Gap** or **drift** between two elements: unless stated, the distance
  between the ends of the magnetic lengths (this is what a MAD-X drift is).
  Where a source gives the free length between physical ends (iron, coil or
  flange), the table says so. Because the fringe field extends beyond the
  iron and the coil ends extend further, the physical free space is shorter
  than the magnetic drift.
- **Pole-opening diameter**: for a quadrupole, the bore (inscribed circle)
  diameter; for a dipole, the source (Wei) does not say; the full gap is the
  natural reading.
- Pressures: 1 Pa = 7.50e-3 Torr; 1 Torr = 133.3 Pa.
- Eddy-current equations from Nagaitsev and Lebedev are in Gaussian units
  (conductivity in s$^{-1}$, $c$ explicit), as printed. Where I evaluate them
  I use the SI form $dP/dz = \pi\sigma d a^3\omega^2 B_{AC}^2$ (σ in S/m, B
  in T), which I checked reproduces the printed 10 W/m (see the eddy section).
- Ramp: $B(t) = B_{DC} - B_{AC}\cos(\omega t)$, $\omega = 2\pi f_{rep}$ for a
  resonant (biased sinusoidal) supply; $B_{AC} = (B_{max} - B_{min})/2$.
- Origins: `[<slug> p. N]` with N the PDF page. "Read from figure, approx."
  marks figure readings. "Note (not in source):" marks my own arithmetic.

### Machines referred to on this page

| machine / design | kinetic energy | circumference | rep. rate | lattice | origin |
|---|---|---|---|---|---|
| Fermilab Booster (1973 design) | 0.2 to 8 GeV | 474.2 m (24 periods of 19.76 m) | 15 Hz | combined function, FOFDOOD | [booster_1973/01_p001-053 p. 3, 10, 14] |
| Fermilab Booster (PIP-II era) | 0.8 to 8 GeV | 474.2 m | 15 Hz now, 20 Hz for PIP-II | same | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54, 73, 77] |
| Proton Driver 2 (PD2) RCS | 0.6 to 8 GeV | 474.2 m | 15 Hz | separated function doublet, transition free | [protondriver2_2002/01_ch01-03_layout_optics p. 8, 14, 25] |
| Nagaitsev-Lebedev RCS | 2 to 8 GeV | 553.2 m | 10 Hz | FODO with correctors, transition free | [nagaitsev_lebdev_rcs p. 3] |
| Eldred-Valishev RCS | 1 to 11 GeV | 600 m | 15 Hz | 8 superperiods | [eldred_valishev_rcs p. 15, 19] |
| Padidar optimized RCS | about 1 to 8 GeV | 637.05 m | not given | 12 DBA-type cells | [padidar_lattice_optimization p. 3, 9] |
| Chou RCS | 2 to 8 GeV | 505.294 m | not given | doublet, 48 cells | [chou_rcs p. 1, 2] |
| J-PARC RCS | 0.4 to 3 GeV | 348.333 m | 25 Hz | 3 superperiods | [jparc_tdr/12_ch10a_parameter_list p. 738] |
| J-PARC MR | 3 to 50 GeV | 1567.5 m | 0.3 Hz | imaginary $\gamma_t$ | [jparc_tdr/13_ch10b_parameter_list p. 766] |
| SNS accumulator ring | 1 GeV (fixed field) | 248 m | not ramped | 4 superperiods | [wei_ring_design/01_p001-028 p. 5, 6] |
| NAL main ring example (Teng) | 400 GeV | 6207.83 m | not given | FODO with π-straights | [teng_transition_design p. 12-14] |
| KAON example (Gupta) | 30 GeV | R = 131.6 m | not given | modulated drifts | [gupta_transition_design p. 2-3] |

Note (not in source): Gupta's $2\pi \times 131.6 = 826.9$ m.

## Short answers for the designer

1. There is no single spacing rule in the references. The stated minimum
   gaps between magnetic lengths range from 0.2 m (any pair, Padidar) to
   0.47 m (quadrupole to quadrupole in a doublet) and 0.85 m (quadrupole to
   dipole) in PD2. PD2 is a 474.2 m, 0.6 to 8 GeV, 15 Hz Booster replacement
   study, the closest analog to the present task, and its rule is "fabrication
   of magnet ends and bellows" [protondriver2_2002/01_ch01-03_layout_optics p. 24, 26].
2. Padidar uses at least 0.2 m between magnetic elements "for copper coil
   winding and vacuum flanges"; an expert starting lattice with 0.1 m gaps was
   counted infeasible [padidar_lattice_optimization p. 4, 8, 10]. Take 0.2 m
   as an absolute floor, not a working value: it holds no BPM, corrector,
   pump or valve.
3. Magnetic interference rule: the iron-to-iron distance between adjacent
   magnets is usually at least the diameter of the pole opening
   [wei_ring_design/01_p001-028 p. 22]. Large apertures make interference
   worse [tang_ring_design p. 8].
4. Coil ends and fringe fields: physical length exceeds magnetic length by
   0.05 to 0.30 m per end in the sources (Booster 0.05 to 0.08 m, J-PARC
   transport magnets 0.14 to 0.23 m, PD2 dipole coil 0.30 m); vacuum ducts
   through magnets are 0.15 to 0.29 m longer per end than the core (see the
   overhang table). Always check whether a spacing is magnetic or physical.
5. Quadrupole to quadrupole used: 0.47 m (PD2 rule) [protondriver2_2002/01_ch01-03_layout_optics p. 24];
   0.50 m (Chou) [chou_rcs p. 2]; 1.199 m free between iron ends with BPM and
   correctors (J-PARC RCS arc) [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 605].
6. Quadrupole to dipole used: 0.85 m minimum (PD2) [protondriver2_2002/01_ch01-03_layout_optics p. 24];
   0.70 m (Nagaitsev, bellows and pump cross) [nagaitsev_lebdev_rcs p. 5, 8];
   1.175 m (Chou) [chou_rcs p. 2]; 1.125 to 1.825 m free (J-PARC RCS arc) [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 605];
   0.32 m (pumping port) and 0.47 m (steering plus BPM) on the two sides of
   each J-PARC MR bend [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 611].
7. Magnet to corrector: Nagaitsev uses quad, 0.20 m drift, 0.20 m corrector,
   0.30 m drift, dipole [nagaitsev_lebdev_rcs p. 5]. PD2 trim quads sit 0.19 m
   from the main quads [protondriver2_2002/01_ch01-03_layout_optics p. 25].
   J-PARC MR puts the 0.2 m steering magnet directly beside each quad with
   the BPM inside the steering gap [jparc_tdr/10_sec3.3_mr_components p. 531, 569].
8. Magnet to RF cavity: no source states a rule. The Booster fits two 2.35 m
   cavities, a BPM and a corrector package in a 5.68 m flange-to-flange
   long straight [bar_rf_booster_tunnel p. 5, 6; pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54; booster_rookie_book/02_p047-086 p. 82].
   PD2 requires at least 7.05 m between quads for three 2.35 m cavities, i.e.
   no margin, and notes there is no room for correctors in RF cells
   [protondriver2_2002/01_ch01-03_layout_optics p. 24, 35].
9. Component lengths (along the beam, see the full table): bellows 0.14 to
   0.20 m; BPM 0.15 to 0.38 m; gate valve 0.45 to 0.505 m; ion pump with
   bellows 0.2 to 0.45 m; corrector 0.1 to 0.2 m core, 0.6 m for the nested
   Booster package; sextupole 0.25 to 0.7 m; collimator assembly 0.6 to 2.3 m
   with bellows; kicker module 0.28 to 1.2 m.
10. J-PARC RCS puts one 380 mm BPM at every quadrupole with the correction
    magnet; bellows on one side only [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 603].
    Note (not in source): BPM 0.38 + bellows 0.20 + ion pump with bellows
    0.45 = 1.03 m, close to the smallest J-PARC arc free length (1.125 m).
11. Existing Booster (combined function): 0.5 m between F and D magnets holds
    the high-vacuum pump connection; the 1.2 m short straight holds BPM,
    corrector package, gate valve and turbo pump port; the 6 m long straight
    holds RF, injection or extraction plus BPM and corrector package
    [booster_1973/01_p001-053 p. 10; booster_1973/02_p054-097 p. 63-66; booster_rookie_book/02_p047-086 p. 78-83].
12. Ion pumps: one per magnet pair (Booster, 600 l/s) [booster_1973/02_p054-097 p. 63];
    0.8 m³/s every 10 to 15 m (J-PARC RCS) [jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 483];
    4 per long dipole, 2 per short dipole, 1 per quad (PD2, 800 l/s, canned
    magnets) [protondriver2_2002/03_ch05_technical_systems p. 78-79].
13. Gate valves: 8 sectors (Booster) [booster_1973/02_p054-097 p. 63], 6 sectors
    or 10 gate valves (J-PARC RCS) [jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 483; jparc_tdr/13_ch10b_parameter_list p. 763].
    Put valves at every junction with injection, dump and extraction lines and
    around the foil and collimators [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 603].
14. Pressure: below 2e-6 Torr gas scattering is not significant; the Booster
    was designed for 5e-7 Torr and runs at 1e-7 Torr
    [booster_1973/02_p054-097 p. 61; booster_rookie_book/02_p047-086 p. 60]. PD2
    asks < 2e-7 Torr [protondriver2_2002/03_ch05_technical_systems p. 78], Nagaitsev ≤ 1e-7 Torr [nagaitsev_lebdev_rcs p. 8].
15. Three chamber families exist for rapid-cycling magnets: (a) no chamber,
    the magnet is inside the vacuum (Booster, PD2); (b) thin metal chamber
    (stainless 0.7 mm at 10 Hz in Nagaitsev; Inconel 718 0.45 mm at 15 Hz in
    Eldred); (c) ceramic chamber with RF-shield stripes closed by capacitors
    and TiN coating (J-PARC RCS at 25 Hz, ISIS, SNS, CSNS)
    [wei_ring_design/01_p001-028 p. 23; tang_ring_design p. 20].
16. In a 15 Hz magnet a continuous metal chamber would be limited by eddy
    currents to about 0.005 in (0.13 mm) wall [booster_1973/02_p054-097 p. 61-62].
    J-PARC rejected a 0.1 mm Ti chamber of 200 mm diameter at 25 Hz: field
    error about 1e-3 and at least 1 kW/m loss [jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 479].
17. Thin-metal heating per unit length is $dP/dz = \pi\sigma d a^3\omega^2B_{AC}^2/c^2$ (Gaussian):
    quadratic in ramp frequency and field swing, cubic in radius
    [nagaitsev_lebdev_rcs p. 7]. At 10 Hz, 22 mm radius, 0.7 mm 316LN: about
    10 W/m and 15 °C rise without forced cooling [nagaitsev_lebdev_rcs p. 7].
    Note (not in source): the same chamber at 20 Hz with a 0.8 to 8 GeV swing
    gives about 64 W/m (Nagaitsev bend radius) to about 165 W/m (1.4 T
    dipoles); see the consequences section.
18. Product rule: $Z_\perp \cdot dP/dz = (Z_0/4\pi)(\omega_{ramp}^2/\omega)B_{AC}^2$,
    independent of chamber radius, thickness and material: lowering eddy
    heating raises the resistive-wall impedance by the same factor
    [nagaitsev_lebdev_rcs p. 8-9].
19. Stainless walls below 0.5 mm put long-term mechanical integrity at risk
    [nagaitsev_lebdev_rcs p. 7]; Inconel 718 is stronger (180 against 80 ksi)
    and more resistive (125 against 73 µΩ cm), and a 10 x 15 cm elliptical
    Inconel pipe with 0.20 mm wall plus 0.46 mm spiral supports was found
    possible [eldred_valishev_rcs p. 16].
20. Eddy figure of merit for an Inconel pipe: $\chi = \max(\beta_x,\beta_y)/\rho^2 \le 0.012$ m$^{-1}$
    keeps the pipe below about 20 K rise without forced air at 15 Hz
    [eldred_valishev_rcs p. 16-17]. Booster lattice 0.017, J-PARC RCS 0.22.
21. Ceramic chambers remove the eddy limit but cost aperture: J-PARC dipole
    duct 187 mm inside in a 210 mm gap, 13 mm per side in the quads; SNS
    168 mm inside in a 198 mm gap [jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 479-480; wei_ring_design/01_p001-028 p. 11].
    Pole overhang grows with gap, so a thicker chamber makes the magnet wider
    [protondriver2_2002/03_ch05_technical_systems p. 66].
22. Laminated poles seen directly by the beam (no chamber) have much larger
    transverse impedance than a stainless pipe above about 10 to 50 MHz
    [nagaitsev_lebdev_rcs p. 9]; PD2 adds a perforated metal liner between
    beam and laminations [protondriver2_2002/01_ch01-03_layout_optics p. 7-8].
23. Bellows, valves, ports and steps in the drifts are broadband impedance
    sources; screen bellows (J-PARC MR: 61 Be-Cu fingers), screen ports and
    taper steps [wei_ring_design/02_p026-050 p. 31, 39; jparc_tdr/10_sec3.3_mr_components p. 563; jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 604].
24. J-PARC transport-line rule of thumb: each magnet duct is 0.3 m longer
    than the magnet pole length, bellows take 0.2 m each, and bellows are
    about 30% of the total duct length [jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 506].
25. Collimators need more than their own length: a PD2 secondary collimator
    assembly with bellows takes about 1 m [protondriver2_2002/04_ch06-12_loss_injection_civil p. 89],
    a J-PARC RCS unit 2.3 m with bellows [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 604],
    and MI collimators need about 2.5 m of local shielding including the next
    quadrupole [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 203].

## 1. Lengths of a magnet: magnetic, iron, coil, flange

A lattice file uses magnetic lengths. The space that is free for flanges and
equipment is set by the physical ends: the coil ends, end plates and the
vacuum flange. The sources give the following differences.

### 1.1 Coil end overhang and duct extension (data)

| magnet | magnetic or pole length | physical length | extra per end | gap or bore | origin |
|---|---|---|---|---|---|
| Booster gradient magnet | 2.8896 m in SYNCH model; measured effective 2.916 to 2.942 m | 10 ft = 3.048 m | 0.079 m (SYNCH); 0.053 to 0.066 m (measured) | vertical 1.64 in (F), 2.25 in (D) | [booster_1973/01_p001-053 p. 12, 14, 15, 22] |
| J-PARC 3NBT dipole D16150 | pole 1500 mm | 1960 mm overall | 230 mm | gap 160 mm | [jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 507-511] |
| J-PARC 3NBT quad Q2260 | pole 600 mm | 900 mm | 150 mm | bore 220 mm | same |
| J-PARC 3NBT quad Q26100MIC | pole 1000 mm | 1300 mm | 150 mm | | same |
| J-PARC 3NBT steering S2260 | pole 600 mm | 880 mm | 140 mm | | same |
| J-PARC 3NBT steering S2650MIC | pole 500 mm | 852 mm | 176 mm | | same |
| PD2 long dipole | magnetic 5.646 m (Table 5.3.1); "magnet length" 5.72 m (Table 5.2.1) | coil 6325 mm overall, straight part 5720 mm | 302.5 mm coil beyond straight part | 4 in (101.6 mm) vertical | [protondriver2_2002/03_ch05_technical_systems p. 64-65, 76] |
| PIP-II injection chicane dipole ORBUMP | magnetic 0.5585 m | flange-to-flange 0.69171 m | 0.067 m | | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56] |
| J-PARC RCS dipole | core 2770 mm [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 428] or 3000 mm [jparc_tdr/12_ch10a_parameter_list p. 742] | | see note | gap 210 mm | |
| J-PARC MR dipole | core 5850 mm | chamber 6429 mm (table: 6.41 m) | 290 mm (chamber) | gap 106 mm | [jparc_tdr/10_sec3.3_mr_components p. 561; jparc_tdr/13_ch10b_parameter_list p. 783] |
| J-PARC MR quads | | ducts about 0.42 m longer than the magnet | about 0.21 m (duct) | | [jparc_tdr/13_ch10b_parameter_list p. 783] |
| J-PARC 3NBT, all magnets | pole length | duct = pole + 0.3 m | 0.15 m (duct) | | [jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 506] |

Notes (not in source):
- Booster: (3.048 - 2.8896)/2 = 0.079 m; (3.048 - 2.942)/2 = 0.053 m;
  (3.048 - 2.916)/2 = 0.066 m.
- PD2: (6325 - 5720)/2 = 302.5 mm. The source also prints a coil "end 9.8 in
  [249 mm]" dimension; what it spans is not clear
  [protondriver2_2002/03_ch05_technical_systems p. 65]. The magnetic length
  5.646 m is shorter than the 5.72 m straight part, which I cannot reconcile;
  the two tables disagree.
- PIP-II: (0.69171 - 0.5585)/2 = 0.0666 m per end for coil end and flange.
- J-PARC RCS: 24 dipoles of 15° with ρ about 11.6 m (1.1 T at 12.76 T m)
  give a magnetic length ρθ = 11.6 x 0.2618 = 3.04 m. Against a 2770 mm core
  this is (3.04 - 2.77)/2 = 0.13 m of fringe field per end (0.63 of the
  210 mm gap); against a 3000 mm core it is 0.02 m per end. The two core
  lengths in the TDR conflict.

### 1.2 Fringe field extension

- J-PARC MR dipole: the effective field extends 43 to 57 mm beyond the core at
  each end for a 106 mm gap (depending on end shape: Rogowski or constant-B
  end) [jparc_tdr/10_sec3.3_mr_components p. 526]. Note (not in source): 0.41 to
  0.54 of the gap per end.
- Fringe-field kick relative to the main kick [wei_ring_design/01_p001-028 p. 21-22]:
  $$\frac{\Delta x'_{fr}}{\Delta x'_0} \approx \frac{\epsilon_\perp}{L}\sqrt{\frac{1+0.75\beta'^2}{8}}$$
  with $\epsilon_\perp$ the emittance, $L$ the magnet length and $\beta' = d\beta/ds$.
  SNS: 240π µm emittance, 0.5 m quadrupole, about 5e-4 per end. Important
  for short, large-aperture magnets.
- PD2: the doublet was chosen partly because dipole ends take a large part of
  the drift space [protondriver2_2002/01_ch01-03_layout_optics p. 11]. Dipoles
  are curved with parallel ends [protondriver2_2002/01_ch01-03_layout_optics p. 24].
- The Booster magnets have 90 shaped end laminations at each end to set the
  gradient length, then a 1 in stainless end frame, then "poleless"
  laminations around the coil ends; one end carries a bellows and both ends
  thin disc flanges, welded and reweldable [booster_1973/01_p001-053 p. 22-23].
  Note (not in source): 1 in = 25.4 mm.

### 1.3 Magnetic interference

"The minimum distance between the iron of adjacent magnets is usually chosen
equal to the diameter of the pole opening." Interference changes the
transfer function and adds multipoles; it is not a superposition; it is
important for short large-aperture magnets in moderate-circumference rings;
measurements and modelling are needed and trim coils may be required
[wei_ring_design/01_p001-028 p. 22]. Large apertures raise cost and cause
field interference between magnets [tang_ring_design p. 8].

Note (not in source): pole-opening diameters for scale: PD2 quad pole-tip
inscribed circle 176 mm [protondriver2_2002/03_ch05_technical_systems p. 71];
J-PARC RCS quad bores 290 to 410 mm [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 428-430];
Nagaitsev chamber OD 44 mm [nagaitsev_lebdev_rcs p. 8]. So the rule gives
an iron-to-iron minimum of about 0.05 m (Nagaitsev), 0.18 m (PD2) and
0.29 to 0.41 m (J-PARC RCS).

## 2. Spacing rules stated in the sources

| rule | element pair | measured between | reason given | machine | origin |
|---|---|---|---|---|---|
| ≥ 0.47 m | quad to quad inside a doublet | magnetic lengths | fabrication of magnet ends and bellows | PD2, 474.2 m, 0.6-8 GeV, 15 Hz | [protondriver2_2002/01_ch01-03_layout_optics p. 24, 26] |
| ≥ 0.85 m | quadrupole to dipole | magnetic lengths | same | PD2 | same |
| ≥ 7.05 m | quad to quad, for three 2.35 m RF cavities | | 3 x 2.35 m | PD2 | [protondriver2_2002/01_ch01-03_layout_optics p. 24] |
| ≥ 0.2 m | any consecutive magnetic elements (Q-Q, Q-D, D-Q) | magnetic lengths | copper coil winding and vacuum flanges | Padidar, 637 m, about 1-8 GeV | [padidar_lattice_optimization p. 4, 8] |
| 0.1 m gaps rejected | D-Q and Q-Q in the expert start lattice | magnetic | violates the 0.2 m constraint | Padidar | [padidar_lattice_optimization p. 10] |
| ≥ 1 m per half cell | nonlinear insert | | | Padidar | [padidar_lattice_optimization p. 8] |
| 3 to 3.75 m per half cell | RF space | | | Padidar | [padidar_lattice_optimization p. 8] |
| iron-to-iron ≥ pole-opening diameter | any adjacent magnets | iron | magnetic interference | general (Wei review) | [wei_ring_design/01_p001-028 p. 22] |
| cell length set by magnets plus vacuum ports, bellows, joints, BPMs | FODO cell | | | general | [wei_ring_design/01_p001-028 p. 6] |
| duct = pole + 0.3 m; bellows 0.2 m; monitor duct 0.2 m | transport-line magnets | duct | | J-PARC 3NBT | [jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 506] |
| 0.32 m on one side, 0.47 m on the other side of each bend | bend to neighbour | | pumping port; steering + BPM | J-PARC MR, 1567.5 m, 3-50 GeV | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 611] |
| absorber ≥ 0.5 m | injection absorber in the straight | | 800 MeV H$^-$/H$^0$ waste beam | Booster PIP-II | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 55-56] |
| ≈ 2.5 m local shielding including next quad | collimator to next quadrupole | | 5 kW per secondary | MI (PD2 study) | [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 203] |

Other statements without a number:
- "Longitudinal space quite limited; device lengths may need shortening or
  some components skipped; instrument sizes provisional" (J-PARC RCS)
  [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 603].
- SNS reserves drift spaces at symmetric locations for future pulsed trims
  and special chambers [wei_ring_design/01_p001-028 p. 9]. Doublet and triplet
  cells give vacuum chambers with fewer segments and joints
  [wei_ring_design/01_p001-028 p. 6].
- Dipole correctors preferably at peak β, several BPMs and correctors per
  betatron wavelength; combined-function rings need separate correctors
  [wei_ring_design/01_p001-028 p. 22].
- Tang: reserve drift space for fast trim quadrupoles [tang_ring_design p. 7].
- The MI γt-jump study shows how tight a real ring is: one pulsed-quad
  location needs "shorten BPM by 1 inch or eliminate the bellows", another
  needs the abort kicker moved by 1 m [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 175].

## 3. Spacings used in lattices

### 3.1 Comparison table

All lengths in m. "Magnetic" = between magnetic-length ends in the optics
model. "Free" = between physical magnet ends as drawn.

| machine | pair | length | basis | what it holds | origin |
|---|---|---|---|---|---|
| Booster (474.2 m, 15 Hz) | F to D | 0.5 | magnetic (SYNCH, 2.8896 m magnets) | high-vacuum pump connection | [booster_1973/01_p001-053 p. 10, 14] |
| Booster | F to F (short straight) | 1.2 | magnetic | BPM, corrector package, gate valve and turbo port; γt quads (even), sextupoles (odd) | [booster_1973/01_p001-053 p. 10; booster_1973/02_p054-097 p. 66; booster_rookie_book/02_p047-086 p. 47, 52] |
| Booster | D to D (long straight) | 6.0 | magnetic | RF (2 cavities), injection, extraction, kickers; BPM and corrector package at the downstream end | [booster_1973/01_p001-053 p. 10; booster_rookie_book/02_p047-086 p. 78-83] |
| Booster | long straight | 5.6804 | flange to flange | injection insert at 800 MeV | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54, 56] |
| PD2 (474.2 m, 15 Hz) | QF to QD (doublet) | 0.47 | magnetic | nothing (minimum) | [protondriver2_2002/01_ch01-03_layout_optics p. 24, 25] |
| PD2 | trim quad to main quad | 0.19 | magnetic | | [protondriver2_2002/01_ch01-03_layout_optics p. 25] |
| PD2 | total free length | 222.728 of 474.2 | magnetic | everything else | [protondriver2_2002/01_ch01-03_layout_optics p. 27] |
| Nagaitsev (553.2 m, 10 Hz) | qF to corrector | 0.20 | magnetic | | [nagaitsev_lebdev_rcs p. 5] |
| Nagaitsev | corrector to dipole | 0.30 | magnetic | | same |
| Nagaitsev | dipole to quad | 0.70 | magnetic | bellows, pumping cross with gauges, valve, ion pump (Fig. 3) | [nagaitsev_lebdev_rcs p. 5, 8] |
| Nagaitsev | injection drift Q4-Q5 | 10.43 | | injection | [nagaitsev_lebdev_rcs p. 15-16] |
| J-PARC RCS (348.3 m, 25 Hz) | QFN to BM | 1.125 | free (as drawn) | BPM, corrector, bellows, pumps | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 605] |
| J-PARC RCS | BM to QFN, BM to QDN | 1.625 | free | | same |
| J-PARC RCS | QDN to BM | 1.825 | free | | same |
| J-PARC RCS | QDX to QFX | 1.199 | free | | same |
| J-PARC RCS | QDN to QDX (missing bend) | 3.2295 | free | profile monitors, tune meter, WCM, 3 RF-feedback BPMs, momentum collimator | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 604-605] |
| J-PARC RCS | injection straight gaps | 0.999, 3.949, 5.299, 6.071, 6.499, 9.199 | free | injection devices | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 605] |
| J-PARC MR (1567.5 m) | bend side A / side B | 0.32 / 0.47 | | pumping port / steering + BPM | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 611] |
| J-PARC MR injection | kicker row to QDT | 0.2 m steering between them | | | [jparc_tdr/10_sec3.3_mr_components p. 544] |
| Padidar (637 m) | Q1-Q2, Q8-Q9 | 0.15 | magnetic, read from figure, approx. | | [padidar_lattice_optimization p. 16] |
| Padidar | Q3-Q4 / Q5-Q6 | 0.23 / 0.45 | same | | same |
| Padidar | Q4-D1 / D1-Q5 / Q7-D2 / D2-Q8 | 0.90 / 1.05 / 0.83 / 0.75 | same | | same |
| Padidar | Q2-Q3 / Q6-Q7 | 0.98 / 0.90 | same | | same |
| Chou (505.3 m) | between quads ("mini") | 0.50 x 48 | not stated | | [chou_rcs p. 2] |
| Chou | each side of each dipole | 1.17548 x 48 | not stated | | same |
| Chou | long (missing dipole) | 7.55096 x 24 | not stated | RF, injection, extraction, collimators, sextupoles, correctors, diagnostics | same |
| Eldred (600 m, 15 Hz) | straight insertions per superperiod | 6.5, 2 x 4.4, 2 x 2.4, 2 x 1.3 | Table 5 | | [eldred_valishev_rcs p. 19] |
| Eldred integrable test lattice | B to Q, Q to Q | about 0.3 to 0.6 | read from figure, approx. | | [eldred_valishev_rcs p. 20] |
| Teng example (400 GeV) | dipole to dipole / quad to dipole | 0.3048 / 2.1082 | magnetic | | [teng_transition_design p. 13] |
| Gupta example (30 GeV) | shortest drift | 1.55 (others 2.34, 4.64, 5.63) | magnetic | long drifts for RF, injection, extraction | [gupta_transition_design p. 3] |
| Booster PIP-II injection insert | drifts between chicane magnets | 0.022 to 1.01 | flange to flange | | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56] |
| PIP-II MEBT (linac) | per period | 0.65 (0.48 in section 0) | flange to flange free space | | [pip2_cdr/01_ch1-2.1_goals_linac p. 17] |

Notes (not in source):
- Booster period check: 2 x (0.6 + 2.8896 + 0.5 + 2.8896) + 6.0 = 19.758 m;
  x 24 = 474.2 m. With the physical 3.048 m length, the physical F-D gap is
  0.5 - (3.048 - 2.8896) = 0.342 m, the short straight 1.042 m, the long
  straight 5.842 m. The PIP-II flange-to-flange 5.6804 m is 0.16 m shorter
  than 5.842 m, i.e. about 0.08 m per end for the end cover, disc flange and
  bellows beyond the 10 ft magnet length. The Rookie Book cell budget leaves
  about 0.96 m for the two F-D gaps [booster_rookie_book/01_p001-046 p. 3, 20].
- PD2 arc cell with a long dipole: 10.777 - 1.262 - 1.126 - 0.47 - 5.646 =
  2.273 m for the two quad-dipole gaps, 1.137 m each if split equally (the
  source does not give the split); with a short dipole 6.731 m; straight
  cell 7.919 m between doublets, from which the trims take 2 x 0.2 m.
- Nagaitsev cell: 2 x (65.9 + 20 + 20 + 30 + 213.216 + 70) = 838.232 cm,
  as printed.
- Chou cell with dipole: 2 x 1.238 + 0.50 + 5.2 + 2 x 1.17548 = 10.527 m;
  without dipole: 2 x 1.238 + 0.50 + 7.55096 = 10.527 m. So the 0.50 m is the
  doublet gap and the 1.175 m gaps are between dipole and quad.
- J-PARC arc "difference" column (centre-to-centre minus free length) is 1825
  mm for every Q-BM pair, 560 mm for QDX-QFX and 660 mm for QDN-QDX. These
  are the sums of the half-lengths as drawn; they do not match the core
  lengths (dipole 2770 or 3000 mm, quads 500 to 900 mm), so the drawn magnet
  lengths are neither clearly core nor magnetic lengths. Use the free lengths
  as approximate physical gaps.
- Padidar gaps are read from a figure; the optimizer settled well above the
  0.2 m floor for every Q-D gap (0.75 to 1.05 m) and near it only between
  doublet quads (0.15 to 0.23 m, i.e. just below the 0.2 m stated minimum,
  within figure-reading accuracy).

### 3.2 Typical drift contents

Existing Booster period, in beam order [booster_1973/01_p001-053 p. 10; booster_1973/02_p054-097 p. 63-66]:

| location | length (magnetic) | contents |
|---|---|---|
| mid-F short straight | 1.2 m | BPM (2 x 5 in aperture ferrite transformer), corrector package (H, V dipole, quad, skew quad), 160 l/s turbo behind a 3 in gate valve, Gamma-T quad (even) or sextupole (odd) |
| F-D gap | 0.5 m | 600 l/s ion pump connection (one per girder) |
| long straight | 6.0 m | RF (two 2.35 to 2.4 m cavities), or injection, extraction kickers, septa; BPM (3 x 3 in) and corrector package at downstream end |

Booster long straights as used today (devices in beam order, schematic, no
lengths) [booster_rookie_book/02_p047-086 p. 78-83]: every long straight ends
with BPM and corrector package just upstream of the next girder; RF longs
hold two cavities (L17 holds one plus a resistive-wall monitor and pickup);
L2 and L12 hold four kickers each plus a bump magnet; L3 and L13 hold a
septum (MP01/MP02), two doglegs, an ion pump and vacuum valves; other longs
hold harmonic sextupoles, octupoles, multiwires, IPM, dampers, toroid.

Additional equipment the PIP-II study lists for the injection long straight,
beyond the chicane, foil and absorber: correction element package 0.6 m;
vacuum bypass and valve 0.45 m; ion pumps 0.2 m; horizontal painting dipole
about 0.2 m; diagnostics and instrumentation about 0.25 m
[pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56]. Note (not in
source): these add up to 1.70 m and do not appear in the 5.68 m budget of
Table 2.15.

Nagaitsev half cell, in beam order: quad, corrector (dipole and sextupole
windings on a 6-pole yoke, 0.2 m), dipole, bellows, pumping cross with ion
gauge, Pirani gauge, right-angle valve and ion pump [nagaitsev_lebdev_rcs p. 5, 8].

J-PARC RCS arc [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 603-604]:
- one BPM (380 mm) at every quadrupole unit together with the correction
  magnet; bellows on one side of each BPM only;
- gate valves (505 mm) at the beginning of the arc and upstream of the last
  bend, at every junction with injection, H0 dump and extraction lines, and
  around the foil and the momentum collimator;
- four ion pumps (450 mm including both bellows) per arc section with a
  period of about 15 m;
- four free sections reserved per arc period (for example octupoles);
- smooth tapers between ducts of different shape.

J-PARC MR: 0.32 m pumping port on one side of each bend; 0.47 m for steering
magnet plus BPM on the other side, with the BPM inside the steering magnet
to save length [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 611]; BPM
centre within 0.5 mm of the quad centre [jparc_tdr/10_sec3.3_mr_components p. 569].

PD2: BPMs, orbit correctors and dampers must fit in the free space; vertical
correctors are 0.2 m steering magnets and horizontal correction uses extra
windings in the dipoles (5 mrad maximum); no room for correctors in RF cells
[protondriver2_2002/01_ch01-03_layout_optics p. 25, 34-35]. Sextupoles (0.3 m)
replace the trim quads nearest the short dipole
[protondriver2_2002/01_ch01-03_layout_optics p. 25].

PIP-II transfer line (not ring, for comparison): space for H correctors after
each F quad, V correctors after each D quad, ion pumps, BPMs, possible
debunchers and collimators; quads 0.20 m; collimators about 1 m
[pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 48].

## 4. Component lengths

All lengths along the beam. Where the length includes bellows or flanges,
the table says so.

| component | length | includes | machine | origin |
|---|---|---|---|---|
| **Flanges** | | | | |
| Booster magnet end flange | thin sheet-metal disc, welded, cut and rewelded several times; no thickness given | | Booster | [booster_1973/02_p054-097 p. 62-63; booster_1973/01_p001-053 p. 22-23] |
| Booster RF cavity end flange | 0.740 in thick (drawing reading), 11.78 in diameter | | Booster | [bar_rf_booster_tunnel p. 6] |
| MI γt-jump Inconel pipe end flange | 3/16 in Inconel 718 sheet, with SS 316 transition flange | | MI | [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 188] |
| J-PARC RCS flanges | chain-clamp flanges with Helicoflex gaskets; 600 flanges, 300 gaskets; no thickness | | J-PARC RCS | [jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 483-484; jparc_tdr/13_ch10b_parameter_list p. 764] |
| J-PARC MR flanges | Helicoflex-Delta, 130 mm collar, chained clamps; dipole chamber flange 134 mm diameter; remote φ200 square flanges | | J-PARC MR | [jparc_tdr/10_sec3.3_mr_components p. 561; jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 613] |
| **Bellows** | | | | |
| standard bellows | 200 mm | | J-PARC RCS | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 604] |
| bellows (transport line) | 0.2 m, 472 units | | J-PARC 3NBT | [jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 506] |
| bellows | 140 mm; hydro-formed Ti, 181 OD x 157 ID, 6 convolutions, 0.13 mm sheet, 3.2 N/mm, 61 Be-Cu RF fingers 0.2 mm with Inconel springs | RF contact | J-PARC MR | [jparc_tdr/10_sec3.3_mr_components p. 563; jparc_tdr/13_ch10b_parameter_list p. 797-808] |
| test bellows | 245 OD x 200 ID, 7 convolutions, 0.2 mm; Ti 25 N/mm, SS 39 N/mm; length not given | needs inner RF fingers | J-PARC RCS | [jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 479] |
| Booster magnet bellows | one end of each magnet; no length | | Booster | [booster_1973/01_p001-053 p. 22-23] |
| **BPMs** | | | | |
| BPM | 380 mm | bellows on one side only | J-PARC RCS | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 603] |
| beam monitor | 0.330 m (plan label, read approx.) | inside 0.2 m steering core | J-PARC MR | [jparc_tdr/13_ch10b_parameter_list p. 797-808; jparc_tdr/10_sec3.3_mr_components p. 531] |
| stripline BPM | 6 in (0.152 m), 50 Ω, 60° | | Booster now | [booster_rookie_book/02_p047-086 p. 74] |
| ferrite position transformer | "7 1/4" dimension on sketch (units presumably in) | | Booster 1973 | [booster_1973/02_p054-097 p. 70] |
| monitor duct | 0.2 m | | J-PARC 3NBT | [jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 506] |
| diagnostics / instrumentation | about 0.25 m | | Booster PIP-II injection straight | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56] |
| **Valves** | | | | |
| gate valve | 505 mm | | J-PARC RCS | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 603] |
| vacuum bypass and valve | 0.45 m | | Booster PIP-II | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56] |
| gate valves 200, 250, 320 mm bore; fast valve 300 mm flap, 25 ms | body length not given | | J-PARC 3NBT | [jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 506] |
| bellows-sealed gate valves (8 sectors), 3 in turbo valves | length not given | | Booster | [booster_1973/02_p054-097 p. 63-64] |
| **Pumps** | | | | |
| ion pump | 450 mm | both bellows | J-PARC RCS | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 603] |
| ion pump / TMP and roughing port | 0.320 / 0.320 m (plan labels, read approx.) | | J-PARC MR | [jparc_tdr/13_ch10b_parameter_list p. 797-808] |
| pumping port beside each bend | 0.32 m | | J-PARC MR | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 611] |
| ion pumps | 0.2 m | | Booster PIP-II | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56] |
| pumping unit (TMP + ion pump on DN200 ports) | 2200 mm | subsection, bellows, gauge ports | J-PARC 3NBT | [jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 513] |
| **Correctors** | | | | |
| corrector package (dipole + sextupole windings) | 0.20 m effective, 44 mm aperture | | Nagaitsev | [nagaitsev_lebdev_rcs p. 5, 26, 30] |
| skew quad | 0.20 m | | Nagaitsev | [nagaitsev_lebdev_rcs p. 6] |
| vertical corrector | 0.20 m | | PD2 | [protondriver2_2002/01_ch01-03_layout_optics p. 34-35] |
| trim quad | 0.2 m (0.24 m in the alternative lattice) | | PD2 | [protondriver2_2002/01_ch01-03_layout_optics p. 25, 41] |
| steering magnet | 0.2 m core, 170 mm gap, BPM inside | | J-PARC MR | [jparc_tdr/10_sec3.3_mr_components p. 523, 531] |
| correction magnet | 100 mm core, gap 330 / 410 mm | | J-PARC RCS | [jparc_tdr/12_ch10a_parameter_list p. 744] |
| steering S2260 / S2650MIC | pole 0.6 / 0.5 m, overall 0.88 / 0.852 m | | J-PARC 3NBT | [jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 507-511] |
| nested corrector package (H, V dipole, quad, skew quad, air core on 4.5 in pipe) | 0.6 m (PIP-II figure); not given in 1973 report | | Booster | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56; booster_1973/02_p054-097 p. 56-57] |
| **Sextupoles** | | | | |
| sextupole | 0.3 m (0.25 m in the alternative lattice) | | PD2 | [protondriver2_2002/01_ch01-03_layout_optics p. 25, 41] |
| sextupole | 400 mm core | | J-PARC RCS | [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 428] |
| sextupole | 0.7 m, 136 mm aperture | | J-PARC MR | [jparc_tdr/10_sec3.3_mr_components p. 523] |
| **Collimators** | | | | |
| collimator unit | 2300 mm | special bellows | J-PARC RCS | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 604] |
| collimator (outline) | 1600 L x 2500 W x 2200 H mm | | J-PARC RCS | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 606] |
| secondary collimator | Cu, 200 mm deep x 5; 10 t with shield; primary W 1 mm | | J-PARC RCS | [jparc_tdr/12_ch10a_parameter_list p. 750] |
| secondary / supplementary jaws | 0.5 m / 0.3 m | | PD2 ring | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 88] |
| secondary assembly / primary assembly | about 1 m / about 0.6 m | bellows | PD2 ring | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 89] |
| collimator assembly | about 0.6 m | bellows at each end | MI | [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 203] |
| secondary collimator | about 1.5 m effective | | SNS | [wei_ring_design/01_p001-028 p. 13] |
| scraper with shield | 1.0 to 1.1 m long, 1.1 m wide | | J-PARC MR | [jparc_tdr/10_sec3.3_mr_components p. 556-557] |
| transfer-line collimator | about 1 m | | PIP-II line | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 48] |
| **Kickers, septa, bumps** | | | | |
| extraction kicker | 0.6 m effective each, 8 units | | J-PARC RCS | [jparc_tdr/13_ch10b_parameter_list p. 751-754] |
| extraction kicker tank | 5000 L x 2400 W x 2400 H mm, 14 t | | J-PARC RCS | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 606] |
| injection kicker modules | aperture lengths 280 to 440 mm; 7 modules 2.58 m total | | J-PARC MR | [jparc_tdr/10_sec3.3_mr_components p. 543-544] |
| abort / extraction kicker | 800 / 1500 mm aperture length | | J-PARC MR | [jparc_tdr/10_sec3.3_mr_components p. 545-546] |
| extraction kicker | 1 m magnet, 1.2 m insertion, 1.16 m effective; five fit in one drift | | PD2 | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 104, 108] |
| injection kickers | 1 m | | PD2 | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 99] |
| extraction kickers | about 2.8 to 2.9 m each (read from figure, approx.) | | Nagaitsev | [nagaitsev_lebdev_rcs p. 23] |
| extraction septum | 4 m magnet, 4.4 m insertion | | PD2 | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 108] |
| injection septum | 2 m | | PD2 | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 99] |
| orbit bumps | 0.25 m magnet, 1 m insertion for 2 magnets | | PD2 | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 108] |
| extraction septa | 0.9, 1.0, 1.0 m | | J-PARC RCS | [jparc_tdr/13_ch10b_parameter_list p. 751-754] |
| injection bumps / septum | 0.5, 0.8, 0.3 m / 1.5 m | | J-PARC RCS | [jparc_tdr/12_ch10a_parameter_list p. 747-749] |
| Lambertson | 2.85 m | | Nagaitsev | [nagaitsev_lebdev_rcs p. 24] |
| chicane dipole ORBUMP | 0.69171 m flange to flange (0.5585 m magnetic) | flanges | Booster PIP-II | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56] |
| foil changer | 0.3047 m | | Booster PIP-II | same |
| injection absorber | 0.5 m (≥ 0.5 m at 800 MeV) | | Booster PIP-II | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 55-56] |
| **RF cavities** | | | | |
| Booster cavity | 2.35 m flange to flange (drawing 92.70 in) | flanges | Booster | [bar_rf_booster_tunnel p. 5, 6] |
| Booster cavity (1973) | 7 ft 9 in | | Booster | [booster_1973/02_p054-097 p. 89] |
| J-PARC RCS MA cavity | 1.966 m (Table 3.4.1.2); 2000 mm outline; "500 mm" in Sec. 4.2.2 | | J-PARC RCS | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 581, 603, 606] |

Notes (not in source): 0.740 in = 18.8 mm; 92.70 in = 2.355 m; 7 ft 9 in =
2.362 m; 3/16 in = 4.8 mm; the Booster corrector quad effective length from
220 G integrated gradient at 8.9 G/cm is 220/8.9 = 24.7 cm
[booster_1973/02_p054-097 p. 55].

## 5. Vacuum chamber options for rapid-cycling magnets

### 5.1 The problem

In a ramped magnet the chamber must (1) limit eddy-current heating, (2) not
delay or distort the field inside, (3) carry the image current so that the
impedance is low. Conventional choices are a metal pipe (stainless or
aluminium) or the pole faces themselves (FNAL Booster). RCS chambers need an
RF shield that has high impedance for eddy currents and low impedance for
the image current [wei_ring_design/01_p001-028 p. 23]. The chamber also limits
residual-gas scattering and H$^-$ stripping and must avoid ion-induced
pressure runaway [wei_ring_design/01_p001-028 p. 23].

Eddy-current relations (symbols: $a$ chamber radius, $d$ wall thickness, σ
conductivity, $\rho_r$ resistivity, $\omega_{ramp}$ angular ramp frequency,
$B_{AC}$ field swing amplitude, $g$ dipole gap, $\dot B$ ramp rate):

- Field error inside a round chamber in a dipole, Gaussian units
  [nagaitsev_lebdev_rcs p. 6]:
  $$\Delta B_y(0,y) = iB_{AC}\left(1+\frac{\pi^2}{12}+\frac{\pi^4}{240}\frac{y^2}{a^2}\right)\frac{a d}{\delta^2},\qquad \delta = \frac{c}{\sqrt{2\pi\sigma\omega_{ramp}}}\ll a$$
  The error is 90° out of phase with the AC field. The "1" term comes from
  the eddy current driven by the bending field, the others from its images in
  the poles. The $y^2$ term is a sextupole
  $$S(t) = B_{AC}\frac{\pi^4}{120}\frac{d}{a\delta^2}\sin(\omega_{ramp}t).$$
- Sextupole from eddy currents in a wide chamber in a dipole, SI
  [wei_ring_design/01_p001-028 p. 21]:
  $$\frac{\partial^2B_y}{\partial x^2} = \frac{\mu_0}{\rho_r}\frac{d}{g}\dot B,$$
  linear in the ramp rate.
- Ohmic power per unit length in a resistive loop of width $w$ and height $h$
  (Henderson, quoted by Wei) [wei_ring_design/01_p001-028 p. 23]:
  $$\frac{dP}{ds} = \frac{\dot B^2 w^2 h d}{2\rho_r};$$
  for a round pipe of radius $b$ the average power scales with repetition
  rate, (field amplitude)$^2$, $b^3$ and $d/\rho_r$.
- Ohmic power per unit length, round chamber, Gaussian [nagaitsev_lebdev_rcs p. 7]:
  $$\frac{dP}{dz} = \frac{\pi\sigma d a^3\omega_{ramp}^2}{c^2}B_{AC}^2.$$
  Note (not in source): in SI, $dP/dz = \pi\sigma d a^3\omega^2B_{AC}^2$. With
  σ = 1.37e6 S/m (316 stainless, 73 µΩ cm [eldred_valishev_rcs p. 16]),
  $d$ = 0.7 mm, $a$ = 21.65 mm (mid-wall), ω = 2π x 10 Hz and $B_{AC}$ =
  0.300 T (see below) this gives π x 1.37e6 x 7e-4 x 1.015e-5 x 3948 x 0.09 =
  10.9 W/m, matching the printed "about 10 W/m". $B_{AC}$: Bρ = 9.29 T m at
  2 GeV and 29.65 T m at 8 GeV, ρ = 29.65/0.87375 = 33.9 m, so B goes from
  0.274 to 0.874 T and $B_{AC}$ = 0.300 T.
- Eddy power per surface area and figure of merit [eldred_valishev_rcs p. 16]:
  $$\frac{dP}{d\Omega}\propto\sigma d a^2 f_{RCS}^2B_{AC}^2,\qquad B_{AC} = \frac{1}{2}\frac{p_f-p_i}{e\rho},$$
  $$\frac{dP}{d\Omega}\propto\sigma d\,\epsilon_n f_{RCS}^2(p_f-p_i)^2\chi,\qquad \chi = \max[\beta_x,\beta_y]\rho^{-2}\ [\mathrm{m}^{-1}],$$
  using $a^2\propto\max\beta$. Heat transfer to still air about 1e-3 W cm$^{-2}$ K$^{-1}$;
  a 20 K limit gives about 20e-3 W cm$^{-2}$.
- Resistive-wall transverse impedance per unit length of a thin wall at the
  lowest betatron sidebands, Gaussian [nagaitsev_lebdev_rcs p. 8]:
  $$Z_\perp(\omega) = Z_0\frac{c^2}{4\pi^2\sigma\omega a^3 d},\qquad \sqrt{ad}\ge\delta\ge d,$$
  and the product rule
  $$Z_\perp(\omega)\frac{dP}{dz} = \frac{Z_0}{4\pi}\frac{\omega_{ramp}^2}{\omega}B_{AC}^2,$$
  independent of chamber radius, thickness and material
  [nagaitsev_lebdev_rcs p. 9].
- Thick-wall resistive wall, SI [wei_ring_design/02_p026-050 p. 32]:
  $Z_\parallel^{rw}(n\omega_s) = n(1+j)\beta Z_0\delta_s/(2b)$,
  $Z_\perp^{rw}(n\omega_s) = (1+j)R_0Z_0\delta_s/b^3$, with $b$ pipe radius,
  $R_0$ mean ring radius, $\delta_s$ skin depth.
- Mechanical stress from atmospheric pressure [nagaitsev_lebdev_rcs p. 7]:
  $\sigma_{cmpr} = P_{atm}a/d$; for an ellipse with semi-axes $a\pm\Delta a$ an
  extra bending stress $\sigma_{bend} = \frac{9}{4}P_{atm}\frac{\Delta a}{a}\left(\frac{a}{d}\right)^2$.

The detailed impedance treatment is in `instabilities_and_impedance.md`;
eddy currents in coils and laminations are in `magnets_rapid_cycling.md`.

### 5.2 Option A: no chamber, magnet inside the vacuum ("canned" magnets)

Fermilab Booster [booster_1973/02_p054-097 p. 61-63; booster_1973/01_p001-053 p. 20-23; booster_rookie_book/02_p047-086 p. 59]:
- Reason: a continuous metal chamber in a 15 Hz magnet would be limited to
  about 0.005 in wall and would need ribs against collapse; ceramic was very
  expensive and would reduce the aperture considerably. Omitting the chamber
  also reduced the stored magnetic energy and the cost of the resonant power
  supply, capacitors and chokes.
- Construction: coils and 0.025 in laminations in a vacuum-tight stainless
  skin (1/16 in top and bottom, 1/8 in sides, 1/32 in end covers), vacuum
  impregnated with heat-cured epoxy; lamination edges, epoxy and coils form
  the vacuum wall; inner surfaces painted with conductive graphite; baked at
  about 150 °F for nearly two weeks.
- Joints: welded where possible (radiation); thin disc flanges at magnet ends
  cut and rewelded several times; quick-disconnect at pumps and gate valves;
  indium-coated metal C-rings near the beam; polyurethane O-rings elsewhere.
- Requirement: 5e-7 Torr average with 600 l/s per magnet pair, i.e.
  outgassing below 3e-9 Torr l cm$^{-2}$ s$^{-1}$ [booster_1973/01_p001-053 p. 20-21].
- The aperture is the pole gap itself: vertical 1.64 in (F), 2.25 in (D);
  good-field width 4.3 in (F), 3 in (D) [booster_1973/01_p001-053 p. 12].

PD2 (474.2 m, 15 Hz) [protondriver2_2002/03_ch05_technical_systems p. 62, 66, 74, 78-79; protondriver2_2002/01_ch01-03_layout_optics p. 7-8]:
- Conducting pipe rejected because of eddy losses; ceramic with thin inner
  strips costs aperture (thicker walls); PD2 follows the Booster: whole
  magnet in an evacuated enclosure ("canned dipoles and quads").
- Pole overhang (transverse) grows in proportion to the gap, so a thick pipe
  in the gap makes the magnet wider.
- A perforated metal liner sits between the beam and the laminations.
  Metallic strips used to reduce impedance perturb the field and must be
  computed and measured. Degassing of the evacuated enclosure needs care.
- Table 5.4.1: average pressure < 2e-7 Torr; aperture 4 x 6 in; ion pumps
  800 l/s; roughing TMP 500 l/s with 10 CFM dry pump; 12 h roughing, 72 h
  bake below 150 °C; SS beam tube in straights and in magnets without eddy
  heating, Inconel in magnets with eddy heating; "vacuum interface type:
  flanged with bellows".
- 188 ion pumps (4 per long dipole, 2 per short dipole, 1 per quad); 148
  interfaces (the F and D quads of a doublet count as one set); sectors of 3
  to 4 long dipoles. PD1 had 288 interfaces (2 per magnet) and 384 ion pumps.

Consequences stated in the sources:
- The laminated poles give a large impedance: Nagaitsev's Fig. 4 shows the
  laminated dipole above the stainless pipe from about 1e7 Hz upward (about
  2.2 against 0.03 Ω/cm$^2$ at 1e8 Hz, read from figure, approx.); active
  damping above 50 MHz is very hard [nagaitsev_lebdev_rcs p. 9]. Eldred
  expects a beampipe impedance an order of magnitude below the Booster's
  laminated dipoles [eldred_valishev_rcs p. 6, 17].
- Note (not in source): canned magnets need fewer flanges between magnets
  (PD2 has 148 interfaces for 118 magnets) but every magnet becomes part of
  the vacuum system; the magnet vacuum envelope extends beyond the iron and
  sets the flange position.

### 5.3 Option B: thin metal chamber

Nagaitsev-Lebedev, 10 Hz, 2 to 8 GeV [nagaitsev_lebdev_rcs p. 6-10]:
- Round 316LN stainless (permeability requirement), outer radius 22 mm,
  wall 0.7 mm, electropolished, hydrogen degassed, TiN coated; 44 mm OD in
  quads and dipoles, 2 in standard tube elsewhere. Inconel 718 is the
  alternative (more resistive and stronger, but costly and hard to coat).
- Field error $|\Delta B/B|$ maximum 8.5e-4 at 16 ms; quad current correction
  ΔI/I about 4.3e-4; eddy sextupole chromaticity +1.03 (x), -0.85 (y) at 16
  ms, corrected by machine sextupoles; dynamic aperture about 4 times the
  machine aperture with these errors.
- Stress 3.1 + 8.9 = 12 N/mm$^2$, 20 times below the 200 N/mm$^2$ yield;
  walls below 0.5 mm put long-term integrity at risk.
- Heating about 10 W/m, 15 °C rise without forced cooling; faster ramp or
  larger $B_{AC}$ would need forced air. Correction windings on the chamber
  (as at the AGS Booster) could compensate the eddy fields at any ramp rate
  and allow thicker, lower-impedance chambers.
- Impedance: stainless pipe peak about 6 Ω/cm$^2$ at 1 to 1.6e4 Hz, 0.25 at
  1e6 Hz (read from figure, approx.); lowest-sideband growth about 150 turns,
  handled by a bunch-by-bunch damper.
- Eq. 7 consequence: a ceramic chamber with a thin conducting layer gives no
  net benefit (heating goes down, impedance up by the same factor).
- Aperture: 14 mm beam half-size plus 6 mm orbit allowance; dipole chamber
  curved (sagitta 1.7 cm for ρ = 33.9 m).
- Vacuum ≤ 1e-7 Torr, RF shielding of ports and bellows, ion pumps, no
  in-situ bake.

Eldred-Valishev, 15 Hz, 1 to 11 GeV [eldred_valishev_rcs p. 15-18]:
- Inconel 718, 5.02 cm diameter, 0.45 mm wall (arcs 5 cm, straights 7.6 cm).
- Table 4: 316L resistivity 73 µΩ cm, tensile 80 ksi; Inconel 718 125 µΩ cm,
  180 ksi. Thinner, more resistive Inconel reduces eddy heating up to 4 times.
- $\chi \le 0.012$ m$^{-1}$ keeps the pipe below about 20 K rise at 15 Hz
  without forced air (example lattice 0.010; Booster 0.017; J-PARC RCS 0.22
  with ten times larger emittance). Lowering χ further costs circumference.
- The 15 Hz ramp rate of this design is set by eddy heating of the Inconel
  pipe; with a metallized ceramic pipe the ramp rate would be limited only by
  the RF voltage that fits in the straights [eldred_valishev_rcs p. 13-14].

MI γt-jump pulsed quads [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 174, 186, 188]:
Inconel 718 elliptical pipe, 0.025 in sheet, 4.89 x 2.09 in, tubes 0.5 m (16)
and 1.0 m (8), Inconel end flanges 3/16 in welded to SS 316 transition
flanges; σd about 4 times lower than stainless; the pipe still dominates the
pulsed-circuit losses.

J-PARC MR (slow ramp, 0.3 Hz) [jparc_tdr/10_sec3.3_mr_components p. 561-563]:
- Standard chamber round 130 mm; dipole chamber racetrack, inner height 100
  mm, outer 104 mm, in a 106 mm gap; 2 mm insulator; chambers insulated from
  the yoke by 0.6 mm ceramic plates; a dc-current breaking duct at one side of
  each dipole chamber.
- 2 mm SS316L gives dB/B = 4.2e-4 at 0.1 s; Ti alloy (6.7e5 S/m against
  1.4e6 S/m for SS) gives 2.1e-4; pure Ti is acceptable in quads.

Rejected at 25 Hz: 0.1 mm Ti, 200 mm diameter (field error about 1e-3,
≥ 1 kW/m); metal thinner than the skin depth was also rejected for RF
leakage [jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 479].

### 5.4 Option C: ceramic chamber with RF shield

J-PARC RCS, 25 Hz [jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 479-483]:
- Alumina ducts inside magnets: dipole duct 3.5 m long, bent 15°, elliptical
  187 x 240 mm inside, in a 210 mm gap; quad duct 1.2 m long, 264 mm ID in a
  290 mm bore. Radiation tolerance 100 MGy.
- Long ducts are brazed from 0.5 to 0.8 m segments with brazed Ti flanges.
  Walls: 15 mm usual (outside ground to the aperture), 7.5 mm with a newer
  process (elliptical 1 m pieces, 1 m round quad duct 200 mm diameter with
  1.0 mm circularity and 1.2 mm straightness deviation), 5 mm for a 3.5 m
  test duct of seven segments. Strength 300 to 400 MPa (brazed joints 100 to
  180 MPa).
- RF shield: copper stripes 6 mm wide, 1.5 mm thick, electroformed outside on
  Mo-Mn metallization, covering at least 50% of the periphery; each stripe
  connected at one end to the Ti flange through a capacitor, which breaks the
  eddy loop (high-pass); stripes bridge the braze joints. A thin internal
  metal coating optimized against skin depth gave no acceptable solution.
- TiN 1 to 2 nm inside lowers secondary electron yield from about 6 to about
  1 at 1 keV; films of tens of µm would raise $Z_\parallel$ below 100 MHz.
- Outgassing 1e-7 Pa m$^3$ s$^{-1}$ m$^{-2}$ as received, 1e-9 after 23 h at
  150 °C, but rose again (sulfate from electroforming).
- Between magnets: Ti (preferred: 4.5 g/cm$^3$, 1.8e6 S/m, outgassing 5e-9
  against 1e-8 Pa m$^3$ s$^{-1}$ m$^{-2}$ for SS, lower activation) or SS ducts
  and Ti hydro-formed bellows (softer, need inner RF contacts).
- Parameter list: bend ducts 24 x 3.5 m (240 x 187), Q and S ducts 54 x 1.0 m
  (264 round), injection 2 x 1.0 m (400 x 300 ellipse), extraction 7 x 1.0 m
  (376 round); 30 pump-port bellows plus 174 bellows with liner
  [jparc_tdr/13_ch10b_parameter_list p. 763-764].
- Straight-section ceramic (Wei Fig. 35): 5 to 6 mm 99.8% alumina; external
  Cu strips 5 to 10 mm wide, 0.5 mm thick, spaced 5 to 10 mm; 2 nm TiN
  [wei_ring_design/01_p001-028 p. 24].
- J-PARC RCS magnet end plates (30 mm SUS316) also heat by eddy currents and
  are slit [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 443-446].

Other ceramic variants [wei_ring_design/01_p001-028 p. 11, 23; tang_ring_design p. 20; wei_ring_design/02_p026-050 p. 31-32]:
- ISIS: internal stainless wires contoured to the beam envelope with
  ceramic-chip capacitors (risk: wire failure); following the envelope also
  lowers the space-charge impedance.
- KAON and SNS RCS version: printed internal silver stripes. SNS RCS-version
  dipole chamber: 314 x 168 mm inside, walls 20 mm (sides) and 11 mm (top
  and bottom), 0.15 mm metal strip, 4 mm baking clearance, 198 mm pole gap,
  acceptance 520π µm plus 5 mm clearance.
- CSNS: wrapped copper stripes outside. All stripe systems are segmented by
  capacitors so they are open to slow eddy currents. TiN usually required
  against secondary electrons and e-p instability.
- Long, curved ducts are made by joining short tubes by glass glazing (ISIS)
  or metal brazing (J-PARC). Large apertures leave only ceramic as an option;
  ribbed thin metal and bellows-type chambers are the alternatives for small
  apertures.
- SNS injection-kicker ceramic chamber: 1 µm Cu plus 0.1 µm TiN with an
  external enclosure for the dc bypass; passes the image current above the
  lowest betatron sideband (about 200 kHz) without spoiling the 200 µs field
  rise or causing eddy heating.
- Ceramic chambers allow fast trim and bump fields, including in the
  injection region [wei_ring_design/01_p001-028 p. 23]. With a ceramic pipe the
  eddy limit on ramp rate is removed [eldred_valishev_rcs p. 17].

### 5.5 Comparison of chamber options

| option | used in | rep. rate | wall | eddy heating / field error | impedance | aperture cost | origin |
|---|---|---|---|---|---|---|---|
| no chamber (canned magnet) | Booster; PD2 | 15 Hz | none (laminations + epoxy + SS skin) | none in chamber | high from laminations above about 10 MHz; PD2 adds a perforated liner | none | [booster_1973/02_p054-097 p. 61-62; protondriver2_2002/03_ch05_technical_systems p. 62; nagaitsev_lebdev_rcs p. 9] |
| thin stainless | Nagaitsev design | 10 Hz | 0.7 mm, a = 22 mm | 10 W/m, 15 °C, ΔB/B 8.5e-4 | resistive wall, damper needed | 0.7 mm per side | [nagaitsev_lebdev_rcs p. 6-9] |
| thin Inconel 718 | Eldred design; PD2 in eddy-heated magnets; MI γt-jump quads | 15 Hz; pulsed | 0.45 mm (Eldred); 0.635 mm (MI) | up to 4x lower than SS; χ ≤ 0.012 m$^{-1}$ | higher than SS by same factor (product rule) | small | [eldred_valishev_rcs p. 16-17; protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 188] |
| thick metal (SS, Ti) | J-PARC MR | 0.3 Hz | 2 mm | dB/B 4.2e-4 (SS), 2.1e-4 (Ti alloy) | low | 2 mm + insulator | [jparc_tdr/10_sec3.3_mr_components p. 561-563] |
| ceramic + external Cu stripes + capacitors + TiN | J-PARC RCS; CSNS | 25 Hz | 5 to 15 mm alumina + 1.5 mm Cu | none from the duct | low (stripes carry image current) | 11.5 to 13 mm per side | [jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 479-482] |
| ceramic + internal wires or printed stripes | ISIS; KAON; SNS RCS version | 50 Hz (ISIS) | 11 to 20 mm (SNS) | none | low | 15 mm per side vertically (SNS) | [wei_ring_design/01_p001-028 p. 11, 23] |

Note (not in source): SNS stack-up 168 + 2 x 11 + 2 x 4 = 198 mm, which is
the pole gap. J-PARC: (210 - 187)/2 = 11.5 mm per side in the dipole and
(290 - 264)/2 = 13 mm in the quad for wall, 1.5 mm stripes and clearance,
so only the 7.5 mm (or 5 mm) walls fit, not the 15 mm one.

### 5.6 Drift components and impedance

SNS ring impedance budget below 10 MHz (revolution frequency 1.058 MHz)
[wei_ring_design/02_p026-050 p. 31]:

| item | $Z_\parallel/n$ (Ω) | $Z_\perp$ (kΩ/m) | comment |
|---|---|---|---|
| broadband BPMs | j4 | j18 | |
| broadband bellows | j1.1 | j7 | unscreened |
| broadband steps | j1.9 | j16 | tapered 1 to 3 |
| broadband ports | j0.49 | j4.4 | screened |
| broadband valves | j0.15 | j1.4 | unscreened |
| broadband collimator | j0.22 | j2.0 | |
| extraction kicker | 0.6n + j50 | 33 + j125 | 25 Ω PFN termination; largest source |

- Bellows, valves, pump ports, collimators and kickers are the broadband
  (discontinuity) impedance sources [tang_ring_design p. 10-11].
- Screen vacuum ports and taper steps; good vacuum against gas ionization
  (electron cloud) [wei_ring_design/02_p026-050 p. 39].
- Join ducts of different shape with smooth tapers; the number of tapers
  needs a quantitative estimate [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 604].
- Bellows RF shielding: J-PARC MR 61 Be-Cu fingers with Inconel springs on a
  Ti cylinder of 130 mm ID [jparc_tdr/10_sec3.3_mr_components p. 563];
  Nagaitsev asks for RF shielding of ports and bellows [nagaitsev_lebdev_rcs p. 8];
  J-PARC RCS bellows have liners [jparc_tdr/13_ch10b_parameter_list p. 764].
- BPMs in a ramped field carry their own eddy currents; their arrangement
  needs care [jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 488, 492].
- Collimators and bellows must survive at least one full beam pulse
  [wei_ring_design/01_p001-028 p. 23].

## 6. Pumping, pressure and sectors

| machine | pressure | pumps | pump spacing | sectors | origin |
|---|---|---|---|---|---|
| Booster 1973 | design 5e-7 Torr, reached after 1 year; gas scattering negligible below 2e-6 Torr | 600 l/s ion pump per girder; 160 l/s turbo per period with 3 in gate valve; 4 roughing stations | one ion pump per magnet pair (Note: about 9.9 m) | 8, bellows-sealed gate valves | [booster_1973/02_p054-097 p. 61-65] |
| Booster now | 1e-7 Torr, ion pumps only | 600 l/s per girder plus extra at RF, injection and extraction longs | same | 8, pneumatic gate valves | [booster_rookie_book/02_p047-086 p. 60] |
| PD2 | < 2e-7 Torr | 188 ion pumps 800 l/s | 4 per long dipole, 2 per short dipole, 1 per quad | 3 to 4 long dipoles per sector | [protondriver2_2002/03_ch05_technical_systems p. 78-79] |
| Nagaitsev | ≤ 1e-7 Torr | ion pumps | at pump crosses, one per half cell in Fig. 3 | not given | [nagaitsev_lebdev_rcs p. 8] |
| J-PARC RCS | about 1e-6 Pa (Sec. 3.2.3); "below a few 1e-6 Pa" (Sec. 4.2.2); "~1e-7 Pa" (parameter list) | 0.8 m³/s ion pumps; 18 arc + 12 insertion; roughing Roots + TMP 1000 l/s | 10 to 15 m (about 15 m in arcs) | 6 sectors; 10 gate valves | [jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 483; jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 603-604; jparc_tdr/13_ch10b_parameter_list p. 763] |
| J-PARC MR | 1.5e-7 to 5.3e-7 Pa calculated; < 1e-6 Pa required | 0.4 m³/s ion pumps | 16.7 m | not given | [jparc_tdr/10_sec3.3_mr_components p. 565; jparc_tdr/13_ch10b_parameter_list p. 783] |

Pressure estimate for a line with pumps every $L$
[jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 497]:
$$v_e = \frac{1}{1/v + 1/(2C)},\qquad P = \frac{R\,S\,L}{v_e}$$
with $v$ the pump speed, $C$ the conductance of the pump connection, $R$ the
outgassing rate (Pa m$^3$ s$^{-1}$ m$^{-2}$), $S$ the duct surface per metre
(m$^2$/m). Example: $v$ = 1000 l/s, $C$ = 64.5 l/s, $v_e$ = 114 l/s; 0.2 m
duct ($S$ = 0.63 m$^2$/m), $L$ = 30 m, $R$ = 1e-8: $P$ = 1.65e-6 Pa. For the
RCS ring: 0.8 m$^3$/s ion pumps every 10 to 15 m give about 1e-6 Pa for 1e-7
outgassing, specific conductance 0.97 m$^3$ s$^{-1}$ m
[jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 483].

Notes (not in source): 1e-6 Pa = 7.5e-9 Torr; 1e-7 Torr = 1.3e-5 Pa. The
Booster girder length: two magnets of 3.048 m plus 0.5 m gap and half the
straights; one pump per half period of 19.76 m is one every 9.88 m.

Gate-valve placement (J-PARC RCS): two at the arc start and upstream of the
last bend; at all junctions with injection, H0 dump and extraction lines;
around the foil and the momentum collimator for frequent maintenance
[jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 603]. A fast-closing valve
must be at least 20 m upstream of a window (water vapour travels about 15 m
in the 27 ms closing time) [jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 497].

## Consequences for the Booster replacement

Requirements from `master_prompt.txt`: 474.2 m, dipole field below 1.4 T,
stable Twiss, reasonable minimum component spacing, 0.8 to 8 GeV, no
transition crossing, RF space for 20 Hz, injection straight at least 8 m,
fit in the existing tunnel, minimize peak β.

1. **Circumference 474.2 m.** The free length is what is left after magnets.
   PD2 at 474.2 m with the 0.47/0.85 m rules kept 222.7 m (47%) free
   [protondriver2_2002/01_ch01-03_layout_optics p. 27]. Note (not in source):
   the existing Booster keeps 474.2 - 96 x 2.8896 = 196.8 m (41.5%) in its
   optics model. Count the gaps: every quad-dipole boundary costs at least
   0.85 m and every doublet gap 0.47 m under the PD2 rule. Example (Note):
   a 24-cell doublet ring with two dipoles per cell has 24 doublet gaps and
   at least 96 quad-dipole or dipole-dipole boundaries; with 0.85 m each
   that is 24 x 0.47 + 96 x 0.85 = 92.9 m of minimum gaps, 20% of the ring,
   before any straight.
2. **Dipole field below 1.4 T.** Note (not in source): at 8 GeV Bρ = 29.65
   T m, so ρ ≥ 21.18 m and the total bend length is at least 2π x 21.18 =
   133.1 m. A larger field swing raises the eddy heating of any metal chamber
   as $B_{AC}^2$ (item 7 below).
3. **Stable Twiss.** Place a BPM at every quadrupole and a corrector near it
   (J-PARC RCS, J-PARC MR, Booster); correctors preferably at peak β, several
   per betatron wavelength [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 603; wei_ring_design/01_p001-028 p. 22].
   Leave reserved free slots for trims and octupoles (J-PARC: four per arc
   period) [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 604].
4. **Minimum spacing.** Defensible values from the references, magnetic to
   magnetic:

   | pair | minimum | with equipment | basis |
   |---|---|---|---|
   | quad to quad, nothing between | 0.47 m | 0.5 m (Chou) | PD2 rule [protondriver2_2002/01_ch01-03_layout_optics p. 24] |
   | quad to quad with BPM, corrector, bellows | | about 1.2 m free (J-PARC RCS) | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 605] |
   | quad to dipole, nothing between | 0.85 m | 0.70 m with bellows and pump cross at 44 mm aperture (Nagaitsev) | PD2 rule; [nagaitsev_lebdev_rcs p. 5, 8] |
   | quad to dipole with BPM, corrector, pump | | 1.1 to 1.8 m free (J-PARC RCS) | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 605] |
   | magnet to corrector | 0.2 to 0.3 m | corrector 0.2 m | [nagaitsev_lebdev_rcs p. 5] |
   | magnet to RF cavity | no rule | Booster: 2 x 2.35 m cavities plus BPM and corrector package in 5.68 m flange-to-flange | [bar_rf_booster_tunnel p. 5; pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54] |
   | absolute floor | 0.2 m | not enough for any device | [padidar_lattice_optimization p. 4, 8] |

   Notes (not in source):
   - In the Booster long straight 5.68 - 2 x 2.35 = 0.98 m remains for the
     BPM, the corrector package and the bellows; the PIP-II figure for the
     package alone is 0.6 m. So about 0.2 m per cavity end is what a real
     Booster RF straight leaves, but with an older, smaller BPM (6 in).
   - A drift that must hold a J-PARC-size BPM (0.38 m), a 0.2 m corrector,
     one 0.2 m bellows and a 0.45 m pump unit needs 1.23 m of physical space
     plus coil ends (0.05 to 0.3 m per magnet end, section 1.1).
   - Wei's iron-to-iron rule with the PD2 quad (176 mm pole circle) gives
     0.18 m of iron gap; the PD2 0.47 m magnetic rule is above it once the
     coil ends are added.
   - Physical and magnetic gaps differ by the fringe extension: for a 0.1 m
     dipole gap this is about 0.04 to 0.06 m per end (J-PARC MR ratio 0.41 to
     0.54 of the gap), for the 210 mm J-PARC RCS gap up to 0.13 m per end.
5. **0.8 to 8 GeV.** Note (not in source): Bρ goes from 4.881 to 29.65 T m
   (ratio 6.07), against 9.29 to 29.65 T m (ratio 3.19) in the Nagaitsev 2 to
   8 GeV design. For the same peak field the swing $B_{AC}$ is larger: with
   Nagaitsev's ρ = 33.9 m, $B_{AC}$ = (0.874 - 0.144)/2 = 0.365 T instead of
   0.300 T; with 1.4 T dipoles (ρ = 21.18 m), $B_{AC}$ = (1.4 - 0.230)/2 =
   0.585 T. The lower injection field also increases the relative eddy field
   error early in the ramp, since $\Delta B \propto \omega B_{AC}$ while $B$
   is small. Larger beam at 0.8 GeV means larger aperture and, by $a^3$,
   more eddy heating.
6. **No transition crossing.** Transition-free lattices (doublets, triplets,
   missing-magnet and modulated-drift cells, see `transition_free_lattices.md`)
   tend to have more quadrupoles and more magnet boundaries than the Booster
   FOFDOOD period, so the per-gap minimum above multiplies into a large
   fraction of the ring (see item 1). PD2 and Chou are transition-free
   designs that fit with 0.47 to 0.5 m doublet gaps and 0.85 to 1.18 m
   quad-dipole gaps.
7. **RF space and 20 Hz.** Cavities: Booster 2.35 m flange-to-flange each
   [bar_rf_booster_tunnel p. 5, 6]; PD2 needs ≥ 7.05 m between quads for
   three [protondriver2_2002/01_ch01-03_layout_optics p. 24] (see
   `rf_acceleration_and_ramp.md` for the number needed). Chamber at 20 Hz,
   Note (not in source), with $dP/dz \propto \sigma d a^3\omega^2B_{AC}^2$ and
   the Nagaitsev chamber (SS 0.7 mm, 22 mm radius, 10.9 W/m at 10 Hz and
   $B_{AC}$ = 0.300 T):
   - 20 Hz, $B_{AC}$ = 0.365 T: 10.9 x 4 x (0.365/0.300)$^2$ = 10.9 x 4 x
     1.48 = 64.5 W/m.
   - 20 Hz, $B_{AC}$ = 0.585 T: 10.9 x 4 x 3.80 = 166 W/m.
   - Inconel 718 at 0.45 mm wall: σd ratio (73/125) x (0.45/0.7) = 0.375,
     so 24 W/m and 62 W/m; by the product rule the resistive-wall impedance
     rises by 1/0.375 = 2.7.
   - Scaling Nagaitsev's 15 °C at 10 W/m linearly gives about 36 °C at
     24 W/m, above Eldred's 20 K limit for still air, so forced-air cooling,
     a smaller radius (∝ $a^3$), or a ceramic chamber is needed.
   - Eldred figure of merit at 20 Hz, 0.8 to 8 GeV, against his 15 Hz, 1 to
     11 GeV reference: $(20/15)^2 \times ((8.889-1.463)/(11.90-1.696))^2$ =
     1.778 x 0.530 = 0.942, so at equal emittance and pipe the limit becomes
     χ ≤ 0.012/0.942 = 0.0127 m$^{-1}$.
   - Field error scales as ω: Nagaitsev's 8.5e-4 becomes about 1.7e-3 at
     20 Hz for the same chamber and swing.
   - Peak ramp rate $\dot B = \omega B_{AC}$ = 125.7 x 0.585 = 73.5 T/s (1.4 T)
     or 45.9 T/s (0.874 T); Wei quotes about 50 T/s for RCS magnets
     [wei_ring_design/01_p001-028 p. 21].
   - At 25 Hz J-PARC chose ceramic; at 15 Hz the Booster and PD2 chose no
     chamber; metal chambers have been proposed up to 15 Hz only.
8. **Injection straight ≥ 8 m.** The present Booster long straight is 5.68 m
   flange-to-flange and is completely filled by the 800 MeV chicane (four
   0.69 m dipoles), foil changer 0.30 m and 0.5 m absorber, with drifts down
   to 0.02 m, and the next magnet gets too much dose
   [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56; pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178-179].
   The listed extra equipment (corrector package 0.6, bypass and valve 0.45,
   ion pumps 0.2, painting dipole 0.2, diagnostics 0.25 m) adds 1.7 m (Note).
   Note (not in source): if 8 m is meant flange-to-flange, the magnetic drift
   must be about 8.16 m or more (the Booster's 6.0 m magnetic is 5.68 m
   flange-to-flange, 0.16 m per end). Details in
   `injection_straight_and_h_minus_injection.md`.
9. **Tunnel fit.** Transverse sizes of magnets and devices (J-PARC Table
   4.2.1: bend with duct 2.1 m wide, quad 2.0 m, collimator 2.5 m, kicker
   tank 2.4 m [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 606]) and
   pumps hung below or beside the pipe are treated in
   `booster_tunnel_and_footprint.md`. Ceramic chambers make magnets wider
   through the larger gap and pole overhang [protondriver2_2002/03_ch05_technical_systems p. 66].
10. **Minimize peak β.** Chamber radius follows the beam size; eddy heating
    goes as $a^3$ (Nagaitsev) or as $\max\beta/\rho^2$ (Eldred χ), and magnet
    size as aperture squared (transverse) or cubed (longitudinal)
    [eldred_valishev_rcs p. 15-16; padidar_lattice_optimization p. 4]. Lower
    peak β directly relaxes the chamber problem at 20 Hz.

## Open points and gaps in the references

- **No flange dimensions for any RCS.** No source gives the thickness or
  length of a ring vacuum flange, except the Booster cavity end flange
  (0.740 in, drawing reading) and the MI γt-jump Inconel flange sheet
  (3/16 in). J-PARC states only the type (chain clamp, Helicoflex).
- **Gate valve body length** is given only by J-PARC RCS (505 mm) and the
  PIP-II "vacuum bypass and valve" (0.45 m). Booster and PD2 valve lengths are
  not given.
- **BPM lengths** are known for J-PARC RCS (380 mm), J-PARC MR (0.330 m, plan
  label) and the present Booster stripline (6 in). No source gives a BPM length
  for a Booster-size RCS design (PD2, Nagaitsev, Eldred are silent).
- **Magnet-to-cavity spacing** has no stated rule in any source. Only used
  configurations (Booster long straight, PD2 7.05 m) exist.
- **Magnetic or physical?** Chou does not say whether his free spaces are
  magnetic. The J-PARC Fig. 4.2.2 drawn lengths do not match the core
  lengths, so its free lengths are approximate physical gaps.
- **Conflicts:**
  - J-PARC RCS cavity: "500 mm long" [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 603]
    against 1.966 m [p. 581] and 2000 mm [p. 606].
  - J-PARC RCS dipole core: 2770 mm [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 428]
    against 3000 mm [jparc_tdr/12_ch10a_parameter_list p. 742].
  - J-PARC RCS pressure: about 1e-6 Pa [jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 483]
    against "~1e-7 Pa" [jparc_tdr/13_ch10b_parameter_list p. 763]; 6 sectors
    against 10 gate valves.
  - PD2 long dipole 5.646 m (Table 5.3.1) against 5.72 m (Table 5.2.1); short
    dipole 1.188 m against "about 1 m (1.06 m)"
    [protondriver2_2002/03_ch05_technical_systems p. 64, 74, 76].
  - Booster cavity 2.35 m [bar_rf_booster_tunnel p. 5] against 7 ft 9 in =
    2.36 m [booster_1973/02_p054-097 p. 89] (small).
  - Booster turbo roughing target 5e-6 Torr (p. 61) against 5e-5 Torr (p. 64)
    [booster_1973/02_p054-097].
  - Spacing rules themselves disagree: 0.2 m (Padidar) against 0.47/0.85 m
    (PD2) against used free lengths of 1.1 to 1.8 m (J-PARC RCS). The
    difference is what the drift must hold (nothing, bellows only, or BPM
    plus corrector plus pump).
- **Eddy currents at 20 Hz** are not computed in any source; all numbers for
  the 20 Hz ring above are my scalings of 10 Hz (Nagaitsev) and 15 Hz
  (Eldred) results.
- **Canned-magnet impedance** at 0.8 to 8 GeV with a perforated liner (PD2) is
  not quantified; Nagaitsev gives the laminated-dipole impedance only for a
  44 mm gap.
- **Ceramic chamber cost and aperture for a Booster-size aperture** (about
  4 x 6 in) are not given; J-PARC and SNS numbers are for 190 to 314 mm
  apertures.
- **Coil end overhang of ring magnets** is given only for the PD2 dipole coil,
  the Booster gradient magnet and J-PARC transport magnets; no quadrupole
  coil end length for an RCS ring magnet is given.
- **Booster corrector package length** is not in the 1973 report; the 0.6 m
  value comes from the PIP-II list.
