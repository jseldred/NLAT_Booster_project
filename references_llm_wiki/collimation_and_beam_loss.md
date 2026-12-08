---
topic: collimation_and_beam_loss
scope: Beam loss limits and collimation: tolerable loss per metre, two-stage collimation systems with phase advances and apertures, the lattice space and optics they need, collimator and shielding dimensions, loss budgets and activation.
sources: [protondriver2_2002/04_ch06-12_loss_injection_civil, protondriver2_2002/06_ch17-21_mi_magnets_systems, protondriver2_2002/01_ch01-03_layout_optics, protondriver2_2002/03_ch05_technical_systems, jparc_tdr/01_ch1_overview_and_contents, jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction, jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport, jparc_tdr/05_sec2.3.1-2.3.2_mr_optics, jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities, jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware, jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport, jparc_tdr/10_sec3.3_mr_components, jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout, jparc_tdr/12_ch10a_parameter_list, jparc_tdr/13_ch10b_parameter_list, wei_ring_design/01_p001-028, wei_ring_design/02_p026-050, tang_ring_design, nagaitsev_lebdev_rcs, eldred_valishev_rcs, chou_rcs, padidar_lattice_optimization, gupta_transition_design, pip2_cdr/02_sec2.2-2.3_transport_booster_modifications, pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems, booster_rookie_book/02_p047-086, bar_rf_booster_tunnel]
updated: 2026-12-08
---

# Collimation and beam loss

## What this page covers

Beam loss limits (hands-on maintenance, shielding, ground water, magnet radiation damage), the loss budgets of the reference designs, and every ring collimation system in the references, with what each asks of the lattice: location (straight or arc, which cells), phase advance between primary and secondary collimators, $\beta$ and dispersion at the collimators, longitudinal space per unit, jaw apertures in units of the painted emittance and the ring acceptance, collimator power, local shielding and the tunnel cross section it needs. One transfer-line scraper system (J-PARC RCS to main ring) is included because it gives a phase-advance rule with numbers.

Neighbouring pages (file names; they hold the full treatment, this page gives only key numbers):
- `space_charge_apertures_and_beam_parameters.md`: painted emittance, halo growth, the chain from painted emittance to collimator acceptance to physical aperture, beam size formulas.
- `injection_straight_and_h_minus_injection.md`: injection loss sources (foil miss, H0, foil scattering, Lorentz stripping), injection dumps and absorbers.
- `extraction_and_downstream_requirements.md`: extraction losses, kicker misfire, Main Injector acceptance (40 $\pi$ mm mrad normalized at 8 GeV).
- `booster_tunnel_and_footprint.md`: tunnel width (10 ft in master_prompt, 12 ft in another source) and what fits across it.
- `reference_lattices.md`: the full Proton Driver II, J-PARC RCS and Nagaitsev-Lebedev lattices in which the collimation systems below sit.
- `lattice_design_principles.md`: dynamic aperture, phase advance per cell, dispersion suppression.
- `existing_booster_rf_injection_extraction.md`: what sits in the 24 long straights of the present Booster.
- `vacuum_chambers_and_component_spacing.md`: bellows, flanges, valves around collimators.

## Conventions and notation

- Emittance $\varepsilon$: Courant-Snyder invariant of the beam edge (full emittance, not rms), written in $\pi$ mm mrad. "Geometric" (un-normalized) unless marked "normalized"; $\varepsilon_n = \beta_r\gamma_r\,\varepsilon$ with $\beta_r\gamma_r$ the relativistic factors. J-PARC values are geometric full emittances [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 118]. Proton Driver II gives normalized values (40 $\pi$ mm mrad, called 100% in Ch. 7 and 95% in Ch. 3) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 94; protondriver2_2002/01_ch01-03_layout_optics p. 23]. Wei writes "$\pi$ $\mu$m", which equals $\pi$ mm mrad.
- Acceptance $A$ of an aperture of half width $a$ at a location with beta function $\beta$ and dispersion $D$, for momentum deviation $\delta = \Delta p/p$: $A = (a - |D\delta|)^2/\beta$. The particle amplitude is $x = \sqrt{\beta\varepsilon} + D\delta$.
- "Aperture in units of acceptance" in this page means the ratio of the acceptance of an element to the painted (or collimator) emittance, in emittance. The ratio in amplitude is its square root. Example: 1.5 in emittance = 1.22 in amplitude.
- Normalized phase-space coordinates for the phase-advance argument: $X = x/\sqrt\beta$, $P = (\alpha x + \beta x')/\sqrt\beta$.
- Primary collimator (scraper): thin jaw at the edge of the beam that scatters halo. Secondary collimator (absorber, catcher, collector): thick jaw retracted behind the primary that absorbs the scattered particles. "Supplementary" (PD2) and "tertiary" (Tang) collimators are further absorbers. Momentum (longitudinal) collimator: a primary at high dispersion that cuts off-momentum particles.
- Collimation efficiency: power lost in the collimation region divided by power lost in the whole ring [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 149]; Tang defines it as absorbed in secondaries over total scattered [tang_ring_design p. 18].
- Dose units: 1 mSv/hr = 100 mrem/hr; 1 Gy = 100 rad, so 1 MGy = 100 Mrad.
- Booster replacement kinematics used in notes (not in source, $m_p$ = 0.938272 GeV): at 0.8 GeV kinetic $\gamma$ = 1.8526, $\beta_r\gamma_r$ = 1.5596, $B\rho$ = 4.881 T m; at 8 GeV $\gamma$ = 9.526, $\beta_r\gamma_r$ = 9.474, $B\rho$ = 29.65 T m. The same values appear in a note of the source page `pip2_cdr/02_sec2.2-2.3_transport_booster_modifications` (section on p. 52).

## Short answers for the designer

1. Uncontrolled loss limit for hands-on maintenance: about 1 W/m averaged around the ring (1 to 2 mSv/hr at 30 cm, 4 hr after shutdown) [wei_ring_design/01_p001-028 p. 4; tang_ring_design p. 3]. Stricter values: 0.25 W/m near long bare pipes (PD2) and 0.1 W/m goal (PIP-II) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 84, 93; pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 45]. Note (not in source): 1 W/m x 474.2 m = 474 W; the present Booster runs with a 525 W ring-wide limit [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52].
2. Design the collimation for 10% of the beam lost at injection and 1% at top energy (PD2) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 84]; SNS practice is to design dumps and collimators for about 10% of injected power [nagaitsev_lebdev_rcs p. 18].
3. Use two-stage collimation: thin primaries (tungsten 0.3 to 1 mm, or tantalum) at the edge of the beam, thick secondaries (0.2 m copper at 3 GeV, 0.5 m steel or copper at 8 GeV, about 1.5 m at SNS 1 GeV) retracted behind them [protondriver2_2002/04_ch06-12_loss_injection_civil p. 84, 87; jparc_tdr/12_ch10a_parameter_list p. 750; wei_ring_design/01_p001-028 p. 12-13].
4. Phase advance from primary to secondaries: around $k\pi \pm 30^\circ$ (PD2), about $\pi/6$ and $2\pi/3$ (Tang); at least 180 deg over the whole system in both planes (PD2 lattice requirement) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 84; tang_ring_design p. 18; protondriver2_2002/01_ch01-03_layout_optics p. 24]. Note (not in source): $\cos\mu_{opt} = n_1/n_2$ gives 24 to 27 deg for the retractions used in PD2 and J-PARC (derivation below).
5. The only optics table at collimators for a 474.2 m, 8 GeV ring (PD2): primaries at $\beta$ = 8 to 13 m and $D_x$ = 1.9 m; secondaries at $\beta$ = 4 to 15 m, $D_x$ = 1.4 to 2.1 m; supplementary at $D_x$ = 0; secondaries at 14 and 24 deg (first pair) and 172 and 348 deg (second pair) from the primaries [protondriver2_2002/04_ch06-12_loss_injection_civil p. 85].
6. Location options: (a) arc drifts downstream of the injection straight (PD2: first 58 m of arc, because both straights are full) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 84]; (b) dispersion-free straight downstream of injection with the momentum primary at the dispersion maximum of an arc cell (J-PARC RCS, Nagaitsev-Lebedev) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119, 148; nagaitsev_lebdev_rcs p. 24]; (c) dedicated straight (SNS) [wei_ring_design/01_p001-028 p. 5]. Keep at least $2\pi/3$ phase advance between the injection foil and the first arc for collimation of foil-scattered particles [eldred_valishev_rcs p. 18, 25].
7. Aperture hierarchy (J-PARC, also used by Eldred-Valishev): collimator acceptance = 1.5 x painted emittance; physical aperture = 1.5 x collimator acceptance, everywhere including injection bumps and extraction (216 / 324 / 486 $\pi$ mm mrad) [jparc_tdr/01_ch1_overview_and_contents p. 48; eldred_valishev_rcs p. 15]. Other machines use physical / collimator ratios 1.29 to 1.80 [tang_ring_design p. 8].
8. Collimation efficiency vs physical aperture (J-PARC): 99% at 0.9 and above of the design aperture, 94% at 0.8, 40% at 0.7; no gain above the design value [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 151]. Note (not in source): the physical aperture must be at least about 1.2 x the collimator acceptance in emittance.
9. Secondary retraction: 2 mm behind the primary edge (PD2, about 1.12 in amplitude), supplementary 4 mm [protondriver2_2002/04_ch06-12_loss_injection_civil p. 84]; J-PARC secondary aperture 380 to 400 $\pi$ vs 324 $\pi$ primary gives 99%, efficiency falls to 96% at 600 $\pi$ [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 150]; J-PARC MR 70 vs 56 $\pi$ [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 259].
10. Momentum collimation needs dispersion: put a momentum primary where $D$ is large and $\beta_x$ small (J-PARC: $D$ = 5.5 m, $\beta_x$ = 13.6 m, thin 0.01 to 0.1 mm tungsten) and let the transverse secondaries catch the scattered particles [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119, 148]. Zero-dispersion straights alone cannot do momentum collimation [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 201].
11. Lattice length per collimator: about 0.6 m (primary, or MI-type unit with bellows), about 1 m (PD2 secondary with bellows), 2.3 m (J-PARC unit with special bellows) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 89; protondriver2_2002/06_ch17-21_mi_magnets_systems p. 203; jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 604].
12. Collimation system lengths: PD2 58 m of arc (8 GeV, 0.5 MW) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 87]; J-PARC RCS about 22 m (half insertion) plus one arc cell [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119, 149]; J-PARC MR about 36 m [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 257]; Nagaitsev-Lebedev about 13 m (Q7 to Q10) [nagaitsev_lebdev_rcs p. 15, 24].
13. Collimator power: PD2 8.4 kW total (3.6 kW at injection + 4.8 kW at top) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 89]; J-PARC RCS 4 kW (1.2 kW capacity per secondary) [jparc_tdr/12_ch10a_parameter_list p. 750]; MI 11 kW [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 203]; Nagaitsev-Lebedev 1.5 kW expected, 8.5 kW design [nagaitsev_lebdev_rcs p. 18].
14. Simulated efficiencies: PD2 99% (peak loss elsewhere 2 W/m with supplementary collimators, 7 W/m without, 5900 W/m with no collimation); J-PARC RCS 98 to 99% [protondriver2_2002/04_ch06-12_loss_injection_civil p. 86-87; jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 149, 151]. Reviews quote about 90% as typical [tang_ring_design p. 18]. None of these simulations include space charge.
15. Local shielding: PD2 up to 1 m (V) and 1.3 m (H) of steel on each side of the secondaries, 0.25 to 0.7 m around magnets; J-PARC RCS 350 mm iron + 800 mm concrete; J-PARC MR scraper 1.1 x 1.1 x 1.0 m iron block, 10 t; MI 1 m steel, 2.5 m long over secondaries and next quadrupole [protondriver2_2002/04_ch06-12_loss_injection_civil p. 89-90; jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 472; jparc_tdr/10_sec3.3_mr_components p. 556; protondriver2_2002/06_ch17-21_mi_magnets_systems p. 203].
16. Tunnel: PD2 widened its tunnel to 19 ft x 12 ft (walls 27 in, roof and floor 42 in) over the collimation section, against 16 ft x 9 ft in the arcs [protondriver2_2002/04_ch06-12_loss_injection_civil p. 91]. The 10 ft Booster tunnel is narrower than any collimation tunnel in the references.
17. The first quadrupole downstream of a primary takes about 5% of the scattered particles; shield it or make it radiation hard [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 256; jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport p. 226].
18. Keep RF in a different straight from injection and collimation; those regions become highly radioactive [jparc_tdr/01_ch1_overview_and_contents p. 47].
19. The dynamic aperture must exceed the collimator acceptance (J-PARC near $2Q_y - Q_x = 6$: only 140 of 214 $\pi$ mm mrad survived inside the 324 $\pi$ primary) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 137].
20. Insulation dose limits near collimators and absorbers: 400 Mrad (4 MGy) for epoxy over 20 years (PD2, Nagaitsev-Lebedev), 20 to 30 MGy for kapton (PIP-II); PD2 collimators and hottest coils reach 200 Mrad/yr [protondriver2_2002/04_ch06-12_loss_injection_civil p. 83, 91; nagaitsev_lebdev_rcs p. 25; pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178].

