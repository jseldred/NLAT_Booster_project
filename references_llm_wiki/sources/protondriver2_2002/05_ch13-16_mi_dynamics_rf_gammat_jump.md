---
title: Proton Driver Study II (Part 1)
authors: Edited by G.W. Foster, W. Chou, and E. Malamud for the Proton Driver Study II Group. Chapter authors in this part - Ch. 13 W. Chou; Sec. 14.1 K.Y. Ng; Sec. 14.2 Ioanis Kourbanis, James MacLachlan, Zubao Qian; Ch. 15 J. Griffin, J. Reid, D. Wildman; Sec. 16.1 W. Chou; Sec. 16.2 I. Terechkine; Sec. 16.3 D. Wolff; Sec. 16.4 A. Chen; Sec. 16.5 M. Shea (all Fermilab unless another institution is printed; none is printed for these authors)
year: 2002 (May 2002)
identifier: FERMILAB-TM-2169
source_file: references/ProtonDriver2_2002.pdf
pages: 144-189
part: Part B (A 2-MW Main Injector and Upgrade of Beamlines), Chapters 13 (Introduction), 14 (Beam Dynamics), 15 (RF Upgrade), 16 (Gamma-t Jump System)
type: design report
topics: [transition-energy, rf-acceleration, instabilities, space-charge, proton-driver, beam-parameters, magnets]
---

# Proton Driver Study II, Part B, Chapters 13 to 16: Main Injector beam dynamics, RF upgrade and gamma-t jump system

Page offsets: printed page numbers restart in each chapter. Printed 13-n is PDF page 143+n; 14-n is PDF 147+n; 15-n is PDF 158+n; 16-n is PDF 173+n. All page references below are PDF pages.

**Scope warning.** These four chapters are about the Fermilab **Main Injector (MI)**: circumference 3319.419 m, harmonic number h = 588, injection at 8 GeV, extraction up to 120 GeV, transition at $\gamma_t = 21.6$ (p. 159, p. 174). They are **not** about the 8 GeV Proton Driver ring that replaces the Booster (that is Part A, Chapters 1 to 12). The material that transfers to a Booster replacement design is: (a) the physics and numbers of transition crossing and why a transition-free 8 GeV ring is wanted, (b) the gamma-t jump scheme (a first-order local dispersion insert built from pulsed quadrupole triplets), (c) RF beam-loading and Robinson stability formulas, bucket area formula and cavity/amplifier numbers for 53 MHz ferrite-tuned cavities, and (d) the longitudinal and transverse interface requirements that the MI places on the 8 GeV ring (bunch emittance, bucket match, 1:7 circumference ratio).

## Summary

Part B describes the upgrades needed for the MI to accept 6 Proton Driver batches of $2.5\times10^{13}$ protons ($1.5\times10^{14}$ per cycle) and deliver 1.9 MW at 120 GeV with a 1.533 s cycle (p. 144-145). Chapter 14 (K.Y. Ng) computes space-charge and image tune shifts (largest near injection, $\Delta\nu_{\rm incoh,y} = -0.178$), microwave and coupled-bunch limits, and uses Hardt's criterion to show that at 5 times the bunch intensity the bunch area at transition must exceed 0.29 eV-s unless transition is crossed about 15.8 times faster (p. 148-152). Chapter 14.2 (ESME tracking) finds that the MI longitudinal acceptance is squeezed between a negative mass instability (NMI) lower limit near 0.3 eV-s and a nonlinear upper limit near 0.4 eV-s; a $\gamma_T$-jump of 2 units in 0.5 ms removes the transition loss for bunches up to 0.4 eV-s (Table 14.1, p. 155-156). The bunches from the transition-free Proton Driver (just over 0.1 eV-s) are too bright and must be diluted before MI transition (p. 153, p. 155). Chapter 15 shows that 20 existing MI cavities with two 150 kW-class tetrodes each can supply 4.7 MV and 5.76 MW to the beam at 240 GeV/s with a Robinson stability factor of 0.826; 22 cavities would approach 300 GeV/s at the stability limit; an alternative new low-R/Q cavity (14 cavities, R/Q = 25 Ω, 350 kV each, 1 MW tetrode) keeps transient beam loading equal to today's (p. 159-173). Chapter 16 gives the MI $\gamma_t$-jump design: 8 pulsed quadrupole triplets with $\pi$ phase advance between quads, $\Delta\gamma_t$ from +1 to -1 in 0.5 ms, $\Delta D_{max}\approx 1$ m, 24 pulsed quads with 0.85 T integrated gradient at 200 A, a GTO-switched 1 kHz resonant power supply, and Inconel 718 elliptical beam pipes (p. 174-189).

## Key numbers

| Quantity | Value | Units | Context | Page |
|---|---|---|---|---|
| MI injection kinetic energy | 8 | GeV | present and upgrade | 145 |
| MI extraction kinetic energy | 120 (present), 8-120 (upgrade) | GeV | | 145 |
| MI protons per cycle | $3\times10^{13}$ / $1.5\times10^{14}$ | | present / upgrade | 145 |
| MI cycle time at 120 GeV | 1.867 / 1.533 | s | present (28 Booster cycles) / upgrade (23 PD cycles) | 144-145 |
| MI average beam current | 2.6 / 16 | µA | present / upgrade | 145 |
| MI beam power | 0.3 / 1.9 | MW | present / upgrade | 145 |
| PD batch intensity | $2.5\times10^{13}$ | protons per batch | 6 batches fill MI | 144, 159 |
| Present Booster batch intensity | $5\times10^{12}$ | protons per batch | max, 6 batches | 144 |
| Circumference ratio PD : MI | 1 : 7 | | | 144 |
| MI mean circumference | 3319.419 | m | | 159 |
| MI revolution period ($\beta=1$) | 11.07 | µs | | 159 |
| MI rf harmonic | 588 | | | 152, 159 |
| MI rf frequency range | 52.813 - 53.104 | MHz | Table 15.1 | 159 |
| Existing cavity tuning range | 52.75 - 53.105 | MHz | | 160 |
| MI $\gamma_t$ | 21.6 | | | 174 |
| MI normal ramp rate | 240 | GeV/s | present; $\dot\gamma = 240$ s$^{-1}$ used in Hardt analysis | 146, 152, 174 |
| MI upgraded max ramp rate | 305 | GeV/s | needed for 1.533 s cycle | 146 |
| $\gamma_t$ jump | +1 to -1 in 0.5 ms | | jump rate 4000 s$^{-1}$, about 17 times ramp rate | 146, 174 |
| Dispersion increase during jump | $\Delta D_{max}\approx 1$ | m | first-order system | 174 |
| Number of triplets / pulsed quads | 8 / 24 | | $\Delta\gamma_t\approx0.25$ per triplet | 174 |
| Pulsed quad integrated gradient | 0.85 | T | | 177 |
| Pulsed quad gradient | 560 | G/in | at 1623.8 A-turns; 15.2 in core length | 179 |
| Pulsed quad max length | 17 | in | | 177 |
| Pulsed quad max current | 200 | A | 8 turns per pole | 177, 180 |
| Pulsed quad inductance (8 turns/pole) | 400 | µH | $\omega L = 2.5\ \Omega$ at 1 kHz | 180-181 |
| Gamma-t PS resonant frequency | 1 | kHz | GTO switch, 50 µF | 174, 187 |
| Jump beam pipe (Inconel 718) | 4.89 × 2.09 (outer major × minor diam.), 0.025 in wall | in | | 188 |
| MI vacuum chamber (elliptical) | full height 5.08, full width 12.3 | cm | Laslett coefficients | 148 |
| MI magnet pole gap | 5.31 (full) | cm | covers fraction $\mathcal F=0.5$ of ring | 148 |
| MI bare tunes | $\nu_x=26.425$, $\nu_y=25.415$ | | | 149 |
| Max incoherent tune shift | $\Delta\nu_{x}=+0.054$ (printed -0.054), $\Delta\nu_{y}=-0.178$ | | near injection, upgraded intensity | 148 |
| Max coherent tune shift | +0.110 (x), -0.124 (y) | | | 149 |
| 95% normalized emittance used | $40\times10^{-6}\pi$ | m | MI tune-shift calc. (= 40π mm mrad) | 148 |
| MI transverse acceptance at 8 GeV | 40π | mm mrad (normalized) | reason PD2 emittance is 40π | 11 |
| Bunch area assumed in tune-shift calc. | 0.15 | eV-s | whole cycle | 148 |
| Bunch intensity (present / upgrade) | $6\times10^{10}$ / $30\times10^{10}$ | protons | Hardt analysis | 152 |
| Min. bunch area to avoid NMI blowup | 0.081 (present), 0.29 (upgrade, no jump) | eV-s | at $\dot\gamma = 240$ s$^{-1}$ | 152 |
| Crossing speed-up for upgrade = present | 15.8 | | | 152 |
| MI longitudinal acceptance spec | 0.5 (spec), about 0.4 (with nonlinearities) | eV-s | classic crossing | 154 |
| NMI lower limit on bunch area | nearly 0.3, rising rapidly | eV-s | | 154-155 |
| PD bunch longitudinal emittance | just over 0.1 | eV-s | transition-free PD | 155 |
| Injected bunch emittance assumed (95%) | ≤ 0.2 | eV-s | RF chapter | 159 |
| PD to MI longitudinal match | 90 kV bucket (0.78 eV-s) in PD to 1 MV bucket in MI | | | 153 |
| MI momentum aperture | 2% nominal, 1.6% operational | | | 157 |
| Required beam power (240 GeV/s) | 5.67 (Table 15.1) / 5.76 (text) | MW | | 159, 161 |
| Accelerating voltage per turn | 2.66 | MV | 240 GeV/s | 159 |
| Cavities (upgrade) | 20 (from 18), 22 for 300 GeV/s | | | 159-161, 170 |
| Cavity gap voltage | 240 (max), 235 (operating) | kV | | 159-161 |
| Total ring voltage | 4.70 | MV | 20 cavities | 159, 161 |
| Synchronous phase | 34.5° ($\sin\phi_s=0.566$) | | 240 GeV/s | 161 |
| Bucket area at 34 GeV | about 2.3 | eV-s | 4.6 MV, 240 GeV/s | 161 |
| Existing cavity $R_s$, $R_s/Q$, $Q$ | $7.8\times10^5\ \Omega$, 120 Ω, 6500 | | | 160 |
| Anode-to-gap step-up ratio | 12.25 : 1 | | | 160 |
| Robinson stability factor | 0.826 | | $Y\sin\Theta\cos\Theta/\cos\phi_s$, limit 1 | 163 |
| Beam rf current | 4.5 | A | assumed | 161 |
| DC beam current | about 2.54 | A | at 53 MHz | 159 |
| Rf power per cavity | 672 (336 per tube) | kW | with 70 kW extra load | 162 |
| New low-R/Q cavity | 14 cavities, $R_{sh}/Q = 25\ \Omega$, $R_{sh}=100$ kΩ, Q = 4000, about 350 kV | | alternative | 171-172 |

## Content

### Chapter 13. Introduction (W. Chou), p. 144-147

#### 13.1 Overview (p. 144-145)

The Director's charge sets three goals for the MI (p. 144):
- increase MI beam intensity by a factor 5, from $3\times10^{13}$ to $1.5\times10^{14}$ protons per cycle;
- reduce the MI cycle time by 20%, from 1.867 s to 1.533 s;
- increase MI beam power by a factor 6, from 0.3 MW to 1.9 MW.

Part B is Chapters 13 to 21 (p. 144). The MI baseline intensity ($3\times10^{13}$) was about twice what the old Main Ring achieved [1]; a previous study [2] showed much higher intensity is possible with upgrades (p. 144). The present Booster delivers 6 batches of at most $5\times10^{12}$ to the MI. A synchrotron Proton Driver delivers $2.5\times10^{13}$ per batch (Table 2.1, Ch. 2); with circumference ratio PD : MI = 1 : 7 the MI takes 6 PD batches = $1.5\times10^{14}$ (p. 144). In 6-batch operation the present MI cycle is 1.867 s (28 Booster cycles); 1.9 MW needs 1.533 s (23 Proton Driver cycles) (p. 144).

Comparison (p. 144-145): ISIS/RAL 160 kW pulsed (highest synchrotron), PSI 1 MW dc cyclotron, SNS 1.4 MW, JHF 1 MW at 3 GeV and 0.75 MW at 50 GeV.

Table 13.1. Main Injector Upgrade Parameters (p. 145)

