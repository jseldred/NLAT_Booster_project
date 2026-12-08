---
topic: booster_tunnel_and_footprint
scope: The Booster tunnel that the new ring must fit (cross section, beam position, ring geometry, services, aisle), transverse sizes of magnets and cavities from all references, how far the new orbit may depart from the present one, and tunnel layouts of other machines as practice examples.
sources: [bar_rf_booster_tunnel, booster_1973/01_p001-053, booster_1973/02_p054-097, booster_1973/03_p098-122, booster_rookie_book/01_p001-046, booster_rookie_book/02_p047-086, protondriver2_2002/01_ch01-03_layout_optics, protondriver2_2002/03_ch05_technical_systems, protondriver2_2002/04_ch06-12_loss_injection_civil, protondriver2_2002/06_ch17-21_mi_magnets_systems, jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction, jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies, jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport, jparc_tdr/10_sec3.3_mr_components, jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout, jparc_tdr/13_ch10b_parameter_list, nagaitsev_lebdev_rcs, eldred_valishev_rcs, chou_rcs, pip2_cdr/01_ch1-2.1_goals_linac, pip2_cdr/02_sec2.2-2.3_transport_booster_modifications, pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems, wei_ring_design/01_p001-028, main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking, main_injector_1994/02_sec2.4_beamlines_transfers, main_injector_1994/04_ch3.1a_magnets, main_injector_1994/05_ch3.1b_magnets, main_injector_1994/06_ch3.1c_magnets, main_injector_1994/08_ch3.4-3.5_rf_extraction, main_injector_1994/10_ch3.9_utilities_abort, main_injector_1994/11_ch4_civil_enclosure_drawings, main_injector_1994/12_appendix_lattice_files]
updated: 2026-12-08
---

# Booster tunnel and footprint

## What this page covers

This page collects what the references say about the space that a replacement ring must fit: the existing Fermilab Booster tunnel. It serves requirement 1 (circumference 474.2 m, here as a geometric constraint) and requirement 9 ("The machine should fit within the 10' wide Booster tunnel, and the installed components should leave aisle space to bring in/out components") of `master_prompt.txt`.

Contents:

