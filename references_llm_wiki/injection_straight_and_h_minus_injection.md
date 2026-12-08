---
topic: injection_straight_and_h_minus_injection
scope: Injection at 0.8 GeV - the beam delivered by the PIP-II linac, H- charge-exchange injection and painting, Lorentz and excited-H0 stripping field limits, stripping foil, losses and absorber, optics wanted at the foil, chicane and bump layouts element by element, and the injection straight of every design in the references.
sources: [pip2_cdr/01_ch1-2.1_goals_linac, pip2_cdr/02_sec2.2-2.3_transport_booster_modifications, pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems, protondriver2_2002/01_ch01-03_layout_optics, protondriver2_2002/02_ch04_beam_dynamics, protondriver2_2002/04_ch06-12_loss_injection_civil, jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction, jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge, jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities, jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware, jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport, jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout, jparc_tdr/12_ch10a_parameter_list, jparc_tdr/13_ch10b_parameter_list, eldred_valishev_rcs, nagaitsev_lebdev_rcs, tang_ring_design, wei_ring_design/01_p001-028, wei_ring_design/02_p026-050, booster_1973/01_p001-053, booster_1973/03_p098-122, booster_rookie_book/01_p001-046, chou_rcs, padidar_lattice_optimization, bar_rf_booster_tunnel]
updated: 2026-12-08
---

# Injection straight and H- injection at 0.8 GeV

## What this page covers

This page serves requirement 8 of `master_prompt.txt` ("at least one straight section for injection of at least 8 m"). It gives:

- the beam the PIP-II linac delivers at 0.8 GeV (Section 1);
- the principle of H- charge-exchange injection and the functions that the injection straight must hold (Section 2);
- the Lorentz-stripping law for H-, evaluated at 0.8 GeV, the excited-H0 stripping limit, and the field limits on every magnet the H- or H0 beam passes (Section 3);
- the stripping foil: thickness, hits, heating model, temperature limits, geometry, electrons (Section 4);
- transverse and longitudinal painting, injection timing on the ramp (Section 5);
- the optics wanted at the foil: beta, alpha, dispersion, phase advances to painting magnets and to collimators, optics perturbation by the bumps, apertures (Section 6);
- every injection layout in the sources, element by element with lengths and fields (Section 7);
- a comparison table of the injection straights of all designs (Section 8);
- injection losses, absorber/dump, shielding and instrumentation (Section 9);
- a length budget of what must fit in the straight (Section 10).

Neighbouring pages (material here is a short statement with the key numbers):

- `existing_booster_rf_injection_extraction.md`: the present Booster injection hardware and its history in full.
- `existing_booster_lattice_and_magnets.md`: the present FOFDOOD lattice and its long straights.
- `space_charge_apertures_and_beam_parameters.md`: Laslett tune shift, bunching factor, aperture formulas.
- `collimation_and_beam_loss.md`: the collimation systems that follow the injection point, loss limits per metre.
- `magnets_rapid_cycling.md`: pulsed and DC magnet technology (bump magnets, septa).
- `vacuum_chambers_and_component_spacing.md`: flanges, bellows, valves, ceramic chambers.
- `rf_acceleration_and_ramp.md`: RF capture, ramp shape and RF real estate that competes for straight space.
- `extraction_and_downstream_requirements.md`: extraction straights and kicker/septum hardware.
- `reference_lattices.md`, `lattice_design_principles.md`: the full lattices from which the injection straights below are taken.
- `booster_tunnel_and_footprint.md`: tunnel cross-section, which limits the transverse size of injection line, dump and shielding.

## Conventions and notation

- Energies are kinetic unless stated. H- rest energy 939.29 MeV, proton 938.27 MeV, electron 0.511 MeV. Magnetic rigidity $B\rho\,[\mathrm{T\,m}] = p\,[\mathrm{GeV}/c]/0.299792$.
- Fields in tesla (1 kG = 0.1 T). Integrated fields in T m (1 kG m = 0.1 T m; 1 kG cm = 0.001 T m). Source values in kG or G are converted; the original is kept where it helps to find it in the source.
- Emittances: normalized $\varepsilon_n = \beta\gamma\,\varepsilon$ unless stated, with the fraction (rms, 95 %, 99 %, 100 %) given. The sources write "π mm mrad" in different ways: PIP-II, Eldred-Valishev and Nagaitsev-Lebedev use normalized mm mrad without π; Proton Driver II writes "π mm-mrad" normalized; J-PARC writes un-normalized full emittances as "π mm mrad", where the number before π is the emittance in mm mrad (216 π mm mrad = 216 mm mrad un-normalized at 0.4 GeV; Note (not in source): about 220 mm mrad normalized, since $\beta\gamma = 1.017$ at 0.4 GeV).
- Twiss parameters: Courant-Snyder, $\alpha = -\beta'/2$ (MAD convention). $D_x$ is horizontal dispersion in m.
- Lengths of magnets: "magnetic length" is the effective field length; "flange-to-flange" (f-f) is the installed length including coil ends and flanges. "Free length" between two magnets is the space between their physical ends. The sources do not always say which length they print; this is stated where known.
- Coordinates: PIP-II uses $x$ positive inward and $y$ upward (right-handed) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 59]. Other sources do not state a sign for $x$.
- "Fixed bump" or "chicane" = the closed-orbit bump that brings the circulating beam to the foil; "painting bump" = the bump that changes during injection. J-PARC calls these "shift" (SB, BMC) and "painting" (PB, BMP) bumps.
- Page numbers are PDF pages of the original documents as given in the source pages.

Kinematics used on this page (Note (not in source): computed from the rest energies above):

| Kinetic energy | Particle | $\gamma$ | $\beta$ | $\beta\gamma$ | $B\rho$ (T m) | Where used |
|---|---|---|---|---|---|---|
| 0.4 GeV | H- | 1.4259 | 0.7128 | 1.0164 | 3.185 | present Booster, J-PARC RCS |
| 0.6 GeV | H- | 1.6388 | 0.7922 | 1.2983 | 4.068 | Proton Driver II |
| 0.8 GeV | H- | 1.8517 | 0.8416 | 1.5585 | 4.883 | PIP-II, this project |
| 0.8 GeV | proton | 1.8526 | 0.8418 | 1.5596 | 4.881 | circulating beam at injection |
| 1.0 GeV | H- | 2.0646 | 0.8749 | 1.8063 | 5.659 | Eldred-Valishev RCS, linac upgrade |
| 2.0 GeV | H- | 3.1293 | 0.9476 | 2.9652 | 9.290 | Nagaitsev-Lebedev RCS |
| 8.0 GeV | proton | 9.526 | 0.9945 | 9.474 | 29.65 | extraction |

Note (not in source): at 0.8 GeV in a 474.2 m ring the revolution period is 1.879 µs (532.1 kHz); 0.55 ms is 292.6 turns. Each stripped electron has the H- velocity, kinetic energy $(\gamma-1)m_ec^2 = 0.435$ MeV, momentum 0.796 MeV/c, $B\rho = 2.66\times10^{-3}$ T m.

## Short answers for the designer

1. Injected beam: 0.8 GeV H-, 2 mA average after chopping (about 4 mA peak), 162.5 MHz bunches, 0.55 ms pulses (0.54 ms in one table) at 20 Hz, rms normalized transverse emittance ≤ 0.3 mm mrad, rms $\Delta p/p \approx 2.2\times10^{-4}$; 6.7×10¹² H- per pulse; 292 turns (0.55 ms), "about 300" [pip2_cdr/01_ch1-2.1_goals_linac p. 6, 7, 10] [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52, 57].
2. Circulating beam after painting: 16 mm mrad normalized 95 % in both planes (simulated: 95 % within 17, almost 100 % within 23 mm mrad); 25 mm mrad normalized acceptance used for envelopes [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52, 58, 62].
3. Lorentz stripping law (rest-frame field $E = \beta\gamma c B$): mean lab decay length $\lambda = (2.47\times10^{-6}\ \mathrm{T\,m}/B)\exp[15.0\ \mathrm{T}/(\beta\gamma B)]$; the loss fraction in a magnet of length $L$ is $L/\lambda$ [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 45] [wei_ring_design/01_p001-028 p. 14]. At 0.8 GeV: $3\times10^{-13}$ /m at 0.239 T, $2\times10^{-8}$ /m at 0.326 T, $1.6\times10^{-7}$ /m at 0.35 T, $6\times10^{-6}$ /m at 0.40 T, $1\times10^{-4}$ /m at 0.45 T, $9\times10^{-4}$ /m at 0.50 T (Section 3.2, Note (not in source)).
4. Field limits used by the sources at 0.8 GeV: transfer-line bends 0.239 T (loss $3\times10^{-13}$ /m); C-dipole (last line magnet) 0.326 T, must stay below 0.4 T; chicane dipoles the H- passes 0.3496 T; the present 400 MeV system scaled to 0.8 GeV would need 0.45 T in the centre dipole, called unacceptable [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 45, 54, 56-57]. Rule derived on this page (Note (not in source)): for ≤ 1×10⁻⁶ loss in a 0.5-2 m magnet keep $B \le$ 0.36-0.38 T; for ≤ 1×10⁻⁷ keep $B \le$ 0.34-0.35 T (Section 3.2).
5. Excited H0 from the foil are stripped in downstream fields. J-PARC keeps bump fields near 0.2 T at 0.4 GeV so that only $n \ge 6$ states (1.36 % of the H0) are stripped; the rest go to the dump [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 144-145]. Note (not in source): the same rest-frame field occurs at 0.13 T at 0.8 GeV.
6. Foil: carbon, 600 µg/cm² in PIP-II (< 0.1 % H0, negligible H-; 400 µg/cm² would still work) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 61]; at least 380 µg/cm² needed for 99 % stripping at 0.8 GeV, scaling as $\beta^2$ [eldred_valishev_rcs p. 24].
7. Foil temperature for the PIP-II Booster case: 640 °C peak (PIP-II CDR) or 830 K (Eldred-Valishev model); carbon sublimates above about 1800 K; at 1950 K a foil loses 50 µg/cm² in about a year, at 2150 K in about a week [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 63] [eldred_valishev_rcs p. 22-24]. The heating rate scales as $N/(\varepsilon_n\sqrt{\beta_x\beta_y}\,C)$ (Eq. 5.4 below).
8. Beta at the foil: present Booster long straight $\beta_x = 6.17$ m, $\beta_y = 20.03$ m, $\alpha_x = -0.095$, $\alpha_y = -0.028$, $D_x = 2.18$ m, $D'_x = 0$ (product 124 m²) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60]. Proton Driver II chose $\beta_x \approx \beta_y \approx 10$ m as a compromise between foil heating (wants large β) and multiple-scattering emittance growth (wants small β) [protondriver2_2002/01_ch01-03_layout_optics p. 23]. Nagaitsev-Lebedev raised $\sqrt{\beta_x\beta_y}$ at the foil from 5.5 to 20.5 m to cut foil heating by more than 10 [nagaitsev_lebdev_rcs p. 3]. Eldred-Valishev used $\beta_x\beta_y = 320$ m² at 1 GeV [eldred_valishev_rcs p. 22].
9. Dispersion at the foil: zero in Proton Driver II, J-PARC, Nagaitsev-Lebedev, SNS, CSNS (dispersion-free straights); 2.18 m in the present Booster, where it shifts the linac spot by $D_x\,\Delta p/p = 1.5$ mm for the longitudinal-painting offset [protondriver2_2002/04_ch06-12_loss_injection_civil p. 94] [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 59-60]. The linac beam is matched with zero dispersion at the foil [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60].
10. Phase advance: painting kickers on each side of the foil about 180° apart to limit kicker strength [protondriver2_2002/01_ch01-03_layout_optics p. 23-24]; J-PARC vertical painting magnets in the line at π upstream of the foil [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 142]; at least $2\pi/3$ from the foil to the first arc, with two-stage scattering collimators in it [eldred_valishev_rcs p. 18, 25].
11. The present Booster long straight is 5.6804 m flange-to-flange. The PIP-II 800 MeV insert (4 chicane dipoles, foil changer, 0.5 m absorber) fills it completely [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54, 56] and gives about 4 MGy/yr on the downstream magnet (replacement every 5-7 years); lengthening the straight by 0.86 m (to about 6.54 m) cut this to 0.12 MGy/yr [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178-179]. Items listed as also needing room (correction package 0.6 m, vacuum bypass and valve 0.45 m, pumps 0.2 m, painting dipole 0.2 m, diagnostics 0.25 m) add 1.7 m [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56]. Note (not in source): 6.54 + 1.70 = 8.24 m.
12. Free drift between quadrupoles that holds the chicane and foil in other designs: J-PARC RCS about 6.9 m (fixed bump over 5.8 m) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 142] [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 470]; Nagaitsev-Lebedev 10.43 m [nagaitsev_lebdev_rcs p. 16]; SNS 12.5 m between doublet faces [wei_ring_design/01_p001-028 p. 15]; CSNS about 11 m between ring quads (read from figure, approx.) [tang_ring_design p. 13]; Eldred-Valishev minimum 6 m [eldred_valishev_rcs p. 18]. The whole injection region including painting bumps outside the quadrupoles spans about 18-23 m in J-PARC and about 20 m in Proton Driver II (Section 7).
13. Chicane magnets used: PIP-II 4 × 0.5585 m, 0.35 T, 40 mrad, 0.692 m flange-to-flange [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56]; J-PARC 4 × 0.8 m (2 × 0.4 m), 0.22 T, 55 mrad at 0.4 GeV, gap 320 × 586 mm [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 470]; Nagaitsev-Lebedev 3 DC dipoles, outer 0.833 T, merging 0.20 T [nagaitsev_lebdev_rcs p. 16].
14. Closed-orbit offset at the foil: PIP-II 45 mm (vertical), collapsing to about 28 mm during painting [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 55]; Proton Driver II 27 mm horizontal (11.3 mm painting + 15.7 mm to leave the foil) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 97]; SNS 100 mm with 40 mm painting range [wei_ring_design/01_p001-028 p. 15]; J-PARC about 130 mm (read from figure, approx.) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 142].
15. Unstripped H- and H0 must be separated downstream of the foil (by a chicane dipole or a quadrupole) and sent to an absorber or a dump. PIP-II: absorber between the last chicane dipole and the next ring magnet, at least 0.5 m long at 800 MeV, about 200 W nominal (400 W in the shielding model) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 55-56, 64] [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178].
16. Injection loss budget: PIP-II about 1.2 % (1 % miss the foil, 0.1 % not fully stripped, 0.1 % single scattering) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 63]; Nagaitsev-Lebedev 4 %, dump and collimators designed for 10 % [nagaitsev_lebdev_rcs p. 17-18]; Proton Driver II design assumption 10 % at injection [protondriver2_2002/04_ch06-12_loss_injection_civil p. 84].
17. Stripped electrons: two per H-, each 0.435 MeV at 0.8 GeV (Note (not in source)); about 18 W in PIP-II; they must be guided to a catcher [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 64]. J-PARC keeps the field near the foil below 0.012 T and puts the collector about 15 cm away [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 458].
18. Painting: PIP-II paints horizontally with ring correctors outside the straight (6.1 mm) and vertically with the chicane (11 mm), correlated along an ellipse, linac spot near a foil corner with foil edges 2.58σ away (1 % miss) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 58-60]. Longitudinal: linac momentum offset $\Delta p/p = 7\times10^{-4}$, chopped window 55 % of the RF period, 7 synchrotron periods, bunching factor 2.5 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 57].
19. Stability needed: linac energy better than $10^{-4}$ rms and ring field at injection about $10^{-4}$ pulse to pulse [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 51, 77]. Note (not in source): on a pure 20 Hz sine ramp from 4.881 to 29.65 T m, the field changes by $1.5\times10^{-3}$ between the centre and the ends of a 0.55 ms window centred on the minimum; this must be corrected (correctors, ramp flattening) or accepted in the painting.
20. Bumps perturb the optics: J-PARC edge focusing of rectangular bump magnets gives up to 0.05 vertical tune shift and +10 % vertical β [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 146]; Nagaitsev-Lebedev DC chicane gives a ±5 % vertical β wave, corrected with trims [nagaitsev_lebdev_rcs p. 16]; SNS budget ±0.004 (fixed chicane) and ±0.001 (painting bump) [wei_ring_design/01_p001-028 p. 25].
21. The highest activation in operating rings is at and just downstream of injection; quads and correctors just downstream of the foil need shielding and larger aperture [eldred_valishev_rcs p. 25]; the first quad downstream of the Nagaitsev-Lebedev dump has a coil lifetime of about 8 years [nagaitsev_lebdev_rcs p. 25].
22. Present Booster long-straight optics are set by the D magnets on both sides: $\beta_x \approx 6$ m, $\beta_y \approx 20$ m, $D_x$ 1.2-2.18 m depending on the source (Section 6.3).
23. The references contain no 0.8 GeV injection design with a straight longer than the 5.68 m Booster straight, except the lengthened PIP-II alternative (about 6.5 m); all straights of 8 m or more are at other injection energies (0.4, 0.6, 1.0, 2.0 GeV).

