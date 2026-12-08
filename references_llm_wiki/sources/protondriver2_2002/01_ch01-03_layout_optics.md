---
title: Proton Driver Study II (Part 1)
authors: Edited by G.W. Foster, W. Chou, and E. Malamud for the Proton Driver Study II Group (Fermilab; group list includes members from UCLA, ORNL, U. Hawaii, Stanford U., RAL). Chapter 1 by W. Chou; Chapter 2 by R. Alber, W. Chou; Chapter 3 by A. Drozhdin, A. Garren, N. Gelfand, C. Johnstone, L. Michelotti, S. Ohnuma, G. Rees, D. Ritson
year: 2002 (May 2002)
identifier: FERMILAB-TM-2169
source_file: references/ProtonDriver2_2002.pdf
pages: 1-42
part: Front matter, Executive Summary, Part A Chapter 1 (Introduction), Chapter 2 (Machine Layout and Performance), Chapter 3 (Optics, complete, ends on PDF p. 42)
type: design report
topics: [lattice-design, transition-energy, momentum-compaction, fmc-lattice, proton-driver, rcs, apertures, existing-booster]
---

# Proton Driver Study II (Part 1), FERMILAB-TM-2169: front matter, Chapters 1 to 3

Page offset: PDF p. 7 = printed p. v; PDF p. 10 = printed 1-1; PDF p. 14 = printed 2-1; PDF p. 22 = printed 3-1; PDF p. 42 = printed 3-21. Chapter 4 starts on PDF p. 43 (printed 4-1). All page references below are PDF pages.

Note (not in source): the task assignment said Chapter 4 starts at about PDF p. 37. It actually starts at PDF p. 43; Chapter 3 occupies PDF pp. 22-42, so this page covers PDF pp. 1-42.

## Summary

FERMILAB-TM-2169 (May 2002) is the second Fermilab Proton Driver design study (PD2). Part A (Chapters 1-12) is an 8 GeV rapid cycling synchrotron that replaces the Fermilab Booster, with the same circumference as the Booster (474.2 m), 15 Hz repetition rate, 2.5e13 protons per cycle and 0.5 MW beam power, injected at 600 MeV by an extended linac (p. 7, p. 10, p. 17-19). The ring is a racetrack with superperiodicity 2: two 161.66 m arcs (180 deg each) and two 75.44 m dispersion-free straight sections (p. 14, p. 24). It is built from 44 identical 10.777 m doublet cells (15 per arc, 7 per straight); the arcs consist of 5 three-cell modules, each a first-order achromat with phase advance $(8\pi/5, 6\pi/5)$, so each arc is optically transparent (identity 4x4 matrix) (p. 25). Only four main-bus magnet types are used: QF (1.262 m), QD (1.126 m) at $\pm 10.02$ T/m, B1 (5.646 m) and B2 (1.188 m) at 1.49 T (p. 27). The lattice is transition-free with $\gamma_t = 13.8$ ($\alpha = 0.00528$), well above the 8 GeV extraction $\gamma = 9.53$ (p. 29). Maximum lattice functions are $\beta_x = 15.14$ m, $\beta_y = 20.33$ m, $D_x = 2.52$ m (p. 19), compared with 33.7 m and 3.2 m in the present Booster (p. 12). Chapter 3 also covers chromaticity correction (40 sextupoles), tune footprint, dynamic aperture (> 10 x 40$\pi$ mm-mr by tracking), alignment and field-quality tolerances, closed-orbit and coupling estimates, resonance analysis ($\nu_x + 2\nu_y = 29$, $3\nu_y = 26$, $4\nu_y = 35$), and three rejected alternatives: other arc phase advances, a "missing magnet" lattice, and a triangular negative-momentum-compaction ("imaginary $\gamma_t$") lattice (pp. 30-42).

## Key numbers

| quantity | value | units | context | page |
|---|---|---|---|---|
| Circumference | 474.2 (474.20) | m | same as present Booster; ratio 1:1 to Accumulator, 1:7 to Main Injector | p. 11, p. 19, p. 24 |
| Superperiodicity | 2 | | racetrack | p. 19 |
| Arc length (each) | 161.66 | m | 180 deg bend, 15 cells | p. 19, p. 24 |
| Straight length (each) | 75.44 | m | 7 cells, D = 0 | p. 19, p. 24 |
| Cell length | 10.777 | m | 44 cells total | p. 25 |
| Injection kinetic energy | 600 | MeV | was 400 MeV in PD1 | p. 19 |
| Extraction kinetic energy | 8 | GeV | | p. 19 |
| Repetition rate | 15 | Hz | dual-harmonic resonant supply, 15 Hz + 12.5 % of 30 Hz | p. 8, p. 18 |
| Acceleration time | about 38 | ms | 600 MeV to 8 GeV | p. 14 |
| Injection dipole field | 0.2 | T | | p. 19 |
| Peak dipole field | 1.5 (Table 2.2); 1.49 (Table 3.2.1) | T | design limit 1.5 T | p. 19, p. 24, p. 27 |
| Bending radius | 19.77 | m | Table 2.2 value; see Caveats | p. 19 |
| Peak quad gradient | 10 (10.02) | T/m | main-bus QF/QD at 8 GeV | p. 19, p. 27 |
| Good field region | 4 in x 6 in | | from aperture criterion | p. 18, p. 19 |
| Long dipoles B1 | 20 x 5.646 m, 16.2 deg bend | | 2 per arc module | p. 19, p. 25 |
| Short dipoles B2 | 10 x 1.188 m, 3.4 deg bend | | 1 per arc module (central cell) | p. 19, p. 25 |
| QF | 44 x 1.262 m (Table 2.2: 1.261 m) | | B' = +10.02 T/m | p. 19, p. 27 |
| QD | 44 x 1.126 m | | B' = -10.02 T/m | p. 19, p. 27 |
| Quads in arcs / straights | 60 / 28 | | | p. 19 |
| Trim quads QDT, QFT | 24 + 24, 0.200 m | | independently powered; 0 T/m in base configuration | p. 25, p. 27 |
| Sextupoles SF, SD | 20 + 20, 0.300 m | | B'' = 49.10 and -71.05 T/m^2 | p. 27 |
| QF-QD gap in doublet | 0.47 | m | minimum allowed 47 cm | p. 24, p. 25 |
| Trim quad to main quad gap | 0.19 | m | | p. 25 |
| Minimum quad to dipole gap | 0.85 | m | | p. 24 |
| Free space per cell | about 7.1 | m | | p. 25 |
| Total free space (magnetic lengths) | 222.728 | m | | p. 27 |
| Phase advance per arc module | $(8\pi/5, 6\pi/5)$ | rad | (288 deg, 216 deg) | p. 25 |
| Average phase advance per arc cell | $(8\pi/15, 2\pi/5)$ = (96, 72) | deg | | p. 25 |
| Straight cell phase advance | $(8\pi/15,\ 0.96\cdot 2\pi/5)$ | rad | no edge focusing | p. 26 |
| Phase advance per arc | $(8\pi, 6\pi)$ | rad | arc = identity matrix | p. 25 |
| Tunes (base) | 11.747, 8.684 | | | p. 19, p. 28 |
| Tunes (tuned configuration example) | 11.880, 8.850 | | via straight-section trims | p. 28 |
| Max $\beta_x$, $\beta_y$ | 15.14 (15.141), 20.33 (20.332) | m | | p. 19, p. 40 |
| Min $\beta_x$, $\beta_y$ | 4.105, 4.57 | m | | p. 19, p. 40 |
| Max $D_x$ (arcs) | 2.52 (2.523) | m | | p. 19, p. 40 |
| $D_x$ in straights | 0 | m | | p. 19 |
| Momentum compaction $\alpha$ | 0.00528 | | $\alpha = 1/\gamma_t^2$ | p. 29 |
| $\gamma_t$ | 13.8 (13.758) | | requirement $\gamma_t > 9.5$ | p. 23, p. 29, p. 40 |
| Natural chromaticity $\xi_x, \xi_y$ | -13.61, -11.88 | | $\Delta\nu = \xi\,\Delta p/p$ | p. 29 |
| Revolution frequency | 501 kHz (2.00 us) to 629 kHz (1.59 us) | | injection to extraction | p. 22 |
| Injection time / turns | 90 us / 45 turns | | | p. 19 |
| Max Laslett tune shift | 0.24 | | | p. 19 |
| Normalized emittance, injected beam (95 %) | 3$\pi$ | mm-mrad | | p. 19 |
| Normalized emittance, circulating (100 %) | 40$\pi$ | mm-mrad | MI acceptance 40$\pi$ | p. 11, p. 19 |
| Longitudinal emittance (95 %) | 0.1 injected, 0.2 circulating | eV-s | | p. 19 |
| Extracted bunch length $\sigma_t$ (rms) | 1 | ns | | p. 19 |
| Momentum acceptance | $\pm 1$ % | | PD1 had $\pm 2.5$ % | p. 19, p. 23 |
| Dynamic aperture requirement | > 120$\pi$ (3 x 40$\pi$) | mm-mrad | over $\Delta p/p = \pm 1$ % | p. 19, p. 23 |
| Bunches / protons per bunch | 84 / 3e11 | | RF 53 MHz | p. 18 |
| Protons per cycle | 2.5e13 extracted (2.8e13 injected) | | | p. 17, p. 18 |
| Beam power | 0.5 | MW | | p. 18 |
| Lattice-function bounds (design criterion) | $\beta \le 20$ m, $D \le 2.5$ m | | gives about $\pm 5$ cm max horizontal excursion | p. 23 |
| Foil lattice functions | $\beta_x \approx \beta_y \approx 10$ | m | injection | p. 23 |
| Booster RF cavities to reuse | at least 21 x 2.35 m = 49.35 m | | 3 per straight cell if at least 7.05 m between quads | p. 24 |
| Synchrotron tune at low energy | $\nu_s \approx 0.06$ | | | p. 23 |
| Dipole corrector max kick | 5 | mrad | | p. 24, p. 34 |
| Tunnel depth | 27 ft (present Booster 13.5 ft) | | | p. 12, p. 13 |
| RF cavity aperture | 5 in (present Booster 2-1/4 in) | | | p. 12, p. 13 |
| Present Booster $\gamma_t$ | 5.45 | | transition crossed | p. 12 |
| Present Booster max $\beta$, max $D$ | 33.7, 3.2 | m | | p. 12 |

## Content

### Executive Summary (pp. 7-9)

