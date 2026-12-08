---
title: Accelerator Technical Design Report for High-Intensity Proton Accelerator Facility Project, J-PARC
authors: High-intensity Proton Accelerator Project Team (Japan Atomic Energy Research Institute)
year: 2003 (March 2003, as printed on the cover)
identifier: JAERI-Tech 2003-044; KEK Report 2002-13
source_file: references/JPARC TDR.pdf
pages: 679-750
part: Chapter 10 "Parameter list", first half - Section 10.1 Linac (complete) and Section 10.2 3 GeV RCS, subsections 10.2.1 to 10.2.5 (General, Optics and Dynamics, Magnets and Power Supplies, Injection, Collimator)
type: design report
topics: [rcs, j-parc, lattice-design, magnets, injection, collimation, beam-parameters, transition-energy]
---

# J-PARC TDR, Chapter 10 Parameter list, part 1 (PDF pp. 679-750)

PDF page = printed page + 32 (printed page 647 is PDF page 679). All page references below are PDF pages.

## Organization of Chapter 10

Chapter 10 is a set of parameter tables with almost no prose. It has three sections:

| Section | Content | PDF pages | Covered here |
|---|---|---|---|
| 10.1 Linac | 10.1.1 General, 10.1.2 Ion source, 10.1.3 LEBT, 10.1.4 RFQ, 10.1.5 MEBT1, 10.1.6 DTL, 10.1.7 SDTL, 10.1.8 MEBT2, 10.1.9 ACS, 10.1.10 L3BT (400 MeV beam transport to the RCS), 10.1.11 RF power source | 679-736 | yes (output beam in full, other tables one line each) |
| 10.2 3 GeV rapid-cycling synchrotron (RCS) | 10.2.1 General, 10.2.2 Optics and Dynamics, 10.2.3 Magnets and Power Supplies, 10.2.4 Injection, 10.2.5 Collimator | 737-750 | yes, complete |
| 10.2 (continued) | 10.2.6 Extraction (kickers, septum), 10.2.7 RF Cavity, 10.2.8 Beam Monitors, 10.2.9 Vacuum System | 751-764 | no: in the other part (pages 751-822) |
| 10.3 50 GeV MR | Kinematics, main parameters, insertions, beam loss, abort, lattice, emittances, space charge, magnets, power, septa, kickers, RF, slow extraction, vacuum, monitors | 765 onward | no: in the other part |

So in this page range the RCS RF, extraction, vacuum and the RCS vacuum-duct dimensions are absent; they and the whole 50 GeV MR are in the second half (pages 751-822). The RCS tables in this range are transcribed completely below. The table in progress at the end of the range (Table 10.2.5.1, Collimator, p. 750) is complete on p. 750; p. 751 starts Section 10.2.6.

## Summary

This part of the TDR is the parameter list for the J-PARC linac and for the first half of the 3 GeV RCS. The linac delivers H- at 400 MeV (initial operation at 181 MeV), 50 mA peak, 500 us macropulse, 25 Hz to the RCS, with normalized 99% transverse emittance below 4 pi mm mrad and momentum spread within +/-0.1% (p. 679). The RCS has circumference 348.333 m, three-fold super-periodicity with each superperiod made of a dispersion-free 3-cell straight and an arc of two 3-cell FODO modules, transition gamma 9.14 and momentum compaction 0.012, so it stays below transition from 0.4 to 3 GeV (p. 740). It accelerates 8.3e13 protons per pulse at 25 Hz with a sinusoidal ramp (p. 738). The ring has 24 bending magnets (rho = 12.578 m, 1.1 T at 3 GeV, gap 210 mm, core 3 m), 60 quadrupoles in 7 families on 4 magnet types with bore diameters 290 to 410 mm, 18 sextupoles and 54 correctors (pp. 742-744). All magnets are driven by 25 Hz resonant networks (pp. 745-746). Injection uses horizontal shift and paint bumps, vertical bumps, one septum and carbon stripping foils of 290 ug/cm2 (pp. 747-749). Transverse painting goes to 216 pi mm mrad, the collimators are set at 324 pi mm mrad and the physical aperture is above 486 pi mm mrad (p. 741). The collimator system has 3 tungsten scrapers and 5 copper absorbers (p. 750).

## Key numbers

| Quantity | Value | Units | Context | Page |
|---|---|---|---|---|
| RCS circumference | 348.333 | m | | 738 |
| RCS average radius | 55.44 | m | | 738 |
| Injection kinetic energy | 0.181 / 0.4 | GeV | initial / final linac | 738 |
| Extraction kinetic energy | 3.0 | GeV | | 738 |
| Particles per pulse | 8.3e13 | protons | | 738 |
| Repetition rate | 25 | Hz | sinusoidal ramp, 20 ms up, 20 ms down | 738 |
| Super-periodicity | 3 | | | 740 |
| Superperiod | 3-cell straight + 2 modules of 3-cell FODO arc | | | 740 |
| Operating point | (6.68, 6.27) | | (nu_x, nu_y) | 740 |
| Max beta in arc | 26.3 / 26.3 | m | x / y | 740 |
| Max dispersion in arc | 5.555 | m | | 740 |
| Max beta in insertion | 26.3 / 26.3 | m | x / y | 740 |
| Max dispersion in insertion | 0.0 | m | dispersion-free straights | 740 |
| Natural chromaticity | -8.5 / -8.8 | | x / y | 740 |
| Transition gamma | 9.14 | | real, above extraction gamma 4.197 | 740 |
| Momentum compaction | 0.012 | | | 740 |
| Painted emittance | 216 | pi mm mrad | unnormalized, at injection | 741 |
| Collimator acceptance | 324 | pi mm mrad | | 741 |
| Physical aperture | > 486 | pi mm mrad | | 741 |
| Incoherent space charge tune shift at injection | -0.15 / -0.15 | | with 1st + 2nd harmonic RF | 741 |
| Bending magnets | 24 | | rho 12.578 m, gap 210 mm, core 3000 mm | 742 |
| Dipole field | 0.27 / 1.1 | T | 400 MeV / 3 GeV | 742 |
| Quadrupoles | 60 | | 7 families, 4 types, bore 290-410 mm | 743 |
| Max quad gradient at 3 GeV | 4.21 | T/m | QDN | 743 |
| Sextupoles | 18 | | 3 families of 6 | 744 |
| Bending-magnet network | 25 meshes, 63 mH magnet + 63 mH choke + 1287 uF per mesh | | 25 Hz resonance | 745 |
| Stripping foil | carbon, 290 | ug/cm2 | 99.7% charge exchange | 749 |
| Collimator power | primary 80 W, secondary 4 kW total | | | 750 |
| Linac peak current | 50 (30 initially) | mA | | 679 |
| Linac normalized 99% emittance at ring injection | < 4 | pi mm mrad | | 679 |
| Linac momentum spread at ring injection | < +/-0.1 | % | | 679 |