## 1. The beam delivered by the PIP-II linac

### 1.1 Parameters

| Quantity | Value | Origin |
|---|---|---|
| Species, kinetic energy | H-, 800 MeV (one simulation run: 804.1 MeV) | [pip2_cdr/01_ch1-2.1_goals_linac p. 10, 31] |
| Average current after chopping | 2 mA (averaged over a few µs) | [pip2_cdr/01_ch1-2.1_goals_linac p. 9, 10] |
| Peak current for Booster injection | about 4 mA (SC linac capable of up to 10 mA for a few µs) | [pip2_cdr/01_ch1-2.1_goals_linac p. 10, 11] |
| Bunch frequency | 162.5 MHz (6.15 ns spacing) | [pip2_cdr/01_ch1-2.1_goals_linac p. 10] |
| Pulse length | 0.55 ms (text); 0.54 ms (Table 1-1) | [pip2_cdr/01_ch1-2.1_goals_linac p. 6, 10] |
| Repetition rate, duty factor | 20 Hz, 1.1 % | [pip2_cdr/01_ch1-2.1_goals_linac p. 10] |
| Rms normalized transverse emittance at linac end | ≤ 0.3 mm mrad (simulated 0.25) | [pip2_cdr/01_ch1-2.1_goals_linac p. 10, 40] |
| Rms normalized longitudinal emittance | ≤ 0.35 mm mrad = 1.1 keV ns (simulated 0.28) | [pip2_cdr/01_ch1-2.1_goals_linac p. 10, 40] |
| Rms bunch length at linac end | 4 ps; lengthens in the transfer line | [pip2_cdr/01_ch1-2.1_goals_linac p. 10] [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 45, 57] |
| Rms momentum spread | $2.2\times10^{-4}$ | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 49, 57] |
| Linac 95 % normalized emittance at the foil | about 1.5 mm mrad (p. 54); 1.8 mm mrad used as phase-space boundary (p. 60) | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54, 60] |
| H- per pulse injected | 6.7×10¹² | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52] |
| Injected beam power | about 18 kW | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 45, 63] |
| Turns injected | 292 (0.55 ms); "about 300" | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52] [pip2_cdr/01_ch1-2.1_goals_linac p. 7] |

Note (not in source): 2 mA × 0.55 ms / e = 6.87×10¹², close to the printed 6.7×10¹²; 0.8 GeV × 6.7×10¹² × 1.602×10⁻¹⁹ J/eV × 20 Hz = 17.2 kW.

Maximum allowed rms normalized emittances along the linac (Table 2.2, ion-source current 2-5 mA) [pip2_cdr/01_ch1-2.1_goals_linac p. 10]:

| Location | Transverse (mm mrad) | Longitudinal (mm mrad) |
|---|---|---|
| Ion source | 0.14 | - |
| RFQ entrance | 0.18 | - |
| RFQ exit | 0.20 | 0.28 |
| MEBT exit | 0.23 | 0.31 |
| Exit of SC linac | 0.3 | 0.35 |

### 1.2 Time structure and chopping

- A bunch-by-bunch chopper in the MEBT removes linac bunches that would land at the RF bucket boundaries, and makes a three-bunch extraction gap. Injection is into a non-zero RF voltage (no adiabatic capture), because the bunching time would be long with the small slip factor [pip2_cdr/01_ch1-2.1_goals_linac p. 7].
- Linac bunch frequency 162.5 MHz and Booster RF 44.705 MHz are not integer related, so injection is asynchronous: on average two linac bunches per bucket per turn, and the number of linac bunches per Booster bunch varies by ±0.34 % [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 57].
- Booster RF harmonic 84 (44.705 MHz at 0.8 GeV); RF bucket length at injection 5.65 m, bucket half-height $\Delta p/p = 2.2\times10^{-3}$ [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 57]. The BAR study uses the same numbers: 292 turns, 0.56 ms, $h = 84$ at 44.705 MHz [bar_rf_booster_tunnel p. 11].

### 1.3 Energy stability

- Booster injection needs linac energy stability better than $10^{-4}$ rms because of longitudinal painting. Cavity-by-cavity feedback gives about $10^{-3}$; a beam-based correction on the last cryomodule, with energy measured by BPMs in the first transfer-line arc to about $10^{-5}$, closes the gap. The beam first goes to the dump for about 100 µs until the energy is stable, then is switched to the Booster in about 20 µs [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 51].
- Pulse-to-pulse stability of the Booster field at injection must be about $10^{-4}$, about 10 times better than now; options are direct regulation of the ramp or a dipole-corrector correction from a reference-magnet field measurement [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 77].

### 1.4 The transfer line and the injection geometry

- 32 identical 2.45 m dipoles at 0.2406 T, two achromatic FODO arcs, total horizontal bend about 210°. The dipole field is chosen for Lorentz loss below $10^{-8}$ /m even at 1 GeV: 0.277 T at 1 GeV (bending radius 20.431 m), which gives 0.239 T and $3\times10^{-13}$ /m at 0.8 GeV [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 45-46]. Chapter 1 states the arc bending radius is kept above 23 m to prevent stripping [pip2_cdr/01_ch1-2.1_goals_linac p. 7].
- Loss goal in the line about 0.1 W/m, i.e. fractional loss $5\times10^{-6}$ /m for the pulsed beam ($5\times10^{-8}$ /m for a CW beam) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 45].
- Residual-gas stripping: cross sections at 0.8 GeV about $10^{-19}$ cm² (H), $7\times10^{-19}$ cm² (O, N); a loss rate below $10^{-8}$ /m needs $10^{-8}$ Torr [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 46].
- Booster injection is vertical, from above. A vertical dogleg of two 1.8 m dipoles at about 0.25 T raises the beam; a triplet matches to the Booster; the C-dipole (1.8 m, 0.326 T, -120 mrad) sits just over the upstream Booster gradient magnet, with the beam about 0.15 m above the top of its steel; at the C-dipole entrance the beam is 33.6 cm above the Booster orbit [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 46, 49, 57]. The C-magnet vertical half-size is below 160 mm [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 49].
- Fast correctors at the end of the transport line compensate the motion of the linac beam on the foil when the central chicane field changes for vertical painting (the H- passes through the central chicane dipoles) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60]. The C-dipole or a line corrector must be ramped for this [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178].
- Upgrade path: the linac enclosure allows 1.0 GeV [pip2_cdr/01_ch1-2.1_goals_linac p. 6]; the CDR's long-term plan is a new RCS fed by a 1.5-2 GeV linac [pip2_cdr/01_ch1-2.1_goals_linac p. 8]. Tang recommends reserving the injection region for a higher injection energy from the start [tang_ring_design p. 4].

## 2. H- charge-exchange injection: principle and functions in the straight

- Charge-exchange (stripping) injection is not limited by Liouville's theorem, so several hundred turns can be overlapped in the same phase space with tolerable foil scattering [wei_ring_design/01_p001-028 p. 14] [tang_ring_design p. 13]. Multiturn proton injection (septum plus collapsing bump) fills only a few turns (the 1973 Booster filled 3-4 turns of a 9π mm mrad beam into 90π) [booster_1973/03_p098-122 p. 107].
- Functions that must be placed in or next to the injection straight, collected from all sources:
  1. a septum or merging magnet (or a C-dipole) that brings the H- line onto the ring axis;
  2. a fixed closed-orbit bump (chicane) that moves the circulating orbit onto the foil;
  3. painting bumps (horizontal, vertical, or angle sweeping in the line);
  4. the stripping foil with a foil changer and its mount;
  5. an electron catcher;
  6. separation of unstripped H- and H0 from the protons (a dipole, a quadrupole, or a second foil) and an absorber or a channel to an external dump;
  7. correctors, BPMs, profile monitors, loss monitors, vacuum valves and pumps.
- Injection can be in a dispersion-free straight (SNS, J-PARC RCS, CSNS, Proton Driver II, Nagaitsev-Lebedev) or in the middle of a lattice dipole in a highly dispersive arc (ISIS, ESS) [tang_ring_design p. 13] [wei_ring_design/01_p001-028 p. 14-15]. Dispersion-free injection gives independent transverse and longitudinal painting and more tolerance to linac energy deviations [wei_ring_design/01_p001-028 p. 15]. Dispersive injection needs no septum (the lattice dipole separates the beams) and helps momentum-halo collection [wei_ring_design/01_p001-028 p. 14].
- Examples of chicane plus painting arrangements: SNS and J-PARC RCS, chicane plus two sets of painting bumps; CSNS, a long drift with a DC chicane plus two sets of painting bumps [tang_ring_design p. 13].
- Foil lifetime proved less critical than feared at SNS; laser stripping is under development (demonstrated at SNS for 10 µs with 95 % efficiency) [tang_ring_design p. 13] [eldred_valishev_rcs p. 21].
- A well-prepared injected beam (halo collimation in the line, low energy jitter and spread) helps [tang_ring_design p. 14]; collimation before injection is especially important for accumulators [wei_ring_design/01_p001-028 p. 19].

## 3. Field limits: Lorentz stripping and excited-H0 stripping

### 3.1 The Lorentz-stripping law

In the H- rest frame a lab magnetic field $B$ appears as an electric field $E = \beta\gamma c B$, which detaches the outer electron. PIP-II gives the rest-frame lifetime (Eq. 2.8) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 45]:

$$\tau_E(E) = \frac{A_\tau}{E}\,e^{B_\tau/E},\qquad A_\tau = 2.47\times10^{-8}\ \mathrm{s\,V/cm},\quad B_\tau = 44.94\times10^{6}\ \mathrm{V/cm}.$$

Wei (after Furman) gives the mean lab-frame decay length (Eq. 5) [wei_ring_design/01_p001-028 p. 14]:

$$\lambda_s = \frac{A_{s1}}{B}\exp\!\left(\frac{A_{s2}}{\beta\gamma B}\right),\qquad A_{s1} = (2.47\pm0.09)\times10^{-6}\ \mathrm{T\,m},\quad A_{s2} = 15.0\pm0.03\ \mathrm{T},$$