| Parameters | Present | Upgrade |
|---|---|---|
| Injection kinetic energy (GeV) | 8 | 8 |
| Extraction kinetic energy (GeV) | 120 | 8 - 120 |
| Protons per cycle | $3\times10^{13}$ | $1.5\times10^{14}$ |
| Cycle time at 120 GeV (s) | 1.867 | 1.533 |
| Average beam current (µA) | 2.6 | 16 |
| Beam power (MW) | 0.3 | 1.9 |

At lower extraction energy the cycle time shortens, so beam power stays high over 8-120 GeV, reduced only by the cycle "overhead" (injection time, parabolic parts of the ramp, flat top, overshoot for magnet reset) (p. 145). NuMI (120 GeV) and MiniBooNE (Booster 8 GeV) beam lines are studied; antiproton lines are out of scope (p. 145).

#### 13.2 Main Injector modifications and upgrades (p. 145-147)

- **RF**: cavities from 18 to 20; power amplifiers per cavity doubled from one to two (Ch. 15) (p. 145-146).
- **Gamma-t jump**: transition is crossed in the MI during acceleration; there is presently no $\gamma_t$-jump; it is necessary in PD2 because of high intensity. Design gives $\Delta\gamma_t$ from +1 to -1 within 0.5 ms, a jump rate of 4000 s$^{-1}$, about 17 times faster than the normal ramp rate (240 GeV/s) (Ch. 16) (p. 146).
- **Large aperture quadrupoles**: aperture bottleneck at quads upstream of the Lambertson magnets in straights MI-10, MI-30, MI-40, MI-52, MI-62 (and MI-60 with NuMI extraction). Aperture increased from 83.48 mm diameter to 102.24 mm (4 in) (Ch. 17) (p. 146).
- **Passive damper and active feedback** against coupled-bunch instabilities: lossy ferrite with frequency-dependent $\mu''$ in the rf cavity damps HOMs while leaving the fundamental mode; longitudinal feedback designed; transverse feedback exists but needs improvement (Ch. 18) (p. 146).
- **Shielding and collimation**: shielding adequate; collimation system required for hands-on maintenance (Ch. 19) (p. 146).
- **Other systems** (Ch. 20) (p. 146): magnets need no modification; power supplies: maximum ramp rate from 240 GeV/s to 305 GeV/s, modest upgrade; cooling for magnets and supplies sufficient, rf cooling must double; kickers: major upgrade, beam pipe vertical aperture is 2 in everywhere except kickers at 1.3 in, kicker aperture must be enlarged; beam dump at MI-40 can take 5 times more with modest upgrade; controls minor.
- A stop band correction system will also be needed; not yet designed (p. 147). For the 8 GeV SC linac option the MI needs a new 8 GeV H$^-$ injection system (Part C) (p. 147).

#### 13.3 Beam line upgrades, 13.4 Conclusion (p. 147)

NuMI and MiniBooNE issues: shielding and cooling of target halls, decay pipes, absorbers; groundwater (p. 147). With the 8 GeV linac option the MiniBooNE extraction cannot be used; MI or Recycler would transport 8 GeV beam (p. 147). Most system upgrades cost about $1M or less except rf; suitable for AIP funding (p. 147).

### Chapter 14. Beam Dynamics, p. 148-158

#### 14.1 Space charge and beam stability (K.Y. Ng)

##### 14.1.1 Tune shifts (p. 148-149)

Notation: $\nu_z$ betatron tune, $z=x$ or $y$; $v=\beta c$; at injection the source states $\gamma = 8.939$ (p. 148).

Note (not in source): 8 GeV kinetic energy gives $\gamma = (8+0.938)/0.938 = 9.53$; the printed 8.939 does not match 8 GeV kinetic energy and I cannot say where it comes from.

Coherent and incoherent tune shifts of a beam with half width $a_x$, half height $a_y$, $N_p$ protons [1] (p. 148):

$$\Delta\nu_{{\rm coh},z} = -\frac{N_p r_p R}{\pi\nu_z\gamma\beta^2}\left[\left(\frac{1}{\gamma^2 B_f}+\beta^2\right)\frac{\xi_{1z}}{h^2}+\beta^2\frac{\epsilon_{1z}}{h^2}+\mathcal F\beta^2\frac{\epsilon_{2z}}{g^2}\right] \quad (14.1)$$

$$\Delta\nu_{{\rm incoh},z} = -\frac{N_p r_p R}{\pi\nu_z\gamma\beta^2}\left[\left(\frac{1}{\gamma^2 B_f}+\beta^2\right)\frac{\epsilon_{1z}}{h^2}+\beta^2\frac{\epsilon_{1z}}{h^2}+\mathcal F\beta^2\frac{\epsilon_{2z}}{g^2}+\frac{2\epsilon_{{\rm spch},z}}{\gamma^2 a_y(a_x+a_y)B_f}\right] \quad (14.2)$$

Symbols: $r_p$ classical proton radius; $B_f$ bunching factor; $R$ mean ring radius; $\xi_{1,2z}$ coherent and $\epsilon_{1,2z}$ incoherent Laslett image coefficients; $h$ chamber half height; $g$ magnet half gap; $\mathcal F$ fraction of ring covered by magnet poles. MI elliptical chamber: full height $2h=5.08$ cm, full width $2w=12.3$ cm, giving $\xi_{1x}=0.0049$, $\xi_{1y}=0.6114$, $\epsilon_{1x}=-\epsilon_{1y}=-0.2032$. Pole gaps approximated as infinite parallel plates, $2g=5.31$ cm, covering $\mathcal F=0.5$ of the ring, giving $\epsilon_{2x}=\epsilon_{2y}=-\pi^2/24$. Uniform transverse distribution: $\epsilon_{{\rm spch},y}=a_y/(a_x+a_y)$, $\epsilon_{{\rm spch},x}=a_y^2/[a_x(a_x+a_y)]$ (p. 148).

Tune shifts computed along the ramp with the rf voltage table of the NuMI cycle; bunch area 0.15 eV-s throughout; beam radii from 95% normalized emittance $\epsilon_{N95\%}=40\times10^{-6}\pi$ m (p. 148). Every curve dips at transition. Because of bunch-by-bunch injection, maxima are near injection (p. 148):

$$\Delta\nu_{{\rm incoh},x} = -0.059+0.113 = -0.054,\qquad \Delta\nu_{{\rm incoh},y}=-0.060-0.117=-0.178 \quad (14.3)$$

First term: self-field (space charge); second: image contribution. Space charge is "not so dominating" (p. 149).

Note (not in source): $-0.059+0.113 = +0.054$, and Fig. 14.1 shows $\nu_{\rm inc,x}\approx+0.055$ at the start; the printed result -0.054 is a sign error.

Maximal coherent tune shifts are +0.110 (x) and -0.124 (y) (the text labels them $\Delta\nu_{\rm incoh}$, but the sentence and Fig. 14.1 refer to coherent shifts) (p. 149). Only coherent tune shifts drive parametric resonances [2]. Space-charge self-force does not shift the dipole coherent tune but shifts the quadrupole coherent mode: $\nu_{\rm quad} = 2[\nu_{\rm dipole}-\frac34|\Delta\nu_{\rm incoh}|]$. So $2\nu_x$ moves from $2\times26.425$ to $2\times26.494$ and $2\nu_y$ from $2\times25.415$ to $2\times25.253$. With bare tunes $\nu_x=26.425$, $\nu_y=25.415$ the vertical tune passes through the third-order stopband (p. 149).

Note (not in source): x reproduces as $26.425+0.110-0.75\times0.054=26.494$. For y, $25.415-0.124-0.75\times0.178=25.158$, not 25.253; I could not reproduce the y value.

**Figure 14.1** (p. 149): tune shifts (left axis, -0.2 to +0.1) and bunching factor (right axis, 0 to 0.5) vs time into cycle (0.5 to 1.2 s). Transition dip at about 0.665 s (read from figure, approx.). Curves (read from figure, approx.): $\nu_{\rm coh,x}$ starts at +0.11 at 0.5 s and falls smoothly to about +0.01 at 1.2 s; $\nu_{\rm inc,x}$ +0.055 at 0.5 s, sharp dip to about -0.025 at transition, then about +0.01; $\nu_{\rm self,x,y}$ (dashed) about -0.06 at start, dip at transition, then near 0; $\nu_{\rm coh,y}$ -0.124 at start rising to about -0.01; $\nu_{\rm inc,y}$ -0.178 at start, about -0.10 just before transition, dip to about -0.13 at transition, then rising to about -0.01. Bunching factor (dash-dot) about 0.22 at 0.5 s, minimum about 0.03 at transition, about 0.075 just after, falling slowly to about 0.06 at 1.2 s.

##### 14.1.2 Single bunch instability (p. 149-151)

Keil-Schnell longitudinal microwave limit [3] (p. 149):

$$\left|\frac{Z_0^\parallel}{n}\right| < \frac{|\eta|E_0}{e\beta^2 I_{pk}}\left[\frac{\Delta E}{E_0}\right]^2_{\rm FWHM}F_\parallel \quad (14.4)$$

$I_{pk}$ peak current, $\eta$ slip factor, $E_0$ beam energy, $\Delta E$ FWHM energy spread for a parabolic distribution, $F_\parallel$ form factor (near 1 for resistive and inductive impedance, large for capacitive).

**Figure 14.2** (p. 150): $Z_0^\parallel/n$ (Ω) vs time into cycle (0.5 to 1.1 s). Keil-Schnell limit: about 45 Ω at 0.5 s, peak about 47 Ω near 0.54 s, falling to 0 at transition (about 0.665 s), rising to about 5 Ω at about 0.72 s and decaying to about 2.5 Ω at 1.1 s. $|Z_0^\parallel/n|_{\rm spch}$: about 7 Ω at 0.5 s decreasing through the cycle (near 1 Ω around transition, lower afterwards). ${\rm Re}(Z_0^\parallel/n)_{\rm wall}$ at $n=1$: flat line at about 10.6 Ω. (All read from figure, approx.)

Resistive wall (p. 150):

$$Z_0^\parallel\big|_{\rm wall} = [1-i\,{\rm sgn}(\omega)]\frac{\rho R}{h\delta_s}F_\parallel^{\rm wall} \quad (14.5)$$

$\delta_{\rm skin}$ skin depth, $\rho = 7.4\times10^{-6}\ \Omega$m (stainless steel), $F_\parallel^{\rm wall}=0.927$ (elliptic cross-section form factor). Real or imaginary part is 10.6 Ω at the revolution frequency. Except for space charge, the MI chamber impedance is $|Z_0^\parallel|\lesssim 1\ \Omega$ (MI Handbook), well below the Keil-Schnell limit (p. 150).

Note (not in source): $h$ in (14.5) is presumably the chamber half height 2.54 cm; the source does not say. $|Z_0^\parallel|\lesssim1\ \Omega$ is presumably $|Z_0^\parallel/n|$.

Transverse Keil-Schnell-like limit [4] (p. 150):

$$|Z_1^{x,y}| < \frac{4\nu_{x,y}E_0}{e\beta R I_{pk}}\left[\frac{\Delta E}{E_0}\right]_{\rm FWHM}|S_{x,y}|F_{x,y} \quad (14.6)$$

Effective chromaticity $S_{x,y}=\xi_{x,y}+(\hat n-[\nu_{x,y}])\eta$, $\xi$ chromaticity, $\hat n = n+\nu^I_{x,y}$, $n$ revolution harmonic, $\nu^I$ and $[\nu]$ integer and fractional tune. Only slow waves ($\hat n>[\nu]$) are unstable. Coasting-beam theory: valid when the perturbation wavelength is much less than twice the bunch length; for the MI ramp this means $f > 83$ MHz or $n>1750$ for 0.15 eV-s (p. 150-151). Except near transition the limit is $|Z_1^{x,y}|\lesssim 6.5$ MΩ/m. Transverse impedances at 83 MHz: Re $Z_1 = 0.17$ and $i0.34$ MΩ/m, well below. Space-charge impedances at injection: $Z_1^{x,y}=i24.3$ and 22.6 MΩ/m, above the limit, but reactive and do not drive an instability (p. 151).

Note (not in source): 83 MHz divided by the 90.3 kHz revolution frequency is $n\approx 920$, not 1750; $n=1750$ corresponds to about 158 MHz. One of the two printed numbers is inconsistent.

##### 14.1.3 Coupled-bunch instability (p. 151)

Transverse resistive-wall coupled-bunch growth rate:

$$\frac{1}{\tau_\mu^{x,y}} \approx \frac{eMI_b c}{4\pi\nu_{x,y}E_0}{\rm Re}\,Z_1^{x,y}(\nu^c_{x,y}\omega_0)F \quad (14.7)$$

$M$ number of bunches, $I_b$ bunch current (Note (not in source): symbols not defined in source; this is the usual meaning), $F\sim0.811$ for sinusoidal modes. Worst at injection. For $\nu_y=24.415$ (printed; bare tune elsewhere is 25.415), $[\nu_y]=0.415$, $\nu^c=[\nu]-1=-0.585$, ${\rm Re}Z_1(\nu^c_y\omega_0)=-18.9$ MΩ/m: growth rate 815 s$^{-1}$, growth time 1.22 ms, 110 turns. With 5 times bunch intensity it is 5 times faster. Cures: negative chromaticity below transition and positive above; octupoles and/or mode damper (p. 151). HOM-driven coupled-bunch instabilities (longitudinal and transverse) also grow 5 times faster; passive de-Qing and mode dampers recommended (p. 151).

##### 14.1.4 Transition crossing (p. 151-152)

Just after transition $Z_0^\parallel$ is dominated by space charge, which drives microwave instability until $|\eta|$ is large enough. Growth rate without damping:

$$\frac1\tau = \omega_0\sqrt{\frac{n|\eta||Z_0^\parallel|I_{pk}}{2\pi\beta E_0}} = n\omega_0\sqrt{\frac{|\eta||Z_0^\parallel/n|I_{pk}}{2\pi\beta E_0}} \quad (14.8)$$

The geometric factor in $(Z_0^\parallel/n)_{\rm spch}$ is $g(n)\approx g_0/(1+n/n_{1/2})$, $g_0 = 1+2\ln(b/a)$, half-value harmonic $n_{1/2}=\gamma R(1.60/b+0.52/a)$. The growth rate rises linearly with frequency and peaks at $n_{\max}=n_{1/2}/\sqrt3$, i.e. 88.6 GHz, for vertical half pipe radius $b=2.54$ cm and average beam radius $a=6.13$ mm. At pipe cutoff frequencies the seeds are large but growth slow; at high frequency the Schottky-noise seeds are small but growth is huge. Total growth $\exp[\int dt\,(\text{growth rate})]$ from transition until $\eta$ restores stability (p. 151).

Note (not in source): check at $\gamma=21.6$, $R=528.3$ m: $n_{1/2}=21.6\times528.3\times(63.0+84.8)\ {\rm m^{-1}}=1.69\times10^6$, $n_{\max}=9.7\times10^5$, times $f_0=90.3$ kHz gives 88 GHz. Consistent.

Hardt criterion [5]: blowup when $\hat c\gtrsim1$, where (p. 152)

$$\xi\, n_{\max}\left(\frac{r_p}{R}\right)^2\left(\frac{E_{\rm rest}^{5/2}\beta_t^{7/6}}{h^{1/3}\omega_0^{4/3}\gamma_T^{2/3}}\right)\left(\frac{N_b^2 g_0^2|\tan\phi_s|^{1/3}}{S^{5/2}\dot\gamma^{7/6}}\right)=\hat c\,E_{\rm crit} \quad (14.9)$$

$$\xi=\frac{3^{25/6}\pi^2\Gamma(\frac23)}{2^{41/6}}\left(1-\frac\pi4\right)=2.44656,\qquad E_{\rm crit}\approx\frac12\left[\ln N_b-\ln\left(\frac{2k_{b\frac12}}{3}\sqrt{\frac{\pi}{\ln N_b}}\right)\right]$$

$\gamma_T$ transition gamma, $\beta_t$ velocity at transition (Note (not in source): not defined in source), $N_b$ protons per bunch, $S$ bunch area (eV-s), $\dot\gamma$ crossing rate, $\phi_s$ synchronous phase, $k_{b\frac12}=n_{1/2}\widehat{\Delta\phi}/(\pi h)$ the bunch mode at $n_{1/2}$ with $\widehat{\Delta\phi}$ half bunch width in rf radians, $h=588$. "Blowup" means violent breakup; a modest area increase happens even without blowup (p. 152).

Results (Fig. 14.3, p. 152): at present $\dot\gamma=240$ s$^{-1}$, no blowup if bunch area > 0.081 eV-s at $N_b=6\times10^{10}$. For $N_b=30\times10^{10}$ the area must exceed 0.29 eV-s. A transition jump at 10, 15, 20 times the present rate is also shown; the situation equals the present one if the crossing rate is increased 15.8 fold.

**Figure 14.3** (p. 152): critical parameter $\hat c$ (0 to 4) vs bunch area (0 to 0.4 eV-s); horizontal line "CRITICAL" at $\hat c=1$. Curves: $N_b=30\times10^{10}$ at $\dot\gamma = 240$ s$^{-1}$ crosses $\hat c=1$ near 0.29 eV-s; $N_b=6\times10^{10}$ at 240 s$^{-1}$ crosses near 0.08 eV-s; $N_b=30\times10^{10}$ at 2400, 3600, 4800 s$^{-1}$ cross near 0.095, 0.08, 0.07 eV-s respectively (read from figure, approx.). All curves fall steeply ($\hat c\propto S^{-5/2}$).

Note (not in source): from (14.9), $\hat c\propto N_b^2 S^{-5/2}\dot\gamma^{-7/6}$, so the threshold area scales as $S_{\rm th}\propto N_b^{4/5}\dot\gamma^{-7/15}$. With $N_b\times5$: $0.081\times5^{0.8}=0.29$ eV-s (matches). Keeping $S_{\rm th}$ fixed needs $\dot\gamma\times5^{12/7}=\times15.8$ (matches the printed 15.8). Also $\dot\gamma=240$ s$^{-1}$ is used as equal to 240 GeV/s; strictly $\dot\gamma=\dot E/(m_pc^2)=240/0.938=256$ s$^{-1}$.

#### 14.2 Longitudinal Dynamics (I. Kourbanis, J. MacLachlan, Z. Qian), p. 153-158

Operating at $1.5\times10^{14}$ per pulse requires suppressing many instability types; this section is a qualitative first step. Experience from AGS, LANL PSR and ISIS is considered a more useful basis than existing MI calculations because the worst current effects are at low energy (p. 153).

##### 14.2.1 Injection (p. 153-154)

Synchrotron PD: transfer synchronous and matched longitudinally and transversely, like the present Booster but with 5 times the charge per bunch (p. 153). The PD2 longitudinal distribution was taken from the "minimum $\dot p$" ramp of Ch. 4 Sec. 2 without inductive inserts. Matching goes from a **90 kV bucket (0.78 eVs) in the PD to a 1 MV bucket in the MI**. PD bucket contours are strongly distorted by collective defocusing; the resulting shape oscillation gives a few percent emittance growth, small compared to transition. **The PD bunches are very bright and must be diluted before transition**; this controlled blowup was not modeled. For transition studies tracking restarts with an elliptical bunch of the appropriate emittance (p. 153).

8 GeV linac injection (p. 154): best case is transverse painting to the final emittance and longitudinal painting to a uniform momentum distribution. MI specification of longitudinal acceptance is 0.5 eVs, set by momentum aperture in a classic transition crossing; really more like 0.4 eVs because of nonlinearities; the value with a $\gamma_T$-jump is not available. For 0.1 eVs bunches the full-width injected energy spread would be 5.3 MeV; classic adiabatic capture (adiabaticity 0.22) takes 80 ms. But 0.1 eVs bunches of $3\times10^{11}$ will not survive the MI cycle without uncontrolled growth. The modeled approach: no debunching; rf turned on at the end of multiturn injection with bucket height about 3 times the batch height; dilution to about 0.3 eVs; rf raised to 1.5 MV in 3.5 ms, which quickly gives rf focusing against space-charge disruption. Sparse energy tails get scraped at transition: 0.03% (p. 154). 53 MHz chopping before or along the linac would allow synchronous injection; no satisfactory fast chopping scheme exists (p. 154).

##### 14.2.2 Transition crossing (p. 154-156)

The MI longitudinal acceptance is set by two limits that converge with intensity: **negative mass instability limits the bunch size from below; nonlinear motion limits it from above**. Upper limit about 0.4 eVs, dropping slowly at design intensity (depends on current through shape mismatch). Lower limit nearly 0.3 eVs and rising rapidly (p. 154-155). The MI should work at or near design intensity without special measures, but any significant increase needs hardware. A fast $\gamma_T$-jump "responds to the widest range of transition region pathologies and has proved robust" (Ref. [6]) (p. 155).

**The PD synchrotron does not pass through transition; its bunches can therefore be far brighter than MI bunches above transition, which are subject to NMI.** PD bunches are just over 0.1 eVs. Tolerable MI emittance is about 0.4 eVs by Hardt's analysis [5]; the threshold depends on emittance as $\propto\varepsilon^{-3}$, so the minimum emittance estimate is robust. NMI tracking is computationally demanding and not validated; accept the Hardt estimate as a reasonable minimum (p. 155).

Simulation (Fig. 14.4): a 0.35 eVs bunch accelerated from 8 to 42 GeV on a $\dot p_{\max}=300$ GeV/c/s ramp; model includes perfectly conducting wall impedance and broadband $Z_\parallel/n = 3\ \Omega$. Jump: **two units of $\gamma_T$ over 0.5 ms, thirteen times the maximum ramp rate**. Both cases show filamentation from imperfect shape matching, less serious with the jump; matching after the jump may improve it. The normal crossing shows a characteristic second tail from nonadiabatic motion that cannot be fixed by post-transition matching. 0.35 eVs may be slightly too small for NMI, but at this $\dot p$ there is no bucket area for a much larger bunch. Even with a jump, shape matching problems remain at reduced level and lead to losses without margin in bucket area. "By pushing for a factor of five in intensity one gets back to the same sort of squeeze that exists for the present MI at design intensity" (p. 155). An inductive insert chosen to cancel net imaginary impedance at transition gives a marginal benefit, possibly not worth it. **The $\gamma_T$-jump lets 0.4 eVs bunches cross without loss; NMI should not prevent $1.5\times10^{14}$/cycle** (p. 155).

Note (not in source): $\dot\gamma$ for 300 GeV/s is $300/0.938=320$ s$^{-1}$; a jump of 2 units in 0.5 ms is 4000 s$^{-1}$, i.e. 12.5 times, consistent with "thirteen times".

**Figure 14.4** (p. 156): ESME phase space, $E-E_0$ (MeV, -200 to +200) vs $\theta$ (degrees of ring azimuth, -0.3 to +0.3), MI bunches at 42 GeV on 300 GeV/c/s ramp, initially 0.35 eVs elliptical (0.069 eVs rms). Bucket contour 0.787 eVs (printed "7.87E-01 eVs"), extending from about $\theta=-0.125°$ (tip) to +0.065°, height about ±97 MeV (read from figure, approx.). (a) normal crossing: final $\varepsilon_\ell = 0.101$ eVs rms; dense core about ±50 MeV with filamented rings extending to about ±95 MeV, near the separatrix. (b) jump of 2 units in $\gamma_T$: $\varepsilon_\ell=0.077$ eVs rms; core about ±70 MeV, one sparse ring, more margin to the separatrix (read from figure, approx.).

Table 14.1. RMS emittance and percentage survival for 300 GeV/s MI ramps with/without $\gamma_T$-jump and with/without inductive insert to cancel imaginary impedance at transition. NMI not included. (p. 156; the caption says "survival" but the column is loss)

| Initial $\epsilon_\ell$ 100% [eVs] | Initial rms [eVs] | $\gamma_T$-jump | L insert | Final rms $\epsilon_\ell$ [eVs] | Loss % |
|---|---|---|---|---|---|
| 0.30 | 0.060 | N | Y | 0.084 | 0.09 |
| | | Y | Y | 0.066 | 0.00 |
| 0.35 | 0.069 | N | N | 0.101 | 0.74 |
| | | N | Y | 0.095 | 0.40 |
| | | Y | N | 0.077 | 0.00 |
| | | Y | Y | 0.078 | 0.00 |
| 0.38 | 0.075 | N | N | 0.104 | 1.39 |
| | | N | Y | 0.102 | 0.87 |
| | | Y | N | 0.084 | 0.00 |
| 0.40 | 0.079 | N | N | 0.107 | 1.94 |
| | | N | Y | 0.106 | 1.31 |
| | | Y | Y | 0.089 | 0.00 |