## Loss limits

### Hands-on maintenance criterion

| Source | Limit | Meaning | Origin |
|---|---|---|---|
| Wei (review, SNS) | average uncontrolled loss below about 1 W per tunnel metre | about 1 to 2 mSv/hr (100 to 200 mrem/hr) at 30 cm from the surface, 4 hr after shutdown | [wei_ring_design/01_p001-028 p. 4; wei_ring_design/02_p026-050 p. 29] |
| Tang (review) | 1 W/m for energies above tens of MeV; about 5 W/m for uranium | 1 mSv/hr at 30 cm after 4 hr shutdown; controlled loss at collimators and dumps can be much higher | [tang_ring_design p. 3] |
| J-PARC RCS | < 1 W/m full-energy uncontrolled loss, i.e. integrated < 3.5e-4 at 1 MW | hands-on maintenance | [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 140, 148] |
| Proton Driver II ring | about 0.25 W/m near long bare beam pipes, 3 to 10 W/m in magnets, for 100 mrem/hr contact at local peaks; five times lower (0.05 and 0.6 to 2 W/m) for 20 mrem/hr averaged over the lattice | residual dose $P_\gamma \le$ 100 mrem/hr = 1 mSv/hr at 30 cm after 100 days irradiation and 4 hr cooling; average over components 10 to 20 mrem/hr | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 83-84, 93] |
| PIP-II (transfer line at 0.8 GeV) | about 0.1 W/m | goal 15 mrem/hr at 30 cm; at about or above 1 GeV, 1 W/m gives about 150 mrem/hr at 30 cm on a bare pipe | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 45] |
| Present Booster (PIP-II CDR) | 525 W ring-wide operating limit, plus BLM trip points in each long and short straight; PIP-II losses must stay at or below present levels | operational | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52] |
| J-PARC MR tunnel design | arcs and straights shielded for 0.5 W/m (3.634 W per quadrupole) | soil dose limit 5 mSv/hr (line source) or 11 mSv/hr (point source) | [jparc_tdr/13_ch10b_parameter_list p. 788-789] |

Energy dependence:
- Below 500 to 600 MeV more loss power is allowed than at higher energy because the activation is lower than proportional to beam power; with 400 MeV injection the allowed lost-current to beam-current ratio at injection is 7.5 times that of a 1 GeV accumulator [jparc_tdr/01_ch1_overview_and_contents p. 41-43]. Tang: losses at lower energy are preferable (less lost power for the same loss rate) [tang_ring_design p. 3].
- Prompt dose behind dirt scales with energy as $E^\alpha$, $\alpha \approx 0.8$ at high energy and $\alpha \ge 1$ for $E \le$ 1 GeV [protondriver2_2002/04_ch06-12_loss_injection_civil p. 90].
- At J-PARC the residual dose on the outer shield of the collimators (about 1 mSv/hr) is "about the same as a region with 1 W/m loss" [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 473].

Note (not in source): 1 W/m over 474.2 m is 474 W of uncontrolled loss in the whole ring, close to the present Booster limit of 525 W. With the PIP-II Booster beam (6.5e12 protons, 20 Hz [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52]) the beam power is 167 kW at 8 GeV and 16.7 kW at 0.8 GeV, so 474 W is 0.28% of the beam lost at 8 GeV or 2.8% lost at 0.8 GeV. At the 0.1 W/m PIP-II goal the numbers are ten times smaller.

### Other limits

- Prompt radiation outside the shield in non-controlled areas: 0.05 mrem/hr normal operation, 1 mrem/hr worst-case accident; the designers must define and justify a "credible worst case accident" [protondriver2_2002/04_ch06-12_loss_injection_civil p. 83]. PD2 credible accident: point loss of 0.1% of the beam intensity in one hour (about 1e15 protons), machine off within 1 s [protondriver2_2002/04_ch06-12_loss_injection_civil p. 84].
- Ground water: $^3$H below 20 pCi/ml and $^{22}$Na below 0.4 pCi/ml in drinking water, sum of fractions < 1; the ground-water limit corresponds to about 0.5 to 10 W/m depending on siting [protondriver2_2002/04_ch06-12_loss_injection_civil p. 83-84].
- Radiation damage of magnet insulation: epoxy and cable insulation 20 Mrad/yr or 400 Mrad over 20 years at hot spots [protondriver2_2002/04_ch06-12_loss_injection_civil p. 83]; coil epoxy limit 400 Mrad [nagaitsev_lebdev_rcs p. 25]; kapton and insulation survival dose 20 to 30 MGy [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178]. Note (not in source): 400 Mrad = 4 MGy; the PD2/Nagaitsev limit is 5 to 7 times lower than the PIP-II one; they refer to different materials (epoxy vs kapton) and the sources do not compare them.
- Doses actually reached near collimators: PD2 200 Mrad/yr in collimators and hottest coil spots, about 150 krad/yr at cables [protondriver2_2002/04_ch06-12_loss_injection_civil p. 91]; Nagaitsev-Lebedev injection absorber: first quad downstream lives about 8 years, first magnet upstream about 100 years [nagaitsev_lebdev_rcs p. 25]; PIP-II injection absorber 5.68 m straight: about 4 MGy/yr in the downstream gradient magnet (5 to 7 years life), reduced to 0.12 MGy/yr by lengthening the straight by 0.86 m [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178-179].
- Machine protection: collimators and bellows must survive at least one full pulse [wei_ring_design/01_p001-028 p. 23]. The Nagaitsev-Lebedev RCS has no abort; its collimation system absorbs the beam in an incident and can take infrequent loss of a full pulse (34 kJ at 8 GeV) but not continuous full loss [nagaitsev_lebdev_rcs p. 23].
- Air activation: activated air near collimators must be calculated [protondriver2_2002/04_ch06-12_loss_injection_civil p. 139]. J-PARC uses heat-pipe air cooling to avoid activated cooling water [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 473]. Nagaitsev-Lebedev absorber: surface-water activation reaches its limit about every 6 months [nagaitsev_lebdev_rcs p. 24].

### Where loss happens in existing machines

- Existing synchrotrons lose up to several tens of percent, mostly at injection, RF capture, start of ramp and transition crossing; lowest fractional loss attained about 3e-3 at about 5e13 protons per pulse (PSR) [wei_ring_design/01_p001-028 p. 4-5].
- Present Booster: about 30% of the per-cycle loss during injection and about 65% within 4 to 5 ms after injection, conjectured to be space charge [protondriver2_2002/03_ch05_technical_systems p. 59].
- Mechanisms listed by Wei [wei_ring_design/01_p001-028 p. 5; wei_ring_design/02_p026-050 p. 29] and Tang [tang_ring_design p. 3]: space-charge tune shift of 0.25 or more at injection, limited acceptance, H$^-$/H$^0$ stripping and foil scattering, field and tracking errors during the ramp, instabilities, accidental loss (kicker misfire), halo at extraction, residual gas. Losses linear in intensity (foil, stripping, gas, kicker misfire, supply noise) vs faster than linear (space charge, instabilities, electron cloud).

## Two-stage collimation: principle and phase-advance rules

**Principle.** In a ring the halo grows slowly, so the impact parameter on a jaw is a few $\mu$m; a thick jaw at the beam edge would let particles scatter out of its surface. A thin primary scatters the halo and increases the impact parameter on downstream secondaries, which absorb it [tang_ring_design p. 17-18; wei_ring_design/01_p001-028 p. 11]. Two secondaries are needed, for positive and negative angular kicks [tang_ring_design p. 18]. Many turns are needed for the halo to be absorbed [tang_ring_design p. 18].

**Phase advance rules in the sources:**

| Source | Rule | Origin |
|---|---|---|
| PD2 ring (Drozhdin, Mokhov) | secondaries at phase advances that intercept most out-scattered particles on the first turn; optimum around $k\pi \pm 30^\circ$ | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 84] |
| PD2 lattice requirements | large $\beta$ and dispersion at the primaries; phase advance over the collimation system not less than 180 deg in both planes | [protondriver2_2002/01_ch01-03_layout_optics p. 24] |
| PD2 Main Injector | secondaries "at optimal phase advance downstream of primaries", halo caught on the first turn | [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 203] |
| Tang (review) | two secondaries at about $\pi/6$ and $2\pi/3$ from the primary; whole system in an uninterrupted long straight | [tang_ring_design p. 18] |
| Wei (review) | optimize relative phase advance and acceptances of scraper and collimators; collimators in dispersion-free regions | [wei_ring_design/01_p001-028 p. 12] |
| Eldred-Valishev | at least $2\pi/3$ phase advance from the injection foil to the first arc, for two-stage collimation of foil-scattered particles | [eldred_valishev_rcs p. 18, 25] |
| J-PARC 3-50 BT line | scraper section of FODO cells with 120 deg per cell; jaws in the defocusing plane of the local quadrupole, x and y alternating | [jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport p. 225-226] |

The J-PARC RCS and MR sections and the Nagaitsev-Lebedev paper give no phase advances.

Note (not in source), derivation of the optimum phase advance in one plane. A halo particle reaches the primary jaw (normalized half aperture $n_1$, in units of $\sqrt{\beta\varepsilon}$) at its turning point, $X = n_1$, $P = 0$, and leaves with a scattering kick $\Delta P = \sqrt{\beta_1}\,\Delta x'$. After a phase advance $\mu$, $X(\mu) = n_1\cos\mu + \Delta P\sin\mu$. A secondary at normalized half aperture $n_2 > n_1$ catches it on the first pass if $X(\mu) \ge n_2$, i.e. if $\Delta P \ge (n_2 - n_1\cos\mu)/\sin\mu$. The smallest kick that is caught is found from $\frac{d}{d\mu}\frac{n_2 - n_1\cos\mu}{\sin\mu} = \frac{n_1 - n_2\cos\mu}{\sin^2\mu} = 0$, so
$$\cos\mu_{opt} = n_1/n_2, \qquad \Delta P_{min} = \sqrt{n_2^2 - n_1^2}.$$
Particles kicked the other way are caught at $\pi - \mu_{opt}$ (or $\pi + \mu_{opt}$ on the opposite jaw). Numbers: PD2 secondary retraction 2 mm behind a 16.6 mm primary edge gives $n_2/n_1$ = 1.12 and $\mu_{opt}$ = 27 deg; J-PARC RCS secondaries at about 390 vs primary 324 $\pi$ mm mrad give $n_2/n_1 = \sqrt{1.2}$ = 1.10 and $\mu_{opt}$ = 24 deg; J-PARC MR catcher 70 vs scraper 56 gives 1.12 and 27 deg; Tang's $\pi/6$ corresponds to $n_2/n_1$ = 1.15. This is consistent with PD2's "$k\pi \pm 30^\circ$" (secondaries at 14, 24, 172 and 348 deg). The derivation ignores the angle of the particle at the primary and multiple passes; the sources rely on tracking (STRUCT) instead.

