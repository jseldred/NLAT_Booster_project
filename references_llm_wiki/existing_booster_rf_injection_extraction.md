---
topic: existing_booster_rf_injection_extraction
scope: The present Fermilab Booster in operation (1973 to PIP-II): RF system and cavities, acceleration cycle and timing, transition crossing and gamma-t jump hardware, injection (200 MeV, 400 MeV, PIP-II 800 MeV), extraction, dampers, the use of every long and short straight section, known limitations, and the PIP-II modifications.
sources: [booster_1973/01_p001-053, booster_1973/02_p054-097, booster_1973/03_p098-122, booster_rookie_book/01_p001-046, booster_rookie_book/02_p047-086, pip2_cdr/01_ch1-2.1_goals_linac, pip2_cdr/02_sec2.2-2.3_transport_booster_modifications, pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems, bar_rf_booster_tunnel, protondriver2_2002/01_ch01-03_layout_optics, protondriver2_2002/03_ch05_technical_systems, protondriver2_2002/04_ch06-12_loss_injection_civil, protondriver2_2002/06_ch17-21_mi_magnets_systems, eldred_valishev_rcs, nagaitsev_lebdev_rcs, tang_ring_design, wei_ring_design/01_p001-028, wei_ring_design/02_p026-050]
updated: 2026-12-08
---

# The present Fermilab Booster: RF, cycle, transition, injection, extraction and straight-section use

## What this page covers

This page describes the existing Fermilab Booster as an operating machine: what sits in each of its 24 long and 24 short straight sections, the RF system (cavities, voltages, frequencies, power, locations), the 15 Hz (and planned 20 Hz) acceleration cycle, how transition is crossed and with which hardware, how beam is injected (1973 proton injection at 200 MeV, H- injection at 400 MeV, the PIP-II plan at 800 MeV) and extracted (vertical single-turn extraction to MI-8 and to the dump), the dampers, the limitations that motivate a replacement, and the changes PIP-II makes. Its use for the design agent: it gives the inventory of hardware that a replacement ring in the same tunnel has to house (or replace), and the numbers of the present RF and injection/extraction systems that a replacement can reuse or must exceed.

Neighbouring pages (the full treatment of these subjects is there; this page gives only the key numbers):
- `existing_booster_lattice_and_magnets.md`: lattice of one period element by element, optics functions, combined-function magnets, apertures, correctors as magnets, resonant magnet power supply (GMPS), vacuum, the MAD-X script.
- `booster_tunnel_and_footprint.md`: tunnel cross section (10 ft versus 12 ft width), position of the beam and of the magnets in the tunnel, aisle, services.
- `transition_energy_and_momentum_compaction.md`: theory of transition crossing, gamma-t jump, conditions for a transition-free 0.8 to 8 GeV ring.
- `rf_acceleration_and_ramp.md`: RF voltage versus ramp rate in general, cavity technologies, beam loading, RF straight-section length in all reference designs.
- `injection_straight_and_h_minus_injection.md`: H- stripping injection at 0.8 GeV in general, Lorentz stripping, foils, painting, injection straight lengths in all designs.
- `extraction_and_downstream_requirements.md`: kicker and septum design in general, Recycler and Main Injector interface.
- `collimation_and_beam_loss.md`, `instabilities_and_impedance.md`, `space_charge_apertures_and_beam_parameters.md`: loss limits, impedance of the laminated magnets, space charge.
- `machine_parameter_survey.md`: one-row-per-machine comparison including the Booster.

## Conventions and notation

- Energies are kinetic unless stated: "0.8 GeV" means 0.8 GeV kinetic energy. Momentum $p$ in GeV/c. Magnetic rigidity $B\rho\,[\mathrm{T\,m}] = 3.3356\,p\,[\mathrm{GeV}/c]$. Proton mass $m_pc^2 = 0.93827$ GeV.
- Circumference $C = 474.2$ m (24 periods of 19.758 m) [booster_1973/01_p001-053 p. 14] [bar_rf_booster_tunnel p. 11]. The Rookie Book prints "$2\pi\times74.47$ m" (467.9 m), which is a misprint of 75.47 m: the RF frequencies with $h = 84$ give 474.2 m [booster_rookie_book/01_p001-046 p. 3].
- Revolution frequency $f_{rev} = \beta c/C$, RF frequency $f_{RF} = h f_{rev}$ with harmonic number $h = 84$.
- Momentum compaction $\alpha_c = 1/\gamma_t^2$ for a real $\gamma_t$; slip factor $\eta = \alpha_c - 1/\gamma^2$, negative below transition and positive above. This is the convention of the PIP-II CDR (footnote, [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 72]) and of the BAR slides ([bar_rf_booster_tunnel p. 11], written $1/\gamma_T^2 - 1/\gamma^2$). Second-order slip factor $\eta'$ (also written $\eta_p$) as defined in [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 72]: $\Delta L/L = \eta\,\delta + \eta'\delta^2$, $\eta' = \alpha' + 3\beta_{tr}^2/(2\gamma_{tr}^2)$.
- Synchronous phase $\phi_s$: phase of the synchronous particle on the RF sine, measured from the zero crossing, so that energy gain per turn $= V\sin\phi_s$; $0 < \phi_s < 90^\circ$ below transition, $\phi_s \to 180^\circ - \phi_s$ at transition. The 1973 report and the PIP-II CDR both plot it this way (90 degrees = on crest) [booster_1973/02_p054-097 p. 88] [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 74].
- Straight-section names: "Long N" (L N) and "Short N" (S N), N = 1 to 24. Long 1 is the injection straight of the 1998 machine and the start of the numbering; each long straight is followed by the short straight of the same number (Long 1, Short 1, Long 2, ...); numbers increase in the beam direction, which is counterclockwise on the Rookie Book plan view [booster_rookie_book/01_p001-046 p. 5] [booster_rookie_book/01_p001-046 p. 15]. Periods are P1 to P24 [bar_rf_booster_tunnel p. 9]. Corrector names follow this: HL = horizontal corrector in a long straight, HS = in a short straight, VL, VS for vertical [booster_rookie_book/02_p047-086 p. 50].
- Emittances: the sources mix conventions. "$\pi$ mm mrad" in the 1973 report is unnormalized and not defined further [booster_1973/03_p098-122 p. 98]. PIP-II gives 95 % normalized values in mm mrad (its Table 2.13 writes "µm") [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52]. Each number below keeps the convention of its source.
- Lengths in inches and feet are converted to metres in Notes where useful (1 in = 25.4 mm, 1 ft = 0.3048 m).
- Values read from figures are marked "(read from figure, approx.)". Lines starting "Note (not in source):" are my arithmetic or reading.
- The Booster has been changed several times. Each fact carries its date through its source: 1973 report (as built, 200 MeV injection) [booster_1973/01_p001-053], [booster_1973/02_p054-097], [booster_1973/03_p098-122]; Rookie Book V3.0 (December 1998, 400 MeV injection) [booster_rookie_book/01_p001-046], [booster_rookie_book/02_p047-086]; Proton Driver II study (2002) [protondriver2_2002/01_ch01-03_layout_optics] etc.; PIP-II CDR (March 2017, describing the machine after the Proton Improvement Plan, PIP, and the PIP-II changes) [pip2_cdr/01_ch1-2.1_goals_linac], [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications], [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems]; BAR slides (December 2020) [bar_rf_booster_tunnel].

## Short answers for the designer