##### 14.2.3 Extraction (p. 156-157)

Concerns: bunch-to-bunch regularity, duty factor, coupled-bunch instability, fundamental beam loading (p. 156). MI momentum aperture 2% nominal, 1.6% operational, so short bunches by bunch rotation are possible (p. 157). Bunch emittance at 120 GeV about 0.44 eVs. Lowering rf in the final ramp parabola to keep bucket area near 0.75 eVs reaches 150 kV in the last 100 µs; jumping to 4.4 MV gives a quarter synchrotron oscillation to 1.5 ns full width and ±250 MeV; bucket height ±510 MeV, so rotation is fairly linear; final $\Delta p/p\approx\pm0.2\%$. Cleaner than the 8 GeV result (Fig. 4.9) because bunch/bucket height ratio and $\Delta p/p$ are lower (p. 157). At minimum width, the collective voltage from space charge and 5 Ω $Z_\parallel/n$ is about 0.65 MV, compared with 20 MV induced by the beam in the MI cavities. Bunch rotation is the worst beam-loading period; with beam-loading correction of enough reserve current and effective gain near 40 dB the synchronous phase wander is acceptable (not included in Fig. 14.5) (p. 157).

**Figure 14.5** (p. 158): bunch rotated with 4.4 MV at end of ramp. $E-E_0$ (MeV) vs $\theta$ (degrees, first-harmonic i.e. ring azimuth; axis -0.3 to +0.3°, "just under 19 ns"). Bunch is a vertical strip at $\theta\approx0$, width about ±0.01° (about ±0.3 ns), energy extent about ±260 MeV; separatrix lines reach the axis at about ±0.3° (read from figure, approx.). Bucket contour label partly unreadable (looks like "1.22E+01 eVs").

##### 14.2.4 Stability (p. 157)

Existing MI stability treatments [7, 8]; quintupling current will meet several stability problems, not clear which. For longitudinal: passive damping of HOMs and bunch-by-bunch dipole mode damping or multichannel narrow band damping must be pursued; narrow band hardware could also handle quadrupole modes (p. 157).

### Chapter 15. RF Upgrade (J. Griffin, J. Reid, D. Wildman), p. 159-173

#### 15.1 PD2 RF requirements (p. 159)

Six adjacent PD batches of $2.5\times10^{13}$ injected; ensemble of $1.5\times10^{14}$ spans 504 of the h = 588 rf periods. Each batch has fewer than 84 bunches, so 5 small gaps; assuming 500 filled buckets there is a larger gap of about 84 empty buckets. Bunches injected into stationary buckets, longitudinal emittance (95%) ≤ 0.2 eV-s, about $3\times10^{11}$ protons ($4.8\times10^{-8}$ C) each. Average dc beam current at 53 MHz about 2.54 A. Mean circumference 3319.419 m, revolution period ($\beta=1$) 11.07 µs. Effective accelerating voltage:

$$V\sin\phi_s = (240\times10^9\ {\rm eV/s})(11.07\times10^{-6}\ {\rm s}) = 2.66\times10^6\ {\rm V/turn}.$$

Note (not in source): $588\times4.8\times10^{-8}$ C / 11.07 µs = 2.55 A, so 2.54 A corresponds to all 588 buckets filled; with 500 filled bunches the dc current is 2.17 A, and $2.17\ {\rm A}\times2.66\ {\rm MV}=5.77$ MW, consistent with the beam power.

**With constant acceleration rate and rf voltage, the bucket area above transition is minimum at $\gamma=\sqrt3\,\gamma_t$**; calculations are at 34 GeV ($\gamma = 36.2$). Bunch emittance during acceleration not expected to exceed 0.4 eV-s (p. 159).

Note (not in source): $\gamma=36.2$ corresponds to 34 GeV total energy (not kinetic), and $\gamma_t = 36.2/\sqrt3=20.9$, slightly different from $\gamma_t=21.6$ in Ch. 16 (which would give $\gamma=37.4$).

Table 15.1. Summary of RF System Requirements (p. 159), for $1.5\times10^{14}$ in the 1.867 s cycle

| Item | Value |
|---|---|
| Frequency | 52.813 MHz - 53.104 MHz |
| Maximum acceleration ramp slope | 240 GeV/s (initially) |
| Beam intensity | $1.5\times10^{14}$ protons per cycle |
| Beam accelerating power | 5.67 MW |
| Number of accelerating cavities | 20 |
| Cavity R/Q | 120 Ω (unloaded) |
| Beam acceleration power per cavity | 288 kW |
| Total peak power amplifier power required (2 tubes) (beam + cavity + plate dissipation) | about 800 kW (includes additional cavity loading) |
| Maximum cavity accelerating voltage | 240 kV |
| Total accelerating voltage available | 4.70 MV |

#### 15.2 Existing MI RF system (p. 160)

Eighteen stations; enough spare cavities for twenty. Cavities: back-to-back folded resonators with a single accelerating gap, OFHC copper. Ceramic vacuum seals at each end of an intermediate cylinder. Tuned over 52.75-53.105 MHz by two biased ferrite tuners inductively coupled to the lower outer wall (outside the vacuum). Tuners, loops and cavity water-cooled. Driven by one Eimac 4CW150000 tetrode (renamed Y567B) mounted on the cavity; anode tightly coupled inductively. The coupling loop is terminated by a capacitance equal to the tube output capacitance, inside a top-hat on a flange identical to the PA flange, so a second PA can replace it. In the balanced loop the fundamental rf voltage is zero at loop center, where dc anode voltage is applied; feeding dc through about 50 Ω damps non-symmetric modes (used now). Cavity with tuners and PA: $R_s\sim7.8\times10^5\ \Omega$, $R_s/Q\sim120\ \Omega$, $Q\sim6500$ (away from injection). Anode-to-gap step-up 12.25:1. Design gap voltage 240 kV; rf voltage at each vacuum seal about 80% of half-gap voltage, about 100 kV. HOM dampers attached to vacuum seal cooling fans; original iris-coupled ferrite dampers at end walls possibly covered with copper after cooling plate leaks (p. 160).

#### 15.3 RF voltage, power, bucket area and stability (p. 160-164)

Twenty cavities with two of the present 150 kW tetrodes each (p. 161). Each delivers 288 kW to the beam, total 5.76 MW; 235 kV per cavity, 4.7 MV total. At 240 GeV/s, $V\sin\phi_s = 2.66$ MV, so $\sin\phi_s=0.566$, $\phi_s=34.5°$. Moving bucket factor $\alpha(\Gamma)\sim0.264$ with $\Gamma\equiv\sin\phi_s$. "At $\gamma=7.75$ the drift factor $\eta=0.0014$." Bucket area with 4.6 MV at 34 GeV (p. 161):

$$A_b = \alpha(\Gamma)\left[\frac{8R}{hc}\right]\sqrt{\frac{2E_sV}{\pi h\eta}}\approx 2.3\ {\rm eV\,s}$$

$R$ mean radius (m), $h$ harmonic, $c$ speed of light, $E_s$ synchronous energy (eV), $V$ peak ring voltage (V), $\eta$ slip factor; $A_b$ in eV-s.

Note (not in source): with $R=528.3$ m, $h=588$, $E_s=34\times10^9$ eV, $V=4.6\times10^6$ V, $\eta=0.0014$: $8R/(hc)=2.40\times10^{-8}$ s, square root $=3.48\times10^8$ eV, product 8.3 eV-s, times 0.264 gives 2.2 eV-s; consistent. $\eta = 1/\gamma_t^2-1/\gamma^2 = 1/21.6^2-1/36.2^2 = 0.00138$, so $\eta=0.0014$ belongs to $\gamma=36.2$, not to the printed $\gamma=7.75$. The sign convention implied is $\eta=1/\gamma_t^2-1/\gamma^2>0$ above transition. The text uses both 4.6 and 4.7 MV.

Stability is demanding especially when a cavity is out of service (p. 161). Low-level control: rf frequency phase-locked to the beam bunch frequency; amplitude programmed for power and bucket area; phase corrected for radial position error; prompt and stable energy response to $\phi_s$ changes is critical; each station has local feedback against transient and steady beam loading; cable length limits gain and bandwidth (p. 161).

Beam loading phasors (p. 161-163). The narrow bunch in a large bucket has Fourier component near 2, so beam rf current and image current are near twice the dc current; beam rf current $i_b=4.5$ A assumed. Beam current on the positive real axis, image current $i_i$ on the negative real axis. The cavity is detuned so that beam-induced plus generator voltage is in phase with the generator current: real load, minimum anode dissipation. **Above transition the cavity is tuned below resonance (capacitive to the excitation current), consistent with one of the two Robinson conditions [1, 2]** (p. 161). Cavity impedance (p. 162):

$$Z_{\rm cav}=R_{sh}\cos(\theta)e^{i\theta},\qquad \theta=\tan^{-1}\left(2Q\frac{\Delta\omega}{\omega_0}\right),\qquad \Delta\omega=\omega_0-\omega.$$

The unloaded $R_{sh}$ is reduced in parallel by real loads $P_g$ (excluding beam power) referred to the gap: anode dissipation of the two tetrodes about 280 kW plus cavity dissipation about 34 kW = 314 kW, larger than the 288 kW to the beam. **The requirement that rf source dissipation exceed the power delivered to the beam is another Robinson criterion; it is only a threshold.** To add margin, 70 kW extra goes to a water-cooled load per cavity, giving about 384 kW real load per gap; total rf power per cavity 672 kW, 336 kW per tube (p. 162).

Definitions (p. 162):

$$R_c\equiv\frac{V_g^2}{2P_g},\qquad i_o\equiv R_c/V_g\ \text{(as printed)},\qquad Y\equiv\frac{i_i}{i_o},$$
$$\Theta=\tan^{-1}(Y\cos\phi_s),\qquad i_g = i_o + i_i\sin\phi_s.$$

$V_g$ gap voltage, $P_g$ total real load, $\Theta$ detuning angle for a real generator load, $i_g$ generator current at the gap. Values: $R_c=71.7$ kΩ, $i_o=3.28$ A, $\Theta=48.5°$, $i_g=5.83$ A. Rf generator current of the two tubes about 71.4 A, i.e. 5.1 A at the gap through 12.25 (slightly larger than $i_i$). Cavity impedance $R_c\cos\Theta e^{i\Theta}=47.4e^{i\Theta}$ kΩ. Beam-induced gap voltage $V_b=213.5$ kV, lagging the image current by $\Theta$ (p. 162).

Note (not in source): $i_o = V_g/R_c = 235\ {\rm kV}/71.7\ {\rm k\Omega}=3.28$ A; the printed $R_c/V_g$ is inverted. Checks: $R_c = (235\ {\rm kV})^2/(2\times384\ {\rm kW})=71.9$ kΩ; $Y=4.5/3.28=1.37$; $\Theta=\tan^{-1}(1.37\times0.824)=48.5°$; $i_g = 3.28+4.5\times0.566=5.83$ A; $V_b=4.5\times47.4=213$ kV. All consistent. There is an internal mismatch: 5.83 A at the gap times 12.25 is 71.4 A at the anode, while the text also says 71.4 A corresponds to 5.1 A at the gap.

**Figure 15.1** (p. 163): phasor diagram, no numerical scale. $i_b$ points along the positive real axis and $i_i$ along the negative real axis. $i_g$ points up and to the right, close to $V_o$. $V_g$ lags $i_g$ by $\Theta$ and is nearly collinear with $i_b$ (slightly above the real axis). $V_o$ (resultant) is at angle $\phi_s$ from the vertical axis, i.e. at $(\pi/2-\phi_s)$ from the real axis. $V_b$ (beam-induced, decelerating) is drawn twice: once from the origin into the upper-left quadrant at angle $\Theta$ from the $i_i$ direction, and once from the tip of $V_g$ to the tip of $V_o$, showing $V_o=V_g+V_b$.

Phase-error response to first order in $\psi$ (p. 163), as printed:

$$V_g = V_o\sin\phi_s+\psi V_o[\cos\phi_s - Y\sin\Theta\cos\Theta_s].$$

If $V_b$ follows the beam phase error, longitudinal focusing comes from $V_g$; if $(\phi_s+\Theta)\to\pi/2$ the bunches ride on the crest of $V_g$ and focusing vanishes. **Threshold for synchrotron oscillation stability under heavy beam loading (second Robinson criterion): $Y\sin\Theta\cos\Theta/\cos\phi_s\le1$.** For these parameters it is 0.826 [2] (p. 163). (Note (not in source): the subscript in "$\cos\Theta_s$" is presumably a typo for $\cos\Theta$, matching the stated criterion.)