valid for $\beta\gamma B$ from 0.62 to 2.34 T; $\lambda_s$ must be much longer than the path length in the field [wei_ring_design/01_p001-028 p. 14].

Note (not in source): the two forms are the same law. With $E\,[\mathrm{V/cm}] = \beta\gamma c B/100$ and $\lambda = \beta\gamma c\,\tau_E$: $\lambda = 100 A_\tau/B = 2.47\times10^{-6}/B$ m, and $B_\tau/(c/100) = 44.94\times10^6\times100/2.998\times10^8 = 14.99$ T $= A_{s2}$. The fraction stripped in a magnet of length $L$ (with $L \ll \lambda$) is $L/\lambda$; the loss per metre is $1/\lambda$. At 0.8 GeV, $\beta\gamma B = 0.62$ T corresponds to $B = 0.40$ T, so fields below 0.4 T are outside the stated fit range; PIP-II uses the formula there anyway, and the J-PARC curves at 0.4 GeV (Section 3.3) agree with it.

### 3.2 Evaluation at 0.8 GeV

Note (not in source): $\beta\gamma = 1.5585$ for 0.8 GeV H-. Results of the formula above:

| $B$ (T) | rest-frame $E$ (MV/cm) | lab decay length $\lambda$ (m) | loss per metre | loss in a 0.5585 m magnet | loss in a 1.8 m magnet |
|---|---|---|---|---|---|
| 0.200 | 0.934 | 9.5×10¹⁵ | 1.1×10⁻¹⁶ | 5.9×10⁻¹⁷ | 1.9×10⁻¹⁶ |
| 0.239 | 1.117 | 3.1×10¹² | 3.2×10⁻¹³ | 1.8×10⁻¹³ | 5.8×10⁻¹³ |
| 0.250 | 1.168 | 5.1×10¹¹ | 2.0×10⁻¹² | 1.1×10⁻¹² | 3.6×10⁻¹² |
| 0.300 | 1.402 | 6.9×10⁸ | 1.5×10⁻⁹ | 8.1×10⁻¹⁰ | 2.6×10⁻⁹ |
| 0.326 | 1.523 | 4.9×10⁷ | 2.0×10⁻⁸ | 1.1×10⁻⁸ | 3.6×10⁻⁸ |
| 0.3496 | 1.633 | 6.3×10⁶ | 1.6×10⁻⁷ | 8.9×10⁻⁸ | 2.9×10⁻⁷ |
| 0.400 | 1.869 | 1.7×10⁵ | 5.8×10⁻⁶ | 3.3×10⁻⁶ | 1.1×10⁻⁵ |
| 0.450 | 2.102 | 1.1×10⁴ | 9.5×10⁻⁵ | 5.3×10⁻⁵ | 1.7×10⁻⁴ |
| 0.500 | 2.336 | 1.1×10³ | 9.0×10⁻⁴ | 5.0×10⁻⁴ | 1.6×10⁻³ |
| 0.550 | 2.570 | 1.8×10² | 5.7×10⁻³ | 3.2×10⁻³ | 1.0×10⁻² |
| 0.600 | 2.803 | 38 | 2.7×10⁻² | 1.5×10⁻² | 4.8×10⁻² |

These reproduce the source's own numbers: 1 GeV at 0.277 T gives $1.1\times10^{-8}$ /m and 0.8 GeV at 0.239 T gives $3.2\times10^{-13}$ /m (source: "below $10^{-8}$" and "$3\times10^{-13}$") [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 45]. The PIP-II Figure 2.40 curve for 0.8 GeV reads $10^{-12}$ /m at about 0.245 T, $10^{-8}$ /m at about 0.315 T, about $10^{-5}$ /m at 0.4 T (read from figure, approx.) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 46]. Nagaitsev-Lebedev's 0.20 T at 2 GeV with $8.7\times10^{-7}$ /m [nagaitsev_lebdev_rcs p. 16] is also reproduced (Note (not in source): formula gives $8.4\times10^{-7}$ /m).

Maximum field for a given fractional loss in one magnet of length $L$ (Note (not in source): inverted formula):

| H- energy | $L$ (m) | $10^{-8}$ | $10^{-7}$ | $10^{-6}$ | $10^{-5}$ | $10^{-4}$ |
|---|---|---|---|---|---|---|
| 0.8 GeV | 0.5 | 0.326 T | 0.352 T | 0.384 T | 0.421 T | 0.465 T |
| 0.8 GeV | 1.0 | 0.319 | 0.344 | 0.374 | 0.409 | 0.451 |
| 0.8 GeV | 2.0 | 0.312 | 0.336 | 0.364 | 0.398 | 0.437 |
| 0.8 GeV | 20 (a line) | 0.291 | 0.312 | 0.336 | 0.364 | 0.398 |
| 1.0 GeV | 0.5 | 0.283 | 0.306 | 0.333 | 0.365 | 0.404 |
| 1.0 GeV | 2.0 | 0.270 | 0.291 | 0.316 | 0.345 | 0.380 |
| 1.2 GeV | 0.5 | 0.250 | 0.271 | 0.295 | 0.324 | 0.359 |
| 1.2 GeV | 2.0 | 0.239 | 0.258 | 0.280 | 0.306 | 0.337 |

Note (not in source): the loss rises by about a factor 10 for every 0.03-0.04 T at 0.8 GeV, so the limit is sharp. A design that keeps a later 1.0-1.2 GeV linac (Section 1.4) possible needs fields about 0.05-0.08 T lower.

### 3.3 Field limits used in the sources

| Machine, H- energy | Magnet the H- passes | Field, length | Loss criterion or result | Origin |
|---|---|---|---|---|
| PIP-II line, 0.8 GeV | transfer-line dipoles (32) | 0.2406 T, 2.45 m | radius chosen for $< 10^{-8}$ /m at 1 GeV; $3\times10^{-13}$ /m at 0.8 GeV | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 45-46] |
| PIP-II line, 0.8 GeV | dogleg dipoles (2) | about 0.25 T, 1.8 m | - | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 49] |
| PIP-II Booster, 0.8 GeV | C-dipole (last line magnet, over the upstream ring magnet) | 0.326 T, 1.8 m, 120 mrad | "must be minimized"; "below 4 kG is required" | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 57] |
| PIP-II Booster, 0.8 GeV | central chicane dipoles ORBUMP 2a/2b | 0.3496 T, 2 × 0.5585 m | Note (not in source): 1.8×10⁻⁷ total | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56] |
| Present Booster scaled to 0.8 GeV | centre ORBUMP of the 400 MeV 3-bump | would need about 0.45 T | "unacceptable Lorentz stripping" | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54] |
| Present Booster, 0.4 GeV | centre ORBUMP | 1.4 kG m integrated, about 44 mrad | not an issue at 400 MeV | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54] |
| J-PARC RCS, 0.4 GeV | septa, quadrupoles, BMCs before the foil | maximum 0.55 T | loss < $10^{-6}$; < 1 W of the 133 kW | [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 143-144] |
| J-PARC RCS, 0.4 GeV | injection septum | 0.55 T, 2 m (Table 3.2.2.3.1) | "limited by Lorentz stripping rate" | [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 468] |
| Proton Driver II, 0.6 GeV | injection septum | 0.2135 T, 2 m | not discussed | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 99] |
| Proton Driver II, 0.6 GeV | injection dipole | 0.2 T | - | [protondriver2_2002/01_ch01-03_layout_optics p. 19] |
| Nagaitsev-Lebedev, 2 GeV | merging chicane dipole B2 | 0.20 T | loss $1.3\times10^{-6}$ ($8.7\times10^{-7}$ /m) | [nagaitsev_lebdev_rcs p. 16] |
| SNS, 1 GeV | injection dipole | - | $1.3\times10^{-7}$, 0.3 W/m (uncontrolled-loss budget) | [wei_ring_design/02_p026-050 p. 29] |
| SNS HEBT, 1 GeV | whole 169 m line | - | $1.7\times10^{-6}$, 0.02 W/m | [wei_ring_design/02_p026-050 p. 29] |

J-PARC Fig. 2.2.3.1.3 (loss fraction vs $B$ for magnet lengths 0.5-3 m): at 0.6 GeV, $10^{-9}$ at about 0.345-0.36 T and $10^{-6}$ at about 0.425-0.45 T; at 0.4 GeV, $10^{-9}$ at about 0.445-0.455 T, $10^{-6}$ at about 0.55-0.565 T; longer magnets lose more at the same field (read from figure, approx.) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 144].

Note (not in source): a J-PARC-type septum of 0.43-0.55 T on the H- line would lose $10^{-4}$ to $10^{-2}$ at 0.8 GeV (table in 3.2), so the J-PARC septum fields do not transfer; at 0.8 GeV a septum the H- passes must stay near or below 0.35 T. The ring's own dipoles are weak at injection: for 1.4 T at 8 GeV the field at 0.8 GeV is $1.4\times4.881/29.65 = 0.23$ T, so an H- path through a ring dipole at injection field (as in dispersive injection) has negligible Lorentz loss. Fields seen off-axis in a quadrupole (J-PARC brings the H- through the corner of a quadrupole aperture) are $G\,r$ at the injection gradient and must be checked the same way.

Loss goals that turn these fractions into limits: PIP-II line goal 0.1 W/m, i.e. $5\times10^{-6}$ /m [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 45]; hands-on maintenance about 1 W/m uncontrolled [wei_ring_design/02_p026-050 p. 29]. Lorentz losses occur in one magnet, so the sources keep them orders of magnitude below these averages.

### 3.4 Excited H0 and the field near and after the foil

- A foil produces some H0 in excited states. A field after the foil strips the high-$n$ states; those protons then have wrong angles and are lost uncontrolled. J-PARC gives the fraction of H0 with principal quantum number $n \ge m$ [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 144-145]:

$$\text{fraction}(n \ge m) = \sum_{n=m}^{\infty}\frac{1}{n^3}\Big/\sum_{n=1}^{\infty}\frac{1}{n^3}.$$

| $m$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| yield of H0 with $n \ge m$ | 1 | 0.1681 | 0.0641 | 0.0333 | 0.0203 | 0.0136 | 0.0097 |

- J-PARC (0.4 GeV, 290 µg/cm² foil): about 0.4 kW of H0 is produced; with bump fields about 0.2 T, states with $n \ge 6$ are stripped (0.0136 of the H0), about 6 W of uncontrolled loss; $n \le 5$ survive to the second foil and go to the dump [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 144]. From the lifetime curves (Fig. 2.2.3.1.4): $n = 6$ states ionize at about 0.15-0.17 T at 0.4 GeV, $n = 4$ at about 0.4-0.7 T at 0.4 GeV (read from figure, approx.) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 145].
- Note (not in source): the rest-frame field scales with $\beta\gamma B$; the same field at 0.8 GeV needs $B$ times $1.0164/1.5585 = 0.652$. So 0.2 T at 0.4 GeV corresponds to 0.13 T at 0.8 GeV, and the $n = 4$ range 0.4-0.7 T to about 0.26-0.46 T. A 0.35 T chicane dipole after the foil at 0.8 GeV (as ORBUMP 3 in PIP-II) would therefore strip $n \ge 5$ and part of $n = 4$, about 2-3 % of the H0. The PIP-II CDR does not discuss this.
- Proton Driver II (0.6 GeV, 300 µg/cm²): stripping efficiency 99.2 %; H0 with $n \ge 5$ is 0.016 % of the beam; these are stripped before the dump and become halo; $n \le 4$ reach the neutral dump [protondriver2_2002/04_ch06-12_loss_injection_civil p. 99].
- SNS: excited H0 at the foil, $1.3\times10^{-5}$ of the beam, 26 W, taken to a collimator [wei_ring_design/02_p026-050 p. 28].
- Nagaitsev-Lebedev do the opposite: the third chicane dipole B3 (0.833 T) strips on purpose any H- that missed the foil and the excited H0; most are captured, some are lost in the collimation just downstream; field-stripped particles have about 1 mrad rms angular spread [nagaitsev_lebdev_rcs p. 16, 19].
- The field at the foil must let excited H0 leave with negligible decay [wei_ring_design/01_p001-028 p. 14], and must be low enough to control the stripped electrons (Section 4.6).

## 4. The stripping foil

### 4.1 Thickness and stripping efficiency

| Source | Energy | Foil | Stripping result | Origin |
|---|---|---|---|---|
| PIP-II Booster | 0.8 GeV | 600 µg/cm² carbon; 400 would still work | < 0.1 % H0, negligible H- | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 61] |
| Eldred-Valishev | 0.8 / 1.0 GeV | 600 µg/cm²; ≥ 380 needed at 0.8 GeV for 99 %; required thickness scales as $\beta^2$ | almost 200 µg/cm² margin at 1 GeV | [eldred_valishev_rcs p. 24] |
| Nagaitsev-Lebedev | 2 GeV | 600 µg/cm² (or 420 µg/cm² rolled by 45°, same stripping, better cooling) | about 0.5 % H0, negligible H- | [nagaitsev_lebdev_rcs p. 16, 21] |
| J-PARC RCS | 0.4 GeV | 1st foil 290 µg/cm² (99.7 %); 2nd and 3rd foils thicker, for the dump line | 99.7 % | [jparc_tdr/12_ch10a_parameter_list p. 749] |
| J-PARC RCS hardware | 0.4 GeV | 300-500 µg/cm² | - | [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 450] |
| Proton Driver II | 0.6 GeV | 300 µg/cm² graphite, 1.6 cm × 3.0 cm corner foil | 99.2 % | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 95, 99] |
| Present Booster | 0.4 GeV | "300 micro-gram" on the girder drawing | - | [booster_rookie_book/01_p001-046 p. 14] |
| Wei review | - | typical 200-400 µg/cm² | - | [wei_ring_design/01_p001-028 p. 14] |

