---
title: Proton Driver Study II (Part 1)
authors: Edited by G.W. Foster, W. Chou, and E. Malamud for the Proton Driver Study II Group. Chapter 5 section authors (main author underlined in source) - 5.1 RF J. Griffin, J. Reid, D. Wildman; 5.2 Magnets V. Kashikhin, A. Makarov and J.-F. Ostiguy; 5.2.4 Henry Glass; 5.3 Power supplies C. Jach, D. Wolff; 5.4 Vacuum T. Anderson; 5.5 Control system M. Shea, J. Patrick
year: 2002 (May 2002)
identifier: FERMILAB-TM-2169
source_file: references/ProtonDriver2_2002.pdf
pages: 55-82
part: Part A (8 GeV synchrotron-based Proton Driver), Chapter 5 Technical Systems (5.1 RF, 5.2 Magnets, 5.3 Power supplies, 5.4 Vacuum, 5.5 Control system)
type: design report
topics: [magnets, rf-acceleration, rcs, vacuum, apertures, proton-driver, beam-parameters, space-charge]
---

# Proton Driver Study II, Part A, Chapter 5: Technical Systems

Page offset: in Chapter 5, PDF page = printed page "5-n" + 54 (printed 5-1 is PDF p. 55, printed 5-28 is PDF p. 82). All page references below are PDF page numbers. Chapter 5 pages are scanned images with no text layer; everything below was read from the page images (figures cropped and enlarged at 250 dpi).

Companion page for Chapter 4 (beam dynamics): `02_ch04_beam_dynamics.md`.

## Summary

Chapter 5 describes the hardware of the PD2 8 GeV, 15 Hz synchrotron in the 474.2 m Booster-size ring. RF (5.1): 20 modified two-gap Booster cavities with a 5-in bore, h = 84, 42.08 to 52.52 MHz, peak ring voltage about 1 MV per turn at about 5 ms; a 12.5% second harmonic in the magnet ramp lowers the peak rf beam power from 1.42 MW to 1.06 MW and adds about 5 ms to acceleration (p. 55-57). A large-bore prototype cavity ran at 55 kV peak; about 65 kV at 52 MHz is the expected maximum (p. 58-59). Passive inductive inserts for space-charge compensation are discussed using PSR and Booster experience (p. 59-61). Magnets (5.2): separated-function lattice, dipoles and quadrupoles on one bus, H-type dipoles at 1.5 T peak with 101.6 mm x 152.4 mm good field region, solid water-cooled copper conductors (stranded cable of PD1 dropped), 0.35 mm Si-Fe M17 laminations, 20 long dipoles of 5.646 m and 10 short dipoles of 1.188 m; quadrupoles with 8.8 cm inscribed radius, 9.56 T/m and 0.84 T pole tip at 8 GeV; dipole/quadrupole tracking error about 2% at 8 GeV, corrected by an independent active quadrupole system (p. 62-74). Power supplies (5.3): dual-harmonic (15 Hz + 12.5% of 30 Hz) resonant network of 22 cells, 0.535 H total, 5200 A peak, 4 power supplies (p. 75-77). Vacuum (5.4): "canned" magnets inside vacuum, $< 2\times10^{-7}$ Torr, 188 ion pumps, 148 vacuum interfaces (p. 78-79). Controls (5.5): ACNET, VME-based (p. 80-82).

## Key numbers

| Quantity | Value | Units | Context | Page |
|---|---|---|---|---|
| Mean orbit circumference | 474.2 | m | Table 5.1.1 | p. 55 |
| Cycle repetition rate | 15 | Hz | | p. 55 |
| Injection / extraction kinetic energy | 600 MeV / 8 GeV | | | p. 55 |
| Momentum acceptance (95%) | $\pm1$ | % | | p. 55 |
| Harmonic number | 84 | | | p. 55 |
| Occupied rf buckets | 82 | | Table 4.1 says 81 | p. 55 |
| RF frequency range | 42.0828 to 52.52 | MHz | | p. 55 |
| Protons per cycle | $2.5\times10^{13}$ | | | p. 55 |
| Average rf power delivered to beam per cycle | 444 | kW | | p. 55 |
| Longitudinal emittance per bunch (95%) | < 0.1 (inj.), < 0.2 (accel.) | eV-s | | p. 55 |
| Transition gamma | 13.82 | | | p. 55 |
| Peak rf beam power, pure sine / with 12.5% 2nd harmonic | 1.42 / 1.06 | MW | | p. 55 |
| Peak ring rf voltage | about 1 | MV/turn | at about 5 ms (46.11 MHz) | p. 57 |
| Number of cavities | 20 | | effective voltage per cavity 50 kV | p. 57 |
| Cavity shunt impedance (effective) $R_{sh}$ | 33.8 | k$\Omega$ | at 46 MHz | p. 57 |
| Cavity power dissipation | 37 | kW | at 50 kV | p. 57 |
| Average dc beam current | about 2.25 | A | 82 of 84 buckets, $3\times10^{11}$ each | p. 57 |
| Peak beam rf power demand | 1.039 | MW | at 23 ms (52.48 MHz), 52 kW per cavity | p. 57 |
| Prototype cavity peak accelerating voltage | 55 (run), about 65 (expected max at 52 MHz) | kV | per cavity | p. 58-59 |
| Cavity beam pipe bore | 5 | in (diameter) | large-bore modified Booster cavity | p. 58 |
| Dipole peak field | 1.5 | T | | p. 63-64 |
| Dipole good field aperture | 101.6 x 152.4 | mm (V x H) | | p. 64 |
| Dipole physical aperture | 101.6 x 273.1 | mm | | p. 64 |
| Dipole field homogeneity | $\pm0.0005$ | | | p. 64 |
| Long dipole B1 length | 5.646 (Table 5.3.1); 5.72 (Table 5.2.1) | m | 20 magnets | p. 64, p. 76 |
| Short dipole B2 length | 1.188 (Table 5.3.1); "approximately 1 m (1.06 m)" (5.2.5) | m | 10 magnets | p. 74, p. 76 |
| Dipole field ramp | $B_0 = 0.853$ T, $B_1 = 0.629$ T, 12.5% 2nd harmonic | | Eq. (5.2.3) | p. 63, p. 65 |
| Peak current (common bus) | 5170 (magnet tables), 5200 (PS table) | A | | p. 64, p. 71, p. 77 |
| Dipole lamination outer size | 1270 x 830 | mm (W x H) | Fig. 5.2.1 | p. 65 |
| Dipole coil overall length | 6325 | mm | Fig. 5.2.1 | p. 65 |
| Quadrupole peak gradient | 9.5626 | T/m | 8 GeV | p. 71 |
| Quadrupole pole tip field | 0.84 | T | 8 GeV | p. 71 |
| Quadrupole aperture (inscribed radius) | 8.8 | cm | | p. 71 |
| Quadrupole steel length | 1.2 | m | Table 5.2.2 (Table 5.3.1: QF 1.261, QD 1.126 m) | p. 71, p. 76 |
| Quadrupole outer size | 698 x 698 | mm | octagon, Fig. 5.2.8 | p. 71 |
| Number of quadrupoles | 44 QF + 44 QD | | | p. 76 |
| Tracking error at 8 GeV | about 2 | % | corrected by active quad system | p. 72 |
| Tune tolerance (tracking) | $\Delta\nu < 0.01$ | | whole cycle | p. 63 |
| Lamination | 0.35 mm (0.014 in) Si-Fe M17 (or M19) | | | p. 64, p. 67 |
| Total magnet inductance | 0.535 | H | | p. 77 |
| Magnet peak stored energy (total) | 7200 | kJ | | p. 77 |
| Number of resonant cells / power supplies | 22 / 4 | | | p. 77 |
| Dipole peak terminal voltage | 4.85 | kV | | p. 64 |
| Magnet peak voltage to ground | 3050 | V | | p. 77 |
| Vacuum average pressure | $< 2\times10^{-7}$ | Torr | | p. 78 |
| Vacuum aperture | 4 in x 6 in | | | p. 78 |
| Ion pumps | 188 (800 l/s) | | PD1: 384 | p. 79 |
| Vacuum interfaces | 148 | | PD1: 288 | p. 79 |

## Content

### 5.1 RF (J. Griffin, J. Reid, D. Wildman) (p. 55-61)

#### 5.1.1 Accelerating rf system (p. 55-57)

The accelerating voltage per turn $V\sin\phi_s$ and the rf power delivered to the beam per turn are derived directly from the rate of change of synchronous momentum, $cp(t)$ (p. 55).

**Table 5.1.1** Parameters for the PD2 8-GeV Proton Synchrotron (p. 55):