## Content

### 10.1 Linac

Only the beam delivered to the RCS is transcribed. Each other linac table gets one line. The linac pages were read from the text layer; pages 679-681, 723, 730-732 were also checked as images.

#### 10.1.1 General

Table 10.1.1.1 Linac main parameters (p. 679), complete:

| Parameter | Value | Unit | Comment |
|---|---|---|---|
| Ion species | H- | | |
| Output energy | 400 | MeV | |
| Injection energy to ring (3 GeV RCS) | 400 | MeV | |
| Peak current at injection *1 | 50 | mA | |
| Macropulse duration | 500 | usec | |
| Repetition *2 | 50 | Hz | |
| Ring injection cycle | 25 | Hz | |
| Ring injection pulse length | 455 | nsec | |
| Ring injection kicker gap | 358 | nsec | |
| Ring filling fraction *3 | 56 | % | |
| Beam duty factor after chopping | 1.4 | % | with 50 Hz |
| Average beam current after chopping | 700 | uA | with 50 Hz |
| Transverse emittance at ring injection *4 | < 4 | pi mm mrad | |
| Momentum spread at ring injection | < +/-0.1 | % | |
| Total length *5 | 248 | m | |
| Beam floor distance *6 | 1.5 / 1.2 | m | |

Notes (p. 679): *1 Operation starts at 30 mA peak, raised to 50 mA after the front-end upgrade. *2 25 Hz goes to the 3 GeV RCS and the other 25 Hz to ADS. *3 Same as the chopping factor. *4 99%, normalized. *5 Excluding L3BT. *6 1.2 m for ACS and L3BT.

Note (not in source): 455 ns + 358 ns = 813 ns, which is the RCS revolution time at 400 MeV divided by 2 (1629.5 ns / 2 = 814.7 ns); the filling fraction 455/813 = 56%. This suggests two chopped bunch trains per turn (harmonic 2), consistent with 56% chopping.

Table 10.1.1.2 Main parameters of each linac section (p. 680): RFQ / DTL / SDTL / ACS output energy 3 / 50 / 191 / 400 MeV, frequency 324 / 324 / 324 / 972 MHz, total length 3.1 / 27.1 / 91.2 / 108.3 m, plus structure length, tank, cell and klystron counts, fields, phases and powers.

Table 10.1.1.3 Beam emittances at DTL input (p. 680): rms and 99% transverse and longitudinal emittances at 3 MeV (horizontal rms 0.200 pi mm mrad).

Table 10.1.1.4 Beam emittances at ACS output (p. 681), complete. This is the 400 MeV beam sent to the L3BT and the RCS:

| Parameter | Value | Unit |
|---|---|---|
| Horizontal (rms) | 0.252 | pi mm mrad |
| Horizontal (99%) | 3.80 | pi mm mrad |
| Vertical (rms) | 0.242 | pi mm mrad |
| Vertical (99%) | 3.49 | pi mm mrad |
| Longitudinal (rms) | 0.672 | pi MeV deg |
| Longitudinal (99%) | 10.9 | pi MeV deg |

The table does not say whether the transverse values are normalized. Note (not in source): Table 10.1.1.1 gives "< 4 pi mm mrad, 99%, normalized" at ring injection (p. 679), which matches the 99% values here if they are normalized.

Table 10.1.1.5 Output energy spread at ACS output (p. 681), complete:

| Parameter | Value | Unit |
|---|---|---|
| 90 % full energy width | 0.695 | MeV |
| 99 % full energy width | 1.31 | MeV |

Note (not in source): at 400 MeV, dp/p = (1/beta^2) dE/E_total = dE/(beta^2 E) with E = 1338.27 MeV, beta^2 = 0.5085: 1.31 MeV full width gives dp/p = 1.93e-3 full, i.e. +/-0.096%, consistent with "< +/-0.1%" on p. 679.

#### 10.1.2 Ion source

- Table 10.1.2.1 Ion source main parameters (p. 682): volume-production H- source, 50 keV extraction, 55 mA peak, 18 day operation / 3 day maintenance.
- Table 10.1.2.2 Vacuum system parameters (p. 682): < 1e-2 Pa, two turbo pump systems.

#### 10.1.3 LEBT

- Table 10.1.3.1 LEBT main parameters (p. 683): 0.6 m, 50 keV, 55 mA, two solenoids, one pre-chopper induction cavity.
- Table 10.1.3.2 Pre-chopper parameters (p. 683): energy-modulation induction cavity, 50 ns rise/fall, 50-70% beam-on duty factor.
- Table 10.1.3.3 Magnet parameters (p. 684): solenoids, 25 mm bore radius, 110 mm long, 1.1 T max.
- Table 10.1.3.4 Magnet power source parameters (p. 684): 2 DC supplies, 840 A max.
- Table 10.1.3.5 Beam monitor parameters (p. 685): current transformer, Faraday cup, double-slit emittance monitor.
- Table 10.1.3.6 Beam stopper parameters (p. 686): tungsten, 100 W.
- Table 10.1.3.7 Vacuum system parameters (p. 686): < 1e-4 Pa.

#### 10.1.4 RFQ

- Table 10.1.4.1 50 mA RFQ main parameters (p. 687): 4-vane, 324 MHz, 0.05 to 3 MeV, 3.944 m, 94% transmission, 53 mA in / 50 mA out.
- Table 10.1.4.2 RF power supply parameters (p. 688): one 3.0 MW klystron, two coaxial loop couplers.
- Table 10.1.4.3 Vacuum system parameters (p. 688): < 1e-5 Pa, 6 turbo systems.