1. The present Booster has 24 long straights (6 m nominal; about 5.7 m between D magnets; 5.6804 m flange to flange) and 24 short straights (1.2 m nominal; about 0.9 m between F magnets), one of each per 19.758 m period [booster_1973/01_p001-053 p. 10] [booster_rookie_book/01_p001-046 p. 15] [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 53] [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54]. There is no straight longer than 6 m.
2. Use of the 24 long straights in 1998: injection L1; extraction kickers L2 (to MI-8) and L12 (to dump); extraction septa L3 and L13; RF cavities in 9 straights (two each in L14, 15, 16, 19, 21, 22, 23, 24, one in L17); correctors and diagnostics in the other 9 (L4, 5, 7, 8, 9, 10, 11, 18, 20); L6 empty [booster_rookie_book/02_p047-086 p. 79-83]. In 2020 there are 22 cavities in 11 pairs on the east half of the ring (about P13/P14 to P24), collimators near P5 to P7, a notcher near P11/P12 and an absorber near P12/P13 (positions read from a slide map, approx.) [bar_rf_booster_tunnel p. 9]. PIP-II moves injection to L11 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54].
3. Every short straight holds a BPM and a corrector package (horizontal and vertical dipole, normal and skew quadrupole); the 12 even-numbered short straights hold the gamma-t jump quadrupoles and the 12 odd-numbered ones hold chromaticity sextupoles [booster_rookie_book/02_p047-086 p. 47] [booster_rookie_book/02_p047-086 p. 48] [booster_rookie_book/02_p047-086 p. 52] [booster_rookie_book/01_p001-046 p. 16]. The turbo pump and gate valve of each period sit at the short straight [booster_rookie_book/02_p047-086 p. 60] [booster_1973/02_p054-097 p. 66].
4. RF cavities: ferrite-tuned two-gap cavities, 2.35 m flange to flange (2.4 m in 1973) [bar_rf_booster_tunnel p. 5] [booster_1973/02_p054-097 p. 85], each with three ferrite tuners and a 100 kW tetrode power amplifier on top [booster_1973/02_p054-097 p. 75-77] [booster_rookie_book/01_p001-046 p. 26]. Beam pipe 2.25 in (57 mm) in the original cavities [booster_1973/02_p054-097 p. 75]; a 3.25 in (82.6 mm) bore version exists (2018 drawing) [bar_rf_booster_tunnel p. 6]; a 5 in prototype reached 55 kV [protondriver2_2002/03_ch05_technical_systems p. 58].
5. Number of cavities: 16 in 8 long straights (1973) [booster_1973/02_p054-097 p. 73]; 17 in 9 long straights (1998) [booster_rookie_book/01_p001-046 p. 30]; 22 now, required for PIP-II [bar_rf_booster_tunnel p. 5] [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 64]. 22 x 2.35 m = 51.7 m of cavity (Note (not in source): 10.9 % of the circumference).
6. Voltage: 54 kV peak per cavity (1973 design) [booster_1973/02_p054-097 p. 86]; above 50 kV with one tuner at 44.7 MHz [bar_rf_booster_tunnel p. 5]; 60 kV over 2.25 m [eldred_valishev_rcs p. 17]. Ring totals: 810 kV/turn peak (1973) [booster_1973/02_p054-097 p. 74], 0.86 MV (1998) [booster_rookie_book/01_p001-046 p. 3], 1.2 MV required for PIP-II at 20 Hz, about 1.25 MV installed with 22 cavities so that one cavity can be off [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52] [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 64].
7. Frequency: $h = 84$; 30.07 to 52.81 MHz at 200 MeV injection [booster_1973/02_p054-097 p. 85], 37.86 to 52.81 MHz at 400 MeV [booster_rookie_book/01_p001-046 p. 26], 44.705 to 52.8 MHz at 800 MeV [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 57]. The 52.81 MHz at 8 GeV matches the Main Injector (52.813 MHz, $h_{MI} = 588 = 7 \times 84$) for bucket-to-bucket transfer [booster_rookie_book/01_p001-046 p. 26] [booster_rookie_book/01_p001-046 p. 34].
8. Peak energy gain needed for a sinusoidal 20 Hz ramp from 0.8 to 8 GeV in 474.2 m: 738 kV/turn at mid-cycle [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 73]. The present PIP-II plan runs 1.2 MV peak mainly to control transition crossing [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 73].
9. Cycle: 15 Hz biased sine, 33 ms acceleration on the rising half (about 16,000 turns) [booster_1973/01_p001-053 p. 4] [booster_rookie_book/01_p001-046 p. 3]. In 1998: capture 2 ms, acceleration about 29 ms, phase lock to MI and extraction 2.5 ms [booster_rookie_book/01_p001-046 p. 26]. PIP-II: 20 Hz, 25 ms rising half, injection over 0.55 ms (292 turns) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52].
10. Transition: $\gamma_t = 5.446$ [booster_1973/01_p001-053 p. 11], 5.45 [booster_rookie_book/01_p001-046 p. 3], 5.47 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 78], 5.4783 [bar_rf_booster_tunnel p. 11]; kinetic energy about 4.2 GeV; crossed at about 15 ms (1973, 200 MeV), about 17 ms (1998, 400 MeV) and about 12 ms (PIP-II, 20 Hz, about turn 7300 of 15,500) [booster_1973/02_p054-097 p. 88] [booster_rookie_book/01_p001-046 p. 29] [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 65] [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 72].
11. Transition hardware: RF phase jump with a programmable timer and sign change of the radial loop [booster_1973/02_p054-097 p. 81] [booster_rookie_book/01_p001-046 p. 29]; 12 pulsed gamma-t quadrupoles (6 F, 6 D) in the even short straights, which raise the crossing rate 25 times and need the phase jump about 1 ms earlier [booster_rookie_book/02_p047-086 p. 47]; PIP-II adds a Q-jump with the 24 short-straight trim quadrupoles (rate of change of $\eta$ times 1.8), a 70-turn delay of the phase jump and a tuned $\eta' = -0.041 \pm 0.02$ [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 72-75]. Even so the longitudinal emittance about doubles at transition (0.06 to about 0.12 eV s) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 76].
12. Injection today (since 2006): 400 MeV H- on a carbon foil in L1, three pulsed ORBUMP dipoles moving the orbit about 44 mm, about 35 µs, no painting [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54]. It cannot work at 800 MeV (the centre dipole would need about 4.5 kG, giving Lorentz stripping, and there is no room for the waste-beam absorber) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54].
13. PIP-II injection: L11, 5.6804 m flange to flange, vertical chicane of four 0.5585 m dipoles at 3.496 kG (40 mrad each), 600 µg/cm² foil, 0.5 m absorber; the straight is completely filled [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56]. A MARS study gives about 4 MGy/yr in the downstream gradient magnet (replacement every 5 to 7 years); the proposed fix lengthens the straight by about 0.86 m by shortening the gradient magnets by about 30 % [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178-179].
14. Extraction: vertical, single turn. Four kickers one period upstream of a pulsed septum; phase advance kicker to septum 93 degrees (1973) or 102 degrees (1998); kick about 1.1 mrad; septum deflects 44 mrad (8.8 kG, 60 in) [booster_1973/03_p098-122 p. 117-120] [booster_rookie_book/02_p047-086 p. 63-65]. To MI-8: kickers MK05-MK08 in L2, septum MP02 in L3; to the dump: MK01-MK04 in L12, MP01 in L13 [booster_rookie_book/02_p047-086 p. 63-65].
15. Kicker rise time 25 to 30 ns is longer than the 19 ns bunch spacing at 8 GeV, so a gap in the bunch train is needed; PIP-II makes a 3-bucket gap with the linac MEBT chopper [booster_1973/03_p098-122 p. 117] [booster_rookie_book/02_p047-086 p. 63] [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 64].
16. Extraction uses large $\beta_y$ in the long straights: $\sqrt{\beta_{y,k}\beta_{y,s}} \approx 21$ m (Note (not in source): from 23 mm, 1.1 mrad, 93 degrees). The septum costs vertical acceptance (23$\pi$ mm mrad with the septum 15 mm above centre) [booster_1973/03_p098-122 p. 117-118]; in 1998 only about 35 mm of the 50 mm F-magnet vertical aperture is left below the septum [booster_rookie_book/02_p047-086 p. 67].
17. Dampers: longitudinal coupled-bunch dampers use the RF cavities as kickers; transverse dampers have their own kickers (horizontal in L9, vertical in L11 in 1998); needed above $4\times10^{12}$ protons [booster_rookie_book/01_p001-046 p. 37] [booster_rookie_book/02_p047-086 p. 81]. Without a damper the PIP-II horizontal coupled-bunch growth time is 80 µs [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 80].
18. Main limitations that motivate a replacement: transition crossing; small magnet aperture (vertical 1.64 in in F, 2.25 in in D); no vacuum chamber in the magnets, hence large impedance; large lattice functions ($\beta_{max}$ 33.7 m, $D_{max}$ 3.2 m); 2.25 in RF aperture; RF in dispersive straights; weak DC orbit correction; 6 m straights too short for 800 MeV injection; shallow tunnel; intensity limited by space charge at injection (4.2e12 per pulse after PIP) [booster_1973/01_p001-053 p. 12] [protondriver2_2002/01_ch01-03_layout_optics p. 12] [pip2_cdr/01_ch1-2.1_goals_linac p. 5] [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 67] [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 179] [eldred_valishev_rcs p. 6].
19. PIP-II changes: 0.8 GeV injection, 20 Hz, 6.5e12 protons per pulse (166 kW), injection in L11 with painting over 292 turns, 22 cavities and 1.2 MV, Q-jump at transition, resonant capacitors 8.33 to 4.69 mF per girder; all four magnet supplies needed [pip2_cdr/01_ch1-2.1_goals_linac p. 6] [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52] [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 77].
20. Beyond PIP-II (> 2 MW) the CDR states that the Booster must be replaced by a new 8 GeV RCS [pip2_cdr/01_ch1-2.1_goals_linac p. 8].

## 1. Machine context and numbering

### 1.1 Basic parameters of the operating machine through its history

| quantity | 1973 as built | 1998 (Rookie Book) | about 2002 ("present" in PD2) | 2017 after PIP ("present" in PIP-II CDR) | PIP-II plan |
|---|---|---|---|---|---|
| injection | 200 MeV protons (linac 203 MeV) [booster_1973/01_p001-053 p. 7] | 400 MeV H- [booster_rookie_book/01_p001-046 p. 3] | 400 MeV H- [protondriver2_2002/01_ch01-03_layout_optics p. 18] | 400 MeV H- [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54] | 800 MeV H- [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52] |
| extraction | 8 GeV [booster_1973/01_p001-053 p. 7] | 8 GeV [booster_rookie_book/01_p001-046 p. 3] | 8 GeV | 8 GeV | 8.0 GeV [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52] |
| repetition rate | 15 Hz design [booster_1973/01_p001-053 p. 7] | 15 Hz [booster_rookie_book/01_p001-046 p. 3] | designed 15 Hz, ran 2.5 Hz, 7.5 Hz planned for MiniBooNE [protondriver2_2002/01_ch01-03_layout_optics p. 18] | 15 Hz [pip2_cdr/01_ch1-2.1_goals_linac p. 6] | 20 Hz [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52] |
| protons per pulse | 4e12 peak, 3.8e12 design [booster_1973/01_p001-053 p. 5] [booster_1973/01_p001-053 p. 7] | bunch 3e10 typical; dampers needed above 4e12 [booster_rookie_book/01_p001-046 p. 3] [booster_rookie_book/01_p001-046 p. 37] | 5e12 [protondriver2_2002/01_ch01-03_layout_optics p. 18] | 4.2e12 [pip2_cdr/01_ch1-2.1_goals_linac p. 6] | 6.5e12 extracted, 6.7e12 injected [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52] |
| beam power at 8 GeV | - | - | 0.1 MW nominal (*) [protondriver2_2002/01_ch01-03_layout_optics p. 18] | 80 kW [pip2_cdr/01_ch1-2.1_goals_linac p. 6] | 166 kW [pip2_cdr/01_ch1-2.1_goals_linac p. 6] |
| harmonic number | 84 [booster_1973/02_p054-097 p. 85] | 84 [booster_rookie_book/01_p001-046 p. 3] | 84 bunches [protondriver2_2002/01_ch01-03_layout_optics p. 18] | 84 | 84 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 71] |
| RF frequency | 30.067 to 52.812 MHz [booster_1973/02_p054-097 p. 85] | 37.86 (also printed 37.77) to 52.81 MHz [booster_rookie_book/01_p001-046 p. 3] [booster_rookie_book/01_p001-046 p. 26] | 53 MHz at extraction [protondriver2_2002/01_ch01-03_layout_optics p. 18] | - | 44.7 to 52.8 MHz [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52] |
| cavities | 16 in 8 long straights [booster_1973/02_p054-097 p. 73] | 17 in 9 long straights [booster_rookie_book/01_p001-046 p. 30] | - | about 22 to be reached under PIP [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 64] | 22, 1.2 MV [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 64] [bar_rf_booster_tunnel p. 16] |
| peak RF voltage | 810 kV/turn [booster_1973/02_p054-097 p. 74] | 0.86 MV [booster_rookie_book/01_p001-046 p. 3] | - | - | 1.2 MV required, 1.18 MV used in simulation [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52] [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 64] |
| $\gamma_t$ | 5.446 [booster_1973/01_p001-053 p. 11] | 5.45 [booster_rookie_book/01_p001-046 p. 3] | 5.45 [protondriver2_2002/01_ch01-03_layout_optics p. 12] | 5.47 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 78] | 5.47 |
| transverse emittance | acceptance 90$\pi$ H, 40$\pi$ V mm mrad (unnormalized) [booster_1973/01_p001-053 p. 12] | 12$\pi$ "mm rad" normalized, as printed [booster_rookie_book/01_p001-046 p. 3] | 15$\pi$ mm mrad normalized [protondriver2_2002/01_ch01-03_layout_optics p. 18] | - | 16 mm mrad, 95 % normalized [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52] |
| longitudinal emittance | - | 0.25 eV s [booster_rookie_book/01_p001-046 p. 3] | 0.1 eV s [protondriver2_2002/01_ch01-03_layout_optics p. 18] | - | 0.1 eV s (97 %) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52] |

(*) PD2 notes that the Booster, designed for 15 Hz, had never delivered beam at 15 Hz continuously [protondriver2_2002/01_ch01-03_layout_optics p. 18]. Other operating numbers in review papers: 7.5 Hz, 0.45e13 per pulse, 0.043 MW [tang_ring_design p. 3]; 8 GeV, 7.5 Hz, 0.5e13 per pulse, 0.05 MW [wei_ring_design/02_p026-050 p. 41]; working point (6.7, 6.8), $5\times10^{12}$ per pulse [wei_ring_design/01_p001-028 p. 10].

Note (not in source): kinematics for $C = 474.2$ m and $h = 84$:

| kinetic energy | $\gamma$ | $\beta$ | $p$ (GeV/c) | $B\rho$ (T m) | $f_{rev}$ (kHz) | $T_{rev}$ (µs) | $f_{RF}$ (MHz) |
|---|---|---|---|---|---|---|---|
| 0.2 GeV | 1.2132 | 0.5662 | 0.6445 | 2.150 | 357.9 | 2.794 | 30.07 |
| 0.4 GeV | 1.4263 | 0.7131 | 0.9543 | 3.183 | 450.8 | 2.218 | 37.86 |
| 0.8 GeV | 1.8526 | 0.8418 | 1.4633 | 4.881 | 532.2 | 1.879 | 44.705 |
| 4.17 GeV ($\gamma_t = 5.446$) | 5.446 | 0.9830 | 5.023 | 16.75 | 621.4 | 1.609 | 52.20 |
| 8 GeV | 9.5263 | 0.99448 | 8.8889 | 29.65 | 628.7 | 1.5906 | 52.81 |