PIP-II cross sections at 800 MeV (carbon): $\sigma_{H^-\to H^0} = 67.6\times10^{-16}$ cm², $\sigma_{H^-\to H^+} = 1.2\times10^{-16}$ cm², $\sigma_{H^0\to H^+} = 26.4\times10^{-16}$ cm² [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 61].

Note (not in source): with $\beta^2$ scaling, 380 µg/cm² at 0.8 GeV corresponds to 273 µg/cm² at 0.4 GeV, consistent with the J-PARC 290 µg/cm² at 99.7 %.

### 4.2 Foil hits by the circulating beam

| Source | Mean hits per injected particle | Peak hit density | Origin |
|---|---|---|---|
| PIP-II Booster | 6.1 secondary hits | 63 hits/particle/cm² (secondary, foil corner); primary 15.4 at the linac spot | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 62-63] |
| Eldred-Valishev RCS (1 GeV, 26×10¹²) | - | 98 hits/particle/cm² | [eldred_valishev_rcs p. 22] |
| Proton Driver II | 5.22 | - | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 99] |
| Nagaitsev-Lebedev | about 50 secondary passages | 2.2 passages/mm²/particle at the corner (caption prints 22) | [nagaitsev_lebdev_rcs p. 21] |
| J-PARC (assumed for heating) | 10 | - | [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 455] |
| Tang review | can exceed 10 | - | [tang_ring_design p. 13] |

Proton Driver II foil interaction results: energy loss per pass $1.6\times10^{-6}$; nuclear interaction rate $2.0\times10^{-5}$; particle loss from foil interactions $7.3\times10^{-5}$ [protondriver2_2002/04_ch06-12_loss_injection_civil p. 99].

### 4.3 Foil heating model (Eldred-Valishev)

Heating rate [eldred_valishev_rcs p. 22]:

$$\frac{dT_H}{dt} = \rho_h\,N\,\Delta t^{-1}\,\frac{dE}{\rho\,dx}\,c_p^{-1}\qquad(5.1)$$

with $\rho_h$ the peak hit density (hits per particle per cm²), $N$ the ring intensity, $\Delta t$ the injection pulse duration, $dE/\rho dx$ the stopping power (eV cm²/µg; 2.1 at 0.8 GeV, 2.0 at 1 GeV), $c_p$ the specific heat of carbon, given as a polynomial in $T$ (Eq. 5.2; $T$ in K):

$$c_p(T) = 2.25374 + 3.81216\cdot10^{-5}T - 377.700\,T^{-1} - 1.81792\cdot10^{5}T^{-2} + 6.66549\cdot10^{7}T^{-3} - 6.01191\cdot10^{9}T^{-4}.$$

With fast phase-space equilibrium the hits grow quadratically in time [eldred_valishev_rcs p. 22]:

$$\rho_h(t) = g_0\,\Delta t\,\left(\epsilon_n\sqrt{\beta_x\beta_y}\right)^{-1}\frac{v}{C}\left(\frac{t}{\Delta t}\right)^2\qquad(5.3)$$

$$\frac{dT_H}{dt} = g_0\,N\,\frac{dE}{\rho dx}\,c_p^{-1}\left(\epsilon_n\sqrt{\beta_x\beta_y}\right)^{-1}\frac{v}{C}\left(\frac{t}{\Delta t}\right)^2\qquad(5.4)$$

$g_0 = 0.25$ is the geometric factor of the injection scheme, taken from the PIP-II simulation (anti-correlated painting); $v$ is the beam velocity, $C$ the circumference, $\epsilon_n$ the 95 % normalized emittance. Radiative cooling of both faces [eldred_valishev_rcs p. 23]:

$$\frac{dT_C}{dt} = 2e\,\sigma_{sb}\,c_p^{-1}\,(\rho\Delta x)^{-1}\,T^4\qquad(5.5)$$

with $e = 0.5$ the emissivity, $\sigma_{sb}$ the Stefan-Boltzmann constant, $\rho\Delta x$ the foil areal density. The net rate is $dT/dt = dT_H/dt - dT_C/dt$, integrated pulse by pulse [eldred_valishev_rcs p. 23].

Table 6 of the source [eldred_valishev_rcs p. 22]:

| Parameter | PIP-II Booster | RCS baseline |
|---|---|---|
| Injection energy | 0.8 GeV | 1.0 GeV |
| Ring circumference, repetition rate | 474 m, 20 Hz | 600 m, 15 Hz |
| Foil thickness | 600 µg/cm² | 600 µg/cm² |
| Stopping power | 2.1 eV cm²/µg | 2.0 eV cm²/µg |
| Injection current | 2 mA | 2 mA |
| Ring intensity | 6.6×10¹² | 26×10¹² |
| Pulse duration | 0.55 ms | 2.17 ms |
| 95 % normalized emittance | 16 mm mrad | 24 mm mrad |
| $\beta_x\beta_y$ at the foil | 124 m² | 320 m² |
| Circulating 95 % spot size | 210 mm² | 440 mm² |
| Peak hit density | 63 hits/particle/cm² | 98 hits/particle/cm² |
| Heating rate | 370 K/ms | 540 K/ms |
| Peak foil temperature | 830 K | 1640 K (1630 K elsewhere in the text) |

(Circumference and repetition rate from Table 1 of the same source [eldred_valishev_rcs p. 7].) If foil heating limits intensity, fill only part of the ring [eldred_valishev_rcs p. 24].

Note (not in source): from Eq. 5.4 the heating rate at fixed $N$, $\epsilon_n$ and $C$ scales as $(\beta_x\beta_y)^{-1/2}$. For the PIP-II intensity in a 474.2 m ring the present 124 m² gives 830 K, far below the 1800 K sublimation threshold, so a replacement ring at the same intensity does not need a large β at the foil for heating reasons; halving $\beta_x\beta_y$ raises the heating rate by $\sqrt2$.

### 4.4 Other temperature results and limits

- PIP-II CDR model: deposited power 33 mW total, peak power density about 2 W/cm² at the corner, black-body cooling with emissivity 0.5, peak 640 °C after a few pulses [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 63].
- Nagaitsev-Lebedev (2 GeV, 2.6×10¹³, 10 Hz): peak about 1200 °C [nagaitsev_lebdev_rcs p. 21].
- Proton Driver II (0.6 GeV, 45 turns, 15 Hz): rise per injection below 200 K, steady state about 800 K, radiative cooling only [protondriver2_2002/04_ch06-12_loss_injection_civil p. 99, 102].
- J-PARC (0.4 GeV, 25 Hz): 300-500 µg/cm² foils reach 1200-2000 K [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 450]. ANSYS (300 µg/cm², 819 eV per traversal, 10 hits): maximum 830-1181 K depending on emissivity (0.2 or 0.8) and foil material [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 455].
- Sublimation (Eldred-Valishev Eq. 5.7): $\frac{dh}{dt}\frac{1}{\rho} = -8.12\times10^{10}\,\frac{\exp(-83500/T)}{T^{1/2}}$ (units g K$^{1/2}$ cm⁻² s⁻¹ on the coefficient); above about 1800 K carbon sublimates; at 1950 K peak the foil loses 50 µg/cm² in about a year, at 2150 K in about a week [eldred_valishev_rcs p. 23-24].
- J-PARC Knudsen evaporation estimate: $W = 2.11\times10^{3}\,P_t\,A\,(M/T)^{1/2}$ kg/h ($P_t$ vapour pressure in Torr, $A$ area, $M$ molar mass, $T$ in K); 34 µg/h at 2000 K, so a 300 µg/cm² foil ruptures in about 6 h at that temperature [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 454].

### 4.5 Foil geometry, mounting and exchange

- Corner foil: the linac beam hits near a corner so that betatron and synchrotron motion take circulating particles away from the foil (as at SNS) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 59]. Foil edges are placed 2.58 rms sizes from the linac beam centre so that 1 % misses: 1.95 mm horizontally and 3.51 mm vertically in PIP-II [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60]. Nagaitsev-Lebedev place the edges at 2.32σ (about 2 % miss); foil corner at $x_f = 9.25$ mm, $y_f = 3.38$ mm, injected H- at $x = 11.80$ mm, $y = 5.85$ mm relative to the reference orbit [nagaitsev_lebdev_rcs p. 16].
- Proton Driver II: corner foil with two edges supported and two free, 1.6 cm × 3.0 cm [protondriver2_2002/04_ch06-12_loss_injection_civil p. 95, 99-101].
- J-PARC: foils mounted with carbon fibres; foil exchanger with about 15 foils [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 451-459].
- Present Booster: 8 foils on a changer [booster_rookie_book/01_p001-046 p. 12]. PIP-II foil changer: 0.3047 m flange-to-flange [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56].

### 4.6 Stripped electrons

- Each stripped electron has kinetic energy $(\gamma-1)m_ec^2$ with the ion's $\gamma$; the electron current is twice the H- current [wei_ring_design/01_p001-028 p. 14]. PIP-II: two 400 keV electrons per H-, about 18 W total, bent 180° by the downstream dipole field; an electron dump must keep them from heating the foil [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 64]. Note (not in source): 0.435 MeV each at 0.8 GeV; 2 × 0.435 MeV × 2 mA = 1.74 kW during the pulse, 19 W average at 1.1 % duty.
- J-PARC (0.4 GeV): 218 keV, 660 µA average, 144 W. Electron $B\rho = 0.173$ T cm; the field near the foil is kept below 0.012 T (radius about 15 cm), with a collector about 15 cm from the injection point and the 486 π mm mrad clearance kept for the beam [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 457-458]. The optics section states the rule as an electron bending diameter of more than 100 mm (about 120 mm achieved, foil 350 mm from the end of BMC3) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 145]. (The J-PARC field/radius table prints field values a factor 10 off; see the source page.)
- Nagaitsev-Lebedev (2 GeV): two 1.1 MeV electrons per H-, about 90 W, reflected by the B3 field onto an electron dump [nagaitsev_lebdev_rcs p. 18].
- At SNS the foil bracket was damaged by stripped electrons [tang_ring_design p. 13].
- Note (not in source): at 0.8 GeV the electron $B\rho = 2.66\times10^{-3}$ T m, so a field of 0.018 T gives a 15 cm radius and 0.053 T a 5 cm radius.

## 5. Painting and injection timing

### 5.1 Transverse painting methods

Tang Table 4, dispersion-free injection ("bump" = dynamic ring orbit bump, "sweeping" = injection-angle sweep in the line) [tang_ring_design p. 14]:

| Type | Advantage | Disadvantage |
|---|---|---|
| Correlated, bump-bump | paint over halo | singular density; coupling emittance growth; rectangular profile |
| Anti-correlated, bump-bump | immune to coupling; elliptical profile | halo growth; extra aperture |
| Correlated, bump-sweeping | paint over halo; saves injection space | foil support difficult; sensitive to operation errors |
| Anti-correlated, bump-sweeping | immune to coupling; elliptical profile; saves space | foil support difficult; sensitive to operation errors; rise time of sweeping magnet |

Painting goes from the inner to the outer part of the acceptance so that later beam paints over halo; correlated = inner to outer in both planes, anti-correlated = inner to outer in one plane and outer to inner in the other. SNS: correlated, bumps in both planes; J-PARC RCS: anti-correlated, horizontal bump plus vertical angle sweep; CSNS: anti-correlated, bumps in both planes [tang_ring_design p. 14]. Eldred-Valishev: anti-correlated painting minimizes peak foil heating for PIP-II and their RCS [eldred_valishev_rcs p. 22-23].

### 5.2 The PIP-II scheme (0.8 GeV, 292 turns)

- Closed-orbit motion during painting is about 2σ of the final beam in each plane: vertical by the pulsed chicane, horizontal by regular Booster dipole correctors outside the straight [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 55].
- x and y orbit displacements follow an ellipse with semi-axes 6.1 mm (H) and 11 mm (V); only 84 % of the ellipse quarter is used, so the actual displacements are 5.3 mm and 9.5 mm. After painting the beam is moved vertically to the central orbit [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 59]. (Eldred-Valishev call the PIP-II scheme anti-correlated [eldred_valishev_rcs p. 22].)
- Horizontal bump: corrector strengths needed (kG cm): HS08 -1.867, HS09 0.72, HS11 0.192, HS12 0.72, HS13 -1.723; slew rate needed 4.5 kG cm/ms against 3.24 kG cm/ms available from present correctors [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 58-59].
- Linac β and α at the foil are the Booster values times 0.483 so that the linac phase space is inscribed in the Booster acceptance; linac dispersion and its derivative are zero at the foil [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60].
- Tunes must differ by more than 0.01 for uniform painting; the simulation used $Q_x = 6.8$, $Q_y = 6.81$ [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 61].
- Result: 95 % of particles within 17 mm mrad and almost 100 % within 23 mm mrad (normalized) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 62]. Laslett tune shift and its requirement: `space_charge_apertures_and_beam_parameters.md`.

### 5.3 Other schemes