1. Tunnel cross section: width, height, wall and roof, with the disagreement between 10 ft and 12 ft width given source by source (including the Main Injector civil drawings AS-9/AS-16, which show the existing Booster enclosure as 10'-0" x 8'-0" inside).
2. Position of the present beam in the tunnel, and the transverse room inward and outward of it.
3. Ring geometry: circumference, average radius, the planform of the present orbit, and how far a new orbit (24-fold circle-like, racetrack, triangle) can depart from the present beam line. The arithmetic is in `Note (not in source):` lines.
4. What occupies the tunnel today: girders, services on the walls, the content of each long straight, beam lines that enter and leave, galleries.
5. One table of transverse outer dimensions (width, height, weight) of every magnet and RF cavity described in any source page, with the aisle each would leave if centred on the present beam axis.
6. Aisle and transport practice in the references, including the Fermilab Main Injector 10 ft x 8 ft enclosure (the only reference layout of a ring in a tunnel of the same size), and tunnel layouts of other machines (J-PARC RCS and main ring, Proton Driver II) as examples.
7. A step-by-step procedure, with a dimensioned template and worked examples, for laying out a cross-section of the new ring in the 10 ft tunnel with an aisle (Section 6).

Neighbouring topic pages (other agents write them; refer to them by file name):

- `existing_booster_lattice_and_magnets.md`: the present lattice element by element, the combined-function magnets, the resonant power system.
- `existing_booster_rf_injection_extraction.md`: present RF cavities in operation, injection and extraction hardware, what occupies each long straight in operation, PIP-II modifications.
- `magnets_rapid_cycling.md`: magnet design (fields, gaps, laminations, coils). This page only takes their outer dimensions.
- `vacuum_chambers_and_component_spacing.md`: longitudinal spacing (flanges, bellows, BPMs, pumps). This page only notes longitudinal numbers that bear on the tunnel.
- `rf_acceleration_and_ramp.md`: RF voltage and the straight-section length the RF needs.
- `injection_straight_and_h_minus_injection.md`, `extraction_and_downstream_requirements.md`: injection and extraction layouts.
- `collimation_and_beam_loss.md`: shielding and loss limits (this page gives only the shielding cover of the tunnel).
- `reference_lattices.md`, `machine_parameter_survey.md`: the reference lattices and machine parameters.

## Conventions and notation

- Lengths are given as printed (feet-inches for the Booster civil drawings, mm for J-PARC, m elsewhere) and converted to metres with 1 ft = 0.3048 m, 1 in = 25.4 mm.
- "Inner wall" is the tunnel wall on the side of the ring centre, "outer wall" the wall away from it. Radial offsets of an orbit are positive outward (away from the ring centre).
- $C$ = circumference of the design orbit; $R_0 = C/2\pi$ = average radius. For $C$ = 474.2 m, $R_0$ = 75.471 m.
- "Long N" (LN) and "Short N" are the Booster names for the 6 m long straight and the 1.2 m short straight of period N, one of each per period [booster_rookie_book/01_p001-046 p. 15, p. 16]. P1 to P24 are period labels on ring maps.
- Width $w$ is the horizontal outer dimension of an element perpendicular to the beam, height $h$ the vertical outer dimension.
- The source pages mark values read from figures as approximate; this page keeps the marking "(read from figure, approx.)". Lines that start with `Note (not in source):` are arithmetic or checks added here; they are not statements of any reference.
- Origin tags: `[<source slug> p. N]`, N = PDF page (slide number for `bar_rf_booster_tunnel`).

## Short answers for the designer

1. Tunnel width. The sources disagree. 10 ft (3.048 m): `master_prompt.txt`, [booster_1973/01_p001-053 p. 5], [booster_rookie_book/01_p001-046 p. 3], and, as civil drawings, five cross-sections of the EXISTING Booster ring enclosure (sections F, H, J, K, M of drawing AS-16, near the Booster extraction to the Main Injector) that print 10'-0" wide x 8'-0" high inside, 12'-0" outside [main_injector_1994/11_ch4_civil_enclosure_drawings p. 569]. 12'-0" clear (3.658 m): both civil cross-section drawings reproduced in [bar_rf_booster_tunnel p. 9] (sections near P6/P7 and P14/P15). No source explains the difference; the two drawing sets show different places on the ring, so a width that varies along the ring is possible but not stated (Section 1.1). Note (not in source): four of five sources, including one civil drawing set, give 10 ft; design to 10 ft. A layout that fits 10 ft also fits 12 ft; the reverse is not true.
2. Tunnel height. 8 ft (2.438 m) [booster_1973/01_p001-053 p. 5], [booster_rookie_book/01_p001-046 p. 3], "8'-0" CLR" in Section B of [bar_rf_booster_tunnel p. 9], and 8'-0" clear at the centre in all five existing-enclosure sections of AS-16 [main_injector_1994/11_ch4_civil_enclosure_drawings p. 569]; 10'-6" clear (3.200 m) in BAR Section C, which also carries the note "8'-0" THRU STA 11 ONLY" [bar_rf_booster_tunnel p. 9]. Both upper corners are chamfered (BAR Section C: 3'-0" horizontal by 2'-1 1/4" vertical; Section B: 2'-6" horizontal) [bar_rf_booster_tunnel p. 9]; [booster_1973/01_p001-053 p. 9] and AS-16 also draw chamfered (haunched) upper corners, AS-16 without dimensions [main_injector_1994/11_ch4_civil_enclosure_drawings p. 569].
3. Present beam position. Height: the Main Injector handbook prints the 8 GeV beam at the Booster connection at elevation 726.552 ft and the Booster enclosure floor at 722'-6", i.e. 4.052 ft (1.235 m) above the floor [main_injector_1994/11_ch4_civil_enclosure_drawings p. 459, p. 562, p. 569]; PIP-II gives the Booster beam at 726.48 ft (3.98 ft above that floor) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 46]; the BAR drawing marks a point 4 ft above the floor [bar_rf_booster_tunnel p. 9]. Across the tunnel: the BAR point is 2.5 ft (0.762 m) from the left (inner) wall; the source page identifies it, without confirmation from the slide, as the present beam axis [bar_rf_booster_tunnel p. 9]. The 1973 enclosure sketch gives a magnet centre about 2.7 ft (0.82 m) from the inner wall and about 3.6 ft (1.10 m) above the floor (read from figure, approx.) [booster_1973/01_p001-053 p. 9]. The Main Injector drawings do not give the Booster beam position across the tunnel [main_injector_1994/11_ch4_civil_enclosure_drawings p. 569].
4. The magnets stand against the inner wall, with the utility distribution (cable tray, magnet bus, cooling water, forevacuum line) on the inner wall behind them; the free aisle is on the outer side, about 6 ft wide in the 1973 sketch (read from figure, approx.) [booster_1973/01_p001-053 p. 6, p. 9]. The Main Injector, in a 10'-0" x 8'-0" enclosure of the same size, uses the mirror arrangement: magnets against the OUTER wall, beam 2'-3" (0.686 m) from it and 2'-3" (26.8 in nominal) above the floor, all LCW headers, bus and secondary manifolds on that wall above and beside the magnets, two 18 in x 4 in cable trays at the ceiling, and the rest of the width (about 7'-9" from beam to inner wall) as the aisle for a 7'-0" high magnet-moving vehicle [main_injector_1994/11_ch4_civil_enclosure_drawings p. 451, p. 560], [main_injector_1994/10_ch3.9_utilities_abort p. 403, p. 404, p. 419].
5. Note (not in source): with the beam axis 0.762 m from the inner wall, the room from the beam axis to the inner wall is 0.762 m, and to the outer wall 2.286 m (10 ft tunnel) or 2.896 m (12 ft tunnel). Above the beam: 1.219 m to an 8 ft ceiling, 1.981 m to a 10'-6" ceiling; below the beam: 1.219 m to the floor.
6. Ring: $C$ = 474.2 m, average radius 75.47 m, 24 identical periods of 19.75845 m, no superperiod [booster_1973/01_p001-053 p. 7, p. 10, p. 14], [bar_rf_booster_tunnel p. 11]. The bends are only in the 96 curved combined-function magnets; the straights between them (6 m, 1.2 m, 2 x 0.5 m per period) are straight [booster_1973/01_p001-053 p. 10, p. 14, p. 22]. Note (not in source): a survey of the 1970 lattice gives an orbit radius from $R_0 - 0.125$ m (centre of each long straight) to $R_0 + 0.056$ m (inside the F magnets), a radial swing of 0.18 m.
7. Note (not in source): with $C$ fixed at 474.2 m, the average radius of any new orbit is fixed. A uniform outward shift $d$ of a convex orbit adds $2\pi d$ to the circumference (6.28 m per metre of shift). The BAR proposal shows this: a ring concentric with the Booster and 1.797 m outward has $C$ = 485.49 m [bar_rf_booster_tunnel p. 9, p. 11]. So a new 474.2 m orbit cannot lie entirely outside or entirely inside the present one; it departs from it only through its shape.
8. Note (not in source): for a ring of $N$ identical straights of length $L$ joined by arcs of constant radius (fixed $C$), the orbit runs from $R_0 + (L/2)[\cot(\pi/N) - N/\pi]$ at straight centres to $R_0 + (L/2)[\csc(\pi/N) - N/\pi]$ at arc centres, a swing of $(L/2)\tan(\pi/2N)$. For $N = 24$ and $L$ = 6, 8, 10, 12, 15 m the swing is 0.20, 0.26, 0.33, 0.39, 0.49 m. A racetrack ($N = 2$) with the Proton Driver II straights ($L$ = 75.44 m) would run from 24.0 m inside to 13.7 m outside $R_0$. Racetrack and triangle shapes with long straights cannot fit a 3 to 3.7 m wide tunnel; a 24-fold (or 12-fold with short straights) circle-like ring can.
9. None of the replacement rings in the references is designed for the Booster tunnel. Proton Driver II (474.2 m, racetrack) is in a new 16 ft x 9 ft enclosure at a new site [protondriver2_2002/04_ch06-12_loss_injection_civil p. 126], [protondriver2_2002/01_ch01-03_layout_optics p. 14, p. 17]; the Eldred-Valishev RCS (600 m) [eldred_valishev_rcs p. 6] and the Nagaitsev-Lebedev RCS (553.2 m, racetrack) [nagaitsev_lebdev_rcs p. 2, p. 3] are on new sites; Chou's triangular lattice is shaped to fit the Debuncher enclosure (505 m) [chou_rcs p. 1]. Chou's paper is the only reference whose lattice is shaped to fit an existing enclosure, and it does so by keeping that enclosure's circumference and shape.
10. Present magnets: 13 in x 18 in (0.330 m high x 0.457 m wide) cross section, 10 ft (3.048 m) long, about 5 tons [booster_1973/01_p001-053 p. 22, p. 32], [booster_rookie_book/01_p001-046 p. 20]. Present RF cavity: 2.35 m flange to flange, about 0.8 m wide across the side tuners and about 1.3 m from tuner bottom to amplifier top (read from figure, approx.), power amplifier mounted on top [bar_rf_booster_tunnel p. 5], [booster_1973/02_p054-097 p. 75, p. 89].
11. Note (not in source): centred on the present beam axis, an element of width $w$ leaves an aisle of $2.286 - w/2$ m (10 ft) or $2.896 - w/2$ m (12 ft) and a gap of $0.762 - w/2$ m to the inner wall. The present magnet leaves 2.06 m (6.75 ft) aisle in 10 ft. The Main Injector ring dipole (22.000 in wide x 32.000 in high, 0.559 x 0.813 m [main_injector_1994/04_ch3.1a_magnets p. 139]) would leave 2.01 m. Proton Driver II dipoles (1.27 m wide) leave 1.65 m; J-PARC RCS dipoles (1.53 m) leave 1.52 m and touch the inner wall; J-PARC RCS items with duct or tank (2.0 to 2.5 m wide) do not fit at the present axis position.
12. No source gives a minimum aisle width or the transport vehicle for the Booster tunnel. Examples in the references: in the Main Injector 10 ft enclosure a 7'-0" high magnet-moving vehicle runs in the aisle beside 22 in wide dipoles; Note (not in source): that aisle is 10'-0" - 2'-3" - 11" = 6'-10" (2.08 m) from magnet face to inner wall (the handbook does not dimension it) [main_injector_1994/11_ch4_civil_enclosure_drawings p. 560], [main_injector_1994/04_ch3.1a_magnets p. 139]; its temporary drop hatch over the aisle is 7'-0" wide [main_injector_1994/11_ch4_civil_enclosure_drawings p. 460]; the rebuilt F0 enclosure keeps "a minimum 6'-6" floor width" on its Tevatron side [main_injector_1994/11_ch4_civil_enclosure_drawings p. 467]; about 6 ft free aisle in the 1973 Booster sketch (read from figure, approx.) [booster_1973/01_p001-053 p. 9]; a transport aisle "with a magnet on a cart" of about 7 ft in the 16 ft Proton Driver II tunnel (scaled from drawing, approx.) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 131]; a 2.7 m wide x 2.8 m high transport space for objects up to 2.5 m x 2.4 m x 5.0 m in the J-PARC RCS [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 603, p. 606]; 4 ft aisles in the Proton Driver II linac tunnel recommendation [protondriver2_2002/04_ch06-12_loss_injection_civil p. 127].
13. Today the tunnel holds, besides the beam line: girders with the choke, capacitor bank and ion pump of each magnet cell under the magnets [booster_1973/01_p001-053 p. 20, p. 31], [booster_rookie_book/01_p001-046 p. 16]; LCW supply and return headers along the tunnel wall all around the ring, entering at Long 6 and leaving at Long 20 [booster_rookie_book/02_p047-086 p. 56]; the 400 MeV line (in the Booster enclosure from the chute to the injection girder) [booster_rookie_book/01_p001-046 p. 7-11]; extraction lines rising out of Long 3 (MI-8) and Long 13 (dump) [booster_rookie_book/02_p047-086 p. 63, p. 67].
14. Fixed tie points of the site: present injection at Long 1 (400 MeV line entering near P23/P24), PIP-II injection moved to Long 11 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54]; extraction kickers in Long 2 and Long 12, septa in Long 3 (to MI-8) and Long 13 (to the dump) [booster_rookie_book/02_p047-086 p. 63-65]; RF in nine long straights from L14 to L24 in 1998 [booster_rookie_book/02_p047-086 p. 82], 22 cavities in 11 pairs from about P13/P14 to P24 in 2020 [bar_rf_booster_tunnel p. 9]; equipment galleries above and inside the tunnel over the RF, injection and extraction regions [booster_1973/01_p001-053 p. 6].
15. The present straights are shorter than their lattice lengths: the long straight is about 5.7 m and the short straight about 0.9 m between magnets [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 53]; the flange-to-flange length of a long straight is 5.6804 m [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54, p. 56], against 6 m and 1.2 m in the lattice model [booster_1973/01_p001-053 p. 10, p. 14].
16. Equipment kept out of the tunnel today: RF modulators, low-level RF, tuner bias supplies and controls in the galleries; RF anode supplies (25 kV in 1973, 30 kV in 1998) and ring magnet power supplies in outdoor utility yards [booster_1973/01_p001-053 p. 6], [booster_1973/02_p054-097 p. 73], [booster_rookie_book/01_p001-046 p. 22, p. 30]; kicker pulse-forming networks in the gallery [booster_rookie_book/02_p047-086 p. 65]. In the tunnel: RF power amplifiers and ferrite tuners on the cavities, chokes and capacitor banks in the girders [booster_rookie_book/01_p001-046 p. 30], [booster_1973/01_p001-053 p. 20]. J-PARC puts all resonant chokes outdoors [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 439] and all cables and water in a separate sub-tunnel [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 602].
17. Present tunnel depth and shielding: 15 ft of earth [booster_1973/01_p001-053 p. 5], [booster_rookie_book/01_p001-046 p. 3]; at the south-west Booster building the Main Injector drawings print 13'-6" from the enclosure ceiling to the building floor (El. 744'-0") and a 3'-6" thick, 18'-0" wide dense concrete slab directly over the enclosure (top El. 735'-3") [main_injector_1994/11_ch4_civil_enclosure_drawings p. 562, p. 569]; "tunnel not deep enough (13.5 ft), office buildings on top" is listed by Proton Driver II as a fundamental problem of the present Booster for higher intensity [protondriver2_2002/01_ch01-03_layout_optics p. 12]. For comparison the Main Injector enclosure has 24'-6" earth equivalent for unlimited occupancy [main_injector_1994/11_ch4_civil_enclosure_drawings p. 454].
18. Vertical room. Note (not in source): in an 8 ft section an element centred at beam height can have a half-height up to 1.219 m above the beam before reaching the flat ceiling, less under the chamfers near the walls (Section B chamfer runs from about 6.2 ft at the wall (read from figure, approx.) up to 8 ft at 2'-6" from the wall, i.e. at the present beam axis).
19. A ring geometry that departs from the present beam line by more than a few tenths of a metre moves the beam relative to fixed items: the survey monuments (24, at the long straight centres, anchored to the wall) [booster_1973/01_p001-053 p. 27], the gallery penetrations, the transfer lines. Note (not in source): MAD-X `SURVEY` gives the orbit planform needed to compare a new lattice with the present one (method, not from the references).
20. The beam's radial position in the tunnel is pinned by the circumference. Note (not in source): with $C$ = 474.2 m the average orbit radius is fixed (item 7), so the beam stays on average where it is now, about 0.76 m from the inner wall, with only local excursions of a few tenths of a metre (item 8). The Main Injector layout with magnets against the outer wall (item 4) is therefore not available; the only arrangement compatible with the fixed circumference is the present one, magnets near the inner wall and aisle on the outer side. The beam height (about 1.22 to 1.235 m) is pinned by the transfer lines: the 8 GeV line leaves at El. 726.552 ft [main_injector_1994/11_ch4_civil_enclosure_drawings p. 459] and the PIP-II line arrives at 726.48 ft [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 46].
21. Cross-section template for the 10 ft tunnel (Note (not in source), details and worked examples in Section 6): from the inner wall, (a) service zone 0 to $0.762 - w/2$ m, (b) magnet of width $w$ centred 0.762 m from the inner wall, (c) aisle from $0.762 + w/2$ m to 3.048 m, width $2.286 - w/2$ m; vertically, beam at 1.22 m, magnet from $1.22 - h/2$ to $1.22 + h/2$ m, flat ceiling 2.438 m, chamfers in the upper corners; cable trays at the ceiling over the aisle as in the Main Injector, where 4 in deep trays sit in the 1 ft between a 7'-0" vehicle and the 8'-0" ceiling [main_injector_1994/11_ch4_civil_enclosure_drawings p. 560], [main_injector_1994/10_ch3.9_utilities_abort p. 419].
22. Service sizes from the Main Injector (the Booster sources give none except the 3 in and 2 in vacuum lines): main LCW headers 6 in and 4 in stainless, 2 in secondary manifolds per cell, dipole bus 1 in x 4 in copper on the wall, quad pipe bus 2-1/8 in OD, two cable trays 18 in x 4 in, utility outlets 3'-6" above the floor, LCW supply and return 5'-10" and 6'-10" above the floor on the wall; ceilings raised 1 ft locally where header expansion joints cross the trays, "without blocking the normal tunnel clearance for the magnet moving vehicle" [main_injector_1994/10_ch3.9_utilities_abort p. 403, p. 406, p. 416, p. 419], [main_injector_1994/11_ch4_civil_enclosure_drawings p. 560].
23. Tie point at extraction: the 8 GeV line starts at site coordinates X 99511.39, Y 99309.84 ft, with the Booster ring centre at X 99727.04, Y 99430.64 ft [main_injector_1994/11_ch4_civil_enclosure_drawings p. 562]. Note (not in source): that point is 247.18 ft = 75.34 m from the ring centre, which agrees with the 75.347 m radius of the long-straight centres of the present orbit (Section 2.2). Extraction is vertical from Long 3: septum upward 2.77 deg, a 5 ft EPB dipole levels the beam 0.50 m above Booster elevation, then a 10 ft EPB bends 6.54 deg horizontally "away from the enclosure wall" [main_injector_1994/02_sec2.4_beamlines_transfers p. 50]; EPB dipoles were chosen for "the tight geometry of the existing Booster enclosure" [main_injector_1994/06_ch3.1c_magnets p. 213].

## 1. Tunnel cross section

### 1.1 What each source says

| source | width | height | other | origin |
|---|---|---|---|---|
| `master_prompt.txt` | 10 ft ("10' wide Booster tunnel") | not given | aisle space required | requirement 9 |
| NAL Booster report, 1973 | 10 ft | 8 ft | concrete; 15 ft earth shielding; same level as the main ring tunnel | [booster_1973/01_p001-053 p. 5] |
| 1973 enclosure sketch (Fig. A-2) | drawn with 10 ft interior (scale taken from it) | not printed | rectangular, chamfered upper corners; floor elevation printed but unreadable | [booster_1973/01_p001-053 p. 9] |
| Booster Rookie Book, 1998 | 10 ft | 8 ft | concrete; 15 ft earth | [booster_rookie_book/01_p001-046 p. 3] |
| BAR slides, Section B (civil drawing) | 12'-0" CLR | 8'-0" CLR | walls and roof 1'-4", floor slab 1'-6" CLR, chamfer 2'-6" horizontal | [bar_rf_booster_tunnel p. 9] |
| BAR slides, Section C (civil drawing) | 12'-0" CLR | 10'-6" CLR; note "8'-0" THRU STA 11 ONLY" | walls and roof 1'-4", floor 1'-6", chamfer 3'-0" x 2'-1 1/4" | [bar_rf_booster_tunnel p. 9] |
| Main Injector TDH, drawing AS-16 sections J, K, M (civil drawing, existing Booster ring enclosure near the 8 GeV line connection) | 10'-0" inside | 8'-0" inside (at centre) | inverted U on a base slab, haunched (chamfered) upper inside corners, haunch not dimensioned; floor El. 722'-6"; 13'-6" from ceiling to F.F. 744'-0" | [main_injector_1994/11_ch4_civil_enclosure_drawings p. 569] |
| Main Injector TDH, AS-16 section F | 12'-0" outside (existing Booster ring enclosure) | 8'-0" | Note (not in source) of the source page: walls therefore about 1'-0" (0.30 m) thick | [main_injector_1994/11_ch4_civil_enclosure_drawings p. 569] |
| Main Injector TDH, AS-16 sections G, H | width not printed for the ring enclosure (G: 10'-2" between the walls of the AP-4 beam enclosure and the ring enclosure, as dimensioned) | 8'-0" | floor El. 722'-6" | [main_injector_1994/11_ch4_civil_enclosure_drawings p. 569] |
| Main Injector TDH, AS-9 (plan and long section of the Booster connection) | not given | 8'-0" clear in the Booster-level segment | existing Booster enclosure F.F. El. 722'-6"; 3'-6" dense concrete over it, top El. 735'-3" | [main_injector_1994/11_ch4_civil_enclosure_drawings p. 562] |
| Proton Driver II | not given | "tunnel not deep enough (13.5 ft)" (depth, not height) | office buildings on top | [protondriver2_2002/01_ch01-03_layout_optics p. 12] |
| PIP-II CDR, MARS model of the Booster injection absorber | not given | floor and ceiling concrete at about -1.3 to -1.5 m and +1.4 to +1.6 m from the beam, clear height about 2.8 m (read from figure, approx.) | magnets with 10 cm marble on top and on the aisle side | [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178] |

Note (not in source): 10 ft = 3.048 m, 12 ft = 3.658 m, 8 ft = 2.438 m, 10'-6" = 3.200 m. The 0.61 m difference in width is 20 % of the 10 ft value. The PIP-II MARS geometry (about 2.8 m clear height, approx.) lies between the 8 ft and 10'-6" drawings; it is a radiation model read from a figure, not a civil drawing.

The disagreement is recorded in `index.md` ("Known problems"). The sources give no reason for it.

Evidence on each side:

| width | sources | kind of evidence | where on the ring |
|---|---|---|---|
| 10 ft | `master_prompt.txt`; NAL Booster report 1973 [booster_1973/01_p001-053 p. 5]; Rookie Book 1998 [booster_rookie_book/01_p001-046 p. 3]; 1973 Fig. A-2 drawn with 10 ft (scale taken from it) [booster_1973/01_p001-053 p. 9] | text statements | whole ring (generic) |
| 10'-0" inside, 12'-0" outside | Main Injector TDH, drawing AS-16, five sections F, H, J, K, M of the existing Booster ring enclosure [main_injector_1994/11_ch4_civil_enclosure_drawings p. 569] | civil construction drawings (bid-set era, 1992 to 1994), dimensions printed, read from a 350 dpi scan | the south-west part of the ring where the 8 GeV line to the Main Injector leaves (extraction from Long 3; the MI-8 line leaves near P2/P3 [booster_rookie_book/01_p001-046 p. 5]) |
| 12'-0" CLR | BAR slides, civil drawings Section B and Section C [bar_rf_booster_tunnel p. 9] | civil drawings (sheet references PS-7, PS-8, PS-9), dimensions printed, with BAR annotations | Section B placed next to a letter that also marks the ring map near P6/P7; Section C linked near P14/P15 (reading of shape positions) |

Note (not in source), reading of the evidence:

- The 10 ft value now has a civil drawing behind it; before the Main Injector pages were added, only the 12 ft value did. Four independent sources give 10 ft, one gives 12 ft.
- The two drawing sets show different places on the ring (south-west near Long 3 against P6/P7 and P14/P15). A width that differs from place to place would reconcile them, but no source says so.
- The two drawing sets also disagree on the wall: AS-16 implies about 1'-0" walls (12'-0" outside minus 10'-0" inside) [main_injector_1994/11_ch4_civil_enclosure_drawings p. 569]; the BAR drawings print 1'-4" walls and roof [bar_rf_booster_tunnel p. 9]. So the BAR "12'-0"" is not the outside width of a 10'-0" enclosure with BAR walls (that would be 12'-8"); reading the BAR "12'-0" CLR" as a mislabelled outside width does not work.
- The BAR Section C is also taller (10'-6") and is placed in the RF region; it may show a locally enlarged section. BAR Section B (8'-0" high, 12'-0" wide) has the same height as everywhere else, so the height does not explain its width.
- The 8 GeV enclosure built next to the Booster is 11'-0" x 8'-0" at the connection [main_injector_1994/11_ch4_civil_enclosure_drawings p. 459, p. 569]; this is a new enclosure, not the ring enclosure, and is not evidence for either value.

The design consequence used on this page: design to 10 ft (3.048 m), the value with the broader support and the one in `master_prompt.txt`; report the margin against 12 ft as well, because the BAR drawings have not been explained away.

### 1.2 The BAR civil drawings in detail

Two civil drawings of the concrete enclosure, "SCALE 1/2" = 1'-0"", "symmetrical about" the vertical centre line, with rebar callouts; blue annotations were added for the BAR [bar_rf_booster_tunnel p. 9].

| quantity | Section C | Section B |
|---|---|---|
| clear width | 12'-0" CLR (3.658 m) | 12'-0" CLR (3.658 m) |
| clear height | 10'-6" CLR (3.200 m); also "8'-0" THRU STA 11 ONLY" | 8'-0" CLR (2.438 m) |
| vertical wall height (floor to start of ceiling chamfer) | 8'-4 3/4" (2.559 m) | 6'-x", inch digits hidden; about 6.2 ft (1.89 m) (read from figure, approx.) |
| ceiling chamfer, vertical | 2'-1 1/4" (0.641 m) | not readable; about 1.8 ft (0.55 m) by difference (approx.) |
| ceiling chamfer, horizontal | 3'-0" (0.914 m) | 2'-6" (0.762 m) |
| wall thickness | 1'-4" (0.406 m) | 1'-4" |
| roof thickness | 1'-4" | 1'-4" |
| floor slab | 1'-6" (0.457 m) | 1'-6" CLR |
| other | 4" x 2" deep trough in the floor along the left wall; 2" x 4" keyway; 4" step at the right base | same |
| sheet references | PS-9, PS-8 | PS-7 |
| where on the ring | connected by a line to the ring map near P14/P15 (reading of shape positions) | placed next to a letter "A" that also marks the ring map near P6/P7 |

All from [bar_rf_booster_tunnel p. 9]; metric conversions are on the source page.

Blue annotations, identical on both sections [bar_rf_booster_tunnel p. 9]:

- a vertical dashed line 2.5 ft from the inside face of the left wall;
- a red circle on that line, 4 ft above the floor, at the upper right corner of a dashed rectangle 2.5 ft wide and 4 ft high that sits on the floor against the left wall;
- a box "BAR 1'x1'" with a beam-pipe ellipse, 5.895 ft horizontally from the red circle; read from the figure (approx.), its centre is about 6.4 ft above the floor, 8.4 ft from the left wall and 3.6 ft from the right wall; its right edge about 3.1 ft from the right wall.

The slide does not label the red circle or the rectangle. The source page identifies them (not confirmed by the slide) as the present Booster beam axis (2.5 ft from the wall, 4 ft above the floor) and an envelope of existing equipment against the wall [bar_rf_booster_tunnel p. 9].

Note (not in source): 5.895 ft = 1.797 m = $485.49/2\pi - 474.2/2\pi$ = 77.268 - 75.471 m, the difference of the BAR and Booster average radii. So the BAR beam is drawn concentric with the Booster, 1.797 m radially outward of the red circle; this supports the readings that the right side of the drawing is radially outward, the left wall is the inner wall, and the red circle is the Booster beam axis. It agrees with the 1973 statement that the magnets are against the inner wall [booster_1973/01_p001-053 p. 6].

Note (not in source): the BAR box centre at about 6.4 ft above the floor is about 2.4 ft (0.73 m) above the present beam. In an 8 ft section the top of the 1 ft box (6.9 ft) is about 1.1 ft below the ceiling. The BAR authors therefore treat the upper outer part of the cross section (above and outward of the present magnets) as free space.

Note (not in source): Section C (the taller section) is linked near P14/P15, inside the RF region (cavities from about P13/P14 to P24 on the same slide). The slide does not say whether the tunnel is 10'-6" high along the RF straights or only at one station; "8'-0" THRU STA 11 ONLY" is not explained.

### 1.3 The Main Injector drawings of the existing Booster enclosure (AS-9, AS-16)

The Fermilab Main Injector Technical Design Handbook (1994-1995) contains the civil drawings for the 8 GeV transfer enclosure that connects the existing Booster enclosure to the Main Injector. Two of them show the existing Booster ring enclosure [main_injector_1994/11_ch4_civil_enclosure_drawings p. 562, p. 569].

AS-9, "8 GeV Beamline Sht. 1", Booster connection (plan 1/16" = 1'-0", sections 1/8" = 1'-0") [main_injector_1994/11_ch4_civil_enclosure_drawings p. 562]:

- Plan: the existing Booster ring enclosure, finished floor El. 722'-6", curves past the Southwest Booster office building (F.F. El. 744'-0"). Existing dense concrete over the Booster enclosure 3'-6" thick, top El. 735'-3". An existing concrete arched pipe (cooling pond return, 58 in x 36 in) crosses over. "Booster magnet supports" are marked near the extraction point. The existing AP-4 beam enclosure (with a beam dump) leaves the ring tangentially; 80 ft of it was demolished.
- Start of the 8 GeV line ("injection point" on the drawing): X = 99511.38859, Y = 99309.84165 ft (site grid), STA 2486.3888. Centre of the Booster ring: X = 99727.04, Y = 99430.64 ft (also on AS-1 as X 99727.04000, Y 99430.64400 [main_injector_1994/11_ch4_civil_enclosure_drawings p. 554]).
- New 8 GeV enclosure near the Booster: F.F. El. 722'-6", beamline El. 726.552, then F.F. 720'-6".
- Long section: 8'-0" clear in the upper (Booster-level) segment; cover 13'-0" and 13'-6" to grade; steel layers 2'-0" and 3'-6"; beam centre El. 726.552.

Note (not in source), from the source page: distance from the Booster centre to the 8 GeV line start = $\sqrt{215.651^2 + 120.802^2}$ = 247.18 ft = 75.34 m. Note (not in source): this agrees with the radius 75.347 m of the long-straight centres of the 1970 design orbit (Section 2.2), consistent with the extraction point lying near the centre of a long straight (Long 3). The source page instead compares with 75.47 m and suggests rounding; the long-straight radius is the closer match.

AS-16, "8 GeV Sections Sht. 2", Booster connection cross-sections (scale 1/8" = 1'-0"; all read by the source page from a 350 dpi scan, dimensions printed on the drawing) [main_injector_1994/11_ch4_civil_enclosure_drawings p. 569]:

| section | structure | inside width x height | floor El. | cover / shielding as printed |
|---|---|---|---|---|
| F | new CIP 8 GeV enclosure (outside 13'-0") next to the EXISTING Booster ring enclosure; ring enclosure 12'-0" outside | 8'-0" high | 722'-6" | berm 32'-6", top El. 748'-0"; steel 22'-8"; arc 17'-6" (typ.) |
| G | existing Booster beam enclosure (AP-4 with beam dump) next to the existing ring enclosure | 10'-2" between the enclosure walls (as dimensioned); 9'-2" to roof; ring enclosure 8'-0" | 722'-6" | steel 19'-3"; existing steel 6'-0" kept; arcs 16'-0" R and 16'-4" R |
| H | existing Booster ring enclosure | 8'-0" high | 722'-6" | 13'-6" from ceiling to F.F. 744'-0"; steel 22'-3"; existing 6'-0" replaced; arcs 16'-0" R and 17'-6" R |
| J | existing Booster ring enclosure | 10'-0" x 8'-0" | 722'-6" | 13'-6" ceiling to F.F. 744'-0"; steel 14'-9"; existing 8'-0" replaced; arcs 16'-0" R and 17'-6" R |
| K | existing Booster ring enclosure | 10'-0" x 8'-0" | 722'-6" | 13'-6"; existing dense concrete removed; steel 20'-0"; existing arched pipe; 2'-0" between the two arc centres |
| M | existing Booster ring enclosure under the SW Booster building stairwell | 10'-0" x 8'-0" | 722'-6" | 13'-6" ceiling to F.F. 744'-0"; existing dense concrete slab 18'-0" wide x 3'-6" thick, 8'-0" from enclosure centreline to one edge |

Shape (sections F, H, J, K, M): inverted U on a base slab, with sloped haunches cutting the two upper inside corners ("an octagon-topped box"), 10'-0" clear width, 8'-0" clear height at the centre, 12'-0" outside width (section F). The haunch size is not dimensioned. The arcs labelled 16'-0" R and 17'-6" R are centred near the inside corners of the enclosure roof; the drawing does not state their purpose (the source page reads them as shielding-radius checks) [main_injector_1994/11_ch4_civil_enclosure_drawings p. 569].

What these drawings do not give: the beam position across the Booster tunnel, the magnet outline, the services inside the Booster enclosure, and the haunch dimensions. The source page notes that the in-tunnel transverse placement would have to come from Booster drawings, which the Main Injector pages do not contain [main_injector_1994/11_ch4_civil_enclosure_drawings, relevance section]. The only in-tunnel item shown is "Booster magnet supports" near the extraction point on the AS-9 plan [main_injector_1994/11_ch4_civil_enclosure_drawings p. 562].

Note (not in source): metric, 10'-0" = 3.048 m, 8'-0" = 2.438 m, 12'-0" = 3.658 m, 13'-6" = 4.115 m, 3'-6" = 1.067 m. Ceiling El. 722.5 + 8.0 = 730.5 ft; with an about 1 ft roof the top of the roof is about 731.5 ft; the dense concrete slab, 3.5 ft thick with top at 735.25 ft, has its bottom at 731.75 ft, so it sits about on the roof. 744.0 - 730.5 = 13.5 ft, matching the printed 13'-6".

### 1.4 The Main Injector enclosure: a ring in a 10 ft x 8 ft tunnel

The Main Injector (8 to 150 GeV, 3319 m, slow cycling) is the only reference machine in a ring enclosure of the same inside size as the Booster tunnel. Its layout is given in Fig. 3.9-1 [main_injector_1994/10_ch3.9_utilities_abort p. 404] and in drawing AS-7 Section A [main_injector_1994/11_ch4_civil_enclosure_drawings p. 560], with the text [main_injector_1994/11_ch4_civil_enclosure_drawings p. 451, p. 456], [main_injector_1994/10_ch3.9_utilities_abort p. 403, p. 416, p. 419].

Structure: precast reinforced inverted-U units on a cast-in-place base slab; 10'-0" inside, 12'-2" outside, 1'-1" walls and roof; units about 7 ft long (5'-10 1/4" to 7'-6"), up to 18.3 tons; the enclosure is a chain of straight units that follows the polygonal beam path [main_injector_1994/11_ch4_civil_enclosure_drawings p. 451-452, p. 561].

Cross-section, dimensions from the floor and from the walls (looking along the beam; "outer" = away from the ring centre):

| item | position | origin |
|---|---|---|
| inside width x height | 10'-0" x 8'-0" (3.048 x 2.438 m) | [main_injector_1994/10_ch3.9_utilities_abort p. 404], [main_injector_1994/11_ch4_civil_enclosure_drawings p. 451, p. 560] |
| beam (magnet centre) to inside face of the OUTER wall | 2'-3" nominal (0.686 m) | [main_injector_1994/10_ch3.9_utilities_abort p. 404], [main_injector_1994/11_ch4_civil_enclosure_drawings p. 451, p. 560, p. 571] |
| beam height above floor | 26.8 in nominal (Fig. 3.9-1); 2'-3" in the text; 2.224 ft from the elevations 715.724 - 713.5 | [main_injector_1994/10_ch3.9_utilities_abort p. 404], [main_injector_1994/11_ch4_civil_enclosure_drawings p. 451] |
| magnet support | dipole on a three-leg adjustable stand (Fig. 3.9-1); on two pedestal stands (AS-7) | [main_injector_1994/10_ch3.9_utilities_abort p. 404], [main_injector_1994/11_ch4_civil_enclosure_drawings p. 560] |
| ion pump | on top of the magnet | [main_injector_1994/10_ch3.9_utilities_abort p. 404] |
| utility outlets (120 V / 208 V) | outer wall, 3'-6" above floor | [main_injector_1994/11_ch4_civil_enclosure_drawings p. 560] |
| dipole bus (1 in x 4 in copper, on insulating fibreglass supports with alignment adjustment) | vertical bus bar on the outer wall at beam height | [main_injector_1994/10_ch3.9_utilities_abort p. 404, p. 416] |
| secondary LCW header (2 in manifold per hydraulic cell) | outer wall above the magnet | [main_injector_1994/10_ch3.9_utilities_abort p. 403, p. 404] |
| LCW supply / return | outer wall, 5'-10" / 6'-10" above floor (AS-7); main headers (6 in and 4 in stainless) as two large pipes in the top outer corner (Fig. 3.9-1) | [main_injector_1994/11_ch4_civil_enclosure_drawings p. 560], [main_injector_1994/10_ch3.9_utilities_abort p. 404, p. 406] |
| quad bus (2-1/8 in OD copper pipe, carries water and current) | next to the LCW headers, two levels | [main_injector_1994/10_ch3.9_utilities_abort p. 404, p. 416], [main_injector_1994/11_ch4_civil_enclosure_drawings p. 560] |
| cable trays | 2 x 18 in wide x 4 in deep, hung from the ceiling near the centre / over the aisle; conduit also in the top inner corner | [main_injector_1994/10_ch3.9_utilities_abort p. 404, p. 419], [main_injector_1994/11_ch4_civil_enclosure_drawings p. 560] |
| lighting, welding outlet | fluorescent fixture and welding outlet at the inner wall-ceiling corner | [main_injector_1994/11_ch4_civil_enclosure_drawings p. 560] |
| embedded channel inserts for services | 7'-6" o.c. max (ring), 8'-0" o.c. max (8 GeV line) | [main_injector_1994/11_ch4_civil_enclosure_drawings p. 456, p. 560, p. 567] |
| aisle | the inner side of the tunnel; "All FMI components and utilities are grouped at the outside wall of the tunnel, leaving most of the enclosure space for servicing"; "All magnet connections are accessible from the inner side" | [main_injector_1994/10_ch3.9_utilities_abort p. 403] |
| magnet-moving vehicle | drawn in the aisle, 7'-0" high, forks toward the magnet | [main_injector_1994/11_ch4_civil_enclosure_drawings p. 560] |
| ceiling raised | 1 ft higher at each utility entrance and half-way between, so that header expansion joints cross over the cable trays "without blocking the normal tunnel clearance for the magnet moving vehicle" | [main_injector_1994/10_ch3.9_utilities_abort p. 416] |
| utility alcoves | 9'-0" high, nominally 16'-0" long, 14'-0" deep beyond the inner wall, at each service building and midway between; sumps, transformers, LCW expansion loops, penetrations, dehumidifiers | [main_injector_1994/11_ch4_civil_enclosure_drawings p. 451, p. 571] |

Magnets in that enclosure: ring dipole 22.000 in wide x 32.000 in high (0.559 x 0.813 m), 6.096 m or 4.064 m long, 17000 or 12000 kg, curved [main_injector_1994/04_ch3.1a_magnets p. 139, p. 142]; ring quadrupoles 4082 to 5852 kg, no printed outer dimensions [main_injector_1994/05_ch3.1b_magnets p. 187].

Note (not in source), dimensions derived for the Main Injector cross-section (the enclosure drawings do not dimension the dipole width or the aisle, according to the source page [main_injector_1994/11_ch4_civil_enclosure_drawings, caveats]; the dipole width is taken from the magnet drawing Fig. 3.1-1 [main_injector_1994/04_ch3.1a_magnets p. 139]):

- beam to inner wall: 10'-0" - 2'-3" = 7'-9" (2.362 m);
- dipole occupies 1'-4" to 3'-2" from the outer wall (0.406 to 0.965 m), gap dipole-to-outer-wall 1'-4" (0.406 m) for the wall-mounted bus and manifold;
- aisle from dipole face to inner wall: 7'-9" - 11" = 6'-10" (2.083 m);
- dipole vertically (if centred on the beam): 26.8 - 16 = 10.8 in to 42.8 in above the floor (0.274 to 1.087 m); LCW supply at 5'-10" (1.778 m) and return at 6'-10" (2.083 m) are above the dipole top;
- between a 7'-0" vehicle and the 8'-0" ceiling: 1'-0" (0.305 m), where the 4 in deep cable trays hang.

Comparison with the present Booster (Note (not in source)): the Booster puts the magnets on the INNER side (beam about 0.76 m from the inner wall) and its services on the inner wall behind the magnets [booster_1973/01_p001-053 p. 6, p. 9]; the Main Injector puts the beam 0.686 m from the OUTER wall and its services on that wall. Both leave about 2.0 to 2.1 m of aisle on the other side. The Main Injector beam is low (0.68 m above the floor), which leaves 1.35 m of wall above a 0.81 m high dipole for headers; the Booster beam is high (1.22 to 1.235 m), which leaves the space BELOW the magnet (the girder, holding choke, capacitors and ion pump [booster_1973/01_p001-053 p. 31]) and less wall above it.

Other Fermilab enclosures in the same drawings (for comparison):

- Main Injector P150 enclosure: 10'-0" x 10'-0", P150 magnet on a stand with centre 2'-3" from the outer wall, P120 magnet on a frame above it [main_injector_1994/11_ch4_civil_enclosure_drawings p. 560].
- Existing Tevatron/Main Ring enclosure: circular hoop, 5'-0" inside radius, crown 8'-0" above the floor (El. 722'-6"), Main Ring beam 3'-0" above the floor, Main Ring magnet centre 3'-0" from the hoop centreline on the wall side [main_injector_1994/11_ch4_civil_enclosure_drawings p. 560]. The Main Ring/Tevatron tunnel floor is at 722'-6", the same elevation as the Booster floor [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 20].
- Main Injector MI-60 RF enclosure: widened to 15'-0" x 9'-0" over about 460 ft; cavity with power amplifier on top; 9'-0" from the inner wall to the cavity line and 6'-0" from it to the outer wall (as printed); a person drawn in the aisle (7'-0") [main_injector_1994/11_ch4_civil_enclosure_drawings p. 452, p. 560].
- 8 GeV line enclosure: 10'-0" x 8'-0" (same as the ring), beam 2'-3" from the wall; at the Booster connection 11'-0" x 8'-0", floor 720'-6", 2'-0" below the Booster floor [main_injector_1994/11_ch4_civil_enclosure_drawings p. 458-459, p. 567, p. 569].
- MI-40 abort region: MI beam 7'-9" from the inner wall, abort beamline 7'-0" from the outer wall, base slab stepped [main_injector_1994/11_ch4_civil_enclosure_drawings p. 557]. Branch points needed widened enclosures (8 GeV injection 17' to 26', abort 16' to 25', 150 GeV extraction up to 22' to 31') [main_injector_1994/11_ch4_civil_enclosure_drawings p. 452-453].

### 1.5 The 1973 enclosure sketch (Fig. A-2)

[booster_1973/01_p001-053 p. 9], a schematic, no scale (dimensions scaled by the source page from the 10 ft interior width):

- The equipment gallery is on the surface on the ring-inside side, the shielding berm on the outside; a sloped penetration runs from the gallery floor down to the inner upper corner of the enclosure.
- Enclosure rectangular with chamfered upper corners.
- On the inner wall, top to bottom: CABLE TRAY, MAGNET BUS, COOLING WATER (several pipes), FOREVAC.
- MAGNET near the inner wall, on a BOX BEAM (the girder).
- Read from figure (approx.): magnet centre about 2.7 ft (0.82 m) from the inner wall and about 2.2 ft inward of the enclosure centre line; magnet centre about 3.6 ft (1.10 m) above the floor; free aisle on the outer side about 6 ft (1.83 m) wide.

Note (not in source): with an 18 in wide magnet centred 2.7 ft from the inner wall, the gap between the magnet and the inner wall is 2.7 - 0.75 = 1.95 ft (0.59 m) and the aisle is 10 - 2.7 - 0.75 = 6.55 ft (2.0 m), consistent with the "about 6 ft" read from the sketch. The utilities listed above sit in the 0.6 m between magnet and inner wall, above and beside the girder; their thicknesses are not given.

### 1.6 Beam position in the tunnel: comparison

| source | beam (or magnet centre) to inner wall | beam height above floor | notes |
|---|---|---|---|
| BAR drawing, red circle (identification of the source page) | 2.5 ft (0.762 m) | 4 ft (1.219 m) | both sections [bar_rf_booster_tunnel p. 9] |
| 1973 Fig. A-2 (schematic) | about 2.7 ft (0.82 m) (approx.) | about 3.6 ft (1.10 m) (approx.) | magnet centre [booster_1973/01_p001-053 p. 9] |
| PIP-II elevations | not given | Booster beam at 726.48 ft (221.431 m) above sea level, same as the SC linac beam [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 46] | Note (not in source): with Booster floor El. 722'-6" (printed on AS-9/AS-16 [main_injector_1994/11_ch4_civil_enclosure_drawings p. 562, p. 569]; also read from a Proton Driver II figure [protondriver2_2002/04_ch06-12_loss_injection_civil p. 130]), beam height 3.98 ft (1.213 m) |
| Main Injector TDH, 8 GeV line at the Booster | not given | 8 GeV beam centre El. 726.552 ft at the Booster (AS-1: 726.58202); Booster floor 722'-6"; 4.052 ft (1.235 m) above the floor (the source page's arithmetic) | [main_injector_1994/11_ch4_civil_enclosure_drawings p. 459, p. 554, p. 562]; the line is levelled 0.50 m above Booster elevation after the extraction septum [main_injector_1994/02_sec2.4_beamlines_transfers p. 50], so "Booster elevation" is the reference level of the line |
| PIP-II MARS model | not given | floor concrete at about 1.3 to 1.5 m below beam (read from figure, approx.) | [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178] |

Note (not in source): the four numbers that can be compared (4 ft BAR, 3.98 ft PIP-II, 4.052 ft and 4.082 ft from the Main Injector text and AS-1, about 3.6 ft from a sketch) agree within 0.10 ft (3 cm) apart from the sketch. The beam height is now supported by printed elevations of two independent documents. This page uses 0.762 m from the inner wall and 1.219 m (4 ft; 1.21 to 1.24 m by the elevations) above the floor as the present beam position. The horizontal position (0.762 m from the inner wall) still rests only on the BAR red circle, whose identification is not stated on the slide, and on the 1973 sketch (about 0.82 m, approx.); the Main Injector drawings do not give it.

### 1.7 Transverse and vertical budget around the present axis

Note (not in source), arithmetic with the beam axis 0.762 m from the inner wall and 1.219 m above the floor:

| quantity | 10 ft tunnel | 12 ft tunnel |
|---|---|---|
| beam axis to inner wall | 0.762 m | 0.762 m |
| beam axis to outer wall | 2.286 m | 2.896 m |
| aisle beside an element of width $w$ centred on the beam | $2.286 - w/2$ | $2.896 - w/2$ |
| gap between element and inner wall | $0.762 - w/2$ | $0.762 - w/2$ |
| largest $w$ that does not touch the inner wall | 1.524 m | 1.524 m |
| aisle beside the present 0.457 m wide magnet | 2.058 m (6.75 ft) | 2.667 m (8.75 ft) |
| largest centred $w$ that leaves a 1.5 m aisle | 1.572 m (limited to 1.524 m by the inner wall) | 2.792 m (limited to 1.524 m by the inner wall) |
| largest centred $w$ that leaves a 1.0 m aisle | 2.572 m (limited to 1.524 m) | 3.792 m (limited to 1.524 m) |

| quantity | Section B (8 ft) | Section C (10'-6") |
|---|---|---|
| beam to flat ceiling | 1.219 m | 1.981 m |
| beam to floor | 1.219 m | 1.219 m |
| ceiling height at the inner wall (start of chamfer) | about 1.89 m (approx.) | 2.559 m |
| horizontal extent of the inner chamfer from the wall | 0.762 m (reaches the present beam axis) | 0.914 m |

Note (not in source): the utilities on the inner wall (Section 3.2) take part of the 0.762 m inner space; the present magnets leave 0.533 m for them. If a new design keeps the utilities where they are, the usable inner half-width of a new element is less than 0.762 m by the depth of the cable tray, bus and pipes, which the Booster sources do not give. The Main Injector sizes give a scale (Section 1.4): 6 in and 4 in LCW headers, 2 in secondary manifolds, 1 in x 4 in dipole bus, 2-1/8 in OD quad bus, 18 in x 4 in cable trays; in the Main Injector the wall-side gap between dipole and wall is about 0.41 m (16 in), so a similar service set needs roughly 0.4 m between magnet and wall, which with the present axis allows a magnet up to about $2 \times (0.762 - 0.41) = 0.70$ m wide if the services stay beside the magnet. If the beam axis is moved outward by $\delta$, the inner room grows by $\delta$ and the aisle shrinks by $\delta$; this also moves the beam away from all fixed tie points (Section 2.5).

### 1.8 Depth, cover and buildings above

- 15 ft of earth shielding; the booster tunnel is at the same level as the main ring tunnel; an 8 GeV beam dump below the floor of the connecting tunnel [booster_1973/01_p001-053 p. 5].
- The linac tunnel is 13.5 ft higher than the booster tunnel; the 200 MeV beam came down through a 2.5 x 3 ft duct [booster_1973/01_p001-053 p. 5, p. 6], through "a narrow duct 40 ft long" [booster_1973/03_p098-122 p. 98]; in 1998 the 400 MeV line bends the beam vertically by 15 ft through a "chute" with a 13 deg angle [booster_rookie_book/01_p001-046 p. 3, p. 7, p. 8].
- Elevations (Fig. 10.2, read from figure, approx.): average grade EL 742'-0"; existing linac floor EL 736'-0"; Booster floor EL 722'-6"; Booster buildings 13'-0" tall on top of the Booster; Booster cover labelled "VARIES"; Main Injector and 8 GeV transport floor EL 713'-6" with 24'-6" cover and a 9'-0" enclosure [protondriver2_2002/04_ch06-12_loss_injection_civil p. 130].
- Main Injector drawings of the Booster connection (printed): existing Booster enclosure floor El. 722'-6"; 13'-6" from the enclosure ceiling to F.F. 744'-0" of the SW Booster building (sections H, J, M); existing dense concrete slab 3'-6" thick, 18'-0" wide, top El. 735'-3", directly over the enclosure; grade El. 744'-9" over the new 8 GeV enclosure at Well Pond Road; the Booster connection needed "significant steel shielding" because the 8 GeV enclosure is shallow there to match the Booster elevation, and portions of the existing Booster enclosure were reinforced or straddled to carry the added shielding weight; part of the SW Booster Lab building was underpinned [main_injector_1994/11_ch4_civil_enclosure_drawings p. 460, p. 562, p. 569]. Main Injector shielding standard for comparison: 24'-6" earth equivalent for unlimited occupancy, 25'-0" in extraction regions, 26'-0" to buildings; 1 ft of steel = 2.89 ft of earth [main_injector_1994/11_ch4_civil_enclosure_drawings p. 454].
- The Main Ring/Tevatron tunnel floor is at 722'-6", the Main Injector floor at 713'-6" [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 20]; the 8 GeV line descends from the Booster to the Main Injector elevation (10'-9") [main_injector_1994/02_sec2.4_beamlines_transfers p. 50-51].
- PIP-II: SC linac floor 722.215 ft (220.131 m), linac beam 1.300 m above the linac floor, at the same elevation as the Booster beam [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 46].
- Proton Driver II lists among the "fundamental problems" of the present Booster: "Tunnel not deep enough (13.5 ft), office buildings on top; surface radiation from losses is a concern" [protondriver2_2002/01_ch01-03_layout_optics p. 12]; its ES&H chapter states that the new enclosure "removes the shielding problem of the present Booster with occupied buildings adjacent" [protondriver2_2002/04_ch06-12_loss_injection_civil p. 137-138].

Note (not in source): 736'-0" - 722'-6" = 13.5 ft, consistent with "13.5 ft higher". Grade 742'-0" minus floor 722'-6" is 19.5 ft; minus the 8 ft clear height and the 1'-4" roof this leaves about 10 ft of cover at average grade, against the 15 ft quoted in 1973 and 1998 (the berm and "VARIES" cover are not specified; the numbers are approximate). At the SW Booster building the printed value is 13'-6" from ceiling to building floor (plus the 3'-6" dense concrete inside that depth), which matches the "13.5 ft" of Proton Driver II [protondriver2_2002/01_ch01-03_layout_optics p. 12]; Note (not in source): 744.0 - (722.5 + 8.0) = 13.5 ft. So the cover varies around the ring between about 10 ft (approx.) and 15 ft (stated), with 13.5 ft printed at the south-west building. Shielding requirements belong to `collimation_and_beam_loss.md`; for this page the point is that the cover of the existing tunnel is fixed.

## 2. Ring geometry

### 2.1 Circumference, radius, periods

| quantity | value | origin |
|---|---|---|
| average radius | 75.47 m (Table A-1); 75.5 m (text) | [booster_1973/01_p001-053 p. 7, p. 3] |
| period length (SYNCH lattice listing, 1970) | 19.75845 m; 24 identical periods, no superperiod | [booster_1973/01_p001-053 p. 10, p. 14] |
| circumference | 474.2 m; radius 75.47 m | [bar_rf_booster_tunnel p. 10, p. 11] |
| cell length | 19.76 m | [booster_rookie_book/01_p001-046 p. 3, p. 15] |
| circumference as printed | "2π x 74.47 meters" | [booster_rookie_book/01_p001-046 p. 3] |
| approximate diameter | 150 m | [booster_rookie_book/01_p001-046 p. 3] |
| circumference | 474.2 m ("same as present Booster") for Proton Driver II | [protondriver2_2002/01_ch01-03_layout_optics p. 7, p. 19] |

Note (not in source): 24 x 19.75845 = 474.203 m; $2\pi \times 75.47$ = 474.19 m; 24 x 19.76 = 474.24 m. "2π x 74.47" = 467.9 m is inconsistent with all others and with the RF frequencies; the source page shows it is most likely a misprint of 75.47 [booster_rookie_book/01_p001-046 p. 3].

Elements of one period (start at mid-F straight), from the 1970 lattice [booster_1973/01_p001-053 p. 14]: 0.6 m drift, F magnet 2.889612 m, 0.5 m drift, D magnet 2.889612 m, 6.0 m drift (long straight), D, 0.5 m, F, 0.6 m drift. Bends per magnet in this model: F 0.070742 rad, D 0.060157 rad; $48(\theta_F + \theta_D) = 2\pi$. Bending radii at 8 GeV: model 40.847 m (F) and 48.034 m (D); measured 41.211 m and 48.488 m with effective lengths 2.917 m and 2.916 m [booster_1973/01_p001-053 p. 14, p. 15]. Physical magnet length 10 ft = 3.048 m [booster_1973/01_p001-053 p. 22]. The full lattice is in `existing_booster_lattice_and_magnets.md`.

The magnets are curved: about 4400 laminations "stacked on the mean radius of curvature of the beam path" [booster_1973/01_p001-053 p. 22]; "the two magnets of a girder are curved ('relative curvature')" [booster_rookie_book/01_p001-046 p. 16].

Note (not in source): sagitta $L^2/8\rho$ of the magnets: F 2.8896$^2$/(8 x 40.847) = 0.026 m; D 0.022 m. Because the magnets are curved, the beam follows the magnet centre line; this sagitta matters for a replacement with straight (rectangular) dipoles (see `magnets_rapid_cycling.md`): J-PARC states the rule "curve long dipoles along the orbit when the sagitta $L^2/8\rho$ is comparable to the good-field width" [jparc_tdr/10_sec3.3_mr_components p. 524], and Nagaitsev-Lebedev curve the vacuum chamber because the dipole sagitta (1.7 cm) is comparable to the aperture [nagaitsev_lebdev_rcs p. 10].

### 2.2 Survey: monuments and the planform of the present orbit

- 24 vertical monuments, one at the centre of each long straight, anchored to the wall, with optical tooling scales [booster_1973/01_p001-053 p. 27].
- 24 radial monuments, one at each long straight centre, "forming a 24-sided regular polygon"; vertex angles set to ±1 arcsec, side lengths to ±0.005 in [booster_1973/01_p001-053 p. 27-28].
- Girders are aligned from a sight line between two wall monuments [booster_1973/01_p001-053 p. 29]. After beam-based realignment the closed orbit deviated 2.0 mm (radial) and 1.6 mm (vertical) rms from the magnet centres [booster_1973/01_p001-053 p. 29].

Note (not in source), planform of the 1970 design orbit. Integrating the element list above (sector bends, straight drifts) for 24 periods closes the ring to $2\pi$ within $2\times10^{-6}$ and gives, about the ring centre, with $R_0$ = 75.4717 m:

| position in the period | $s$ (m) | $r - R_0$ (m) |
|---|---|---|
| mid-F (short straight centre) | 0.000 | +0.051 |
| F magnet entrance | 0.600 | +0.053 |
| maximum (inside F magnet) | about 1 to 2 | +0.056 |
| F exit / start of F-D gap | 3.490 | +0.029 |
| D entrance | 3.990 | +0.018 |
| D exit = long straight start | 6.879 | -0.065 |
| long straight centre | 9.879 | -0.125 |
| long straight end | 12.879 | -0.065 |

So the present orbit is a near-circle with a 0.18 m radial swing, 24 times around the ring; it is 0.125 m inside $R_0$ at each long straight centre. Note (not in source): the long-straight centres lie on a circle of radius 75.347 m; the 24-gon through them has a side of $2 \times 75.347 \times \sin(7.5°)$ = 19.670 m, against a path length of 19.758 m per period.

Note (not in source): the 1973 and 1998 sources do not say whether the tunnel walls follow a circle or are built of straight segments. The J-PARC main ring tunnel is built of straight segments ("Straight Tunnel Section (8°)", read from low-resolution drawings) [jparc_tdr/13_ch10b_parameter_list p. 797-808], and its inner wall is partly straight where the beam approaches the wall [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 608]. The Main Injector enclosure is likewise a chain of straight precast units about 7 ft long; the placing schedules give the offset from the unit reference line to the beam work point, 2'-3" at the quadrupoles and up to 3'-5 1/4" mid-cell in a 113'-5" cell with dipoles, i.e. the beam moves 1'-2 1/4" (0.36 m) within the straight-walled enclosure [main_injector_1994/11_ch4_civil_enclosure_drawings p. 561]. For the Booster, the AS-9 plan (1/16" = 1'-0") draws the existing ring enclosure as a curve past the SW Booster building [main_injector_1994/11_ch4_civil_enclosure_drawings p. 562]; the source page concludes that the Booster enclosure curves continuously in plan, but at that scale a polygon of 19.7 m sides cannot be told from a curve (Note (not in source): the sagitta of a 19.67 m chord at 75.3 m radius is $19.67^2/(8 \times 75.3)$ = 0.64 m, about 0.13 in at 1/16" = 1'-0", which would be visible on a sharp drawing). The planform of the walls and their radial position relative to the monuments remain unstated in the references.

### 2.3 How far a new orbit can depart from the present beam line

Statements in the sources:

- BAR: "Exact location of the BAR Ring comes from Lattice constraints"; the BAR is drawn concentric with and slightly outside the Booster on the ring map [bar_rf_booster_tunnel p. 9]; BAR circumference 485.49 m, radius 77.27 m, against 474.2 m and 75.47 m [bar_rf_booster_tunnel p. 11]. The 1.797 m radial offset fits in the 12 ft drawing at 8.4 ft from the inner wall (read from figure, approx.) [bar_rf_booster_tunnel p. 9].
- J-PARC main ring: the arc tunnel "is built on the mean arc radius of about 194 m, but the beam centre orbit is bent in the bending magnets with radius about 89.4 m and straight elsewhere, so it swings outward in the bend-filled parts and inward at the straight missing-bend sections; amplitude 0.2 to 0.3 m on one side (from CAD)"; wall to mean arc radius 1.75 m on the inner side and 3.25 m on the outer side; "the convex inner wall is partly replaced by straight wall sections where the beam line approaches the wall" [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 608].
- Proton Driver II chose a racetrack because "a triangle (preferred in PD1) was hard to design in PD2 with enough usable straight-section space"; it is built in a new enclosure [protondriver2_2002/01_ch01-03_layout_optics p. 11, p. 14]. Chou kept the triangular shape and the 505 m circumference because the ring had to fit the Debuncher enclosure [chou_rcs p. 1].
- Eldred-Valishev: "The site location inside the Tevatron ring does not significantly constrain the size or shape of the RCS" (new site) [eldred_valishev_rcs p. 6].
- No source states an allowed radial deviation from the present Booster orbit.

Note (not in source), constraint from the fixed circumference. For a convex closed orbit, the parallel curve at outward distance $d$ has circumference $C + 2\pi d$. With $C$ fixed at 474.2 m the new orbit cannot be a uniformly shifted copy of the present one: 1 m outward costs 6.28 m of circumference (the BAR, 1.797 m outward, has 11.29 m more). A 474.2 m orbit must cross the present orbit; its departure is set by its shape (where the bending is concentrated and how long the straights are), not by its size.

Note (not in source), rounded regular polygon. Take $N$ identical straights of length $L$, joined by $N$ arcs of constant radius $R_a$ that each turn $2\pi/N$, with $C = NL + 2\pi R_a$ fixed. The arc centres sit on a regular $N$-gon of side $L$. Measured from the ring centre:

$$r_{min} = \frac{L}{2\tan(\pi/N)} + R_a \quad\text{(straight centres)},\qquad r_{max} = \frac{L}{2\sin(\pi/N)} + R_a \quad\text{(arc centres)},$$

$$r_{min} - R_0 = \frac{L}{2}\left[\cot\frac{\pi}{N} - \frac{N}{\pi}\right] \approx -\frac{\pi L}{6N},\qquad r_{max} - R_0 = \frac{L}{2}\left[\csc\frac{\pi}{N} - \frac{N}{\pi}\right] \approx +\frac{\pi L}{12N},$$

$$\text{swing} = r_{max} - r_{min} = \frac{L}{2}\tan\frac{\pi}{2N}.$$

The approximations hold for $N \ge 6$. Two thirds of the swing is inward of $R_0$, one third outward. Real arcs contain quadrupoles and drifts, which add smaller swings of the same kind (the present Booster has $N$ = 24, $L$ = 6 m plus 1.2 m and 2 x 0.5 m straights per period; the formula with $L$ = 6 m gives -0.131/+0.066 m against the exact -0.125/+0.056 m above).

Note (not in source), numbers for $C$ = 474.2 m ($R_0$ = 75.471 m), radial offsets in m:

| $N$ | $L$ (m) | $R_a$ (m) | $r_{min}-R_0$ | $r_{max}-R_0$ | swing |
|---|---|---|---|---|---|
| 24 | 6 | 52.55 | -0.131 | +0.066 | 0.197 |
| 24 | 8 | 44.91 | -0.175 | +0.087 | 0.262 |
| 24 | 10 | 37.27 | -0.218 | +0.109 | 0.328 |
| 24 | 12 | 29.64 | -0.262 | +0.131 | 0.393 |
| 24 | 15 | 18.18 | -0.328 | +0.164 | 0.492 |
| 12 | 8 | 60.19 | -0.351 | +0.176 | 0.527 |
| 12 | 12 | 52.55 | -0.526 | +0.264 | 0.790 |
| 12 | 20 | 37.27 | -0.877 | +0.440 | 1.317 |
| 8 | 10 | 62.74 | -0.661 | +0.333 | 0.995 |
| 8 | 20 | 50.01 | -1.323 | +0.666 | 1.989 |
| 6 | 10 | 65.92 | -0.889 | +0.451 | 1.340 |
| 6 | 20 | 56.37 | -1.778 | +0.901 | 2.679 |
| 4 | 10 | 69.11 | -1.366 | +0.705 | 2.071 |
| 4 | 20 | 62.74 | -2.732 | +1.410 | 4.142 |
| 3 (triangle) | 10 | 70.70 | -1.888 | +0.999 | 2.887 |
| 3 (triangle) | 30 | 61.15 | -5.664 | +2.997 | 8.660 |
| 2 (racetrack) | 10 | 72.29 | -3.183 | +1.817 | 5.000 |
| 2 (racetrack) | 75.44 (PD2 straights) | 51.46 | -24.013 | +13.707 | 37.720 |

Note (not in source), largest straight length $L_{max} = 2W/\tan(\pi/2N)$ for a given allowed swing $W$:

| $N$ | $W$ = 0.25 m | 0.5 m | 1.0 m | 1.5 m |
|---|---|---|---|---|
| 24 | 7.6 m | 15.3 m | 30.5 m | 45.8 m |
| 12 | 3.8 m | 7.6 m | 15.2 m | 22.8 m |
| 8 | 2.5 m | 5.0 m | 10.1 m | 15.1 m |
| 6 | 1.9 m | 3.7 m | 7.5 m | 11.2 m |
| 4 | 1.2 m | 2.4 m | 4.8 m | 7.2 m |
| 3 | 0.9 m | 1.7 m | 3.5 m | 5.2 m |
| 2 | 0.5 m | 1.0 m | 2.0 m | 3.0 m |

Note (not in source), sagitta of a single straight. A straight of length $L$ whose ends lie on a circle of radius $R_0$ is $L^2/8R_0$ inside the circle at its middle: 0.060 m (6 m), 0.106 m (8 m), 0.166 m (10 m), 0.373 m (15 m), 0.662 m (20 m), 1.49 m (30 m). This estimates the local effect of one longer straight (for example one injection straight) in an otherwise unchanged ring; the rest of the ring must then bend slightly more to close, which this estimate ignores.

Note (not in source), comparison with the available room. The inner room from the present axis is 0.762 m minus the half-width of the new elements and the depth of the inner-wall utilities; the outer room is 2.29 m (10 ft) or 2.90 m (12 ft) minus the half-width and the aisle. For example, with 0.6 m wide magnets and a 1.5 m aisle, the beam can move about 0.46 m inward (less the utilities) and 0.49 m (10 ft) or 1.10 m (12 ft) outward. A 24-fold ring with straights up to about 12 to 15 m stays within ±0.3 m of the present orbit and fits; superperiodic rings with a few straights of 20 m or more, triangles and racetracks with long straights do not fit in either tunnel width. For a 24-fold ring whose long straights sit at the azimuths of the present long straights, the departure from the present orbit is the difference of the two swings: for $L$ = 12 m, -0.262 + 0.125 = -0.137 m at the straight centres and +0.131 - 0.051 = +0.080 m at the mid-arc points.

### 2.4 Ring geometries of the reference designs

| design | $E_{kin}$ (GeV) | $C$ (m) | $f_{rep}$ (Hz) | shape | where | origin |
|---|---|---|---|---|---|---|
| present Booster | 0.2 (1973), 0.4 (1998), 0.8 (PIP-II) to 8 | 474.2 | 15 (20 for PIP-II) | 24 identical periods, near circle | Booster tunnel | [booster_1973/01_p001-053 p. 7, p. 10], [pip2_cdr/01_ch1-2.1_goals_linac p. 7] |
| BAR (accumulator) | 0.8 fixed | 485.49 | 20 / 100 | concentric circle 1.797 m outside the Booster | Booster tunnel | [bar_rf_booster_tunnel p. 9, p. 11] |
| Proton Driver II | 0.6 to 8 | 474.2 | 15 | racetrack: two 161.66 m arcs, two 75.44 m straights | new 16 ft x 9 ft enclosure, new site west of Kautz Road | [protondriver2_2002/01_ch01-03_layout_optics p. 14, p. 17, p. 24] |
| Nagaitsev-Lebedev RCS | 2 to 8 | 553.2 | 10 | racetrack, two 7-cell straights | new ring (site drawn near the linac/Booster area) | [nagaitsev_lebdev_rcs p. 2, p. 3] |
| Eldred-Valishev RCS | 1.0 (reference) to 8 | 600 | 15 | 8 superperiods | new site inside the Tevatron ring | [eldred_valishev_rcs p. 6, p. 15, p. 19] |
| Chou RCS | 2 to 8 | 505.294 | not given in this page | triangle, 3 periods | Debuncher enclosure | [chou_rcs p. 1, p. 2] |
| J-PARC RCS | 0.4 to 3 | 348.333 | 25 | three arcs and three straights ("roughly triangular with rounded corners") | dedicated tunnel | [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 118-119], [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 602] |
| J-PARC main ring | 3 to 50 | 1567.5 | slow cycling | three 406.4 m arcs, three 116.1 m straights | dedicated tunnel | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 607] |

Note (not in source): only the present Booster and the BAR are drawn in the Booster tunnel, and the BAR does not have 474.2 m. Proton Driver II has the right circumference but a racetrack that departs by -24 m / +14 m from the present orbit (table in 2.3). The PIP-II CDR says that a newly constructed RCS is the "most straightforward strategy" beyond 2 MW and shows a possible site south of the linac [pip2_cdr/01_ch1-2.1_goals_linac p. 8]; reuse of the Booster tunnel is the task of `master_prompt.txt`, not a scenario of the references.

### 2.5 Fixed tie points along the ring

| item | location | origin |
|---|---|---|
| period numbering | P1 to P24 counterclockwise from the top in the 1998 ring drawing; numbering starts at the injection long straight, Long 1; beam circulates counterclockwise in that view | [booster_rookie_book/01_p001-046 p. 5, p. 15] |
| 200/400 MeV injection | Long 1; 400 MeV line enters near P23/P24 from the upper right | [booster_rookie_book/01_p001-046 p. 5, p. 7] |
| injection point (1973) | 2 ft downstream of the centre of a 6 m straight; linac beam injected 180 deg around the ring from the extraction point | [booster_1973/03_p098-122 p. 106], [booster_1973/01_p001-053 p. 5] |
| PIP-II 800 MeV injection | Long 11 (south-west), close to the new linac in the Tevatron infield; Long 11 at $s$ = 204.3 to 210.3 m in the PIP-II optics plot | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54, p. 55, p. 58] |
| extraction to Main Injector | kickers MK05-MK08 in Long 2, septum MP02 in Long 3, MI-8 line leaves near P2/P3 | [booster_rookie_book/02_p047-086 p. 63-64], [booster_rookie_book/01_p001-046 p. 5] |
| 8 GeV line start in site coordinates | X 99511.38859, Y 99309.84165 ft, STA 2486.3888; ring centre X 99727.04, Y 99430.64 ft; beam El. 726.552 ft; 75.34 m from the ring centre (source page arithmetic); the 8 GeV line optics at its Booster end: $\beta_x$ 6.270 m, $\alpha_x$ 0.174, $D_x$ -1.841 m, $D_x'$ 0.087, $\beta_y$ 20.060 m, $\alpha_y$ 0.050 (details on `extraction_and_downstream_requirements.md`) | [main_injector_1994/11_ch4_civil_enclosure_drawings p. 562], [main_injector_1994/12_appendix_lattice_files p. 535] |
| 8 GeV enclosure connection | new 8 GeV enclosure abuts the Booster enclosure, 11'-0" x 8'-0", floor 720'-6"; AP-4 beam enclosure (with dump) leaves the ring tangentially at the same place | [main_injector_1994/11_ch4_civil_enclosure_drawings p. 459, p. 562, p. 569] |
| extraction to dump | kickers MK01-MK04 in Long 12, septum MP01 in Long 13, L13 dump line | [booster_rookie_book/02_p047-086 p. 63-64, p. 67] |
| RF straights (1998) | L14, 15, 16, 19, 21, 22, 23, 24 (2 cavities each) and L17 (1 cavity) | [booster_rookie_book/02_p047-086 p. 82] |
| RF (2020) | 22 cavities in 11 pairs, about P13/P14 to P24 (read from figure, approx.) | [bar_rf_booster_tunnel p. 9] |
| galleries | West and East equipment galleries inside the ring over the RF, injection and extraction regions; utility yards outside each gallery; LLRF room; transfer gallery | [booster_1973/01_p001-053 p. 6, p. 8], [booster_rookie_book/02_p047-086 p. 56] |
| equipment access | "EQUIPMENT ACCESS" at 3 o'clock on the outside of the ring (sketch, no dimensions) | [booster_1973/01_p001-053 p. 8] |
| survey monuments | 24 vertical and 24 radial, at the long straight centres | [booster_1973/01_p001-053 p. 27] |