Tube operation (p. 163-164): the amplifier delivers 5.83 A to the gap, i.e. 71.38 A rf from the amplifier, 35.7 A per tube; this is two times the average dc current times the Fourier transform of the anode current pulse. Screen grid +1500 V dc, control grid -500 V dc, grids rf-grounded by distributed capacitance. Cathode driven by a 600 V sinusoid from a low-impedance transistor amplifier. Conduction angle printed as ±0.22π radians. Anode current pulse fit:

$$i(t)=78\left[1-\left(\frac{4.6t}{T_{rf}}\right)^2\right]^{1.3}\ {\rm A},\qquad -0.22T_{rf}\le t\le0.22T_{rf}.$$

**Figure 15.2** (p. 164): (a) tube anode current vs time over one rf period window from $-T_{rf}/4$ to $+T_{rf}/4$, peak 78 A, bell shape reaching zero near $\pm T_{rf}/4$. (b) normalized Fourier transform vs $\omega/\omega_0$ (0 to 3): plotted pulse about 0.9 at $\omega/\omega_0=1$, about 0.5 at 3; rectangular pulse of same area and width about 0.75 at 1, zero near 2.3, negative beyond (read from figure, approx.).

Normalized Fourier transform at the operating frequency about 0.9, "average anode current 39.6 A in each tube" for 71.4 A rf current (p. 164). Printed integrals (p. 164), with $x$ the rf phase in radians and $w$ not defined (Note (not in source): presumably the half-width ≈ 1.3 rad):

$$\text{Anode diss.}=\frac{78}{2\pi}\int_{-1.3}^{1.3}\left[1-\left(\frac xw\right)^2\right]^{1.3}\big((23.-(19.2\cos x))+0.6\cos x+0.5\cos(5x)\big)dx = 139.81\ {\rm kW}$$

$$\text{Average current}=\frac{78}{2\pi}\int_{-1.3}^{1.3}\left[1-\left(\frac xw\right)^2\right]^{1.3}dx = 19.90\ {\rm A},\qquad \text{Stability factor}=\frac{Y\sin\theta\cos\theta}{\cos\phi_s}=0.826.$$

Note (not in source): $35.7/(2\times0.9)=19.8$ A agrees with the 19.90 A integral; the "39.6 A in each tube" in the text looks like the sum for two tubes or a typo. Also $\pm0.22T_{rf}$ is $\pm0.44\pi$ rad = ±1.38 rad (close to the ±1.3 integration limits), so the printed "±0.22π radians" is inconsistent with $\pm0.22T_{rf}$. In the dissipation integrand, 23 and 19.2 are presumably the anode dc voltage and rf swing in kV.

#### 15.4 Transient beam loading (p. 164-165)

Cavities operate with a 1.6 µs beam gap and several smaller gaps per turn. Detuning $\Theta$ is set by a slow feedback (anode voltage vs cathode current phase, tuner bias), limited by tuner inductance and bias supply bandwidth; the gap passage would send transients to the tuning loop, causing phase errors in the buckets after the gap. Options: sample-and-hold of the tuning loop during the gap; a fast phase shifter in the cathode drive to shift the drive to lead $V_o$ by $\Theta$ during the gap, possibly in a per-cavity feedback loop with programmed feed-forward (p. 164-165).

#### 15.5 Cavity amplifier upgrade (p. 165-168)

Need about 800 kW peak rf per station. One larger (about 800 kW) amplifier would require complete redesign of the cavity top half (loop, shell, dc feed, cooling, volume for frequency) (p. 165). Chosen: a second amplifier in place of the top-hat capacitor; cavities are already flanged; new coupling loop; each amplifier about 400 kW peak. Needs new anode dc modulators, new 25 kW peak rf drivers per PA, larger anode supplies (about 40 A per station), more cabling. Ferrite bias supplies unchanged (but 32 years old) (p. 165).

**Figure 15.3** (p. 166): modified MI cavity, aisle-side view. Two "400 kW Power Amplifier" blocks on top, each with inputs "22.5 kW Rf In, DC Screen Volts, Filament Power, Cathode Rf Mon., Anode Rf Mon"; coupling loop at center top; accelerating gap at center on the beam axis; "Mode Damp" ports at both ends on the beam axis; ferrite tuner below the gap; "70 kW load" at lower left; "Pneumatic cavity short" and "Bias supply bus bar 0-2500 A" at upper right. Overall length dimension at the bottom is unreadable.

15.5.1 Modulator (p. 166): new anode modulator for 40 A at 21 kV to two PAs, including screen, grid, filament supplies and a floating deck with a higher-dissipation series tube; IGBT alternative. Present MI modulators could be reused to upgrade the Booster rf.

15.5.2 Driver (p. 167): 25 kW per amplifier needs a broadband vacuum-tube driver fed by a few-hundred-watt amplifier, replacing the 4 kW solid-state drivers. Preferably in the tunnel to remove the about 300 ns cable delay of direct rf feedback; supplies upstairs with Heliax cables.

15.5.3 Anode supply (p. 167): (1) keep the three existing supplies (3-4 stations each) and build three more; may need 13.8 kV feeder upgrade; or (2) rebuild the three with larger rectifier transformers for about 6 MW peak (rectifier stack, capacitor bank, interphase reactor, water resistor, possibly 13.8 kV vacuum breakers).

15.5.4 RF controls (p. 167): direct rf feedback and feedforward transient beam-loading compensation as now.

15.5.5 LCW (p. 167-168): MI-60 closed-loop systems: 95 °F LCW and 90 °F cavity LCW.

Table 15.2. LCW Requirements (p. 168)

| 95 °F LCW | Present, 18 stations | Upgraded, 20 stations |
|---|---|---|
| Ferrite bias supply | 306 gpm | 340 gpm |
| Series tube modulator | 630 gpm | 1400 gpm |
| Power amplifier #1 | 630 gpm | 630 gpm |
| Power amplifier #2 | 0 | 630 gpm |
| Driver amplifier | 180 gpm | 400 gpm |
| Anode supplies | 105 gpm | 210 gpm |
| 2.5 MHz coalescing | 72 gpm | 72 gpm |
| Test station | ~200 gpm | ~300 gpm |
| Total | 2123 gpm | 3982 gpm |
| Average heat load (50% DF) | ~3.3 MW | ~7.5 MW |
| **90 °F cavity LCW** | | |
| RF cavity | 630 gpm | 1300 gpm |
| Test station | ~100 gpm | ~200 gpm |
| Total | 730 gpm | 1500 gpm |
| Average heat load (50% DF) | ~0.5 MW | ~2.5 MW |

#### 15.6 MI RF R&D program (p. 168-169)

Test-stand steps: replace the top-hat with a Y567 tetrode (grids rf-bypassed, cathode grounded through small resistance), run with one active amplifier; heat the second filament without drive to measure the effect of extra anode dissipation; drive both tubes; replace tuners with lines to 50 Ω water-cooled loads to study extra loading (constant frequency); study spurious modes and re-activate iris dampers; study transient loading using one tube to inject transients while the other runs feedback, or one tube for the no-beam gap voltage and the other for beam-loading compensation; analyze stability margin with ESME and with a Laplace-domain polynomial root analysis. Start with a spare cavity at the MI-60 test station; final test in the tunnel with beam (p. 168-169).

#### 15.7 Summary of modifications (p. 169-170)

Stations from 18 to 20 (spares exist); one extra final amplifier tube per cavity; extra dc power needed whichever cavity option. Work can start now and also benefits slip stacking or barrier stacking. Use at up to about 300 GeV/s needs further analysis (p. 170).

#### 15.8 Increased ramp and repetition rate (p. 170-171)

Twenty modified stations suffice at 240 GeV/s. Maximum reasonable rate with extra loading and maximized parameters is near 300 GeV/s. Space exists in the MI lattice for two more cavities (p. 170). At 34 GeV, 300 GeV/s needs $V\sin\phi_s=3.32$ MV/turn and 7.2 MW beam power; with 22 cavities: 151 kV and 327 kW per cavity. With 240 kV × 22 = 5.28 MV: $\phi_s=39°$, $\alpha(\Gamma)=0.222$, bucket area about 2.0 eV-s. Each tube at maximum anode dissipation 150 kW; with 120 kW extra to water loads, $\Theta=41.3°$ and $(\Theta+\phi_s)=80.3°$, near the stability limit; each amplifier delivers 392 kW (p. 170). Gap excitation current $i_g$ must reach 6.5 A, so each tube delivers 39.8 A rf current, near the maximum cathode average current limit (20 A) with Fourier transform forced near unity: drive to peak current 90 A with smallest conduction angle about 130°, using a third-harmonic component in the cathode drive (p. 170-171). Conclusion: with all amplifiers on 22 cavities near maximum gap voltage, anode current and dissipation, the goals can be approached (p. 171).

#### 15.9 New MI rf amplifier/cavity system (p. 171-173)

Beam-loading voltage from a bunch of charge $dq$ passing $N$ cavities (p. 171):

$$\Delta V\propto N\,dq\,R_{sh}/Q.$$

With $dq$ up by 5, lowering $NR_{sh}$ by 5 keeps transient beam loading equal to today's; since the present MI is stable without fast direct feedback, the new system would be too (p. 171). Proposal: cavities from 20 to 14 and $R_{sh}/Q$ from about 100 to 25 Ω at constant $Q$; peak voltage per cavity up by 20/14, from 235 kV to about 350 kV; tuning 52.813-53.104 MHz (p. 171). Robinson: without fast feedback the stability limit is reached when beam power equals power dissipated in cavity and source. Beam power 5.67 MW, 405 kW/cavity; at the limit each amplifier delivers twice this, 810 kW/cavity; specification: cw output at least 1 MW (p. 171-172).

Cavity (Fig. 15.4, p. 172): single-gap quarter-wave coaxial, characteristic impedance $Z_o=20\ \Omega$; $R_{sh}=100$ kΩ ($Q=4000$), body of stainless steel (deliberately lossy) with water jackets on inner and outer conductors; 15 cm diameter beam tube; 10 cm accelerating gap; under vacuum, with rf drive, tuner and HOM dampers through high-purity alumina coaxial windows. Tuner (low loss): OFHC copper coaxial line with 30 Transtech G-810 yttrium garnets, 32 cm OD × 12 cm ID × 1 cm thick, 0.5 cm spacing; perpendicularly biased above resonance, $Q>20{,}000$. Bias varied from 1.3 kG to 3 kG gives $\mu_r$ from 2.5 to 1.2. Max stored energy in cores about 0.047 J; max rf field $B_{rf}=42$ G, average 25 G; peak garnet dissipation 300 W; water and forced-air cooled. Bias solenoid: single layer, 60 turns of 1 cm square water-cooled copper, 650 µH, 1000-2400 A; flux return and beam-tube magnetic shielding (p. 172).

Amplifier: EIMAC 8973 tetrode, cathode driven grounded grid, rated to 110 MHz, max plate dissipation 1 MW, class C output > 1 MW. Anode coupled through 2000 pF vacuum capacitor to the cavity loop; step-up ratio 15, so 20 kV rf swing on the anode. Measured (dc anode 20.3 kV, screen 1100 V, grid -300 V): 1050 kW for a 100 s pulse at 80 MHz, plate current 78 A, dissipation 550 kW, drive power 38 kW. Peak current pulses > 400 A, average 110 A for long pulses, for transient compensation. IGBT modulators for HV dc; present MI PAs as drivers (p. 172).

**Figure 15.4** (p. 173): side and end view of the low R/Q cavity with amplifier: coaxial body with re-entrant inner conductor, tube mounted on top; end view shows round cavity with the amplifier on top and the tuner (solenoid-wound coaxial line) attached at the side. No dimensions printed.

Note (not in source): the 0.55% tuning range (52.813-53.104 MHz) of both MI cavity designs covers only $\beta$ from 8 GeV to 120 GeV. A ring accelerating from 0.8 GeV needs a far larger sweep (with $\beta=0.9945$ at 8 GeV and $\beta=0.842$ at 0.8 GeV kinetic, about 45 to 53 MHz at fixed harmonic, a 15% sweep), so the garnet tuner numbers here do not transfer directly.

### Chapter 16. Gamma-t Jump System, p. 174-189

#### 16.1 System description and lattice layout (W. Chou), p. 174-176