- The Fermilab Director's charge of January 10, 2002 requested a design study of a high average power, modest energy proton facility. The key element of an intensity upgrade of the 120 GeV Main Injector (MI) is replacing the 8 GeV Booster with a new machine, the "Proton Driver" (p. 7).
- The report has three parts: A, an 8 GeV synchrotron-based proton driver (continuation of PD1, FERMILAB-TM-2136, December 2000); B, MI and beam-line upgrades; C, an 8 GeV superconducting linac (not finished at the time) (p. 7).
- PD1 was a 16 GeV synchrotron. The 8 GeV option of PD2 reduces up-front cost by about 1/3. The 8 GeV synchrotron has the same size as the Booster (474.2 m) and 10 times its beam power (0.5 MW). A future upgrade to 2 MW is possible because 254 m are reserved between linac and ring for a linac energy upgrade to as high as 1.9 GeV (p. 7).
- Features shared with PD1: transition-free lattice with zero-dispersion straight sections and large dynamic aperture; transverse painting at injection; dual-harmonic resonant power supply (15 Hz plus 12.5 % of a 30 Hz component), which lowers the peak RF power by 25 %; main magnets with external vacuum skins like the Booster, large apertures like the Fermilab Accumulator, and perforated metallic liners for low impedance; a 2-stage collimation system collecting about 99 % of lost particles (pp. 7-8).
- Differences from PD1: a new doublet lattice with racetrack geometry; solid conductor coils with parallel connections instead of stranded conductor coils (p. 8).
- Linac: energy increased by 200 MeV to 600 MeV (needed for 2.5e13 per cycle) and transverse brightness increased by a factor of 4 (p. 8).
- Part B: MI baseline 3e13 per cycle, 1.867 s cycle (6-batch), 0.3 MW; with the Proton Driver 1.5e14 per cycle, 1.533 s cycle, 1.9 MW. Needed upgrades: RF (double the power amplifiers per cavity, two more cavities), $\gamma_t$-jump, large aperture quads, dampers, collimation, kickers, power supplies, dump, RF cooling (p. 8).
- Part C: 8 GeV SC linac, SNS-like cavities to 1.2 GeV, TESLA-style cryomodules at 1207.5 MHz from 1.2 to 8 GeV, H- stripping injection into the MI (p. 9).

### Chapter 1. Introduction (W. Chou) (pp. 10-13)

#### 1.1 Overview (pp. 10-11)

- PD1 cost drivers: magnets, power supplies, civil construction, each about 1/4 of total cost. RF is cheap because the Booster RF is reused. Magnet and power supply cost scale with stored magnetic energy and number of magnets; civil cost scales with machine size. Hence lower energy and smaller size reduce cost (p. 10).
- Design goals from the charge: 8 GeV, 2.5e13 protons per cycle, 0.5 MW (p. 10).

Table 1.1. Comparison of PD1 and PD2 parameters (p. 10)

| Parameter | PD1 | PD2 |
|---|---|---|
| Ring circumference (m) | 711.3 | 474.2 |
| Linac energy (MeV) | 400 | 600 |
| Synchrotron peak energy (GeV) | 16 | 8 |
| Protons per cycle | 3e13 | 2.5e13 |
| Protons per bunch | 2.4e11 | 3e11 |
| Repetition rate (Hz) | 15 | 15 |
| RF frequency (MHz) | 53 | 53 |
| Normalized transverse emittance (mm-mrad) | 60$\pi$ | 40$\pi$ |
| Beam power (MW) | 1.2 | 0.5 |

- MI acceptance at 8 GeV is 40$\pi$, so the PD2 normalized emittance is 40$\pi$ (PD1 could use 60$\pi$ because it extracted at 12 or 16 GeV). Protons per bunch are higher in PD2; to compensate space charge the linac energy goes from 400 to 600 MeV (p. 11).
- 474.2 m was chosen to give circumference ratio 1:1 with the Accumulator and 1:7 with the MI, which simplifies transfers (p. 11).

#### 1.2 PD2 vs. PD1 (pp. 11-12)

1. Completely new lattice: transition-free ($\gamma_t = 13.8$), zero-dispersion long straights, racetrack with 2-fold symmetry. A triangle (preferred in PD1) was hard to design in PD2 with enough usable straight-section space and the desired phase advance per module. PD2 uses a doublet structure instead of PD1's singlet. Reasons given: a doublet lattice reduces the number of dipoles, whose ends occupy a large part of the drift space, and reduces the number of quadrupole families (p. 11).
2. Beam dynamics redone (Ch. 4). 3. Technical systems consolidated (Ch. 5); magnets changed: solid conductor coils replace stranded coils because eddy current loss is lower with smaller magnets and coils; several coils connected in parallel to reduce turns per pole and keep voltage-to-ground under control (p. 11).
4. Beam loss, shielding recalculated, collimators redesigned (Ch. 6). 5. Injection and extraction redesigned (Ch. 7). 6. Linac front end: one RFQ, no alpha magnet; new 200 MeV linac extension (Ch. 8). 7. Transport lines are 600 MeV and 8 GeV (Ch. 9). 8. Civil construction revised (Ch. 10). 9. ES&H (Ch. 11) (pp. 11-12).

#### 1.3 PD2 vs. the Present Booster (pp. 12-13)

1.3.1 Problems of the present Booster (p. 12). Three fundamental problems:
- a) Magnet aperture too small: vertical 1.6 in (D magnet) / 2.2 in (F magnet); horizontal good field region about 2 in.
- b) Linac too close to the ring; no room for linac energy upgrade except higher gradient structures.
- c) Tunnel not deep enough (13.5 ft), office buildings on top; surface radiation from losses is a concern.

Other features that make intensity increase difficult:
- d) Transition crossing during the cycle ($\gamma_t = 5.45$).
- e) Large lattice functions: max $\beta$ 33.7 m, max $D$ 3.2 m.
- f) Small RF cavity aperture (2-1/4 in).
- g) RF cavities in dispersive regions.
- h) No RF shield inside the magnets.
- i) Limited orbit correction.

1.3.2 Design considerations of the Proton Driver (pp. 12-13), item by item against the list above:
- a) Large magnet aperture: good field region 4 in x 6 in.
- b) 254 m long 600 MeV transport line leaves room for linac upgrade.
- c) Tunnel twice as deep (27 ft).
- d) No transition crossing ($\gamma_t = 13.8$).
- e) Smaller lattice functions: max $\beta_x$ = 15.1 m, max $\beta_y$ = 20.3 m, max $D_x$ = 2.5 m.
- f) RF cavity aperture 5 in.
- g) Zero-dispersion long straights for RF.
- h) Perforated metal liner between beam and laminations.
- i) AC-powered correctors (steering and trim quads) strong enough through the whole cycle.

Further measures (p. 13): linac energy 400 to 600 MeV (space charge factor $\beta\gamma^2$ increases by about 50 %); transverse painting; dual-harmonic resonant power supply (15 Hz + 12.5 % 30 Hz), reducing peak RF power by 25 %; 2-stage collimation collecting 99 % of uncontrolled loss. With these, a factor 5 more intensity than the Booster (5e12 to 2.5e13 per cycle) is expected with loss under control (p. 13).

Note (not in source): $\beta\gamma^2$ is 1.2992 x 1.6395 = 2.13 at 600 MeV and 1.0170 x 1.4263 = 1.45 at 400 MeV (proton mass 0.938272 GeV); ratio 1.47, consistent with "about 50 %".

### Chapter 2. Machine Layout and Performance (R. Alber, W. Chou) (pp. 14-21)

#### 2.1 Overview (p. 14)

Items: (1) new 8 GeV RCS in a new enclosure; (2) 200 MeV linac extension (total 600 MeV) in new gallery and enclosure; (3) new 400 MeV line from existing linac to the extension; (4) new 600 MeV line in new enclosure; (5) new 8 GeV line extending from the MI-8 line; (6) modest improvement of H- source and 400 MeV linac (p. 14).

- H- is stripped by a foil at injection (charge exchange, as in present Booster); protons accelerated to 8 GeV in about 38 ms, extracted to the 8 GeV line, injected into MI-10 (p. 14).
- 400 MeV line about 90 m, with a vertical drop from linac level (near surface) to new linac level (13.5 ft deep). Linac extension: 5 CCL modules, total 45 m. 600 MeV line about 254 m with a vertical drop to the Proton Driver level (27 ft deep) and a bend near the end where a dump can be placed (p. 14).
- Ring: 474.2 m, racetrack, 2-fold symmetry (Fig. 2.2). Arcs P10 and P30 (about 161.66 m each), long straights P20 and P40 (about 75.44 m each). P20: injection and RF. P40: extraction and RF. Trim magnets and diagnostics also in straights, plus available slots in arcs (p. 14).
- 8 GeV extraction line about 900 m: 420 m from the synchrotron to the MI-8 enclosure, then 480 m in MI-8; permanent combined-function magnets as in present MI-8 (p. 14).

Figure 2.1 (p. 15): site plan drawing TDR-1 "Proton Driver II site plan", scale 1 in = 400 ft. Shows the existing 400 MeV linac and 8 GeV Booster enclosure near Wilson Hall, a new injection enclosure and new linac extension leaving the linac, a long curved 600 MeV line to the new racetrack Proton Driver (with "new service buildings" and "new utility support building" in the infield), located near the MiniBooNE detector and NuMI/MINOS service building, and a new extraction enclosure going toward the Antiproton Source / MI-8. Racetrack long axis roughly 1.5 to 2 times its width (read from figure, approx.).

Figure 2.2 (p. 16): drawing TDR-7 "Fermilab Proton Driver II Lattice" (nomenclature drawing). Racetrack with P10 (arc, modules 1-5), P20 (straight), P30 (arc, modules 1-5), P40 (straight); beam direction clockwise (arrow "P"). Quad naming legend: QF/QD followed by location number, module number, cell number; "D = defocusing magnet, F = focusing magnet". The individual quad labels are too small to read in the scan except QD111/QF111 at the start of P10. In P20 the beam first passes an "RF" region (about 5 of the 7 cells) and then an "INJECTION" region (about the last 2 cells, adjacent to P30) (read from figure, approx.). In P40 the beam first passes "RF" (about 5 cells) and then "EXTRACTION" (about the last 2 cells, adjacent to P10) (read from figure, approx.). An arrow labelled "COLLIMATION" spans from the downstream end of P20 over P30 modules 1 and 2 (read from figure, approx.). Each straight shows 7 doublets plus doublets at the boundaries; each arc cell shows a doublet and a dipole symbol between doublets.

#### 2.2 Siting (p. 17)

- Site west of Kautz Road (Fig. 2.3); ring elevation same as Main Injector for adequate shielding. NuMI line is deeper so they do not intersect; the ring intersects the MiniBooNE neutrino beam (not a problem); wetland concerns in Ch. 11 (p. 17).
- Alternative site between MI-8 and MI-10 buildings rejected: linac extension would have to go in MI-8 enclosure (crowded, curved linac not preferred, interrupts Run II, limited future upgrade space) (p. 17).

Figure 2.3 (p. 21): aerial photo site plan. Labels: existing 8 GeV Booster enclosure, existing 400 MeV linac, Wilson Hall, Lederman Educational Center, new 200 MeV linac addition, new 600 MeV injection line, new 8 GeV extraction, new Proton Driver (8 GeV Booster) drawn as a yellow racetrack west of the existing complex near the MiniBooNE detector, MiniBooNE beamline and target hall, NuMI beamline, NuMI MINOS service building, Antiproton Source, existing 8 GeV enclosure, Tevatron, Main Injector. No dimensions printed.

#### 2.3 Major Design Parameters (pp. 17-19)

- Linac: 600 MeV, 50 mA, usable pulse 90 us, 15 Hz (all achievable in the present linac) give 2.8e13 protons per pulse injected. With losses of 10 % at injection and 1 % during ramp and at extraction, the design is 2.5e13 extracted. At 15 Hz and 8 GeV, beam power is about 0.5 MW (p. 17).
- Linac beam power at injection is only 40 kW, much lower than the output; this is presented as the main advantage of a synchrotron compared with the SNS approach (full energy linac plus accumulator) (p. 17).