Note (not in source): Long 11 in the PIP-II plot at 204.3 to 210.3 m agrees with the 1970 lattice: 10 x 19.758 + 6.879 = 204.46 m to 210.46 m.

## 3. What occupies the tunnel today

### 3.1 Magnet girders

- 48 modules. Each: a support girder carrying a pair of 10 ft magnets (one F, one D), a choke, a capacitor bank, a high-vacuum ion pump, a concentric set of correction magnets, and a beam position and intensity detector [booster_1973/01_p001-053 p. 20].
- Girders are 25 ft box girders, two magnets per girder, also carrying vacuum pumps, chokes and capacitors [booster_1973/01_p001-053 p. 6]. Fig. C-1: choke, capacitor banks (two drawn) and ion pump inside the girder below the magnets; girder on jacks at each end [booster_1973/01_p001-053 p. 31]. 1998 drawing: choke under the F magnet, ion pump between the magnets, capacitor banks under the D magnet [booster_rookie_book/01_p001-046 p. 16].
- Three supports per period for two girders, one under the mid-F straight (both girders pinned there), one at the other end of each girder; each support has two jacks and a radial adjusting screw [booster_1973/01_p001-053 p. 20].
- One 160 l/s turbo pump per period with a gate valve, between the two F magnets (between girders), on a swing-out mount; a 600 l/s ion pump on each girder between the D and F magnets [booster_1973/02_p054-097 p. 63-64, p. 66], [booster_rookie_book/02_p047-086 p. 60].