The RF frequency swing is 30.07 to 52.81 MHz (ratio 1.76) at 200 MeV injection, 37.86 to 52.81 MHz (1.39) at 400 MeV, and 44.705 to 52.81 MHz (1.18) at 800 MeV.

### 1.2 Ring layout and where things are

- 24 identical periods, no superperiod; each period: F, D, 6 m long straight, D, F, 1.2 m short straight (FOFDOOD), with 0.5 m gaps between F and D magnets used for vacuum pump connections [booster_1973/01_p001-053 p. 10] [booster_rookie_book/01_p001-046 p. 15]. The lattice is on `existing_booster_lattice_and_magnets.md`.
- Optics at the straights: long straight $\beta_x \approx 6$ m, $\beta_y \approx 20$ m, $D_x \approx 1.2$ m (the 1973 SYNCH listing gives 1.84 m minimum dispersion in the long straight; PIP-II Table 2.17 gives 2.18 m at the foil); short straight $\beta_x \approx 33$ m, $\beta_y \approx 5.3$ m, $D_x \approx 2.2$ m (3.19 m in the 1973 listing) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 53] [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60] [booster_1973/01_p001-053 p. 14]. The sources disagree on $D_x$; see the lattice page.
- 1973 plan: injection at the top of the ring, single-turn injection kicker one straight downstream, RF in four straights at the upper right and four at the lower right, extraction kicker at the bottom, extracted line to the Main Ring past a beam dump [booster_1973/01_p001-053 p. 8]. "The linac beam is injected 180 degrees around the ring from the extraction point" [booster_1973/01_p001-053 p. 5].
- 1998 plan (Rookie Book ring drawing): periods P1 to P24 counterclockwise from the top; LINAC line enters near P23/P24, injection at Long 1 (top); MI-8 line leaves near P2/P3 (extraction at Long 3); "L 13 DUMP" at the bottom right near P13/P14; RF pairs at nine places on the right half (periods 14 to 24) [booster_rookie_book/01_p001-046 p. 5] (positions read from figure, approx.).
- 2020 plan (BAR slides): LINAC 400 MeV line at the top right (P23/P24), MI-8 line / 8 GeV beam at the upper left (P3/P4), L13 dump at the bottom right (P13 to P15), "Planned PIP2 800 MeV Booster Injection" arriving from the lower left [bar_rf_booster_tunnel p. 9]. PIP-II Figure 2.48 marks existing injection "Long 1" at the north and the new "Long 11" at the south-west [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 55].
- Equipment galleries are above and inside the tunnel over the parts with RF, injection and extraction; they hold RF power supplies, magnet auxiliary supplies, roughing pumps and electronics; utility yards outside hold transformers, the ring magnet supplies and the RF anode supplies [booster_1973/01_p001-053 p. 6] [booster_rookie_book/01_p001-046 p. 30]. The magnets sit against the inner tunnel wall with utilities behind them [booster_1973/01_p001-053 p. 6]. Tunnel details: `booster_tunnel_and_footprint.md`.

Note (not in source): in the 1973 layout the extraction to the Main Ring was at the bottom of the ring, 180 degrees from injection at the top; the 1998 Rookie Book calls the bottom extraction (Long 13) the dump line and labels the spur "Old 8 GeV" [booster_rookie_book/02_p047-086 p. 56], while the Main Injector line MI-8 leaves at Long 3. My reading is that L13 is the original 1973 extraction straight and L3 extraction was added for the Main Injector.

Note (not in source): the PIP-II CDR places Long 11 at $s = 204.3$ to 210.3 m [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 58]. With 19.758 m periods starting at the middle of the short straight before Long 1, the centre of Long N is at $9.88 + 19.758\,(N-1)$ m, which gives 207.5 m for Long 11, consistent.

## 2. Inventory of the 24 long and 24 short straight sections

### 2.1 Long straights in 1998 (Rookie Book Device Appendix)

The Rookie Book gives a schematic drawing of every long straight [booster_rookie_book/02_p047-086 p. 78-83]. No lengths are printed. Every long straight ends with a BPM and a corrector package just upstream of the downstream girder. Devices in beam order:

| long straight | contents in beam order (1998) | main function | source |
|---|---|---|---|
| L1 | injection girder: DC septum, wire scanners, ORBUMP 1 to 4, foil changer with stripping foil and electron catcher between ORBUMP 2 and 3, H- detector, injection toroid, BPMs, correction elements | H- injection from the 400 MeV line | [booster_rookie_book/02_p047-086 p. 79] [booster_rookie_book/01_p001-046 p. 12] [booster_rookie_book/01_p001-046 p. 14] |
| L2 | kickers MK05, MK06, BEX bump 3 #1, MK07, MK08, corrector package | extraction kickers for MI-8 | [booster_rookie_book/02_p047-086 p. 79] [booster_rookie_book/02_p047-086 p. 63] |
| L3 | vacuum valve, Dog 3 (dogleg dipoles), septum MP02, ion pump below, vacuum valve, Dog 3, BEX bump 3 #2, corrector package; extraction pipe rising downstream | extraction septum to MI-8 | [booster_rookie_book/02_p047-086 p. 79] |
| L4 | ramped sextupoles (two coils), harmonic sextupoles (normal + skew), multiwire, ramped sextupole (one coil), BEX bump 3 #3, BPM, corrector | chromaticity (vertical), third-order resonance correction, extraction bump | [booster_rookie_book/02_p047-086 p. 79] [booster_rookie_book/02_p047-086 p. 52] |
| L5 | harmonic sextupoles, manual valve, multiwire, ion profile monitor (IPM), manual valve, BPM, corrector | resonance correction, diagnostics | [booster_rookie_book/02_p047-086 p. 80] |
| L6 | empty beam pipe, BPM, corrector | none | [booster_rookie_book/02_p047-086 p. 80] |
| L7 | harmonic sextupoles, manual valve, vacuum valve, BPM, corrector | resonance correction | [booster_rookie_book/02_p047-086 p. 80] |
| L8 | harmonic sextupoles, octupoles (four coils), BPM, corrector | resonance and amplitude-dependent tune | [booster_rookie_book/02_p047-086 p. 80] |
| L9 | vertical and horizontal pingers (studies), horizontal damper, BPM, corrector | transverse damper (H) | [booster_rookie_book/02_p047-086 p. 81] |
| L10 | crawling wire, ramped sextupoles (three coils), BPM, corrector | chromaticity, profile monitor | [booster_rookie_book/02_p047-086 p. 81] |
| L11 | manual valve, vertical damper, damper pickup, manual valve, BPM, corrector | transverse damper (V) | [booster_rookie_book/02_p047-086 p. 81] |
| L12 | kickers MK01, MK02, a BEX bump, MK03, MK04, BPM, corrector | extraction kickers for the dump | [booster_rookie_book/02_p047-086 p. 81] |
| L13 | vacuum valve, Dog 13, septum MP01, ion pump, Dog 13, BEX 13 bump, BPM, corrector; extraction pipe rising downstream | extraction septum to the 8 GeV dump | [booster_rookie_book/02_p047-086 p. 82] [booster_rookie_book/02_p047-086 p. 67] |
| L14 | two RF cavities, third BEX bump (only at L14), BPM, corrector | RF | [booster_rookie_book/02_p047-086 p. 82] |
| L15, L16 | two RF cavities, BPM, corrector | RF | [booster_rookie_book/02_p047-086 p. 82] |
| L17 | one RF cavity, resistive wall monitor, mountain range pickup, vacuum valve, BPM, corrector | RF, longitudinal diagnostics | [booster_rookie_book/02_p047-086 p. 82] |
| L18 | radial position (RPOS) detector, ramped sextupoles (three coils), resistive wall monitor, BPM, corrector | LLRF beam detectors, chromaticity | [booster_rookie_book/02_p047-086 p. 82] [booster_rookie_book/01_p001-046 p. 31] |
| L19 | two RF cavities, vacuum valve, BPM, corrector | RF | [booster_rookie_book/02_p047-086 p. 82] |
| L20 | octupoles (four coils), vertical 1 GHz stripline, toroid, horizontal 1 GHz stripline, BPM, corrector | octupoles, diagnostics | [booster_rookie_book/02_p047-086 p. 83] |
| L21, L24 | two RF cavities, vacuum valve, BPM, corrector | RF | [booster_rookie_book/02_p047-086 p. 82] |
| L22, L23 | two RF cavities, BPM, corrector | RF | [booster_rookie_book/02_p047-086 p. 82] |

Count in 1998: RF 9 straights (17 cavities), injection 1, extraction 4 (two kicker straights, two septum straights), correction and diagnostics 9, empty 1. Note (not in source): 9 + 1 + 4 + 9 + 1 = 24.

Disagreements inside the Rookie Book: the text puts the harmonic sextupoles in periods 4, 5, 7 and 6, the drawings in L4, L5, L7 and L8 (L6 empty); the text says four sextupole elements in each of L4, L10, L18, the drawings show three coils; the text puts the IPM at L4, the drawing at L5; the damper pickups are at Long 17 in the Dampers text [booster_rookie_book/01_p001-046 p. 37] but the drawing shows a damper pickup at L11; the text gives BEX13 bumps in L12, L13, L14 [booster_rookie_book/02_p047-086 p. 68] while the device labels differ [booster_rookie_book/02_p047-086 p. 52-53] [booster_rookie_book/02_p047-086 p. 77-83].

### 2.2 Long straights in 1973

- 16 RF cavities in pairs in 8 of the 6 m straights; 2 straights for injection (the injection straight and the single-turn injection kicker one straight downstream); 2 for extraction (fast kicker, then septum in the next straight) [booster_1973/01_p001-053 p. 3] [booster_1973/03_p098-122 p. 108] [booster_1973/03_p098-122 p. 117].
- 12 air-core sextupoles in three 6 m straights (4 each), added after commissioning to cure losses before transition above 1.5e11 protons per pulse [booster_1973/02_p054-097 p. 57-58].
- "Unused 6-m straights have space for a coherent oscillation damping system if needed" [booster_1973/01_p001-053 p. 13]; octupoles could go in the long straights if needed [booster_1973/02_p054-097 p. 58].
- RF cavities and the fast kickers in the long straights have circular apertures of 2.25 in diameter. In the long straights the beam width and height are nearly equal because the small $\beta_x$ compensates the larger horizontal emittance from multiturn injection, which is why a circular aperture works there [booster_1973/01_p001-053 p. 13].

### 2.3 Long straights in 2020 and under PIP-II

- 22 RF cavities in use, drawn as 11 pairs ("RF 1-2" to "RF 21-22") on the right half of the ring, one pair per period in roughly P13/P14, P15 to P24 (read from figure, approx.) [bar_rf_booster_tunnel p. 9]. Other device labels on the same map: injection ORBUMP at P1; extraction dogleg at P2/P3; horizontal and vertical IPMs at P4; collimators at P5 to P7 (three pointers); wall current monitor (WCM) at P6/P7; horizontal and vertical transverse dampers at P9/P10; notcher at P11/P12; absorber at P12/P13 [bar_rf_booster_tunnel p. 9] (periods read from shape coordinates, approx.).
- Note (not in source): 11 pairs need 11 long straights, two more than the 9 RF straights of 1998. The sources do not say which two straights were added; the BAR map suggests RF now also occupies periods 18 and 20 (or 13), which held sextupoles, RPOS and octupoles in 1998. This is not confirmed by the text.
- PIP-II moves injection to Long 11, close to the new linac [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54]. In 1998 L11 held the vertical damper; in 2020 the BAR map shows a notcher near P11/P12 and dampers near P9/P10. The CDR does not say where the devices in L11 go.
- PIP-II horizontal painting uses the regular correctors in the short straights around L11 (HS08, HS09, HS11, HS12, HS13) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 59].
- PIP-II alternative injection design (to reduce the dose on the next gradient magnet) needs about 0.86 m more length in the injection straight, obtained by shortening the neighbouring gradient magnets by about 30 % [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 179].