- Proton Driver II (0.6 GeV, 45 turns, 90 µs): three 1 m horizontal kickers bump the orbit by 24.7 mm onto the foil; the kick is reduced to paint from the centre outward horizontally; kickers in the injection line sweep the vertical angle from maximum to zero; 3π mm mrad (95 %) painted to 40π mm mrad (100 %) normalized; horizontal bump at the foil 27 mm = 11.3 mm painting + 15.7 mm to move off the foil in 6 turns [protondriver2_2002/04_ch06-12_loss_injection_civil p. 94-97]. Bump waveforms ($N$ = turn number) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 96]:
  $$B = B_0\left[0.5815 + 0.4185\left(1-\sqrt{\tfrac{2N}{45}-\left(\tfrac{N}{45}\right)^2}\right)\right],\ N<45;\qquad Y' = Y'_0\sqrt{2\,\tfrac{45-N}{45}-\left(\tfrac{45-N}{45}\right)^2},\ Y'_0 = 1.0395\ \mathrm{mrad}.$$
  After turn 45 the kick falls to 0 within 6 turns (Eq. 7.2; its printed denominator "10.31.85" is garbled).
- J-PARC RCS (0.4 GeV, 308 turns, 500 µs): 4 painting bumps sweep the horizontal closed orbit (square-root decay of currents, closed through two quadrupoles); 2 vertical painting magnets in the line at π upstream of the foil sweep the injection angle; correlated or anti-correlated by changing the vertical excitation [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 141-142] [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 469-470]. Painting emittance 216 π mm mrad (144 for main-ring cycles), collimator 324, physical aperture 486 π mm mrad (all un-normalized) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 140].
- Nagaitsev-Lebedev (2 GeV, about 1000 turns): 4 fast correctors per plane (30 kG cm, 30 kG cm/ms) control position and angle at the foil [nagaitsev_lebdev_rcs p. 16]. Closed orbit at the foil [nagaitsev_lebdev_rcs p. 19]:
  $$A_x(t) = -A_{x0}\cos\phi(t),\quad A_y(t) = -A_{y0}\sin\phi(t),$$
  with $\phi$ swept from $\phi_0$ toward $\pi/2-\phi_0$ in the first half of injection and back in the second half ("double pass"), $A_{x0} = 11.1$ mm, $A_{y0} = 10.8$ mm, $\phi_0 = 79$ mrad, $T_{inj} = 4.3$ ms (their Table I gives 2.1 ms injection; not reconciled). Injected-beam angle correlated with position: $\theta_x = x/L_x$, $\theta_y = y/L_y$ with $L_x = -42$ m, $L_y = 46$ m. Linac β, α = ring values × 0.345. After painting the beam is parked at -7.61 mm and does not touch the foil again [nagaitsev_lebdev_rcs p. 16, 19].
- CSNS: four horizontal and four vertical painting bumps around a DC chicane, anti-correlated [tang_ring_design p. 13-14].
- SNS: correlated painting [tang_ring_design p. 14].

### 5.4 Longitudinal painting

| Source | Momentum offset of linac beam | Bucket half-height | Chopping window | Result | Origin |
|---|---|---|---|---|---|
| PIP-II Booster (0.8 GeV, 474.2 m, 20 Hz) | $7\times10^{-4}$ | $2.2\times10^{-3}$ | 55 % of RF period; injection over 7 synchrotron periods | bunching factor 2.5 | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 57] |
| Nagaitsev-Lebedev (2 GeV, 553.2 m, 10 Hz) | $7\times10^{-4}$ | $5\times10^{-3}$ | 73 % of bucket (±7.3 ns) | bunching factor 2.2 | [nagaitsev_lebdev_rcs p. 22] |
| J-PARC RCS (0.4 GeV, 348.3 m, 25 Hz) | +0.4 % (500 ns chop) or +0.5 % (400 ns) | - | chopping factor 0.54 | bunching factor about 0.4 with 2nd harmonic $0.8V_{rf}\cos\phi_s$ for about 6 ms | [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 160-163] |
| Proton Driver II (0.6 GeV, 474.2 m, 15 Hz) | - | - | - | 0.1 eV s injected → 0.2 eV s circulating | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 94] |

(PIP-II and Nagaitsev-Lebedev write the bunching factor as peak over average current; J-PARC as average over peak, so 2.5 and 0.4 express similar flatness.) SNS adds an energy-spreader cavity and an energy-corrector cavity in the transport line [wei_ring_design/01_p001-028 p. 16]. Details: `rf_acceleration_and_ramp.md`.

### 5.5 Injection on the magnet ramp

- J-PARC injects over about 500 µs straddling the field minimum [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 160].
- Nagaitsev-Lebedev start injection 1.05 ms before the minimum of the 10 Hz cycle; the ±0.11 % field variation is compensated by dipole correctors [nagaitsev_lebdev_rcs p. 6].
- Eldred-Valishev: a 2nd harmonic of the magnet ramp may be needed to flatten the field during their 2.2 ms injection; the Booster instead uses horizontal correctors to stabilize the injection orbit [eldred_valishev_rcs p. 17].
- Note (not in source): for a 20 Hz sine ramp from 4.881 to 29.65 T m, $B(t) = \bar B - \hat B\cos\omega t$ with $\hat B/B_{min} = (29.65-4.881)/(2\times4.881) = 2.537$; over ±0.275 ms around the minimum, $\Delta B/B = 2.537\,(\omega t)^2/2 = 1.5\times10^{-3}$ ($\omega t = 0.0346$), compared with the $2.2\times10^{-3}$ bucket half-height and the $10^{-4}$ stability asked for longitudinal painting. The same formula reproduces the Nagaitsev-Lebedev ±0.11 % (10 Hz, ±1.05 ms, 2 → 8 GeV).

## 6. Optics at the foil and around the injection straight

### 6.1 Beta functions at the foil

| Design | $\beta_x$ (m) | $\alpha_x$ | $\beta_y$ (m) | $\alpha_y$ | $D_x$ (m) | Origin |
|---|---|---|---|---|---|---|
| Present Booster, PIP-II injection (Long 11) | 6.17 | -0.095 | 20.03 | -0.028 | 2.18 ($D'_x = 0$) | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60] |
| PIP-II linac beam at the foil | 2.98 | -0.046 | 9.67 | -0.014 | 0 | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60] |
| Proton Driver II | 9.890 | -3.243 | 12.534 | 3.833 | 0.0 (Table 7.1); -0.027 (text) | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 94-95] |
| Nagaitsev-Lebedev | $\sqrt{\beta_x\beta_y} = 20.5$ | - | | | 0 | [nagaitsev_lebdev_rcs p. 3-4] |
| Eldred-Valishev RCS | $\beta_x\beta_y = 320$ m² (geometric mean 17.9 m) | - | | | 0 (straight) | [eldred_valishev_rcs p. 22] |
| J-PARC RCS | not printed; insertion betas reach 26-30 m | - | | | 0 | [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119-121] |

Design reasoning in the sources:

- Proton Driver II: beam size at the foil large enough to avoid excessive foil temperature, but large β increases emittance growth from multiple Coulomb scattering; compromise $\beta_x \approx \beta_y \approx 10$ m [protondriver2_2002/01_ch01-03_layout_optics p. 23].
- Nagaitsev-Lebedev: the optics of seven half-cells near injection are modified (two doublets replace FODO quads) to raise $\sqrt{\beta_x\beta_y}$ from 5.5 to 20.5 m, lowering foil heating by more than an order of magnitude; local β peaks reach about 40 m [nagaitsev_lebdev_rcs p. 3-4].
- Eldred-Valishev: large β at injection reduces foil heating unless laser stripping is used [eldred_valishev_rcs p. 18].
- The linac beam is matched at the foil to the ring Twiss scaled by the emittance ratio (0.483 in PIP-II, 0.345 in Nagaitsev-Lebedev), with zero linac dispersion [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60] [nagaitsev_lebdev_rcs p. 19].

Note (not in source): beam half-size at the foil for 16 mm mrad (95 %, normalized) at 0.8 GeV, i.e. 10.27 mm mrad geometric: 8.0 mm at β = 6.17 m, 10.1 mm at 10 m, 14.3 mm at 20 m, 17.6 mm at 30 m; for the 25 mm mrad acceptance: 9.9, 12.7, 17.9, 21.9 mm.

### 6.2 Dispersion at the foil

- Dispersion-free injection: Proton Driver II ($D_x = 0$ in the straights) [protondriver2_2002/01_ch01-03_layout_optics p. 19], J-PARC (insertions have $\eta = 0$) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119], Nagaitsev-Lebedev [nagaitsev_lebdev_rcs p. 4], SNS and CSNS [wei_ring_design/01_p001-028 p. 15] [tang_ring_design p. 13]. Reasons: independent transverse and longitudinal painting, tolerance to linac energy errors [wei_ring_design/01_p001-028 p. 15]; RF cavities in the same straights need zero dispersion [protondriver2_2002/01_ch01-03_layout_optics p. 23].
- The present Booster injects at $D_x = 2.18$ m; the linac spot is shifted 1.5 mm outward for the longitudinal-painting offset $\Delta p/p = 7\times10^{-4}$ [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 59-60].
- Dispersive injection (ISIS, ESS) injects in the middle of a lattice dipole in a high-dispersion arc, and allows momentum-halo collection 180° downstream [wei_ring_design/01_p001-028 p. 12, 14-15].

### 6.3 Present Booster long-straight optics (where the PIP-II numbers come from)

- 24 periods FOFDOOD of 19.76 m; 6 m long straight; $\beta_x$ about 6-6.8 m and $\beta_y$ about 20-21 m in the long straight; $\beta_x$ about 33 m in the short straight [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 53] [booster_rookie_book/01_p001-046 p. 15, 20].
- Dispersion in the long straight: about 1.2 m [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 53]; 2.18 m at the foil [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60]; 1.841 m (1973 design) [booster_1973/01_p001-053 p. 14]; about 2.0 m (read from figure, approx.) [booster_rookie_book/01_p001-046 p. 20]. The sources disagree; 1.2 m is the outlier.
- Full lattice: `existing_booster_lattice_and_magnets.md`.

### 6.4 Quadrupoles around the foil and separation of beams

- Proton Driver II: the foil sits between the F and D quads of a doublet. A defocusing quad upstream of the foil separates injected and circulating beams at the injection Lambertson; a focusing quad behind the foil separates the H0 from the circulating beam at the entrance of the neutral-beam dump; the drifts of the adjacent cells hold the H- line and the H0 dump [protondriver2_2002/01_ch01-03_layout_optics p. 23-24]. A 2 m septum upstream of the foil gives 400 mm separation between H- and protons at the quadrupole upstream of the foil [protondriver2_2002/04_ch06-12_loss_injection_civil p. 95].
- J-PARC: the incoming beam passes through the corner of the useful quadrupole aperture; septa beside the quadrupoles increase the separation; after retuning, the injection angle is adjusted by steering magnets in the line [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 141] [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 470]. RCS vacuum ducts in the injection quads are elliptical 400 × 300 mm (264 mm round elsewhere) [jparc_tdr/13_ch10b_parameter_list p. 764].
- Nagaitsev-Lebedev: the injection quads have 45 mm aperture radius [nagaitsev_lebdev_rcs p. 23].

### 6.5 Phase advances

- Painting kickers: the phase advance between the first and last painting kickers (on each side of the foil) should be close to 180° to limit kicker strength [protondriver2_2002/01_ch01-03_layout_optics p. 23-24]. J-PARC vertical painting magnets are in the line at phase π upstream of the foil [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 142]. 1973 Booster: much weaker bump magnets would work at 1/4 betatron wavelength from the inflector, but those straights were full of RF cavities [booster_1973/03_p098-122 p. 108].
- Foil to collimators: at least $2\pi/3$ phase advance between the foil and the first arc, with two-stage scattering collimators there; SNS lacks this, J-PARC puts its main collimators between injection and the first arc [eldred_valishev_rcs p. 18, 25]. J-PARC: injection in the first 1.5 cells of the injection insertion, transverse primary collimators just downstream, five secondaries downstream of them; longitudinal primary at the dispersion maximum of the arc upstream; efficiency 98-99 % [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119, 148-149]. Proton Driver II: collimators in the first 58 m of the arc after the injection straight, secondaries at phase advances near $k\pi\pm30^\circ$ from the primaries [protondriver2_2002/04_ch06-12_loss_injection_civil p. 84-85]. Nagaitsev-Lebedev: collimators downstream of Q7, all within the injection-extraction straight [nagaitsev_lebdev_rcs p. 24]. Full treatment: `collimation_and_beam_loss.md`.

### 6.6 Optics perturbation by bumps and chicane

- J-PARC: bump magnets are rectangular, so the bumped orbit sees edge focusing: kicks up to 57 mrad (fixed) and 26 mrad (painting) at 0.4 GeV give up to 0.05 vertical and 0.001 horizontal tune shift and up to +10 % vertical β [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 145-146].
- Nagaitsev-Lebedev: DC chicane gives a ±5 % vertical β wave, correctable with trims [nagaitsev_lebdev_rcs p. 16].
- SNS tune-shift budget: fixed injection chicane ±0.004, injection painting bump ±0.001 [wei_ring_design/01_p001-028 p. 25].
- Proton Driver II: kickers cause negligible perturbation of β and dispersion [protondriver2_2002/04_ch06-12_loss_injection_civil p. 95].
- Field quality: chicane magnets $10^{-3}$ multipole tolerance (lattice dipoles and quadrupoles $10^{-4}$) [wei_ring_design/01_p001-028 p. 22].

### 6.7 Apertures in the injection region