Note (not in source): 25 ft = 7.62 m, against 2 x 3.048 m of magnet plus a 0.5 m lattice gap = 6.60 m; the girder extends about 1 m beyond the magnets (where the source places the corrector and detector, at the outer end of the girder). Under the magnet the girder holds the cell's choke and capacitor; a separated-function replacement with an outdoor or gallery resonant network (as at J-PARC) would free this space, but the resonant power topic is in `magnets_rapid_cycling.md`.

### 3.2 Services along the walls

| service | where | origin |
|---|---|---|
| cable tray, magnet bus, cooling water (several pipes), forevacuum line | on the inner wall, top to bottom, behind the magnets | [booster_1973/01_p001-053 p. 6, p. 9] |
| LCW supply and return headers | "run parallel along the tunnel wall" all around the ring; underground header from the Central Utility Building enters the enclosure at Long 6 and splits both ways; return leaves at Long 20 | [booster_rookie_book/02_p047-086 p. 56] |
| LCW to girders and cavities | girders through flex hoses and ball valves; RF cavities through quick disconnects, strainers and ball valves | [booster_rookie_book/02_p047-086 p. 55] |
| LCW branches | period 12 to the 8 GeV line magnets upstream of the shielding wall; Long 23 to the 400 MeV line magnets in the Booster tunnel; Long 22 to the 400 MeV quads in the chute; MI-8 line fed from Long 3 with supply and return "piped overhead at ceiling height" | [booster_rookie_book/02_p047-086 p. 57] |
| 55 deg LCW system | fed in at Long 6, returns at Long 17 and Long 20 | [booster_rookie_book/02_p047-086 p. 58] |
| magnet bus | "Long 6 ... where the bus stops" (extra return valve) | [booster_rookie_book/02_p047-086 p. 58] |
| roughing and forevacuum | four roughing stations at the corners of the two galleries above the tunnel; 3 in roughing pipes to the tunnel vacuum; one 2 in forevacuum line per sector (8 sectors) | [booster_rookie_book/02_p047-086 p. 60], [booster_1973/02_p054-097 p. 63-64] |
| penetrations | sloped penetration from the gallery floor to the inner upper corner of the enclosure | [booster_1973/01_p001-053 p. 9] |
| kicker cables | from the PFN and switch tube in the gallery down to the 50 ohm magnet in the tunnel and back up to a 50 ohm load in the gallery | [booster_rookie_book/02_p047-086 p. 65] |