**Momentum collimation.** Options [wei_ring_design/01_p001-028 p. 12; tang_ring_design p. 19]: (1) inject in a high-dispersion region and collect off-momentum particles 180 deg downstream (ISIS, ESS); (2) put a momentum scraper at high dispersion and let the transverse system act as secondary (J-PARC, Nagaitsev-Lebedev); (3) beam-in-gap kicker (SNS accumulator; SNS saw no important loss without it). Sources of momentum halo: particles not captured by RF, energy loss in the foil or collimators, particles in the gap [tang_ring_design p. 19]. Zero dispersion in the straights makes momentum collimation there impossible without extra measures [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 201]. J-PARC keeps $\beta_x$ low at the dispersion maximum "for effective longitudinal collimation" [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119]. Note (not in source): at a jaw with dispersion $D$ and beta $\beta$, a particle with betatron amplitude $\sqrt{\beta\varepsilon}$ hits the jaw at a momentum deviation lower by $\sqrt{\beta\varepsilon}/D$; the momentum cut is sharper when $D/\sqrt\beta$ is large (J-PARC 5.5 m / $\sqrt{13.6}$ m = 1.49 m$^{1/2}$; PD2 primaries 1.9 / $\sqrt{8.9}$ = 0.64 m$^{1/2}$).

**Other rules from the sources.**
- Keep a gap between the collimator acceptance and the physical acceptance so that particles scattered by the collimators return to them instead of being lost elsewhere [tang_ring_design p. 18; wei_ring_design/01_p001-028 p. 11; jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 118, 151].
- Transverse collimation in an uninterrupted long straight, preferably dispersion-free; both planes can be collimated at the same locations; results depend on the H-V correlation from painting [tang_ring_design p. 18-19].
- Emittance growth happens mainly at low energy (injection and early ramp), so the system needs to work over a small energy range [tang_ring_design p. 19].
- At high energy more stages are needed because the needed impact parameter grows with the stopping range; above a few hundred MeV put tertiary collimators right after each secondary [tang_ring_design p. 18-19].
- A one-stage system with two massive collimators at large phase separation reached about 90% at 70 MeV (ISIS); typical two-stage efficiency about 90% [tang_ring_design p. 18]. The design studies quote 98 to 99.5% (J-PARC RCS, PD2) from STRUCT tracking without space charge.
- At about 1 GeV the proton stopping length is about 1 m, so serrated jaw surfaces may not help; SNS uses two-stage collimation so the halo hits the front edge of the secondaries [wei_ring_design/02_p026-050 p. 36].
- About 5% of the scattered particles hit the first quadrupole downstream of a primary (J-PARC MR and transfer line); it needs radiation-hard design [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 256; jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport p. 226].
- Distributed collimators in free drifts around a ring were judged much more complicated and expensive than one localized system [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 203].
- Upgrade reserve: reserve from the start collimators for higher energy [tang_ring_design p. 4].

## Collimation systems in the references

### Proton Driver II ring (0.6 to 8 GeV, 474.2 m, 15 Hz, 0.5 MW)

This is the only collimation system in the references designed for a ring of the Booster circumference and top energy. Authors of the chapter: A.I. Drozhdin, M.A. Kostin, N.V. Mokhov [protondriver2_2002/04_ch06-12_loss_injection_civil p. 83].

Machine: 474.2 m, 8 GeV, 15 Hz, 2.5e13 protons per cycle, 0.48 MW, transition-free lattice ($\gamma_t$ = 13.8), racetrack with two 75.4 m zero-dispersion straights; injection at 600 MeV, tunes (11.415, 7.303) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 83, 94].

**Design strategy.** Localize and control losses with a dedicated collimation system; shield the collimation section locally; make uncontrolled losses elsewhere very low. Results from STRUCT (tracking with scattering in collimator material) and MARS (radiation transport) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 83]. Without collimation, a 1% loss at top energy (4.8 kW) gives peaks of several kW/m at some quadrupoles, a few thousand times the tolerable level [protondriver2_2002/04_ch06-12_loss_injection_civil p. 84].

**Where it goes.** Both 75.4 m straights are taken by RF, injection and extraction. The collimators are therefore in the drift spaces of the arc, in the slots upstream and downstream of the short dipoles, in the first 58 m of the arc downstream of the injection straight [protondriver2_2002/04_ch06-12_loss_injection_civil p. 84, 87]. The collimation section is a dispersive region: the primaries sit at $D_x$ = 1.9 m (Table below).

**Elements.** Horizontal and vertical primary collimators, four secondary collimators (H1, V1, V2, H2) and two supplementary collimators (sup1, sup2): 8 collimators in the simulated system [protondriver2_2002/04_ch06-12_loss_injection_civil p. 84-85]. The controls section counts "10 collimators" for the whole system [protondriver2_2002/04_ch06-12_loss_injection_civil p. 89]; the source does not list the other two.

**Optics at the collimators, Table 6.1** [protondriver2_2002/04_ch06-12_loss_injection_civil p. 85], in the order along the beam given by Fig. 6.1 (positions read from figure, approx., path length from the figure origin) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 85]:

| Collimator | s (m), from Fig. 6.1, approx. | $\beta_x$ (m) | $\beta_y$ (m) | $D_x$ (m) | $\Delta\mu_x$ from H primary (deg) | $\Delta\mu_y$ from V primary (deg) | length (m) | offset d from primary edge (mm) | material |
|---|---|---|---|---|---|---|---|---|---|
| Horizontal primary (prH) | ~12 | 8.9 | 12.6 | 1.9 | 0 | - | thin foil, 0.3 mm (simulated) / 1 mm (mechanical design) | 0 (edge of painted beam) | tungsten |
| Vertical primary (prV) | ~16 | 8.0 | 8.5 | 1.9 | - | 0 | same | 0 | tungsten |
| Secondary V1 | ~18 | 5.2 | 12.6 | 1.5 | - | 14 | 0.5 | 2 | stainless steel or copper |
| Secondary H1 | ~19-20 | 7.8 | 9.2 | 1.9 | 24 | - | 0.5 | 2 | stainless steel or copper |
| Supplementary 1 (sup1) | ~32 | 3.9 | 17.9 | 0.0 | 176 | 84 | 0.3 | 4 | stainless steel or copper |
| Supplementary 2 (sup2) | ~33 | 12.2 | 7.0 | 0.0 | 203 | 105 | 0.3 | 4 | stainless steel or copper |
| Secondary V2 | ~46 | 10.7 | 7.7 | 2.1 | - | 172 | 0.5 | 2 | stainless steel or copper |
| Secondary H2 | ~51 | 4.0 | 15.0 | 1.4 | 348 | - | 0.5 | 2 | stainless steel or copper |

Lengths, offsets and materials: [protondriver2_2002/04_ch06-12_loss_injection_civil p. 85, 87-89]. Table 6.1 lists the elements in the order prH, prV, H1, V1, sup1, sup2, V2, H2; Fig. 6.1 draws V1 before H1. The supplementary phase advances are printed as 176 / 84 (sup1) and 203 / 105 (sup2) in the $\Delta\mu_x$ / $\Delta\mu_y$ columns.

Note (not in source): reduced to the range 0 to 180 deg, the secondary phase advances are H1 24, H2 348 = -12 (i.e. 168 deg from the next half-turn image), V1 14, V2 172. Each plane has one secondary just after the primary (14 to 24 deg) and one near 180 deg (172 deg vertical; 348 deg = 2 x 180 - 12 horizontal). The supplementary collimators are near 180 deg horizontally (176, 203) and near 90 deg vertically (84, 105).

**Rule for the phase advance.** "Secondary collimators are placed at phase advances that intercept most particles out-scattered from the primaries on the first turn. Optimal phase advances: around $k\pi \pm 30^\circ$" [protondriver2_2002/04_ch06-12_loss_injection_civil p. 84].

**Apertures.** Primaries at the edge of the beam after painting; secondaries retracted by d = 2 mm, supplementary by d = 4 mm from that edge; the secondary jaw aperture is tapered along the 0.5 m length to follow the beam envelope after painting, because $\beta$ varies along the collimator [protondriver2_2002/04_ch06-12_loss_injection_civil p. 84]. Painted emittance 40 $\pi$ mm mrad normalized (100%) at 600 MeV; beam half size after painting at the foil 17.45 mm (x) and 19.64 mm (y) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 94]. Fig. 6.2 shows the halo at the primary jaw edge at X about -16.5 mm and Y about -16 mm (read from figure, approx.) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 86]. Machine aperture 152.4 mm x 101.6 mm full (6 in x 4 in) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 86, 94].

Note (not in source): 40 $\pi$ mm mrad normalized at 600 MeV ($\beta\gamma$ = 1.299) is 30.8 $\pi$ mm mrad geometric. At the H primary, $\sqrt{30.8\ \mu\text{m} \times 8.9\ \text{m}}$ = 16.6 mm; at the V primary $\sqrt{30.8 \times 8.5}$ = 16.2 mm. Both match the jaw positions in Fig. 6.2, so the primary acceptance equals the painted emittance (ratio 1.0, no margin). A 2 mm retraction at a secondary with $\beta$ = 9 m and edge at 16.6 mm corresponds to an acceptance $(18.6)^2/9$ = 38.4 $\pi$ mm mrad geometric, i.e. 1.25 times the primary acceptance in emittance (1.12 in amplitude). The vertical half aperture 50.8 mm at $\beta_y$ = 19 m (the vertical maximum in Fig. 6.1) is $50.8^2/19$ = 136 $\pi$ mm mrad geometric = 4.4 times the primary acceptance in emittance (2.1 in amplitude), at 600 MeV.

**Loss assumptions in the simulation.** 10% of the beam lost at injection and 1% at top energy; 2/3 of this hits the horizontal primary (half off-momentum with $\Delta p/p = \pm 0.002$, half on-momentum) and 1/3 hits the vertical primary [protondriver2_2002/04_ch06-12_loss_injection_civil p. 84].

**Results, Table 6.2** [protondriver2_2002/04_ch06-12_loss_injection_civil p. 86]. $P_{coll}$ = power lost in the 58 m collimation section, $P_{rest}$ = power lost in the rest of the ring, $p_{peak}$ = peak loss rate in the rest of the ring:

| Case | Primary thickness | $P_{coll}$ (kW) | $P_{rest}$ (kW) | $p_{peak}$ (W/m) |
|---|---|---|---|---|
| 8 GeV, no collimation | - | 0.310 | 4.489 | 5900 |
| 8 GeV, no supplementary | 0.1 mm | 4.768 | 0.035 | 8 |
| 8 GeV, no supplementary | 0.3 mm | 4.753 | 0.048 | 7 |
| 8 GeV, no supplementary | 0.5 mm | 4.749 | 0.051 | 9 |
| 8 GeV, no supplementary | 1.0 mm | 4.742 | 0.058 | 7 |
| 8 GeV, no supplementary | 1.5 mm | 4.743 | 0.057 | 8 |
| 8 GeV, with supplementary | 0.3 mm | 4.778 | 0.024 | 2 |
| 0.6 GeV, with supplementary | 0.3 mm | 3.596 | 0.005 | 0.2 |

About 99% of the halo energy is intercepted in the 58 m section; about 1% is lost in the remaining 416 m, mean 0.12 W/m. Some hot spots exceed tolerable rates and need special care; loss rates in the collimation section itself are very high and need local shielding [protondriver2_2002/04_ch06-12_loss_injection_civil p. 87]. The efficiency is insensitive to primary thickness between 0.1 and 1.5 mm; the supplementary collimators reduce the peak loss in the rest of the ring from 7 to 2 W/m at 8 GeV.

Note (not in source): 0.024 kW / 416 m = 0.058 W/m, half the quoted 0.12 W/m mean; the source does not explain which case the 0.12 W/m belongs to. 4.778 / (4.778 + 0.024) = 99.5% efficiency at 8 GeV.

Fig. 6.3 (read from figure, approx.): loss in the collimation region (0 to 60 m) peaks at 1e3 to 1e5 W/m (up to 1e5 to 1e6 W/m without supplementary collimators); outside, isolated spikes of about 1 to 3 W/m at top energy with supplementary collimators, up to 5 to 10 W/m without, about 1 to 2 W/m near 230 m at injection [protondriver2_2002/04_ch06-12_loss_injection_civil p. 87].