#### 10.1.5 MEBT1

- Table 10.1.5.1 MEBT1 main parameters (p. 689): 3.0 m, 3 MeV, 2 bunchers, 2 choppers, 8 quadrupoles.
- Table 10.1.5.2 Buncher parameters (p. 690): re-entrant single-gap 324 MHz cavities.
- Table 10.1.5.3 Chopper parameters (p. 691): RFD (radio-frequency deflector) cavities, 15 ns rise/fall, 56% beam-on duty factor.
- Table 10.1.5.4 RF power supply parameters (p. 691): 3 solid-state amplifiers (10 kW x 2, 30 kW x 1).
- Table 10.1.5.5 Magnet main parameters (p. 692): quadrupoles Q1-Q8 and one 45 deg bending magnet.
- Table 10.1.5.6 Quadrupole magnet parameters (p. 693): gradients, lengths, apertures, coils of Q1-Q8.
- Table 10.1.5.7 Bending magnet parameters (p. 694): 3 MeV, 0.7388 T, 45 deg, rho 262.82 mm.
- Table 10.1.5.8 Magnet power source parameters (p. 695): DC supplies for quads, steerers, bend.
- Table 10.1.5.9 Magnet and cavity setting for three kinds of peak current (p. 696): element-by-element MEBT1 layout (drifts, Q1-Q8, bunchers, RFDs) with settings for 0, 10, 50 mA.
- Table 10.1.5.10 Beam monitor parameters (pp. 697-698): loss monitors, CTs, phase monitors, BPMs, wire scanners, bunch-length monitor, emittance monitor.
- Table 10.1.5.11 Beam stopper and scraper parameters (p. 699): tungsten stopper 8 kW, scraper 0.8 kW for chopped beam.
- Table 10.1.5.12 Vacuum system parameters (p. 699): 1e-5 Pa.

#### 10.1.6 DTL

- Table 10.1.6.1 DTL main parameters (p. 700): 3 tanks, 3 to 50 MeV, 27.12 m, 146 cells.
- Table 10.1.6.2 RF cavity parameters (p. 701): 324 MHz, E0 2.5-2.9 MV/m, bore 6.5-13 mm, 5.7 MW peak RF.
- Table 10.1.6.3 Parameters of each DTL tank (p. 702): per-tank energies, lengths, cells, powers.
- Table 10.1.6.4 RF power supply parameters (p. 703): 3 klystrons, 3.0 MW.
- Table 10.1.6.5 Magnet parameters (p. 703): FODO 2 beta-lambda period, 149 quads inside drift tubes.
- Table 10.1.6.6 Normalized 90% acceptance (p. 703): 8.7 / 8.8 pi mm mrad, 9.9 pi MeV deg.
- Table 10.1.6.7 Magnet power supply parameters (p. 704): 149 pulsed supplies, 1000 A.
- Table 10.1.6.8 Beam monitor parameters (p. 704).
- Table 10.1.6.9 Vacuum system parameters (p. 705): 3e-6 Pa.

#### 10.1.7 SDTL

- Table 10.1.7.1 SDTL main parameters (p. 705): 16 modules, 50.1 to 190.8 MeV, 91.2 m, 62 quads.
- Table 10.1.7.2 RF cavity parameters (p. 706): 2 tanks per module, 5 cells per tank, 23.6 MW peak RF.
- Table 10.1.7.3 Parameters of each SDTL tank (p. 707): per-tank energy, beta, field, lengths and power for 32 tanks.
- Table 10.1.7.4 RF power supply parameters (p. 708): 16 klystrons, 3.0 MW.
- Table 10.1.7.5 Magnet parameters (p. 708): quadrupole doublets between tanks, 20.5 mm bore radius, 8 steering sets.
- Table 10.1.7.6 Normalized 90% acceptance (p. 709): 21.3 / 18.6 pi mm mrad, 40.4 pi MeV deg.
- Table 10.1.7.7 Magnet power supply parameters (p. 709).
- Table 10.1.7.8 Beam monitor parameters (p. 710).
- Table 10.1.7.9 Vacuum system parameters (p. 711): 3e-6 Pa.

#### 10.1.8 MEBT2

- Table 10.1.8.1 MEBT2 main parameters (p. 711): 15.9 m at 190.8 MeV, 972 MHz, 2 bunchers, 12 quads.
- Table 10.1.8.2 Buncher parameters (p. 712): ACS-type bunchers.
- Table 10.1.8.3 RF power supply parameters (p. 712): 2 klystrons, 972 MHz.
- Table 10.1.8.4 Magnet parameters (p. 713): 12 quads, 20 mm bore radius (tentative lengths).
- Table 10.1.8.5 Magnet power source parameters (p. 713): mostly N/A.
- Table 10.1.8.6 Beam monitor parameters (pp. 714-715).
- Table 10.1.8.7 Beam stopper parameters (p. 716): carbon graphite, 100 W.
- Table 10.1.8.8 Vacuum system parameters (p. 716): 3e-6 Pa.

#### 10.1.9 ACS

- Table 10.1.9.1 ACS main parameters (p. 717): 23 modules, 190.8 to 400 MeV, 108.3 m, 90 quads.
- Table 10.1.9.2 RF cavity parameters (p. 718): 972 MHz, 46 tanks of 15 cells, E0 4.26 MV/m, 43.8 MW peak RF.
- Table 10.1.9.3 RF power supply parameters (p. 719): 23 klystrons.
- Table 10.1.9.4 Magnet parameters (p. 719): quadrupole doublets, 20 mm bore radius.
- Table 10.1.9.5 Magnet power supply parameters (p. 720).
- Table 10.1.9.6 Beam monitor parameters (p. 721).
- Table 10.1.9.7 Vacuum system parameters (p. 722): 3e-6 Pa.

#### 10.1.10 L3BT (400 MeV linac to RCS beam transport)