- J-PARC: the injection bump orbit must keep the full ring acceptance (486 π mm mrad) to avoid uncontrolled loss at the injection point [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 141]. Beam-stay-clear half-width [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 467]:
  $$\mathrm{BSC} = \sqrt{\beta\varepsilon} + \eta\,(dp/p) + \text{orbit stability} + \text{orbit adjustment width} + \text{COD},$$
  with $\varepsilon$ = 10π mm mrad for the injected beam, $dp/p$ = ±0.3 %, COD 3 mm.
- PIP-II Booster insert: D magnet pole tips ±28.6 mm on the central orbit; aperture "6 in" and "5 in" between the chicane magnets, +160 mm inside PM-2 where it is set by the injected trajectory (read from figure, approx.) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 55-56].
- Nagaitsev-Lebedev: chamber radius 42 mm at the foil [nagaitsev_lebdev_rcs p. 17].
- Proton Driver II: full aperture 152.4 × 101.6 mm [protondriver2_2002/04_ch06-12_loss_injection_civil p. 94].
- SNS injection-kicker chambers are ceramic with a 1 µm Cu + 0.1 µm TiN coating [wei_ring_design/02_p026-050 p. 32]; J-PARC injection bump magnets are out of vacuum [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 141]. See `vacuum_chambers_and_component_spacing.md`.

## 7. Injection layouts, element by element

### 7.1 PIP-II Booster, 0.8 GeV, Long 11 (5.6804 m flange-to-flange)

Vertical chicane of four pulsed dipoles (the 2006 three-bump design with the centre magnet split into ORBUMP 2a and 2b), foil after the central pair, absorber after the last dipole [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54-57]. Long 11 is at $s$ = 204.3 to 210.3 m of the ring [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 58]. Table 2.15; accumulated length is measured from the flange of the upstream gradient magnet, at the end of each element [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56]:

| # | Element | Accumulated (m) | Flange-flange or drift length (m) | Magnetic length (m) | Field (T) |
|---|---|---|---|---|---|
| 1 | Drift 1 | 0.07067 | 0.07067 | | |
| 2 | ORBUMP 1 | 0.7624 | 0.69171 | 0.5585 | 0.3496 |
| 3 | Drift 2 | 1.7724 | 1.01 | | |
| 4 | ORBUMP 2a | 2.4641 | 0.69171 | 0.5585 | 0.3496 |
| 5 | ORBUMP 2b | 3.1558 | 0.69171 | 0.5585 | 0.3496 |
| 6 | Drift 3 | 3.2570 | 0.1012 | | |
| 7 | Foil changer | 3.5617 | 0.3047 | | |
| 8 | Drift 4 | 4.1667 | 0.6050 | | |
| 9 | ORBUMP 3 | 4.8584 | 0.69171 | 0.5585 | 0.3496 |
| 10 | Drift 5 | 5.1584 | 0.3 | | |
| 11 | Absorber | 5.6584 | 0.5 (printed ".05") | | |
| 12 | Drift | 5.6804 | 0.02202 | | |

The absorber length is printed ".05" but the accumulated lengths and the text (minimum 0.5 m at 800 MeV) give 0.5 m. Note (not in source): each ORBUMP gives 0.3496 T × 0.5585 m = 0.1953 T m = 40.0 mrad at 0.8 GeV; flange-to-flange minus magnetic length leaves 0.133 m per magnet for coil ends and flanges.

Orbit and beams: closed orbit moved to 45 mm at the foil, collapsing by about 17 mm to about 28 mm during injection, back to zero after; about 68 mm in ORBUMP 2a/2b; H- arrives at the foil at 45 mm with -40 mrad vertical angle [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 55]. (Painting is given elsewhere as 11 mm vertical, Section 5.2.) The vertical chicane also does the vertical painting; horizontal painting uses correctors in the short straights on both sides [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178].

Upstream of the straight: C-dipole 1.8 m, 0.326 T, -120 mrad, over the upstream gradient magnet (0.15 m above its steel), ending 0.505 m upstream of ORBUMP 2 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 57].

Figure 2.49 (elevation, beam-line coordinate 6-14 m, read from figure, approx.): upstream gradient magnet ends at about 7.5 m; PM-1 about 7.7-8.3; PM-2a about 9.0-9.8; PM-2b about 9.8-10.5; foil changer about 10.6-10.9; PM-3 about 11.5-12.2; absorber about 12.6-13.1; downstream gradient magnet from about 13.2 m [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56].

Other equipment that must fit between the dipoles (not in Table 2.15): correction element package 0.6 m; vacuum bypass and valve 0.45 m; ion pumps 0.2 m; horizontal painting dipole about 0.2 m; diagnostics/instrumentation about 0.25 m [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56].

### 7.2 PIP-II alternative: lengthened straight, four-bump chicane

- Motivation: MARS model of the 7.1 layout with 400 W of waste beam (2 % H- miss + 0.2 % H0; absorber of a 5 × 5 × 30 cm tungsten core, 15 cm steel, on a concrete pedestal, with marble) gives about 4 MGy/yr at the downstream gradient magnet and about 100 mSv/hr residual; with 20-30 MGy insulation life the magnet would be replaced every 5-7 years [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178-179].
- Alternative: shorten the gradient magnets by about 30 % to lengthen the straight by about 0.86 m; vertical four-bump chicane with the foil between the two central dipoles at the bump peak; waste beam hits the absorber farther from the magnet aperture; room for shielding and for separate painting magnets in both planes. Coil dose 0.12 MGy/yr; residual dose 10-100 mSv/hr [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 179]. Note (not in source): 5.68 + 0.86 = 6.54 m.
- Figure 3.89 (elevation vs $s$, read from figure, approx.): upstream gradient magnet ends at about 6.6 m; chicane dipoles at about 7.0-7.6, 9.2-9.6, 9.7-10.1 and 11.8-12.2 m; four thin painting magnets at about 5.7, 8.5, 11.3 and 15.6 m (two outside the straight); absorber "L = 0.50 m" at about 12.5-12.8 m, with "0.237 m" and "0.3080 m" printed next to it; downstream gradient magnet starts at about 13.8 m (about 7.2 m clear in the drawing, more than 6.54 m; the figure is schematic). H- descends from about 106 mm to about 55 mm at the foil [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 179].
- MARS model of the alternative: 30 cm tungsten absorber in 10 cm steel, 10 cm marble upstream of the gradient magnet [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 179-180].
- The source does not say how the bending and focusing lost by shortening the gradient magnets would be restored.

### 7.3 Present Booster, 0.4 GeV, Long 1

- 2006 three-bump system: three pulsed ORBUMP dipoles displace the closed orbit by about 44 mm onto the foil for about 35 µs; no painting; centre dipole 1.4 kG m, about 44 mrad; ORBUMP spacing about 1.75 m [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54]. Fig. 2.47 numbers: offsets 0.021, 0.037 and 0.054 m; 0.085 m for the incoming line; 0.52 m dimension; 23.45 mrad [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54]. At 800 MeV this system would need about 0.45 T in the centre dipole and leaves no room for a dump [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54].
- Earlier girder (Rookie Book, 1998), in beam order: DC septum, wire scanner, ORBUMP 1, spool piece, valve, ORBUMP 2, foil changer (8 foils, 300 µg), electron catcher, BPM, ORBUMP 3, valve, ORBUMP 4, H- detector, BPM, correction elements, injection toroid; the injected beam is about 8 cm outside the orbit after the septum; the ORBUMPs are pulsed for about "50 ms" (as printed); 5-6 turns in practice [booster_rookie_book/01_p001-046 p. 11-14]. No lengths printed; it fits in the 6 m long straight.
- Full history: `existing_booster_rf_injection_extraction.md`.

### 7.4 Booster 1973, 0.2 GeV protons (multiturn proton injection, historical)

Injection point 2 ft downstream of the centre of a 6 m straight: pulsed septum magnet (3 kG, 8.3°) then a 0.7° electrostatic inflector with a 0.002 inch Ta septum; two pairs of bump magnets (18 inch long, 2.46 inch gap, 4.0 kG peak, 2.75 kG for 59 mrad, 20 kA, 47 µs) for a 1-1/8 inch bump; 3-4 turns of 9π into 90π mm mrad; $Q_x$ = 6.55 [booster_1973/03_p098-122 p. 106-108, 113]. Shown as the non-H- reference case.

### 7.5 Proton Driver II, 0.6 GeV, 474.2 m, 15 Hz (injection in the last two cells of a 75.44 m straight)

- Straight P20: 7 doublet cells of 10.777 m; QD 1.126 m and QF 1.262 m, 0.47 m apart; 0.2 m trims 0.19 m outside each quad; free drift 7.029 m (7.139 m between trims); zero dispersion [protondriver2_2002/01_ch01-03_layout_optics p. 14, 19, 25-26]. RF in about the first 5 cells, injection in about the last 2 cells before arc P30 (read from figure, approx.) [protondriver2_2002/01_ch01-03_layout_optics p. 16]. Cell details: `reference_lattices.md`.
- Element order (Fig. 7.3, plan view): QD, QF, kicker; QD, foil, QF (H- enters from below through the septum, "dY = 8 mm", "1 mrad"); kicker; H0 dump; kicker; QD, QF [protondriver2_2002/04_ch06-12_loss_injection_civil p. 97].
- Positions from Fig. 7.1 (path length 215-240 m; read from figure, approx.): kicker at 216-217 m, septum 221-222 m, QD about 227 m, foil about 227.5 m, QF about 228.5 m, kickers about 230 m and 235.5 m; $\beta_x$ 4.5-14.5 m and $\beta_y$ 7-18.5 m in this region [protondriver2_2002/04_ch06-12_loss_injection_civil p. 96].

Table 7.2, septum and kickers [protondriver2_2002/04_ch06-12_loss_injection_civil p. 99]:

| Element | Field (G) | Current (A) | Inductance (µH) | Length (m) | Pole width (mm) | Gap (mm) | Turns | Septum (mm) |
|---|---|---|---|---|---|---|---|---|
| Septum | 2135 | 6720 | 2.538 | 2 | 40 | 40 | 1 | 15 |
| Kicker-1 | 108 | 37.98 | 126 | 1 | 152 | 102 | 8 | - |
| Kicker-2 | 92 | 22.48 | 126 | 1 | 152 | 102 | 8 | - |
| Kicker-3 | 212 | 74.40 | 126 | 1 | 152 | 102 | 8 | - |

Note (not in source): at 0.6 GeV ($B\rho = 4.07$ T m) the septum bends about 105 mrad and the kickers about 2.7, 2.3 and 5.2 mrad. Kicker-3 (212 G) exceeds the "maximum kicker field 0.19 kG" of the text [protondriver2_2002/04_ch06-12_loss_injection_civil p. 95].

Table 7.1 (selected) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 94]: injected 3π mm mrad (95 %) normalized, painted 40π (100 %); 0.1 → 0.2 eV s; 90 µs (45 turns); 3×10¹¹ per bunch, $h = 84$, 42.08 MHz, 1.996 µs; aperture 152.4 × 101.6 mm; tunes 11.415, 7.303; injected σx = 1.95 mm, σy = 2.20 mm; injected beam at 27.00 mm and 9.529 mrad at the foil; half-sizes after painting 17.45 mm (x), 19.64 mm (y).

### 7.6 J-PARC RCS, 0.4 GeV, 348.333 m, 25 Hz (injection in the first 1.5 cells of the injection insertion)

Layout with positions printed in the hardware figure (mm; some digits blurred) [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 470]:

| Element | Position (mm) | Remark |
|---|---|---|
| BT (end of injection line bend) | 71000 | |
| QDX | 71674 | ring quadrupole |
| PB1 | 72834 (blurred) | painting bump |
| SEPT1 | 73100 (blurred) | injection septum on the injection line |
| PB2 | 74100 | painting bump |
| SEPT2 | 75400 | on the injection line |
| QFL | 78174 | 0.68429 T/m printed |
| SB1 | 79613 | fixed bump, 0.0553 rad printed |
| SB2 | 81243 | fixed bump |
| Foil | 82113 | midway between SB2 and SB3 |
| SB3 | 82983 | fixed bump |
| SB4 | 84613 | fixed bump |
| QDL | 86032 | 0.71096 T/m printed |
| SEPT3 | 88100 | on the H-/H0 dump line |
| PB3 | 89250 | painting bump |
| PB4 | 90200 | painting bump |
| SEPT4 | 90400 | on the dump line |
| QFM | 93892 | quadrupole |

Note (not in source): SB1-SB4 centres 5.00 m apart; QFL to foil 3.939 m, foil to QDL 3.919 m; BT to QFM 22.9 m.

Optics-section figure (read from figure, approx.): BMP1 72.5-73.0, BMP2 73.7-74.2, SEPT1 74.7-75.2, QFK 77.8-78.7, BMC1 79.2-80.1, BMC2 81.0-81.8, BMC3 82.5-83.3, BMC4 84.2-85.1, QDK 85.6-86.5, SEPT2 88.0-88.5, BMP3 89.05-89.55, BMP4 90.2-90.7 m; free drift QFK-QDK about 6.9 m holds the four BMCs [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 142-143].

Magnet tables [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 470-471]:

| Magnet | Kick (mrad) | Length (m) | Field (T) | Gap height × width (mm) |
|---|---|---|---|---|
| SB1-SB4 (fixed bump) | 55 | 0.4 × 2 | ±0.22 | 320 × 586 |
| PB1 (painting) | 26 | 0.5 | 0.165 | 240 × 468 |
| PB2 | 19 | 0.5 | 0.120 | 240 × 468 |
| PB3 | 17 | 0.5 | 0.108 | 240 × 468 |
| PB4 | 18 | 0.5 | 0.115 | 240 × 468 |
| SEP1 | 216 | 1.6 | 0.43 | 220 × 300 |
| SEP2 | 232 | 0.8 | 0.4 | 220 × 300 |
| SEP3 | 133 | 1.0 | 0.42 | 220 × 300 |
| SEP4 | 395 | 1.0 | 1.26 | 220 × 300 |