**Lattice of the collimation section (Fig. 6.1)** [protondriver2_2002/04_ch06-12_loss_injection_civil p. 85]. The arc is built of quadrupole doublets, small sextupoles, long dipoles and short dipoles; the collimators occupy drift slots next to the short dipoles; the two supplementary collimators sit between a pair of long dipoles. A "module A" spans from about the sextupole after the first long-dipole pair to the doublet after the next short dipole. Optics read from the figure (approx.): $\beta_y$ peaks 18 to 19 m about every 10.7 m (at about 11, 21.5, 32, 43, 54, 66, 75 m); $\beta_x$ peaks 13.5 to 15 m (at about 13.5, 24.5, 35, 46, 56.5, 67 m); $\beta$ minima 4 to 7 m; $D_x$ peaks about 2.3 m near 13 to 14 m and 45 m, near zero around 30 to 35 m and 63 to 70 m. Long dipoles at roughly 25-30, 35-40, 57-62 and 68-75 m. The full arc cell and the PD2 lattice are described in `reference_lattices.md`.

**Hardware lengths in the lattice** [protondriver2_2002/04_ch06-12_loss_injection_civil p. 87-89]:
- Secondary collimator assembly with bellows: about 1 m (jaw 0.5 m). Supplementary jaw 0.3 m.
- Primary assembly: about 0.6 m (0.1 m L blocks with 1 mm tungsten bolted to stainless steel blocks).
- Jaws follow the Tevatron Run II design: two pieces 30 to 40 mm wide welded into a 130 mm "L". Machining tolerance 25 um. Fixed position during the cycle, motion for set-up; assembly welded in a stainless steel box with bellows.
- Cross section (Fig. 6.4): accelerator aperture 152.4 x 101.6 mm; "possible size of circulating beam 45 x 48 mm.mm"; jaw width 40 mm; L legs 130 mm; vacuum tank interior 110 mm and 160 mm; cooling water tubes outside the box.
- Motion: stepping motors in both planes, range 50 mm, step down to 25 um, maximum speed 2.5 mm/s; LVDT readback (radiation hardness to be checked); limit switches. Controls: one VME crate (MVME162/VxWorks) per up to 4 motors, 3 stations for 10 collimators.
- Heat: total 8.4 kW in all collimators (3.6 kW at injection, 4.8 kW at top energy); LCW channels on the box; 1.6 gpm per collimator for a 20 C rise.

**Local shielding of the collimation section** (MARS optimized steel) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 89-91]:
- Section 1: 5 m long, starting 0.5 m upstream of secondary H1. Steel 1 m (vertical) and 1.3 m (horizontal) thick on each side of the secondary collimators; 0.6 m around magnets.
- Section 2 (the rest downstream): 0.65 m (vertical) and 0.95 m (horizontal) on each side of collimators; 0.25 m around dipoles; 0.4 m (vertical) and 0.7 m (horizontal) around quadrupoles.
- Tunnel in the first 58 m of arc: 19 ft wide, 12 ft high, concrete walls 27 in, ceiling and floor 42 in (against 16 ft x 9 ft, walls 15 in, ceiling and floor 30 in in the rest of the arc). 19 ft of dirt above (safety factor 3).
- Residual dose (Fig. 6.5a, read from figure, approx.): on components from 0.04 mSv/hr at Z = 11 m to peaks of about 80 mSv/hr at Z about 19 m and 35 m, 10 to 40 mSv/hr over much of 20 to 55 m, about 4 mSv/hr at 66 m; on the shielding surface 0.02 to 0.2 mSv/hr, below the 1 mSv/hr limit.
- Absorbed dose: 200 Mrad/yr maximum in collimators and the hottest coil spots; about 150 krad/yr at cable locations.
- Star density in the first 20 cm of dirt around the collimation tunnel (Fig. 6.6a, approx.): 10 to 50 star/cm$^3$/s at the ends, peaks about 200 at Z about 27 m and 33 to 37 m.

Note (not in source): the steel shield thickness of 1.3 m on each side of a secondary, plus the collimator box, needs a transverse width of about 2 x 1.3 m + 0.3 m = 2.9 m (9.5 ft) around the beam line; this is why PD2 widens the tunnel to 19 ft in the collimation region. A 10 ft (3.05 m) Booster tunnel cannot hold this shield and an aisle.

### J-PARC RCS (0.4 to 3 GeV, 348.333 m, 25 Hz, 1 MW)

Machine: 348.333 m, three-fold symmetric, three dispersion-free 3-cell insertions (I: injection and collimation, E: extraction, R: RF), arcs of two 3-cell modules with a missing-bend middle cell, $\gamma_t$ = 9.14, 8.3e13 protons per pulse, tunes (6.68, 6.27), maximum $\beta$ 26.3 m, maximum $\eta$ 5.555 m [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119, 122].

**Loss limit and strategy.** Average loss must be of order 1 W/m for hands-on maintenance; since that is hard to control, losses are localized in a restricted area with quick-coupling and remote-handling modules [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 148]. Full-energy uncontrolled loss < 1 W/m means an integrated uncontrolled loss < 3.5e-4 at 1 MW [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 140]. "An adequate ratio between the physical and collimator apertures is another important factor to localize losses" [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 118].

**Aperture hierarchy** (un-normalized full emittances, equal in both planes) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 122; jparc_tdr/12_ch10a_parameter_list p. 741]:

| Level | Emittance ($\pi$ mm mrad) | Ratio to previous |
|---|---|---|
| Injected beam (collimated in the L3BT line) | 4 | |
| Painted beam (3 GeV users) | 216 (144 for MR injection) | 54 |
| Collimator acceptance (primary jaws) | 324 | 1.5 |
| Physical aperture, whole ring | > 486 | 1.5 |
| Momentum acceptance | $\pm$1% | |

Each primary restricts the aperture to 324 $\pi$ mm mrad and 1% momentum; the secondary aperture is set by simulation; the whole-ring acceptance 486 $\pi$ mm mrad is "for second collimation through the whole ring" [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 140, 148]. Every element including the injection bump orbit and the extraction line must have the full aperture [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 141, 153]. The extraction line needs at least 324 $\pi$ mm mrad (the collimator acceptance) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 153].

Note (not in source): in amplitude the ratios are $\sqrt{1.5}$ = 1.22, so the physical aperture is 1.5 times the painted amplitude and 1.22 times the collimator amplitude.

**Where it goes.** The transverse primaries are in the half of the injection insertion I that follows the injection hardware (injection uses the first one and a half cells, the collimators the rest); the longitudinal (momentum) primary is near the dispersion maximum in the missing-bend cell of the arc upstream of the I insertion [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119, 148]. The missing-bend cells hold the sextupoles and the momentum primary; $\beta_x$ is kept low there "for effective longitudinal collimation" [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119]. Fig. 2.2.3.2.1 (s = 0 at the injection point; read from figure, approx.): transverse primary at s about 13 to 14 m, just downstream of the QFM at the insertion centre; five secondaries spread over s about 14 to 31 m; momentum primary at s about 324 m [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 149].

**Optics at the collimators.** The source gives no table of Twiss values or phase advances at the collimators. From the lattice figures (read from figure, approx.) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 121, 149]:

| Location | $\beta_x$ (m) | $\beta_y$ (m) | $\eta_x$ (m) |
|---|---|---|---|
| QFM, insertion centre (transverse primaries just downstream) | 28.6 (26.3 in the table; about 30 in Fig. 2.2.3.2.1) | 4.3 | 0 |
| QDL, insertion | 4.5 | 25.5 | 0 |
| QFL, insertion | 23.6 | 3.6 | 0 |
| Missing-bend cell centre (momentum primary) | 13.5 to 13.7 | 6.2 | 5.45 to 5.555 |
| Arc QFN (for comparison) | 21 | 4 to 4.5 | 0.8 to 0.9 |

Insertion element order (QDX, QFL, QDL, QFM, QDL, QFL, QDX), quadrupole spacings about 6.4 m (QDX-QFL), 8.0 m (QFL-QDL), 8.0 m (QDL-QFM), insertion length (QDX to QDX) about 44.7 m [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 121]. In the injection layout drawing QFM is at 93.892 m and QDL at 86.032 m along the superperiod [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 470], so the collimator half of the I insertion runs from about QFM (93.9 m) to the downstream QDX (about 116 m), about 22 m with QDL and QFL inside it.

Note (not in source): the 3-cell insertion has the three quadrupoles QDL, QFM, QDL (plus QFL, QDX) at about 8 m spacing, so the phase advance per insertion cell is presumably near 90 deg (tunes 6.68 over 27 cells average 89 deg per cell), which puts secondaries one or two drifts downstream of the primary at roughly 20 to 90 deg. The source does not give phase advances; this is an estimate only.

Note (not in source): with $\beta_x$ = 13.6 m and $\eta_x$ = 5.5 m at the momentum primary, the 324 $\pi$ mm mrad betatron half width is $\sqrt{324 \times 13.6}$ = 66 mm and a 1% momentum offset adds 55 mm; at a 1% edge the momentum term is comparable to the betatron term. The ratio $\eta/\sqrt{\beta}$ = 1.49 m$^{1/2}$ here, against $0.9/\sqrt{21}$ = 0.2 m$^{1/2}$ at an arc QFN.

**Elements, Table 10.2.5.1** [jparc_tdr/12_ch10a_parameter_list p. 750] together with the design text [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 148]:

| Element | Number | Material | Size H x W x D (mm), D along beam | Power | Remarks |
|---|---|---|---|---|---|
| Transverse primary (scraper), H and V | 2 | tungsten, thin plate | 100 x 60 x 1 | 80 W total for the 3 primaries | 1 mm from the scattering angle of halo particles |
| Longitudinal (momentum) primary | 1 | tungsten, thin plate | 100 x 60 x 0.1 (Table 10.2.5.1); 0.01 mm in the text (p. 148) | (in the 80 W) | at the dispersion maximum of the arc upstream of the I insertion |
| Secondary (absorber) | 5 | copper, rectangular block | 100 x 60 x 200 | 4 kW total, 1.2 kW capacity each | downstream of the transverse primaries; 200 mm to stop several-hundred-MeV protons |

Weight 10 t per collimator including the outer radiation shield [jparc_tdr/12_ch10a_parameter_list p. 750]. Particles scattered by the momentum primary diffuse between the collimator and physical apertures until they hit the transverse collimators [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 148].

Note (not in source): 4 kW at the collimators is 0.4% of the 1 MW extracted power, or 3% of the 133 kW injected power; the 4 kW matches the "Total loss assumed 4 kW" of the simulation.

**Vacuum apertures around the ring**: 267 mm diameter pipe outside the dipoles; in the dipoles an ellipse with "major axis 120 mm and minor axis 93.5 mm", both larger than the beam size for 486 $\pi$ mm mrad and 1% momentum [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 148]. Note (not in source): with $\beta \approx$ 20 m a 486 $\pi$ mm mrad beam has a half size of 99 mm, so the 120 / 93.5 mm must be semi-axes. Quadrupole bores 290 mm (arc types A), 330 mm (QFM, QFX), 410 mm (QFL, QDL, the insertion quadrupoles around injection and collimation); dipole gap 210 mm, useful horizontal aperture 240 mm [jparc_tdr/12_ch10a_parameter_list p. 742-743]. The insertion quadrupoles have large apertures "for the injection bump orbit, the extraction beam displacement, and for effective collimation" [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 120].

**Simulation (STRUCT)** [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 149-151]:
- Halo inputs: transverse halo from 324 to 364 $\pi$ mm mrad with $\Delta p/p$ from -1% to +1% inside the RF bucket shape, anti-correlated between planes; off-momentum halo from 1% to 1.5% within 324 $\pi$ mm mrad. Total loss assumed 4 kW.
- Collimation efficiency defined as (loss in W in the collimator region) / (loss in W in the whole ring). Typical result about 99%; the conclusion quotes 98%.
- Loss distribution (Fig. 2.2.3.2.2, approx.): peaks of about 900, 550, 220 and 170 W in the collimator region (s about 14 to 34 m); elsewhere below about 7 W, with about 14 W at s about 322 m near the momentum primary and about 2.3 W at s about 219 m.
- Efficiency vs secondary aperture (Fig. 2.2.3.2.3, approx.):