MI: injection 8 GeV, maximum 120 or 150 GeV; **transition at $\gamma_t=21.6$**. No $\gamma_t$-jump in the baseline. At 5 times intensity, simulation shows emittance dilution and loss (Sec. 14.2); experience at AGS, CERN PS and KEK PS shows transition can be a severe high-intensity bottleneck; so a jump is necessary (p. 174).

Conceptual design completed 1997 [1]. **A "first-order" system using local dispersion inserts at dispersion-free straight sections.** Goal: normal ramp about 240 GeV/s; jump should be at least an order of magnitude faster; chosen **$\Delta\gamma_t$ from +1 to -1 within 0.5 ms**, jump rate 4000 s$^{-1}$, about 17 times faster than the normal ramp (p. 174).

Structure: **8 sets of pulsed quadrupole triplets. Each triplet has two quads in the arc and one of twice the integrated strength in the straight section, with a phase advance of $\pi$ between each quadrupole.** The perturbation is localized; **the dispersion increase during the jump is small ($\Delta D_{max}\approx1$ m), the main advantage of a first-order system.** Each triplet is optically independent and gives about 1/8 of the jump ($\Delta\gamma_t\approx0.25$ per triplet). Power supply: GTO fast switch and resonant circuit at 1 kHz. Beam pipe elliptical, Inconel 718: low conductivity $\sigma$, high strength; eddy-current effects scale as $\sigma d$ ($d$ wall thickness), and $\sigma d$ of the Inconel pipe is about 4 times lower than stainless steel (p. 174).

Alternative: focus-free transition crossing with a higher-harmonic rf cavity, considered good against nonlinear effects but of unknown effectiveness against collective effects (space-charge bunch length mismatch, NMI); not discussed (p. 174).

Note (not in source): relations useful for reading these numbers. $\alpha_c = 1/\gamma_t^2$, so at $\gamma_t=21.6$, $\alpha_c=2.14\times10^{-3}$. $\Delta\gamma_t=\pm1$ means $\Delta\alpha_c=-2\Delta\gamma_t/\gamma_t^3=\mp2.0\times10^{-4}$, about ±9% of $\alpha_c$. A standard first-order result (not in this source) is $\Delta\alpha_c\approx-(1/C)\sum_i\Delta K_i D_i^2$ for thin quads of integrated strength $\Delta K_i$ at dispersion $D_i$ (sign depends on the focusing convention). The source does not give the derivation of the triplet scheme, the quad polarities, or the beta and dispersion values at the pulsed quads.

Locations: 24 pulsed quads PQxxx, xxx the nearest MI main quad number. Eight locations "ok", fifteen need modifications; PQ322 in MI-32 may have to be excluded because of the antiproton line from the Recycler (built after 1997). Options: use 7 triplets (jump reduced by 1/8, acceptable) or find a new location (p. 174-175).

Table 16.1. $\gamma_t$-Jump System Pulsed Quadrupole Locations (p. 175), grouped by triplet as printed:

| Triplet | Quad | Note |
|---|---|---|
| 1 | PQ104 | relocate a multiwire monitor |
| 1 | PQ108 | remove a sextupole |
| 1 | PQ112 | ok |
| 2 | PQ226 | shorten BPM by 1 inch or eliminate the bellows |
| 2 | PQ230 | same as PQ226 |
| 2 | PQ302 | relocate a Schottky detector |
| 3 | PQ322 | interference with the MI-32 antiproton line from the Recycler |
| 3 | PQ326 | same as PQ108 |
| 3 | PQ330 | ok |
| 4 | PQ334 | ok |
| 4 | PQ338 | ok |
| 4 | PQ400 | move the abort kicker downstream by 1 m |
| 5 | PQ404 | ok |
| 5 | PQ408 | same as PQ108 |
| 5 | PQ412 | ok |
| 6 | PQ526 | same as PQ226, plus relocate an LLRF pickup |
| 6 | PQ530 | same as PQ526 |
| 6 | PQ602 | relocate the Desert Air box |
| 7 | PQ622 | move the antiproton extraction kicker by 1 m |
| 7 | PQ626 | same as PQ108 |
| 7 | PQ630 | remove a trim quad |
| 8 | PQ634 | ok |
| 8 | PQ638 | ok |
| 8 | PQ100 | move the $\gamma_t$ quad downstream by 40 inches to avoid SQA852 |

(The triplet numbering column is mine; the source groups the quads in blocks of three without numbering.) Note (not in source): the list contains 9 "ok" entries, while the text says eight "ok" and fifteen needing measures plus PQ322.

**Figure 16.1** (p. 176): MI ring plan (rotated page). Straight sections labelled MI-10 (8 GeV p injection), MI-20, MI-30, MI-40 (p abort), MI-50, MI-52 (8 GeV pbar injection, 120/150 GeV p extraction), MI-60 (RF, NuMI extraction), MI-62 (150 GeV pbar extraction); also "pbar extraction" between MI-20 and MI-30, "pbar injection" between MI-30 and MI-40. Pulsed quad positions are marked: 104, 108, 112 just upstream side of MI-10 toward MI-20; 226, 230, 302 near the MI-30 straight; 322, 326, 330, 334, 338, 400 between MI-30 and MI-40; 404, 408, 412 after MI-40; 526, 530, 602 around MI-52 to MI-60; 622, 626, 630, 634, 638, 100 from MI-62 to MI-10. The triplets thus sit at the ends of arcs adjacent to straight sections (the middle quad of each triplet, e.g. 302, 400, 602, 100, is at or near a straight). Arrows show p and pbar directions. Red: MI main quads; green: main dipoles. (Positions read from figure.)

#### 16.2 Pulsed quadrupoles (I. Terechkine), p. 177-186

##### 16.2.1 Introduction (p. 177)

Design criteria from B. Brown [2] and W. Chou [1]. Maximum frequency in the current pulse spectrum about 1 kHz. Bipolar pulse: slow rise (about 3 ms) to maximum current, fast drop (0.5 ms) with polarity reversal, slow decay (3 ms). Applied once per acceleration cycle, so heating is minor, but eddy currents in core, copper and pipe change the pulse, so they are analyzed (p. 177).

Table 16.2. Pulsed Quadrupole System Parameters (p. 177)

| Parameter | Value |
|---|---|
| Required integrated gradient (T) | 0.85 |
| Vacuum pipe cross-section (elliptical) (inch) | 2.4 × 1.125 |
| Field quality within 1 inch radius circle | 2% |
| Maximum quadrupole length (inches) | 17 |
| Maximum current (A) | 200 |
| Maximum voltage (V) | ALAP (as low as possible) |

Note (not in source): 2.4 × 1.125 in are presumably the half-axes (Fig. 16.2 shows the pipe to x = 2.4 in, y = 1.1 in in a quarter section); Table 16.6 gives full outside diameters 4.89 × 2.09 in.

##### 16.2.2 Magnetic design (p. 177-180)

Low voltage requires a small field volume; field quality reached with an unsymmetrical pole and a simple flat coil fitted around the vacuum pipe (p. 177).

**Figure 16.2** (p. 178): one quarter of the cross-section (x right, y up, origin at magnet center). Core outer half-width 3.8 in, core height 2.6 in (dimension printed; Table 16.3 gives 2.7), pipe half-width 2.4 in, pipe half-height 1.1 in. The pole is a contoured surface running from near the y axis down to a notch near x ≈ 1.9-2.0 in close to the pipe, with one coil block near the y axis above the pipe and one coil block (Detail A) beside the pipe near x ≈ 2.4 in. Detail A (scale 4:1): coil of gauge #10 square copper wire, 2 rows × 4 wires, wire pitch 0.11 in, copper block 0.44 × 0.24 in, outer size with insulation 0.50 × 0.3 in. Coil should be epoxy impregnated; positioning tolerance about ±0.010 in (p. 178).

Table 16.3. Core Cross-Section Base Points Coordinates (p. 179), in inches, listed in the printed order (columns read top to bottom, left to right):

| # | X (in) | Y (in) |
|---|---|---|
| 1 | 0.0 | 1.7 |
| 2 | 0.222 | 1.7 |
| 3 | 1.263 | 0.791 |
| 4 | 0.719 | 1.588 |
| 5 | 0.9 | 1.508 |
| 6 | 1.08 | 1.38 |
| 7 | 1.394 | 1.07 |
| 8 | 1.491 | 0.97 |
| 9 | 1.587 | 0.89 |
| 10 | 1.706 | 0.81 |
| 11 | 1.825 | 0.76 |
| 12 | 1.95 | 0.735 |
| 13 | 2.075 | 0.76 |
| 14 | 2.29 | 0.888 |
| 15 | 2.422 | 0.829 |
| 16 | 2.879 | 0.626 |
| 17 | 2.85 | 0.561 |
| 18 | 2.85 | 0.0 |
| 19 | 3.80 | 0.0 |
| 20 | 3.8 | 1.3 |
| 21 | 0.9 | 2.7 |
| 22 | 0.0 | 2.7 |
| 23 | 0.0 | 1.7 |

Note (not in source): point 3 (1.263, 0.791) is out of sequence with its neighbours and may be a misprint or a point listed out of order in the source; it is copied as printed.

With total ampere-turns $Iw=1623.8$ A (20,000 A/in² average coil current density) the gradient is $G=560$ G/in; about 15.2 in of core length meets the integrated strength (p. 179).

Note (not in source): 560 G/in = 2.20 T/m; × 0.386 m = 0.851 T, matching 0.85 T.

**Figure 16.3** (p. 179): $B_y$ (G) vs X (0 to 2.45 in) at Y = 0, 0.25, 0.5, 0.75, 1.0 in. All curves linear with slope about 560 G/in up to about 1.4 in. Y = 0: peaks about 900 G near 1.9 in, falls to about 550 G at 2.45 in. Y = 0.25: peak about 950 G near 1.9 in. Y = 0.5: about 1130 G near 2.0 in. Y = 0.75: sharp peak about 1500 G near 1.95-2.0 in, dip to about 950 G at 2.25 in. Y = 1.0: plotted only to 1.4 in, about 650 G (read from figure, approx.).

**Figure 16.4** (p. 179): $B_x$ (G) vs Y (0 to 1.2 in) at X = 0, 0.5, 1, 1.5, 1.75, 2.0 in. X = 0, 0.5, 1: about linear near 560 G/in; X = 0 reaches about 630 G at 1.2 in, X = 0.5 about 800 G at 1.2 in, X = 1 about 520 G at 1.2 in. X = 1.5: rises to about 650 G at 0.95 in then drops to about 130 G at 1.0 in. X = 1.75: lower slope, about 350 G at 0.65 in, 600 G at 0.75 in. X = 2.0: negative, down to about -180 G at 0.7 in, jumps to about +600 G at 0.75 in (read from figure, approx.).

**Figure 16.5** (p. 180): field quality dB/B (%) vs X or Y (0 to 1.2 in). $dB_x/B$ (squares): rises to about +0.35% at 0.7 in, crosses 0 at about 0.9 in, falls to about -1.9% at 1.15 in. $dB_y/B$ (circles): decreases monotonically, about -1% at 0.95 in, -2% at 1.2 in (read from figure, approx.). Note (not in source): both stay within the 2% requirement inside a 1 in radius.

Pole flux at nominal gradient: 2530 G·in² per inch of length, 0.0025 T·m² for the 15.2 in quad (p. 180).

Table 16.4. Quadrupole Parameters (p. 180)

| Number of turns per pole | 6 | 8 | 10 |
|---|---|---|---|
| Inductance (µH) | 225 | 400 | 620 |
| Current (A) | 270 | 200 | 160 |
| Voltage (V) | 375 | 500 | 630 |
| Resistance (mOhm) | 12 | 20 | 32 |

Copper skin depth (1 kHz) about 0.09 in, so wire thickness not much above 0.18 in; #10 square wire, about 0.1 in (p. 180).

##### 16.2.3 Eddy current losses (p. 180-186)

The LCR resonant supply [2] has a Q set by wire resistance and eddy losses in pipe, core, coil. Losses are expressed as equivalent parallel resistances. Wire (p. 181):

$$R_{\rm wire}=\omega^2L^2/r_{\rm wire}$$

$L$ total magnet inductance, $r_{\rm wire}$ series resistance: $R_{\rm wire}=315\ \Omega$ at 1000 Hz for 8 turns per pole; magnet impedance $\omega L = 2.5\ \Omega$.

16.2.3.1 Vacuum pipe losses (p. 181-183). Normal field along the pipe from OPERA-2D. $s$ is the distance along the pipe wall from (0, 1.1) counterclockwise to (2.4, 0).