- Table 10.1.10.1 L3BT main parameters (p. 723): total 190.5 m at 400 MeV; straight before arc 33.0 m (1 debuncher, 18 quads), arc 44.9 m (6 bends, 27 quads), straight after arc 59.1 m (1 debuncher, 18 quads), injection section 53.5 m (2 bends, 18 quads).
- Table 10.1.10.2 Debuncher parameters (p. 724): 2 ACS-type debuncher modules.
- Table 10.1.10.3 RF power supply parameters (p. 724): klystrons for the debunchers.
- Table 10.1.10.4 Magnet parameters (pp. 725-727): bends type A (6, 0.5 T, 15 deg, 94 mm gap) and B (2, 0.5 T, 8.8 deg, 120 mm gap); quads types A to H (bore radius 39 to 105 mm); 15 steering sets.
- Table 10.1.10.5 Magnet power source parameters (p. 728).
- Table 10.1.10.6 Beam monitor parameters (pp. 729-730).
- Table 10.1.10.7 Halo scraper parameters (p. 730): no longitudinal scraper; 8 transverse carbon-foil (charge-exchange) scrapers in the straight after the arc, 2 kW to dump D400-4a.
- Table 10.1.10.8 Beam dump parameters (p. 731): 5 dumps stated, 4 listed (D400-2 0.6 kW, D400-3b 5.4 kW, D400-4a 2.0 kW, D400-4b 0.6 kW).
- Table 10.1.10.9 Vacuum system parameters (p. 732): < 1e-6 Pa.

#### 10.1.11 RF power source

- Table 10.1.11.1 RF main parameters (p. 732): 324 / 972 MHz, 50 Hz, 620 us, 3.1% RF duty, 56% chopping ratio, 20 + 26 klystrons.
- Table 10.1.11.2 Specifications of 324 MHz solid state amplifiers (p. 733).
- Table 10.1.11.3 Specifications of 324 MHz klystrons (p. 734): 3.0 MW saturated.
- Table 10.1.11.4 Specifications of 972 MHz solid state amplifiers (p. 735).
- Table 10.1.11.5 Specifications of 972 MHz klystrons (p. 735): 3.0 MW saturated.
- Table 10.1.11.6 Specifications of klystron DC power supplies (p. 736).
- Table 10.1.11.7 Specifications of M-anode modulators (p. 736).

### 10.2 3 GeV rapid-cycling Synchrotron Parameters and Specifications

All RCS tables in this range were read as page images and are transcribed completely, as printed. Obvious misprints are kept and flagged in "Note (not in source)" lines.

#### 10.2.1 General

Table 10.2.1.1 Kinematical Table (*1) (p. 737):

| 0.181GeV | 0.4 GeV | 3 GeV |
|---|---|---|
| Kinetic Energy (GeV) | 0.400 | 3.000 |
| Total Energy (GeV) | 1.338272 | 3.938272 |
| Momentum (GeV/c) | 0.954263 | 3.824871 |
| Br (Tm) | 3.183078 | 12.75840 |
| g | 1.426316 | 4.197366 |
| b | 0.7130560 | 0.971205 |
| bg | 1.017043 | 4.076504 |
| bg^2 | 1.450625 | 17.11058 |

(*1) Where proton mass = 0.93827231 x 10^9 eV/c^2, speed of light = 2.99792458 x 10^8 m/s, unit charge = 1.60217733 x 10^-19 C.

"Br" is the magnetic rigidity B rho, "g" is gamma, "b" is beta (as printed, the Greek letters are rendered as Latin). The header cell "0.181GeV" sits in the label column; the table gives no values for 0.181 GeV.
Note (not in source): with the printed constants, at 0.181 GeV kinetic energy: gamma = 1.192908, beta = 0.545228, beta*gamma = 0.650407, p = 0.610259 GeV/c, B rho = 2.03560 T m. My check of the 0.4 and 3 GeV columns reproduces the printed values.

Table 10.2.1.2 Main Parameters of 3 GeV Rapid-cycling Synchrotron (p. 738):

| Parameter | | value |
|---|---|---|
| Circumference | | 348.333 m |
| Average Radius | | 55.44 m |
| Injection Energy | | 0.181/0.4 GeV |
| Extraction Energy | | 3.0 GeV |
| Particle Per Pulse | | 8.3 x 10^13 |
| Revolution Period | at Injection | 1.629 ms |
| | at Extraction | 1.196 ms |
| Repetition Rate | | 25 Hz |
| Ramping Pattern | | Sinusoid |
| | Injection | ~500 ms |
| | Acceleration | 20 ms |
| | Decreasing Field | 20 ms |
| Average Current | | 333 mA |
| Circulating Current | at Injection | 8.2 A |
| | at Extraction | 11.1 A |
| Bunching Factor | at Injection, fundamental | 0.3 |
| | at Injection, with 2nd harmonics | 0.4 |
| | at Extraction | 0.056 |
| | at Extraction, for 3GeV users | 0.2 |
| | at Extraction, for 50GeV ring | 0.3 |

Note (not in source), unit misprints in this table: (a) the revolution periods must be microseconds: 348.333 m / (0.713056 c) = 1.6295 us at 400 MeV and 348.333 m / (0.971205 c) = 1.1964 us at 3 GeV; (b) "~500 ms" injection cannot fit in a 40 ms cycle; it is consistent with the 500 us linac macropulse (p. 679), so it is presumably ~500 us; (c) average current 8.3e13 x 25 Hz x 1.602e-19 C = 3.32e-4 A = 333 uA, not mA; (d) circulating currents check: 8.3e13 x e / 1.6295 us = 8.16 A and / 1.1964 us = 11.11 A, matching 8.2 A and 11.1 A. The extraction bunching factor 0.056 has no comment on how it relates to 0.2 and 0.3.

Note (not in source): beam power at 3 GeV = 8.3e13 x 3 GeV x 1.602e-19 J/eV x 25 Hz = 1.0 MW.

Table 10.2.1.3 Usage of Insertion (p. 739):

| Section | Use |
|---|---|
| Section I | Injection, Collimation |
| Section E | Fast Extraction |
| Section R | RF Acceleration |

Table 10.2.1.4 Beam Dump System (p. 739):