| Secondary aperture ($\pi$ mm mrad) | 380 | 400 | 450 | 500 | 540-550 | 600 |
|---|---|---|---|---|---|---|
| Transverse halo efficiency (%) | 99.0 | 99.0 | 98.7 | 98.4 | 97.9 | 96.3 |
| Longitudinal halo efficiency (%) | 98.6 | - | 98.0 | 97.5 | 96.6 | 95.3 |

- Efficiency vs physical aperture scaled from the design (Fig. 2.2.3.2.4, approx.):

| Physical aperture / design | 0.7 | 0.77-0.8 | 0.85-0.87 | 0.9-0.95 | 1.0 and above |
|---|---|---|---|---|---|
| Transverse halo (%) | 40 | 75 (0.77), 94 (0.8) | 97 (0.85) | 99 (0.9) | 99 |
| Longitudinal halo (%) | 37 | 70 (0.8) | 94 (0.87) | 98 (0.95) | 99 |

At 70% the physical aperture nearly equals the primary aperture and the efficiency collapses; above the design value the efficiency saturates, so larger apertures are not worth the cost of larger gaps and bores [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 151].
- STRUCT includes no space charge or instabilities, so the secondary aperture will be set in machine studies [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 150].

Note (not in source): the 70% physical aperture is 0.49 x 486 = 238 $\pi$ mm mrad in emittance, below the 324 collimator acceptance, so at that point the ring aperture is smaller than the collimators; at 0.8 it is 311, at 0.9 it is 394 (1.2 times 324), at 1.0 it is 486 (1.5 times 324). The data say the physical aperture must be at least about 1.2 times the collimator acceptance in emittance (1.1 in amplitude) for 99% efficiency, and 1.5 was chosen.

**Dynamic aperture and the collimator.** With the working point near $2Q_z - Q_x = 6$, sextupole nonlinearity limits the emittance that survives inside the 324 $\pi$ mm mrad primary aperture to 140 $\pi$ mm mrad (instead of the painted 214); at (6.64, 6.27) about 305 $\pi$ mm mrad survive with fringe fields and sextupoles [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 137-138]. So the dynamic aperture must exceed the collimator acceptance, not only the painted emittance. Details in `lattice_design_principles.md`.

**Hardware** [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 472-474]:
- Radiation shield designed with STRUCT (loss distribution) and MARS (activation): inner iron 350 mm, outer concrete 800 mm around the collimators, with a cross-shaped opening for the jaw drives (Fig. 3.2.2.5.1).
- Residual dose after 1 month operation and 1 day cooling (Fig. 3.2.2.5.2): above 1 mSv/h inside the collimator region; the outer concrete surface mostly below 1 mSv/h, about the same as a region with 1 W/m loss.
- Prototype movable collimator (Fig. 3.2.2.5.3): four jaws (top, bottom, left, right), each with bellows and a stepping motor; air cooling by heat pipes to avoid activated cooling water; design points radiation hardness, cooling, installation accuracy, impedance, remote handling. Drawing dimensions (mm, read from drawing): length along beam 870, beam centre 950 above floor, overall height 1200, flange height 380, central chamber 270.
- Remote vacuum-removable system: flange clamps opened by turning screws (Fig. 3.2.2.5.4).

Note (not in source): the iron plus concrete shield is 2 x (350 + 800) mm = 2.3 m wide plus the chamber, about 2.6 to 2.9 m in total, close to the full 3.05 m of a 10 ft tunnel.

**Related loss sources in the injection insertion** (detail in `injection_straight_and_h_minus_injection.md`): unstripped H0 to a dump of about 1 kW built into the tunnel wall; excited H0 with $n \ge 6$ stripped by about 0.2 T bump fields give up to about 6 W of uncontrolled loss; Lorentz stripping in fields up to 0.55 T at 400 MeV gives a loss rate < 1e-6 (< 1 W) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 144; jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 476].

**Space in the tunnel.** One RCS collimator unit is 2300 mm long including special bellows; standard bellows are 200 mm [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 604]. The largest collimator object moved in the tunnel is 1600 mm long, 2500 mm wide, 2200 mm high [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 606]. In the tunnel layout chapter the momentum collimator is "placed in the last gap of the RF period" (the missing-bend gap, free length 3229.5 mm between QDN and QDX in the arc) and extra gate valves isolate it because it needs frequent maintenance [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 603-605]. RCS free lengths in the I insertion from the layout drawing: QFL to QDL 5299 mm free, QDL to QFM 6499 mm free, QFM to the next arc QDN 6071 mm free [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 605].

**Overall design logic (Chapter 1)** [jparc_tdr/01_ch1_overview_and_contents p. 47-48]: the injection plus collimation straight and the extraction straight will be highly radioactive, so the RF straight is kept apart from them; the bending gap is fixed (210 mm) and $\beta$ at the bends is made as small as possible to give the largest physical aperture (486 $\pi$ mm mrad); the collimator acceptance is 2/3 of the physical aperture (324) "to restrict loss to the collimator"; the painted emittance is 2/3 of the collimator acceptance (216), so emittance growth up to 1.5 times after injection is allowed.

**Halo growth against the collimator acceptance.** Space-charge simulations show the 99% emittance after 1000 turns exceeds the 324 $\pi$ mm mrad collimator acceptance at a peak current of 20 A (about 335 $\pi$ mm mrad at 20 A, 405 at 30 A, from about 160 at 0 A, read from figure, approx.); the authors conclude that blow-up and halo formation are not avoidable beyond $I_{peak}$ = 20 A with anti-correlated painting at the proposed tunes, and the loss there may not be tolerable [jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport p. 212-214]. A symmetric (Gaussian or parabolic) initial distribution showed no blow-up (99% emittance 314 to 325, flat) [jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport p. 212-213]. Details in `space_charge_apertures_and_beam_parameters.md`.

### J-PARC transfer-line scrapers (3 GeV, RCS to MR line, single pass)

Included because it is the one design in the references that gives a phase-advance rule for scrapers in a periodic FODO section with numbers [jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport p. 225-231; jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 522].
- Scraper section: three normal FODO cells with 120 deg phase advance per cell, with periodic conditions; quadrupoles QDS1-3 and QFS1-3, 0.6 m core length, $\pm$9.972 T/m at 3 GeV ($k$ = 0.782 m$^{-2}$, Note (not in source) from $B\rho$ = 12.76 T m). Lattice functions in the scraper section reach about 25 to 35 m (read from figure, approx.); dispersion zero there [jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport p. 225-228].
- Scrapers placed as far upstream as possible. First scraper in the drift after QDS1, eight or nine jaws in the following drifts: three primary x-jaws, three primary y-jaws, three secondary collectors. Each jaw scrapes in the defocusing direction of the local quadrupole, so x-jaws and y-jaws alternate in the drifts; two horizontal jaws (right and left) in one drift and two vertical jaws (up and down) in the next, a pattern with 120 deg period repeated three times. At least 6 jaws are needed to cover the whole phase space for primary scraping [jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport p. 226-227; jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 522].
- Acceptances: primaries 54 $\pi$ mm mrad, collectors 60 $\pi$ mm mrad ("slightly larger than primary acceptance to avoid primary scattering at collectors"); magnets before the scraper section sized for 216, after it for 120 $\pi$ mm mrad, pulse bend for 324 [jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport p. 225-227; jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 521].
- Loss: 1% of the beam (450 W for a 45 kW beam); design 500 W per scraper. About 0.2% (max 0.5%) of the scattered particles reach the MR injection septum; 5 to 6% of the scattered particles hit the quadrupole upstream of the next scraper, which needs radiation-hard treatment [jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport p. 226-230; jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 522].
- Residual dose: 1e12 protons of 3 GeV on one jaw give 5 mSv/h at the side of the scraper (MARS) [jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport p. 231].

### J-PARC main ring (3 to 50 GeV, 1567.5 m, 0.3 Hz, 0.75 MW)

Machine: 1567.5 m, three-fold, imaginary $\gamma_t$, 3.3e14 protons per pulse, injection at 3 GeV [jparc_tdr/01_ch1_overview_and_contents p. 52].
- Where: injection, abort and collimation share one 116 m insertion. Each insertion is 3 regular FODO cells plus matching sections; the 3 regular FODO cells hold the collimators because they have regular $\beta$ and zero dispersion [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 237]. In the injection insertion (Fig. 2.3.3-1, approx.): injection section 20 to 40 m, scraper section 40 to 76 m, abort section 76 to 93 m; $\beta$ in the regular cells alternates between about 5 and 25 m, dispersion zero [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 257].
- Elements: five scrapers. The two upstream ones are primary scrapers, the other three secondary collectors with larger acceptance. Jaws scrape in the defocusing direction, x and y jaws alternating in the drifts [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 256].
- Apertures: MR physical aperture 81 $\pi$ mm mrad everywhere except the extraction channel; injected core 54 $\pi$ mm mrad (set by the transfer-line scrapers); collimator aperture set between 54 and 81 $\pi$ mm mrad in commissioning. Tracking used scraper 56 $\pi$ and catcher 70 $\pi$ mm mrad [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 238; jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 256, 259]. Note (not in source): ratios 70/56 = 1.25 (secondary to primary) and 81/56 = 1.45 (physical to primary) in emittance.
- Loss: 0.2% of the injected beam at the scrapers, 90 W (at 3 GeV, for a 750 kW beam); more than 80% of the scattered particles hit the catcher; about 5% of scattered particles are lost on the quadrupole behind the primary scraper (radiation damage risk) [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 256, 259].
- Scraper unit hardware [jparc_tdr/10_sec3.3_mr_components p. 556-558]: one jaw per unit, so two units per drift; tantalum jaw 200 (L) x 70 (W) x 15 (H) mm explosively welded to a stainless steel duct 70 x 70 mm inside, 90 x 90 mm outside, 1000 mm long; iron shield block 1000 (L) x 1100 (W) x 1100 (H) mm, 10 t, at least 50 cm iron between jaw and outside; four jacks, $\pm$15 mm travel (covers 54 to 81 $\pi$ mm mrad in all planned drifts), 0.1 mm/s. Residual dose for 1e12 protons of 3 GeV on one jaw: 5 mSv/h on the side; on the downstream face about 150 mSv/h at 5 cm from the duct, 15 at 25 cm, 2.5 at 45 cm; upstream face about 3, 0.5, 0.15 mSv/h (read from figure, approx.).
- Tunnel: the ring scraper tunnel section is designed for 450 W (1% at 3 GeV) with walls 2100 and 1700 mm, roof 2800 mm, floor 2500 mm, interior 7000 mm wide, and an extra 1200 x 1200 mm iron block around the beam (200 mm bore); the regular arc is designed for 0.5 W/m (3.634 W per quadrupole) with walls 1000/800 mm, roof 800 mm. Dose limit in soil 5 mSv/h (line source) or 11 mSv/h (point source) [jparc_tdr/13_ch10b_parameter_list p. 788-790].
- Loss monitors: 176 slow loss monitors (one per quadrupole), resolution 0.01% of maximum intensity (3.3e10 protons); fast monitors at injection, abort and extraction [jparc_tdr/13_ch10b_parameter_list p. 786].

### Proton Driver II Main Injector upgrade (8 to 120 GeV, MI, 1.9 MW)