The Booster sources give no diameters or depths for these services (except the 3 in and 2 in vacuum lines) and no clearance they need. For scale, the Main Injector service set in its 10 ft enclosure (6 in / 4 in LCW headers, 2 in manifolds, 1 x 4 in dipole bus, 2-1/8 in OD quad bus, two 18 in x 4 in trays) is in Section 1.4; the Main Injector also notes that pond capacity, not pumps, limited the cooling of its electrical components [main_injector_1994/10_ch3.9_utilities_abort p. 406].

### 3.3 Content of the long straights

From the 1998 Device Appendix, in beam order, schematic, no lengths [booster_rookie_book/02_p047-086 p. 79-83]. Every long straight ends with a BPM and a nested corrector package (H and V dipole, quadrupole, skew quadrupole) [booster_rookie_book/02_p047-086 p. 48].

| long straight | content |
|---|---|
| L1 | injection girder (DC septum, 4 Orbump magnets, foil changer, H- detector, wire scanners) [booster_rookie_book/01_p001-046 p. 11-14] |
| L2 | extraction kickers MK05-MK08, BEX bump |
| L3 | dogleg magnets (Dog 3), septum MP02, ion pump hanging below, BEX bump; extraction pipe rising downstream |
| L4 | ramped sextupoles, harmonic sextupoles, multiwire, BEX bump 3 #3 |
| L5 | harmonic sextupoles, valves, multiwire, IPM |
| L6 | empty beam pipe |
| L7, L8 | harmonic sextupoles; L8 octupoles |
| L9 | study pingers, horizontal damper |
| L10 | crawling wire, ramped sextupoles |
| L11 | vertical damper, damper pickup (PIP-II: new injection insert, 5.6804 m flange to flange [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54]) |
| L12 | extraction kickers MK01-MK04 |
| L13 | Dog 13, septum MP01, ion pump; extraction pipe rising |
| L14, 15, 16, 19, 21, 22, 23, 24 | two RF cavities each, each drawn with a vertical tuner/PA stack and a base |
| L17 | one RF cavity, resistive wall monitor, mountain range pickup |
| L18 | RPOS detector, ramped sextupoles, resistive wall monitor |
| L20 | octupoles, stripline detectors, toroid |

In 1973 the 16 cavities were "grouped in pairs, each pair on a girder in one of the 6 m straights" [booster_1973/02_p054-097 p. 73]. Present details of each straight are in `existing_booster_rf_injection_extraction.md`.