| Dump System | |
|---|---|
| at Injection Energy | Dump System downstream (3NBT), < 4 kW |
| at Extraction Energy | Dump System downstream (3NBT), < 4 kW |
| | Utilize Neutron Target (*2), < 1 MW |

Footnote (*2) is not printed on this page. 3NBT is the 3 GeV RCS to neutron target beam transport (name as used in the source; not defined in this range).

#### 10.2.2 Optics and Dynamics

Table 10.2.2.1 Lattice Parameters (p. 740):

| Parameter | | value |
|---|---|---|
| Super Periodicity | | 3 |
| Unit Period | | Insertion + Arc |
| Unit Module | | (3-Cell Straight + 3-Cell FODO x 2 module arc) x 3 |
| In Arc (*1) | Maximum beta Function | 26.3 m / 26.3 m |
| | Maximum eta Function | 5.555 m |
| In Insertion (*1) | Maximum beta Function | 26.3 m / 26.3 m |
| | Maximum eta Function | 0.0 m |
| Chromaticity | X | -8.5 |
| | Y | -8.8 |
| Transition gamma | | 9.14 |
| Momentum compaction | | 0.012 |

(*1) When the operating point is (6.68, 6.27).

The two beta values are presumably horizontal / vertical (order not stated). eta is the dispersion function. The transition gamma is real and positive.
Note (not in source): 1/gamma_t^2 = 1/9.14^2 = 0.01197, consistent with the printed momentum compaction 0.012. Extraction gamma 4.197 is below gamma_t = 9.14, so the RCS does not cross transition; at 3 GeV, eta_slip = 1/gamma^2 - alpha_c = 0.0568 - 0.012 = 0.0448 (below transition, positive in this sign convention). The cell count is 3 x (3 + 6) = 27 cells; this structure (dispersion-free straights, arcs of 2 x 3 FODO cells with 3-fold symmetry) is stated here only as cell counts; the lattice element sequence is not in this chapter.

Table 10.2.2.2 Emittances and Momentum Spread (*1) (p. 741):

| Parameter | | value |
|---|---|---|
| Transverse Emittance (*2) | Injection beam | 4 pi mm-mrad (normalized value 4 pi mm-mrad) |
| Painting | | 216 pi mm-mrad |
| Extraction | for 3GeV users | 81 pi mm-mrad |
| | for 50GeV ring | 54 pi mm-mrad |
| Collimation | | 324 pi mm-mrad |
| Physical Aperture | | > 486 pi mm-mrad |
| Longitudinal Emittance | at Injection | 3.5 eV s (*4) |
| | at Extraction | 5 eV s |

Footnotes as printed: (*2) Horizontal and vertical emittance are equal. (*3) Assuming 50 % blow up right after injection. Footnotes (*1) and (*4) are not printed; (*3) has no visible marker in the table. The table title says "Momentum Spread" but no momentum spread is given.
Note (not in source): the ratios are 324/216 = 1.5 and 486/324 = 1.5, so the collimator sits at 1.5 times the painted emittance and the physical aperture at 1.5 times the collimator acceptance. Adiabatic damping from 400 MeV to 3 GeV scales emittance by (beta gamma)_inj / (beta gamma)_ext = 1.017043 / 4.076504 = 0.2495: 216 pi -> 53.9 pi (the printed 54 pi for the 50 GeV ring) and 324 pi -> 80.8 pi (the printed 81 pi for 3 GeV users). The "4 pi mm-mrad (normalized value 4 pi)" line is ambiguous; at 400 MeV beta gamma = 1.017 so normalized and unnormalized differ by only 1.7%.

Table 10.2.2.3 Space Charge Tune Shift (p. 741):

| Parameter | | Value | Comment |
|---|---|---|---|
| Incoherent | at Injection | -0.15 / -0.15 | with 1st + 2nd harmonic cavity |
| | | -0.2 / -0.2 | with 1st harmonic cavity |
| | at Extraction | -0.000 / -0.000 | |

#### 10.2.3 Magnets and Power Supplies

##### 10.2.3.1 Design Parameters of the 3GeV Rapid-cycling Synchrotron Magnets

Table 10.2.3.1.1 Parameters of Bending Magnets (p. 742):

| Parameter | Value |
|---|---|
| Bending Radius | 12.578 m |
| Field (3 GeV) | 1.1 T |
| Field (400 MeV) | 0.27 T |
| Useful Aperture (horizontal) | 240 mm (<= 5x10^-4 at injection) |
| Gap Height | 210 mm |
| Core Length | 3000 mm |
| Number | 24 |
| Max. DC Current | 1588 A |
| Max. AC Current | 954 A |
| Turn Numb. of Coil | 36 turns/pole |
| Inductance | 63.0 mH |
| Resistance | 31.8 mOhm |
| Peak Voltage | 9432 V |
| Peak Current | 2542 A |

Note (not in source): "(<= 5x10^-4 at injection)" is presumably the field-quality tolerance Delta B/B over the 240 mm useful aperture at injection field; the source does not say. Checks: 24 bends of 2 pi/24 = 15 deg each; arc length per bend = 12.578 m x 0.2618 rad = 3.293 m (the core is 3.000 m). B rho / rho = 12.7584 / 12.578 = 1.014 T at 3 GeV and 3.1831 / 12.578 = 0.253 T at 400 MeV, about 7-8% below the printed 1.1 T and 0.27 T (the printed fields may include margin or refer to a different length definition; the source does not explain). Peak current = DC + AC = 1588 + 954 = 2542 A; minimum current = 1588 - 954 = 634 A, ratio 634/2542 = 0.249, matching 0.27/1.1 = 0.245 and the momentum ratio 0.2495. Peak voltage omega L I_AC = 2 pi x 25 Hz x 0.063 H x 954 A = 9441 V, matching 9432 V.

Table 10.2.3.1.2 Parameters of Quadrupole Magnets (I) (p. 743):