| Parameter | Value | Units |
|---|---|---|
| Mean orbit circumference | 474.2 | m |
| Cycle repetition rate | 15 | Hz |
| Injection kinetic energy | 600 | MeV |
| Extraction kinetic energy | 8 | GeV |
| Momentum acceptance (95%) | $\pm1\%$ | |
| Harmonic number | 84 | |
| Occupied rf buckets | 82 | |
| Rf frequency range | 42.0828 to 52.52 | MHz |
| Protons per cycle | $2.5\times10^{13}$ | |
| Average rf power delivered to beam per cycle | 444 | kW |
| Injection longitudinal emittance per bunch (95%) | < 0.1 | eV-s |
| Accelerated beam longitudinal emittance per bunch (95%) | < 0.2 | eV-s |
| Transition gamma | 13.82 | |

Note (not in source): $f_{rf} = h\beta c/C$. At 600 MeV ($\beta = 0.79244$) this gives 42.083 MHz, matching the table. At 8 GeV kinetic ($\beta = 0.99448$) it gives 52.81 MHz, not 52.52 MHz; 52.52/53.105 = 0.9890 equals $\beta^2$ at 8 GeV, so the printed upper value may contain an error. Table 4.1 (p. 51) gives "42 - 53 MHz". The text also quotes 52.48 MHz at 23 ms (p. 57).

Note (not in source): average power check: $2.5\times10^{13}\times7.4$ GeV $\times1.602\times10^{-10}$ J/GeV $\times15$ Hz $= 444$ kW, matching the table.

**Figure 5.1.1** (p. 56): acceleration ramps, (a) sinusoidal 15 Hz, (b) 15 Hz with 12.5% second harmonic. Horizontal axis time in ms ((a) 0 to 33, (b) about $-2$ to 36). Left axis kV and kW (0 to 1400); in (b) a right axis in GeV (0 to 10) for $cp$ (GeV/c) and kinetic energy $T$; in (a) $cp$ and $T$ are drawn on the left scale without their own axis (my reading: 800 on the left scale corresponds to 8 GeV). Values (read from figure, approx.):
- (a) rf beam power: about 110 kW at 1 ms, 1000 at 9 ms, peak about 1420 kW at 16 to 18 ms, 1000 at 25 ms, about 180 kW at 32 ms. $V\sin\phi_s$: about 30 to 130 kV at start, peak about 575 kV at 16 to 18 ms, about 50 kV at 33 ms. $T$ reaches about 800 (8 GeV) and $cp$ about 890 (8.9 GeV/c) at about 32 ms.
- (b) rf beam power: about 50 kW at $-2$ ms, 600 kW at 3 ms, 1000 kW at 10 ms, flat about 1030 to 1060 kW from 13 to 23 ms, 800 kW at 29 ms, about 110 kW at 35 ms. $V\sin\phi_s$: about 410 kV flat from about 10 to 24 ms, falling to about 0 at 35.5 ms. $T$ reaches 8 GeV at about 35.5 ms.

Text (p. 55): the second harmonic adds about 5 ms to the acceleration period and reduces the peak rf power to the beam from 1.42 MW to 1.06 MW, spreading the demand more evenly. The second type of Robinson stability requirement under heavy beam loading is that the power dissipated in the rf source be larger than that delivered to the beam; spreading the beam power over the cycle lets cavity and amplifier dissipation be balanced with adequate stability margin.

**Figure 5.1.2** (p. 56): rf ring voltage needed for a bucket area from 0.1 to 0.95 eV-s during the cycle. Horizontal axis time in ms ($-3$ to 36). Left axis rf kV (0 to 1000+), right axis eV-s (0 to 1.0); printed end labels 0.9288 (bucket area at end) and 0.1939 (bunch area at end). Values (read from figure, approx.):
- Ring $V_{rf}$: 620 kV at $-2.5$ ms, 815 at $-1.5$, 910 at $-0.5$, 960 at 0.5, about 990 kV from 1.5 to 3.5 ms, 960 at 5.5, 900 at 10, 870 at 13, 855 at 16, 845 at 20, 830 at 22.5, 810 at 24.5, 765 at 26.5, 700 at 28.5, 610 at 30.5, 480 at 32.5, 400 at 33.5, 310 at 34.5 ms.
- $V\sin\phi_s$: about 60 kV at $-1.5$ ms, 160 at 0.5, 250 at 2.5, 340 at 5.5, 400 at 9, about 410 to 415 flat from 10 to 22.5 ms, 370 at 26.5, 300 at 29.5, 220 at 31.5, 130 at 33.5, 10 at 35.5 ms.
- 95% bucket area: about 0.10 eV-s up to 4 ms, 0.15 at 9, 0.20 at 12.5, 0.30 at 18, 0.40 at 22.5, 0.53 at 25, 0.60 at 27.5, 0.70 at 30.5, 0.80 at 32.5, 0.93 at 35.5 ms.
- 95% bunch area: about 0.07 to 0.08 eV-s at start, 0.10 at 15 ms, 0.15 at 27 ms, 0.19 at 35 ms.

Text (p. 56-57): bucket-to-bunch area ratios and bunch lengths are used to compute space-charge potential well distortion after injection. The calculation assumes enough inductance in the lattice that the effective ring $Z/n$ is inductive during acceleration, from $j30\ \Omega$ at injection to $j5\ \Omega$ at extraction. Bunch longitudinal emittance reaches 0.19 eV-s at extraction.

Cavity and amplifier operating points (p. 57):

At the peak voltage point, about 5 ms (46.11 MHz), ring voltage about 1 MV per turn:
- 20 cavities, effective voltage per cavity $V_c = 50$ kV.
- Effective cavity voltage $V_c = 2V_g\sin(\Delta)$, $V_g$ voltage at each gap, $2\Delta$ gap separation angle $= 136^\circ$.
- Anode-to-each-gap step-up ratio about 1.4 at 46 MHz; anode to effective gap voltage step-up 2.6; anode rf voltage 19.23 kV.
- Measured resonant anode load resistance of modified cavities at 46 MHz: 5 k$\Omega$, transformed to effective cavity shunt impedance $R_{sh} = 33.8$ k$\Omega$.
- Cavity power dissipation $V_c^2/2R_{sh} = 37$ kW.
- Accelerating voltage $V_c\sin\phi_s = 253$ kV ring (12.65 kV per cavity); with 50 kV, $\phi_s = 14.7^\circ$.
- 82 of 84 buckets filled with $3\times10^{11}$ ($4.88\times10^{-8}$ C) each: average dc current about 2.25 A. The small $\phi_s$ means a tightly bunched beam; the Fourier component of rf beam image current $i_i$ is about 4.5 A, which could generate 152 kV at the effective gap if the cavity were tuned to resonance. A local phase-lock loop comparing cathode drive current phase with anode voltage phase detunes the cavities above beam resonance (below transition) so the power tube sees a real load.
- Beam power requirement 504 kW (25.4 kW per cavity). Grid bias, rf drive and conduction angle set so anode dissipation is 120 kW; with correct detuning the amplifier delivers 188 kW to a real load, efficiency about 61%.
- Definitions: $R_o \equiv V_c^2/2P_d$ (effective gap shunt impedance representing anode dissipation plus cavity losses); $i_o \equiv V_c/R_o$; $Y \equiv i_i/i_o$. Detuning angle $\Theta = \arctan(Y\cos\phi_s) = 34.7^\circ$.
- Second Robinson criterion: stability factor $SF = Y\sin\Theta\cos\Theta/\cos\phi_s$ must be < 1. Here $SF = 0.347$.

At 23 ms (52.48 MHz), peak beam rf power demand:
- 1.039 MW (52 kW per cavity); ring voltage 836 kV (41.8 kV per cavity); $V\sin\phi_s = 415$ kV (20.8 kV per cavity); $\phi_s = 29.8^\circ$.
- Anode dissipation again 120 kW: detuning angle $\Theta = 31.9^\circ$; amplifier delivers 198 kW at efficiency 62%; $SF = 0.37$.

Note (not in source): check of the 5 ms point: $\sin68^\circ = 0.927$, so $V_g = 50/(2\times0.927) = 27.0$ kV per gap; $27.0/1.4 = 19.3$ kV anode; $5\ {\rm k}\Omega\times2.6^2 = 33.8$ k$\Omega$; $Y = \tan34.7^\circ/\cos14.7^\circ = 0.716$ and $SF = 0.716\sin34.7^\circ\cos34.7^\circ/\cos14.7^\circ = 0.346$. All consistent.

#### 5.1.2 Large bore (5-in diameter) Booster cavity (p. 58-59)