Note (not in source): two cavities of 2.35 m (2020) or 2.4 m (1973) take 4.7 to 4.8 m of the 5.68 m flange-to-flange length of a long straight.

### 3.4 Beam lines inside the Booster tunnel

- 1973, 200 MeV: the beam reached the Booster tunnel through a 40 ft duct, "runs along the Booster tunnel near the outside wall for 70 ft before injection" [booster_1973/03_p098-122 p. 98, p. 99]; elsewhere "along the outer wall of the Booster tunnel for 18 m before being bent across the tunnel to the inflector", with a 24.6 deg bending magnet "at the outside of the tunnel"; injection from the outside of the closed orbit [booster_1973/03_p098-122 p. 104-105]. Note (not in source): 70 ft = 21.3 m against 18 m; the source page lists this as a disagreement.
- 1998, 400 MeV: in the Booster enclosure after the chute: vertical bend MV2, quads Q9 to Q17, debuncher cavity, three MH2 dipoles (28.6 deg total) into the injection septum; the injected beam runs parallel to the closed orbit about 8 cm radially outside [booster_rookie_book/01_p001-046 p. 8-11].
- Extraction is vertical: septa bend the beam up by 44 mrad "enough for the extraction line to clear the downstream gradient magnets"; at Long 13 an inflector ML01 straightens the extracted beam parallel to the Booster centreline, and the line "rises over the downstream girder" to VBC 2; the 8 GeV dump line runs below [booster_rookie_book/02_p047-086 p. 63, p. 67]. The MI-8 line descends from "Booster Elevation" to "Main Injector Elevation" [booster_rookie_book/02_p047-086 p. 67].
- Main Injector handbook (1996 revision of Sec. 2.4.1): horizontal Lambertson extraction was rejected in early 1995 because leakage field would degrade the circulating beam at injection; the existing vertical extraction is used: a pulsed septum in L3 extracts upward at 2.77 deg (48.3 mrad; the Rookie Book gives 44 mrad, see above); a 5 ft EPB dipole (VBC1) levels the beam 0.50 m above Booster elevation; 12.47 m downstream a 10 ft EPB bends 6.54 deg horizontally "away from the enclosure wall and onto a trajectory that avoids the dump"; then a vertical EPB dogleg down and back to Booster elevation, chosen to avoid changing civil construction downstream [main_injector_1994/02_sec2.4_beamlines_transfers p. 50]. EPB dipoles (3.048 m, 38.1 mm gap, 2558 kg; outer dimensions not given) were used because of "the tight geometry of the existing Booster enclosure and the need for a wide aperture" [main_injector_1994/06_ch3.1c_magnets p. 212, p. 213]. Note (not in source): 2.77 deg = 48.3 mrad against 44 mrad in [booster_rookie_book/02_p047-086 p. 63]; the sources do not say whether the two refer to the same element.
- PIP-II injection (Long 11): vertical injection with a C-dipole; at its entrance the beam is 33.6 cm (13.23 in) above the Booster orbit; the last straight of the transfer line is aligned with the Booster injection straight; C-magnet 1.8 m long, vertical half-size < 160 mm [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 46, p. 49]. PIP-II also proposes shortening the two gradient magnets at Long 11 by about 30 % to lengthen the straight by about 0.86 m [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 179].

Transverse space taken by injection and extraction hardware in other machines (for comparison): in the J-PARC RCS the H- line comes in at up to 0.8 m from the ring axis and the extraction septa are at up to 1 m [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 142, p. 154]; in Proton Driver II a septum separates H- and protons by 400 mm at the quadrupole upstream of the foil so that the H- passes outside the quadrupole body [protondriver2_2002/04_ch06-12_loss_injection_civil p. 95].

## 4. Transverse dimensions of magnets and RF cavities

All magnets and RF cavities with outer dimensions in any source page. Columns "aisle 10 ft / 12 ft" and "gap to inner wall" are `Note (not in source):` arithmetic for the element centred on the present beam axis (0.762 m from the inner wall): aisle = (tunnel width - 0.762 m - $w/2$), gap = 0.762 m - $w/2$ (negative: the element would cut into the inner wall). Real magnets are not always centred on the beam (for example C-shaped septa); the sources do not give the beam position in the cross section except where noted. "Machine" gives kinetic energy range, circumference and repetition rate.

| machine | element | width $w$ (mm) | height $h$ (mm) | length | weight | aisle 10 ft (m) | aisle 12 ft (m) | gap to inner wall (m) | origin |
|---|---|---|---|---|---|---|---|---|---|
| Fermilab Booster (0.2/0.4/0.8-8 GeV, 474.2 m, 15/20 Hz) | combined-function gradient magnet, F and D | 457 (18 in) | 330 (13 in) | 3.048 m (10 ft) physical; 2.9 m bend length | about 5 tons | 2.058 | 2.667 | +0.533 | [booster_1973/01_p001-053 p. 22, p. 32], [booster_rookie_book/01_p001-046 p. 3, p. 20] |
| Booster | RF cavity, schematic, side tuners and PA included | about 800 across side tuners (approx.) | about 1300 tuner bottom to PA top (approx.); body diameter about 390; PA enclosure about 430 wide, 770 tall above the body (approx.) | 2.35 m flange to flange | not given | 1.886 | 2.496 | +0.362 | [bar_rf_booster_tunnel p. 5] |
| Booster | RF cavity, 1973 drawing | outer conductor 12 in (305) i.d.; three ferrite tuners with 8 in o.d. rings | PA on top: 17 9/16 wide x 30 7/16 high (units not printed, presumably in: 446 x 773 mm) | 7 ft 9 in (2.36 m) drawing; 2.4 m table | not given | see row above | | | [booster_1973/02_p054-097 p. 85, p. 89, p. 92] |
| Booster | RF cavity, 3.25 in bore, drawing F10023335 (cavity body only, without tuners and PA) | outer shell o.d. 343 (13.50 in); centre casting o.d. 433 (17.062 in); end flange 299 (11.78 in) | datum A (bottom mounting face) to top flange 352 (13.875 in); beam axis to top mounting surface 181 (7.13 in); beam axis to bottom of lower port 205 (8.08 in) | 2.355 m (92.70 in) | not given | 2.070 (casting) | 2.679 | +0.545 | [bar_rf_booster_tunnel p. 6] |
| Booster | correction element package (nested H/V dipole, quad, skew quad) | coils around a 4.5 in beam pipe; outer size not given | not given | not given | not given | | | | [booster_1973/02_p054-097 p. 56] |
| Proton Driver II (0.6-8 GeV, 474.2 m, 15 Hz) | dipole lamination (H-magnet, 1.5 T) | 1270 (50.0 in) | 830 (32.7 in) | coil 6.325 m overall; straight part 5.72 m; magnet 5.646 m (B1) or 1.188 m (B2) | core mass 37,000 kg (printed "37.000") | 1.651 | 2.261 | +0.127 | [protondriver2_2002/03_ch05_technical_systems p. 64, p. 65] |
| Proton Driver II | quadrupole (octagon) | 698 | 698 | QF 1.262 m, QD 1.126 m | core mass 2200 kg | 1.937 | 2.547 | +0.413 | [protondriver2_2002/03_ch05_technical_systems p. 71], [protondriver2_2002/01_ch01-03_layout_optics p. 27] |
| Proton Driver II | RF cavity: 20 modified Booster two-gap cavities, 5 in bore; "mechanical drawings for a cavity that fits in the present Booster tunnel are being prepared" | not given | not given | not given | not given | | | | [protondriver2_2002/03_ch05_technical_systems p. 57-58] |
| Proton Driver II | collimator | vacuum tank interior 110 x 160; aperture 152.4 x 101.6; steel shielding 1.0 m (V) and 1.3 m (H) on each side of secondaries, 0.6 m around magnets | | assembly about 1 m (secondary), 0.6 m (primary) | not given | | | | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 88-90] |
| Main Injector (Proton Driver II Part B) | large-aperture quadrupole (LAQ), octagon | 660 (26.0 in across flats) | 660 | 2.134 m | 5800 kg | 1.956 | 2.566 | +0.432 | [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 190, p. 192] |
| Fermilab Main Injector (8-150 GeV, 3319 m, slow cycling, ramps of 1 to 2.5 s) | ring dipole IDA/IDB, IDC/IDD (curved, 50.8 mm gap, 1.72 T) | 559 (22.000 in) | 813 (32.000 in) | 6.096 m / 4.064 m | 17000 / 12000 kg | 2.007 | 2.617 | +0.483 | [main_injector_1994/04_ch3.1a_magnets p. 139, p. 142] |
| Main Injector | ring quadrupoles (84 in, 100 in, 116 in) | not printed | not printed | about 2.14 to 2.95 m (magnetic) | 4082 to 5852 kg | | | | [main_injector_1994/05_ch3.1b_magnets p. 187] |
| Main Injector | ring sextupole | not printed | not printed | 21.0 in (0.533 m) incl. coils | 860 lb (390 kg) | | | | [main_injector_1994/05_ch3.1b_magnets p. 205] |
| Main Injector | horizontal trim dipole (H-frame lamination) | 296 (11.64 in) | 219 (8.64 in) | 17 in (0.432 m) | 321 lb (146 kg) | 2.138 | 2.748 | +0.614 | [main_injector_1994/05_ch3.1b_magnets p. 210] |
| Main Injector beamlines | 3Q120A quadrupole | 432 (17 in, iron) | 381 (15 in, iron) | 132 in (3.353 m) overall, 120 in iron | 7000 lb (3175 kg) | 2.070 | 2.680 | +0.546 | [main_injector_1994/06_ch3.1c_magnets p. 217] |
| Main Injector | Lambertson (septum magnet; not centred on the circulating beam) | 991 (39.000 in) | 470 (18.500 in) | 120 in (3.048 m) physical | not given | 1.791 if centred | 2.401 | +0.267 | [main_injector_1994/06_ch3.1c_magnets p. 219, p. 220] |
| Main Injector | C-magnet (extraction, 1.26 T) | 400 (15.750 in) | 387 (15.250 in) | 148 in (3.759 m) overall | 5450 lb (drawing) / 8000 lb (table) | 2.086 | 2.696 | +0.562 | [main_injector_1994/06_ch3.1c_magnets p. 222, p. 223] |
| Main Injector 8 GeV line | PGD permanent-magnet gradient dipole (ferrite, straight) | 241 (9.5 in) | 191 (7.5 in) | 161.5 in (4.102 m) | 2000 lb (907 kg) | 2.166 | 2.776 | +0.641 | [main_injector_1994/06_ch3.1c_magnets p. 236-238] |
| Main Injector 8 GeV line (at the Booster) | EPB dipole (38.1 mm gap, 0.92 T) | not given | not given | 3.048 m | 2558 kg | | | | [main_injector_1994/06_ch3.1c_magnets p. 212] |
| Main Injector | 53 MHz RF cavity (reused Main Ring), 200 kW PA on top, ferrite tuners below | not given | not given; tunnel-ceiling bias bus 30 1/4 in from the cavity centre line; two 6 in pipes at 31 in from it | 71 1/4 in (1.810 m) | not given | | | | [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 307] |
| J-PARC RCS (0.4-3 GeV, 348.3 m, 25 Hz) | bending magnet, cross section | 1530 | 1240 | core 2.77 m | 38 t | 1.521 | 2.131 | -0.003 | [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 429, p. 434] |
| J-PARC RCS | bending magnet with beam duct (transport envelope) | 2100 | 2000 | 4.0 m | 39 t (incl. mount) | 1.236 | 1.846 | -0.288 | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 606] |
| J-PARC RCS | quadrupole, large bore (410 mm), octagonal yoke | 1460 | 1460 | core 0.5-0.9 m | 10.5 t (QDL) | 1.556 | 2.166 | +0.032 | [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 428, p. 430, p. 434] |
| J-PARC RCS | quadrupole, normal bore (290 mm) | 1400 | 1400 | core 0.7 m | 8.5 t (QFN) | 1.586 | 2.196 | +0.062 | [jparc_tdr/07_sec3.2.1_rcs_magnets_power_supplies p. 428, p. 430, p. 434] |
| J-PARC RCS | quadrupole with beam duct (transport envelope) | 2000 | 2100 | 2.0 m | not given | 1.286 | 1.896 | -0.238 | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 606] |
| J-PARC RCS | RF cavity (MA loaded, 3 gaps, 45 kV) | 1200 | 1800 | 2.0 m (1.966 m in Table 3.4.1.2; "500 mm" in Sec. 4.2.2) | not given | 1.686 | 2.296 | +0.162 | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 581, p. 603, p. 606] |
| J-PARC RCS | RF amplifier (installed adjacent to each cavity) | 1400 | 2400 | 1.4 m | not given | (beside the cavity, not on the axis) | | | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 581, p. 606] |
| J-PARC RCS | collimator | 2500 | 2200 | 1.6 m | not given | 1.036 | 1.646 | -0.488 | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 606] |
| J-PARC RCS | extraction kicker tank | 2400 | 2400 | 5.0 m | 14 t | 1.086 | 1.696 | -0.438 | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 606] |
| J-PARC 3 GeV transport lines | dipoles and quadrupoles | 1100 to 1400 (e.g. 1400 x 970; 1100 x 1400; 1200 x 1500) | 970 to 1500 | 0.9 to 1.3 m overall (quads) | not given | 1.586-1.736 | 2.196-2.346 | +0.062 to +0.212 | [jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 507-509] |
| J-PARC main ring (3-50 GeV, 1567.5 m, slow) | bending magnet (window frame, 1.9 T) | 1060 | 600 (text), 500 (drawing) | 5.85 m | > 30 t (32.4 t in Table 10, per magnet or total not stated) | 1.756 | 2.366 | +0.232 | [jparc_tdr/10_sec3.3_mr_components p. 524-525], [jparc_tdr/13_ch10b_parameter_list p. 771-772] |
| J-PARC main ring | quadrupole (octagon) | 920 | 920 | 0.86 to 1.86 m | about 6 t (0.86 m) to 13 t (1.86 m) | 1.826 | 2.436 | +0.302 | [jparc_tdr/10_sec3.3_mr_components p. 528-529] |
| J-PARC main ring | sextupole | 600 | 600 | 0.7 m | about 2 t | 1.986 | 2.596 | +0.462 | [jparc_tdr/10_sec3.3_mr_components p. 530] |
| J-PARC main ring | steering magnet | 730 | 280 (yoke) | core 0.2 m | not given | 1.921 | 2.531 | +0.397 | [jparc_tdr/10_sec3.3_mr_components p. 531] |
| J-PARC main ring | RF cavity (MA, 3 gaps) | core o.d. 800 (tank width not given) | drawing: 1540 from floor to top of tank; other vertical dimensions 160, 800, 1080 | 1.846 m | not given | 1.886 or less | 2.496 or less | +0.362 or less | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 579-580] |
| J-PARC main ring | scraper with shield | 1100 | 1100 | 1.0-1.1 m | 10 t | 1.736 | 2.346 | +0.212 | [jparc_tdr/10_sec3.3_mr_components p. 556-557] |
| Nagaitsev-Lebedev RCS (2-8 GeV, 553.2 m, 10 Hz) | dipole yoke (44 mm gap) | about 440 (read from figure, approx.) | about 340 (approx.) | 2.13 m effective | not given | 2.066 | 2.676 | +0.542 | [nagaitsev_lebdev_rcs p. 27], [nagaitsev_lebdev_rcs p. 5] |
| Nagaitsev-Lebedev RCS | quadrupole (25 mm pole radius) | about 250 (octant drawing to 120-130 mm, approx.) | not given | not given | not given | about 2.16 | about 2.77 | about +0.64 | [nagaitsev_lebdev_rcs p. 27] |
| Nagaitsev-Lebedev RCS | injection absorber | drawn in a tunnel cross-section from -300 to +150 cm (approx.) | | about 4 m in plan | 58 t (32 t iron, 20 t concrete, 5.6 t marble) | | | | [nagaitsev_lebdev_rcs p. 25-26] |
| SNS (RCS version, review) | ceramic dipole chamber | outer 354 (derived: 314 + 2 x 20) | 190 outer (168 + 2 x 11), pole gap 198 | | | | | | [wei_ring_design/01_p001-028 p. 11] |

Sources without cross sections: Eldred-Valishev, Chou, Padidar, the Teng/Gupta/Trbojevic papers (the source pages state "not addressed" for the tunnel).

Note (not in source), heights. With the beam 1.219 m above the floor, a centred element of height $h$ reaches $1.219 + h/2$. All the magnets above stay under an 8 ft (2.438 m) flat ceiling; the tallest items, the J-PARC RCS RF amplifier (2.4 m, floor standing) and extraction kicker tank (2.4 m), are within 0.04 m of an 8 ft ceiling and do not fit under the chamfers near the walls. The present Booster cavity with PA on top reaches about 1.87 m if its body is on the beam axis (approx.). The Main Injector dipole (0.813 m high) centred at 1.219 m reaches 1.625 m and starts 0.813 m above the floor.