| Magnet Type | A | B | C | D |
|---|---|---|---|---|
| Family | QFN, QDN, QDX | QFM | QFX | QFL, QDL |
| Number | 33 | 3 | 12 | 12 |
| Useful Aperture (mm) (horizontal) | 264 (<= 5x10^-4) | (blank) | (blank) | 376 (<= 5x10^-4) |
| Bore Diameter (mm) | 290 | 330 | 330 | 410 |
| Core Length (mm) | 700 | 900 | 500 | 900 |
| Turn Numb. of Coil (turns/pole) | 32 | 32 | 32 | 32 |
| Inductance [mH] | 48.4 | 48.0 | 26.7 | 36.3 |
| Resistance [mOhm] | 42.8 | 49.1 | 36.4 | 49.4 |

Table 10.2.3.1.3 Parameters of Quadrupole Magnets (II) (p. 743):

| Family | QFN | QDN | QFX | QDX | QFL | QDL | QFM |
|---|---|---|---|---|---|---|---|
| Number | 12 | 12 | 12 | 9 | 6 | 6 | 3 |
| Magnet-Type | A | A | C | A | D | D | B |
| Field Gradient [T/m], 3GeV | 4.08 | -4.21 | 4.06 | -3.79 | 2.89 | -2.92 | 2.93 |
| Field Gradient [T/m], 400MeV | 1.02 | -1.05 | 1.01 | -0.95 | 0.72 | -0.73 | 0.73 |
| Max Current [A] | 1068 | 1099 | 1374 | 992 | 1508 | 1528 | 992 |
| Min Current [A] | 266 | 274 | 343 | 247 | 376 | 381 | 247 |
| DC Current [A] | 667 | 687 | 858 | 620 | 942 | 955 | 620 |
| AC Current [A] | 401 | 413 | 515 | 372 | 566 | 573 | 372 |
| Peak Voltage [V] (printed "Veak Voltage") | 3045 | 3136 | 2161 | 2829 | 3228 | 3270 | 2809 |

(The header rows Family / Number / Magnet-Type are repeated at the bottom of the printed table.)

Note (not in source): totals 12+12+12+9+6+6+3 = 60 quadrupoles; type A count 33 = QFN 12 + QDN 12 + QDX 9; type D count 12 = QFL 6 + QDL 6. Gradient ratio 3 GeV / 400 MeV = 4.0, equal to the rigidity ratio 12.7584/3.1831 = 4.008. Normalized strengths at 3 GeV, k = G / (B rho) with B rho = 12.7584 T m: QFN 0.320, QDN -0.330, QFX 0.318, QDX -0.297, QFL 0.227, QDL -0.229, QFM 0.230 m^-2. Pole-tip field at 3 GeV, G x bore radius: QDN 4.21 x 0.145 = 0.61 T, QFX 4.06 x 0.165 = 0.67 T, QDL 2.92 x 0.205 = 0.60 T, QFM 2.93 x 0.165 = 0.48 T. The integrated strengths use core length; effective lengths are not given. The family names suggest N = normal arc cell, X = arc cell next to the straight, L and M = long straight insertion; this reading is mine, not the source's.

Table 10.2.3.1.4 Parameters of sextupole Magnets (p. 744):

| Family | SDA | SFX | SDB |
|---|---|---|---|
| Number | 6 | 6 | 6 |
| Field Gradient [T/m^2], 3GeV | -0.9 | -13.3 | -10.2 |
| Field Gradient [T/m^2], 400MeV | -2.73 | -3.31 | -2.54 |
| Bore Diameter (mm) | 290 | 330 | 290 |
| Core Length (mm) | 400 | 400 | 400 |
| Turn Numb. of Coil (turns/pole) | 13 | 13 | 13 |

Note (not in source): for SFX and SDB, 3 GeV / 400 MeV = 4.02, the rigidity ratio. For SDA, 3 GeV is printed as -0.9 while 4.008 x (-2.73) = -10.9; the printed -0.9 is probably a misprint of -10.9, but the page shows -0.9. All three families have negative printed gradients, including the "SF" family SFX; the sign convention is not stated.

Table 10.2.3.1.5 Parameters of Correction Magnets (p. 744):

| Family | CH | CV | CH | CV |
|---|---|---|---|---|
| Number | 21 | 21 | 6 | 6 |
| Field [T], 3GeV | 0.045 | 0.045 | 0.045 | 0.045 |
| Field [T], 400MeV | 0.01 | 0.01 | 0.01 | 0.01 |
| Gap Height (mm) | 330 | 330 | 410 | 410 |
| Core Length (mm) | 100 | 100 | 100 | 100 |
| Turn Numb. of Coil (turns/pole) | 107 | 107 | 107 | 107 |

(The text layer reads the first count as "2"; the image shows 21.)
Note (not in source): kick per corrector at 3 GeV = 0.045 T x 0.1 m / 12.758 T m = 0.35 mrad (using core length).

##### 10.2.3.2 Power Requirements of the 3GeV Rapid-cycling Synchrotron Magnets

Table 10.2.3.2.1 Parameters of Bending Magnet Resonant Network (p. 745):

| Parameter | Value |
|---|---|
| Total Number of magnets | 24 + 1 (monitor) = 25 |
| Number of magnets per mesh | 1 |
| Number of Meshes | 25 |
| Magnet Inductance | 63 mH |
| Choke Inductance | 63 mH / mesh |
| Resonant Capacitor | 1287 uF / mesh |
| Voltage per mesh (printed "par mesh") | 9913 V |

Table 10.2.3.2.2 Parameters of Bending Magnet Power Supplies (p. 745):

| Parameter | | Value |
|---|---|---|
| DC Power Supply | Max Voltage | 2661 V |
| | Max Current | 1667 A |
| | Max Power | 4436 kW |
| AC Power Supply | Max Voltage | 5204 V |
| | Max Current | 1417 A |
| | Max Power (Average) | 2607 kW |

Table 10.2.3.2.3 Parameters of Quadrupole Magnet Power Supplies (p. 746):