### 2.4 Short straights

| item | where | numbers | source |
|---|---|---|---|
| BPM | all 24 short and all 24 long straights (48 in the ring) | 1973: ferrite-core transformer, aperture 2 x 5 in in the short straights, 3 x 3 in in the long straights; 1998: four 50 ohm striplines, 60 degree arc, 6 in long | [booster_1973/02_p054-097 p. 68-69] [booster_rookie_book/02_p047-086 p. 74] [booster_rookie_book/02_p047-086 p. 76] |
| corrector package | all 24 short and all 24 long straights | 1973: air-core nested H dipole, V dipole, quad, skew quad around a 4.5 in pipe, at the downstream end of each straight; 3000 G cm dipoles, quads 220 G (long) and 138 G (short) | [booster_1973/02_p054-097 p. 54-56] [booster_1973/01_p001-053 p. 10] |
| gamma-t jump quadrupoles | the 12 even-numbered short straights (6 focusing, 6 defocusing) | pulsed near transition | [booster_rookie_book/02_p047-086 p. 47] [booster_rookie_book/01_p001-046 p. 16] |
| chromaticity sextupoles ("sextupole shorts") | the 12 odd-numbered short straights | ramped; originally in every short straight, half removed when the gamma-t quads took their place | [booster_rookie_book/02_p047-086 p. 52] |
| turbo pump and gate valve | between the two girders of each period, at the short straight (between the two F magnets) | 160 l/s turbo, 3 in gate valve, one per period | [booster_1973/02_p054-097 p. 63-66] [booster_rookie_book/02_p047-086 p. 60] |
| BLM trip points | each long and short straight | ring-wide loss limit 525 W | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52] |

- In 1973 the 1.2 m straights held the BPM and corrector package, and were the planned location of pulsed quadrupoles for a tune jump at transition if space charge made it necessary [booster_1973/01_p001-053 p. 13].
- The limiting aperture in the mid-F (short) straights in 1973 was a 4.5 in diameter circular pipe [booster_1973/01_p001-053 p. 13].
- Corrector use follows the optics: vertical bumps and vertical tune use long-straight elements (large $\beta_y$), horizontal ones use short-straight elements (large $\beta_x$); a three-bump spans three straights of the same kind, 60 m [booster_rookie_book/02_p047-086 p. 50-51].
- The F-D gaps (0.5 m) inside each girder hold the high-vacuum pump connections; one 600 l/s ion pump per girder sits between its two magnets [booster_1973/01_p001-053 p. 10] [booster_1973/02_p054-097 p. 63].

Note (not in source): the PIP-II CDR gives the length of a modern correction element package as 0.6 m [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56]; a later corrector design for the Booster uses 12-pole laminated yokes (the Nagaitsev-Lebedev paper describes its correctors as "like the existing Booster correctors but 6 poles instead of 12") [nagaitsev_lebdev_rcs p. 26]. So a present short straight of about 0.9 m holds a 0.6 m corrector plus a BPM and, at alternate locations, a gamma-t quadrupole or a sextupole.

## 3. RF system

### 3.1 Cavities

| quantity | value | source |
|---|---|---|
| type | ferrite-tuned, drift tube of 140 degrees electrical length with an accelerating gap at each end (two gaps per cavity), coaxial | [booster_1973/02_p054-097 p. 75] |
| length | 2.4 m (Table H-I); 7 ft 9 in = 2.36 m (Fig. H-3) | [booster_1973/02_p054-097 p. 85] [booster_1973/02_p054-097 p. 89] |
| flange-to-flange length | 2.35 m (both cavity types); 92.70 in = 2.355 m on the 2018 drawing | [bar_rf_booster_tunnel p. 5] [bar_rf_booster_tunnel p. 6] |
| length used in other papers | 2.35 m [protondriver2_2002/01_ch01-03_layout_optics p. 24]; "60 kV over 2.25 m" [eldred_valishev_rcs p. 17] | |
| beam pipe | 2.25 in inner diameter (57 mm); 5.7 cm full aperture | [booster_1973/02_p054-097 p. 75] [eldred_valishev_rcs p. 18] |
| new bore | 3.25 in inner diameter beam tube (82.6 mm) on drawing F10023335 (2018, prototype build record) | [bar_rf_booster_tunnel p. 6] |
| large-bore prototype | 5 in bore, ran at 55 kV, about 65 kV expected maximum at 52 MHz (limited by breakdown in the tuner) | [protondriver2_2002/03_ch05_technical_systems p. 58] |
| R&D goal (2002) | aperture 2.25 to 5 in, voltage 55 to 66 kV per cavity | [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 231] |
| outer conductor | 12 in inner diameter (1973); outer shell 13.50 in OD, centre casting 17.062 in OD, end flange 11.78 in OD (2018 drawing) | [booster_1973/02_p054-097 p. 89] [bar_rf_booster_tunnel p. 6] |
| vacuum | only the beam pipe inside the drift tube and the gaps are under vacuum; alumina ceramic windows; tuners and main cavity volume in air | [booster_1973/02_p054-097 p. 75] [booster_rookie_book/01_p001-046 p. 30] |
| tuners | three per cavity; coaxial lines shorted at the end, centre conductor connected to the drift-tube centre; 28 toroidal ferrite cores each (8 in OD rings); ten-turn bias winding | [booster_1973/02_p054-097 p. 75-76] [booster_1973/02_p054-097 p. 89] |
| bias | 800 ampere-turns at 30.06 MHz to 23,600 ampere-turns at 52.81 MHz | [booster_1973/02_p054-097 p. 91] |
| ferrite | 420 lb per cavity (3 tuners); $\mu_\Delta$ 7.2 at injection, 1.5 at extraction; maximum H 30 kA/m, minimum 4.5 kA/m | [booster_1973/02_p054-097 p. 86] |
| peak voltage | 54 kV across the two gaps (1973 design); "> 50 kV per cavity with one tuner at 44.7 MHz" (2020) | [booster_1973/02_p054-097 p. 86] [bar_rf_booster_tunnel p. 5] |
| gap field, RF current, impedance | axial gap field 0.36 MV/m (printed "mV/m"); cavity RF current 1300 A at maximum; $Z_0$ tapers from 80 ohm at a gap to 20 ohm at the centre, 60 ohm average; RF stored energy 0.03 J at maximum voltage | [booster_1973/02_p054-097 p. 86] |
| shunt impedance | $R_s = 50$ k$\Omega$, $Q \approx 500$ at 44.7 MHz (2020 slide); measured $R_{sh}$ about 63 k$\Omega$ at 44.7 MHz rising to about 160 k$\Omega$ at 52.8 MHz (PIP-II Fig. 2.63, read from figure, approx.); 33.8 k$\Omega$ effective ($V_c^2/2R$ definition) for the modified large-bore cavity at 46 MHz | [bar_rf_booster_tunnel p. 5] [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 66] [protondriver2_2002/03_ch05_technical_systems p. 57] |
| fill time | 3.55 µs ($2Q/\omega_{RF}$ at 44.705 MHz, $Q = 499$) | [bar_rf_booster_tunnel p. 16] |
| power amplifier | 100 kW per cavity, mounted on top of the cavity; cascode with an Eimac Y567 (4CW100,000E) tetrode, driver of 14 Eimac 4CW800F tetrodes in parallel, 6-tube distributed amplifier input stage; flat gain 30 to 53 MHz; anode circuit is part of the resonant structure | [booster_1973/02_p054-097 p. 76-77] [booster_rookie_book/01_p001-046 p. 30] |
| modulator and anode supply | series-tube modulator per station (Y567); anode supplies 25 kV (1973), 30 kV (1998) DC, in the utility yards | [booster_1973/02_p054-097 p. 78] [booster_rookie_book/01_p001-046 p. 30] |
| geometry in the tunnel | PA enclosure about 0.77 m tall and 0.43 m wide above the cavity body (about 0.39 m diameter); one tuner hanging about 1.2 m below; total height about 1.3 m; width across the side tuners about 0.8 m (read from figure, approx., scaled to the 2.35 m length) | [bar_rf_booster_tunnel p. 5] |

The 1973 PA blocking capacitor (twelve 250 pF, 30 kV capacitors) heated from parasitic modes and limited the Booster to 1 cycle/s average; a single 1000 pF distributed capacitor removed this limit [booster_1973/02_p054-097 p. 77].

PIP-II per-cavity operating point with 22 cavities: $V_0$ about 42 to 44 kV from 3 to 15 ms, falling to 0 at 25 ms; wall loss $V_0^2/R_{sh}$ peaks at about 16 kW at 4 ms; beam power peaks at about 25 kW at 13 ms; total about 37 kW per cavity (read from figure, approx.) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 67]. Because paraphasing (two groups at large equal voltage, 180 degrees apart) is used to make a small net voltage with a large beam current, wall losses at the cycle start and end are much larger than this [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 67]. The present cavities and PAs are adequate for PIP-II, with minor PA changes for 1.5 times the beam power [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 64]; the CDR also says RF power to the beam doubles [pip2_cdr/01_ch1-2.1_goals_linac p. 7].

Note (not in source): 0.86 MV / 17 = 50.6 kV per cavity (1998); 1.2 MV / 22 = 54.5 kV (PIP-II); 810 kV / 16 = 50.6 kV (1973), below the 54 kV per cavity of Table H-II (16 x 54 = 864 kV).

### 3.2 Number and location of cavities

| date | cavities | long straights | location | source |
|---|---|---|---|---|
| 1973 | 16 | 8, two cavities per straight on a girder | four straights at the upper right and four at the lower right of the ring plan | [booster_1973/02_p054-097 p. 73] [booster_1973/01_p001-053 p. 8] |
| history to 1998 | 16, then 18, then 17 | | reduced to 17 when the LLRF room was expanded: no room for station 8's modulator in the gallery | [booster_rookie_book/01_p001-046 p. 6] [booster_rookie_book/01_p001-046 p. 30] |
| 1998 | 17 | 9: L14, L15, L16, L19, L21, L22, L23, L24 (two each) and L17 (one) | east half; anode supplies: east yard powers 7 systems, west yard 10 | [booster_rookie_book/02_p047-086 p. 82] [booster_rookie_book/01_p001-046 p. 30] |
| 2017 | "~1.25 MV from 22 RF cavities (stations), to be reached under PIP" | | | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 64] |
| 2020 | 22 in use; 6 cavities of the 3.25 in bore type available before PIP-II | 11, in pairs | about P13/P14 to P24 (read from figure, approx.) | [bar_rf_booster_tunnel p. 5] [bar_rf_booster_tunnel p. 9] |

Note (not in source): every Booster RF location is in a long straight, where $D_x$ is 1.2 to 2 m; PD2 lists "RF cavities in dispersive regions" as a problem of the present Booster [protondriver2_2002/01_ch01-03_layout_optics p. 12].

### 3.3 Frequency program and low-level RF