Note (not in source), what the table implies for a 10 ft tunnel with the beam at the present position:

- Magnets up to about 0.7 m wide (Booster gradient magnet, Nagaitsev-Lebedev, Proton Driver II quadrupole, MI LAQ, Main Injector ring dipole (0.56 m) and the Main Injector beamline magnets, J-PARC MR sextupole and steering) leave about 1.9 to 2.2 m of aisle, close to the present 2.06 m. The Main Injector ring dipole is a conventional 1.72 T, 50.8 mm gap magnet with 4 turns per pole of 1 in x 4 in copper; a 20 Hz magnet of the same aperture is not necessarily of the same size (see `magnets_rapid_cycling.md`).
- Large-aperture dipoles of 1.0 to 1.3 m (J-PARC MR, Proton Driver II) leave 1.65 to 1.76 m.
- J-PARC RCS magnets (1.4 to 1.53 m) fill the whole inner room (gap to the inner wall 0 to 0.06 m, no room for the inner-wall utilities) and leave about 1.5 m of aisle; their transport envelopes (2.0 to 2.5 m) do not fit at the present axis position in 10 ft, and in 12 ft only by moving the axis outward.
- The J-PARC RF scheme with a 1.4 m amplifier cabinet beside a 1.2 m cavity needs 0.6 + 1.4 = 2.0 m on one side of the beam: beside the cavity on the outer side this leaves 2.286 - 2.0 = 0.29 m in a 10 ft tunnel (0.90 m in 12 ft). The Booster-type cavity with its PA on top needs no extra width.

## 5. Aisle and transport: what the references do

| machine | tunnel clear W x H | beam to inner / outer wall | beam height | transport method and space | services | origin |
|---|---|---|---|---|---|---|
| Fermilab Booster (1973) | 10 ft x 8 ft | magnets against inner wall; magnet centre about 2.7 ft from inner wall (approx.) | about 3.6 ft (approx.) | free aisle on the outer side, about 6 ft (approx.); vehicle not described | utilities on the inner wall behind the magnets; galleries above | [booster_1973/01_p001-053 p. 5, p. 6, p. 9] |
| Fermilab Booster (BAR drawings) | 12'-0" x 8'-0" (B), 12'-0" x 10'-6" (C) | 2.5 ft from left wall (identification) | 4 ft | not described | dashed 2.5 ft x 4 ft envelope against the wall below the beam (identification) | [bar_rf_booster_tunnel p. 9] |
| Fermilab Booster (Main Injector drawings AS-9/AS-16, near the 8 GeV connection) | 10'-0" x 8'-0" inside, 12'-0" outside, haunched upper corners | not given | 4.052 ft (from elevations) | not described | not shown | [main_injector_1994/11_ch4_civil_enclosure_drawings p. 459, p. 562, p. 569] |
| Fermilab Main Injector ring (8-150 GeV, 3319 m) | 10'-0" x 8'-0"; 9'-0" at alcoves; 1 ft higher at utility entrances and half-way points | 7'-9" / 2'-3" (beam 2'-3" from the outer wall) | 2'-3" (26.8 in nominal) | aisle on the inner side; 7'-0" high magnet-moving vehicle drawn in it; Note (not in source): about 6'-10" (2.08 m) clear from the 22 in dipole to the inner wall; all equipment enters at one place (MI-60: 8' x 30' hatch (text) or 10'-0" x 30'-0" (AS-2), 30 ton crane, 6,000 lb elevator, curved 10' x 8' labyrinth); the vehicle and electric carts are stored in the labyrinth; where a branch line blocks the mover route, a 60 ft string of components is moved aside into a 3 ft deep niche, or a 1 ton jib crane passes small items over the beam line | all services on the outer wall (bus, LCW headers, manifolds) and two 18 in x 4 in trays at the ceiling; magnet connections reachable from the aisle; alcoves 16' x 14' x 9' on the inner side | [main_injector_1994/10_ch3.9_utilities_abort p. 403, p. 404, p. 416], [main_injector_1994/11_ch4_civil_enclosure_drawings p. 451-452, p. 455, p. 463, p. 555, p. 560, p. 571] |
| Main Injector 8 GeV line | 10'-0" x 8'-0"; 11'-0" x 8'-0" at the Booster | beam 2'-3" from one wall | 2'-3" (MI end) | temporary drop hatch over the AISLE 7'-0" x 24'-2" (AS-2: 27'-2"); 10' x 30' shaft and 6,000 lb freight elevator at MI-8; 10 ton hoists on a 60 ft trolley beam at the step between levels | 12 in trays, LCW at the ceiling | [main_injector_1994/11_ch4_civil_enclosure_drawings p. 459-461, p. 567] |
| Main Injector MI-60 RF region | 15'-0" x 9'-0" (widened, about 460 ft) | 9'-0" / 6'-0" (cavity line, as printed) | 2'-3" | person drawn in the aisle | 2 x 18 in trays; LCW manifolds at the ceiling | [main_injector_1994/11_ch4_civil_enclosure_drawings p. 452, p. 560] |
| Rebuilt Tevatron F0 enclosure | 18'-0" minimum, two floor levels | | | aisles on both sides "so magnets can move along both sides"; minimum 6'-6" floor width on the Tevatron side | | [main_injector_1994/11_ch4_civil_enclosure_drawings p. 465-467] |
| Proton Driver II arcs | 16'-0" x 9'-0" | beam 4'-9" from the near wall; magnet about 4.2-4.8 ft wide, gap to near wall about 2.6 ft (scaled, approx.) | 2'-9" (0.84 m) | transport aisle on the far side, "magnet on a cart" drawn, about 7 ft clear from magnet side to the cable trays (scaled, approx.); a person stands between near wall and magnet | three levels of cable trays on the far wall, water pipes high on the near wall, lights on the ceiling | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 131] |
| Proton Driver II straights | 16'-0" (blurred label) in the civil drawing; 19 ft x 12 ft in the MARS model | as arcs | 2'-9" | as arcs; RF cavity on a stand, penetration through the roof at an angle, cable/waveguide through the far wall | | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 92, p. 131] |
| Proton Driver II collimation section | 19 ft x 12 ft, walls 27 in, roof/floor 42 in | | | | steel shielding around collimators | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 91] |
| Proton Driver II injection and extraction enclosures | 10 ft x 8 ft precast | | | | | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 126] |
| Proton Driver II linac extension (recommendation) | 13 ft x 10 ft | two 34 in modules side by side with a 4 ft aisle on each side; existing CCL tunnel: modules 7 ft 10 in from the far wall, 3 ft 11 in from the near wall, about 2 ft walk-by at the waveguide | | | module stand 29 in plus 5 in cable tray | [protondriver2_2002/04_ch06-12_loss_injection_civil p. 127] |
| J-PARC RCS arc | 7000 x 4400 mm | 4600 / 2400 mm | about 1.2 m | transport space 2700 W x 2800 H on the ring-inside side, all around the ring, for objects up to 2500 W x 2400 H x 5000 L; carts on air pallets on a floor rail, trolley line on the side wall; two 10 t cranes (2800 mm under the crane); loading gate at the RF straight | cables and water in a 4000 x 3500 mm sub-tunnel 4.5 m below, rising along the outside wall through the floor | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 602-603, p. 606] |
| J-PARC RCS RF section | about 7800 x 4400 mm (read from figure, approx.) | about 5400 / 2400 mm (approx.) | about 1.2 m | same transport space; amplifier cabinet about 1.2 m wide next to it, starting about 3.5 m from the inner wall; a person in the about 2.4 m between cavity and outer wall | | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 603] |
| J-PARC main ring arc | 5000 x 3500 mm | 1750 / 3250 mm (from the mean arc radius) | 1.0 m | air-caster truck ("air palette") on the outer side of the beam line, guided by a rail on wall or floor, pulled by an electric car with an air compressor fed from a trolley-bus duct; 5 t hoists on a monorail above the beam line | cable racks and main water pipes on the inner side; air-conditioning duct outside | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 607-609], [jparc_tdr/13_ch10b_parameter_list p. 789] |
| J-PARC main ring straights | 7000 x 3500 mm | 2250 / 4750 mm | 1.0 m | as arcs | | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 608], [jparc_tdr/13_ch10b_parameter_list p. 789] |
| J-PARC 3-50 GeV transport tunnel | 4000 (1500 + 2500) x 3500 mm | 1500 / 2500 mm | 1.0 m | | | [jparc_tdr/13_ch10b_parameter_list p. 792] |
| J-PARC linac | 7.1 m wide | beam about at the centre | | width set so the largest cavity (ACS) passes beside the beam-line devices | plumbing and racks on one side, pathway on the other | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 596] |

Note (not in source): converted, the Proton Driver II arc places the beam 1.448 m from the near wall and 0.838 m above the floor in a 4.877 m wide tunnel; the J-PARC main ring arc, with the narrowest ring tunnel in the references (5.0 m), still has 3.25 m on the aisle side, which is more than the whole 10 ft Booster tunnel. The present Booster and the Main Injector, each with about 2.0 to 2.1 m of aisle in a 10 ft enclosure, are the narrowest arrangements in the references; the Main Injector shows that a ring of 17 t, 6 m dipoles is installed and maintained through such an aisle with a 7 ft high magnet mover. No reference shows a 1.5 m or narrower transport aisle beside a ring. Exits: the Main Injector limits the travel distance to an exit to 300 ft and dead ends to 50 ft, and needs exits on both sides of the beam line where diverging beams block the aisle; aisle widths and headroom are set "per OSHA" without a number [main_injector_1994/11_ch4_civil_enclosure_drawings p. 455, p. 479-480].

Note (not in source): the J-PARC rule for its RCS tunnel was that the inside width allows the cart to pass and the outside width gives space to maintain components [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 602]. In the Booster the beam is near the inner wall and all transport and maintenance space is on the outer side; requirement 9 asks that this aisle be kept. The Booster sources give the widest object that must pass today only indirectly: the gradient magnet, 0.457 m wide, 3.048 m long, about 5 tons [booster_rookie_book/01_p001-046 p. 20]; a replacement with wider magnets also needs a wider aisle to bring them in.

## 6. Laying out a cross-section of the new ring in the 10 ft tunnel

This section is a procedure assembled on this page from the numbers above. Everything in it is `Note (not in source)` unless an origin is given: the references contain no layout of a new ring in the Booster tunnel.

### 6.1 Coordinates and fixed inputs

Use $x$ = horizontal distance from the inside face of the INNER wall (towards the ring centre), $y$ = height above the finished floor, looking along the beam.