| Family | PS-QFN, PS-QDN | PS-QFX | PS-QDX | PS-QFL, PS-QDL | PS-QFM |
|---|---|---|---|---|---|
| Total Number of magnets | 12 | 12 | 9 | 6 | 3 |
| Number of magnets per mesh | 2 | 2 | 3 | 2 | 1 |
| Number of Meshes | 6 | 6 | 3 | 3 | 3 |
| Magnet Inductance [mH] | 48.4 | 26.7 | 48.4 | 36.3 | 48 |
| Choke Inductance per mesh [mH] | 96.8 | 56.8 | 145.2 | 72.6 | 48 |
| Resonant Capacitor per mesh [uF] | 837 | 1472 | 558 | 1116 | 1689 |
| Voltage per mesh [V] | 7222 | 4968 | 9757 | 7515 | 3226 |
| Max Current [A] | 1265 | 1579 | 1141 | 1757 | 1141 |
| Min Current [A] | 315 | 394 | 285 | 439 | 285 |
| DC Current [A] | 790 | 987 | 713 | 1098 | 713 |
| AC Current [A] | 475 | 592 | 428 | 659 | 428 |
| Power (Average) [kW] | 779 | 834 | 486 | 710 | 193 |

The Min Current row is printed in a different font and misaligned (values 315, 394, 285, 439 and a wrapped 285). The column assignment above is mine, confirmed by Min = DC - AC for every column (790-475 = 315, 987-592 = 395, 713-428 = 285, 1098-659 = 439, 713-428 = 285). Max = DC + AC also holds. For PS-QFN/PS-QDN, 6 meshes x 2 magnets = 12 magnets, equal to the size of one family (QFN or QDN have 12 each), so the column apparently describes one network per family; the source does not say. The power-supply currents (e.g. QFN max 1265 A) differ from the magnet currents in Table 10.2.3.1.3 (QFN max 1068 A); the source does not explain the difference.

Note (not in source): every network resonates at 25 Hz if the resonant capacitor is taken with the magnet string inductance in parallel with the choke, f = 1 / (2 pi sqrt(L_par C)), L_par = L_m L_ch / (L_m + L_ch), L_m = magnets per mesh x magnet inductance. Bends: L_par = 31.5 mH, C = 1287 uF, f = 25.0 Hz. QFN/QDN: 48.4 mH, 837 uF, 25.0 Hz. QFX: 2 x 26.7 = 53.4 mH parallel 56.8 mH = 27.5 mH, 1472 uF, 25.0 Hz. QDX: 72.6 mH, 558 uF, 25.0 Hz. QFL/QDL: 36.3 mH, 1116 uF, 25.0 Hz. QFM: 24 mH, 1689 uF, 25.0 Hz. This is the standard resonant (White-type) network used for a DC-biased sinusoidal magnet cycle.

#### 10.2.4 Injection

Table 10.2.4.1 Parameters of Horizontal Bump Magnet (p. 747):

| Element | Parameter | value |
|---|---|---|
| Horizontal bumps (shift bump) | length | 0.5 m (0.25 x 2) |
| | number | 4 |
| | magnetic field | 0.2 T (max) |
| | deflection angle | 26 mrad (max) |
| | gap height | 290 mm |
| | gap width | 486 mm |
| | coil thickness | 10 mm |
| | maximum current | 46.2 kA T |
| Horizontal bumps (paint bump) | length | 0.8 m (0.4 x 2) |
| | number | 4 |
| | magnetic field | 0.22 T |
| | deflection angle | 55 mrad |
| | gap height | 320 mm |
| | gap width | 586 mm |
| | coil thickness | 10 mm |
| | maximum current | 56 kA T |

"kA T" is printed as the unit of maximum current; it presumably means kA-turns (ampere-turns). Note (not in source): at 400 MeV, B rho = 3.183 T m: shift bump 0.2 T x 0.5 m / 3.183 = 31 mrad, paint bump 0.22 T x 0.8 m / 3.183 = 55 mrad (matches). The printed 26 mrad for the shift bump corresponds to 0.166 T over 0.5 m; the source does not reconcile this.

Table 10.2.4.2 Parameters of Vertical Bump Magnet (p. 748):

| Element | Parameter | value |
|---|---|---|
| Vertical bumps | length | 0.3 m |
| | number | 2 |
| | magnetic field | 0.1 T |
| | deflection angle | 4.5 mrad |
| | gap height | 120 mm |
| | gap width | 200 mm |
| | coil thickness | 10 mm |
| | maximum current | 9.6 kA T |

Note (not in source): 0.1 T x 0.3 m / 3.183 T m = 9.4 mrad, not 4.5 mrad; the printed values are not mutually consistent at 400 MeV (0.03 T m / 4.5 mrad = 6.7 T m, which matches neither 0.181 GeV nor 0.4 GeV rigidity). Kept as printed.

Table 10.2.4.3 Parameters of Injection Septum Magnet (p. 748):

| Element | Parameter | Value |
|---|---|---|
| SM-1 | length | 1.5 m (x1) |
| | magnetic field | 0.453 T |
| | deflection angle | ** mrad |
| | gap height | ** mm x ** mm |
| | gap width | ** mm |
| | coil thickness | ** mm |
| | maximum current | **** kA T |
| | total power loss | **** kW |

The asterisks are printed: these values were not fixed at the time of the report. Note (not in source): 0.453 T x 1.5 m / 3.183 T m = 213 mrad at 400 MeV.

Table 10.2.4.4 Parameters of Charge exchange foil (p. 749):

| | Parameter | value |
|---|---|---|
| 1st foil | material | carbon |
| | foil thickness | 290 ug/cm^2 |
| | efficiency of charge exchange | 99.7 % |
| 2nd foil, 3rd foil | material | carbon |
| | foil thickness | > 290 ug/cm^2 |
| | efficiency of charge exchange | > 99.7 % |

Table 10.2.4.5 Parameters of H0 dump (p. 749):

| Parameter | | value |
|---|---|---|
| Structure | | Steel + Concrete (printed "Steal") |
| Size | Steel | r = 1200, z = 2500 |
| | Concrete | r = 3500, z = 5500 |
| Weight | Steel | 82.7 t |
| total power loss | | 1 kW |

Units of r and z are not printed (presumably mm). Text below the table: "Carbon beam stopper and steel radiation shield are included in the skeleton construction of the tunnel." (p. 749)

#### 10.2.5 Collimator

Table 10.2.5.1 Parameters of Collimator (p. 750):