Note (not in source): SEP2 at 0.4 T × 0.8 m gives about 100 mrad at 0.4 GeV, not 232 mrad; the printed row is inconsistent.

Hardware: fixed bumps powered in series, two-turn coils, 0.1 mm silicon-steel cores, 500 µs flat top and 50 µs fall; painting bumps individually powered with square-root decay [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 469-470]. Vertical painting magnets in the line: 2 × 0.3 m, 0.1 T, 4.5 mrad (printed values not mutually consistent), gap 120 × 200 mm [jparc_tdr/12_ch10a_parameter_list p. 748]. Bump magnet currents about 30 kA (J-PARC) and 18 kA (CSNS) [tang_ring_design p. 21].

Disagreements inside the J-PARC TDR: (a) the parameter list labels the 0.5 m (0.25 × 2), 0.2 T, 26 mrad, 290 × 486 mm magnets "shift bump" and the 0.8 m, 0.22 T, 55 mrad magnets "paint bump", the reverse of the hardware section [jparc_tdr/12_ch10a_parameter_list p. 747]; (b) injection septum given as 0.55 T × 2 m [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 468], as SM-1 0.453 T × 1.5 m [jparc_tdr/12_ch10a_parameter_list p. 748], and as SEP1-SEP4 above; (c) the tunnel-layout figure gives free lengths between magnet ends in the injection insertion of 6499, 999, 3949, 9199 (to QFL), 5299 (QFL-QDL), 6499 (QDL-QFM), 6071 mm, i.e. a longest free drift of 9.2 m upstream of QFL and QFL-QDL centres 6.259 m apart instead of 7.858 m [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 605]; (d) foil "at the symmetry point between the central pair" vs "350 mm from the end of BMC3" [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 141, 145].

### 7.7 Nagaitsev-Lebedev RCS, 2 GeV, 553.2 m, 10 Hz

- Injection, extraction and collimation share one dispersion-free straight; injection optics over seven half-cells, with doublets Q3-Q4 and Q5-Q6 (about 1.5 m between centres) replacing FODO quads; quad centres (read from figure, approx.): Q132 3.5 m, Q3 11.1, Q4 12.6, foil 17.4, Q5 23.9, Q6 25.4, Q7 33.0, Q8 37.2, Q9 41.4, Q10 45.7 m (regular half cell 4.191 m) [nagaitsev_lebdev_rcs p. 4, 15].
- Horizontal 3-dipole DC chicane in the 10.43 m drift between Q4 and Q5; orbit displaced about 17.5 mm in the middle (merging) dipole; at the foil 6.24 mm with 16.4 mrad; B1 and B3 at 0.8333 T, B2 at 0.20 T; fields constant during acceleration [nagaitsev_lebdev_rcs p. 16].
- Fig. 11 (drift coordinates, read from figure, approx.): B3 at 5.75-5.92 m, foil about 6.2 m, B2 6.6-8.0 m, septum about 8.6 m, B1 8.65-8.85 m; H- enters at x about +17.5 cm [nagaitsev_lebdev_rcs p. 17].
- Injection dump right after the chicane, before Q5; collimators downstream of Q7 [nagaitsev_lebdev_rcs p. 24].
- Extraction is in the same straight [nagaitsev_lebdev_rcs p. 4].

### 7.8 CSNS RCS (Tang Fig. 7; positions read from figure, approx.)

Symmetric about the foil at $Z = 0$, horizontal plane [tang_ring_design p. 13]:

| Element | Z (m) |
|---|---|
| RQ (ring quad) | -6.2 to -5.5 |
| BV1 (vertical painting) | -5.1 to -4.8 |
| BH1 (horizontal painting) | -4.5 to -4.2 |
| ISEP1 (injection septum) | -3.0 to -1.8 |
| BV2 | -2.9 to -2.6 |
| BH2 | -2.3 to -2.0 |
| BC1 (DC chicane) | -1.6 to -1.2 |
| BC2 | -0.6 to -0.2 |
| Str-1 (primary stripper foil) | 0 |
| BC3 | 0.2 to 0.6 |
| Str-2 (second stripper) | about 0.9 |
| BC4 | 1.2 to 1.6 |
| BH3 | 2.0 to 2.3 |
| BV3 | 2.6 to 2.9 |
| ISEP2 (to beam dump) | 2.9 to 4.1 |
| BH4 | 4.2 to 4.5 |
| BV4 | 4.8 to 5.1 |
| RQ | 5.5 to 6.2 |

The DC chicane moves the closed orbit by about 50 mm; with maximum painting bumps the orbit reaches about 108 mm at the foil; about 11 m between ring quads [tang_ring_design p. 13]. CSNS: 1.6 GeV, 25 Hz [tang_ring_design p. 3]. Injection energy 0.08 GeV (phase I) per the source page.

### 7.9 SNS accumulator ring, 1.0 GeV, 248 m, 60 Hz (Wei Fig. 25)

A 12500 mm straight between the faces of the Q1 doublets (Q1-Q2 6850 mm) holds the chicane B1-B4 symmetric about the centre; foil at 2.5 kG at the downstream end of B2; horizontal kickers HK and vertical kickers VK outside the doublets on both sides; chicane bump 100 mm at the foil, painting range 40 mm [wei_ring_design/01_p001-028 p. 5, 15]. Note (not in source): 2.5 kG at the foil at 1 GeV gives the electrons ($B\rho = 3.1\times10^{-3}$ T m) a radius of about 1.2 cm.

### 7.10 ESS (dispersive injection)

Foil at the centre of a 5.1043 m low-field lattice dipole; H- enters at 7.5° to the proton orbit; H0 ($n < 5$) exits straight; four vertical painting bumps V1, V2 upstream and V3, V4 downstream [wei_ring_design/01_p001-028 p. 15].

### 7.11 Designs that give a straight but no injection layout

- Eldred-Valishev RCS (1 GeV, 600 m, 15 Hz): longest insertion 6.5 m; an insertion should be at least 6 m for an H- injection region or for four perpendicular-biased RF cavities; foil at the centre of a four-bump orbit, unstripped beam to a high-power dump, possibly via a thicker secondary foil [eldred_valishev_rcs p. 18-19, 25].
- Chou RCS (2-8 GeV, 505 m): straights of 4 doublet cells, 42.108 m; longest free drift 7.55 m [chou_rcs p. 2].
- Padidar DBA (637 m): dispersion-free "RF straight" of 2 × 3.69 = 7.4 m holds RF cavities, injection chicane, extraction septa and collimators; $\beta_x$ about 16-17 m at its centre [padidar_lattice_optimization p. 3, 8, 15].
- Proton Driver II straight-cell free drift 7.029 m; three 2.35 m Booster cavities need at least 7.05 m between quads [protondriver2_2002/01_ch01-03_layout_optics p. 24].

### 7.12 J-PARC main ring (proton kicker injection, not H-)

3 GeV protons are injected over two half cells around a QDT: two septa (SMI1 0.3 T, 1.0 m, 23.5 mrad; SMI2 1.7 T, 1.8 m, 239.85 mrad) and 5 kickers upstream, 2 kickers downstream, rise time < 250 ns; design emittance 81π mm mrad, ±0.67 %, duct 124 mm [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 255-258]. Included for completeness; it does not apply to H- injection.

## 8. Comparison of injection straights

| Design | $E_{inj}$ (GeV) | $C$ (m) | $f_{rep}$ (Hz) | Turns | Free length that holds chicane and foil | Whole injection region | Chicane / bump | $\beta$ at foil (m) | $D_x$ at foil (m) | Foil (µg/cm²) |
|---|---|---|---|---|---|---|---|---|---|---|
| Booster 1973 (protons) | 0.2 | 474.2 | 15 | 3-4 | 6 m straight | 6 m | 2 pairs of bump magnets | about 6 / 20 | 1.84 | - |
| Booster today, Long 1 | 0.4 | 474.2 | 15 | 5-6 in practice | 5.68 m f-f | 5.68 m | 3 ORBUMP (2006), 44 mm | about 6 / 20 | 1.2-2.2 | 300 |
| PIP-II Booster, Long 11 | 0.8 | 474.2 | 20 | 292 | 5.6804 m f-f | 5.68 m + C-dipole 1.8 m over the upstream magnet; H painting correctors in short straights | 4 dipoles 0.35 T, 40 mrad, vertical, 45 mm | 6.17 / 20.03 | 2.18 | 600 |
| PIP-II alternative | 0.8 | 474.2 | 20 | 292 | about 6.54 m | painting magnets inside and just outside | 4-bump, foil at peak | not given | not given | 600 |
| Proton Driver II | 0.6 | 474.2 | 15 | 45 | foil in the 0.47 m doublet gap; adjacent drifts 7.03 m | about 20 m (216-236 m) of a 75.44 m straight | 3 × 1 m kickers, 27 mm horizontal; 2 m septum | 9.89 / 12.53 | 0.0 (-0.027) | 300 |
| J-PARC RCS | 0.4 | 348.333 | 25 | 308 | about 6.9 m QFL-QDL (5.3 m in the tunnel-layout figure) | about 18-23 m (BT to QFM) | 4 fixed (0.8 m, 0.22 T, 55 mrad) + 4 painting (0.5 m) + 2 vertical in line; 4 septa | not printed | 0 | 290 |
| Nagaitsev-Lebedev RCS | 2.0 | 553.2 | 10 | about 1000 | 10.43 m Q4-Q5 | 7 half cells (about 30 m) | 3 DC dipoles (0.83/0.20/0.83 T), 17.5 mm | $\sqrt{\beta_x\beta_y} = 20.5$ | 0 | 600 |
| Eldred-Valishev RCS | 1.0 | 600 | 15 | Note: about 1000 (2.17 ms) | 6.5 m longest insertion; ≥ 6 m required | ≥ $2\pi/3$ to first arc for collimators | four-bump | $\beta_x\beta_y = 320$ m² | 0 | 600 |
| SNS AR | 1.0 | 248 | 60 | not given here | 12.5 m between doublet faces | 12.5 m + kickers outside doublets | 4 chicane dipoles, 100 mm | not given | 0 | 200-400 (typical) |
| CSNS RCS | 0.08 | not given | 25 | not given | about 11 m between ring quads (read from figure) | same | 4 DC chicane + 8 painting bumps, 2 septa | not given | 0 | not given |
| ESS (dispersive) | - | - | - | - | inside a 5.1043 m lattice dipole | dipole + 4 vertical bumps | none (lattice dipole) | - | high | - |
| Chou RCS | 2.0 | 505 | - | - | 7.55 m longest free drift | - | - | - | 0 | - |
| Padidar DBA | - | 637 | - | - | 7.4 m RF straight (shared with RF, extraction) | - | - | about 16-17 ($\beta_x$) | 0 | - |

Origins: Booster 1973 [booster_1973/03_p098-122 p. 106-108] [booster_1973/01_p001-053 p. 14]; Booster today [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 53-54] [booster_rookie_book/01_p001-046 p. 13-14]; PIP-II [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52-61]; PIP-II alternative [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 179]; Proton Driver II [protondriver2_2002/04_ch06-12_loss_injection_civil p. 94-99] [protondriver2_2002/01_ch01-03_layout_optics p. 19, 25]; J-PARC [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119, 140-145] [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 470] [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 605] [jparc_tdr/12_ch10a_parameter_list p. 749]; Nagaitsev-Lebedev [nagaitsev_lebdev_rcs p. 3-4, 15-17]; Eldred-Valishev [eldred_valishev_rcs p. 7, 18-19, 22]; SNS [wei_ring_design/01_p001-028 p. 5, 14-15]; CSNS [tang_ring_design p. 3, 13]; ESS [wei_ring_design/01_p001-028 p. 15]; Chou [chou_rcs p. 2]; Padidar [padidar_lattice_optimization p. 3, 8, 15]. Note (not in source): Eldred-Valishev turns = 2.17 ms / (600 m / 0.875c) = 949.

Note (not in source): the Booster-size rings (474.2 m) at 0.4-0.8 GeV all use about 6 m for chicane plus foil, with painting magnets outside the straight; designs with painting magnets, separate absorber shielding and diagnostics inside the straight use 10-12.5 m between quadrupoles (Nagaitsev-Lebedev, SNS, CSNS).

## 9. Losses, absorber, dump, shielding and instrumentation

### 9.1 Loss budgets at injection

| Design | Miss foil | Not fully stripped (H0, H-) | Foil scattering | Other | Total / design value | Origin |
|---|---|---|---|---|---|---|
| PIP-II Booster (18 kW injected) | about 1 % | 0.1 % | 0.1 % single scattering | 20 W uncontrolled | about 1.2 %; absorber about 200 W | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 63-64] |
| PIP-II MARS shielding case | 2 % | 0.2 % | - | - | 400 W | [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178] |
| Eldred-Valishev RCS (1 GeV) | about 1 % | under 2 % miss or not fully stripped, about 1 kW | about 0.7 %, 420 W (SNS about 70 W) | - | - | [eldred_valishev_rcs p. 25] |
| Nagaitsev-Lebedev (85 kW) | about 2 % | 0.5 % | 0.15 % single scattering | about 1 % outside acceptance, lost on scrapers | about 4 %; dump 3 kW, collimators 1.5 kW; both designed for 10 % (8.5 kW) | [nagaitsev_lebdev_rcs p. 17-18] |
| J-PARC RCS (133 kW at 0.4 GeV) | - | H0 dump about 1 kW | - | excited H0 $n \ge 6$ about 6 W uncontrolled | collimators 4 kW | [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 476] [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 144] [jparc_tdr/12_ch10a_parameter_list p. 750] |
| SNS (2 MW) | $10^{-2}$, 20 kW to injection dump | partial ionization $10^{-2}$, 20 kW to injection dump | nuclear scattering $3.7\times10^{-5}$, 2.5 W/m over 30 m; energy straggling $3\times10^{-6}$, 6 W | excited H0 $1.3\times10^{-5}$, 26 W | - | [wei_ring_design/02_p026-050 p. 28-29] |
| Proton Driver II | - | - | $7.3\times10^{-5}$ loss from foil interactions | - | design assumption 10 % at injection, collected by collimators | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 84, 99] |