**Figure 16.6** (p. 181): $B_n$ (G) vs $s$ (0 to 2.9 in), one quarter. "Ellipt" (solid line): linear from 0 to about 1330 G at $s=1.9$ in, then linear down to 0 at about 2.9 in. "Flats" (pipe made of flat facets): follows roughly the same shape with steps: about 550 G at 1.15 in jumping to 750 G, peak about 1330 G at 1.9 in, about 880 G at 2.45 in then a drop to about -320 G, returning to 0 at 2.9 in (read from figure, approx.).

Linear model: $B_n({\rm G})=700s$ for $s<1.9$ in; $B_n({\rm G})=3857-1330s$ for $s>1.9$ in. In SI: $B_n({\rm T})=2.756\,s({\rm m})$ for $0<s<s_1$; $B_n({\rm T})=0.3857-5.236\,s({\rm m})$ for $s_1<s<s_2$; $s_1=0.04826$ m (point of maximum field $B_m$), $s_2=0.07366$ m (quarter perimeter) (p. 181-182). With zero total pipe current (p. 182):

$$j(s)=\frac16\frac{\omega B}{\rho}\left(2s_2-s_1-\frac{3s^2}{s_1}\right),\quad s<s_1;\qquad j(s)=\frac16\frac{\omega B}{\rho}\frac{3s^2-6ss_2+s_1^2+2s_2^2}{s_2-s_1},\quad s>s_1.$$

($B$ is presumably $B_m$; $\rho$ pipe resistivity.)

**Figure 16.7** (p. 182): $J(s)$ (A/m²) vs $s$ (axis labelled "S (in)" but values 0 to 0.07 are in metres): about $+1.1\times10^7$ at $s=0$, zero near 0.04 m, about $-1.35\times10^7$ at 0.0737 m (read from figure, approx.).

Pipe power: $P = l\,t\,\rho\oint_p j^2ds$, $l$ magnet length, $t$ wall thickness. For a 25-mil Inconel 718 wall ($\rho = 1.25\times10^{-6}\ \Omega$m): maximum instantaneous $P\approx7{,}300$ W (p. 182). $R_{\rm pipe}=U^2/P\approx34\ \Omega$; compared to $\omega L = 2.5\ \Omega$, circuit $Q\approx13.5$ (p. 183).

Note (not in source): $U=\sqrt{34\times7300}\approx500$ V, matching the 500 V of Table 16.4.

16.2.3.2 Core losses (p. 183-185). Hysteresis scales as $f$, eddy losses as $f^2$, so eddy losses dominate at 1 kHz. Main flux (along laminations):

$$P_{st}=\frac1{12}\frac{\omega^2B^2t^2}{\rho}V,$$

$V$ steel volume, $B=0.14$ T (average steel field), M-15 silicon steel $\rho=5\times10^{-7}\ \Omega$m, lamination $t=0.014$ in (0.355 mm): $P_{st}=120$ W, $R_{st}=2100\ \Omega$. Skin depth $\delta^{-1}=(\omega\mu\mu_0/2\rho)^{1/2}$; with $\mu=5000$, $\delta = 0.15$ mm, so $t=0.3$ mm is close to optimal (p. 183).

End flux (perpendicular to laminations, because the coil cannot follow the pole edge exactly) (p. 183-185): linear field drop along coil thickness $d$: $j\approx H_m(1/c-1/d)$, $j\approx B_m/(\mu\mu_0)(1/c-1/d)$ with $\mu\approx1$. Also $j=U/(\rho p)$, $U=\omega F$, $F$ flux through pole surface $S$, $p$ pole perimeter. Pole approximated as a trapezoid: $w_0=0.5$ in, $w_1=2$ in, height = coil thickness. $F=\int_0^d B_m(1-y/d)(w_0+3w_0y/d)dy = 1.3\times10^{-5}$ T m², about 0.5% of total flux. Penetration depth:

$$c^{-1}=\frac1d+\frac{\omega\mu_0F}{B_m p\rho},\qquad F=k^{-1}SB_m\ \Rightarrow\ c^{-1}=d^{-1}+\frac{\omega\mu_0}{k\rho}\frac Sp.$$

$S=0.375$ in², $p=2$ in, $k=2.56$: $c=6.25$ mm (0.25 in). The end flux comes from a layer about half the gap thick (about 1 in), so eddy currents change the end field. Using the larger value: $B_z(y,z)=B_m(1-y/d)(1-z/c)$, $c=1$ in (p. 184). Rectangular pole of width $w$, only $x$ current, zero current beyond the pole tip: ${\rm rot}\,E=-dB_z/dt$, $j=E/\rho$, $E=E_x$, $j_x=0$ for $y\ge d$. Solution (p. 185):

$$j_x=\frac{\omega B_m d}{2\rho}\left(1-\frac zc\right)\left(1-\frac{y^2}{d^2}\right),$$
$$P_{\rm end}=\frac{\omega^2B_m^2d^2w}{2\rho}\int_0^c dz\left(1-\frac zc\right)^2\int_0^d dy\left(1-\frac{y^2}{d^2}\right)^2 \Rightarrow P_{\rm end}=0.04\,\rho^{-1}d^3cw\omega^2B_m^2.$$

About 25 W per pole, total about 200 W per magnet; $R_{\rm end}\approx1250\ \Omega$ (p. 185).

Note (not in source): the integrals give $c/3$ and $8d/15$. With the printed prefactor $1/(2\rho)$ the result would be $0.089\,\rho^{-1}d^3cw\omega^2B_m^2$; with $\rho j_x^2$ from the printed $j_x$ (prefactor $1/(4\rho)$) it is $0.044$, matching the printed 0.04. The prefactor in the integral expression is likely a typo. Also 25 W × 8 poles would be 200 W if both ends of 4 poles are counted.

16.2.3.3 Coil eddy losses (p. 185-186):

$$dP_{Cu}=\frac1{12}\rho_{Cu}^{-1}\omega^2B_w^2t^2dV_w,\qquad P_{Cu}\approx\frac1{36}\omega^2(Iw)^2\frac{\mu_0^2}{\rho_{Cu}}t^4\frac{l_w}{h_w^2}$$

$B_w$ field penetrating the wire, $t$ wire thickness, $Iw$ ampere-turns, $h_w$ maximum distance from wires to the quadrupole symmetry plane, $l_w$ total wire length. $Iw=1630$ A, $l_w=35$ m, $t=0.1$ in: $P_{Cu}\approx760$ W, $R_{Cu}=330\ \Omega$ (p. 186).

Table 16.5. Parameters of the Magnet Equivalent Circuit (inductance in parallel with resistances), impedances in Ω (p. 186)

| Element | Inductance | Wire resistance | Vacuum pipe | Core lamination | Core ends | Wire eddy |
|---|---|---|---|---|---|---|
| Symbol | $\omega L$ | $R_w$ | $R_p$ | $R_c$ | $R_e$ | $R_{Cu}$ |
| Impedance (Ω) | 2.5 | 315 | 34 | 2100 | 1250 | 330 |

The vacuum pipe dominates the loss; circuit Q about 13.5 allows a resonant pulse-forming circuit (p. 186).

Note (not in source): all resistances in parallel give about 27.6 Ω, so the total Q is about 11, a little below the 13.5 quoted for the pipe alone.

##### 16.2.4 Conclusion (p. 186)

Design feasible; field quality within limits; core shape can reduce end losses. Four quads in series need about 5000 V test voltage for insulation; less with a bipolar supply. The Inconel pipe dominates losses but still allows the pulse-forming circuit of [2] (p. 186).

#### 16.3 Power supplies (D. Wolff), p. 186-188

Eight power supplies, each driving a four-magnet quadrupole string (p. 186).

**Figure 16.8** (p. 187), circuit diagram, elements left to right as printed: Vdc source; series resistor; "140 Volts" node; 150 mF capacitor to ground (value printed "150 mF", partly blurred); series 50 µH inductor in parallel with 1.4 Ω; GTO switch with snubber (6 µF, 10 Ω, diode); 50 µF capacitor to ground (the resonant capacitor); current pump circuit to ground: 0.85 mH, 0.015 Ω, SCR with 10 Ω / 1 µF snubber; End-of-Pulse Clipper to ground: SCR with 10 Ω / 1 µF snubber, 0.04 Ω, 10 µH; De-Qing circuit to ground: SCR with 10 Ω / 1 µF snubber, 2.0 Ω, 24 µH; load cables 80 µH and 0.100 Ω in series; magnet string 1.6 mH with 0.08 Ω, shunted by 56 Ω (read from figure; some values blurred).

Note (not in source): 1.6 mH = 4 × 400 µH, the 8-turn quad of Table 16.4. The source does not explain the 56 Ω shunt. With $L\approx1.68$ mH (magnet plus cables) and $C=50$ µF, $f=1/(2\pi\sqrt{LC})\approx550$ Hz, i.e. a half period of about 0.9 ms; the "1 kHz" in the text is the nominal spectral content.

**Figure 16.9** (p. 187): magnet current (A, -400 to +200) vs time (ms, 0 to 20), "MI Gammatt Power Supply, Various DQing Times", three traces. Current is zero until about 1 ms, rises linearly to about +195 A at 4 ms, drops fast (about 0.5-0.7 ms) through zero to a negative peak: about -315 A (no De-Qing, blue), about -200 A (red), about -115 A (green), then decays exponentially toward zero: at 20 ms about -55 A, -35 A, -25 A respectively (read from figure, approx.).

Operation (p. 187-188): GTO ON applies 140 V to the load and charges it to 195 A in 3 ms. GTO OFF: the magnet load and 50 µF capacitor ring through one half cycle. The End-of-Pulse clipper SCR then lets the current decay to zero with the L/R time constant of load and cables. To limit the negative peak, the De-Qing SCR is fired before the negative maximum; the figure (called "Figure 16.3.2" in the text) shows De-Qing at -200 A and -120 A. The current pump circuit is charged while the GTO is ON; at GTO OFF its current adds to the negative load current, producing the desired negative maximum (p. 188).

#### 16.4 Beam pipes (A. Chen), p. 188

Thin metallic vacuum-tight tubes [4], Inconel 718: strong, high resistivity (low eddy currents), machinable and weldable (p. 188).

Table 16.6. MI Gamma-t Jump System Beam Pipe Parameters (p. 188)

| Item | Value |
|---|---|
| Material of tube | Inconel 718, 0.025" sheet |
| Material of end flange | Inconel 718, 3/16" sheet |
| Lengths of tube | 0.5 m (16 sections), 1.0 m (8 sections) |
| Major diameter | 4.89 inches |
| Minor diameter | 2.09 inches |
| Material of transition flanges | S.S. 316 |

Fabrication: sheet rolled into round tube, electron-beam welded, pressed to elliptical shape, heat treated, welded to Inconel 718 flanges formed in one piece with SS transition flanges (p. 188).

Note (not in source): 16 short (0.5 m) plus 8 long (1.0 m) tubes matches 16 arc quads plus 8 double-strength straight-section quads, suggesting the straight-section quad is longer; the source does not say so.

#### 16.5 Controls (M. Shea), p. 188-189

One IRM (Internet Rack Monitor) per location (8) for analog control, timing triggers and data acquisition to ACNET; timing not stringent, Tevatron-clock delay timers from a Linac-style front end suffice; slow readings and waveform snapshots by the IRMs (p. 188-189).

## Design recipes and rules