| Element | Parameter | Value, Comment |
|---|---|---|
| Primary collimator (Scraper) | Material | tungsten |
| | Structure | thin plate |
| | Size (Horizontal and Vertical) | H 100 mm x W 60 mm x D 1 mm |
| | Size (longitudinal) | H 100 mm x W 60 mm x D 0.1 mm |
| | Number | 3 (Horizontal, vertical, longitudinal) |
| | Total power loss | 80 W |
| | Weight | 10 t (include outer radiation shield) |
| Secondary collimator (absorber) | Material | copper |
| | Structure | Rectangular block |
| | Size | H 100 mm x W 60 mm x D 200 mm |
| | Number | 5 |
| | Total power loss | 4 kW |
| | Absorption capacity per collimator | 1.2 kW |
| | Weight | 10 t (include outer radiation shield) |

"D" is the depth along the beam. Note (not in source): the 4 kW collimator loss is 0.4% of the 1 MW beam power at 3 GeV, or 3% of the injected beam power at 400 MeV (8.3e13 x 0.4 GeV x 25 Hz = 133 kW).

Section 10.2.6 Extraction starts on p. 751 (outside this range).

## Design recipes and rules

The chapter is a parameter list and gives no procedures. The following relations are visible in the numbers (they are my reading, checked by arithmetic above):

1. Aperture hierarchy: painted emittance x 1.5 = collimator acceptance; collimator acceptance x 1.5 = physical aperture (216 / 324 / >486 pi mm mrad, p. 741).
2. Extracted emittance = collimator or painted emittance damped by (beta gamma)_inj / (beta gamma)_ext (p. 741, p. 737).
3. Magnets are powered with DC bias plus 25 Hz AC (min = DC - AC, max = DC + AC), with the minimum-to-maximum current ratio equal to the injection-to-extraction rigidity ratio (pp. 742-746).
4. Each resonant mesh: capacitor chosen so that C with (magnet string || choke) resonates at the repetition rate; one dipole per mesh, 2 to 3 quadrupoles per mesh (pp. 745-746).
5. Lattice: below transition by a large margin (gamma_t = 9.14 vs gamma_ext = 4.20), dispersion-free straights for injection, collimation, extraction and RF (pp. 739-740).

## Relevance to the Booster replacement design

Requirements from master_prompt.txt:

1. Circumference 474.2 m: J-PARC RCS is 348.333 m with 3 superperiods (p. 738). Not directly applicable; the superperiod structure (3-cell dispersion-free straight + 2 x 3-cell FODO arc modules) is a template that could be scaled (p. 740).
2. Dipole field < 1.4 T: RCS dipoles run at 1.1 T at 3 GeV (0.27 T at 400 MeV), gap 210 mm, rho 12.578 m (p. 742). At 8 GeV (B rho = 29.65 T m, my number) a 1.1-1.4 T dipole needs rho = 21-27 m. Quadrupole gradients at most 4.21 T/m with 290-410 mm bores, pole tips about 0.5-0.7 T (p. 743); these large-bore, low-gradient quads show what a high-intensity RCS uses.
3. Stable Twiss: maximum beta 26.3 m in both planes, arc dispersion max 5.555 m, tunes (6.68, 6.27), chromaticity -8.5 / -8.8 (p. 740). Useful as reference values.
4. Component spacing: not given in this range (no element lengths besides core lengths: bend 3.0 m, quads 0.5-0.9 m, sextupoles 0.4 m, correctors 0.1 m, pp. 742-744).
5. 0.8 to 8 GeV: not applicable directly (0.4 to 3 GeV, energy ratio 7.5 in kinetic energy, rigidity ratio 4.0). The Booster's rigidity ratio from 0.8 to 8 GeV is 29.65/4.88 = 6.1 (my numbers), larger, so magnet DC/AC ratios and field quality at injection matter more.
6. No transition crossing: gamma_t = 9.14 with alpha_c = 0.012 (p. 740). For 8 GeV (gamma = 9.53) this gamma_t would be crossed; a Booster replacement needs gamma_t above about 10 or an imaginary gamma_t.
7. RF real estate for 20 Hz: the RCS reserves one of three straights (Section R) for RF (p. 739). RF parameters are in Section 10.2.7, in the other part (p. 755 onward). Ramp: 25 Hz sinusoid, 20 ms up and 20 ms down (p. 738).
8. Injection straight >= 8 m: injection and collimation share straight I (p. 739). Injection hardware: 4 shift bumps (0.5 m each), 4 paint bumps (0.8 m each), 2 vertical bumps (0.3 m), septum 1.5 m, 3 carbon foils, H0 dump (pp. 747-749). Collimation: 3 scrapers + 5 absorbers (p. 750). The straight length itself is not given in this range.
9. Tunnel width: not covered.
10. Minimize peak beta: J-PARC RCS reaches 26.3 m maximum in arcs and insertions (p. 740) with large apertures (physical aperture > 486 pi mm mrad, p. 741), a reference for a low-beta, large-acceptance high-intensity RCS.

Also relevant: injection with 400 MeV H- painting to 216 pi mm mrad, space charge tune shift -0.15 with 2nd harmonic RF (p. 741), resonant power-supply parameters (pp. 745-746) as a model for 20 Hz resonant powering.

## Caveats

- Several unit misprints in Table 10.2.1.2 (revolution period in "ms", injection "~500 ms", average current "333 mA"); see notes in that section (p. 738).
- SDA sextupole 3 GeV gradient printed -0.9 T/m^2, inconsistent with its 400 MeV value (p. 744).
- Shift bump and vertical bump fields, lengths and angles are not consistent with each other at 400 MeV (pp. 747-748).
- Bending fields 1.1 T / 0.27 T are 7-8% above B rho / rho (p. 742).
- Injection septum parameters mostly not fixed ("**", p. 748).
- Footnotes (*1), (*4) of Table 10.2.2.2 and (*2) of Table 10.2.1.4 are not printed (pp. 739, 741).
- Minimum current row of Table 10.2.3.2.3 is misaligned; column assignment is mine (p. 746).
- Linac tables other than the output beam were summarized from the text layer, which is mostly readable.
- The L3BT dump table states 5 dumps but lists 4 (p. 731).
- This is a 2003 design parameter set; the as-built J-PARC RCS may differ.

## References cited in the source

None in this page range.