- Bucket area and beam power needs can be met with reasonable efficiency and stability by 20 rf stations of the two-gap design now in the FNAL Booster. The existing cavities' beam pipe aperture is too small; modification of an existing cavity for larger aperture is under way (ref. [1]); measurements and specifications are in Ch. 5 of the PD1 report (ref. [2]). The modified cavities use new solid-state driver amplifiers (Berenc and Reid, ref. [3]) (p. 58).
- The first welded prototype with increased aperture ran at high power with two standard Booster tuners and one Main Injector tuner in the MI-60 rf test station, without the ceramic vacuum windows. It ran with standard Booster frequency and anode voltage waveforms at a nominal 55 kV peak accelerating voltage (Fig. 5.1.3). The maximum expected is near 65 kV at 52 MHz, limited by voltage breakdown in the existing ferrite tuner assembly; increasing the tuner stem connecting inductances may lift this limit at the cost of a small reduction of rf voltage at the tuners (p. 58).
- Mechanical drawings for a cavity that fits in the present Booster tunnel are being prepared; one cavity was planned to be ready for testing by late 2002. Six ceramic windows (two per cavity) have been delivered (p. 58).
- At the proposed high current, the main expected problem is longitudinal coupled-bunch instability from spurious resonances in the rf system or elsewhere. The double-gap design is sensitive to end-to-end mode excitation; this mode must be damped or eliminated. If these issues are solved, there is no serious barrier (p. 58).

**Figure 5.1.3** (p. 59): oscilloscope trace of the large bore prototype cavity running a typical Booster waveform; time axis 0 to 45 ms (22.5 ms at centre). The rf wave envelope is $\pm55$ kV. The gap voltage monitor rises from about 1 ms to about 6 ms, stays flat to about 32 ms, then falls to near zero at about 42 ms. The amplifier anode current peaks near 6 ms, oscillates and decreases toward the end (read from figure, approx.; vertical scale per division not printed).

#### 5.1.3 Passive inductance compensation for space-charge potential well distortion (p. 59-61)

- In the present Booster about 65% of the per-cycle beam loss occurs within 4 to 5 ms after injection (in addition to about 30% lost during injection itself). This is conjectured to come from combined transverse and longitudinal space-charge effects (ref. [4]); it could become unacceptable at higher intensity (p. 59).
- Longitudinal space-charge potential well distortion can be cancelled by adding inductance to the lattice (ref. [5]). Simulations of an earlier proton driver (PD1 Ch. 5-8, 9) showed a large loss reduction. Tested at LANL PSR (800 MeV) and KEK 12 GeV PS (refs. [6, 7]); predictions of effective rf focusing were confirmed (p. 59).
- PSR: harmonic number 1, revolution period about 358 ns, gated injection bunches about 300 ns. Inductance from two tanks of M4C21A Toshiba ferrite, 30 cores each, about 4 $\mu$H, initially thought to be about 2/3 of the inductance needed for exact compensation. Aim: reduce leakage of protons into the gap between bunches, where they can interact with trapped electrons and cause e-p instability. The inductive reactance must act over the frequency range of the bunch Fourier components; at PSR (low revolution frequency, long bunches) the ferrite response matched well (p. 59-60).
- At higher intensity the PSR inserts caused a severe self-bunching instability near 72 MHz. A TM$_{01}$ radial transmission line resonance near 84 MHz with $Q \sim 4$ to 5 was found in the ferrite geometry. Heating the ferrite to about 130 $^\circ$C raises $\mu''$ and lowers $Q$ to about 1.5 to 2, which allows operation; it also raises $\mu'$ so that the inductance equals or exceeds exact compensation. The roughly rectangular injected distribution then creates its own longitudinal barriers at each end, so the injected beam length can approach the rotation period. PSR now runs near 9.6 $\mu$C per cycle, about 40% above the latest rf upgrade goal (ref. [8]) (p. 60).
- Two similar inserts were installed in the Fermilab Booster. The Booster accelerates 400 MeV to 8 GeV at h = 84, so the ferrite response does not match the beam Fourier components. As a first step two PSR-like inserts were installed, expected to compensate about 20% of the space-charge force near injection. Concern: coupled-bunch instability from the TM$_{01}$ resonance at 73 MHz; up to $4.6\times10^{12}$ no signal near 73 MHz seen on the resistive wall monitor. No improvement in losses was seen; possible reason: total inductance of the two inserts (about 10 $\mu$H) is too low. Six to eight more inserts are planned (p. 60).
- PD2, with five times the present Booster intensity, is an ideal candidate for inductive inserts; R&D on higher frequency ferrites matched to shorter PD2 bunches is recommended (p. 61).

### 5.2 Magnets (V. Kashikhin, A. Makarov, J.-F. Ostiguy) (p. 62-74)

Introduction (p. 62-63):
- PD1 (Dec. 2000, ref. [1]): 1 MW at 16 GeV. PD2 design parameters are "380 kW at 8 GeV" in this section. The main magnet change is the good field aperture, reduced from 12.7 cm x 22.86 cm (5 in x 9 in) to 10.16 cm x 15.25 cm (4 in x 6 in), giving smaller magnets, lower stored energy and lower operating cost.
- PD1 used a special water-cooled stranded cable to suppress conductor eddy currents; it is expensive and reliable joints were not established. PD2 uses conventional water-cooled solid conductor coils; fabrication and cost are well understood; the compromise is lower operating efficiency.
- Space-charge tune shift and spread are limited by a small circumference (rapid cycling) and a transversely spread beam (large aperture).
- Aperture is a main cost driver: magnet size, fabrication cost, power consumption and power supply cost are directly proportional to stored magnetic energy. Aperture depends on space charge, on the vacuum pipe type, and on margin for loss control.
- A conducting beam pipe cannot be used because of eddy-current losses. A ceramic pipe with thin inner conducting strips is costly in aperture (ceramic walls must be thicker). PD2 follows the Fermilab Booster approach: the entire magnet is inside an evacuated enclosure; special care is needed for good vacuum, which matters because beam-loss activation is important at high intensity.
- Separated-function lattice with dipoles and quadrupoles on a common bus. Large, energy-dependent space-charge tune shift and spread require tight tune control during the whole cycle, so dipole/quadrupole tracking errors are a special concern.

A tracking error is equivalent to a momentum offset error and gives a tune shift (p. 63):

$$\Delta\nu = \xi_{\rm uncorrected}\left[\frac{\Delta G}{G} - \frac{\Delta B}{B}\right] = \xi_{\rm uncorrected}\left[\frac{\Delta(G/B)}{(G/B)}\right] \qquad (5.2.1)$$

$\Delta G/G$ and $\Delta B/B$ relative gradient and dipole field errors. The relevant chromaticity is the uncorrected one, because a quadrupole tracking error produces no closed orbit error and chromaticity sextupoles have no effect (p. 63).

Tolerance, demanded conservatively for the entire cycle (p. 63):

$$\Delta\nu < 0.01 \qquad (5.2.2)$$

Based on ISIS experience, where tune control at this level was needed to avoid specific resonances at extraction. It may be relaxable: problem resonances could be avoided, and space-charge forces scale as $1/\gamma$ so tracking matters less later in the cycle; detailed simulations would be needed (p. 63).

Field level choice (p. 63):
- Some rapid cycling machines, like the Fermilab Booster, use combined function magnets to save space; good tracking follows from operating far from saturation (below 1 T).
- PD2 uses separated-function magnets with dipoles at an "aggressive" 1.5 T peak field. The field is set by two requirements: the MI/PD circumference ratio must be a simple rational fraction for synchronous transfer, and the circumference should be as small as possible to minimize the space-charge tune shift.
- Magnet transfer functions deviate from linearity above 1 T, but quadrupoles and dipoles can be designed with matched saturation. The residual tracking error (a percent or two) is handled by an independently powered active quadrupole correction system, which can also compensate the energy dependence of the tune during acceleration. Above 1.5 T good dipole/quadrupole matching quickly becomes harder.

Note (not in source): for 8 GeV kinetic, $p = 8.889$ GeV/c and $B\rho = 29.65$ T m; at 1.5 T, $\rho = 19.77$ m and the total dipole length is $2\pi\rho = 124.2$ m. Table 5.3.1 gives $20\times5.646 + 10\times1.188 = 124.8$ m. At 600 MeV, $B\rho = 4.066$ T m, i.e. 0.2057 T on the same $\rho$, which matches $B_0 - B_1$ in Eq. (5.2.3). For a 1.4 T limit, $\rho = 21.18$ m and the total dipole length would be 133.1 m.

#### 5.2.1 Dipoles (p. 63-70)

Conventional H-magnet. Homogeneity at high excitation is kept by profiled pole edges and by circular holes in the centre of the poles. Lamination cross section in Fig. 5.2.1, parameters in Table 5.2.1 (p. 63).

Field waveform (p. 63, 65):