Table 2.1. Parameters of the present Proton Source and the Proton Driver (PD2) (p. 18)

| Parameter | Present Proton Source | Proton Driver (PD2) |
|---|---|---|
| Linac (15 Hz): kinetic energy (MeV) | 400 | 600 |
| Peak current (mA) | 40 | 50 |
| Pulse length (us) | 25 | 90 |
| H- per pulse | 6.3e12 | 2.8e13 |
| Average beam current (uA) | 15 | 67 |
| Beam power (kW) | 6 | 40 |
| Booster (15 Hz): extraction kinetic energy (GeV) | 8 | 8 |
| Protons per bunch | 6e10 | 3e11 |
| Number of bunches | 84 | 84 |
| Protons per cycle | 5e12 | 2.5e13 |
| Protons per second | 7.5e13 | 3.75e14 |
| Normalized transverse emittance (mm-mrad) | 15$\pi$ | 40$\pi$ |
| Longitudinal emittance (eV-s) | 0.1 | 0.2 |
| RF frequency (MHz) | 53 | 53 |
| Average beam current (uA) | 12 | 60 |
| Beam power (MW) | 0.1 (*) | 0.5 |

(*) The present Booster, designed for 15 Hz, has never delivered beam at 15 Hz continuously; it ran at 2.5 Hz and will run at 7.5 Hz for MiniBooNE (p. 18).

Aperture criterion (p. 18):

$$A = \left\{\frac{3\,\varepsilon_N\,\beta_{max}}{\beta\gamma}\right\}^{1/2} + D_{max}\,\frac{\Delta p}{p} + \text{c.o.d.}$$

$A$: required half-aperture; $\varepsilon_N$: normalized emittance; $\beta\gamma$: relativistic factor at injection; $\beta_{max}$: maximum beta function; $D_{max}$: maximum dispersion; c.o.d.: closed orbit distortion, "generously" 10 mm. The factor 3 accommodates beam halo observed in high-intensity proton machines. With Table 2.2 parameters the good field region is (rounded up to) 4 in x 6 in. The dynamic aperture should be at least 3 times the beam emittance, consistent with this criterion (p. 18).

Note (not in source): with $\varepsilon_N = 40$ mm-mrad (the $\pi$ dropped), $\beta\gamma = 1.299$ at 600 MeV, $\Delta p/p = 0.01$: vertical, $\beta_{max} = 20.33$ m gives $\sqrt{3 \cdot 40\times10^{-6} \cdot 20.33/1.299} = 43.3$ mm, plus 10 mm c.o.d. = 53 mm half-aperture, 106 mm = 4.2 in full; horizontal, $\beta_{max} = 15.14$ m gives 37.4 mm + 2.52 m x 0.01 = 25.2 mm + 10 mm = 72.6 mm half-aperture, 145 mm = 5.7 in full. This reproduces "4 in (vertical) x 6 in (horizontal)" if the two numbers are vertical and horizontal full apertures; the source does not say which is which.

Table 2.2. Parameters of the PD2 8-GeV Synchrotron (p. 19)

| Parameter | Value |
|---|---|
| Circumference (m) | 474.2 |
| Super-periodicity | 2 |
| Number of straight sections | 2 |
| Length of each arc (m) | 161.66 |
| Length of each straight section (m) | 75.44 |
| Injection kinetic energy (MeV) | 600 |
| Extraction kinetic energy (GeV) | 8 |
| Injection dipole field (T) | 0.2 |
| Peak dipole field (T) | 1.5 |
| Bending radius (m) | 19.77 |
| Peak quad gradient (T/m) | 10 |
| Good field region | 4 in x 6 in |
| Number of dipoles, long (5.646 m each) | 20 |
| Number of dipoles, short (1.188 m each) | 10 |
| Number of quads (44 x 1.261 m, 44 x 1.126 m), in the arcs | 60 |
| Number of quads, in the straight sections | 28 |
| Max $\beta_x$, $\beta_y$ (m) | 15.14, 20.33 |
| Min $\beta_x$, $\beta_y$ (m) | 4.105, 4.57 |
| Max $D_x$ in the arcs (m) | 2.52 |
| Dispersion in the straight sections | 0 |
| Transition $\gamma_t$ | 13.8 |
| Horizontal, vertical tune $\nu_x$, $\nu_y$ | 11.747, 8.684 |
| Natural chromaticity $\xi_x$, $\xi_y$ | -13.6, -11.9 |
| Revolution time at injection, extraction (us) | 2.0, 1.6 |
| Injection time (us) | 90 |
| Injection turns | 45 |
| Maximum Laslett tune shift | 0.24 |
| Normalized transverse emittance $\varepsilon_N$ (mm-mrad), injection beam (95 %) | 3$\pi$ |
| Normalized transverse emittance, circulating beam (100 %) | 40$\pi$ |
| Longitudinal emittance (95 %, eV-s), injection beam | 0.1 |
| Longitudinal emittance, circulating beam | 0.2 |
| Extracted bunch length $\sigma_t$ (rms, ns) | 1 |
| Momentum acceptance $\Delta p/p$ | $\pm 1$ % |
| Dynamic aperture | > 120$\pi$ |

#### 2.4 Operation Modes (p. 20)

(The table of contents calls this 2.5; the text heading is 2.4.)

1. MI 120 GeV fixed target (NuMI, KaMI, CKM, Meson area): MI takes 6 PD batches of 2.5e13 = 1.5e14 per cycle (5 x baseline 3e13). MI NuMI cycle 1.533 s = 23 PD cycles, so the MI uses 6/23 of PD protons; 17/23 available for other programs (p. 20).
2. PD fixed target (MiniBooNE etc.): MiniBooNE uses about 30 kW from the present Booster; with the PD, 17 of 23 cycles give average 2.8e14 protons/s or 0.36 MW (p. 20).
3. Antiproton production: MI takes one PD batch every 1.467 s (22 PD cycles); 5 x more protons per batch than the present Booster (5e12); can run with mode 1 (p. 20).
- Long term: first stage of a neutrino factory / muon collider; short bunch structure essential for a neutrino factory (p. 20).

### Chapter 3. Optics (A. Drozhdin, A. Garren, N. Gelfand, C. Johnstone, L. Michelotti, S. Ohnuma, G. Rees, D. Ritson) (pp. 22-42)

Introduction (p. 22): differences from PD1: superperiod 2 racetrack instead of superperiod 3 triangle, 2/3 the circumference, less than half the kinetic energy range. "Optics" means single-particle behaviour in static fields; space charge and impedance are in other chapters. The decisions "may not be final".

Notation used in the chapter (as in the source): $\Delta\psi$ = betatron phase advance; $B'$ = quadrupole gradient $\partial B_y/\partial x$ (T/m); $B''$ = sextupole strength in T/m$^2$; chromaticity normalized as $\Delta\nu = \xi\,\Delta p/p$; momentum compaction $\alpha = 1/\gamma_t^2$ (positive; the machine runs below transition); slip factor written $\alpha - 1/\gamma^2$ (p. 42). Emittances in mm-mr with the $\pi$ written explicitly; $\varepsilon_{inv}$ is the invariant (normalized) emittance.

Note (not in source): from Table 3.2.1 and the text on p. 39 ($B''l/B\rho \approx 0.50$ m$^{-2}$ for $B'' = 49.1$ T/m$^2$, $l = 0.3$ m, $B\rho = 29.7$ Tm), $B''$ is the full second derivative $\partial^2 B_y/\partial x^2$, i.e. MAD $k_2 = B''/B\rho$.

#### 3.1 Requirements, Constraints, and Features (pp. 22-24)