- $f_{RF}$ follows the proton velocity at $h = 84$: 30.07 to 52.81 MHz (1973), 37.86 to 52.81 MHz (1998), 44.705 to 52.8 MHz (PIP-II) [booster_1973/02_p054-097 p. 85] [booster_rookie_book/01_p001-046 p. 26] [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 57]. 1973 program (read from figure, approx.): 30 MHz at 0 ms, 40 MHz at 4.3 ms, 50 MHz at 10 ms, 52 MHz at 14 ms; peak $\dot f$ about 2800 MHz/s at about 4 ms [booster_1973/02_p054-097 p. 93] [booster_1973/02_p054-097 p. 95].
- 1973: VCO programmed by a stored-program waveform generator (stored $\dot f$ integrated), plus radial-position and phase loops; superheterodyne detection with a local oscillator 10 MHz above the RF (40 to 63 MHz) [booster_1973/02_p054-097 p. 78-80]. 1998: a DDS working directly at 37 to 53 MHz replaced the VCO; it allows a beam gap synchronized to the extraction kicker for low-loss cogged transfer to the MI [booster_rookie_book/01_p001-046 p. 27].
- Feedback: phase loop (beam phase from a resistive wall monitor at Long 18) damps dipole synchrotron oscillations; radial loop (BPM at Long 18) holds the radial position; 1973 phase loop has a 300 Hz high-pass; the radial loop is the only DC-coupled loop; the sign of the radial error is changed at transition [booster_rookie_book/01_p001-046 p. 31-33] [booster_1973/02_p054-097 p. 81].
- Paraphasing: the stations are in two groups A and B whose vector sums are 180 degrees apart, so the net voltage is zero during injection; the groups are then brought into phase to capture the beam [booster_rookie_book/01_p001-046 p. 27]. Group lists in 1998: A = stations 2, 3, 6, 7, 12, 13, 16, 17; B = 1, 4, 5, 10, 11, 14, 15, 18 [booster_rookie_book/01_p001-046 p. 32].
- Synchronization with the downstream ring: the Booster frequency reaches the Main Ring frequency about 1 ms before extraction, the radial loop gain goes to zero and phase lock is enabled (1973) [booster_1973/02_p054-097 p. 81-82]; in 1998 a crystal filter triggers phase lock when the RF sweeps through about 52.805 MHz, below the MI's 52.813 MHz, and the Booster frequency is moved up to lock [booster_rookie_book/01_p001-046 p. 34].
- Second-harmonic RF is planned under PIP to flatten the potential well; the relative phase of the two harmonics must be held within about 5 degrees [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 67].
- A perpendicular-biased YAG-ferrite cavity, which may give similar voltage over half the length, was being commissioned in the Booster (about 2020) [eldred_valishev_rcs p. 17].

### 3.4 RF voltage and beam numbers

1973 design (200 MeV, 15 Hz): capture by switching on the 16 cavities one by one in 16 steps from 0 to 100 kV/turn in about 150 µs (to pass the multipactoring range quickly); acceleration for 33 ms with constant bucket area and sinusoidal energy gain; peak 810 kV/turn just before mid-cycle; total peak beam power 265 kW, total peak ferrite loss 830 kW; design beam current at 8 GeV 0.39 A (3.8e12) [booster_1973/02_p054-097 p. 74-75] [booster_1973/02_p054-097 p. 85]. Figure H-2 (read from figure, approx.): ring voltage 0.1 MV at 0 ms, 0.4 at 2 ms, 0.70 at 10 ms, 0.81 MV at 16-17 ms, then falling to near 0 at 33 ms; energy gain peaks at about 0.76 MeV/turn; $\phi_s$ about 71 degrees just before transition, about 111 degrees after; synchrotron tune peaks at about 0.083 at 2 ms; bunching factor minimum about 0.05 at transition [booster_1973/02_p054-097 p. 88]. Matched transfer to the Main Ring would need only 305 kV in the Booster against 1500 kV in the Main Ring, but beam was then lost during phase locking, so the Booster ran at higher voltage at extraction [booster_1973/02_p054-097 p. 82].

PIP-II (0.8 GeV, 20 Hz, 6.5e12):

| quantity | value | source |
|---|---|---|
| maximum accelerating voltage per turn | 738 kV/turn at mid-cycle | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 73] |
| total RF voltage required | 1.2 MV | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52] |
| peak voltage used in simulations | 1.18 MV | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 64] |
| installed, to run with one cavity off | about 1.25 MV, 22 cavities | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 64] |
| RF voltage program (full intensity, read from figure, approx.) | 0.25 MV at turn 0, 0.8 MV at about 500 turns, 0.95 MV at about 3000, 1.05 MV before transition, about 1.17 MV after transition to about turn 14,000, then to 0 at about 15,500 | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 72] |
| low-intensity program (read from figure, approx.) | 0.15 MV at 0 ms, about 0.85 MV from 4 to 12 ms, 0.75 MV at 20 ms, 0.15 MV at 25 ms; bucket 0.075 eV s before transition, about 1.5 times larger after | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 65] |
| bucket at injection | length 5.65 m, height $\Delta p/p = 2.2\times10^{-3}$ | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 57] |
| momentum acceptance (bucket half height in energy) | about 2.5 MeV at 400 MeV, about 4.5 MeV at 800 MeV | [bar_rf_booster_tunnel p. 12] |
| beam loading | beam-induced voltage at resonance about 2 times the needed RF voltage at maximum voltage, about 30 times at the end of the cycle | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 66] |
| per-cavity beam loading | 35 kV per cavity; detuning angle 50 degrees; induced voltage per bunch 342 V; Robinson stable | [bar_rf_booster_tunnel p. 16] |
| peak beam-induced voltage near transition | about 250 kV | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 74] |

The CDR states that at higher ramp rate the peak voltage need not rise if bucket area is kept, because the slip factor is smaller at 800 MeV; in the present Booster the maximum voltage is needed early, about 5 ms after injection [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 64] [pip2_cdr/01_ch1-2.1_goals_linac p. 7]. The 1.2 MV is "well above" the 738 kV/turn because it reduces emittance growth at transition, mostly after transition [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 73].

Note (not in source): for a pure sinusoidal ramp, peak energy gain per turn $= C\,\dot p_{max}$ with $\dot p_{max} = \pi f (p_{max}-p_{min})$: 0.61 MeV (15 Hz, 0.2 to 8 GeV), 0.59 MeV (15 Hz, 0.4 to 8 GeV), 0.55 MeV (15 Hz, 0.8 to 8 GeV), 0.74 MeV (20 Hz, 0.8 to 8 GeV). The 1973 Figure H-2 reading (0.76 MeV) is above the 0.61 MeV arithmetic; the source does not explain the difference.

## 4. Acceleration cycle and timing

- Magnet field: $B(t) = B_{dc} - B_{ac}\cos(2\pi f t)$, $f = 15$ Hz; injection at the field minimum ($\dot B = 0$), extraction near the maximum [booster_rookie_book/01_p001-046 p. 22] [booster_rookie_book/01_p001-046 p. 24]. 1973 current $i = 548 - 475\cos(2\pi\cdot15\,t)$ A, 74 A (488 G, 200 MeV) to 1023 A (6.7 kG, 8 GeV) [booster_1973/01_p001-053 p. 43]. Field 740 G to 7000 G in 1998 [booster_rookie_book/01_p001-046 p. 3]. Details of the resonant supply: `existing_booster_lattice_and_magnets.md`.
- 15 Hz: 66.7 ms period, 33 ms of rising field, about 16,000 turns [booster_1973/01_p001-053 p. 4].
- 1998 phases: (1) injection, capture and bunching, first 2 ms; (2) acceleration, about 29 ms; (3) phase locking to the MI and extraction, final 2.5 ms [booster_rookie_book/01_p001-046 p. 26]. Capture is adiabatic with paraphasing; the 400 MeV Debuncher cavity in the transfer line reduces the 0.3 % linac energy spread [booster_rookie_book/01_p001-046 p. 26-27].
- Transition: about 15 ms after injection (1973, read from figure, approx.) [booster_1973/02_p054-097 p. 88]; about 17 ms (1998) [booster_rookie_book/01_p001-046 p. 29]; about 12 ms in the 25 ms PIP-II ramp, turn about 7300 of about 15,500 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 65] [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 72].
- Synchrotron frequency (1998, read from figure, approx.): about 25 kHz at 1 ms, peak about 28 kHz at 3 ms, 10 kHz at 10 ms, 0 at transition (about 17 ms), about 2.5 kHz after [booster_rookie_book/01_p001-046 p. 29]. $\nu_s = 0.075$ at injection (1973) [booster_1973/01_p001-053 p. 11]. PIP-II: $\nu_s$ about 0.03 at injection, maximum 0.036 at 1 ms, 0.003 to 0.004 after transition (read from figure, approx.) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 65].
- PIP-II 20 Hz: 50 ms cycle, 25 ms ramp; injection lasts 0.55 ms (292 turns) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52]. Injection at a field minimum needs pulse-to-pulse field stability of about $10^{-4}$ for longitudinal painting, about 10 times better than now [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 77]. In 1973 the regulation tolerance was $\Delta I/I < 10^{-4}$ at extraction and $2\times10^{-4}$ at injection [booster_1973/01_p001-053 p. 41].
- Magnet system at 20 Hz: resonant capacitor per girder from about 8.33 mF to about 4.69 mF, capacitor voltage up about 32 %, about 3.9 % more power; the system runs at 15 Hz on 3 of its 4 supplies but needs all 4 at 20 Hz [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 77]. Operation of the gradient magnets at 20 Hz was verified [pip2_cdr/01_ch1-2.1_goals_linac p. 7].
- Timing system: the reference-magnet $\dot B$ zero crossing gives the 15 Hz clock; injection is placed at $\dot B = 0$ by an adjustable delay [booster_rookie_book/01_p001-046 p. 24].
- Extraction is synchronized to the downstream ring: 1973, extraction jitters by up to 21 µs (one Main Ring revolution) and successive batches are placed end to end [booster_1973/02_p054-097 p. 83]; 1998, phase lock and bucket-to-bucket transfer to the MI [booster_rookie_book/01_p001-046 p. 34].
- Downstream timing: the Recycler slip-stacks 12 Booster batches; the frequency separation equals one batch slip per Booster cycle, 1260 Hz at 15 Hz and 1680 Hz at 20 Hz [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 82]. The MI cycle is 1.33 s now and 1.2 s with PIP-II [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 84]. Details: `extraction_and_downstream_requirements.md`.

## 5. Transition crossing and the gamma-t jump

$\gamma_t$ values: 5.446 (5.445831 from the SYNCH listing) [booster_1973/01_p001-053 p. 11] [booster_1973/01_p001-053 p. 14]; 5.45 [booster_rookie_book/01_p001-046 p. 3] [protondriver2_2002/01_ch01-03_layout_optics p. 12]; 5.47 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 78]; 5.4783 [bar_rf_booster_tunnel p. 11]. Transition kinetic energy 4.2 GeV [booster_rookie_book/01_p001-046 p. 29] [eldred_valishev_rcs p. 7]. In 1973 this value was chosen "far enough below extraction" so that the large momentum spread and small synchrotron frequency at transition do not disturb bunch transfer to the Main Ring [booster_1973/01_p001-053 p. 11]. Transition crossing is treated in general on `transition_energy_and_momentum_compaction.md`.

Hardware and procedures:

1. RF phase jump. Below transition $\phi_s$ is on the rising side of the sine; at transition it is moved to the falling side ($\phi_s \to 180^\circ - \phi_s$). The jump time is set by a timer (B:TTRX in 1998); in 1973 by delay lines in the phase loop ("transition phase jump control"); the radial error sign is reversed at transition [booster_rookie_book/01_p001-046 p. 29] [booster_1973/02_p054-097 p. 81] [booster_1973/02_p054-097 p. 97].
2. Gamma-t jump ("Gamma-T" system, 1998): 12 pulsed quadrupoles, 6 focusing and 6 defocusing, in the even-numbered short straights, arranged for little or no net tune shift. They reduce $\gamma_t$ rapidly so the rate of passage through transition rises 25 times. When they pulse, the phase-jump timing must be moved nearly 1 ms earlier. The system suppresses longitudinal dilution and bunch-length oscillations after transition but does not help against microwave or negative-mass instabilities [booster_rookie_book/02_p047-086 p. 47]. In 1973 such a tune jump with pulsed quadrupoles in the 1.2 m straights was only planned, in case space charge was a problem at transition [booster_1973/01_p001-053 p. 13].
3. Sextupoles: chromaticity sextupoles were added in 1973 because of losses just before transition above 1.5e11 per pulse [booster_1973/02_p054-097 p. 57]. Under PIP-II the second-order slip factor at transition is set through the timing of the sextupole polarity flip that is needed for transverse stability before and after transition [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 74].
4. PIP-II Q-jump: the existing trim quadrupoles in the 24 short straights ($\beta_x = 34$ m) are switched from positive to negative current at the maximum rate of the present supplies (170 V peak, 63.7 A/ms, 1.58 kG/ms); $d\alpha/dn = 7.56\times10^{-6}$ per turn; a 200-turn ramp changes the horizontal tune by about 0.09 ($\pm 0.045$); it raises the rate of change of $\eta$ by a factor 1.8 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 72-73].

Note (not in source): at transition $d\gamma/dn = 0.738\,\mathrm{MeV}/938.27\,\mathrm{MeV} = 7.9\times10^{-4}$ per turn, so the natural $d\eta/dn = 2\gamma_t^{-3}\,d\gamma/dn = 9.6\times10^{-6}$ per turn; adding $7.56\times10^{-6}$ gives the factor 1.79.

PIP-II transition simulation results (6.5e12, 20 Hz) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 72-76]:

| item | value |
|---|---|
| induced voltage of the short bunch at transition | about 250 kV peak; impedance-induced deceleration (about 200 kV near transition in [eldred_valishev_rcs p. 6]) |
| phase-jump delay after transition | 70 turns; timing tolerance $\pm 5$ turns |
| optimum second-order compaction / slip | $\alpha' = -0.09$, $\eta' = -0.041$; tolerance $\pm 0.02$ |
| chromaticity giving the optimum $\eta'$ | horizontal chromaticity about +19 (read from figure, approx.) |
| longitudinal emittance | about 0.063 eV s at start, 0.06 before transition, jump to about 0.12 at transition, about 0.12 eV s at the end; about 98 % within 0.1 eV s at extraction |
| momentum spread | rms $\sigma_p$ spike to about $2.2\times10^{-3}$ at transition |
| bunching factor (low-intensity case) | peak about 21 at transition (read from figure, approx.) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 65] |
| strong head-tail at transition | suppressed by chromaticity, threshold proportional to bunch population: 1.5 times more intensity needs about 1.5 times more chromaticity [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 80] |

The CDR states that there is no reliable way to measure transition time and $\eta'$ at transition to the required accuracy, that the final setting is empirical, and that cavity beam loading (not included) is significant near transition now and will be larger for PIP-II [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 75].

## 6. Injection

### 6.1 1973: 200 MeV proton injection

- 203 MeV linac protons; a chopper (electrostatic kicker plus 3 kG septum magnet) selects a 1 to 100 µs slice of the linac pulse, 11 µs for nominal 4-turn injection [booster_1973/03_p098-122 p. 98-100].
- Injection from the outside of the ring, 2 ft downstream of the centre of a 6 m straight; 0.7 degree DC electrostatic inflector with a 0.002 in tantalum wire septum, 1-1/8 in outside the closed orbit; pulsed septum magnet (3 kG, 8.3 degrees, 40.95 in effective length) so the beam clears the ring magnet at the upstream end of the straight [booster_1973/03_p098-122 p. 106-107] [booster_1973/03_p098-122 p. 111].
- Multiturn injection: two pairs of pulsed bump magnets, one pair at each end of the injection straight, move the closed orbit outward by 1-1/8 in, collapsing at half a beam width per turn; 3 to 4 turns of a 9$\pi$ mm mrad linac beam fill the 90$\pi$ mm mrad acceptance [booster_1973/03_p098-122 p. 107]. $\nu_x$ lowered to 6.55 during injection to cut septum losses [booster_1973/03_p098-122 p. 108].
- Bump magnets (Table I-III): 18 in long, 2.46 in gap, 4.0 kG peak, 2.75 kG for 1-1/8 in (59 mrad), 47 µs half-sine, 20,000 A, 0.004 in laminations [booster_1973/03_p098-122 p. 113].
- "Much weaker bump magnets would work if placed 1/4 betatron wavelength from the inflector, but the upstream long straights are filled with RF cavities, and part of the injection orbit would be outside the good field width of the Booster magnets" [booster_1973/03_p098-122 p. 108].
- Single-turn injection: the beam crosses the central orbit a quarter betatron wavelength downstream, in the next 6 m straight, where a 7 mrad fast kicker (two 80 G, 44 in sections, turned off in 50 ns after one revolution of 2.8 µs) puts it on the closed orbit [booster_1973/03_p098-122 p. 108-109].
- With the inflector 1-1/8 in from the orbit the incoming beam passes within 1/8 in of the good-field edge of the first F magnet and scrapes in the mid-F straight; the inflector was moved to 0.825 in [booster_1973/03_p098-122 p. 109].

### 6.2 1998: 400 MeV H- injection at Long 1

- 400 MeV H- from the linac via the 400 MeV line (descends about 15 ft through a chute); the last two line quadrupoles Q16 (F) and Q17 (D) copy the ring lattice upstream of Long 1; the line must deliver zero vertical dispersion because the ring has none [booster_rookie_book/01_p001-046 p. 7] [booster_rookie_book/01_p001-046 p. 10-11].
- Injection girder in Long 1: DC septum B:DCSEP (injected beam parallel to and about 8 cm radially outside the closed orbit), four pulsed ORBUMP magnets, stripping foil between ORBUMP 2 and 3 (300 µg foil on an 8-foil changer), electron catcher, H- detector for unstripped ions, wire scanners, BPMs, toroid [booster_rookie_book/01_p001-046 p. 11-14]. The whole set fits in the 6 m straight; no lengths are printed (Note (not in source)).
- ORBUMP is pulsed for about 50 ms at the start of the cycle [booster_rookie_book/01_p001-046 p. 11].
- Turns: revolution 2.22 µs, linac pulse about 40 µs; about 18 turns possible, 5 to 6 turns practical [booster_rookie_book/01_p001-046 p. 13]. PD2 (2002) gives "nominally 11 injection turns" and carbon foils of 300 to 600 µg/cm² since the 400 MeV upgrade [protondriver2_2002/04_ch06-12_loss_injection_civil p. 99-101].

### 6.3 Since 2006: three-bump injection (the "present" injection of the PIP-II CDR)

- Three pulsed ORBUMP dipoles move the closed orbit by about 44 mm onto the foil for about 35 µs; the centre dipole has twice the field of the outer ones (about 44 mrad, 1.4 kG m); one supply; spacing about 1.75 m; foil just after the middle magnet; no painting in any plane [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54].
- It cannot be used at 800 MeV: the centre dipole would need about 4.5 kG (Lorentz stripping of H-) and there is no space for the waste-beam dump [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54].

### 6.4 PIP-II: 800 MeV H- injection at Long 11

Key numbers here; the general treatment of H- injection is on `injection_straight_and_h_minus_injection.md`.

- Beam: 2 mA average (about 4 mA peak), 0.55 ms pulses at 20 Hz, 162.5 MHz bunches, linac rms normalized emittance at most 0.3 mm mrad; 6.7e12 per pulse; 292 turns [pip2_cdr/01_ch1-2.1_goals_linac p. 6] [pip2_cdr/01_ch1-2.1_goals_linac p. 11] [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52].
- Location: Long 11, flange-to-flange length 5.6804 m; all long straights have the same geometry and optics [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54].
- Vertical chicane (Table 2.15) and C-dipole: the H- arrives 33.6 cm above the ring orbit; a C-dipole (1.8 m, 3.26 kG, -120 mrad, must stay below 4 kG for Lorentz stripping) sits over the upstream gradient magnet, about 0.15 m above its steel [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 46] [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 57].

Table 2.15, elements in the injection straight (accumulated length from the flange of the upstream gradient magnet) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56]:

| # | name | accumulated length (m) | flange-flange or drift (m) | magnetic length (m) | field (kG) |
|---|---|---|---|---|---|
| 1 | drift | 0.07067 | 0.07067 | | |
| 2 | ORBUMP 1 | 0.7624 | 0.69171 | 0.5585 | 3.496 |
| 3 | drift | 1.7724 | 1.01 | | |
| 4 | ORBUMP 2a | 2.4641 | 0.69171 | 0.5585 | 3.496 |
| 5 | ORBUMP 2b | 3.1558 | 0.69171 | 0.5585 | 3.496 |
| 6 | drift | 3.2570 | 0.1012 | | |
| 7 | foil changer | 3.5617 | 0.3047 | | |
| 8 | drift | 4.1667 | 0.6050 | | |
| 9 | ORBUMP 3 | 4.8584 | 0.69171 | 0.5585 | 3.496 |
| 10 | drift | 5.1584 | 0.3 | | |
| 11 | absorber | 5.6584 | 0.5 (printed ".05") | | |
| 12 | drift | 5.6804 | 0.02202 | | |

Other equipment that must fit between the dipoles: correction element package 0.6 m, vacuum bypass and valve 0.45 m, ion pumps 0.2 m, horizontal painting dipole about 0.2 m, diagnostics about 0.25 m [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56]. Note (not in source): these items are not in Table 2.15; they add about 1.7 m to a straight that is already full.

- Orbit: closed orbit at the foil 45 mm, collapsing by about 17 mm to about 28 mm during painting; about 68 mm at the centre of ORBUMP 2a/2b; H- at the foil at 45 mm and -40 mrad [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 55]. Aperture at the gradient magnets: D-magnet pole tips $\pm 28.6$ mm [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 55].
- Painting: horizontal by regular correctors in the short straights (maximum 6.1 mm at the foil; present correctors give 9 kG cm but slew only 3.24 kG cm/ms, about 5 times too slow for the shortest bump; the chosen longer bump needs 4.5 kG cm/ms, still 1.4 times too fast) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 58-59]; vertical by the chicane; correlated ellipse 6.1 x 11 mm; longitudinal by an energy offset $\Delta p/p = 7\times10^{-4}$ and a 55 % injection window, giving a bunching factor 2.5 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 57] [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 59].
- Optics at the foil (Table 2.17): Booster $\beta_x = 6.17$ m, $\alpha_x = -0.095$, $\beta_y = 20.03$ m, $\alpha_y = -0.028$, $D_x = 2.18$ m, $D'_x = 0$; linac beam matched to 0.483 times these $\beta$, $\alpha$, with zero dispersion [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60].
- Foil: 600 µg/cm² carbon, less than 0.1 % H0; peak temperature about 640 °C; 6.1 secondary foil hits per injected particle [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 61-63].
- Losses: about 1.2 % of the 18 kW injected (1 % miss the foil, 0.1 % unstripped, 0.1 % scattering); about 200 W on the absorber, 20 W uncontrolled; two 400 keV electrons per H- (about 18 W) need an electron dump [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 63-64].
- Dose problem: MARS with 400 W of waste beam on a tungsten-core absorber in the 5.68 m straight gives about 4 MGy/yr at the upstream end of the downstream gradient magnet (insulation survives 20 to 30 MGy, so replacement every 5 to 7 years) and about 100 mSv/hr residual dose. The alternative (gradient magnets about 30 % shorter, straight about 0.86 m longer, four-bump vertical chicane with the foil at the bump peak, separate painting magnets in both planes) cuts the coil dose to 0.12 MGy/yr; residual dose is still 10 to 100 mSv/hr [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178-179]. The source does not say how the bending and focusing lost by shortening the gradient magnets would be restored.