$$B(t) = B_0 - B_1\cos(\omega t + \phi) + 0.125B_1\sin(2\omega t + 2\phi) \qquad (5.2.3)$$

$B_0$ injection field (Note (not in source): as printed; from the numbers, $B_0$ is the dc offset and $B_0 - B_1$ is the injection field), $B_1$ amplitude of the fundamental, $\omega/2\pi = f = 15$ Hz, $\phi$ a constant phase. For 8 GeV operation $B_0 = 0.853$ T, $B_1 = 0.629$ T (p. 65). The second harmonic lowers the maximum $dB/dt$; since the instantaneous rf accelerating voltage is proportional to $dB/dt$, the peak rf voltage and rf cost are reduced (p. 65).

**Table 5.2.1** Proton Driver II Main Dipole Magnet Parameters (p. 64):

| Parameter | Value | Units |
|---|---|---|
| Peak Dipole Field | 1.5 | Tesla |
| Good Field Aperture | 101.6 x 152.4 | mm$^2$ |
| Physical Aperture | 101.6 x 273.1 | mm$^2$ |
| Field Homogeneity | $\pm0.0005$ | |
| Magnet Length | 5.72 | m |
| Cycle Frequency | 15 | Hz |
| Peak Current | 5170 | A |
| Conductor Dimensions | 20.2 x 15 | mm$^2$ |
| Conductor cooling hole diameter | 10 | mm |
| No of turns/pole (3 conductors & top/bottom coils in parallel) | 12 | |
| Lamination Thickness | 0.35 | mm |
| Lamination Material | Si-Fe M17 | |
| Inductance | 18 | mH |
| DC Resistance | 4.7 | mOhm |
| Stored Energy | 0.063 | MJ |
| Coil Losses | 115 | kW |
| Core Losses | 16.3 | kW |
| Core mass | 37.000 (as printed; presumably 37,000) | kg |
| Peak Terminal Voltage | 4.85 | kV |
| Water Pressure Drop | 10 | bar |
| Water Flow | 1.7 | l/s |
| Water Temperature Rise | 17 | deg C |

Note (not in source): $\frac12LI^2 = \frac12\times0.018\times5170^2 = 241$ kJ (253 kJ with the 18.9 mH of Table 5.3.1), not 0.063 MJ; 63 kJ equals $\frac12\times0.0189\times2585^2$, i.e. half the current (one of two parallel coils). The 7200 kJ total of Table 5.3.2 is consistent with $\frac12\times0.535\times5200^2 = 7230$ kJ. Treat the 0.063 MJ entry with caution. Also: peak terminal voltage $\approx\omega L I_{15} + 2\omega L I_{30} = 94.2\times0.0189\times2200 + 188.5\times0.0189\times280 = 3.9 + 1.0 = 4.9$ kV, consistent with 4.85 kV.

**Figure 5.2.1** (p. 65): dipole cross section and coil detail (dimensions in inches with mm in brackets, as printed):
- Lamination outer: 50.0 in [1 m 270 mm] wide, 32.7 in [830 mm] high.
- Coil outer span: 31.5 in [800 mm]; pole width: 15.0 in [380 mm].
- Gap: 4.0 in [102 mm] (marked on the left) and 3.9 in [100 mm] (marked on the right of the gap); the drawing shows a pole with profiled edges and two small holes on the mid-plane axis region.
- Coil window height: 15.4 in [390 mm]. Pole hole: diameter 0.47 in [12 mm]; a dimension 4.9 in [124 mm] locates it (exact reference not clear from the drawing).
- Coil note: "COIL 6 X 12 = 72 TURNS, CONDUCTOR 20.2 X 15 MM, HOLE DIAMETER 10 MM". Each of the four coil blocks in the cross section shows a 6 x 12 conductor array.
- Coil plan view: overall length 249.0 in [6 m 325 mm]; straight part 225.2 in [5 m 720 mm]; end 9.8 in [249 mm]; 14.0 in [356 mm]; 8.0 in [202 mm]; inner opening height 15.4 in [390 mm]; 9.7 in [247 mm]; 1.1 in [27 mm].
- Coil end/leads detail: 4.0 in [102 mm]; "1.500 X 3/8" WALL" tube; 5.3 in [134 mm].
- Caption: note the circular holes in the pole centres and the parallel connections at one of the coil ends.

Note (not in source): turn count. The drawing gives 72 conductors per coil block; with 3 conductors in parallel this is 24 electrical turns per coil, and with top and bottom coils in parallel each coil carries 2585 A, giving $2\times24\times2585 = 124$ kA-turns, which matches $B g/\mu_0 = 1.5\times0.1016/\mu_0 = 121$ kA-turns. The table entry "12 turns/pole" does not obviously match this; I cannot resolve it from the source.

**Figure 5.2.2** (p. 65): magnetic field ramp and its derivative for 8 GeV ($B_0 = 0.853$ T, $B_1 = 0.629$ T). Left: B [T] (0 to 2) vs t [s] (0 to 0.15): minimum about 0.21 T at $t = 0$, maximum 1.5 T at about 0.038 s, minimum again about 0.067 s, next maximum about 0.105 s. Right: dB/dt [T/s] ($-80$ to 60): flat-topped positive part at about +44 T/s from about 0.01 to 0.022 s; negative minimum about $-74$ T/s at about 0.052 s (read from figure, approx.). Caption: rf voltage is proportional to dB/dt; the maximum derivative is on the down ramp and sets the maximum magnet terminal voltage, although no beam is accelerated then.

Note (not in source): evaluating Eq. (5.2.3) with $\phi = 0$: $B_{min} = 0.2057$ T, $B_{max} = 1.5003$ T, rise time 38.1 ms, fall time 28.5 ms, $\max dB/dt = +44.5$ T/s, $\min dB/dt = -74.1$ T/s (pure sine with the same $B_1$ would give $\pm59.3$ T/s).

Pole overhang and Halbach's formula (p. 65-66): in an iron-dominated dipole good homogeneity is easy vertically up to the poles, but horizontally it needs pole overhang. Shimming the pole edges minimizes the required horizontal extent; designs can be judged against an estimate by K. Halbach (ref. [2]). With the x origin at the pole edge and the pole extending to $+\infty$, at fixed $x$ the complex field is even in $y$ and

$$H_y + jH_x = \sum_{n=-\infty}^{\infty}C_n\exp\frac{n\pi z}{g} \qquad (5.2.4)$$

$g$ total vertical gap, $C_n$ complex constants, $z = x + jy$. Finite field requires $C_n = 0$ for $n > 0$; $C_0 = H_{y0}$ is the field deep inside the aperture. With pole overhang $d$ (Fig. 5.2.3) and only the $n = -1$ harmonic, the error at the edge of the good field region is

$$\frac{\Delta B}{B} = \frac{\Delta H_y}{H_{y0}} \simeq \frac{1}{H_{y0}}\Re\{C_1\} = h_1\exp\frac{-\pi d}{g} \qquad (5.2.5)$$

Without shims the first harmonic dominates; a good shim cancels it and the second harmonic dominates. Halbach's two-parameter empirical relation

$$\frac{\Delta B}{B} \simeq \lambda_1\exp\frac{-\lambda_2 d}{g} \qquad (5.2.6)$$

with $\lambda_1, \lambda_2$ weakly geometry dependent and fitted to 2D calculations, is an adequate predictor. Required overhang grows in proportion to the gap, so any increase in vertical aperture (for example a thick ceramic pipe) increases the overall horizontal size proportionally. For the PD2 dipole $d/w \simeq 0.6$ and the achieved homogeneity agrees with Halbach's formula (p. 66).

Note (not in source): the text says "Figure 5.2.1 shows the predicted amount of overhang"; the plot is Figure 5.2.4. Also, the text uses $d/w$ while Fig. 5.2.4 uses $d/g$; $w$ is not defined.

**Figure 5.2.3** (p. 66): sketch of a semi-infinite dipole with pole overhang $d$ and full gap $g$; horizontal origin at the outer pole edge. No numbers.

**Figure 5.2.4** (p. 67): "Required overhang (K. Halbach)", field homogeneity (log, $10^{-11}$ to 1) vs $d/g$ (0 to 1.5). Unshimmed pole (solid, straight line): about 0.08 at $d/g = 0$, 0.01 at 0.4, $10^{-3}$ at 0.8, $10^{-4}$ at 1.2, $2\times10^{-5}$ at 1.5. Shimmed pole (dashed): about 0.17 at 0, 0.01 at 0.2, $6\times10^{-4}$ at 0.4, $2\times10^{-6}$ at 0.8, $10^{-7}$ at 1.0, $7\times10^{-9}$ at 1.2, $10^{-10}$ at 1.5. The curves cross near $d/g \approx 0.08$ (read from figure, approx.).