| input | value used | status and origin |
|---|---|---|
| clear width | 3.048 m (10'-0"); check also 3.658 m (12'-0") | 10 ft: master prompt, 1973, 1998, Main Injector AS-16 [main_injector_1994/11_ch4_civil_enclosure_drawings p. 569]; 12 ft: BAR [bar_rf_booster_tunnel p. 9] (Section 1.1) |
| clear height (flat ceiling) | 2.438 m (8'-0") | all sources except BAR Section C (3.200 m, location not clear) |
| upper-corner chamfers | horizontal 0.762 m (2'-6"), ceiling meets the wall at about 1.89 m (approx.); i.e. the chamfer surface is $y = 1.89 + 0.719\,x$ near the inner wall and $y = 1.89 + 0.719\,(3.048 - x)$ near the outer wall | BAR Section B [bar_rf_booster_tunnel p. 9], a 12 ft drawing; AS-16 shows haunches without dimensions [main_injector_1994/11_ch4_civil_enclosure_drawings p. 569]. Applying the BAR chamfer to the 10 ft section is an assumption |
| beam height | $y_b$ = 1.219 m (4 ft); range of the sources 1.213 to 1.244 m | BAR, PIP-II, Main Injector elevations (Section 1.6) |
| beam horizontal position, present | $x_b$ = 0.762 m | BAR red circle (identification of the source page); 1973 sketch about 0.82 m (approx.) |
| local radial offset of the new orbit | $\delta(s)$ = new radius minus present radius at the same azimuth, positive outward | from MAD-X `SURVEY` of the new and the present lattice (Section 2.3) |

Why $x_b$ and $y_b$ cannot be chosen freely: the circumference fixes the average radius, so the average of $\delta$ around the ring is about zero (Section 2.3, short answer 20); the height is fixed by the 8 GeV line (El. 726.552 ft [main_injector_1994/11_ch4_civil_enclosure_drawings p. 459]) and the PIP-II line (726.48 ft [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 46]). The Main Injector choice (magnets against the outer wall, beam 0.686 m above the floor) would need the orbit about 1.6 m further out (about +10 m of circumference) and new transfer lines; it is not open to the replacement.

### 6.2 Zones of the cross-section

For an element whose outline extends $a_{in}$ toward the inner wall and $a_{out}$ toward the outer wall from the beam, $b_{dn}$ below and $b_{up}$ above it (for a centred element $a_{in} = a_{out} = w/2$, $b_{dn} = b_{up} = h/2$):

| zone | horizontal extent | vertical extent | content today / in the Main Injector |
|---|---|---|---|
| inner service zone | $0 \le x \le x_b + \delta - a_{in}$; width $g_{in} = 0.762 + \delta - a_{in}$ | floor to inner chamfer | Booster: cable tray, magnet bus, cooling water, forevacuum on the inner wall [booster_1973/01_p001-053 p. 9]; LCW headers along the wall [booster_rookie_book/02_p047-086 p. 56]. Main Injector (on its outer wall): 6 in / 4 in headers, 2 in manifolds, 1 x 4 in dipole bus, 2-1/8 in quad bus, in a 0.41 m gap beside the magnet and on the wall above it [main_injector_1994/10_ch3.9_utilities_abort p. 403-404, p. 416] |
| beam-line zone | $x_b + \delta - a_{in}$ to $x_b + \delta + a_{out}$ | $y_b - b_{dn}$ to $y_b + b_{up}$ | magnets, chambers, cavities |
| under the beam line | same width or wider | floor to $y_b - b_{dn}$ (1.05 m under the present 0.33 m high magnet) | Booster: box girder with choke, capacitor bank, ion pump [booster_1973/01_p001-053 p. 20, p. 31]; Main Injector: stands only |
| over the beam line | | $y_b + b_{up}$ to ceiling or chamfer | Booster RF: power amplifier on the cavity [bar_rf_booster_tunnel p. 5]; Main Injector: ion pump on the magnet, headers higher on the wall [main_injector_1994/10_ch3.9_utilities_abort p. 404] |
| aisle | $x_b + \delta + a_{out}$ to 3.048 m; width $A = 2.286 - \delta - a_{out}$ | floor to the ceiling, reduced by the outer chamfer and by trays | 1973: about 6 ft free [booster_1973/01_p001-053 p. 9]; Main Injector: about 6'-10" with a 7'-0" vehicle [main_injector_1994/11_ch4_civil_enclosure_drawings p. 560] |
| ceiling over the aisle | between the vehicle top and the ceiling | 2.134 to 2.438 m for a 7'-0" vehicle | Main Injector: two 18 in x 4 in cable trays and lighting [main_injector_1994/11_ch4_civil_enclosure_drawings p. 560], [main_injector_1994/10_ch3.9_utilities_abort p. 419] |

Vehicle envelope near the outer wall: with the assumed chamfer, a 7'-0" (2.134 m) high vehicle reaches the outer chamfer at $3.048 - x = (2.134 - 1.89)/0.719 = 0.34$ m from the outer wall, so its full height can use only the inner $A - 0.34$ m of the aisle (shape of the real vehicle unknown; the Booster transport vehicle is not described in any source).

### 6.3 Step by step

1. Get $w$, $h$ and the position of the beam inside each element type (septa and C-magnets are not centred; RF cavities carry amplifiers above and tuners at the sides; Section 4 table).
2. Get $\delta(s)$ along the ring from `SURVEY` (new minus present orbit radius). In the arcs of a 24-fold ring the magnets sit where $\delta$ is most positive; in the long straights $\delta$ is most negative (Section 2.3).
3. Inner side: require $g_{in} = 0.762 + \delta - a_{in} \ge$ the depth needed by the services kept on the inner wall. No Booster source gives that depth; the present magnets leave 0.533 m; the Main Injector leaves about 0.41 m beside its dipole. If the services are moved above the magnet, under it, or to the ceiling, $g_{in}$ can shrink to an installation clearance (not given in the sources).
4. Outer side: compute the aisle $A = 2.286 - \delta - a_{out}$. The references give no minimum; reference points are 2.06 m (present Booster), about 2.08 m (Main Injector, derived), 1.98 m (6'-6" minimum floor width in the rebuilt F0 enclosure [main_injector_1994/11_ch4_civil_enclosure_drawings p. 467]), 2.13 m (7'-0" width of the Main Injector temporary drop hatch over the aisle [main_injector_1994/11_ch4_civil_enclosure_drawings p. 460]), about 1.8 m (1973 sketch, approx.). The aisle must also carry the widest and longest object to be installed (the new magnets themselves).
5. Vertical: $y_b - b_{dn}$ must leave room for the support (and, if kept, the girder with choke and capacitors); $y_b + b_{up}$ must stay below 2.438 m and below the chamfer at the element's inner and outer edges: $1.219 + b_{up} < 1.89 + 0.719\,(0.762 + \delta - a_{in})$ at the inner top corner.
6. Repeat for each special place: Long 3 and Long 13 (extraction rises vertically, the 8 GeV line leaves at 75.34 m from the ring centre and its first EPB bends "away from the enclosure wall" [main_injector_1994/02_sec2.4_beamlines_transfers p. 50], [main_injector_1994/11_ch4_civil_enclosure_drawings p. 562]); Long 1 and Long 11 (injection lines, the 1973 and 1998 lines run along the outer wall [booster_1973/03_p098-122 p. 104-105]); the RF straights (amplifiers above the cavities, gallery penetrations); any widened or taller section (BAR Section C).
7. Report for each element type: $g_{in}$, $A$ (10 ft and 12 ft), bottom and top heights, and the margin to the chamfer.

### 6.4 Worked examples (10 ft tunnel, $\delta$ = 0, beam at $x$ = 0.762 m, $y$ = 1.219 m)

| element | $w$ x $h$ (m) | inner gap $g_{in}$ (m) | aisle $A$ (m) | bottom / top (m) | chamfer check at inner top corner: chamfer height there (m) |
|---|---|---|---|---|---|
| present Booster gradient magnet | 0.457 x 0.330 | 0.533 | 2.058 | 1.054 / 1.384 | 2.273 (clear) |
| Main Injector ring dipole | 0.559 x 0.813 | 0.483 | 2.007 | 0.813 / 1.626 | 2.237 (clear) |
| 3Q120A quadrupole | 0.432 x 0.381 | 0.546 | 2.070 | 1.029 / 1.410 | 2.283 (clear) |
| Booster RF cavity casting (PA on top to about 1.87 m, approx.) | 0.433 x about 1.3 overall (approx.) | 0.545 | 2.070 | about 0.57 / 1.87 (approx.) | 2.282; the PA (about 0.43 m wide) is centred, so clear |
| Proton Driver II dipole | 1.270 x 0.830 | 0.127 | 1.651 | 0.804 / 1.634 | 1.981 (clear) |
| J-PARC RCS dipole | 1.530 x 1.240 | -0.003 (does not fit) | 1.521 | 0.599 / 1.839 | 1.888 (0.05 m margin, but the magnet cuts the inner wall) |

Note (not in source): chamfer heights are $1.89 + 0.719\,g_{in}$. Element dimensions and origins are in Section 4.

Effect of $\delta$: for a 24-fold ring with 12 m long straights placed at the azimuths of the present long straights, $\delta$ is about +0.08 m at mid-arc and -0.137 m at the straight centres (Section 2.3). For the Main Injector-size dipole in the arc this gives $g_{in}$ = 0.563 m and $A$ = 1.927 m; for equipment in the long straight centres $g_{in}$ is 0.137 m smaller and $A$ 0.137 m larger than in the table.

### 6.5 What the layout cannot get from the references

- The Booster transport vehicle, its width, height and turning needs; the access hatches (only "EQUIPMENT ACCESS" at 3 o'clock in a sketch [booster_1973/01_p001-053 p. 8]); floor loading.
- The depth of the inner-wall services, and whether the LCW headers, bus and trays could be moved.
- The horizontal beam position from a Booster civil or installation drawing (only the BAR identification and the 1973 sketch).
- The chamfer size of the 10 ft section (AS-16 haunches are not dimensioned).

## 7. Other machines as practice examples (summary)

- Fermilab Main Injector: a 3319 m ring in a 10'-0" x 8'-0" precast enclosure, magnets and all services on the outer wall, aisle about 6'-10" on the inner side for a 7'-0" magnet mover, cable trays at the ceiling, local 1 ft ceiling raises at utility crossings, 9 ft high alcoves for sumps, transformers and expansion loops; RF in a widened 15'-0" x 9'-0" region; all equipment enters at one hatch [main_injector_1994/11_ch4_civil_enclosure_drawings p. 451-455, p. 560], [main_injector_1994/10_ch3.9_utilities_abort p. 403-404, p. 416]. It is the closest practice example for a ring in the Booster tunnel size; it differs in the side of the magnets, the beam height, and the slow ramp of its magnets.

- J-PARC RCS: a 3 GeV, 25 Hz ring with 1.4-1.5 m wide magnets uses a 7.0 to 7.8 m wide, 4.4 m high tunnel with all cables and water in a sub-tunnel; the RF straight is wider to place amplifiers next to the cavities [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 602-606]. It shows the space that large-aperture RCS hardware is given when the tunnel is built for it.
- J-PARC main ring: the tunnel follows the mean arc radius while the orbit swings 0.2 to 0.3 m; the tunnel is a polygon of straight segments; the inner wall is straightened where the orbit approaches it; the insertion tunnel is widened locally around the injection and extraction septa [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 608], [jparc_tdr/13_ch10b_parameter_list p. 797-816]. The arc spacing rule (0.32 m pump port and 0.47 m steering plus BPM at each bend) is on `vacuum_chambers_and_component_spacing.md`.
- Proton Driver II: a 474.2 m replacement in a new 16 ft x 9 ft tunnel with the beam 4'-9" from the near wall and an aisle for a magnet on a cart [protondriver2_2002/04_ch06-12_loss_injection_civil p. 126, p. 131]; its injection and extraction enclosures are 10 ft x 8 ft precast, the same nominal size as the Booster tunnel in the 1973 and 1998 sources [protondriver2_2002/04_ch06-12_loss_injection_civil p. 126].
- BAR: a second ring in the Booster tunnel, concentric, 1.797 m outward and about 2.4 ft above the present beam (read from figure, approx.), drawn in a 12 ft section [bar_rf_booster_tunnel p. 9].

## Consequences for the Booster replacement

Requirement 1 (circumference 474.2 m). The average radius is fixed at 75.471 m. Note (not in source): the new orbit cannot be shifted as a whole (6.28 m of circumference per metre); it can only differ in shape. A 24-fold ring with one long straight per period has a radial swing of $(L/2)\tan(\pi/48) = 0.0328\,L$ (0.26 m for $L$ = 8 m, 0.39 m for 12 m), centred so that the long straights are $0.0218\,L$ inside $R_0$; the present orbit swings 0.18 m (-0.125 to +0.056 m). Use MAD-X `SURVEY` on the new sequence and compare the planform with the present one (1970 lattice of `existing_booster_lattice_and_magnets.md`) before checking the tunnel fit (method, not from the references).

Requirement 2 (peak dipole field below 1.4 T). Indirect. Note (not in source): at 8 GeV ($B\rho$ = 29.65 T m) a 1.4 T limit needs at least 133 m of dipole; that is 28 % of the circumference, so the bending cannot be concentrated in a few arcs with long straights between them; this agrees with the geometric result that only short straights (about 15 m or less in a 24-fold ring) fit the tunnel.

Requirement 4 (spacing). The present long straight is 5.6804 m flange to flange, about 5.7 m between magnets, with a 6 m lattice length; the short straight is about 0.9 m between magnets [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 53-54]. Details on `vacuum_chambers_and_component_spacing.md`.

Requirement 7 (RF real estate). Booster-type cavities (2.35 m, PA on top, about 0.8 m wide) fit the tunnel cross section today, two per long straight. MA-loaded cavities of the J-PARC type need an amplifier cabinet beside each cavity (1.4 m x 1.4 m x 2.4 m high), which does not fit beside the beam in a 10 ft tunnel while keeping an aisle (Note in Section 4); placing amplifiers in the galleries is not discussed for MA cavities in the sources. The RF region today (P13/P14 to P24) has galleries above it [booster_1973/01_p001-053 p. 6], [bar_rf_booster_tunnel p. 9], and the taller Section C drawing is linked to P14/P15 [bar_rf_booster_tunnel p. 9]. The Main Injector, in the same 10 ft enclosure type, did not put its RF in the 10 ft section: it widened the RF region to 15'-0" x 9'-0" over about 460 ft [main_injector_1994/11_ch4_civil_enclosure_drawings p. 452, p. 560]; no widened RF region of the Booster enclosure appears in the Main Injector drawings.

Requirement 8 (injection straight of at least 8 m). Note (not in source): 24 straights of 8 m give a 0.26 m swing (fits); a single 8 m straight in an otherwise 6 m-straight ring has a local sagitta of 0.106 m against 0.060 m for 6 m, a difference of about 5 cm. PIP-II puts the 800 MeV injection in Long 11 (south-west), with the transfer line arriving at the Booster elevation and lifting into a vertical C-dipole 33.6 cm above the orbit [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 46, p. 49, p. 54]. A replacement that keeps the injection at Long 11 keeps the tie point to the PIP-II line.

Requirement 9 (fit in the 10 ft tunnel, aisle). 
- Width: design to 10 ft (3.048 m); report the margin under 12 ft (3.658 m). The sources disagree and do not explain why (Section 1.1); the Main Injector civil drawings of the existing enclosure (10'-0" inside at five sections near the extraction) support 10 ft [main_injector_1994/11_ch4_civil_enclosure_drawings p. 569].
- Keep the beam axis at the present position (about 0.76 m from the inner wall, 1.22 m above the floor). Note (not in source): the circumference fixes the average radial position and the transfer lines fix the height (short answer 20), so only local offsets $\delta(s)$ of a few tenths of a metre are free; the Main Injector arrangement with magnets on the outer wall is not available.
- Lay out the cross-section with the procedure of Section 6 (zones, chamfer check, worked examples).
- Element width: centred elements up to about 1.52 m wide do not touch the inner wall, but leave no room for the inner-wall utilities beyond $0.762 - w/2$. The present 0.457 m magnet leaves 2.06 m of aisle in 10 ft. Note (not in source): to keep at least the present aisle the elements must be no wider than the present magnets; to keep at least about 1.5 m of aisle (no source gives a minimum) they must be no wider than about 1.5 m, and wider than about 1.0 m only if the inner-wall utilities can be moved. With a Main Injector-like service set beside the magnet (about 0.41 m), the magnet can be up to about 0.70 m wide and leaves about 1.94 m of aisle. The Main Injector shows that an about 2.0 to 2.1 m aisle in a 10 ft enclosure is enough to install and maintain 17 t, 6 m dipoles with a 7 ft high magnet mover [main_injector_1994/11_ch4_civil_enclosure_drawings p. 560], [main_injector_1994/04_ch3.1a_magnets p. 142].
- Height: beam to an 8 ft ceiling is 1.219 m; the chamfer near the inner wall reaches down to about 1.89 m above the floor at the wall in Section B (approx.).
- The aisle must also carry the largest object to be brought in. The sources do not give the Booster transport vehicle, access hatches (only "EQUIPMENT ACCESS" at 3 o'clock in a sketch [booster_1973/01_p001-053 p. 8]) or floor loading.
- The 400 MeV line occupies the outer side of the tunnel near Long 1 [booster_1973/03_p098-122 p. 99, p. 104], [booster_rookie_book/01_p001-046 p. 8-11]; extraction lines rise out of Long 3 and Long 13 over the downstream girder [booster_rookie_book/02_p047-086 p. 67]. The 8 GeV line to the Main Injector starts at 75.34 m from the ring centre at El. 726.552 ft and its enclosure abuts the Booster enclosure (11'-0" x 8'-0", floor 2'-0" lower) [main_injector_1994/11_ch4_civil_enclosure_drawings p. 459, p. 562, p. 569]; a replacement that feeds this line must deliver the beam into the L3 vertical extraction channel or rebuild the start of the line [main_injector_1994/02_sec2.4_beamlines_transfers p. 50].

Requirement 10 (minimize peak beta). Indirect: larger beta needs larger apertures, and magnet width grows with aperture (Proton Driver II: pole overhang scales with the gap, so a larger vertical aperture increases the overall horizontal size [protondriver2_2002/03_ch05_technical_systems p. 66]). Note (not in source): in this tunnel, wider magnets cost aisle directly (Section 4), so small peak beta also helps requirement 9.

## Open points and gaps in the references

- Tunnel width: 10 ft (master prompt, 1973 report, Rookie Book, and the Main Injector civil drawings AS-16 with 10'-0" inside at five sections of the existing enclosure near the 8 GeV connection) against 12'-0" clear (BAR civil drawings near P6/P7 and P14/P15). No source explains the difference or says whether the width varies along the ring. The wall thicknesses also differ (about 1'-0" implied by AS-16, 1'-4" printed by BAR). A Booster civil drawing set of the whole ring would settle it; none is among the references.
- Tunnel height: 8 ft in most places (also 8'-0" in all AS-16 sections); 10'-6" in BAR Section C, with the unexplained note "8'-0" THRU STA 11 ONLY". Where along the ring each section applies is only partly shown (BAR Section B near P6/P7, Section C near P14/P15, read from shape positions; AS-16 near the extraction to the Main Injector).
- Chamfer (haunch) size of the 10 ft section: not dimensioned on AS-16; the only dimensions (2'-6" horizontal; 3'-0" x 2'-1 1/4" in Section C) are from the 12 ft BAR drawings.
- The identification of the BAR red circle as the present beam axis (2.5 ft from the wall, 4 ft above the floor) is the source page's reading, not printed on the slide. The height is now confirmed by printed elevations (PIP-II 726.48 ft; Main Injector 726.552 ft over a 722'-6" floor). The horizontal position (2.5 ft from the inner wall) is supported only by the 5.895 ft = 1.797 m offset arithmetic and the 1973 sketch; no source prints it.
- Planform of the tunnel walls (circle or straight segments) and the radial position of the walls relative to the long-straight monuments: not given (the AS-9 plan draws the enclosure as curved at 1/16" = 1'-0").
- Depth and type of the inner-wall utilities (cable tray, bus, LCW headers, forevacuum), and whether they could be moved: not given for the Booster. Sizes of a comparable Main Injector service set are given (Section 1.4) but are not Booster data.
- Minimum aisle width, the transport vehicle, access hatches and their sizes, floor loading, crane or hoist provisions in the Booster tunnel: not given.
- Width of the dashed equipment envelope (2.5 ft x 4 ft) on the BAR drawing: printed, but its meaning is not stated.
- Gallery penetrations: positions and sizes not given (only a sloped penetration to the inner upper corner in a sketch).
- Outer dimensions of the present cavities with tuners and PA come from a schematic (approx.) and a 1973 drawing; no complete envelope drawing. The PIP-II-era cavity count (22) and their outer dimensions are not tabulated.
- No reference gives an allowed deviation of a new orbit from the present one, or a design of a 474.2 m ring that fits the Booster tunnel. The rounded-polygon arithmetic on this page is not from the sources.
- Cover depth: 15 ft of earth (1973, 1998) against about 10 ft implied by elevations read from a Proton Driver II figure (approx.); Proton Driver II calls the tunnel "not deep enough (13.5 ft)"; the Main Injector drawings print 13'-6" ceiling to building floor plus a 3'-6" dense concrete slab at the SW Booster building. The cover varies along the ring; no source gives it all around. This matters for shielding at higher beam power (see `collimation_and_beam_loss.md`).
- Discrepancies inside the sources relevant here: Rookie Book circumference "2π x 74.47 m" (misprint); 1973 cavity length 2.4 m (table) against 7 ft 9 in (drawing); 1973 transfer-line drift along the outer wall 70 ft against 18 m; J-PARC RCS cavity 1.966 m / 2.0 m / "500 mm"; J-PARC MR dipole height 600 mm (text) against 500 mm (drawing); Proton Driver II long-straight tunnel 19 ft x 12 ft (MARS) against 16 ft (civil drawing, blurred); L3 extraction septum angle 2.77 deg = 48.3 mrad (Main Injector handbook) against 44 mrad (Rookie Book); 8 GeV beam elevation at the Booster 726.552 ft (Main Injector text, AS-9) against 726.58202 ft (AS-1) and 726.48 ft (PIP-II); Main Injector beam height 26.8 in (Fig. 3.9-1) against 2'-3" (text) and 2.224 ft (elevations); Main Injector C-magnet 5450 lb (drawing) against 8000 lb (table).