1. **Bucket area minimum above transition.** For constant $\dot E$ and constant rf voltage, the moving bucket area above transition is smallest at $\gamma=\sqrt3\gamma_t$; size the rf there (p. 159). For a transition-free ring (imaginary $\gamma_t$ or $\gamma<\gamma_t$ throughout) this specific point does not exist; Note (not in source): the bucket-area minimum must then be searched over the whole ramp.
2. **Bucket area formula** (p. 161): $A_b=\alpha(\Gamma)\,[8R/(hc)]\sqrt{2E_sV/(\pi h|\eta|)}$, with $\alpha(\Gamma)$ the moving bucket factor, $\Gamma=\sin\phi_s$ ($\alpha=0.264$ at $\phi_s=34.5°$, 0.222 at 39°).
3. **Accelerating voltage per turn**: $V\sin\phi_s = \dot E\,T_{\rm rev}$ (p. 159, 170). Beam power = $N_p e V\sin\phi_s/T_{\rm rev}$ (Note (not in source): written out from the source's numbers, 5.76 MW = 2.17 A × 2.66 MV); per cavity = total / $N_{\rm cav}$ (p. 161).
4. **Robinson criterion 1 (power)**: rf source plus cavity dissipation must exceed the power given to the beam; only a threshold, so add margin with an extra resistive load (here 70 kW per cavity) (p. 162).
5. **Robinson criterion 2 (phase)**: with $R_c=V_g^2/(2P_g)$, $i_o=V_g/R_c$, $Y=i_i/i_o$, $\Theta=\tan^{-1}(Y\cos\phi_s)$: require $Y\sin\Theta\cos\Theta/\cos\phi_s\le1$; also keep $(\phi_s+\Theta)$ well below 90° (80.3° is "approaching the limit") (p. 162-163, 170). Above transition detune the cavity below resonance.
6. **Generator current**: $i_g=i_o+i_i\sin\phi_s$; beam rf image current can approach twice the dc current for short bunches (p. 161-162).
7. **Transient beam loading scaling**: $\Delta V\propto N\,dq\,R_{sh}/Q$. To raise bunch charge by a factor $k$ without new feedback, reduce $NR_{sh}/Q$ by $k$ (fewer cavities, lower R/Q, higher voltage each) (p. 171).
8. **Amplifier sizing at the Robinson limit without fast feedback**: amplifier power = 2 × beam power per cavity (p. 171-172).
9. **Hardt NMI threshold scaling** (from Eq. 14.9): $\hat c\propto N_b^2 S^{-5/2}\dot\gamma^{-7/6}$; threshold area $S_{\rm th}\propto N_b^{4/5}\dot\gamma^{-7/15}$. Five times the bunch charge needs 3.6 times the bunch area, or 15.8 times faster crossing (p. 152).
10. **Gamma-t jump design** (p. 174, 177): jump rate at least 10 times the ramp $\dot\gamma$ (chosen 17 times: $\Delta\gamma_t=2$ in 0.5 ms). Use first-order local dispersion inserts: quad triplets with $\pi$ phase advance between quads, outer quads in the arc and a double-strength quad in the dispersion-free straight, each triplet optically closed, so $\Delta D_{max}\approx1$ m; split the jump over independent triplets (8 × 0.25).
11. **Pulsed quad engineering** (p. 177-186): keep the field volume small to keep voltage low; check skin depth of coil wire at the pulse frequency (about 0.09 in for Cu at 1 kHz); express every eddy loss as a parallel resistance and check the circuit Q (needs about 10 or more for a resonant pulse-forming circuit); use thin, high-resistivity (Inconel 718, 0.025 in) beam pipe; laminations about 0.3 mm (2 skin depths) at 1 kHz.
12. **Space-charge tune shift estimate**: Laslett formulas (14.1)-(14.2) with coefficients for an elliptical chamber and parallel-plate poles; the quadrupole coherent mode shift $2[\nu-\frac34|\Delta\nu_{\rm incoh}|]$ decides proximity to half-integer and third-order stop bands (p. 148-149).

## Relevance to the Booster replacement design

Requirements from `master_prompt.txt`:

1. **Circumference 474.2 m.** This source confirms the 1:7 circumference ratio to the MI (3319.419 m / 7 = 474.2 m) (p. 144, p. 159) and the MI harmonic 588 = 7 × 84, so a 474.2 m ring at h = 84 runs at about 53 MHz at 8 GeV and transfers bucket-to-bucket into stationary MI buckets (p. 153, p. 159). Six batches fill 504 of 588 MI buckets (p. 159).
2. **Magnet fields < 1.4 T.** Not addressed for main magnets (the MI magnets are not modified, p. 146). The pulsed quad (0.85 T integrated, 2.2 T/m, 15.2 in) is an example of a fast pulsed magnet with eddy-current analysis that would be useful for any fast trim or $\gamma_t$-adjust quads (p. 177-186).
3. **Stable TWISS.** Nothing directly. The $\gamma_t$-jump triplets show how to change $\alpha_c$ locally while keeping the dispersion perturbation inside the insert ($\pi$ phase spacing) (p. 174).
4. **Component spacing.** Table 16.1 shows the cost of retrofitting: 15 of 24 locations needed moving monitors, sextupoles, kickers (by 1 m), BPMs (by 1 in), or a quad by 40 in (p. 175). Lesson: reserve slots for correctors, pickups and pulsed elements in the original lattice. MI rf has space for 2 extra cavities (p. 170).
5. **0.8 to 8 GeV.** The MI side of the 8 GeV interface: MI transverse acceptance 40π mm mrad normalized at 8 GeV (p. 11, Ch. 1); MI longitudinal acceptance 0.5 eVs spec, about 0.4 eVs in practice (p. 154); injected bunches assumed ≤ 0.2 eV-s (95%) (p. 159); PD bunch extracted from a 90 kV, 0.78 eVs bucket into a 1 MV MI bucket (p. 153); about $3\times10^{11}$ per bunch, $2.5\times10^{13}$ per batch (p. 159). Note: the MI rf tuning range (52.8-53.1 MHz) is only for $\beta$ from 8 GeV upward; the 0.8-8 GeV ring needs a much wider frequency sweep, so the MI cavity/tuner designs do not transfer directly (Note (not in source)).
6. **No transition crossing.** This is the main transferable physics. The source states that because the PD synchrotron does not cross transition, its bunches can be far brighter (just over 0.1 eVs) than MI bunches above transition, which are limited by NMI (p. 155). It quantifies what crossing transition costs: at $5\times$ intensity the bunch area must exceed 0.29 eV-s (Hardt) or crossing must be 15.8 times faster (p. 152); without a jump, 0.35-0.40 eVs bunches lose 0.7-1.9% (Table 14.1, p. 156); transition crossing induces a second tail from nonadiabatic motion and filamentation from shape mismatch (p. 155); the microwave growth rate just after transition peaks at about 88.6 GHz (p. 151); tune shifts and bunching factor show sharp dips at transition (Fig. 14.1, p. 149). If a design crossed transition anyway, a $\gamma_t$-jump of order $\Delta\gamma_t=2$ in 0.5 ms with first-order triplets is the documented cure (p. 174). For the Booster replacement, these numbers support requirement 6 (keep $\gamma<\gamma_t$ throughout, or imaginary $\gamma_t$). Note also that the PD bunches must be diluted before MI transition (p. 153), so very small longitudinal emittance from the 8 GeV ring is not needed by the MI.
7. **RF for 20 Hz.** Transferable formulas: $V\sin\phi_s=\dot E T_{\rm rev}$, bucket area formula with moving-bucket factor, the two Robinson criteria, detuning angle and generator current under heavy beam loading, $\Delta V\propto N\,dq\,R_{sh}/Q$ for choosing cavity number and R/Q, amplifier power = 2 × beam power at the Robinson limit, extra resistive loading for stability margin (p. 159-172). Example hardware numbers: existing MI 53 MHz cavity 240 kV max gap voltage, R/Q 120 Ω, Q 6500, two 150 kW-dissipation tetrodes, about 400 kW rf each (p. 160-166); low-R/Q quarter-wave cavity 350 kV, R/Q 25 Ω, 10 cm gap, 15 cm beam tube, perpendicular-biased garnet tuner (p. 171-172). Cavity lengths are not given in these chapters, so real-estate per MV cannot be taken from here.
8. **Injection straight ≥ 8 m.** Not addressed (MI injection lines only). The large aperture quads at Lambertson locations (83.48 to 102.24 mm) show aperture bottlenecks occur next to septa (p. 146).
9. **Tunnel width.** Not addressed (MI tunnel).
10. **Minimize peak beta.** Not addressed.

Parts that do not apply: everything specific to the MI (120 GeV, 3319 m, $\gamma_t = 21.6$, MI straight-section names and PQ locations, LCW tables, anode supply buildings, NuMI cycle), the 8 GeV linac injection option (p. 154), and the extraction bunch rotation at 120 GeV (p. 157).

## Caveats

- These chapters describe the Main Injector, not the 8 GeV ring.
- Several printed inconsistencies, noted inline: sign of $\Delta\nu_{\rm incoh,x}$ (p. 148); "incoh" label on coherent shifts (p. 149); $\nu_y=24.415$ vs 25.415 (p. 151); 83 MHz vs $n>1750$ (p. 151); $\gamma=8.939$ at 8 GeV (p. 148); $\gamma=7.75$ with $\eta=0.0014$ (p. 161); 4.6 vs 4.7 MV (p. 161); 5.67 vs 5.76 MW (p. 159, 161); $i_o\equiv R_c/V_g$ inverted (p. 162); 5.1 A vs 5.83 A gap current (p. 162); "39.6 A in each tube" vs 19.90 A (p. 164); conduction angle ±0.22π rad vs ±0.22 $T_{rf}$ (p. 163); NMI threshold $\propto\varepsilon^{-3}$ (p. 155) vs $S^{-5/2}$ in Eq. 14.9 (p. 152); $\gamma_t$ implied 20.9 (p. 159) vs 21.6 (p. 174); count of "ok" PQ locations (p. 174-175); prefactor in $P_{\rm end}$ (p. 185); figure reference "16.3.2" means Fig. 16.9 (p. 188); Table 14.1 caption says "survival" but lists loss (p. 156).
- The RF analysis of Sec. 15.1-15.7 is done for 240 GeV/s and a 1.867 s cycle, while the upgrade goal needs 305 GeV/s (p. 146); Sec. 15.8 shows 300 GeV/s is at the stability limit with 22 cavities.
- NMI was not included in the Table 14.1 tracking (p. 156); the Hardt estimate is approximate (p. 155). Controlled blowup of PD bunches before transition was not modeled (p. 153).
- The $\gamma_t$-jump lattice details (quad strengths, polarities, beta and dispersion at the quads, $\alpha_c$ change vs current) are not in this document; they are in Ref. [1] of Ch. 16.
- Figure values marked "read from figure, approx." are from page images with limited resolution; the power-supply schematic (Fig. 16.8) has some blurred component values (the 150 mF capacitor in particular).
- Ch. 1 page (p. 11) is cited once for the MI transverse acceptance; it lies outside the assigned page range.

## References cited in the source

Chapter 13:
- [1] "Fermilab Main Injector Technical Design Handbook," Fermilab (1994).
- [2] W. Chou, "Intensity Limitations in Fermilab Main Injector," PAC 97 Proceedings, pp. 991-993; also see FERMILAB-Conf-97/199.

Chapter 14:
- [1] L.J. Laslett, Proceedings of 1963 summer Study on Storage Rings, BEL-Report 7534, p. 324.
- [2] F. Sacherer, Transverse Space Charge Effect in Circular Accelerators, Lawrence Rad. Lab. UCRL-18454 (PhD Thesis, University of California, 1968).
- [3] E. Keil and W. Schnell, CERN Report TH-RF/69-48 (1969); V.K. Neil and A.M. Sessler, Rev. Sci. Instr. 36, 429 (1965).
- [4] B. Zotter and F. Sacherer, Transverse Instabilities of Relativistic Particle Beams in Accelerators and Storage Rings, Proceedings of the First Course of the International School of Particle Accelerators of 'Ettore Majorana' Centre for Scientific Culture, Erice 10-22 November 1976, p. 175.
- [5] W. Hardt, Gamma-Transition-Jump Scheme of the CPS, Proc. 9th Int. Conf. High Energy Accel., SLAC, Stanford, 1974, p.434.
- [6] "Transition Crossing Instabilities", in Proceedings of the Fermilab III Instabilities Workshop, Eds. S. Peggs and M. Harvey, Fermilab, 1990.
- [7] M. Martens and K. Y. Ng, Impedance and Instability Threshold Estimates in the Main Injector, Fermilab Report TM-1880, 1994, (MI Note MI-0103, 1994).
- [8] "Impedances and Instabilities", Sec. 2.9, The Fermilab Main Injector Technical Handbook, 1994.

Chapter 15:
- [1] D. Boussard, Theoretical Aspects of the Behavior of Beams in Accelerators and Storage Rings, CERN 77-13, (1977).
- [2] K.W. Robinson, Cambridge Electron Accel. Report CEAL-1010, (1964) et. seq.

Chapter 16:
- [1] W. Chou, et al. "Design of a Gamma-t Jump System for Fermilab Main Injector," PAC 1997 Proceedings, pp. 994-996.
- [2] B. Brown, Beams Division, Fermilab, private communication.
- [4] J.R. Leibfritz, "FNAL Main Injector Gamma-t Jump System Beamtube Design," PAC 1997 Proceedings, p. 3601.