Note (not in source): fitting Eq. (5.2.6) to the read values gives roughly $\lambda_1 \approx 0.08$, $\lambda_2 \approx 5.5$ (unshimmed) and $\lambda_1 \approx 0.17$, $\lambda_2 \approx 14$ (shimmed). Approximate, from figure readings.

**Figure 5.2.5** (p. 68): OPERA-2d computed dipole field homogeneity $\Delta B_y/B_y$ along the mid-plane, x from 0 to 0.076 m (y = 0). Problem file "dipfinal.tr", transient solution at time 0.0333333 s, 53214 elements, 26734 nodes, 227 regions. Two curves:
- maximum excitation (solid; normalized to $B_y = -1.51657145$ T at the origin): rises to about $+1.45\times10^{-4}$ at x about 0.037 m, crosses zero at about 0.058 m, $-1.2\times10^{-4}$ at 0.064 m, $-3.5\times10^{-4}$ at 0.070 m, about $-6.6\times10^{-4}$ at 0.076 m.
- minimum excitation (dashed; normalized to $B_y = -0.16300944$ T): monotonic, about $-0.2\times10^{-4}$ at 0.035 m, $-0.5\times10^{-4}$ at 0.050 m, $-1.0\times10^{-4}$ at 0.055 m, $-2.0\times10^{-4}$ at 0.065 m, $-3.2\times10^{-4}$ at 0.070 m, about $-5.5\times10^{-4}$ at 0.076 m.
(read from figure, approx.)

Note (not in source): the good-field half width is 76.2 mm (152.4/2). Both curves stay within $\pm5\times10^{-4}$ out to about 72 to 74 mm and slightly exceed it at 76 mm. The minimum-excitation field at the origin (0.163 T) is below the 0.206 T injection field of Eq. (5.2.3).

Eddy currents and core losses (p. 66-69):
- Core eddy currents are largely suppressed by laminations, which block longitudinal flow; while lamination thickness is below the skin depth the main effect is extra loss (p. 66-67).
- Cores: 0.014 in (0.35 mm) isotropic Si-Fe laminations (M17 or M19), higher resistivity than low-carbon steel, lower coercivity (less remanent field at injection). Drawbacks: lower permeability at high field and lower saturation magnetization. At 15 Hz the skin depth in electrical steel is $\delta \simeq 1$ mm = 0.040 in. Thinner laminations are hard to handle, complicate assembly and reduce stacking factor because of the insulation coating (p. 67).
- Manufacturer core loss data are for sinusoidal 50 or 60 Hz; PD2 runs at 15 Hz with a non-zero average current $I_0$, which makes hysteresis loops asymmetric. Measurements on a small M17 core (Fig. 5.2.6): for 0.014 in laminations with 50% dc bias of the 1.5 T maximum amplitude, losses are about 0.2 W/lb (0.44 W/kg) (p. 67).

**Figure 5.2.6** (p. 69): M17 electrical steel loss measurements, core loss (W/lb) vs peak B (T), at 0.8 T and 1.5 T, frequencies 10, 15, 20, 30 and 60 Hz (legend partly blurred; 30 Hz reading is my best reading). Four panels (read from figure, approx.; image quality is poor):

| Panel | B (T) | 10 Hz | 15 Hz | 20 Hz | 30 Hz | 60 Hz |
|---|---|---|---|---|---|---|
| 14 mil, no bias | 0.8 | 0.1 | 0.12 | 0.15 | 0.2 | 0.7 |
| 14 mil, no bias | 1.5 | 0.3 | 0.4 | 0.5 | 0.7 | 2.7 |
| 25 mil, no bias | 0.8 | 0.15 | 0.2 | 0.25 | 0.45 | 1.1 |
| 25 mil, no bias | 1.5 | 0.7 | 0.95 | 1.15 | 1.7 | 4.3 |
| 14 mil, bias $B_{dc} = B/2$ | 0.8 | 0.05 | 0.06 | 0.07 | 0.09 | 0.21 |
| 14 mil, bias $B_{dc} = B/2$ | 1.5 | 0.15 | 0.2 | 0.22 | 0.33 | 0.78 |
| 25 mil, bias $B_{dc} = B/2$ | 0.8 | 0.13 | 0.16 | 0.18 | 0.22 | 0.37 |
| 25 mil, bias $B_{dc} = B/2$ | 1.5 | 0.37 | 0.48 | 0.72 | 0.84 | 1.38 |

Caption: 14 mil (0.35 mm) and 25 mil (0.64 mm) laminations, 10 to 60 Hz, with and without 50% dc bias.

Conductor eddy currents (p. 67-68): if the total conductor current is fixed externally, induced currents sum to zero over the cross section, but the non-uniform distribution raises losses (higher effective resistance). For a rectangular conductor in a uniform field $B_0\sin(\omega t)$ (p. 68):

$$P = \omega^2B_0^2Aa^2/16\rho \qquad (5.2.7)$$

$A$ conductor area, $a$ conductor width (Note (not in source): $a$ is the dimension perpendicular to the field; the source says "width"), $\rho$ resistivity; $P$ is power per unit length (Note (not in source): units not stated; dimensionally W/m). Losses fall with smaller conductor section or lower field. Smaller conductors increase the number of turns $N$ and so the terminal voltage (inductance $\propto N^2$), so multiple turns are connected in parallel: groups of three conductors in parallel, and top and bottom coils in parallel. Conductors are not transposed: transposition would reduce losses slightly but make end connections complex (p. 68).

In PD1 the stranded conductor made eddy currents negligible but costs about an order of magnitude more than conventional copper conductor and needs reliable joints. PD2 revisits solid water-cooled conductors (p. 68).

**Figure 5.2.7** (p. 70): OPERA-2d eddy current density (component J, A/m$^2$) in one coil block, transient solution at $t = 5.0\times10^{-4}$ s. Colour scale from $-2.3225\times10^7$ to $2.85644\times10^7$ A/m$^2$, midpoint 2669852.0. The block is 12 conductors wide by 6 high (72 conductors, numbered 9 to 222 in the OPERA labelling), each with a circular cooling hole; the pole edge (profiled) is on the left. Dimension labels "224" (block width) and "225" (block height) are printed, units not printed (my reading: mm). The largest non-uniformity (pink/red and blue) is in the lower-left conductors closest to the pole edge (read from figure).

Text (p. 69): eddy losses are high in conductors nearest the pole edge in the fringe field. Because the field there is mostly vertical, a rectangular (not square) conductor is used. Relatively high losses affect about 20% of the coil cross section; good thermal contact between conductors prevents local heating; the coil temperature is set by the total average dissipation. Lossy conductors could be moved away from the high field region (wider coil area or specially shaped coil) but this was not explored for lack of time; the adopted coils are the simplest to fabricate.

#### 5.2.2 Quadrupoles (p. 69-71)

- Four-fold symmetric. Horizontal and vertical focusing quadrupoles are identical. Aperture radius set to contain a rectangular good-field region of the same size as the dipoles'. A common current bus makes gradient and dipole strength track dynamically; turns and length are chosen to match optical and physical needs at low field (p. 69-70).
- At high field the gradient/dipole ratio must stay as constant as possible; this limits the maximum gradient. For the required aperture, when the pole tip field reaches 0.84 T the field at the edges of the truncated hyperbolic profile reaches about 1.5 T and saturation starts to affect linearity. Backleg saturation also contributes but can be controlled by the backleg width. In a four-fold symmetric quadrupole saturation does not spoil field quality much because all harmonics except order 4n (8n-pole) are suppressed; the first allowed harmonic is the 12-pole (p. 70).
- Tracking error vs excitation in Fig. 5.2.9; about 2.0% at 8 GeV (p. 70).

**Figure 5.2.8** (p. 71): quadrupole cross section and coil detail (inches, mm in brackets):
- Octagonal yoke: 27.5 in [698 mm] across flats horizontally and vertically; 25.5 in [648 mm] across the diagonal flats.
- Pole tip inscribed circle diameter 6.9 in [176 mm]; pole width 6.0 in [152 mm]; 4.0 in [102 mm] marked across the horizontal mid-plane (my reading: the vertical extent of the good field / beam pipe region, as for the dipoles).
- Coil note: "COIL 4 X 3 = 12 TURNS, CONDUCTOR 20 X 20 MM, HOLE DIAMETER 9 MM". Eight coil blocks (two per pole), each 4 x 3 conductors.
- Coil detail (right): 8.5 in [216 mm] diameter; 4.0 in [102 mm]; 1.5 in [38 mm] diameter pipes (lead or water connections).

**Table 5.2.2** Proton Driver II Quadrupole Magnet Parameters (p. 71):