- Length: circumference 474.2 m to match the Booster. This "severely limits the amount of space available for utility hardware". It could be enlarged by (a) adding cells to the straights or (b) lengthening the standard cell, in which case focusing must increase to keep the optics (p. 22).
- Energy range: 600 MeV to 8 GeV; revolution frequency 501 kHz (2.00 us) to 629 kHz (1.59 us) (p. 22).
- Transition: avoided by requiring $\gamma_t$ beyond the extraction energy: $\gamma_t > 9.5$, equivalently $\alpha = 1/\gamma_t^2 < 0.011$ (p. 23).
- Momentum acceptance: $\pm 1$ % (reduced from PD1's $\pm 2.5$ %, which was for a neutrino factory / muon collider front end) (p. 23).
- Transverse acceptance: space-charge tune spread can be as large as 0.25; painting flattens the distribution. Emittance after painting and including space charge no larger than 40$\pi$ mm-mr (normalized, 95 %). The ring must accept 40$\pi$ mm-mr invariant emittance in both planes. An informal criterion: $\beta \le 20$ m and $D \le 2.5$ m, giving a maximum horizontal excursion of about $\pm 5$ cm from the closed orbit, evenly divided between dispersion and emittance (p. 23).
- Phase advance: to avoid synchro-betatron coupling resonances (with $\nu_s \approx 0.06$ at low energy), chromaticity is zeroed with sextupoles in the arcs and dispersion is zeroed in the straight sections where RF cavities sit. To assure this, the horizontal phase advance through an arc must be a multiple of $2\pi$ (p. 23).
- Dynamic aperture: with chromaticity sextupoles on and no other significant nonlinearity, it must exceed 3 x 40$\pi$ mm-mr (invariant, transverse) over $\Delta p/p = \pm 1$ % (p. 23).
- Straight sections: two long straights for injection, extraction and acceleration; collimation in the arcs (p. 23).
  - Superperiodicity: trim quads in straights tune the working point; they should be powered symmetrically to keep superperiodicity 2 (p. 23).
  - Injection: beam size at the stripping foil large enough to avoid excessive foil temperature, but large $\beta$ at the foil increases emittance growth from multiple Coulomb scattering; compromise $\beta_x \approx \beta_y \approx 10$ m. The foil can sit between the F and D quads of a doublet. A defocusing quad upstream of the foil separates injected and circulating beams at the injection Lambertson; a focusing quad behind the foil separates the H0 component from the circulating beam at the entrance to the neutral beam dump. Drifts between the adjacent doublets upstream and downstream must accommodate H- injection and H0 dumping. Phase advance between the first and last painting kickers (on each side of the foil) should be close to 180 deg to limit kicker strength (pp. 23-24).
  - Extraction: phase advance between kickers and septa and lattice functions at extraction devices chosen to limit magnet demands; the system must accommodate at least twice the 95 % emittance, $\varepsilon_{inv} = 40\pi$ mm-mr, so no halo scraping occurs in any extraction magnet (p. 24).
  - RF: reuse present Booster cavities, 2.35 m long; at least 21 needed, 49.35 m of empty space. With at least 7.05 m between quadrupoles, three cavities fit in one straight-section cell (p. 24).
- Collimation: large $\beta$ and dispersion at primary collimators; phase advance over the collimation system not less than 180 deg in both planes (p. 24).
- Magnets (p. 24):
  - Peak fields: dipoles at most 1.5 T, quadrupole gradient at most 10 T/m, so that quads and dipoles track well during the ramp and avoid saturation and excessive power loss. Dipole correctors at most 5 mrad.
  - Spacing (fabrication of magnet ends and bellows): minimum 47 cm between the quads of a doublet; minimum 85 cm between a quadrupole and a dipole.
  - Edge focusing: dipoles are curved to the closed-orbit radius (sagitta), but their end faces stay parallel. The vertical edge focusing must be included in the lattice design.

Note (not in source): a curved dipole with parallel end faces is a rectangular bend (MAD RBEND) with each pole face rotated by half the bend angle, about 8.1 deg for B1 and 1.7 deg for B2.

#### 3.2 Lattice Description (pp. 24-27)

Racetrack: two 75.44 m straights connected by two 161.66 m, 180 deg arcs; total 474.20 m. The racetrack gives longer straights and arcs with higher transition energy (pp. 24-25).

##### 3.2.1 Overview (p. 25)

- 44 cells of 10.777 m: 15 per arc, 7 per straight.
- Each cell: a D and an F quadrupole (doublet) on the main bus, plus a pair of independently powered trim quads.
- Peak gradients at 8 GeV: $\pm 10$ T/m.
- F quad 1.262 m; D quad 1.126 m; separated by 47 cm.
- Trim quads: just outside the doublet, 20 cm long, each separated by 19 cm from its counterpart (the adjacent main quad).
- About 7.1 m of empty space per cell; in arcs: dipoles and collimation hardware; in straights: injection, extraction, acceleration hardware. BPMs, orbit correctors, dampers must fit in what remains.

##### 3.2.2 Arc module (p. 25)

- Each arc: 5 modules of 3 cells.
- Quad lengths chosen to give $(\Delta\psi_x, \Delta\psi_y)_{module} = (8\pi/5, 6\pi/5)$, average per cell $(8\pi/15, 2\pi/5) = (96°, 72°)$. A horizontal phase advance close to 90 deg is convenient for injection and extraction.
- Per arc $(\Delta\psi_x, \Delta\psi_y)_{arc} = (8\pi, 6\pi)$: to first order the arc is optically transparent, its 4x4 transfer matrix is the identity; it preserves lattice functions, including zero dispersion, across the straights.
- If the cell phase advance were repeated exactly around the ring, tunes would be $(\nu_x, \nu_y) = (11.73, 8.80)$.
- The two outer cells of a module contain a large dipole (5.646 m, 16.2 deg); the inner (central) cell a small one (1.188 m, 3.4 deg). Lengths chosen for a first-order achromatic bend, zeroing dispersion between modules.
- Four chromaticity sextupoles per module. To conserve space they replace the four trim quads closest to the short dipole. Alternative (perhaps preferable): a combined quadrupole + sextupole corrector package. Otherwise two trim quads per module control the module phase advance.

Figure 3.2.1(a) (p. 26): lattice functions of one arc module as a periodic unit. Horizontal axis path length 0 to 32.3 m; vertical axis "Beta functions and dispersion, m", -5 to 20. Curves: horizontal beta (solid), vertical beta (dashed), dispersion (dotted); magnet boxes drawn along the axis (QD as negative box of height -2, QF positive height 2, dipoles height 4, sextupoles as narrow bars of height 6). Element positions and values (read from figure, approx.):

| s (m) | element / feature |
|---|---|
| 0.5-1.6 | QD |
| 2.1-3.3 | QF |
| 4.5-10.2 | B1 (long dipole) |
| about 10.9 | sextupole (narrow bar), just upstream of the next QD |
| 11.3-12.4 | QD |
| 12.9-14.2 | QF |
| about 14.5 | sextupole |
| 17.5-18.7 | B2 (short dipole), centred in the drift |
| about 21.75 | sextupole |
| 22.1-23.2 | QD |
| 23.7-24.9 | QF |
| about 25.25 | sextupole |
| 26.0-31.7 | B1 |
| 32.3 | end of module |

Lattice function values (read from figure, approx.): $\beta_x$ maxima 14.8 m (s = 3.3), 14.6 m (s = 14.2), 15.1 m (s = 24.9); $\beta_x$ minima about 4.0-4.2 m (s = 0, 10.2, 21.6, 31.7). $\beta_y$ maxima 17.3 m (s = 0.5), 16.3 m (s = 11.3), 16.3 m (s = 22); $\beta_y$ minima 5.8 m (s = 3.3), 5.2 m (s = 14.3), 6.0 m (s = 24.9); at s = 0 and 32.3, $\beta_y \approx 16$-16.6 m. Dispersion: 0 from s = 0 to 4.5, rises through B1 to about 0.8 m at s = 10.2, peaks at about 2.5 m at s = 14.3 (just after the second QF), about 1.7-1.8 m at B2, about 1.0 m at s = 22, about 1.15 m at s = 24.5, returns to 0 at the end of the last B1 (s = 31.7), and stays 0 to the module end.

Figure 3.2.1(b) (p. 26): one straight-section cell as a periodic unit; horizontal axis "Arc length [m]" 0 to 10.8; vertical "Horizontal & Vertical Beta [m]" 0 to 20. Element boxes: QD at s = 0.5-1.6, QF at s = 2.1-3.3. $\beta_y$ (dashed) 16 m at s = 0, peak 17.7 m at s = 0.8 (in QD), minimum about 5.8 m at s = 3.4, rising to 16 m at s = 10.8. $\beta_x$ (solid) 4.2 m at s = 0, peak 15.4 m at s = 3.0 (in QF), minimum about 4.0 m at s = 9.9, 4.2 m at s = 10.8 (read from figure, approx.).

##### 3.2.3 Straight section (p. 26)

Seven cells per straight, no dipoles; absence of edge focusing distorts lattice functions slightly (mainly $\beta_y$). Phase advance per straight cell $(\Delta\psi_x, \Delta\psi_y)_{cell} = (8\pi/15,\ 0.96\cdot(2\pi/5))$. Because the arcs are transparent, the periodic straight-cell functions are the actual lattice functions in the straights in the base configuration.

##### 3.2.4 Hardware and space allocations (pp. 26-27)

Arc and straight cells are identical except for dipoles, so only four main-bus magnet types exist: 2 quadrupoles and 2 dipoles. F and D quad strengths are equal and opposite; the two dipoles have equal fields; all four have different lengths. A reasonable beta match between arcs and straights is obtained while minimizing the number of different magnet lengths. Table lengths are magnetic lengths (no physical ends). Dipoles take 26.32 % of the circumference, main quads 22.16 %, chromaticity sextupoles 2.53 %, trim quads 2.02 %.

Table 3.2.1. Hardware and space usage in the PD2 lattice (p. 27)

| Element | Name | Number | Length [m] | Field |
|---|---|---|---|---|
| Dipoles | B1 | 2x5x2 = 20 | 5.646 | B = 1.49 T |
| | B2 | 5x2 = 10 | 1.188 | 1.49 T |
| Quadrupoles | QF | (3x5+7)x2 = 44 | 1.262 | B' = 10.02 T/m |
| | QD | (3x5+7)x2 = 44 | 1.126 | -10.02 T/m |
| | QDT<N> | (5+7)x2 = 24 | 0.200 | B' = 0.00 T/m |
| | QFT<N> | (5+7)x2 = 24 | 0.200 | 0.00 T/m |
| Sextupoles | SF | 2x5x2 = 20 | 0.300 | B'' = 49.10 T/m^2 |
| | SD | 2x5x2 = 20 | 0.300 | -71.05 T/m^2 |
| FREE (total) | | | 222.728 | |

Note (not in source): arithmetic checks. 20 x 5.646 + 10 x 1.188 = 124.80 m = 26.32 % of 474.2 m; 44 x (1.262 + 1.126) = 105.07 m = 22.16 %; 40 x 0.3 = 12.0 m = 2.53 %; 48 x 0.2 = 9.6 m = 2.02 %; 474.2 - 124.8 - 105.072 - 12 - 9.6 = 222.728 m, as printed. 44 x 10.777 = 474.19 m; 15 x 10.777 = 161.66 m; 7 x 10.777 = 75.44 m. The trim count (5+7) per superperiod means each arc keeps 5 QDT and 5 QFT (one pair per module, in the module's first cell) and 20 trim slots per arc hold sextupoles.

##### 3.2.5 Nomenclature (pp. 26-27)

- Beam direction clockwise; names follow the beam (p. 27).
- Four sectors: P10 (arc, 5 modules x 3 cells), P20 (straight, 7 cells, injection + RF), P30 (arc, collimation), P40 (straight, RF + extraction) (p. 27).
- Arc quads: QDijk / QFijk = sector i, module j, cell k. First quads of P10: QD111, QF111; last: QD153, QF153 (p. 27).
- Straight quads: QDi0k / QFi0k (module digit 0). P20 runs QD201/QF201 to QD207/QF207. P30 uses sector digit 3; P40 is named like P20 (p. 27).

##### Reconstructed cell and module sequence

Note (not in source): the source gives no element-by-element sequence with positions. The sequence below is my reconstruction from the text (cell 10.777 m; QD 1.126 m, QF 1.262 m, 0.47 m between them; 0.2 m trims 0.19 m outside each main quad; sextupoles in the four trim slots nearest B2) and from Fig. 3.2.1 (QD starts about 0.5 m into the cell; the order is QD, QF, then dipole; dipoles sit near the middle of the free drift). The dipole positions (centred on s = 7.3175 m in the cell, which gives equal 1.137 m gaps from QF exit to dipole entry and from dipole exit to the next QD) are my choice, consistent with the figure. The 0.3 m sextupole is placed in the 0.2 m trim slot; the exact longitudinal placement is not given.

Standard cell (positions from cell start, m):

| from | to | element | length (m) | strength (source) |
|---|---|---|---|---|
| 0.000 | 0.110 | drift | 0.110 | |
| 0.110 | 0.310 | QDT (trim; or SD in cells 2 and 3 of an arc module) | 0.200 (SD 0.300) | 0 T/m (SD -71.05 T/m^2) |
| 0.310 | 0.500 | drift | 0.190 | |
| 0.500 | 1.626 | QD | 1.126 | -10.02 T/m |
| 1.626 | 2.096 | drift | 0.470 | |
| 2.096 | 3.358 | QF | 1.262 | +10.02 T/m |
| 3.358 | 3.548 | drift | 0.190 | |
| 3.548 | 3.748 | QFT (trim; or SF in cells 2 and 3 of an arc module) | 0.200 (SF 0.300) | 0 T/m (SF +49.10 T/m^2) |
| 3.748 | 10.777 | free drift (7.029 m in this cell; 7.139 m from QFT exit to next QDT entry) | | |

Dipole placement in the free drift (arc cells only): B1 from s = 4.4945 to 10.1405 (cells 1 and 3 of a module); B2 from s = 6.7235 to 7.9115 (cell 2). Arc module = [cell 1 with QDT, QFT, B1] [cell 2 with SD, SF, B2] [cell 3 with SD, SF, B1]. Straight cell = standard cell with QDT and QFT and no dipole. Ring = (P10 arc: 5 modules) (P20: 7 straight cells) (P30 arc: 5 modules) (P40: 7 straight cells).

Note (not in source): consistency check, done with linear transfer matrices (thick quads, rectangular bends with edge angle = half the bend angle; proton mass 0.938272 GeV; 8 GeV kinetic gives $p = 8.889$ GeV/c, $B\rho = 29.65$ Tm, $k_1 = 10.02/29.65 = 0.3379$ m$^{-2}$; $\rho = 124.8\ \text{m}/2\pi = 19.86$ m, $B = 1.493$ T; B1 bend 16.29 deg, B2 3.43 deg). Results: straight cell $\mu_x = 96.4°$, $\mu_y = 69.1°$ (source: 96 deg and 0.96 x 72 = 69.1 deg), periodic $\beta_x = 4.19$ m, $\beta_y = 15.98$ m at cell start (Fig. 3.2.1b: 4.2, 16); arc module $\mu_x = 288.1°$, $\mu_y = 216.1°$ (source: 288 deg, 216 deg), module $R_{16} = 0.009$ m, $R_{26} = 0.0023$ (near achromat), max $D$ in module 2.52 m (source 2.523), $\alpha = 0.00527$, $\gamma_t = 13.77$ (source 0.00528, 13.758); ring tunes from these phase advances $\nu_x = 2(4 + 7\cdot 96.39/360) = 11.75$, $\nu_y = 2(3 + 7\cdot 69.06/360) = 8.69$ (source 11.747, 8.684). The reconstruction therefore reproduces the published linear optics.

#### 3.3 Analysis (pp. 28-39)

Figure 3.3.2 (p. 28): lattice functions for half the racetrack (one arc then one straight), horizontal axis "Arc Length [m]" 0 to about 237 m; left axis "Horizontal & Vertical Beta [m]" 0-20; right axis "Dispersion [m]" 0-3. $\beta_x$ solid, $\beta_y$ dashed, $D$ thick solid. Values (read from figure, approx.): dispersion forms 5 arches in the arc (one per module, 0-32, 32-65, 65-97, 97-129, 129-162 m), each peaking at about 2.5-2.6 m and with a secondary bump of about 1.1 m near the end of each module, and is 0 between arches and in the whole straight (162-237 m). $\beta_x$ peaks about 15 m everywhere. $\beta_y$ peaks in the arc vary between about 17 and 20 m (the two highest, about 20 m, near s = 58 and 88 m); in the straight $\beta_y$ peaks are about 17.5 m. Text: the vertical beta wave is caused by edge focusing in the dipoles (or its absence in the straights); arc transparency confines it to the arcs (pp. 28).

- Actual tunes of the base configuration are (11.747, 8.684) instead of (11.73, 8.80) (p. 28).
- "Tuned configuration": trim-quad families in the straights moved tunes to (11.880, 8.850) without breaking superperiodicity; the vertical beta wave was transferred from arcs to straights (p. 28).
- Space charge lowers core tunes (depends on painting, Ch. 4); large-amplitude particles get slightly higher tunes from the sextupoles. Space charge and sextupole/octupole fields spread tunes in opposite directions from the working point. Spread is largest at injection and shrinks with energy (pp. 28-29).

Figure 3.3.3 (p. 29): tune diagram, $\nu_x$ 11.0-12.0, $\nu_y$ 8.0-9.0, with sum resonance lines up to fourth order. Dark circle: base (11.747, 8.684). Open circle: tuned (11.880, 8.850).

##### 3.3.1 Chromatic properties (pp. 29-30)

- Natural chromaticities, normalized as $\Delta\nu = \xi\,\Delta p/p$: $(\xi_x, \xi_y) = (-13.61, -11.88)$. Zeroed by sextupoles in the arc modules: $B'' = 49$ T/m$^2$ near the F quad, $B'' = -71$ T/m$^2$ near the D quad. Tuned configuration: 50 and -73 T/m$^2$. In operation chromaticity will be set to a small negative value (machine below transition), so $B''$ will be marginally smaller (p. 29).
- Momentum compaction estimate: each module is a first-order achromat, so dispersion is small near its two outer dipoles. The short central dipoles, with $D \approx 1.7$ m there, contribute (p. 29):

$$\langle D/\rho \rangle \approx \frac{1.7\ \text{m}}{29.7\ \text{Tm}/1.49\ \text{T}} \cdot \frac{1.19\ \text{m}\cdot(5\cdot 2)}{474.2\ \text{m}} = 0.0021$$

  ($29.7$ Tm = $B\rho$ at 8 GeV; $29.7/1.49$ = bending radius in m; $1.19$ m = B2 length; $5 \cdot 2$ = number of B2.) This is 40 % of the total $\alpha = 0.00528$, giving $\gamma_t = 13.8$, "comfortably larger than 9.5" (p. 29).

Figure 3.3.4 (p. 30), left: chromaticity vs $dP/P$ from -0.02 to 0.02 (after correction). Horizontal: about -1.15 at -0.02, 0 at 0, +1.55 at +0.02 (monotonic, slightly faster than linear; total variation more than 2.5). Vertical: nearly flat about 0 for negative $dP/P$ (variation less than 0.5 over the whole range), rising to about +0.5 at +0.02 (read from figure, approx.). Right: $\gamma_t$ vs $dP/P$: about 13.64 at -0.02 (flat to about -0.01), 13.76 at 0, about 13.98 at +0.01, 14.42 at +0.02 ("almost exponential looking") (read from figure, approx.). Variation is of no concern since all values exceed the requirement (p. 30).

Figure 3.3.5 (p. 30), left: maximum beta vs $dP/P$. Horizontal: 16.4 m at -0.02, minimum about 15.1 m near 0, 18.4 m at +0.02. Vertical: 21.3 m at -0.02, 20.4 m at 0, 19.9 m at +0.02 (monotonic decrease). Right: maximum dispersion: 2.42 m at -0.02, 2.50 m at 0, about 2.8 m at +0.01, 3.23 m at +0.02 (read from figure, approx.). Larger variation for positive $\Delta p/p$. Closed-orbit estimates based on $D(\Delta p/p = 0)$ should be increased by about 12 % at $\Delta p/p = 1$ % (p. 30).

##### 3.3.2 Tune footprint (pp. 30-31)

Second-order perturbation theory for the sextupole-induced amplitude-dependent tune shift, base configuration ($\Delta\nu$ in units of $10^{-3}$, $\varepsilon$ in mm-mr; $\varepsilon$ here is a single-particle action, $\varepsilon/\pi = 2I$, footnote p. 31):

$$\Delta\nu_x = 0.120\,\varepsilon_x/\pi + 0.114\,\varepsilon_y/\pi,\qquad \Delta\nu_y = 0.114\,\varepsilon_x/\pi + 0.230\,\varepsilon_y/\pi$$

Tuned configuration:

$$\Delta\nu_x = 0.126\,\varepsilon_x/\pi + 0.397\,\varepsilon_y/\pi,\qquad \Delta\nu_y = 0.397\,\varepsilon_x/\pi + 0.384\,\varepsilon_y/\pi$$

With $\varepsilon_{inv} \le 40\pi$ mm-mr, the geometric emittance is (Eq. 3.1, p. 31):

$$\varepsilon/\pi = \frac{\varepsilon_{inv}/\pi}{\beta\gamma} \le \frac{40}{9.47} = 4.22\ \text{mm-mr at extraction},\qquad \le \frac{40}{1.30} = 30.8\ \text{mm-mr at injection}$$

Even at injection in the tuned configuration, the vertical tune spread from sextupoles is only about 0.02 (p. 31).

##### 3.3.3 Dynamic aperture (pp. 31-32)

- Tracking with dipoles, quadrupoles and chromaticity sextupoles only; no space charge, synchrotron oscillations, ramping, or systematic/random field errors. Result is an upper bound (p. 31).
- Procedure: launch at $(x, y)$, $x, y \gg 0$, $x' = y' = 0$. If the particle fails to complete $10^5$ turns, reduce $y$ and retry; when it survives $10^5$ turns, $(x, y_{max})$ is inside the DA. Then decrease $x$, reset $y$ large, repeat down to $x = 0$. Pairs $\{(x, y_{max})\}$ are converted to normalized emittances using lattice functions at the launch point (p. 31).
- At injection (600 MeV, where DA is smallest): along the diagonal $\varepsilon_{inv} \approx 10 \times 40\pi$ mm-mr; purely horizontal about $25 \times 40\pi$; mostly vertical about $20 \times 40\pi$ (pure vertical orbits are impossible with sextupoles). Interior scanned to exclude isolated stable islands (pp. 31-32).
- Tune spectrum peaks of orbits just inside the DA cluster about the line $4\nu_y = 35$, excited at second order in sextupole strength; the sextupoles both excite it and provide the tune spread that brings large-amplitude orbits onto it (p. 32).

Figure 3.3.6 (p. 32). (a) Title "Stable Points Lattice-gbpd, Mode 18, 10000 steps, gbpd-t". Scatter of largest stable amplitudes, horizontal axis $(\varepsilon/\pi)_{nx}$ 0-1800, vertical axis $(\varepsilon/\pi)_{ny}$ 0-1600 (units not printed; presumably mm-mr). Legend: x = $dp = -2$ %, nturns = 10000, $\nu_x = 11.771$, $\nu_y = 8.6922$; + = $dp = 0$, nturns = 10000, $\nu_x = 11.747$, $\nu_y = 8.6838$; o = $dp = +2$ %, nturns = 10000, $\nu_x = 11.760$, $\nu_y = 8.6884$. A small label above the plot reads approximately "sf all zero" (barely legible). Values (read from figure, approx.): for $dp = 0$ the boundary goes from about 880 at $\varepsilon_x = 0$ (about 1360 at $\varepsilon_x \approx 20$-40), through about 650 at $\varepsilon_x \approx 650$, to 0 at $\varepsilon_x \approx 1370$; for $dp = -2$ % from about 900 at 0 to about 0 at 1100-1800 (a tail of points near 0-60); for $dp = +2$ % from about 1600 near $\varepsilon_x \approx 100$ down to 0 at about 1150. (b) Tunes of boundary orbits on the tune diagram of Fig. 3.3.3: a cluster at $\nu_x \approx 11.79$-11.88, $\nu_y \approx 8.74$-8.77 (on or near $\nu_y = 8.75$, i.e. $4\nu_y = 35$), three points at about (11.54, 8.77), (11.58, 8.79), (11.61, 8.81), and one at about (11.88, 8.64) (read from figure, approx.).

##### 3.3.4 Errors (pp. 32-35)

Positioning errors, same as PD1 [1, p. 3-12], based on Antiproton Accumulator alignment criteria (pp. 32-33):
1. Transverse quad misalignment: $\sigma_X = \sigma_Y = 0.2$ mm.
2. Dipole roll: $\sigma_\Theta = 0.2$ mrad, relaxed to 0.5 mrad.
3. Integrated dipole field uniformity: $|\Delta B/B| < 2\times10^{-4}$, relaxed to $5\times10^{-4}$.
("Relaxed" values: the tighter ones were considered too difficult to achieve reliably.)

Field quality "flatness criterion" from PD1 (p. 33):

$$\text{flatness at } x = x_0 \equiv \left| \frac{\int dz\, B_y(x = x_0, y = 0, z)}{\int dz\, B_y(x = 0, y = 0, z)} - 1 \right| \quad \text{(dipoles)}$$

For quadrupoles replace $B_y$ by $B' = G = \partial B_y/\partial x$. PD1 bounds were at $x_0 = 4$ in; here adjusted to $x_0 = 3$ in: $3\times10^{-4}$ for dipoles, $3\times10^{-3}$ for quadrupoles. Equivalent isolated multipoles ("unit" = Fermilab convention $\times 10^{-4}$ in$^{-n}$) (p. 33):

| magnet | multipole | bound | in units |
|---|---|---|---|
| dipoles | $\lvert B^{(2)}/B\rvert$ | < 0.1 m$^{-2}$ | 0.3 units |
| dipoles | $\lvert B^{(4)}/B\rvert$ | < 214 m$^{-4}$ | 0.04 units |
| quadrupoles | $\lvert G^{(2)}/G\rvert$ | < 1 m$^{-2}$ | 3 units |
| quadrupoles | $\lvert G^{(3)}/G\rvert$ | < 41 m$^{-3}$ | 1 unit |

Curved dipoles (p. 33): in a straight magnet the midplane vector potential of the error field is $A_3/B = \tfrac{1}{2} b_1 x^2 + \tfrac{1}{3} b_2 x^3 + \cdots$. Bending adds curvature terms [3, p. 177]:

$$A_\phi/B = \tfrac{1}{2}(b_1 - 1/\rho)\,x^2 + (b_2/3 - b_1/6\rho + 1/2\rho^2)\,x^3 + \cdots$$

For the Proton Driver $1/\rho = 1.5\ \text{T}/29.7\ \text{Tm} = 13\times10^{-4}$ in$^{-1}$ = 13 "units"; its interference with $b_1$ is in linear theory. $b_2/3 \approx 0.1$ units vs 0.009 units from curvature terms in the $x^3$ coefficient: dipole error fields dominate over curvature effects unless dipoles are built extraordinarily well (p. 33).

3.3.4.1 Closed orbit (pp. 33-35). Response of position $x_i$ to a kick error $\Delta x'_j$ [4, p. 92]:

$$\frac{\partial x_i}{\partial \Delta x'_j} \equiv M_{ij} = \frac{1}{2\sin\pi\nu}\sqrt{\beta_i\beta_j}\,\cos(\psi_i - \psi_j - \pi\nu),\qquad 0 \le \psi_i - \psi_j < 2\pi\nu$$

For random uncorrelated errors $\sigma^2(x_i) = \sum_j M_{ij}^2\,\sigma^2(\Delta x'_j)$. Kick rms (p. 34):

$$\text{(a) quad misalignment: } \sigma_{\Delta x'} = \frac{B' l}{B\rho}\sigma_X,\quad \text{(b) dipole roll: } \sigma_{\Delta x'} = \frac{B l}{B\rho}\sigma_\Theta,\quad \text{(c) field uniformity: } \sigma_{\Delta x'} = \frac{B l}{B\rho}\sigma_{\Delta B/B}$$

Horizontal orbit from (a) and (c); vertical from (a) and (b).

Figure 3.3.7 (p. 34): closed-orbit error standard deviation [mm] vs arc length 0 to about 237 m (half the racetrack), base (left) and tuned (right). Two curves (solid and dashed; which is horizontal and which is vertical is not labelled). Base: oscillates between about 3 and 6.5 mm. Tuned: between about 5.5 and 12.5 mm (read from figure, approx.). The tuned case is larger mostly because of $\sin\pi\nu$ in the denominator, plus slightly larger lattice functions and trim-quad contributions (p. 34).

Steering magnets (pp. 34-35):
- Correctors needed for the expected 5-10 mm (or more) orbit excursion. Maximum kick 5 mr in both planes; maximum deflection generated 50 mm (horizontal) and 77 mm (vertical).
- Horizontal: special windings in each dipole; 5 mr is 1.8 % of the regular dipole bend and 8.4 % of the short dipole bend; correction possible up to top energy.
- Vertical: 20 cm steering magnets; 5 mr needs 0.10 T at injection and 0.74 T at extraction. Capping the field limits the energy at which a full kick is possible: 5.1 GeV for $B_{max} = 0.5$ T, 2.8 GeV for $B_{max} = 0.3$ T. Beyond that, a bad vertical orbit would need quad realignment chosen from BPM data.
- No room for correctors in cells containing RF; orbit and its slope must be minimized at the boundaries of those regions (p. 35).

3.3.4.2 Tunes (pp. 35-36).
- Tune adjustment: arc quads maintain the module phase advance; straight-section quads set the working point. MI and Accumulator experience suggests less than $\pm 0.3$ tuning range may suffice. Needed for the working point, keeping module phase advance, compensating space-charge detuning, and minimizing extraction loss (p. 35).
- One trim quad at 1 T/m, at 8 GeV, ignoring the other plane (p. 35):

$$(\Delta\nu_x, \Delta\nu_y) = \frac{1}{4\pi}\frac{B' l}{B\rho}(\beta_x, \beta_y) = \frac{1}{4\pi}\cdot\frac{1\ \text{T/m}\cdot 0.2\ \text{m}}{29.7\ \text{Tm}}\cdot(14\ \text{m}, 16\ \text{m}) = (0.0075, 0.0086)$$

  24 trims of each type, but only the 14 in the straights used for tune control: reach $(\pm 0.053, \pm 0.060)$ per T/m. Alternatively, 1 % gradient change in one main quad gives $\Delta\nu = 0.005$; the 14 main quads in the straights give about $\pm 0.07$ per 1 % (p. 35).
- Horizontal-vertical coupling, near $\nu_x - \nu_y = n$ with $n = 3$ (pp. 35-36):

$$g = \frac{1}{2\pi}\left|\sum \frac{B'_{skew} l}{B\rho}\sqrt{\beta_x\beta_y}\,e^{i(\psi_x - \psi_y - \delta\cdot\Theta)}\right|,\quad B'_{skew} = \partial B_x/\partial x,\quad \delta = \nu_x - \nu_y - 3$$

  A quad rolled by small $\Theta$ has $B'_{skew} = B'\cdot 2\Theta$. Summing in quadrature with $\sigma_\Theta$:

$$\sigma_g = \frac{1}{2\pi}\cdot 2\sigma_\Theta\left(\sum\left(\frac{B' l}{B\rho}\right)^2\beta_x\beta_y\right)^{1/2} \approx \frac{1}{\pi}\cdot 5\times10^{-4}\cdot\left(44\left(\frac{10\cdot 1.26}{29.7}\right)^2 13\cdot 7.5 + 44\left(\frac{10\cdot 1.13}{29.7}\right)^2 6.0\cdot 15.3\right)^{1/2} = 5.9\times10^{-3}$$

  (lengths in m, gradients in T/m, $B\rho$ in Tm, $\beta$ in m: QF at $\beta_x = 13$ m, $\beta_y = 7.5$ m; QD at $\beta_x = 6.0$ m, $\beta_y = 15.3$ m). Coupling into transverse amplitudes $(1 + (\delta/g)^2)^{-1/2} \approx (1 + (\delta/\sigma_g)^2)^{-1/2}$, about 9 % for the base tunes (11.747, 8.684): 1 cm horizontal excursion gives about 0.9 mm rms vertical. Large enough to consider a few skew-quad correctors, or tuning farther from the diagonal (p. 36).
- Sextupole errors in dipoles (p. 36): local sextupole contribution to chromaticity

$$(\Delta\xi_x, \Delta\xi_y) = \frac{1}{4\pi}\left(\frac{B'' l}{B\rho}\right) D\,(\beta_x, -\beta_y)$$

  With $\langle|B''/B_0|\rangle < 0.1$ m$^{-2}$: $(|\Delta\xi_x|, |\Delta\xi_y|) \approx 20\times(0.006, 0.009)$ for long dipoles, $10\times(0.02, 0.03)$ for short dipoles; negligible compared with (-14, -12).
- With module phase advance $(8\pi/5, 6\pi/5)$, the dipoles' average sextupole contribution to $3\nu_x = 35$ cancels over one arc, but the contribution to $\nu_x + 2\nu_y = 29$ builds maximally across an arc and cancels only across the ring, which depends on superperiodicity (p. 36).

3.3.4.3 Resonances (pp. 37-39). Resonances near the base working point: $\nu_x + 2\nu_y = 29$, $3\nu_y = 26$, and $4\nu_y = 35$ (DA). $\nu_x - \nu_y = 3$ was discussed above; $2\nu_x - 2\nu_y = 6$ (Montague type) is driven by space charge (Ch. 4). Isolated-resonance theory is applied roughly (p. 37).

- $\nu_x + 2\nu_y = 29$ (pp. 37-38). With $(8\pi/5, 6\pi/5)$ per module, sextupole driving terms add in phase from module to module. Because 29 is odd, the two arcs should cancel, but superperiodicity can be broken by straight-section tuning quads or field errors, so a phase error between arcs will arise. Safe region bounded by [3, pp. 233-238]:

$$\frac{1}{8}\left(\frac{\delta}{g}\right)^2 = \frac{1}{4}\frac{\varepsilon_y}{\pi} + 2\left(\sqrt{\frac{\varepsilon_x}{2\pi}} - \frac{1}{4}\frac{|\delta|}{g}\right)^2,\qquad -\frac{1}{4}\left(\frac{\delta}{g}\right)^2 = 2\frac{\varepsilon_x}{\pi} - \frac{\varepsilon_y}{\pi}$$

$$g = \frac{\sqrt{2}}{8\pi}\left|\sum\frac{B'' l}{B\rho}\sqrt{\beta_x}\,\beta_y\,e^{i(\psi_x + 2\psi_y - \delta\cdot\theta)}\right|,\qquad \delta = \nu_x + 2\nu_y - 29 = 0.12$$

  If sextupoles were in all three cells of a module, $g$ per module would almost vanish because $\langle\Delta(\psi_x + 2\psi_y)_{cell}\rangle = (2/3)\cdot 2\pi$. With sextupoles in two of three cells, $g \approx 1.36$ m$^{-1/2}$ per module; ignoring $\delta\cdot\theta$, $g \approx 6.82$ m$^{-1/2}$ per arc since $\Delta(\psi_x + 2\psi_y)_{module} = 4\pi$. With phase error between arcs $\Phi \equiv \Delta\psi_x + 2\Delta\psi_y \pmod{2\pi}$:

$$g_{racetrack} = 2\,|\sin(\Phi/2)|\,g_{arc}$$

  The boundary crosses the injected beam (31 x 31 mm-mr square) at $\Phi \approx 105°$; superperiodicity must be preserved better than that. Including space charge and second-order sextupole tune spread: if 10 % of the beam emittance is shifted within reach of the line and the tune width is to be $\delta \le \pm 0.01$ at injection, $\Phi < 24°$ is required; near extraction $\Phi < 21°$ would let the whole beam be within $\pm 0.01$ of the line. Space charge detuning might limit the instability [5]; to be studied if the base configuration is pursued (p. 38).

Figure 3.3.8 (p. 38): "safe regions" for $\nu_x + 2\nu_y$ in the base configuration, axes $\varepsilon_x/\pi$ and $\varepsilon_y/\pi$ [mm-mr], 0-300 each, for $\Phi$ = 45, 90, 135, 180 deg. Boundaries (read from figure, approx.): 45 deg from (0, 135) up to a peak at (68, 270) and down to (270, 0); 90 deg from (0, 40), peak (20, 79), to (79, 0); 135 deg from (0, 22), peak (12, 46), to (46, 0); 180 deg from (0, 19), peak (10, 39), to (40, 0). Two squares in the lower left: injection emittance about 31 x 31 and extraction about 4.2 x 4.2 mm-mr (Eq. 3.1). Caption: ignoring space charge and second-order sextupole effects, the injected beam is inside the boundary provided $\Phi \ll 105°$.

- $3\nu_y = 26$ (p. 39). Excited even without field errors by rolled chromaticity sextupoles. Maximum vertical emittance inside the (0,3) separatrix (Eq. 3.2; uses the area of an equilateral triangle with vertices at the resonant orbits; with the in-circle replace $2/\sqrt{3}$ by $\pi/9$):

$$\varepsilon_{max} = \frac{2}{\sqrt{3}}\left(\frac{\delta}{g}\right)^2,\quad \delta \equiv 3\nu_y - 26,\quad g \equiv \frac{1}{12\sqrt{2}\,\pi}\left|\sum\left(\frac{B''_{skew} l}{B\rho}\right)\beta_y^{3/2} e^{i(3\psi_y - \delta\cdot\theta)}\right|$$

  $\theta = s/R$ is the azimuth. Dipole error: $B''_{skew} = 2Ba_2$ ($a_2$ skew sextupole coefficient); rolled sextupole: $B''_{skew} = B''\cdot 3\Theta$. Hence

$$g = \frac{1}{12\sqrt{2}\,\pi}\left|\sum_{dipoles} 2a_2\,\phi\,\beta_y^{3/2}e^{i(3\psi_y - \delta\theta)} + \sum_{sextupoles}\left(\frac{B'' l}{B\rho}\right)(3\Theta)\,\beta_y^{3/2}e^{i(3\psi_y - \delta\theta)}\right|$$

  ($\phi$ = dipole bend angle.) Systematic errors cancel across an arc: $3\Delta\psi_y|_{module} = 18\pi/5 \simeq (-1/5)\cdot 2\pi$. Random errors in quadrature:

$$\sigma_g^2 = \frac{1}{8\pi^2}\left[\frac{1}{9}\left(\sum_{dipoles}\phi^2\beta_y^3\right)\sigma_{a_2}^2 + \frac{1}{4}\left(\sum_{sextupoles}\left(\frac{B'' l}{B\rho}\right)^2\beta_y^3\right)\sigma_\Theta^2\right]$$

  Sextupole term only: 20 sextupoles with $B''l/B\rho \approx 0.50$ m$^{-2}$ and $5.3 < \beta_y < 6.8$ m (median 6.2 m); 20 with $-0.72$ m$^{-2}$ and $14.2 < \beta_y < 19.8$ m (median 16.7 m):

$$\sigma_g^2\,[\text{m}^{-1}] = \frac{1}{32\pi^2}\cdot 20\cdot(0.5^2\cdot 6.2^3 + 0.72^2\cdot 16.7^3)\cdot 0.0005^2 = 3.9\times10^{-5}$$

  At injection, maximum-amplitude particles ($\varepsilon \approx 31\pi$ mm-mr) feel the resonance only for $\delta < 5.7\times10^{-5}$: not threatening.

- $4\nu_y = 35$ (p. 39): DA appears "seeded" on this line [3, pp. 281-284]. No octupoles in the models, so the line is excited by sextupoles at strength quadratic in $B''/B\rho$; the same sextupoles shift large-amplitude tunes onto it. Its importance for beam loss in ISIS was discussed in PD1 [1, p. 3-18].

#### 3.4 Alternative Designs (pp. 40-42)

Alternatives considered (not all studied thoroughly): combined-function magnets (in PD1); (a) other arc module phase advance; (b) missing magnet (MM): no small dipole in the central cell; (c) triangular transitionless lattice (IG, "imaginary $\gamma_t$"). MAD lattice files for all of them were posted at http://www-bd.fnal.gov/pdriver/8GEV (p. 40).

Table 3.4.2. Optical properties of alternative lattices (lengths in m) (p. 40)

| Property | PD2 | MM (racetrack) | IG |
|---|---|---|---|
| $\Delta\psi_{cell}$ | $(8\pi/15, 2\pi/5)$ | $(\pi/2, \pi/2)$ | $(\pi/2, \pi/2)$ |
| Cells/arc | 3 x 5 = 15 | 3 x 4 = 12 | N/A |
| Cells/straight | 7 | 6 | 4 |
| $(\nu_x, \nu_y)$ | (11.747, 8.684) | (9.048, 8.784) | (8.366, 7.805) |
| max $(\beta_x, \beta_y)$ | (15.141, 20.332) | (19.225, 20.695) | (41.363, 36.120) |
| min $(\beta_x, \beta_y)$ | (4.105, 4.570) | (5.578, 4.642) | (1.014, 1.252) |
| max $D_x$ | 2.523 | 4.334 | 2.809 |
| min $D_x$ | 0.0 | -0.061 | -3.819 |
| $\alpha$ | 0.0053 | 0.0066 | -0.006 |
| $\gamma_t$ | 13.758 | 12.349 | N/A |

Table 3.4.3. Hardware and space usage in two alternative designs (p. 41)

| Lattice | Element | Name | Number | Length [m] | Field |
|---|---|---|---|---|---|
| MM | Dipoles | B1 | 2x4x2 = 16 | 7.780 | B = 1.49 T |
| MM | Quadrupoles | QF | (6+3x4)x2 = 36 | 1.059 | B' = 10.29 T/m |
| MM | | QD | (6+3x4)x2 = 36 | 1.059 | -10.07 T/m |
| MM | FREE (total) | | | 273.401 | |
| IG | Dipoles | B2 | 3x2x3 = 18 | 7.88 | B = 1.26 T |
| IG | | B2145 | 2x2x3 = 12 | 2.95 | 1.26 T |
| IG | Quadrupoles | QFS+QFS | 2x3 = 6 | 0.50 | B' = 8.13 T/m |
| IG | | QDS+QDS | 1x3 = 3 | 0.50 | -8.13 |
| IG | | QDAF+QDS | 2x3 = 6 | 0.50 | -8.13 |
| IG | | QDLBX | 3x3 = 9 | 1.00 | -8.13 |
| IG | | QFLBX | 3x2x3 = 18 | 1.00 | 8.13 |
| IG | | QDLBY | 2x2x3 = 12 | 0.72 | -8.13 |
| IG | | QFLBY | 2x3 = 6 | 0.72 | 8.13 |
| IG | | QDT | 4x2x3 = 24 | 0.24 | -2.03 |
| IG | | QFT | 2x3x3 = 18 | 0.24 | 2.03 |
| IG | Sextupoles | HS1 | 2x3x3 = 18 | 0.25 | B'' = 16.86 T/m^2 |
| IG | | VS1 | 2x3x3 = 18 | 0.25 | -24.70 |
| IG | | HS2 | 2x2x3 = 12 | 0.25 | -16.86 |
| IG | | VS2 | 2x2x3 = 12 | 0.25 | 24.70 |
| IG | FREE (total) | | | 254.38 | |

Note (not in source): MM: 16 x 7.780 = 124.48 m of dipole (close to PD2's 124.8 m) and 36 + 36 = 72 quads; 2 x (6 + 12) = 36 cells would give 474.2/36 = 13.17 m per cell if all cells were equal (cell length not printed). The MM "Cells/straight 6" and "3 x 4 = 12 cells/arc" in Table 3.4.2 agree with the (6+3x4)x2 quad count. IG dipole length: 18 x 7.88 + 12 x 2.95 = 177.24 m at 1.26 T.

##### 3.4.1 Alternative Phase Advance Lattices (pp. 40-41)

- PD1: 4 modules per arc with $(3\pi/2, 3\pi/2)$ per module. With 5 modules the module phase advance must be $(m_x\pi/5, m_y\pi/5)$, $m_x, m_y$ integers. To zero dispersion in the straights: (a) $m_x$ even and (b) each module a first-order achromat (otherwise arc dispersion is not periodic across module boundaries). $m_x = 8$ puts $\gamma_t$ comfortably above the energy reach; $m_x = 6$ gives insufficient horizontal focusing (p. 40).
- For much of the study, $(8\pi/15, \pi/3) = (96°, 60°)$ per cell ($m_x = 8$, $m_y = 5$), i.e. $\Delta\psi_y|_{module} = \pi$. With parallel-edge dipoles, vertical edge focusing perturbs the module so it sits on the half-integer stop band: either unstable vertically or $\beta_y$ does not match into the straights. One design used the arcs as non-periodic beam lines, but needed individually powered trims to control $\beta_y$ in the arcs (pp. 40-41).
- Choice: (a) main-bus quads match arcs and straights automatically, trims only for small perturbations; or (b) trims control arc lattice functions even in the base configuration. Choice (a) was made, with $(8\pi/5, 6\pi/5)$ per module; bonus: arcs transparent in both planes. Penalty: $\nu_x + 2\nu_y = 29$ when superperiodicity is broken. If superperiodicity is preserved, tracking suggests $4\nu_y = 35$ dominates DA (which the $(8\pi/15, \pi/3)$ design could also excite). Working point choice is an important operational issue (p. 41).
- Footnote 4 (p. 41): not studied, $(8\pi/5, 7\pi/5)$ per module; the resonance of concern would be $2\nu_x + 2\nu_y = 44$, which with 44 cells and space-charge driving "could be ominous".

##### 3.4.2 Missing Magnet Lattice (p. 42)

Small dipoles removed from central cells: more free space, removes about 40 % of the momentum compaction (raising $\gamma_t$), lengths and strengths adjusted so the module stays a linear achromat. Only one quad and one dipole species: one of the simplest lattices. Not pursued: max dispersion about 3 m, $\beta_{x,max} \approx 26$ m, $\beta_{y,max} \approx 30$ m, too large for $\varepsilon_{inv} = 40\pi$ mm-mr at injection (p. 42). (Table 3.4.2 lists different values for MM: max $D_x$ 4.334, max $\beta$ (19.225, 20.695), $\gamma_t$ 12.349 lower than PD2; see Caveats.)

##### 3.4.3 Transitionless Lattice (p. 42)

A superperiod-3 triangular lattice with negative momentum compaction ("imaginary $\gamma_t$"; more correctly transitionless: the slip factor $\alpha - 1/\gamma^2$ never becomes positive). Each arc has three low-$\beta_x$ and two low-$\beta_y$ regions; low-$\beta_y$ regions coincide with negative dispersion, which makes $\alpha$ negative. Small $\beta$ in one place requires large $\beta$ elsewhere. Not pursued: max $|D| \approx 3.8$ m with $\beta_{x,max} \approx 41$ m and $\beta_{y,max} \approx 36$ m too large (p. 42). Table 3.4.2: $\alpha = -0.006$, tunes (8.366, 7.805), 4 cells per straight, dipoles at 1.26 T.

## Design recipes and rules

1. Fix the circumference first (474.2 m to match the Booster and give 1:7 with the MI). Divide it into identical cells (PD2: 44 x 10.777 m) so that arcs and straights share one cell type; arcs differ only by dipoles (pp. 11, 25, 26).
2. Use doublet cells to reduce the number of dipoles (dipole ends eat drift space) and quad families (p. 11).
3. Arc = $N$ modules, each a first-order achromat with horizontal phase advance $m_x\pi/N$, $m_x$ even, so the arc phase advance is a multiple of $2\pi$ and dispersion is zero in the straights. Choose the vertical phase so that the arc is transparent in both planes (PD2: $(8\pi/5, 6\pi/5)$ per module, arc = identity) (pp. 23, 25, 40-41).
4. $\gamma_t$ is set by the horizontal phase advance per cell; about 96 deg per cell ($m_x = 8$ of 5 modules) gives $\gamma_t = 13.8$ for 474.2 m; $m_x = 6$ gives insufficient focusing (p. 40). Placing a short dipole at the high-dispersion centre of each module contributes about 40 % of $\alpha$; removing it raises $\gamma_t$ but increases $D_{max}$ and $\beta_{max}$ (pp. 29, 42).
5. Avoid a vertical module phase advance of $\pi$ (half-integer) when parallel-face dipoles add vertical edge focusing (pp. 40-41).
6. Bounds on lattice functions for a 40$\pi$ mm-mr normalized beam at 600 MeV with $\pm 1$ % momentum spread: $\beta \le 20$ m, $D \le 2.5$ m; aperture from $A = \sqrt{3\varepsilon_N\beta_{max}/\beta\gamma} + D_{max}\Delta p/p + 10$ mm (pp. 18, 23).
7. Spacing rules: at least 0.47 m between doublet quads, at least 0.85 m between quad and dipole, trims 0.19 m from main quads (pp. 24, 25).
8. Field limits: dipole at most 1.5 T, quad gradient at most 10 T/m, corrector kick at most 5 mrad (p. 24).
9. RF: at least 7.05 m between quads per straight cell lets three 2.35 m Booster cavities fit per cell; 21 cavities need 7 cells (p. 24). Place RF only where $D = 0$ (p. 23).
10. Injection: foil between the F and D quads of a doublet with $\beta_x \approx \beta_y \approx 10$ m; about 180 deg between first and last painting kickers (pp. 23-24).
11. Collimation in an arc with large $\beta$ and $D$ at primaries and at least 180 deg phase advance in both planes (p. 24).
12. Place chromaticity sextupoles in two of the three cells per module (in trim-quad slots). Sextupoles in all three cells would nearly cancel the $\nu_x + 2\nu_y$ driving term per module (p. 37). Keep the straight-section trims symmetric to preserve superperiodicity; arc-to-arc phase error $\Phi$ of $\nu_x + 2\nu_y$ below about 21-24 deg (p. 38).
13. Tune reach with 14 trims of 0.2 m: about $\pm 0.05$-0.06 per T/m at 8 GeV; plan for less than $\pm 0.3$ tuning range (p. 35).

## Relevance to the Booster replacement design

Requirements from `master_prompt.txt`:

1. Circumference 474.2 m: PD2 has exactly 474.2 m (44 x 10.777 m), designed to match the Booster (pp. 19, 22, 25). It is a directly usable template. However, PD2 is a racetrack (two 161.66 m arcs, two 75.44 m straights) in a new 27 ft deep tunnel at a new site (pp. 14, 17); it is not designed to fit the existing Booster tunnel footprint, whose geometry is not described in this part of the source.
2. Peak dipole field < 1.4 T: PD2 uses 1.49-1.5 T (pp. 19, 27), above the 1.4 T limit. Note (not in source): at 8 GeV kinetic ($B\rho = 29.65$ Tm), 1.4 T needs $\rho \ge 21.18$ m, i.e. total dipole length $\ge 2\pi \cdot 21.18 = 133.1$ m, 8.3 m more than PD2's 124.8 m; this would cut into PD2's 222.7 m of free space. Quad gradient 10 T/m (p. 24).
3. Stable TWISS: the PD2 linear lattice is fully specified by Table 3.2.1 and the cell description (pp. 25-27); the reconstruction above reproduces published tunes, $\gamma_t$ and $D_{max}$ in a transfer-matrix check. MAD files were posted at a URL (p. 40) but are not part of this source.
4. Minimum spacing: 0.47 m between doublet quads, 0.85 m quad to dipole, 0.19 m trim to main quad (pp. 24, 25). Note: these are gaps between magnetic lengths; Table 3.2.1 lengths exclude physical ends (p. 26).
5. 0.8 to 8 GeV: PD2 injects at 600 MeV (p. 19). Note (not in source): at 0.8 GeV kinetic, $p = 1.463$ GeV/c, $B\rho = 4.88$ Tm, $\beta\gamma = 1.560$ (vs 1.299 at 600 MeV), so the geometric emittance and the DA demands are smaller by about 17 %; injection field would be 0.25 T at $\rho = 19.86$ m.
6. No transition crossing: PD2 has $\gamma_t = 13.8$ vs extraction $\gamma = 9.53$; requirement $\gamma_t > 9.5$, $\alpha < 0.011$ (pp. 23, 29). This is the main template for a high-$\gamma_t$ FODO/doublet approach. The negative-$\alpha$ IG triangular lattice (p. 42, $\alpha = -0.006$) was rejected for large $\beta$ and $D$.
7. RF real estate for >= 20 Hz: PD2 runs at 15 Hz and plans 21 reused Booster cavities (2.35 m each, 49.35 m total), 3 per straight cell, in the dispersion-free straights; about 5 of 7 cells per straight are marked RF in Fig. 2.2 (pp. 16, 24). RF voltage requirements are in Ch. 4-5 (other pages). Note (not in source): a 20 Hz ramp would need more voltage than at 15 Hz; this source part gives no 20 Hz numbers.
8. Injection straight >= 8 m: PD2 cell has about 7.1 m free (7.139 m between trims, about 7.03 m inside one cell) (p. 25), less than 8 m in a single drift. Injection uses about 2 cells at the downstream end of P20 with the foil inside a doublet (pp. 16, 23-24). A design copying the PD2 cell would need a longer cell or a special injection cell to reach 8 m.
9. 10 ft tunnel and aisle: not addressed in Ch. 1-3. Magnet good field region 4 in x 6 in (p. 19); magnet cross-sections are in Ch. 5 (other agent).
10. Minimize peak beta: PD2 reaches $\beta_{x,max} = 15.14$ m, $\beta_{y,max} = 20.33$ m, $D_{max} = 2.52$ m with design bounds 20 m and 2.5 m (pp. 19, 23); the vertical beta wave from dipole edge focusing raises $\beta_y$ in the arcs from about 17 to 20 m (p. 28). Present Booster: 33.7 m and 3.2 m (p. 12). Table 3.4.2 gives max $\beta$ for the alternatives (MM 20.7 m, IG 41.4 m).

Parts that do not apply directly: siting, linac extension and transport lines (Ch. 2), MI operation modes (p. 20), and the racetrack geometry if the existing Booster tunnel footprint must be reused.

## Caveats

- Chapter boundary: the assignment said Chapter 4 starts near PDF p. 37; it starts at PDF p. 43. This page covers PDF pp. 1-42 to finish Chapter 3.
- Bending radius is inconsistent in the source: Table 2.2 gives 19.77 m (p. 19); the text uses $B\rho/B = 29.7/1.49 = 19.93$ m (p. 29); the total dipole length 124.8 m with $2\pi$ total bend requires 19.86 m (my arithmetic). Bend angles printed as 16.2 deg and 3.4 deg (p. 25) sum to 35.8 deg per module instead of 36 deg; with $\rho = 19.86$ m they are 16.29 deg and 3.43 deg.
- QF length: 1.261 m in Table 2.2 (p. 19), 1.262 m in Section 3.2.1 and Table 3.2.1 (pp. 25, 27). Peak dipole field 1.5 T (Table 2.2) vs 1.49 T (Table 3.2.1).
- $B\rho$ at 8 GeV is taken as 29.7 Tm in the source; 29.65 Tm from the proton mass (my arithmetic).
- Dynamic aperture: the text says $10^5$ turns (p. 31), the Fig. 3.3.6 legend says nturns = 10000 (p. 32). Values read from Fig. 3.3.6a (horizontal reach about 1370 at $dp = 0$, vertical about 880 at $\varepsilon_x = 0$) do not match the text's "25 x 40$\pi$" (1000) and "20 x 40$\pi$" (800) exactly; the figure axes have no units printed. A tiny label "sf all zero" (barely legible) is printed on the plot; its meaning is not explained, and the legend tunes at $\pm 2$ % (within 0.025 of the on-momentum tunes) imply the chromaticity was corrected.
- Section 3.4.2 text gives MM max $D \approx 3$ m, $\beta_{x,max} \approx 26$ m, $\beta_{y,max} \approx 30$ m and says removing the dipole raises $\gamma_t$, but Table 3.4.2 lists MM max $D_x$ 4.334 m, max $\beta$ (19.225, 20.695) and $\gamma_t$ = 12.349 (lower than PD2). The text and table may refer to different MM versions; the source does not say.
- The closed-orbit section refers to "Eq. (3.3.4.)", which is the unnumbered $M_{ij}$ formula (p. 33).
- Section numbering: TOC lists "2.5 Operation modes"; the text heading is 2.4 (pp. 3, 20).
- The reconstructed element positions (dipole placement in the drift, start offset 0.11 m, sextupole placement in trim slots) are mine, not the source's; they agree with Fig. 3.2.1 and reproduce the published optics.
- Labels on Fig. 2.2 (quad names) are not legible in the scan; the RF / injection / extraction extents are read approximately.
- All optics are single-particle, static-field results without space charge (p. 22); tracking excludes field errors, ramping, and synchrotron motion (p. 31). The design decisions "may not be final" (p. 22).

## References cited in the source

- [Ch. 1, 1] "The Proton Driver Design Study," FERMILAB-TM-2136. (December 2000) (p. 13)
- [Ch. 3, 1] R. Alber, et al., The proton driver design study. Technical report, Fermilab, December, 2000. Fermilab-TM-2136. (p. 42)
- [Ch. 3, 2] A. Piwinski. Handbook of Accelerator Physics and Engineering, p.72. Edited by A. Chao and M. Tigner. (p. 42)
- [Ch. 3, 3] L. Michelotti. Intermediate Classical Dynamics with Applications to Beam Physics. John Wiley & Sons, Inc., New York, 1995. (p. 42)
- [Ch. 3, 4] D. A. Edwards and M. J. Syphers. An Introduction to the Physics of High Energy Accelerators. John Wiley & Sons, New York, 1993. (p. 42)
- [Ch. 3, 5] I. Hofmann, A. Fedotov, and G. Franchetti. Space charge resonances in high intensity drivers. Presented at 20th ICFA Advanced Beam Dynamics Workshop: High Intensity High Brightness Hadron Beams. Fermilab., April 8-12 2002. (p. 42)
- Lattice files in MAD format: http://www-bd.fnal.gov/pdriver/8GEV (as printed, p. 40; not checked).