Chapter 19 of PD2 (A. Drozhdin, D. Johnson, K. Vaziri) [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 197-203]. Different machine (3.3 km MI, slow ramp), included because it gives a second two-stage design from the same group with hardware numbers.
- Requirements: PD beam power injected into the MI about 0.13 MW; tight aperture at the injection and extraction Lambertsons; all eight MI straights taken by RF, injection or extraction; horizontal orbit bumps toward the Lambertson septa prevent horizontal collimators close to the beam in injection and extraction straights, so only MI-30 is usable. MI-30 has a kicker at its centre and a closed-orbit bump; the collimators are retracted during antiproton cycles [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 201].
- Zero dispersion in the straights complicates momentum collimation; "beam-in-gap cleaning" may be needed for off-momentum particles [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 201].
- Layout: one primary and two secondaries per plane, secondaries at the optimal phase advance downstream so the halo is caught on the first turn after scattering. Whole system in the downstream 2.5 FODO periods of MI-30; 1.5 periods upstream left free. Positions (Fig. 19.2, approx.): prH about 1712 m, H1 about 1722 m, prV about 1730 m, V1 about 1735 m, H2 about 1781 m, V2 about 1798 m; MI $\beta$ peaks 45 to 60 m, minima 6 to 10 m, peaks alternate every about 17 m [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 202-203]. Note (not in source): H1 is 10 m (about 0.3 cell) after prH and H2 is 69 m (about 2 cells) after it; V1 is 5 m after prV and V2 68 m after it. The source does not give the phase advances.
- Loss assumption: 1% of the beam collimated at injection and 0.5% at top energy; about 5 kW on each of the two most loaded secondaries, 11 kW total. Local steel shielding about 1 m thick and about 2.5 m long over the secondaries and the first downstream quadrupole [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 203].
- Distributed collimators in free drifts around the ring were rejected as "much more complicated and expensive" at this power [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 203].
- Hardware: as Tevatron Run II: secondary = two stainless steel pieces 0.5 m long welded into an "L", in a stainless box with bellows; motion range 50 mm, steps down to 25 um, 2.5 mm/s, LVDT readback. Primary = same assembly with 0.1 m "L" blocks and 1 mm tungsten jaws bolted on. Whole assembly with bellows about 0.6 m of lattice space. Cross section (Fig. 19.3): L jaw 100 mm wide, 90 mm high, tank 125 mm wide, 70 mm inner height; "possible size of circulating beam 5-15 mm". Cooling: LCW channels outside the box remove 11 kW DC; 2.2 gal/min for a 20 C rise [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 202-203].
- Note: the PD2 ring chapter gives about 1 m for a secondary assembly with bellows, the MI chapter about 0.6 m for a whole assembly [protondriver2_2002/04_ch06-12_loss_injection_civil p. 89; protondriver2_2002/06_ch17-21_mi_magnets_systems p. 203]. Both use 0.5 m jaws.
- Radiation context: MI residual dose history at Lambertsons 20 to 500 mrem/hr at 1 ft one hour after beam off (Table 19.5); groundwater not an issue; extra 2 ft of soil gives a factor 5.2 attenuation [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 198-200].

### SNS accumulator ring (1 GeV, 248 m, 60 Hz, 2 MW) and other rings in the reviews

SNS (from Wei) [wei_ring_design/01_p001-028 p. 5-6, 11-13; wei_ring_design/02_p026-050 p. 28-29]:
- Ring of 248 m with fourfold symmetry: one straight each for injection, collimation, RF, extraction. FODO arcs with doublet straights (12.5 m uninterrupted drift). The collimation straight holds a movable scraper and fixed collimators.
- Primary scraper: four tantalum blades, each 5 mm thick, at 45 deg spacing, adjustable, shielded. Channeling crystals possible but untested.
- Secondary collimators: non-adjustable, water cooled (closed loop), effective length about 1.5 m, up to 10 kW beam power at 1 GeV; layered (stainless steel blocks, stainless steel shot, borated water); double-layered stainless chamber with helium for leak detection; removable lead shield 17.5 cm; iron inner and outer shields (Fig. 21).
- Loss budget at 2 MW: ring beam halo to the collimators 1.9e-3 (3.8 kW); collimation inefficiency 1e-4 uncontrolled over 218 m of ring (0.9 W/m). Full table under "Loss budgets" below.
- Early RCS version of SNS (acceptance example): painted full emittance about 260 $\pi$ mm mrad; vacuum pipe acceptance above 520 $\pi$ mm mrad at $\Delta p/p = \pm1\%$ at all working tunes "so particles scattered by collimators return to them without being lost elsewhere"; $\pm$2% momentum acceptance in dispersive regions; scraper and fixed-collimator acceptances 300 to 400 $\pi$ mm mrad in dispersion-free regions [wei_ring_design/01_p001-028 p. 11]. Note (not in source): ratios 1.15 to 1.54 (collimator / painted) and 2.0 (pipe / painted), i.e. pipe / collimator 1.3 to 1.7.
- Electron cloud: secondary-electron yield from grazing protons at collimators can greatly exceed 1; solenoids proposed for collimation straights [wei_ring_design/02_p026-050 p. 35, 39].

Acceptance table from Tang (Table 3) [tang_ring_design p. 8]. The source does not say whether values are normalized.

| Machine | Physical acceptance ($\pi$ mm mrad) | Collimation acceptance ($\pi$ mm mrad) | Ratio physical / collimation (Note, not in source) |
|---|---|---|---|
| Fermilab Booster | 24.3 | 15.0 | 1.62 |
| AGS Booster | 250 (H) / 125 (printed "H", probably V) | 185 (H) / 90 (V) | 1.35 / 1.39 |
| ISIS RCS | 540 (H) / 430 (V) | 300 | 1.80 / 1.43 |
| SNS AR | 310 | 240 | 1.29 |
| J-PARC RCS | 486 | 324 | 1.50 |
| CSNS RCS | 540 | 350 | 1.54 |
| ESS AR (2002) | 480 | 270 | 1.78 |

Machine energies and rates from Tang Table 1 [tang_ring_design p. 3]: ISIS 0.07 to 0.8 GeV, 50 Hz; SNS 1.0 GeV AR, 60 Hz; J-PARC RCS 0.4 to 3 GeV, 25 Hz; Fermilab Booster 0.4 to 8 GeV, 7.5 Hz (15 Hz upgrade); AGS Booster 0.2 to 1.5 GeV, 7.5 Hz; CSNS 0.08 to 1.6 GeV, 25 Hz. ISIS uses combined transverse and longitudinal collimation; new designs prefer independent systems [tang_ring_design p. 18]. Tang: physical acceptance of new high-intensity rings is a few hundred $\pi$ mm mrad, against a few tens for low-intensity rings, nearly equal in H and V [tang_ring_design p. 7-8].

### Fermilab RCS proposals (Booster replacements)

**Nagaitsev-Lebedev RCS (2 to 8 GeV, 553.2 m, 10 Hz, 340 kW)** [nagaitsev_lebdev_rcs p. 3-4, 15-18, 24-26]:
- Racetrack; one long straight for RF, the other for injection, extraction and collimation; FODO with 102 deg per cell, regular half cell about 4.2 m, $\beta_{max}$ about 15 m in regular cells; small aperture (round chamber of 22 mm outer radius in the regular magnets, quadrupole pole radius 25 mm, 45 mm for Q3-Q6 and Q11-Q14). Normalized acceptance 40 mm mrad at injection for a 22 mm mrad (95% normalized) beam.
- Elements: one primary momentum collimator downstream of Q130 (two horizontal jaws, both sides; Q130 is in the arc upstream of the injection straight, where there is dispersion); horizontal and vertical primary betatron collimators downstream of Q7 (two-sided); four main (secondary) collimators, 2 H and 2 V, between Q8 and Q10, one H and one V per half cell, each with two jaws with independent angle and position control so they follow the envelope.
- Positions (Fig. 10, read from figure, approx.): Q7 33.0 m, Q8 37.2 m, Q9 41.4 m, Q10 45.7 m; foil 17.4 m between Q4 and Q5; extraction kickers between Q10 and Q12, Lambertson between Q13 and Q14. So the collimators are 10 to 28 m downstream of the foil and upstream of the extraction.
- Note (not in source): with 102 deg per cell (51 deg per half cell), the secondaries in the half cells Q8-Q9 and Q9-Q10 sit roughly 50 to 130 deg downstream of the primaries just after Q7. The source gives no phase advances.
- Loss: injected beam power about 85 kW; about 4% lost (2% miss the foil, 0.5% not fully stripped, 0.15% single-scattered in the foil, about 1% outside the 40 mm mrad acceptance lost on the scrapers). Heat about 3 kW on the injection dump and 1.5 kW on the collimators; following SNS practice both designed for about 10% (8.5 kW) [nagaitsev_lebdev_rcs p. 17-18].
- Unstripped H$^-$ that penetrate deep into the third chicane dipole are lost in the collimation system immediately downstream [nagaitsev_lebdev_rcs p. 16].
- Injection absorber (not a collimator, same region): iron and/or tungsten jaws, iron plates, marble and/or concrete; borated-water cooling; about 58 t (32 t iron, 20 t concrete, 5.6 t marble), drawn about 4 m long; residual hot spots about 200 mrem/hr on the tunnel wall and 700 mrem/hr on the quad side vs 100 mrem/hr limit, fixable with marble [nagaitsev_lebdev_rcs p. 24-26]. Reference systems quoted: J-PARC with two 1 mm tungsten primaries and "seven massive iron secondary collimators" [nagaitsev_lebdev_rcs p. 24]. Note: the J-PARC TDR itself gives five copper secondaries (Table 10.2.5.1); the Nagaitsev-Lebedev statement may refer to the as-built ring; the references do not reconcile this.

**Eldred-Valishev RCS (1 to 11 GeV, 600 m, 15 Hz)** [eldred_valishev_rcs p. 14-18, 25]:
- Aperture rule taken from J-PARC: collimator acceptance at 3 sigma, ring acceptance 1.5 times the collimator acceptance (called a 3.6 sigma aperture), with radius $a(k) = \frac{k}{1.96}\left[\max(\beta_x,\beta_y)\,\varepsilon_n/(\gamma\beta)\right]^{1/2} + \max(D_x,D_y)\,\delta_{max}$, $\varepsilon_n$ the 95% normalized emittance. The present Booster total aperture is "just under 3 sigma vertically".
- Collimation layout proposal: at least $2\pi/3$ phase advance from the foil to the first arc; dedicated two-stage scattering collimators before the first arc; main collimation after the arc. SNS lacks this; J-PARC puts its main collimators between injection and the first arc. Collimator length matters (Booster experience).
- Foil scattering about 0.7% (420 W) in this RCS vs about 70 W at SNS; quadrupoles and bump correctors just downstream of the foil need shielding and larger aperture. Highest activation at SNS and J-PARC is at and just downstream of injection.
- Two or three of the 8 insertions for injection, extraction, collimation and damping. MI acceptance / 95% emittance ratio 2.2; halo from the ramp must be collimated in the transfer line.
- Cited but not in the references: V. V. Kapin et al., "Study of Two-Stage Collimation System in Fermilab Booster", BEAMS-DOC-5519-v1 (2017) (reference [113] in the reference list of `sources/eldred_valishev_rcs.md`; the source page does not give the PDF page of the list).

**Chou RCS (2 to 8 GeV, 505 m, Debuncher tunnel)**: collimators, sextupoles and correctors go in the non-bend (missing-dipole) arc cells where dispersion is high; zero-dispersion straights also available for collimators; free drifts 7.55 m x 24, 1.18 m x 48, 0.5 m x 48; $\beta_{max}$ 16 m, $D_{max}$ 2.4 m [chou_rcs p. 1-2].

**Eldred-Padidar DBA lattice**: collimators share the 12 dispersion-free "RF straights" with RF, injection and extraction (3 to 3.75 m per half cell) [padidar_lattice_optimization p. 4, 8]. No collimation design.

**PD2 ring**: see its own section above. PD2 Ch. 1 adds that 2-stage collimation is to collect 99% of uncontrolled loss [protondriver2_2002/01_ch01-03_layout_optics p. 13]; the collimation sits in arc sector P30, between straight P20 (injection + RF) and straight P40 (RF + extraction) [protondriver2_2002/01_ch01-03_layout_optics p. 27]; about 7.1 m of empty space per 10.777 m cell, used in the arcs for dipoles and collimation hardware [protondriver2_2002/01_ch01-03_layout_optics p. 25]; design informal criterion $\beta \le$ 20 m and $D \le$ 2.5 m; dynamic aperture must exceed 3 x 40 $\pi$ mm mrad normalized over $\pm1\%$ [protondriver2_2002/01_ch01-03_layout_optics p. 23].