| Parameter | Value | Units |
|---|---|---|
| Peak Gradient (8 GeV) | 9.5626 | Tesla/m |
| Pole Tip Field (8 GeV) | 0.84 | Tesla |
| Gradient Homogeneity | $\pm0.001$ | |
| Aperture (Inscribed circle radius) | 8.8 | cm |
| Peak Current | 5170 | A |
| Steel Length (F & D) | 1.2 | m |
| No of Turns/pole | 6 (2 cond in parallel) | |
| Inductance | 1.3-1.5 | mH |
| Conductor Dimensions | 20 x 20 | mm$^2$ |
| Conductor cooling hole diameter | 9 | mm |
| Coil Losses | 31 | kW |
| Max Terminal Voltage | 0.4 | kV |
| Lamination Area | 0.24 | m$^2$ |
| Lamination Thickness | 0.35 | mm |
| Lamination Material | Si-Fe M17 | |
| Core mass | 2200 | kg |
| Core losses | 1 | kW |
| Water Pressure Drop | 10 | bar |
| Water Flow | 0.32 | l/s |
| Water Temperature Rise | 23 | deg C |

Note (not in source): $9.5626\times0.088 = 0.8415$ T pole tip, consistent. Ampere-turns per pole needed $\approx G r^2/(2\mu_0) = 29.5$ kA; $6\times5170 = 31.0$ kA, consistent with 12 conductors per pole, 2 in parallel. The integrated gradient at 8 GeV is $9.5626\times1.2 = 11.5$ T (steel length), i.e. $K_1 = G/B\rho = 0.3225$ m$^{-2}$ at 8 GeV.

#### 5.2.3 Other magnets (p. 70-71)

Sextupoles: six-fold symmetric, aperture radius large enough for a 10.16 x 15.25 cm$^2$ rectangle, grouped in families with independent programmable supplies; no difficulties anticipated (p. 70). ISIS experience: good orbit control over the whole cycle is a key to low loss, because small orbit changes perturb tunes through orbit length and sextupole feed-down. PD2 has a full set of correctors; no difficulties expected (p. 70-71).

**Figure 5.2.9** (p. 72): normalized quadrupole/dipole tracking error $\Delta(G/B)/(G/B)$ vs common bus current (A, 0 to 6000). About 0 from 0 to 400 A, rises to about $+0.0045$ at 2200 to 2400 A, about $+0.0035$ at 3000 A, crosses zero at about 3950 A, $-0.005$ at about 4350 A, $-0.01$ at about 4650 A, $-0.021$ at 5170 A (read from figure, approx.). Caption: at 8 GeV (5170 A) the deviation is about 2%, compensated by an independent active correction system.

Note (not in source): with Eq. (5.2.1), a 2% tracking error and an uncorrected chromaticity of order $-10$ to $-20$ would shift the tune by 0.2 to 0.4, far above the 0.01 tolerance, hence the need for the active correction system. The chromaticity values are my assumption; the source does not give them here (Ch. 4 uses $\xi_y = -20$ as an example, p. 49).

#### 5.2.4 AC magnetic measurements (Henry Glass) (p. 72-73)

- Goal: verify dipole field homogeneity at 15 Hz. Rotating harmonic coils are usually DC but have been used for AC at Fermilab, most directly for Booster gradient magnets in April-May 2002: a 1.0 m coil in the aperture, placed in the body or at the ends with custom fixtures; tangential winding for multipoles and two pairs of bucking coils to remove dipole and quadrupole (p. 72).
- For separated-function PD2 dipoles: more tolerance to probe positioning; only a pair of dipole bucking windings is needed. Because of magnet sagitta, a short coil (0.5 to 1.0 m) is preferred to a full-length coil; total integrated strength then comes from a stretched wire or, preferably, a coil on a rigid curved form matching the magnet axis curvature (p. 72).
- Coil diameter as large as possible for high-order sensitivity; limited by the 101.6 mm vertical aperture, undersized by a few mm for rotation and support. Since the horizontal aperture is larger (152.4 mm), the probe is also displaced horizontally by about $\pm50$ mm from centre to map the full good-field region (p. 72).

**Figure 5.2.10** (p. 73): photograph of the AC measurement setup on a Booster combined function magnet in the tunnel. No numbers.

#### 5.2.5 Research and development (p. 73-74)

- High voltage: dipole maximum terminal voltage about 5 kV; in the resonant configuration the maximum voltage to ground is about 3.3 kV. Insulation is a reliability issue; Fermilab has limited high-voltage magnet experience; ISIS (RAL) runs reliably at about 10 kV; collaboration with RAL suggested (p. 73).
- Whole magnet in an evacuated enclosure: precautions in assembly to avoid degassing (p. 74).
- Metallic strips to reduce beam impedance will perturb the field; should be computed and measured (p. 74).
- The lattice uses two dipole types; the short one, about 1 m (1.06 m), is a good R&D prototype candidate for coil fabrication, HV insulation, vacuum, power loss and cooling (p. 74).
- Stranded water-cooled conductor remains interesting for RCS; R&D on joints and coil fabrication suggested (p. 74).
- Super-ferric magnets with new Nb-Ti cable (insulated filaments down to 0.1 $\mu$m in Cu-Ni matrix) could save size and power, possibly enough to offset cryogenics (p. 74).

### 5.3 Power supplies (C. Jach, D. Wolff) (p. 75-77)

A resonant network powers the main dipoles and quadrupoles; design similar to PD1 Ch. 7 (ref. [1]): a dual-harmonic resonant system, 15 Hz with a 12.5% second-harmonic (30 Hz) component (p. 75).

**Figure 5.3.1** (p. 75): PD2 magnet waveforms vs angle (deg, 0 to 360 of the 15 Hz period). Magnet current (left axis, A, 0 to 6000): about 700 A at 0 deg, 2000 A at 65 deg, 4000 A at 145 deg, peak about 5250 A at about 190 deg, 4000 A at 240 deg, 2000 A at 290 deg, minimum about 650 A at about 345 deg. Magnet voltage (right axis, V, $-8000$ to 8000): 0 V at 0 deg, about $-6000$ V minimum at 100 to 115 deg, 0 V at about 195 deg, about +6000 V maximum at 240 to 260 deg, back to 0 V at about 360 deg (read from figure, approx.; the right-axis to left-axis mapping is mine). The current rise (minimum to maximum) takes about 205 deg and the fall about 155 deg, consistent with a slower up-ramp.

Note (not in source): 205 deg of a 66.7 ms period is 38 ms, matching the 38.1 ms rise time computed from Eq. (5.2.3).

Network composition (p. 75):
- a. 10 resonant cells, each with 1 long dipole, 1 short dipole and one set of quads (D and F), total inductance 25.1 mH;
- b. 10 resonant cells, each with 1 long dipole and 2 sets of quads, total inductance 27.9 mH;
- c. 2 resonant cells, each with 7 sets of quads, total inductance 19.6 mH.

Each cell: equivalent magnet $L_m$, main choke $L_{ch}$, main capacitor bank $C$, auxiliary choke $L_1$, auxiliary capacitor bank $C_1$. All cells in series. Power supplies are inserted at or near virtual ground points (p. 75).

**Figure 5.3.2** (p. 76): typical resonant cell: $\frac12L_m$ in series, then a parallel combination of three branches (main capacitor $C$; main choke $L_{ch}$; auxiliary series branch $C_1$ + $L_1$), then $\frac12L_m$.

Note (not in source): checks with Table 5.3.1. Cell type a: $18.9 + 3.4 + 1.5 + 1.3 = 25.1$ mH (matches). Cell type c: $7\times(1.5+1.3) = 19.6$ mH (matches). Cell type b: $18.9 + 2\times2.8 = 24.5$ mH, not 27.9 mH. With 24.5 mH the total $10\times25.1 + 10\times24.5 + 2\times19.6 = 535.2$ mH matches the 0.535 H of Table 5.3.2; with 27.9 mH it would be 569 mH. The 27.9 mH is likely a misprint. Magnet counts: 20 long dipoles, 10 short dipoles and $10 + 20 + 14 = 44$ quad sets (44 QF + 44 QD), consistent with Table 5.3.1.

**Table 5.3.1** Magnet Load Parameters (p. 76):

| Magnet | Length (m) | Inductance (mH) | DC resistance (m$\Omega$) | Total number |
|---|---|---|---|---|
| Dipole, B1 | 5.646 | 18.9 | 4.7 | 20 |
| Dipole, B2 | 1.188 | 3.4 | 0.9 | 10 |
| Quadrupole, QF | 1.261 | 1.5 | 2.2 | 44 |
| Quadrupole, QD | 1.126 | 1.3 | 2.2 | 44 |

**Table 5.3.2** Main Magnet Power Supply Parameters (p. 77):