## 7. Extraction

Extraction is vertical and single-turn; the full treatment of extraction hardware and the downstream interface is on `extraction_and_downstream_requirements.md`.

### 7.1 1973 design

- Fast kicker in one long straight, pulsed septum in the next long straight (the text says "one of the 8-m long straight sections", probably a typo for 6 m) [booster_1973/03_p098-122 p. 117].
- Vertical extraction needs smaller fields because of the magnet geometry and the large vertical beta function in the long straights [booster_1973/03_p098-122 p. 117].
- Vertical phase advance kicker centre to septum lip 93 degrees; 1.1 mrad kick gives 23 mm at the septum [booster_1973/03_p098-122 p. 117].
- The septum hangs into the aperture where $\beta_y$ is maximum; with the closed orbit bumped down by DC correctors and the septum 15 mm above centre the vertical acceptance is 23$\pi$ mm mrad [booster_1973/03_p098-122 p. 118].

| kicker (Table J-I, one section) | value | septum (Table J-II) | value |
|---|---|---|---|
| sections | 4 x 44 in | length | 60 in |
| maximum field | 90 G | gap | 1.1 x 1.1 in |
| impedance | 50 ohm, terminated | peak field | 8.8 kG |
| rise time | 25 ns (table prints 25 µs) | septum thickness | 0.060 in copper + 0.030 in iron shield |
| ceramic chamber | 2-1/4 in nominal, 2 in minimum clear | fringe field | 3 G |
| pulse line | 70 kV (text), 75 kV max (table), 700 A | peak current, pulse | 20,000 A, 460 µs half-sine, 1250 V bank |
| switch | EEV CX1168 thyratron | deflection | 44 mrad |

Sources: [booster_1973/03_p098-122 p. 117-120]. The septum and a second vertical magnet that levels the beam are in series on one capacitor-discharge supply [booster_1973/03_p098-122 p. 118]. Since the 25 ns rise is longer than the bunch spacing, one bunch is partly kicked and hits the septum; the plan was to kick out one bunch at low energy and fire the kicker in the empty bucket [booster_1973/03_p098-122 p. 117].

### 7.2 1998 operation

- Two extraction channels: Long 3 to the Main Injector through MI-8 (kickers MK05-MK08 in Long 2, septum MP02 in Long 3), Long 13 to the 8 GeV dump (kickers MK01-MK04 in Long 12, septum MP01 in Long 13). Any four of the eight kicker supplies can be used [booster_rookie_book/02_p047-086 p. 63-65].
- Kicker rise time about 30 ns; bunch spacing about 19 ns; at least one bunch is lost if the ring is full [booster_rookie_book/02_p047-086 p. 63]. Kicker: ferrite frame around a ceramic beam pipe; supply 55 to 60 kV; PFN of about 550 ft of RG-220 at 30 pF/ft; 50 ohm magnet and load; four kickers give "a bit over 1 mrad" [booster_rookie_book/02_p047-086 p. 64-65].
- Kicker to septum: one period, 102 degrees of vertical phase; displacement about 25 mm (p. 63) or about 30 mm needed (p. 65); closed orbit about 10 mm below the septum plate [booster_rookie_book/02_p047-086 p. 63] [booster_rookie_book/02_p047-086 p. 65].
- Septum: pulsed magnetic septum bends an additional 44 mrad upward so that the beam clears the downstream gradient magnets [booster_rookie_book/02_p047-086 p. 63]. At Long 3 a DC dipole VBC1 in the MI-8 line cancels the upward angle; at Long 13 an inflector ML01 (an upside-down MP01, in series with it) makes the dump beam parallel to the Booster [booster_rookie_book/02_p047-086 p. 66-67].
- Aperture protection: the septum plate is about 10 mm above the centreline; the vertical aperture of the F magnets is about 50 mm, so about 35 mm remains for the beam during injection and acceleration. A DC "double dogleg" (four vertical dipoles around the septum) puts the beam about 12 mm below the centreline at the septum (amplitude scales as $1/p$); a ramped vertical three-bump ("BEX bump", correctors in L2, L3, L4 or L12, L13, L14) brings the beam up toward the septum at extraction [booster_rookie_book/02_p047-086 p. 67-68].
- MI-8 line elements in beam order after the septum: MHTL3, MHTL4 trims, VBC1, Q800, Q801, HT802, Q802, H8021, V8022, V8023, ... (Figure 7.5.1) [booster_rookie_book/02_p047-086 p. 67].
- Bunches can be sent to the MI, the dump or both ("short batching") by delaying the kicker trigger [booster_rookie_book/02_p047-086 p. 66].

### 7.3 After 2017

- A 3-bucket gap in the Booster bunch train is needed for Recycler/MI injection; PIP-II makes it with the MEBT chopper [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 64] [pip2_cdr/01_ch1-2.1_goals_linac p. 7]. 82 bunches in 84 buckets are used in present operation [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 71]; 81 bunches per batch for PIP-II [bar_rf_booster_tunnel p. 11].
- The 2020 map shows a "notcher" near P11/P12 and an absorber near P12/P13 [bar_rf_booster_tunnel p. 9]; the sources give no further data on them.
- The Booster uses bunch rotation by quadrupole excitation to match into the Recycler slip-stacking buckets, which is imperfect [eldred_valishev_rcs p. 18].
- Required beam quality at 8 GeV for slip-stacking: 97 % of each bunch within 0.10 eV s (±4.2 ns, ±8.0 MeV) [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 84]; transverse 95 % normalized emittance at most 20 mm mrad into the MI [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 81].

Note (not in source): at 8 GeV ($B\rho = 29.65$ T m) the 1.1 mrad kick is 0.0326 T m and the 44 mrad septum is 1.31 T m (8.6 kG over 1.524 m), consistent with Tables J-I and J-II.

## 8. Dampers and feedback

- Dampers are needed for any beam above $4\times10^{12}$ in the Booster [booster_rookie_book/01_p001-046 p. 37].
- Longitudinal coupled-bunch dampers use the RF cavities as kickers; the PAs have a low Q, so they amplify well enough near the RF frequency; modes 1, 48, 49 and 50 are damped ($f_X = f_{RF} + X f_s$) [booster_rookie_book/01_p001-046 p. 37-39] [booster_rookie_book/01_p001-046 p. 43-44].
- Transverse coupled-bunch dampers have their own kickers [booster_rookie_book/01_p001-046 p. 37]: horizontal damper in L9, vertical damper and damper pickup in L11 (1998 drawings) [booster_rookie_book/02_p047-086 p. 81]; "H&V Trans. Dampers" near P9/P10 in 2020 [bar_rf_booster_tunnel p. 9]. Pickups at Long 17 according to the text [booster_rookie_book/01_p001-046 p. 37].
- PIP-II simulations include dipole and quadrupole (longitudinal) dampers "as in the machine"; the quadrupole damper prevents uncontrolled emittance growth after transition [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 72] [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 74]. A longitudinal quadrupole damper is also used to raise the longitudinal emittance during acceleration [nagaitsev_lebdev_rcs p. 11-12].
- Transverse instability: impedance dominated by the laminated magnets; horizontal coupled-bunch growth time without damper 80 µs; a bunch-by-bunch damper can reduce growth rates several times [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 80]. Impedance numbers: `instabilities_and_impedance.md`.
- 1973: a wide-band feedback against beam loading was planned, not installed [booster_1973/02_p054-097 p. 75].
- Inductive inserts: two PSR-like ferrite inserts (about 1 m each, about 10 µH total) installed in 2002 to compensate about 20 % of the longitudinal space-charge force at injection; no improvement in losses seen; 6 to 8 more planned [protondriver2_2002/03_ch05_technical_systems p. 60] [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 231].

## 9. Known limitations of the present machine

| limitation | numbers | source |
|---|---|---|
| intensity limited by space charge at 400 MeV injection | about 4.2e12 per pulse after PIP; primary bottleneck of the complex | [pip2_cdr/01_ch1-2.1_goals_linac p. 5] |
| losses early in the cycle | about 65 % of per-cycle loss within 4 to 5 ms after injection, plus about 30 % during injection itself (2002) | [protondriver2_2002/03_ch05_technical_systems p. 59] |
| loss limit | 525 W ring-wide, BLM trips in every straight | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52] |
| transition crossing | $\gamma_t \approx 5.45$; needs phase jump, gamma-t jump, Q-jump, tuned $\eta'$; emittance doubles; settings empirical | [protondriver2_2002/01_ch01-03_layout_optics p. 12] [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 72-76] |
| small magnet aperture | vertical 1.64 in (F) and 2.25 in (D) [booster_1973/01_p001-053 p. 12]; PD2 states "1.6 in (D magnet) / 2.2 in (F magnet)" vertical and about 2 in horizontal good field, which swaps F and D relative to the other sources; acceptance 90$\pi$ H, 40$\pi$ V mm mrad (1973); physical acceptance 24.3$\pi$, collimation acceptance 15.0$\pi$ mm mrad (review table, convention not stated); total aperture just under 3 sigma vertically | [booster_1973/01_p001-053 p. 12] [protondriver2_2002/01_ch01-03_layout_optics p. 12] [tang_ring_design p. 8] [eldred_valishev_rcs p. 15] |
| no vacuum chamber in the magnets | beam sees the laminations; longitudinal impedance about 35 k$\Omega$ for all 96 magnets; about 200 to 250 kV induced voltage at transition; above PIP-II intensity a beam pipe in the dipoles would be needed | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 67-71] [eldred_valishev_rcs p. 6] |
| large lattice functions | $\beta_{max}$ 33.7 m, $D_{max}$ 3.2 m | [protondriver2_2002/01_ch01-03_layout_optics p. 12] [booster_rookie_book/01_p001-046 p. 3] |
| small RF aperture | 2.25 in | [protondriver2_2002/01_ch01-03_layout_optics p. 12] [booster_1973/02_p054-097 p. 75] |
| RF in dispersive straights | $D_x$ 1.2 to 2 m in the long straights | [protondriver2_2002/01_ch01-03_layout_optics p. 12] |
| no RF shield in the magnets | | [protondriver2_2002/01_ch01-03_layout_optics p. 12] |
| limited orbit correction | DC correctors lose strength as $1/p$ (the source prints "about 14 times less" at 8 GeV; Note (not in source): the momentum ratio 8.89/0.954 is 9.3); correctors too slow for painting | [protondriver2_2002/01_ch01-03_layout_optics p. 12] [booster_rookie_book/02_p047-086 p. 49] [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 58-59] |
| field errors | significant field errors reduce dynamic aperture; the ring does not get the full benefit of its 24-fold symmetry | [eldred_valishev_rcs p. 6] [eldred_valishev_rcs p. 14] |
| straights too short | 6 m long straights; 5.68 m too short for 800 MeV injection with an absorber | [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 179] |
| no room for injection bumps at quarter wavelength | neighbouring straights filled with RF (1973) | [booster_1973/03_p098-122 p. 108] |
| linac close to the ring, shallow tunnel | no room for a linac energy upgrade; tunnel 13.5 ft deep with office buildings on top; surface radiation | [protondriver2_2002/01_ch01-03_layout_optics p. 12] [protondriver2_2002/04_ch06-12_loss_injection_civil p. 137-138] |
| age | over 45 years; limits from magnets and RF | [eldred_valishev_rcs p. 6] |
| field stability | pulse-to-pulse field stability about 10 times worse than PIP-II longitudinal painting needs | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 77] |
| power supply margin at 20 Hz | all 4 GMPS supplies needed | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 77] |
| beam loading | induced voltage up to 30 times the needed voltage at the end of the cycle; paraphasing needed | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 66-67] |
| kicker rise time | 25 to 30 ns > 19 ns bunch spacing; gap required | [booster_1973/03_p098-122 p. 117] [booster_rookie_book/02_p047-086 p. 63] |
| upgrade ceiling | more than 2 MW to LBNF requires replacing the Booster; Booster and Recycler cannot be extended to 2.4 MW | [pip2_cdr/01_ch1-2.1_goals_linac p. 8] [eldred_valishev_rcs p. 3] |