### 9.2 Absorber and dump designs

- PIP-II: unstripped H- and H0 (mostly excited states) go to an absorber downstream of the last chicane dipole and upstream of the gradient magnet, at least 0.5 m long at 800 MeV [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 55-56]; shielding model and dose results in Section 7.2.
- Nagaitsev-Lebedev (2 GeV, 4 % of 85 kW): dump right after the chicane, before Q5; about 58 t; borated water; the first quad downstream has a coil lifetime of about 8 years [nagaitsev_lebdev_rcs p. 24-26].
- J-PARC RCS H0 dump: about 1 kW; iron block in the tunnel-wall concrete, 6 × 6 m block, iron at about 370 K [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 476-478]. Parameter list: steel r = 1200, z = 2500; concrete r = 3500, z = 5500 (units not printed, mm presumably); 82.7 t [jparc_tdr/12_ch10a_parameter_list p. 749]. H0 and H- reach the dump through second and third foils and the downstream septa [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 470]. Collimator shielding: 350 mm iron + 800 mm concrete [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 476].
- Proton Driver II: a neutral beam dump behind the foil takes the H0 [protondriver2_2002/04_ch06-12_loss_injection_civil p. 95, 97].
- SNS: injection dump outside the ring for 20 + 20 kW [wei_ring_design/02_p026-050 p. 28].
- Eldred-Valishev: quads and bump correctors just downstream of the foil need shielding and larger aperture [eldred_valishev_rcs p. 25].

### 9.3 Instrumentation and vacuum in the injection region

- J-PARC: if the foil fails, a single mis-injected 500 ns linac pulse gives $2\times10^{-3}$ loss, so loss monitors must respond in under 500 ns; a current monitor on the H0 dump line measures foil performance; a CT with time constant above 500 µs measures injection efficiency; single-pass BPMs for painting [jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 486-491]. Fast loss monitors at the injection area and the H0 dump area [jparc_tdr/13_ch10b_parameter_list p. 760].
- J-PARC component lengths in the ring: gate valve 505 mm, BPM 380 mm, ion pump 450 mm including bellows, standard bellows 200 mm, collimator unit 2300 mm; gate valves at every junction of the ring with the injection line, H0 dump line and extraction line, and to isolate the foil [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 603-604].
- During multiturn injection the intensity rises by three orders of magnitude and the beam size by several tens of times; instruments need wide dynamic range and turn-by-turn capability [wei_ring_design/01_p001-028 p. 23].

## 10. What must fit in the injection straight: length budget

Items and lengths printed in the sources (0.8 GeV unless noted):

| Item | Length (m) | Notes | Origin |
|---|---|---|---|
| Chicane dipole, each (× 4) | 0.692 f-f (0.5585 magnetic) | 0.35 T, 40 mrad | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56] |
| Drifts between chicane elements | 0.022-1.01 (2.11 in total) | Table 2.15 | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56] |
| Foil changer | 0.305 | | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56] |
| H0/H- absorber | ≥ 0.50 | plus shielding; must be far enough from the next magnet | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 55-56] [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 179] |
| Extra length that cut magnet dose about 30× | +0.86 | PIP-II alternative | [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 179] |
| Correction element package | 0.6 | | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56] |
| Vacuum bypass and valve | 0.45 | | same |
| Ion pumps | 0.2 | | same |
| Horizontal painting dipole | about 0.2 | | same |
| Diagnostics, instrumentation | about 0.25 | | same |
| C-dipole (outside the straight in PIP-II) | 1.8 | 0.326 T; over the upstream ring magnet | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 57] |
| Gate valve / BPM / ion pump with bellows / bellows (J-PARC) | 0.505 / 0.38 / 0.45 / 0.20 | | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 603-604] |
| Painting bump (J-PARC, 0.4 GeV) | 0.5 each | 4, outside the quads | [jparc_tdr/08_sec3.2.2_rcs_injection_collimation_extraction_hardware p. 470] |
| Painting kicker (Proton Driver II, 0.6 GeV) | 1.0 each | 3 | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 99] |
| Injection septum (Proton Driver II, 0.6 GeV) | 2.0 | 0.2135 T | same |

Note (not in source), arithmetic on the PIP-II items: Table 2.15 sums to 5.68 m (4 × 0.692 + 2.109 drifts + 0.305 foil changer + 0.5 absorber). Adding the ancillary items listed on the same page (0.6 + 0.45 + 0.2 + 0.2 + 0.25 = 1.70 m) gives 7.38 m; adding also the 0.86 m that the dose study needed gives 8.24 m. This is consistent with the 8 m of requirement 8 for a PIP-II-type layout, with horizontal painting correctors and the H- merging dipole outside the straight. Layouts with painting bumps and septa inside the straight (J-PARC, CSNS, SNS) use 11-23 m.

## Consequences for the Booster replacement

Requirement by requirement (`master_prompt.txt`):

1. **Circumference 474.2 m.** Note (not in source): at 0.8 GeV the revolution period is 1.879 µs; the 0.55 ms PIP-II pulse is 292 turns; $h = 84$ gives 44.705 MHz, as in PIP-II [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52, 57]. Foil heating per pulse scales as $v/C$ (Eq. 5.4), so the 474.2 m ring is no worse than the present Booster for the same intensity and emittance.
2. **Peak dipole field < 1.4 T.** Note (not in source): the main-dipole field at injection is about 0.23 T for a 1.4 T design, harmless to H-. The binding field limits are on injection magnets that the H- passes: ≤ 0.35 T (loss ≤ about 10⁻⁷ per magnet) and never above 0.4 T at 0.8 GeV (Section 3); about 0.05-0.08 T less if a 1.0-1.2 GeV linac upgrade is to be kept possible. Magnets just after the foil should be about 0.13 T or below if excited H0 with $n \le 5$ are to reach the absorber unstripped (scaled from J-PARC, Section 3.4).
3. **Stable Twiss in MAD-X.** Model the chicane in the lattice (DC in Nagaitsev-Lebedev; pulsed in PIP-II). Check tune shift and β beat from bump edge focusing (J-PARC: up to 0.05 and 10 %; SNS budget ±0.004) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 146] [wei_ring_design/01_p001-028 p. 25]. Keep $|Q_x - Q_y| > 0.01$ for painting [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 61].
4. **Minimum spacing.** Use flange-to-flange lengths, not magnetic lengths: PIP-II adds 0.133 m per 0.56 m chicane dipole; drifts of 0.022-0.10 m between elements occur in the PIP-II insert [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56]. Reserve gate valves (0.5 m) to isolate the foil [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 603].
5. **0.8 to 8 GeV.** The injected beam is fixed by Section 1. The design must allow: about 300-turn painting to 16 mm mrad (95 %) with ≥ 25 mm mrad acceptance; a linac momentum offset of $7\times10^{-4}$; field stability of $10^{-4}$ during injection. Note (not in source): on a 20 Hz sine ramp the field moves by $1.5\times10^{-3}$ across a 0.55 ms window, so plan corrector compensation or ramp flattening as in Nagaitsev-Lebedev and Eldred-Valishev [nagaitsev_lebdev_rcs p. 6] [eldred_valishev_rcs p. 17].
6. **No transition crossing.** Not affected directly. A ring below transition at 0.8 GeV has a larger $|\eta|$ than the present Booster (Proton Driver II: $\eta = -0.367$ at 0.6 GeV [protondriver2_2002/02_ch04_beam_dynamics p. 48]), which shortens the synchrotron period that longitudinal painting uses (PIP-II: 7 synchrotron periods during injection [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 57]).
7. **RF real estate for 20 Hz.** Injection competes with RF for straight space: Eldred-Valishev size one 6 m insertion as either an injection region or four perpendicular-biased cavities [eldred_valishev_rcs p. 18]. Put injection, and the collimators that must follow it within $2\pi/3$, in one straight, and RF elsewhere (Proton Driver II: injection in the last 2 of 7 cells of a straight whose first 5 cells hold RF [protondriver2_2002/01_ch01-03_layout_optics p. 16]).
8. **Injection straight ≥ 8 m.** The references support 8 m as a minimum, not a comfortable value: the PIP-II chicane, foil and absorber fill 5.68 m; the dose study needed about 6.5 m; the ancillary items push the total to about 8.2 m (Section 10). Content from the sources: a zero-dispersion drift of at least 8 m between quadrupoles holding a 3- or 4-dipole chicane (≤ 0.35 T for magnets the H- passes), the foil and changer (0.3 m), the absorber (≥ 0.5 m, plus distance and shielding before the next magnet), correctors, valves, pumps and diagnostics; painting magnets either in the straight or outside the adjacent quadrupoles; quadrupoles next to the foil with enlarged aperture; collimation within $2\pi/3$ downstream. Optics at the foil: $D_x = 0$ (or a known $D_x$ used for the longitudinal offset, as in the present Booster); $\beta_x\beta_y$ of order 100-150 m² is enough for foil temperature at PIP-II intensity (830 K at 124 m² [eldred_valishev_rcs p. 22]); β near 10 m limits scattering growth [protondriver2_2002/01_ch01-03_layout_optics p. 23].
9. **10 ft tunnel with aisle.** In PIP-II the H- line arrives from above (C-dipole over the upstream ring magnet, beam 33.6 cm above the orbit) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 46, 57], which takes no horizontal tunnel width. The absorber needs shielding (tungsten core with steel and marble [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178]). Note (not in source): the J-PARC-type H0 dump (6 × 6 m block in the tunnel wall) and the 58 t Nagaitsev-Lebedev dump do not fit a 10 ft tunnel; the PIP-II in-straight absorber does. See `booster_tunnel_and_footprint.md`.
10. **Minimize peak beta.** Injection does not force a large β at PIP-II intensity (Section 4.3); a local β increase as in Nagaitsev-Lebedev (peaks about 40 m) was needed there for 2.6×10¹³ at 2 GeV [nagaitsev_lebdev_rcs p. 3-4]. Quadrupoles next to the foil need larger apertures for the bump (J-PARC 400 × 300 mm ducts, Nagaitsev-Lebedev 45 mm radius) [jparc_tdr/13_ch10b_parameter_list p. 764] [nagaitsev_lebdev_rcs p. 23]; keeping β moderate there keeps those magnets small.

## Open points and gaps in the references

- No reference gives a complete 0.8 GeV H- injection design for a straight of 8 m or more. The PIP-II designs are for 5.68 m and about 6.54 m; the longer straights (J-PARC 0.4 GeV, Proton Driver II 0.6 GeV, Nagaitsev-Lebedev 2 GeV, Eldred-Valishev 1 GeV, SNS 1 GeV) are at other energies with other field limits.
- The PIP-II alternative (four-bump, lengthened straight) has no element table, only a schematic figure whose clear length (about 7.2 m) does not match the stated +0.86 m; how the shortened gradient magnets keep the lattice is not given.
- No source gives the multiple-scattering emittance growth at the foil as a formula; Proton Driver II only states the trade-off with β [protondriver2_2002/01_ch01-03_layout_optics p. 23].
- Twiss parameters at the foil are not printed for J-PARC, SNS or CSNS.
- Excited-H0 stripping limits are given only at 0.4 GeV (J-PARC); the 0.8 GeV values on this page are scaled. PIP-II does not discuss excited-H0 stripping in the 0.35 T dipole after its foil.
- The Lorentz formula's stated validity range ($\beta\gamma B$ = 0.62-2.34 T) starts at 0.40 T for 0.8 GeV H-, so values below 0.4 T are extrapolated (the sources use them anyway).
- Disagreements: Booster long-straight dispersion 1.2 vs 1.84 vs about 2.0 vs 2.18 m; linac 95 % emittance 1.5 vs 1.8 mm mrad; PIP-II absorber ".05" vs 0.5 m; linac pulse 0.54 vs 0.55 ms; PIP-II bump collapse 17 mm vs 11 mm vertical painting; PIP-II absorber power 200 W vs 400 W (MARS case); Proton Driver II $D_x$ at the foil 0.0 vs -0.027 m and kicker field 0.19 kG vs 212 G; J-PARC shift/paint bump labels swapped between sections, three injection-septum specifications, two quadrupole spacings in the injection insertion, two foil position statements, SEP2 kick inconsistent; Nagaitsev-Lebedev $T_{inj}$ 4.3 vs 2.1 ms and foil passages 2.2 vs 22 per mm²; Eldred-Valishev 1640 vs 1630 K; Rookie Book ORBUMP pulse "50 ms".
- The transverse tunnel space needed by the injection line, the absorber shielding and an electron catcher in a 10 ft tunnel is not worked out in any source.
- Laser stripping is mentioned (SNS demonstration) but no design is given [eldred_valishev_rcs p. 21] [tang_ring_design p. 13].