| Parameter | Unit | Value |
|---|---|---|
| Magnet current, peak | A | 5,200 |
| Magnet current, dc | A | 3,000 |
| Magnet current, ac 15 Hz | A | 2,200 |
| Magnet current, ac 30 Hz | A | 280 |
| Total magnet inductance | H | 0.535 |
| Total magnet DC resistance | $\Omega$ | 0.297 |
| Magnet peak voltage to ground | V | 3,050 |
| Magnet peak stored energy | kJ | 7,200 |
| Number of resonant cells | | 22 |
| Resonant cell main choke peak stored energy | kJ | 318 |
| Resonant cell aux. choke peak stored energy | kJ | 72 |
| Resonant cell main capacitor bank peak stored energy | kJ | 133 |
| Resonant cell aux. capacitor bank peak stored energy | J | 107 |
| Power supply voltage, peak | V | $\pm2,000$ |
| Power supply current, peak | A | 5,200 |
| Number of power supplies | | 4 |

Note (not in source): $280/2200 = 12.7\%$, close to the 12.5% second harmonic; $3000/2200 = 1.36$ equals $B_0/B_1 = 0.853/0.629 = 1.36$. Total DC resistance check: $20\times4.7 + 10\times0.9 + 88\times2.2 = 296.6$ m$\Omega$, matching 0.297 $\Omega$. Resistive (dc + rms ac) power is roughly $0.297\times(3000^2 + 2200^2/2 + 280^2/2) \approx 3.4$ MW for the whole ring; my estimate, not in source.

**Figure 5.3.3** (p. 77): single cell impedance ($\Omega$, log 0.01 to 1000) vs frequency (10 to 32 Hz). Parallel resonance peak about 120 $\Omega$ at about 10.6 Hz; series-like minimum about 0.04 $\Omega$ at 15 Hz; between 16 and 28 Hz about 0.8 to 5 $\Omega$, slowly rising; second peak about 110 $\Omega$ at about 29.5 Hz; minimum about 0.4 $\Omega$ at 30 Hz; about 3 to 4 $\Omega$ at 31 to 32 Hz (read from figure, approx.). Shows the dual resonance at 15 and 30 Hz.

### 5.4 Vacuum (T. Anderson) (p. 78-79)

#### 5.4.1 Design overview (p. 78-79)

The ring vacuum is a 474 m continuous chamber of magnets, short tubes, bellows, ion pumps, valves and instrumentation. PD1 and PD2 both use "canned magnets", so performance is limited by outgassing of laminations and coils. Basis: Table 5.4.1 and PD1 Ch. 8; parameters as PD1 except average pressure, length and aperture (p. 78).

**Table 5.4.1** Vacuum System Design Parameters (p. 78):

| Parameter | Value |
|---|---|
| Average Pressure | $< 2\times10^{-7}$ Torr |
| Total System Length | 474 m |
| Vacuum Aperture | 4-in x 6-in |
| Maximum Pump Spacing | N/A |
| Primary Pump Type | Ion Pump, 800 l/s |
| Roughing Pump Type | Turbo Molecular (500 l/s), w/10 CFM Dry Backing Pump |
| Sector Pump-down Time | 12 hr to rough vacuum, 72 hr bake-out to high vacuum |
| Vacuum Gauging | Pirani, Ion Gauge and Ion Pump Read-back |
| Beam Tube Material | Straight Sections and Magnets without Eddy Current Heating (Stainless Steel), Magnets with Eddy Current Heating (Inconel) |
| Vacuum Interface Type | Flanged with bellows |
| Special Considerations | Dipoles and Quadrupoles of vacuum canned design (core and coils will be in the vacuum space) |
| Bake-out System | Magnet vacuum chambers will need low temperature (<150 $^\circ$C) bake-out capability |

- All components built with UHV practice; a low-temperature bake-out system built into the magnets. Sector lengths not yet laid out; they must be short enough for bake-outs, probably three or four long dipoles per sector (p. 78).
- PD2 quadrupoles are shorter and smaller than PD1's: 80% lower gas load, 800 l/s ion pumps per quadrupole reduced from two to one. Short dipoles: pumps reduced from four to two. Long dipoles are longer but smaller in section than PD1's, only 10% less gas load, so four 800 l/s pumps per long dipole remain. Total 188 ion pumps (PD1: 384) (p. 79).
- Vacuum interfaces: PD1 had two per magnet, 288 total. In PD2 the F and D quadrupoles come as a set, reducing interfaces to one per quadrupole; total 148 (p. 79).

Note (not in source): pump count check: $20\times4 + 10\times2 + 88\times1 = 188$. Interface count: 148 is $2\times74$ with 74 = 30 dipoles + 44 quad sets.

#### 5.4.2 Performance (p. 79)

Required average pressure relaxed from $1\times10^{-7}$ (PD1) to $2\times10^{-7}$ Torr, a range tests show achievable. Outgassing tests on lamination and coil materials after the PD1 study indicate total pressure at the long dipole pumps of $1$ to $2\times10^{-7}$ Torr several days after bake-out, based on data taken two days after baking at 150 $^\circ$C for two to three days; outgassing keeps falling for weeks, so the ultimate pressure should be lower (p. 79).

**Table 5.4.2** Partial Pressure for Component Gases in Long Dipoles (p. 79):

| Gas | % Gas | Partial pressure in PD1 (Torr) | Partial pressure in PD2 (Torr) |
|---|---|---|---|
| H$_2$ | 58 | $6.8\times10^{-8}$ | $6.1\times10^{-8}$ |
| CH$_4$ | 5 | $5.4\times10^{-9}$ | $4.9\times10^{-9}$ |
| H$_2$O | 15 | $1.8\times10^{-8}$ | $1.6\times10^{-8}$ |
| CO | 18 | $2.1\times10^{-8}$ | $1.9\times10^{-8}$ |
| CO$_2$ | 4 | $4.2\times10^{-9}$ | $3.8\times10^{-9}$ |
| Totals | 100 | $1.2\times10^{-7}$ | $1.0\times10^{-7}$ |

### 5.5 Control system (M. Shea, J. Patrick) (p. 80-82)

#### 5.5.1 Fermilab control system (p. 80-81)

Standard architecture (Fig. 5.5.1, p. 80: block diagram of control room consoles and server on Ethernet, VMEbus/VXIbus/IRM front ends and a PLC connected to accelerator equipment, and a Mac or PC console). LAN with 10 MHz, 100 MHz and 1 GHz Ethernet segments (as printed). The Proton Driver appears as one more accelerator, run from the Main Control Room. Architecture as in PD1; since PD2 runs at 15 Hz, the VMEbus-based system used for the Linac, parts of the Booster, Tevatron and MI is used, running VxWorks synchronously with the 15 Hz cycle; VME crates and Internet Rack Monitors (IRMs) as front ends in ACNET (p. 80-81).

#### 5.5.2 PD2 controls (p. 81)

Controls cover the Linac, the ring and injection/extraction lines; mostly as in PD1. The main change is the added 200 MeV of Linac (p. 81).
- 5.5.2.1 Injection energy: 600 MeV requires 200 MeV of side-coupled cavity in the injection tunnel, five klystron stations. Each station controlled by a VMEbus crate driving two HRMs. Beam diagnostics via Quick Digitizer VMEbus modules: wall current monitors, BPMs, wire scanners, loss monitors; all except loss monitors use 10 MHz snapshot digitizers.
- 5.5.2.2 Ion source and RFQ: a single RFQ/ion source close to the first drift tube tank replaces PD1's two RFQs and double alpha transport; Linac control costs reduced about 30%; an expanded offline test area needed.
- 5.5.2.3 Vacuum system: fewer ion pumps, so vacuum controls decrease by 20%.

Note (not in source): the source jumps from 5.5.2.3 to 5.5.4; there is no Section 5.5.3 on these pages.

#### 5.5.4 R&D program (p. 82)

Develop two VMEbus modules: an 8-channel 10-20 MHz Quick Digitizer and an 8-channel programmable waveform generator for correction element power supplies (p. 82).

## Design recipes and rules