PD2 answered these points for its replacement ring with: 4 x 6 in good field region, no transition ($\gamma_t = 13.8$), $\beta_x \le 15.1$ m, $\beta_y \le 20.3$ m, $D \le 2.5$ m, 5 in RF aperture, zero-dispersion straights for RF, a perforated liner, and AC correctors strong through the whole cycle [protondriver2_2002/01_ch01-03_layout_optics p. 12-13]. Details on `reference_lattices.md`.

## Consequences for the Booster replacement

Requirement numbers from `master_prompt.txt`.

1. Circumference 474.2 m. Keep $h = 84$: then $f_{RF}$ runs 44.705 to 52.81 MHz for 0.8 to 8 GeV and stays matched to the MI (52.813 MHz, $h = 588$) and to the Recycler batch structure (81 to 82 bunches, 3-bucket gap) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 57] [booster_rookie_book/01_p001-046 p. 34] [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 64]. Note (not in source): the 1.18 frequency ratio is much smaller than today's 1.39, so existing ferrite-tuned cavities need less tuning range.
2. Peak dipole field. Not this page's subject. For reference, the existing extraction septum runs 8.8 kG over 60 in and the injection C-dipole and chicane dipoles must stay below 4 kG because of H- Lorentz stripping [booster_1973/03_p098-122 p. 120] [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 57].
3. Stable Twiss. Not this page's subject. Present tunes 6.7 / 6.8 [booster_1973/01_p001-053 p. 10]. The present injection painting assumes $\beta_x \approx 6$ m and $\beta_y \approx 20$ m at the foil [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60].
4. Spacing between components. Items with known lengths: RF cavity 2.35 m flange to flange [bar_rf_booster_tunnel p. 5]; ORBUMP chicane dipole 0.69 m flange to flange for 0.5585 m magnetic length (0.133 m for coil ends and flanges) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56]; foil changer 0.30 m; absorber 0.5 m; corrector package 0.6 m; vacuum bypass and valve 0.45 m; ion pumps 0.2 m; painting dipole 0.2 m; diagnostics 0.25 m [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56]; BPM stripline 6 in [booster_rookie_book/02_p047-086 p. 74]; extraction kicker 4 x 44 in, septum 60 in [booster_1973/03_p098-122 p. 119-120]; the 1973 magnets leave 0.5 m between F and D for pump connections [booster_1973/01_p001-053 p. 10]. Every straight of the present ring carries a BPM and a corrector package [booster_rookie_book/02_p047-086 p. 48] [booster_rookie_book/02_p047-086 p. 76].
5. 0.8 to 8 GeV. The PIP-II specification (Table 2.13) is the performance a replacement must at least meet: 6.5e12 extracted at 20 Hz, 16 mm mrad 95 % normalized, 0.1 eV s (97 %), 8.2 ns, 12.2 MeV, Laslett tune shift at most 0.17, injection 0.55 ms / 292 turns, injection efficiency 98 %, acceleration efficiency 97 % [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52].
6. No transition crossing. A transition-free ring removes: the 12 gamma-t quadrupoles in the even short straights [booster_rookie_book/02_p047-086 p. 47], the RF phase jump and its timing, the Q-jump, the tuning of $\eta'$ through the sextupole flip [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 72-75], the 250 kV induced-voltage problem and the doubling of the longitudinal emittance [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 74-76]. Note (not in source): it must keep $\gamma_t > 9.53$ (or imaginary) over the cycle, against 5.45 today. The CDR says the 1.2 MV is used mainly for transition control [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 73]; without transition the RF voltage is set by the 738 kV/turn acceleration plus bucket area. The sources give no RF program for a transition-free 474.2 m ring at 20 Hz and 0.8 GeV (PD2 at 15 Hz, 0.6 GeV: about 1 MV with 20 cavities [protondriver2_2002/03_ch05_technical_systems p. 57], see `rf_acceleration_and_ramp.md`).
7. RF real estate for 20 Hz. Reference point: 22 Booster cavities, 2.35 m each, 51.7 m in total, two per long straight in 11 long straights, give about 1.2 MV (about 54.5 kV each) [bar_rf_booster_tunnel p. 5] [bar_rf_booster_tunnel p. 16]. Note (not in source): 738 kV/turn needs at least 14 cavities at 54.5 kV with $\phi_s = 90^\circ$; with $\sin\phi_s \approx 0.7$ about 1.05 MV, 20 cavities; the PIP-II 1.2 MV with one cavity off needs 22 to 23. A 3.25 in bore cavity exists (6 available) [bar_rf_booster_tunnel p. 5-6]; a 5 in bore prototype reached 55 kV [protondriver2_2002/03_ch05_technical_systems p. 58]. Note (not in source): two cavities need about 4.7 m plus flanges and pumps, so a straight of about 5.7 to 6 m holds two cavities, as today. Cavities in dispersion-free straights avoid the "RF in dispersive regions" problem named by PD2 [protondriver2_2002/01_ch01-03_layout_optics p. 12]. RF equipment galleries and anode supplies exist above the east half of the ring (RF in about P13 to P24) [booster_rookie_book/01_p001-046 p. 30] [bar_rf_booster_tunnel p. 9].
8. Injection straight of at least 8 m. The present 5.68 m straight is completely filled by the 800 MeV chicane, foil and absorber, and gives about 4 MGy/yr on the next magnet; 6.54 m (with shortened gradient magnets) brings this to 0.12 MGy/yr but residual dose is still 10 to 100 mSv/hr [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56] [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178-179]. An 8 m or longer straight is consistent with these findings. The PIP-II transfer line arrives at Long 11 from the south-west, vertically, with the C-dipole above the upstream ring magnet [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 46] [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 55] [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 57]; a replacement in the same tunnel should place its injection straight where the PIP-II line arrives, or the line must be changed.
9. Tunnel fit and aisle. The RF cavity with PA and tuners is about 1.3 m tall and about 0.8 m wide (read from figure, approx.) [bar_rf_booster_tunnel p. 5]; the magnets sit against the inner wall with utilities behind [booster_1973/01_p001-053 p. 6]; extraction to MI-8 leaves at Long 3 with the beam rising out of the septum, and the dump line at Long 13 [booster_rookie_book/02_p047-086 p. 67]. Full treatment on `booster_tunnel_and_footprint.md`.
10. Peak beta. Extraction prefers large $\beta_y$ at kicker and septum ($\sqrt{\beta_k\beta_s} \approx 21$ m with 1.1 mrad and 93 degrees today) [booster_1973/03_p098-122 p. 117]; the septum placed at maximum $\beta_y$ costs acceptance [booster_1973/03_p098-122 p. 118]. The present maxima are $\beta_x = 33.7$ m, $\beta_y = 20.5$ m, $D = 3.2$ m [booster_rookie_book/01_p001-046 p. 3]. Note (not in source): a replacement with smaller peak beta needs either a larger extraction kick or a local beta bump at the extraction straights. In the long straights the 1973 designers made beam width and height nearly equal to suit the round 2.25 in RF and kicker apertures [booster_1973/01_p001-053 p. 13]; a new lattice must keep the beam inside the RF bore (57 mm or 82.6 mm) at the RF straights.

Fixed external interfaces for a replacement in the same tunnel: injection line from the PIP-II linac to Long 11 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54]; extraction to the MI-8 line at Long 3 (kicker one straight upstream) [booster_rookie_book/02_p047-086 p. 63]; the 8 GeV dump line at Long 13 [booster_rookie_book/02_p047-086 p. 67]; the RF galleries over the east half [booster_rookie_book/01_p001-046 p. 30].

## Open points and gaps in the references

- No source gives the lengths of the devices in the 1998 long straights (correctors, sextupoles, octupoles, dampers, diagnostics, extraction doglegs, BEX bumps) or of the 1998 injection girder; the Device Appendix drawings are schematic [booster_rookie_book/02_p047-086 p. 79-83].
- The exact long straights of the 22 present cavities are not given in text; the 2020 map is a slide with approximate pointers [bar_rf_booster_tunnel p. 9]. The present use of L6, L18, L20 and of the collimators, notcher and absorber is shown only on that map.
- The sources disagree on: $\gamma_t$ (5.446, 5.45, 5.47, 5.4783); long-straight length (6 m nominal, about 5.7 m, 5.6804 m flange to flange); short straight (1.2 m, about 0.9 m); cavity length (2.4 m, 7 ft 9 in, 2.35 m, 2.25 m); cavity shunt impedance (50 k$\Omega$ at 44.7 MHz from [bar_rf_booster_tunnel p. 5] versus about 63 k$\Omega$ from the PIP-II measurement figure); dispersion in the long straight (1.2 m, 1.84 m, 2.18 m); kicker-to-septum phase (93 versus 102 degrees) and displacement (23, 25, 30 mm); the injection RF frequency in the Rookie Book (37.77, 37.86, 37.9 MHz); F and D vertical apertures (swapped in [protondriver2_2002/01_ch01-03_layout_optics p. 12]).
- Not covered: the RF program and voltage needed for a transition-free ring of this circumference at 0.8 GeV and 20 Hz; the second-harmonic RF system planned under PIP (only its phase tolerance is given) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 67]; the perpendicular-biased cavity commissioned around 2020 (only "half the length" is stated) [eldred_valishev_rcs p. 17]; the notcher hardware; the present collimation system layout (see `collimation_and_beam_loss.md`); kicker and septum hardware after 1998.
- The PIP-II injection alternative lengthens the straight by shortening gradient magnets; the source does not say how the lattice is restored [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 179]. The CDR does not say where the L11 devices (vertical damper in 1998, notcher area in 2020) go.
- The 1998 Rookie Book and PD2 give the 400 MeV injection turn number as 5 to 6 practical, 18 possible, and "nominally 11" [booster_rookie_book/01_p001-046 p. 13] [protondriver2_2002/04_ch06-12_loss_injection_civil p. 99-101]; the sources do not reconcile them.
- Booster operating history numbers (repetition rate actually achieved, intensities) differ between review papers (7.5 Hz, 0.45e13 [tang_ring_design p. 3]; 2.5 Hz [protondriver2_2002/01_ch01-03_layout_optics p. 18]; 15 Hz [pip2_cdr/01_ch1-2.1_goals_linac p. 6]) because they describe different years.