### Existing Booster and PIP-II

- A collimator appears in the legend of the long-straight layouts of the Rookie Book (device 36), but none of the long-straight drawings places it [booster_rookie_book/02_p047-086 p. 79-83]. The BAR talk's map of the current Booster carries the labels "Collimators" (three pointers, periods 5 to 7) and "Absorber" (periods 12/13) [bar_rf_booster_tunnel p. 9]. No apertures, phase advances or optics of the present Booster collimation system are in the references; the 2017 study by Kapin et al. is only cited (reference [113] of `sources/eldred_valishev_rcs.md`).
- Tang gives the Booster physical acceptance 24.3 and collimation acceptance 15.0 $\pi$ mm mrad (ratio 1.62) [tang_ring_design p. 8].
- PIP-II Booster: ring-wide limit 525 W; injection loss about 1.2% (1% miss the foil, 0.1% H0, 0.1% scattering), about 200 W on the injection absorber with 20 W uncontrolled; absorber at least 0.5 m long at 800 MeV [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52, 55-56, 63-64]. The absorber in the 5.68 m Long 11 straight is a radiation problem for the adjacent gradient magnet (details in `injection_straight_and_h_minus_injection.md`) [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178-179].
- PIP-II 800 MeV transfer line collimators: low power, adjustable, about 1 m each; two at the start of the first arc one cell apart, each collimating both sides in both planes (betatron), and one at the arc centre at maximum dispersion (momentum) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 48].
- Main Injector with PIP-II: controlled 8 GeV losses 0.8% to the abort and 1.7% to collimators, uncontrolled 0.5%, transition 0.2% [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 82].

## Comparison tables

### Machines and where the collimators sit

| Machine | Energy (GeV) | C (m) | Rate (Hz) | Beam power | Location | Dispersion at primaries | Primaries | Secondaries | Collimator loss design | Efficiency |
|---|---|---|---|---|---|---|---|---|---|---|
| PD2 ring | 0.6 to 8 | 474.2 | 15 | 0.48 MW | first 58 m of the arc after the injection straight (about 5.4 cells of 10.777 m), drift slots next to short dipoles | 1.9 m (H and V primaries) | H, V: tungsten 0.3 to 1 mm | 4 x 0.5 m + 2 supplementary x 0.3 m, SS or Cu | 10% at injection + 1% at top; 3.6 kW + 4.8 kW | 99% (99.5% at 8 GeV) |
| J-PARC RCS | 0.4 to 3 | 348.3 | 25 | 1 MW | transverse: downstream half of the dispersion-free injection insertion; momentum: missing-bend cell of the arc upstream | 0 (transverse), 5.5 m (momentum) | H, V: W 1 mm; momentum: W 0.1 mm (table) or 0.01 mm (text) | 5 x 0.2 m Cu | 4 kW total (80 W on primaries) | 98 to 99% |
| J-PARC MR | 3 to 50 | 1567.5 | 0.3 | 0.75 MW | 3 regular FODO cells of the injection/abort insertion | 0 | 2 one-jaw Ta scrapers | 3 one-jaw Ta collectors | 0.2% at 3 GeV, 90 W; tunnel for 450 W | > 80% of scattered on catcher |
| PD2 Main Injector | 8 to 120 | MI | 0.65 | 1.9 MW | straight MI-30, downstream 2.5 periods | 0 | 1 per plane, W 1 mm | 2 per plane, 0.5 m SS | 1% at injection, 0.5% at top; 11 kW | not given |
| Nagaitsev-Lebedev | 2 to 8 | 553.2 | 10 | 0.34 MW | injection/extraction straight, Q7 to Q10, just downstream of injection; momentum primary at Q130 in the arc | 0 (betatron); arc dispersion (momentum) | H, V two-sided; momentum 2 jaws | 4 (2 H, 2 V), two jaws each | 1.5 kW expected, 8.5 kW design | not given |
| SNS AR | 1 | 248 | 60 | 2 MW | dedicated collimation straight | 0 | 4 Ta blades 5 mm | ~1.5 m, up to 10 kW each | 3.8 kW halo | inefficiency 1e-4 |
| Eldred-Valishev | 1 to 11 | 600 | 15 | (2.4 MW from MI) | scattering collimators between foil and first arc ($\ge 2\pi/3$), main collimation after the arc | 0 | not designed | not designed | foil scattering 420 W | - |

Sources: rows as in the sections above.

### What each system asks of the lattice

| Machine | $\beta$ at primaries (m) | Phase advance primary to secondaries | Primary acceptance / painted emittance | Secondary / primary | Physical / primary | Longitudinal space per unit | Total length of system |
|---|---|---|---|---|---|---|---|
| PD2 ring | 8.9 / 12.6 (prH), 8.0 / 8.5 (prV) | H: 24, 176*, 203*, 348; V: 14, 84*, 105*, 172 deg (* supplementary) | 1.0 (jaw at edge of painted beam) | 2 mm (1.12 in amplitude at $\beta$ = 9 m); supplementary 4 mm | vertical about 4.4 in emittance at 600 MeV, Note | ~1 m secondary, ~0.6 m primary | 58 m of arc, plus 5 m heavy shielding section |
| J-PARC RCS | $\beta_x$ about 28 to 30 near QFM (transverse); 13.6 / 6.2 (momentum) | not given | 1.5 | 1.17 to 1.23 (380 to 400 $\pi$; set by tracking and machine studies) | 1.5 | 2.3 m unit with bellows (prototype drawing 0.87 m) | ~22 m half insertion + momentum primary in arc |
| J-PARC MR | regular FODO cells, $\beta$ 5 to 25 m | not given | 54 to 81 / 54 | 70 / 56 = 1.25 | 81 / 56 = 1.45 | 1.0 m shield block per one-jaw unit, 2 units per drift | ~36 m (40 to 76 m of the insertion) |
| J-PARC BT (single pass) | 25 to 35 | 120 deg per cell, 3 cells | - | 60 / 54 = 1.11 | 120 or 216 / 54 | 0.8 to 1.0 m shield per jaw | 3 cells |
| PD2 MI | MI FODO, 6 to 60 m | not given (H1 about 0.3 cell, H2 about 2 cells after prH) | - | - | - | ~0.6 m | 2.5 FODO periods |
| Nagaitsev-Lebedev | regular cells, up to about 15 m | not given (Note: about 50 to 130 deg) | 40 mm mrad normalized acceptance vs 22 (95%) beam | - | - | not given | ~13 m (Q7 to Q10) |
| SNS (RCS version) | - | not given | 1.15 to 1.54 | - | 1.3 to 1.7 | ~1.5 m secondary | one straight |
| Eldred-Valishev | - | $\ge 2\pi/3$ foil to first arc | 3 sigma (95% beam at 1.96 sigma) | - | 1.5 | - | - |

## Collimator hardware and shielding

| Item | PD2 ring | PD2 MI | J-PARC RCS | J-PARC MR / BT | SNS |
|---|---|---|---|---|---|
| Primary jaw | W, 1 mm (0.3 mm simulated), on 0.1 m L blocks | W 1 mm on 0.1 m L blocks | W thin plate 100 x 60 x 1 mm (H, V); 0.1 mm (momentum) | Ta 200 x 70 x 15 mm, one jaw per unit | 4 Ta blades, 5 mm |
| Secondary jaw | SS or Cu, 0.5 m, L of two 30 to 40 mm pieces, 130 mm legs | SS 0.5 m, L 100 x 90 mm | Cu block 100 x 60 x 200 mm, 1.2 kW capacity | Ta jaw as above | ~1.5 m, SS plates and shot, borated water |
| Assembly length with bellows | ~1 m (secondary), ~0.6 m (primary) | ~0.6 m | 2.3 m unit; prototype 0.87 m along beam | 1.0 m duct and shield | - |
| Motion | stepping motors, 50 mm range, 25 um steps, 2.5 mm/s, LVDT | same | stepping motors, four jaws, bellows | 4 jacks, $\pm$15 mm, 0.1 mm/s | secondaries fixed |
| Cooling | LCW on the box, 1.6 gpm per collimator, 20 C rise | LCW, 2.2 gpm for 11 kW | air, heat pipes (no activated water) | - | closed-loop water |
| Local shield | steel: 1 m (V) / 1.3 m (H) each side over 5 m; 0.65 / 0.95 m later; 0.25 to 0.7 m around magnets | steel ~1 m thick, ~2.5 m long over secondaries and next quad | 350 mm iron + 800 mm concrete; 10 t per collimator incl. shield | iron 1100 x 1100 x 1000 mm, 10 t, >= 50 cm iron; ring section extra 1200 x 1200 mm iron | lead 17.5 cm, iron inner and outer |
| Tunnel | 19 ft x 12 ft in the 58 m section, walls 27 in, roof/floor 42 in (arcs 16 ft x 9 ft) | MI tunnel | collimator object 1.6 m long x 2.5 m wide x 2.2 m high | MR straight interior 7.0 m wide, walls 1.7 to 2.1 m, roof 2.8 m at the scraper | - |

Sources: [protondriver2_2002/04_ch06-12_loss_injection_civil p. 87-91; protondriver2_2002/06_ch17-21_mi_magnets_systems p. 202-203; jparc_tdr/12_ch10a_parameter_list p. 750; jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 472-474; jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 604, 606; jparc_tdr/10_sec3.3_mr_components p. 556; jparc_tdr/13_ch10b_parameter_list p. 790; wei_ring_design/01_p001-028 p. 12-13]. Further design points: radiation-hard components, remote handling, quick-coupling modules, remote vacuum-removable flanges [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 148; jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 474; tang_ring_design p. 21]. Tang: primaries are thin blades with independent jaws, indirect cooling, simple shielding; secondaries of modest power have movable jaws with indirect or forced-air cooling; above a few kW use the SNS design [tang_ring_design p. 21]. Tevatron Run II jaws are the model for both PD2 systems [protondriver2_2002/04_ch06-12_loss_injection_civil p. 87].