1. Dipole field and ring size (p. 63): choose the peak dipole field to make the ring as small as possible (space charge) while keeping a simple circumference ratio to the downstream ring; PD2 uses 1.5 T in the 474.2 m Booster circumference. Above about 1 T the transfer function becomes nonlinear; above 1.5 T dipole/quadrupole matching gets much harder.
2. Tracking (p. 63, 70, 72): with dipoles and quadrupoles on one bus, design quadrupole saturation to match the dipole; keep the quad pole tip at or below about 0.84 T so the hyperbolic pole edges stay near 1.5 T. Budget $\Delta\nu = \xi_{\rm uncorr}\,\Delta(G/B)/(G/B) < 0.01$; correct the residual (about 2% at 8 GeV) with an independent active quadrupole system.
3. Dipole pole width (p. 65-66): required pole overhang $d$ from $\Delta B/B \simeq \lambda_1 e^{-\lambda_2 d/g}$; overhang scales with the gap, so a thicker vacuum pipe in the gap increases the whole magnet width. Shimmed poles need much less overhang (Fig. 5.2.4).
4. Vacuum chamber choice (p. 62, 78): no conducting beam pipe in the magnets (eddy currents); either a ceramic pipe with conducting strips (costs aperture) or the Booster-style magnet in an evacuated can with Inconel liners where eddy heating exists and stainless steel elsewhere. Vacuum sectors of three or four long dipoles for bake-out.
5. Conductor eddy losses (p. 68-69): $P = \omega^2B_0^2Aa^2/16\rho$; use rectangular conductors with the narrow side across the field near the pole edge; connect conductors in parallel (3 per group, top/bottom coils in parallel) to keep terminal voltage down.
6. Ramp shaping (p. 55, 63, 65, 75): add a 12.5% second harmonic (dual-resonant 15 + 30 Hz network) to reduce peak $dB/dt$ on the up-ramp from 59.3 to 44.5 T/s (my evaluation of Eq. 5.2.3), peak rf beam power from 1.42 to 1.06 MW, and peak rf voltage, at the price of about 5 ms longer acceleration and a faster down-ramp (peak $-74$ T/s), which sets the magnet terminal voltage.
7. RF voltage per turn from the ramp: $V\sin\phi_s$ and rf beam power follow from $\dot p(t)$ (p. 55); check Robinson stability factor $SF = Y\sin\Theta\cos\Theta/\cos\phi_s < 1$ at the peak voltage and peak power points (p. 57).

## Relevance to the Booster replacement design

Requirements refer to `master_prompt.txt`.

1. Circumference 474.2 m: PD2 uses exactly 474.2 m (p. 55); its magnet inventory (20 x 5.646 m long dipoles, 10 x 1.188 m short dipoles, 44 QF of 1.261 m, 44 QD of 1.126 m) fits that ring (p. 76).
2. Peak dipole field < 1.4 T: PD2 uses 1.5 T, above the project limit, and calls it "aggressive" (p. 63). The source says transfer functions become nonlinear above 1 T and tracking becomes hard above 1.5 T. Note (not in source): at 1.4 T and 8 GeV the total bend length rises from 124.2 m to 133.1 m (+8.9 m). Quadrupoles: 9.56 T/m, 0.84 T pole tip, 88 mm bore radius, about 1.2 m long (p. 71) are a realistic conventional reference. Dipole good field 101.6 x 152.4 mm with $\pm5\times10^{-4}$ homogeneity (p. 64).
3. Stable Twiss: no optics here (see Chapter 3). The tracking tolerance $\Delta\nu < 0.01$ (p. 63) is relevant to working point choice.
4. Spacing between components: vacuum interfaces are flanged with bellows; F and D quadrupoles are built as one vacuum set with one interface (p. 78-79). The long dipole coil drawing gives 6325 mm overall coil length and 5720 mm for the straight part (p. 65); Table 5.2.1 gives a 5.72 m magnet length (p. 64) and Table 5.3.1 gives 5.646 m (p. 76). Note (not in source): if the steel length equals the 5.72 m straight part, the coil ends stick out about 0.30 m at each end, which must be counted in the drift to the next element.
5. 0.8 to 8 GeV: PD2 runs 0.6 to 8 GeV with injection field 0.2057 T (from Eq. 5.2.3). Note (not in source): for 0.8 GeV injection ($B\rho = 4.881$ T m) and 8 GeV extraction the field ratio is 6.07 instead of 7.29, so $B_{min}$ on a 1.4 T ring would be 0.23 T.
6. Transition: $\gamma_t = 13.82$ (p. 55), real, above extraction $\gamma = 9.53$.
7. RF real estate for 20 Hz: PD2 at 15 Hz uses 20 modified Booster two-gap cavities of 50 kV effective each (about 1 MV per turn), with a prototype reaching 55 kV and an expected limit of about 65 kV at 52 MHz (p. 57-58). Twenty cavities must fit in the present Booster tunnel (p. 58). The source does not give cavity length. Note (not in source): for a pure 20 Hz sine from 0.8 to 8 GeV, $V\sin\phi_s = 738$ kV per turn (see the Ch. 4 page); at 50 to 55 kV per cavity and similar $\phi_s$ this would need roughly 26 to 29 cavities (scaling the 20 to 22 PD2 cavities by 1.29), or fewer with a second-harmonic ramp. The dual-harmonic magnet network (p. 75-77) is the source's method to cut peak rf voltage.
8. Injection straight: not covered in this chapter.
9. Tunnel fit (10 ft = 3.048 m wide): dipole lamination 1270 mm wide x 830 mm high, coil 6.325 m long; quadrupole 698 mm square octagon (p. 65, 71). Note (not in source): a 1.27 m wide dipole in a 3.048 m tunnel leaves about 1.78 m; the source does not discuss aisle space.
10. Peak beta: not covered. Aperture inputs: good field 101.6 mm (V) x 152.4 mm (H), physical 101.6 x 273.1 mm, quad inscribed radius 88 mm, vacuum aperture 4 in x 6 in (p. 64, 71, 78).

Not applicable or only indirect: control system details (5.5), Linac upgrade controls, and vacuum partial pressures depend on hardware choices rather than lattice.

## Caveats

- Scanned pages; all values were read from images. Figure readings are approximate; Fig. 5.2.6 is of poor quality.
- Internal inconsistencies in the source (flagged in Notes above): beam power "380 kW at 8 GeV" (p. 62) vs 0.5 MW elsewhere in the report and 444 kW average rf power (p. 55); dipole length 5.72 m (Table 5.2.1) vs 5.646 m (Table 5.3.1); short dipole 1.06 m (p. 74) vs 1.188 m (p. 76); quad steel length 1.2 m vs QF 1.261 m / QD 1.126 m; peak current 5170 A vs 5200 A; occupied buckets 82 vs 81 (Ch. 4); top rf frequency 52.52 MHz vs 52.81 MHz computed for 8 GeV; dipole stored energy 0.063 MJ vs $\frac12LI^2 \approx 0.24$ MJ; cell type b inductance 27.9 mH vs 24.5 mH implied by the totals; "12 turns/pole" vs a 72-conductor coil drawing; "Figure 5.2.1" cited where Figure 5.2.4 is meant; $d/w$ vs $d/g$.
- Eq. (5.2.3) states $B_0$ is the injection field, but numerically $B_0$ is the dc offset and $B_0 - B_1$ is the injection field.
- The dipole homogeneity computed in Fig. 5.2.5 slightly exceeds $\pm5\times10^{-4}$ at the edge of the good field (76 mm).
- Section 5.5.3 is missing in the source.
- Cavity length, cavity count per straight and rf straight-section layout are not given in this chapter.

## References cited in the source

Section 5.1 (p. 61):
- [1] J. Griffin, "Proposal to Rebuild Damaged Booster RF Cavity with Significant Improvement in Aperture, Gap Voltage, and Power Delivery Capability)," (1999).
- [2] "The Proton Driver Design Study," FERMILAB-TM-2136 (Dec. 2000).
- [3] T. Berenc and J. Reid, "A Solid-State Driven Power Amplifier Design for the Booster RF Cavities)," RFI Technote 023, (8-2001).
- [4] M. Popovic and C. Ankenbrandt, "Space Charges in the Fermilab Booster," Space Charge Tune-Shift Workshop, AIP Proc. 448, 128, (1998).
- [5] A. Sessler and V. Vaccaro, "Passive Compensation of Longitudinal Space-Charge Effects in Circular Accelerators - The Helical Insert," CERN 68-1, ISR Div. (1968).
- [6] K. Koba et. al. "Longitudinal Tuner Using High Permeability Material," R.S.I. 70-7 (1999).
- [7] J. Griffin, K.Y. Ng, Z.B. Qian and D. Wildman, "Experimental Study of Passive Compensation of Space Charge Potential Well Distortion at the Los Alamos National Laboratory Proton Storage Ring," Fermilab FN-661, (1977) (year as printed).
- [8] R.J. Macek et. al, "Electron Proton Two-Stream Instability at the PSR," 2001 PAC Proceedings, Chicago, p.688, 2001.

Section 5.2 (p. 74):
- [1] The Proton Driver Design Study, Fermilab TM-2136, December 2000.
- [2] A.W. Chao and M. Tigner Eds., Handbook of Accelerator Physics and Engineering, World Scientific, 1999.

Section 5.3 (p. 77):
- [1] "The Proton Driver Design Study," FERMILAB-TM-2136 (December 2000).