Shielding against prompt dose (dirt above the tunnel): PD2 ring 19 ft of wet dirt (2.24 g/cm$^3$, safety factor 3) above the arcs and the collimation section, driven by the accident case (17.5 ft for 0.1% of one hour's beam at a point; about 14 ft for normal operation at 1 W/m in magnets); Ch. 10 gives about 24.5 ft equivalent earth for the enclosure, not reconciled with Ch. 6 [protondriver2_2002/04_ch06-12_loss_injection_civil p. 91-92, 123-133]. MI: 24.5 ft design, 26.5 ft structural; 2 ft more soil is a factor 5.2 [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 200]. The present Booster tunnel is too shallow (13.5 ft) with occupied buildings above or adjacent; PD2 recommends no occupied structures above or close to the enclosure [protondriver2_2002/04_ch06-12_loss_injection_civil p. 12, 137-138].

## Loss budgets

SNS controlled loss at 1 GeV, 2 MW (Table III) [wei_ring_design/02_p026-050 p. 28]:

| Mechanism | Location | Fraction | Power |
|---|---|---|---|
| HEBT: H0 from linac | linac dump | 1e-5 | 20 W |
| HEBT: linac transverse tail | HEBT H/V collimator | 1e-3 | 2 kW |
| HEBT: energy jitter/spread | HEBT L collimator | 1e-3 | 2 kW |
| Ring: beam-in-gap | BIG kicker/collimator | 1e-4 | 200 W |
| Ring: excited H0 at foil | collimator | 1.3e-5 | 26 W |
| Ring: partial ionization at foil | injection dump | 1e-2 | 20 kW |
| Ring: foil miss | injection dump | 1e-2 | 20 kW |
| Ring: beam halo | collimator | 1.9e-3 | 3.8 kW |
| Ring: energy straggling at foil | collimator | 3e-6 | 6 W |
| RTBT: kicker misfiring | RTBT collimator | 1e-5 | 20 W |

SNS uncontrolled loss (Table IV) [wei_ring_design/02_p026-050 p. 29]:

| Mechanism | Location | Fraction | Length (m) | W/m |
|---|---|---|---|---|
| HEBT: H$^-$ magnetic stripping | all HEBT | 1.7e-6 | 169 | 0.02 |
| HEBT: collimator outscattering | HEBT achromat | 7.5e-6 | 15 | 0.1 |
| Ring: H$^-$ magnetic stripping | injection dipole | 1.3e-7 | 1 | 0.3 |
| Ring: nuclear scattering at foil | foil | 3.7e-5 | 30 | 2.5 |
| Ring: collimation inefficiency | all ring | 1e-4 | 218 | 0.9 |
| RTBT: nuclear scattering at window | target window | 4e-2 | - | - |

Budgets of the other designs:

| Design | Assumed loss | Where it goes | Origin |
|---|---|---|---|
| PD2 ring | 10% at injection (0.6 GeV), 1% at 8 GeV; 2/3 on H primary (half with $\Delta p/p = \pm$0.002), 1/3 on V | 3.6 kW + 4.8 kW in collimators; rest of ring 0.005 to 0.024 kW | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 84-89] |
| PD2 foil | nuclear interactions 2.0e-5, particle loss 7.3e-5 of injected; excited H0 with n >= 5: 0.016% become halo | collimators | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 99] |
| PD2 extraction | of order 1e-4 when well tuned (ISIS); orbit bump keeps the beam off the septum "so that collimators, not extraction elements, take the losses" | | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 92, 105] |
| J-PARC RCS | 4 kW total in the simulation; transverse halo 324 to 364 $\pi$, momentum halo 1 to 1.5% | collimator region | [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 149] |
| J-PARC RCS injection | excited H0 n >= 6 up to about 6 W uncontrolled; Lorentz stripping < 1 W; H0 dump about 1 kW | | [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 144; jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 476] |
| J-PARC MR | 0.2% at injection (90 W); MR tunnel: injection 0.3% (135 W), scraper 1% (450 W), fast extraction 0.15% (1.13 kW), slow extraction 1% (7.5 kW), arcs 0.5 W/m | | [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 256; jparc_tdr/13_ch10b_parameter_list p. 789-791] |
| PD2 MI | 1% at injection, 0.5% at top, 11 kW on collimators | | [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 203] |
| Nagaitsev-Lebedev | 4% at injection (85 kW injected): 3 kW dump, 1.5 kW collimators; design 10% | | [nagaitsev_lebdev_rcs p. 17-18] |
| Eldred-Valishev | < 2% miss or not stripped (about 1 kW to dump), foil scattering 0.7% (420 W) | | [eldred_valishev_rcs p. 25] |
| PIP-II Booster | 1.2% at injection, 200 W on absorber, 20 W uncontrolled; ring-wide limit 525 W | | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52, 63-64] |

## Consequences for the Booster replacement

Requirement numbers from `master_prompt.txt`.

1. **Circumference 474.2 m.** PD2 is the same ring size and top energy; its collimation (58 m of arc, 8 to 10 collimators) is the closest template [protondriver2_2002/04_ch06-12_loss_injection_civil p. 84-89]. Note (not in source): 58 m is 12% of 474.2 m. A J-PARC-style system in a dispersion-free straight needs about 22 m (half of a 3-cell insertion of about 8 m half cells) plus one momentum primary in a dispersive cell [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 121, 149]. The ring must hold, besides the 8 m injection straight and RF, either a collimation straight of about 15 to 25 m or arc drifts reserved for collimators.
2. **Dipole field below 1.4 T.** Not directly affected. The collimator acceptance sets the physical aperture (gap) of the dipoles: physical aperture about 1.5 times the collimator acceptance in emittance [jparc_tdr/01_ch1_overview_and_contents p. 48]. Larger apertures beyond this do not improve the collimation efficiency (saturation above the design aperture) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 151].
3. **Stable Twiss.** The lattice must provide, at the collimation section, known phase advances: primary to first secondary about 15 to 35 deg and a second secondary near 150 to 180 deg (PD2 $k\pi \pm 30^\circ$, Tang $\pi/6$ and $2\pi/3$), and at least 180 deg over the whole system in both planes [protondriver2_2002/04_ch06-12_loss_injection_civil p. 84; protondriver2_2002/01_ch01-03_layout_optics p. 24; tang_ring_design p. 18]. The dynamic aperture must exceed the collimator acceptance, not only the painted emittance (J-PARC: only 140 of 214 $\pi$ mm mrad survived inside the 324 $\pi$ aperture near $2Q_y - Q_x = 6$) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 137]; PD2 requires DA > 3 x 40 $\pi$ mm mrad normalized [protondriver2_2002/01_ch01-03_layout_optics p. 23].
4. **Minimum spacing.** Reserve per collimator: about 0.6 m (primary or MI-type assembly with bellows), about 1 m (PD2 secondary with bellows), up to 2.3 m (J-PARC unit with special bellows) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 89; protondriver2_2002/06_ch17-21_mi_magnets_systems p. 203; jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 604]. Note (not in source): a PD2-like system of 2 primaries (2 x 0.6 m) and 4 secondaries (4 x 1 m) plus 2 supplementary (2 x 1 m) needs about 7.2 m of free drift, spread over the drifts that give the right phase advances. Leave room for shielding around the first quadrupole downstream of each primary (it receives about 5% of the scattered particles) [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 256].
5. **0.8 to 8 GeV.** Collimate mainly at low energy, where emittance growth and most loss occur and where lost power and activation per particle are lower [tang_ring_design p. 3, 19; jparc_tdr/01_ch1_overview_and_contents p. 41-43]. Note (not in source): fixed jaws set for the painted beam at 0.8 GeV are left far from the beam at 8 GeV because the geometric emittance shrinks by 9.474/1.5596 = 6.07 (amplitude by 2.46); PD2 keeps jaws fixed during the cycle and still collects 4.8 kW at top energy, because its loss model puts 1% of the beam at the primary at 8 GeV [protondriver2_2002/04_ch06-12_loss_injection_civil p. 84, 88]. Secondary length grows with energy: 0.2 m Cu at J-PARC (3 GeV, "to stop several-hundred-MeV protons"), about 1.5 m at SNS (1 GeV, 10 kW), 0.5 m SS or Cu in PD2 at 8 GeV with supplementary collimators and heavy shielding [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 148; wei_ring_design/01_p001-028 p. 12-13; protondriver2_2002/04_ch06-12_loss_injection_civil p. 84].
6. **No transition crossing.** Not a collimation item; transition crossing is a loss source avoided by the transition-free requirement [chou_rcs p. 1; gupta_transition_design p. 1].
7. **RF real estate for 20 Hz.** Keep RF away from the collimation and injection regions, which become radioactive (J-PARC reason for a separate RF straight; MR insertion order of activation) [jparc_tdr/01_ch1_overview_and_contents p. 47; jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 236]. Note (not in source): in a two-straight racetrack (PD2) this pushes collimation into an arc, as PD2 did.
8. **Injection straight of at least 8 m.** Two placements are supported: (a) collimators directly downstream of the injection straight, before the first arc, with at least $2\pi/3$ phase advance between foil and arc (Eldred-Valishev, J-PARC RCS, Nagaitsev-Lebedev) [eldred_valishev_rcs p. 25; jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119; nagaitsev_lebdev_rcs p. 24]; (b) in the first arc after the injection straight (PD2) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 84]. In both, the collimation is downstream of injection because foil scattering and unstripped H$^-$/H$^0$ are the largest loss source. The injection absorber is a separate device with its own shielding (`injection_straight_and_h_minus_injection.md`).
9. **10 ft tunnel with aisle.** Local shielding is the main transverse-space problem. PD2 widened the tunnel to 19 ft over the 58 m collimation section for up to 1.3 m of steel on each side of the secondaries [protondriver2_2002/04_ch06-12_loss_injection_civil p. 89-91]; J-PARC RCS collimators with 350 mm iron and 800 mm concrete are 2.5 m wide objects [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 472; jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 606]. The smallest shielded unit in the references is the J-PARC MR scraper, 1.1 m wide x 1.1 m high iron for 450 W of total loss at 3 GeV [jparc_tdr/10_sec3.3_mr_components p. 556]. Note (not in source): in a 3.05 m (10 ft) tunnel a 1.1 m unit leaves about 1.95 m for wall clearance and aisle; a 2.5 m unit leaves 0.55 m, no aisle. A PD2-like 8 GeV collimation section at 0.5 MW does not fit the 10 ft tunnel; a lower-power system (PIP-II Booster beam, 167 kW at 8 GeV, about 1.7 kW at the collimators for 1% loss at top energy) may fit with MR-type iron blocks, but no reference shows a collimation system inside a 10 ft tunnel.
10. **Minimize peak beta.** Collimation does not require high $\beta$ in the arcs. PD2 asks for large $\beta$ and dispersion at the primaries [protondriver2_2002/01_ch01-03_layout_optics p. 24] but its primaries sit at $\beta$ = 8 to 13 m in a lattice with $\beta_{max}$ about 20 m [protondriver2_2002/04_ch06-12_loss_injection_civil p. 85]. Lower $\beta$ everywhere else raises the ratio of physical to collimator acceptance for a given magnet gap, which is what keeps the losses at the collimators [jparc_tdr/01_ch1_overview_and_contents p. 48]. Wei's FODO rule: low $\beta^+$ for betatron acceptance, low dispersion for momentum acceptance, low $\beta^+/\beta^-$ to reduce halo generation [wei_ring_design/01_p001-028 p. 6-7].

Example aperture chain for the Booster replacement (Note, not in source; inputs from PD2 and J-PARC): painted beam 40 $\pi$ mm mrad normalized (PD2 value, chosen for the MI acceptance) is 25.6 $\pi$ mm mrad geometric at 0.8 GeV. With the J-PARC ratios, collimator acceptance 38.5 and physical aperture 57.7 $\pi$ mm mrad geometric. At $\beta$ = 20 m: beam half size 22.6 mm, primary jaw 27.7 mm, physical aperture 34.0 mm, plus $D\delta$ (25 mm for $D$ = 2.5 m and $\delta$ = 1%) in dispersive regions, plus orbit errors. This is a lower bound; details belong to `space_charge_apertures_and_beam_parameters.md`.

## Open points and gaps in the references

- No reference gives the phase advances of the J-PARC RCS or MR collimators, or of the Nagaitsev-Lebedev system. Only PD2 (ring) gives a full optics table at the collimators.
- No reference describes the present Booster collimation system (locations, apertures, optics). It is only labelled in the BAR slide map (periods 5 to 7) and the Rookie Book legend; the 2017 Kapin et al. study is cited but not in the references.
- No reference shows a collimation system with its shielding fitted inside a 10 ft (3.05 m) tunnel. PD2 built a new 19 ft wide tunnel for its collimation section.
- None of the collimation simulations include space charge (STRUCT); J-PARC says the secondary aperture must be set in machine studies [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 150].
- Conflicts: J-PARC momentum primary 0.01 mm (text, p. 148) vs 0.1 mm (Table 10.2.5.1, p. 750); J-PARC secondaries five copper blocks (TDR) vs "seven massive iron secondary collimators" (Nagaitsev-Lebedev, p. 24, probably the as-built ring); PD2 primary 0.3 mm (simulation) vs 1 mm (mechanical design); PD2 8 collimators simulated vs "10 collimators" in the controls section; PD2 mean loss outside collimation 0.12 W/m (text) vs 0.058 W/m from Table 6.2 (my arithmetic); PD2 secondary assembly about 1 m (ring chapter) vs about 0.6 m (MI chapter); PD2 painted emittance called 100% (Ch. 7) and 95% (Ch. 3); dirt shield 19 ft (Ch. 6) vs 24.5 ft equivalent earth (Ch. 10); J-PARC peak $\beta_x$ at QFM 26.3 m (table) vs about 28.6 to 30 m (figures); J-PARC collimation efficiency "about 99%" (text) vs 98% (conclusion).
- Tang's acceptance table does not say whether values are normalized; the Fermilab Booster values (24.3 / 15.0) are far below the other machines.
- Insulation radiation limits differ by a factor 5 to 7 between sources (4 MGy epoxy vs 20 to 30 MGy kapton) and are not compared in the references.
- The optimum-phase-advance formula on this page is my derivation, not from a source; the sources give only the rules listed in the table.
