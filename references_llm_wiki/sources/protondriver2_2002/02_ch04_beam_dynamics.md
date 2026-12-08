---
title: Proton Driver Study II (Part 1)
authors: Edited by G.W. Foster, W. Chou, and E. Malamud for the Proton Driver Study II Group. Chapter 4 authors - Sec. 4.1 J. Holmes, K.Y. Ng (underlined, i.e. main author), C. Prior; Sec. 4.2 James MacLachlan
year: 2002 (May 2002)
identifier: FERMILAB-TM-2169
source_file: references/ProtonDriver2_2002.pdf
pages: 43-54
part: Part A (8 GeV synchrotron-based Proton Driver), Chapter 4 Beam Dynamics (4.1 Space charge and beam stability, 4.2 Longitudinal dynamics, references)
type: design report
topics: [space-charge, instabilities, rf-acceleration, transition-energy, beam-parameters, rcs, proton-driver, injection]
---

# Proton Driver Study II, Part A, Chapter 4: Beam Dynamics

Page offset: in Chapter 4, PDF page = printed page "4-n" + 42 (printed 4-1 is PDF p. 43, printed 4-12 is PDF p. 54). All page references below are PDF page numbers. Front matter (title, authors, table of contents) is on PDF p. 1-6.

Companion page for Chapter 5 (technical systems: RF, magnets, power supplies, vacuum, controls): `03_ch05_technical_systems.md`.

## Summary

This chapter covers the beam dynamics of the PD2 8 GeV rapid cycling synchrotron, which has the same circumference as the present Fermilab Booster (474.2 m, mean radius 75.471 m) and runs at 15 Hz from 600 MeV to 8 GeV with $2.5\times10^{13}$ protons per cycle (p. 51). The lattice stays below transition for the whole cycle: $\gamma_t = 13.82$, so the slip factor goes from $-0.3668$ at injection to $-0.0058$ at extraction (p. 48). Bare tunes are $\nu_x = 11.7$, $\nu_y = 7.34$ (p. 44). The maximum incoherent space-charge tune shifts are $-0.140$ (x) and $-0.234$ (y), with self-field terms dominating (p. 44); a painting simulation gives a tune footprint of spread $\Delta\nu_y \sim 0.15$, $\Delta\nu_x \sim 0.10$ and about 5% of particles outside $30\pi$ mm mrad normalized (p. 46). Longitudinal microwave instability is not expected; transverse microwave limits are 0.31 to 1.20 M$\Omega$/m, well above the resistive-wall impedance (p. 47-48). The resistive-wall transverse coupled-bunch instability has a growth time of 3.30 ms (1660 turns) at injection and may need octupoles or a damper (p. 49). Longitudinal simulations of three ramp shapes (pure 15 Hz sine and two with a 12.5% second harmonic) give peak $\dot p$ of 361.4, 329.9 and 278.8 GeV/c/s, peak rf voltages up to 1.05 MV from 20 modified Booster cavities, and losses of 0 to 0.6% (p. 51-52). Twenty cavities are marginal for a pure sine ramp; 22 cavities would allow it (p. 51).

## Key numbers

| Quantity | Value | Units | Context | Page |
|---|---|---|---|---|
| Ring circumference | 474.2 | m | same as present Booster | p. 51 (via $R_{eq}$), p. 55 |
| Mean radius of equilibrium orbit $R_{eq}$ | 75.471 | m | Table 4.1 | p. 51 |
| Injection kinetic energy | 600 | MeV | $\gamma = 1.640$ | p. 43, p. 51 |
| Extraction kinetic energy | 8 | GeV | | p. 51 |
| Cycle repetition rate | 15 | Hz | | p. 51 |
| Beam intensity | $2.5\times10^{13}$ | p/cycle | | p. 51 |
| Bunch intensity | $3\times10^{11}$ | p/bunch | | p. 51 |
| Harmonic number $h$ | 84 | | | p. 51 |
| Populated buckets at extraction | 81 | | Table 4.1 (Table 5.1.1 says 82, p. 55) | p. 51 |
| RF frequency | 42 - 53 | MHz | | p. 51 |
| Maximum rf voltage $\hat V_{rf}$ | 1.05 | MV | all ramp variants limited to this | p. 51 |
| Number of rf cavities | 20 | | modified Booster cavities; 22 for a pure sine ramp | p. 51 |
| 95% normalized longitudinal emittance at extraction (spec) | 0.2 | eVs | Table 4.1 | p. 51 |
| rms bunch length at extraction | 1 | ns | Table 4.1 | p. 51 |
| Energy spread at injection | $\pm0.25$ | MeV | | p. 51 |
| Momentum compaction $\alpha_0$ | $5.251\times10^{-3}$ | | | p. 51 |
| Second-order path length coefficient $\alpha_1$ | $-8.46\times10^{-3}$ | | coefficient of $(\Delta p)^2$ in path length | p. 51 |
| Transition gamma $\gamma_t$ | 13.82 | | real; ring always below transition | p. 48 |
| Slip factor $\eta$ | $-0.3668$ (inj.) to $-0.0058$ (ext.) | | | p. 48 |
| Geometric factor for space charge $g$ | 2.05 | | | p. 51 |
| Broadband $Z_\parallel/n$ (estimate) | 2 | $\Omega$ | | p. 51 |
| Momentum acceptance | $\pm1$ | % | | p. 51 |
| Bare tunes $\nu_{x0}$, $\nu_{y0}$ | 11.7, 7.34 | | | p. 44 |
| Max incoherent tune shift x | $-0.140$ ($=-0.153$ self $+0.013$ image) | | | p. 44 |
| Max incoherent tune shift y | $-0.234$ ($=-0.216$ self $-0.018$ image) | | | p. 44 |
| 95% normalized transverse emittance | $40\times10^{-6}\,\pi$ m (40$\pi$ mm mrad) | | used for beam radii | p. 43 |
| Vacuum chamber (Laslett model) | $2h = 4$ in, $2w = 6$ in | in | rectangular | p. 43 |
| Magnet pole gap (Laslett model) | $2g = 4$ in, fraction of ring $\mathcal F = 0.5$ | | | p. 43 |
| Longitudinal bunch area (tune shift calc.) | 0.05 (after inj.) to 0.15 (ext.) | eV-s | assumed linear | p. 43 |
| Beam pipe material in magnets | Inconel, $\rho = 1.29\times10^{-6}$ | $\Omega$ m | | p. 47 |
| Longitudinal resistive-wall impedance at $f_0$ | 2.5 | $\Omega$ | real or imaginary part | p. 47 |
| Transverse microwave limit, vertical | 0.31 to 0.73 | M$\Omega$/m | injection to extraction, $F|S|=1$ | p. 48 |
| Transverse microwave limit, horizontal | 0.49 to 1.20 | M$\Omega$/m | injection to extraction | p. 48 |
| Transverse resistive-wall impedance at $f_0$ | 0.07 (y), 0.14 (x) | M$\Omega$/m | | p. 48 |
| Transverse space-charge impedance | $i54$ to $i7.3$ (y), $i70$ to $i7.6$ (x) | M$\Omega$/m | injection to extraction | p. 48 |
| Resistive-wall coupled-bunch growth | 302 s$^{-1}$, 3.30 ms, 1660 turns | | at injection, $\nu_y = 7.34$ | p. 49 |
| Max $\dot p$, pure sine ramp | 361.4 | GeV/c/s | | p. 52 |
| Max $\dot p$, "minimum $\dot p$" ramp | 329.9 | GeV/c/s | 12.5% 2nd harmonic | p. 52 |
| Max $\dot p$, "minimum rf power" ramp | 278.8 | GeV/c/s | 12.5% 2nd harmonic | p. 52 |
| RF accelerating power at $\dot p_{max}$ | 1.4 / 1.3 / 1.1 | MW | sine / min $\dot p$ / min rf power | p. 52 |
| Bunch rotation voltage at extraction | 1 | MV | min $\dot p$ ramp; rms width 0.2 ns | p. 53-54 |
| Voltage for MI matching | about 90 | kV | matches a 0.8 eVs MI bucket at ~1 MV | p. 53 |
| Advertised dynamic aperture | 250$\pi$ | (mm mrad, units as printed: "250 $\pi$") | | p. 53 |

## Content

### 4.1 Space charge and beam stability (J. Holmes, K.Y. Ng, C. Prior) (p. 43-50)

#### 4.1.1 Tune shifts (p. 43-44)

Tunes $\nu_z$, $z = x$ or $y$, are set mainly by the quadrupoles. Finite beam current shifts them through direct space charge and through image forces from the surrounding structure. At relativistic energies the space-charge force is reduced by $\gamma^{-2} = 1-\beta^2$; at the PD2 injection energy of 600 MeV, $\gamma = 1.640$ and the space-charge term dominates (p. 43).

Coherent and incoherent tune shifts for a beam of half width $a_x$, half height $a_y$ and $N_p$ protons (Laslett, ref. [1]) (p. 43):

$$\Delta\nu_{\mathrm{coh},z} = -\frac{N_p r_p R}{\pi \nu_z \gamma \beta^2}\left[\left(\frac{1}{\gamma^2 B_f} + \beta^2\right)\frac{\xi_{1z}}{h^2} + \beta^2\frac{\epsilon_{1z}}{h^2} + \mathcal{F}\beta^2\frac{\epsilon_{2z}}{g^2}\right] \qquad (4.1)$$

$$\Delta\nu_{\mathrm{incoh},z} = -\frac{N_p r_p R}{\pi \nu_z \gamma \beta^2}\left[\left(\frac{1}{\gamma^2 B_f} + \beta^2\right)\frac{\epsilon_{1z}}{h^2} + \beta^2\frac{\epsilon_{1z}}{h^2} + \mathcal{F}\beta^2\frac{\epsilon_{2z}}{g^2} + \frac{2\epsilon_{\mathrm{spch},z}}{\gamma^2 a_y (a_x + a_y) B_f}\right] \qquad (4.2)$$

Symbols (p. 43): $r_p$ classical proton radius; $B_f$ bunching factor; $R$ mean ring radius; $\xi_{1,2z}$ coherent Laslett image coefficients; $\epsilon_{1,2z}$ incoherent Laslett image coefficients; $h$ half height of the vacuum chamber; $g$ half gap of the magnet poles; $\mathcal{F}$ fraction of the ring covered by magnet poles; $\epsilon_{\mathrm{spch},z}$ space-charge coefficient.

Note (not in source): in Eq. (4.1) as printed, the first bracket multiplies $\xi_{1z}/h^2$ and the second term has $\epsilon_{1z}/h^2$; in Eq. (4.2) the first bracket multiplies $\epsilon_{1z}/h^2$. Transcribed as printed (checked against the page image).

Geometry and coefficients used (p. 43):
- Rectangular vacuum chamber, total height $2h = 4$ in, total width $2w = 6$ in: $\xi_{1x} = 0.0887$, $\xi_{1y} = 0.5737$, $\epsilon_{1x} = -\epsilon_{1y} = -0.1617$.
- Magnet pole gaps modelled as two infinite plates separated by $2g = 4$ in, covering $\mathcal{F} = 0.5$ of the ring: $\epsilon_{2x} = \epsilon_{2y} = -\pi^2/24$.
- Multi-turn injection gives a transversely uniform distribution for the self-field term: $\epsilon_{\mathrm{spch},y} = a_y/(a_x+a_y)$, $\epsilon_{\mathrm{spch},x} = a_y^2/[a_x(a_x+a_y)]$.
- The standard rf voltage table was used; it keeps the bucket area fixed in the later part of the ramp, from 20.3 ms into the cycle.
- $B_f$ is computed from the bunch area, assumed to grow linearly from 0.05 eV-s just after injection to 0.15 eV-s at extraction.
- Beam radii from the 95% normalized emittance $\epsilon_{N95\%} = 40\times10^{-6}\,\pi$ m.

The bunching factor drops quickly during adiabatic capture, so the tune shifts reach their maximum "about 8 ms into the cycle" (p. 43-44).

**Figure 4.1** (p. 44): coherent and incoherent tune shifts vs time into cycle (s, 0 to 0.033), left axis tune shift ($-0.25$ to $0.05$), right axis bunching factor (0 to 1.0). Curves: $\Delta\nu_{coh,x}$ (about 0 to +0.003, flat); $\Delta\nu_{coh,y}$ (minimum about $-0.035$ at about 2 ms, back to about 0 by 20 ms); $\Delta\nu_{inc,x}$ (minimum about $-0.14$ at about 2 ms); $\Delta\nu_{inc,y}$ (minimum about $-0.234$ at about 2 ms); dashed $\Delta\nu_{self,x}$ (minimum about $-0.15$) and $\Delta\nu_{self,y}$ (minimum about $-0.215$); all incoherent curves relax to about $-0.01$ to $-0.02$ by 33 ms. Bunching factor (dash-dot, right axis) starts near 0.35, falls to a minimum of about 0.17 around 22 to 28 ms and rises to about 0.23 at 33 ms (all read from figure, approx.).

Note (not in source): the curve minima in Fig. 4.1 sit at about 2 to 3 ms, while the text says the maximum shifts occur "about 8 ms into the cycle". The discrepancy is in the source.

Maximum values (p. 44):

$$\Delta\nu_{\mathrm{incoh},x} = -0.153 + 0.013 = -0.140, \qquad \Delta\nu_{\mathrm{incoh},y} = -0.216 - 0.018 = -0.234 \qquad (4.3)$$

with the first term from the self-force and the second from images. Space charge dominates the incoherent shift. Only coherent tune shifts drive parametric resonances (Sacherer, ref. [2]). The self-force does not shift the dipole coherent tune but does shift the quadrupole coherent mode: the symmetric coherent quadrupole mode is shifted by $2\times\frac34$ of the incoherent dipole shift (p. 44):

$$\nu_{\mathrm{quad}} = 2\left[\nu_{\mathrm{dipole}} - \tfrac{3}{4}|\Delta\nu_{\mathrm{incoh}}|\right]$$

So $2\nu_y$ moves from $2\times7.34$ to $2\times7.16$ and $2\nu_x$ from $2\times11.70$ to $2\times11.61$. With bare tunes $\nu_{y0} = 7.34$, $\nu_{x0} = 11.7$, the equivalent vertical tune passes through stopbands at 7.33, 7.25 and 7.20, and the horizontal one through the stopband at 11.67 (p. 44).

#### 4.1.2 Space charge at injection (p. 44-46)

The code TRACK-2D (Rutherford Laboratory, ref. [3]) with a nonlinear finite-element space-charge solver was used to follow the injected beam in transverse phase space (p. 44).

**Figure 4.2** (p. 45): 12 panels of x-y beam cross sections at the stripping foil after 1, 5, 10, 15, 20, 25, 30, 35, 40, 45 and 51 revolutions with space charge, and a last panel at 51 revolutions with space charge off. Panels have different scales; the foil (rectangle) is the same physical size in each. Axis tick labels are roughly $-20$, 0, 20 horizontally and $-15$ to 15 vertically in the first panel; units not printed, and the tick labels are too blurred to read reliably. The foil rectangle in the first panel spans about x = 20 to 30 and y = $-4$ to 15 in plot units (read from figure, approx.). The injected beamlets are painted into a filled rectangle-like distribution; comparison of the last two panels shows space charge enlarges the beam (p. 46).

A second injection simulation with full transverse space charge (J. Holmes, ref. [4]) used the painting scheme of Sec. 7.1 (p. 46).

**Figure 4.3** (p. 46): tune footprint just after injection, horizontal tune (11.45 to 11.85) vs vertical tune (6.95 to 7.35). The particle cloud is elongated along the diagonal, roughly from (11.55, 7.05) to (11.65, 7.20), centred near (11.60, 7.13), with a few outliers down to $\nu_y \approx 6.98$ and $\nu_x \approx 11.45$ (read from figure, approx.). The blue star marked "Bare Tune" is plotted near (11.73, 7.30) (read from figure, approx.), not exactly at the quoted (11.7, 7.34). Text: tune spreads $\Delta\nu_y \sim 0.15$, $\Delta\nu_x \sim 0.10$, consistent with Fig. 4.1 (p. 46).

**Figure 4.4** (p. 47): percent of beam exceeding a normalized emittance (x axis 0 to 70 mm-mrad). Three curves: vertical only (lowest), horizontal only (middle), horizontal or vertical (highest). Approximate values (read from figure, approx.): at 10 mm mrad, V about 60%, H about 67%, H-or-V about 92%; at 20 mm mrad, V about 28%, H about 33%, H-or-V about 50%; at 30 mm mrad all three about 3 to 8%; at 40 mm mrad all about 0. Text: only about 5% lies outside $30\times10^{-6}\,\pi$ m and a negligible fraction outside $40\times10^{-6}\,\pi$ m (p. 46).

#### 4.1.3 Single bunch instability (p. 46-48)

Keil-Schnell limit for longitudinal microwave instability (ref. [5]) (p. 46):

$$\left|\frac{Z_0^\parallel}{n}\right| < \frac{|\eta| E_0}{e\beta^2 I_{\mathrm{pk}}}\left[\frac{\Delta E}{E_0}\right]^2_{\mathrm{FWHM}} F_\parallel \qquad (4.4)$$

$I_{pk}$ peak current; $\eta$ slip factor; $E_0$ nominal beam energy; $\Delta E$ FWHM energy spread computed for a parabolic distribution; $F_\parallel$ form factor, near 1 for real and inductive impedance, large for capacitive impedance (p. 46-47).

Space-charge impedance of a beam of radius $a$ in a rectangular pipe of half height $h$ and half width $w$ (p. 47):

$$\frac{Z_0^\parallel}{n} = i\frac{Z_0}{2\beta\gamma^2}\left[1 + 2\ln\left(\frac{4h}{\pi a}\tanh\frac{\pi w}{2h}\right)\right] \qquad (4.5)$$

with $Z_0 \approx 377\ \Omega$.

Longitudinal resistive-wall impedance (p. 47):

$$Z_0^\parallel\Big|_{\mathrm{wall}} = [1 - i\,\mathrm{sgn}(\omega)]\frac{\rho R}{h\delta_s}F_\parallel^{\mathrm{wall}} \qquad (4.6)$$

$\delta_s$ (written $\delta_{\rm skin}$ in the text) skin depth for resistivity $\rho$; $F_\parallel^{\rm wall} = 0.92698$ form factor for the rectangular cross section. The beam pipe is Inconel, $\rho = 1.29\times10^{-6}\ \Omega$m. The real or imaginary part is 2.5 $\Omega$ at the revolution frequency. Both space-charge and resistive-wall impedances are well below the Keil-Schnell limit, so the beam should be stable against longitudinal microwave instability (p. 47).

**Figure 4.5** (p. 48): $Z_0^\parallel/n$ ($\Omega$, 0 to 1200) vs time into cycle (s, 0 to 0.033). Keil-Schnell limit rises from 0 to a peak of about 1075 $\Omega$ at about 3 ms, about 800 $\Omega$ at 6 ms, 400 $\Omega$ at 10.5 ms, 200 $\Omega$ at 15 ms, about 50 $\Omega$ at 33 ms. $|Z_0^\parallel/n|_{\rm spch}$ starts at about 330 $\Omega$, about 200 $\Omega$ at 8 ms, about 100 $\Omega$ at 12 ms, about 20 $\Omega$ at 33 ms. The space-charge curve stays below the limit at all times (read from figure, approx.).

Keil-Schnell-like limit for transverse microwave instability (ref. [6]) (p. 47):

$$|Z_1^{x,y}| < \frac{4\nu_{x,y}E_0}{e\beta R I_{\mathrm{pk}}}\left[\frac{\Delta E}{E_0}\right]_{\mathrm{FWHM}}|S_{x,y}|F_{x,y} \qquad (4.7)$$

Effective chromaticity $S_{x,y} = \xi_{x,y} + (\hat n - [\nu_{x,y}])\eta$, with $\xi_{x,y}$ the chromaticity, $\hat n = n + \nu^I_{x,y}$, $n$ a revolution harmonic, $\nu^I_{x,y}$ and $[\nu_{x,y}]$ the integer and fractional parts of the tune. Instability only for slow waves, $\hat n > [\nu_{x,y}]$. $F_{x,y}$ depends on the transverse distribution: about 1 for resistive impedance, large for space-charge impedance (p. 47-48).

Coasting-beam theory applies only for perturbation wavelengths much shorter than twice the bunch length. After adiabatic capture the half bunch length is $\hat\tau \lesssim 5$ ns, so the frequency must exceed 50 MHz, i.e. $n \gtrsim 100$. The slip factor goes from $-0.3668$ at injection to $-0.0058$ at extraction (using $\gamma_t = 13.82$). Chromaticities will be negative in both planes, so $S_{x,y}$ will not vanish. At injection $S_{x,y} \approx 30$, dominated by the slip-factor part; near the end of the ramp $S$ can be dominated by chromaticity for perturbations as short as the bunch. $S$ should not be expected to help much. With $F_{x,y}|S_{x,y}| = 1$: $|Z_1^y| < 0.31$ to $0.73$ M$\Omega$/m and $|Z_1^x| < 0.49$ to $1.20$ M$\Omega$/m from injection to extraction (p. 48).

Note (not in source): sign convention. $\eta = -0.3668$ at 600 MeV and $-0.0058$ at 8 GeV with $\gamma_t = 13.82$ correspond to $\eta = 1/\gamma_t^2 - 1/\gamma^2$ ($1/\gamma^2 = 0.3720$ at 600 MeV, $0.01102$ at 8 GeV), i.e. $\eta < 0$ below transition. $\gamma_t$ is real.

Transverse resistive-wall impedance (p. 48):

$$Z_1^{x,y}\Big|_{\mathrm{wall}} = \frac{2c}{h^2\omega}Z_0^\parallel\Big|_{\mathrm{wall}}\frac{F^{\mathrm{wall}}_{x,y}}{F^{\mathrm{wall}}_x} \qquad (4.8)$$

Note (not in source): the denominator is printed as $F_x^{\rm wall}$; it may be meant as $F_\parallel^{\rm wall}$. Transcribed as printed.

Form factors $F_x^{\rm wall} = 0.40825$, $F_y^{\rm wall} = 0.81979$, giving $|Z_1^y| = 0.07$ M$\Omega$/m and $|Z_1^x| = 0.14$ M$\Omega$/m at the revolution frequency, small compared with Eq. (4.7). Space-charge contributions: $Z_1^y = i54$ to $i7.3$ M$\Omega$/m, $Z_1^x = i70$ to $i7.6$ M$\Omega$/m from injection to extraction, much larger than the limits, but a reactive impedance does not cause instability if the resistive part is controlled (p. 48).

**Figure 4.6** (p. 49): $Z_1^{x,y}$ (M$\Omega$, log, 0.1 to 100) vs time into cycle (0 to 0.033 s). $|Z_1^x|_{\rm spch}$ (dashed) starts about 60, $|Z_1^y|_{\rm spch}$ (solid) about 52, both fall to about 10 at 20 ms and about 7 at 30 ms, with a slight rise at the end. Stability limits with $|FS_{x,y}| = 1$: vertical (solid) rises from about 0.31 to 0.73, horizontal (dashed) from about 0.5 to 1.2 (read from figure, approx.; end values match the text).

#### 4.1.4 Coupled-bunch instability (p. 49-50)

Resistive-wall transverse coupled-bunch growth rate (p. 49):

$$\frac{1}{\tau_\mu^{x,y}} \approx \frac{eMI_bc}{4\pi\nu_{x,y}E_0}\,\mathcal{R}e\,Z_1^{x,y}(\nu^c_{x,y}\omega_0)\,F \qquad (4.9)$$

$M$ number of bunches, $I_b$ bunch current (Note (not in source): $M$ and $I_b$ are not defined in the text; this reading is mine), $F \sim 0.811$ for sinusoidal modes. Worst at injection. For $\nu_y = 7.34$, $[\nu_y] = 0.34$, $\nu^c_{x,y} = [\nu_{x,y}] - 1 = -0.66$, $\mathcal{R}e\,Z_1^{x,y}(\nu^c_y\omega_0) = -0.088$ M$\Omega$/m. Growth rate 302 s$^{-1}$, growth time 3.30 ms or 1660 turns. Chromaticity damping is weak because $|\eta| = 0.3668$ at injection: with $\xi_y = -20$ and full bunch length $\tau_L = 10$ ns, $\omega_\xi\tau_L/\pi = 2f_0\xi_y\tau_L/|\eta| = 0.55$ and the form factor is reduced by only about 5%. Octupoles and/or a mode damper may be needed (p. 49).

Coupled-bunch instabilities from rf cavity higher-order modes behave differently: the resonances have fixed frequencies while the revolution frequency changes fast, so each coupled mode is driven only briefly and there is no growth early in the cycle. For driving frequency $f_r = \omega_r/(2\pi)$, resonant harmonic $n_r = f_r/(\beta f_\infty)$ with $f_\infty = c/(2\pi R)$; drift rate $\dot\beta n_r f_\infty$. Time to drift through the HWHM of a resonance with quality factor $Q$ (p. 49):

$$\Delta t = \frac{2\beta}{\dot\beta Q} = \frac{2\gamma^3\beta^2}{Q\dot\gamma} \qquad (4.10)$$

Any coupled-bunch growth time $\gtrsim \Delta t$ cannot develop (p. 50).

**Figure 4.7** (p. 50): drift time (ms, log 0.01 to ~20) vs time into cycle (0 to 0.033 s) for $Q = 5000$. Starts near 0.3 ms at $t = 0$, drops to a minimum of about 0.02 ms at about 4 ms, then rises: about 0.05 ms at 9 ms, 0.1 ms at 12 ms, 0.5 ms at 21 ms, 1 ms at 25 ms, 5 ms at about 31.5 ms and above 10 ms at 33 ms (read from figure, approx.). Instabilities late in the cycle behave like those in the present Booster but with faster growth; at those energies growth rates are smaller. At high driving frequency the form factor falls as the bunch lengthens: $F \sim e^{-(\omega_r\sigma_\tau)^2}$ for a Gaussian bunch of rms length $\sigma_\tau$ (p. 50).

### 4.2 Longitudinal dynamics (James MacLachlan) (p. 50-54)

The rf and longitudinal dynamics follow the Phase I, Stage 1 description of the PD1 study (FERMILAB-TM-2136, Ch. 5); few specific parameters carry over because of the smaller ring and new lattice. As in PD1: modified Booster cavities and a 15 Hz sinusoidal magnet ramp with a second harmonic. An inductive insert for space-charge compensation is "attractive but less crucial" (p. 50).

**Table 4.1** 8 GeV Proton Driver specifications important for the rf design (p. 51):

| Symbol | Quantity | Value | Units |
|---|---|---|---|
| $E_{inj}$ | injection kinetic energy | 600 | MeV |
| | beam intensity | $2.5\times10^{13}$ | p/cycle |
| | cycle repetition rate | 15 | Hz |
| $E_{ext}$ | extraction kinetic energy | 8 | GeV |
| $R_{eq}$ | mean radius of equilibrium orbit | 75.471 | m |
| $f_{rf}$ | accelerating cavity frequency | 42 - 53 | MHz |
| $h$ | harmonic number | 84 | |
| | number of populated buckets (at extraction) | 81 | |
| $\hat V_{rf}$ | maximum rf voltage | 1.05 | MV |
| | number of rf cavities | 20 | |
| $\varepsilon_\ell$ | 95% norm. longitudinal emittance (at extraction) | 0.2 | eVs |
| | bunch intensity | $3\times10^{11}$ | |
| | rms bunch length (at extraction) | 1 | ns |
| $\Delta E_{inj}$ | energy spread at injection | $\pm0.25$ | MeV |
| $\alpha_\circ$ | momentum compaction | $5.251\times10^{-3}$ | |
| $\alpha_1$ | coefficient of $(\Delta p)^2$ in path length | $-8.46\times10^{-3}$ | |
| $g$ | geometric factor for space charge | 2.05 | |
| $Z_\parallel/n$ | high frequency broadband longitudinal impedance (estimate) | 2 | Ohm |
| | momentum acceptance | $\pm1\%$ | |

Note (not in source): $1/\gamma_t^2$ with $\gamma_t = 13.82$ is $5.236\times10^{-3}$; $\alpha_0 = 5.251\times10^{-3}$ corresponds to $\gamma_t = 13.80$. The two values agree to 0.3%. $2\pi R_{eq} = 474.20$ m.

PD2 is a high-intensity injector ("super booster") for the MI, so modified Booster cavities are less of a limitation than in PD1. A pure sinusoidal ramp is a cost-saving option if the cavity count rises from 20 to 22. Inductive inserts are not needed for low losses (p. 51).

Three ramps were evaluated for loss and emittance growth (p. 51):
1. pure sinusoidal ramp, as in the present Booster;
2. "minimum $\dot p$ ramp": 12.5% second harmonic phased to minimize $\dot p$ early in the cycle (partly postpones the peak);
3. "minimum rf power" ramp: 12.5% second harmonic, higher slope early in the cycle (where the voltage is limited by tuner performance) but lower maximum rf power.

In all cases the maximum rf voltage was limited to 1.05 MV. Twenty modified Booster cavities are expected to reach it, but their current capability is marginal for a pure sine ramp. More cavities are desirable for reliable operation (p. 51).

Capture is common to all three ramps and was optimized with perfectly conducting wall space charge and no other longitudinal impedance; since real $Z_\parallel$ usually has an inductive part, this is probably the worst case for capture. A very small reduction of rf voltage in the first 5 ms produces significant losses, so the specified voltage has little or no safety margin. Margin could come cheaply from an inductive insert, if shown benign, or from extra cavity gradient; otherwise another pair of cavities would be prudent (p. 51).

**Figure 4.8** (p. 52): $\dot p$ (GeV/c/s, 0 to 400) vs time (s, 0 to 0.040). Pure sine (blue): symmetric arch, peak 361 at about 16.5 ms, ends at about 33.5 ms. Minimum $\dot p$ (red): about 200 at 10 ms, peak about 330 at about 25 ms, ends at about 37.5 ms. Minimum rf power (green): about 250 at 10 ms, flat top about 279 from about 14 to 25 ms, ends at about 37.5 ms. All start at 0 at $t = 0$ (a short spike to about 75 at $t\approx0$ on the red curve) (read from figure, approx.).

**Table 4.2** Performance on variant ramps (p. 52):

| Ramp type | sine ramp | minimum $\dot p$ | min. rf power |
|---|---|---|---|
| max. rate of momentum change [GeV/c/s] | 361.4 | 329.9 | 278.8 |
| accelerating voltage at $\dot p_{max}$ [MV] | 0.93 | 0.78 | 0.99 |
| synchronous phase at $\dot p_{max}$ [deg] | 38 | 42 | 26 |
| rf accelerating power at $\dot p_{max}$ [MW] | 1.4 | 1.3 | 1.1 |
| 95% longitudinal emittance at extraction [eVs] | 0.07 | 0.10 | 0.08 |
| rms longitudinal emittance at extraction [eVs] | 0.0078 | 0.0077 | 0.0107 |
| loss (all below 1.2 GeV) | < 0.1 % | 0.0 | 0.6 % |
| loss with inductive insert | 0.0 % | 0.0 % | 0.0 % |

Note (not in source): consistency check. Energy gain per turn is $e V\sin\phi_s = v\,\dot p\,T_{rev} = \dot p\,C$; with $\dot p$ in eV/c per second this is $\dot p \times (C/c)$ in eV, independent of $\beta$. $C/c = 474.2/2.998\times10^8 = 1.582\ \mu$s. Sine: $361.4\times1.582 = 572$ kV $= 0.93\sin38^\circ = 0.573$ MV. Min $\dot p$: $329.9\times1.582 = 522$ kV $= 0.78\sin42^\circ = 0.522$ MV. Min rf power: $278.8\times1.582 = 441$ kV $= 0.99\sin26^\circ = 0.434$ MV. For a pure 15 Hz sine from $p = 1.219$ to $8.889$ GeV/c, $\dot p_{max} = 2\pi\cdot15\cdot(8.889-1.219)/2 = 361.4$ GeV/c/s, matching the table.

Discussion of the results (p. 52): the losses and emittances would all be acceptable if achieved, but the modelling is too idealized to support that. The minimum rf power ramp tends to more loss because of its faster early ramp. A detailed tradeoff on rf power and the frequency at which peak power is needed might change the choice; postponing the high slope may help because tuners perform better at higher frequency. rms and 95% extraction emittances do not correlate closely; rms values are more reliable because 95% values are affected by scraping and are less precisely evaluated. All 95% values have better than 10% precision and exceed the Table 4.1 specification (p. 52).

Note (not in source): the 95% values in Table 4.2 (0.07 to 0.10 eVs) are below the 0.2 eVs listed in Table 4.1; "exceed the specification" presumably means "meet/are better than". Ambiguous in the source.

Instabilities (p. 53): PD1 considerations remain relevant, but the design beam current is 25% higher because of the smaller circumference, although the proton number is 17% lower. Controlling longitudinal coupled-bunch instability needs higher-order mode suppression in the cavities and at least some active damping.

#### 4.2.1 Extraction and bunch rotation (p. 53-54)

Longitudinal matching to the MI is practically the same as the present Booster-MI transfer: about 90 kV in the PD matches a 0.8 eVs bucket made by about 1 MV in the MI. This bucket cannot be reduced much and still give control and acceptable bucket shape (p. 53).

Bunch rotation is less important than in PD1: the PD2 momentum acceptance is only 40% of the original, so path-length dependence on momentum is less serious (accounted for to first order in $\Delta p/p$). With an advertised dynamic aperture of 250$\pi$, path-length dependence on betatron amplitude may be significant; this was not modelled in either study. Rotation is less needed without a neutrino factory or muon storage ring, though neutrino users could use tighter timing (p. 53).

**Figure 4.9** (p. 54): phase-space distribution after rotation with 1 MV of rf at the end of the minimum $\dot p$ ramp. Horizontal axis $\theta$ in $h=1$ degrees ($-2$ to 2; the full axis is just under 19 ns); vertical axis $E - E_0$ in MeV ($-110$ to 110). Bucket contour area 2.33 eV-s (printed "2.33E+00 eVs"); bucket half-width about $\pm1.6^\circ$ and height about +115 / $-108$ MeV (read from figure, approx.). The bunch is a narrow vertical C-shaped band at $\theta \approx 0$, width about $\pm0.1^\circ$, energy from about $-50$ to +60 MeV (read from figure, approx.). Momentum spread about $\pm0.8\%$ (caption). The C shape (instead of S) and the up-down bucket asymmetry show the nonlinearity of the rotation (p. 53).

**Figure 4.10** (p. 54): bunch length profile vs $h=1$ phase (degrees, $-0.2$ to 0.2; the axis corresponds to 1.9 ns), counts per bin (50 bins). Printed statistics: $N = 43814$, $\langle\theta\rangle = 7.889\times10^{-3}$ deg, $\theta_{RMS} = 4.130\times10^{-2}$ deg. Peak about 3450 counts at about +0.02 deg; tails to about $\pm0.12$ deg (read from figure, approx.). Text: rms bunch width only 0.2 ns, with reasonable symmetry (p. 53).

Note (not in source): $0.0413^\circ/360^\circ\times1.58\ \mu$s (revolution period at 8 GeV) $= 0.18$ ns, consistent with the quoted 0.2 ns.

## Design recipes and rules

1. Tune shift budget (p. 43-44): evaluate Eqs. (4.1)-(4.2) along the whole ramp, with the bunching factor from the actual rf program. The maximum occurs shortly after capture when $B_f$ is smallest at low energy. For PD2 parameters (600 MeV, $2.5\times10^{13}$, $40\pi$ mm mrad 95% normalized, 4 in x 6 in chamber) the result is $\Delta\nu_{inc} \approx -0.14$ (x) and $-0.23$ (y).
2. Choose bare tunes so that the coherent quadrupole mode $2[\nu - \frac34|\Delta\nu_{inc}|]$ and the incoherent footprint avoid strong stopbands; PD2 bare tunes 11.7 / 7.34 cross stopbands at 7.33, 7.25, 7.20 (y) and 11.67 (x) (p. 44).
3. Microwave stability (p. 46-48): check $|Z_\parallel/n|$ against Eq. (4.4) and $|Z_1|$ against Eq. (4.7) at every time in the cycle. The longitudinal limit is lowest late in the cycle, where $|\eta|$ is smallest (Fig. 4.5).
4. A transition-free ring has large $|\eta|$ at injection ($-0.37$ here), which makes chromaticity ineffective for Landau-type damping of head-tail/coupled-bunch modes at injection; plan octupoles or a transverse damper (p. 49).
5. HOM-driven coupled-bunch modes in a fast-ramping ring: compare growth time with the drift time of Eq. (4.10); the shortest drift time (about 0.02 ms for $Q=5000$) occurs at a few ms into the cycle (p. 49-50).
6. RF voltage requirement from the ramp: $V\sin\phi_s = C\dot p$ (see Note under Table 4.2). A 12.5% second harmonic reduces peak $\dot p$ from 361.4 to 278.8 GeV/c/s (minimum rf power phasing) at the cost of about 4 to 5 ms more acceleration time (Fig. 4.8) (p. 51-52).
7. Keep rf voltage margin during capture: losses are sensitive to voltage in the first 5 ms (p. 51).

## Relevance to the Booster replacement design

Requirements refer to `master_prompt.txt`.

1. Circumference 474.2 m: PD2 has exactly this circumference ($R_{eq} = 75.471$ m, h = 84) (p. 51). The beam dynamics numbers here apply directly to a ring of this size.
2. Peak dipole field < 1.4 T: not covered in this chapter (see `03_ch05_technical_systems.md`; PD2 uses 1.5 T).
3. Stable Twiss: this chapter gives the working point $\nu_x = 11.7$, $\nu_y = 7.34$ and identifies nearby stopbands (p. 44); chromaticities are negative in both planes (p. 48). The lattice itself is in Chapter 3 (not in this page).
5. 0.8 to 8 GeV: PD2 injects at 600 MeV. Space-charge tune shifts scale as $1/(\beta^2\gamma^3)$ for the self-field term. Note (not in source): $\beta^2\gamma^3$ is 2.767 at 600 MeV and 4.506 at 800 MeV, so at the same intensity, normalized emittance and bunching factor the self-field shift at 0.8 GeV would be about 0.61 of the PD2 value (about $-0.13$ in y instead of $-0.216$). For 0.8 GeV injection with $\gamma_t = 13.82$: $\eta = -0.286$.
6. No transition crossing: PD2 has real $\gamma_t = 13.82$, above the 8 GeV extraction $\gamma = 9.53$, so the beam stays below transition; $\eta$ from $-0.3668$ to $-0.0058$ (p. 48). Consequence noted in the source: $|\eta|$ is small at extraction (longitudinal microwave limit falls late in the cycle, Fig. 4.5) and large at injection (chromaticity cannot damp the coupled-bunch mode) (p. 48-49). Second-order compaction $\alpha_1 = -8.46\times10^{-3}$ (p. 51).
7. RF real estate for at least 20 Hz: PD2 at 15 Hz needs up to 1.05 MV from 20 modified Booster cavities (22 for a pure sine ramp) (p. 51). Note (not in source): for a pure sine ramp at 20 Hz from 0.8 GeV ($p = 1.463$ GeV/c) to 8 GeV ($p = 8.889$ GeV/c), $\dot p_{max} = 2\pi\cdot20\cdot3.713 = 466.6$ GeV/c/s and $V\sin\phi_s = 466.6\times1.582 = 738$ kV per turn, 1.29 times the PD2 sine-ramp value of 572 kV; with the same voltage per cavity this would scale the cavity count by about 1.3 (about 26 to 29 cavities). This is my extrapolation.
8. Injection straight: Fig. 4.2-4.4 give the painted distribution and resulting tunes; the injection hardware is in Chapter 7 (not in this page).
10. Peak beta: not covered here; the space-charge tune shift depends on beam size through $a_x, a_y$ (Eq. 4.2), so lower beta increases the self-field shift for fixed emittance. Note (not in source): this is a property of Eq. (4.2), not a statement in the source.
- Apertures and emittances: 95% normalized emittance $40\pi$ mm mrad, momentum acceptance $\pm1\%$, vacuum chamber 4 in x 6 in, Inconel pipe in magnets, dynamic aperture 250$\pi$ (p. 43, 47, 51, 53).

Not applicable: the MI-matching and bunch-rotation numbers (p. 53-54) depend on the downstream MI and are only indirectly relevant.

## Caveats

- Section 4.2 is explicitly an addendum to PD1 (FERMILAB-TM-2136) Ch. 5; much detail is only in PD1 (p. 50).
- The text says the tune shifts peak about 8 ms into the cycle; Fig. 4.1 shows minima near 2 to 3 ms (p. 43-44).
- The bare tune marker in Fig. 4.3 sits near (11.73, 7.30), not at the quoted (11.7, 7.34) (p. 46).
- Number of populated buckets: 81 (Table 4.1, p. 51) vs 82 (Table 5.1.1, p. 55).
- The statement that 95% emittances "exceed the Table 4.1 specification" is ambiguous, since 0.07 to 0.10 eVs is below 0.2 eVs (p. 52).
- Longitudinal simulations assume perfectly conducting wall space charge only; the author calls the modelling "too idealized" to rely on the quoted losses (p. 51-52).
- Fig. 4.2 axis labels are blurred and have no units.
- In Eq. (4.9), $M$ and $I_b$ are not defined in the text. In Eq. (4.8), the denominator form factor is printed as $F_x^{\rm wall}$.

## References cited in the source

- [1] L.J. Laslett, Proceedings of 1963 summer Study on Storage Rings, BNL-Report 7534, p. 324.
- [2] F. Sacherer, Transverse Space Charge Effect in Circular Accelerators, Lawrence Rad. Lab. UCRL-18454 (PhD Thesis, University of California, 1968).
- [3] C. Prior, Track-2D, private communication.
- [4] J. Holmes, private communication.
- [5] E. Keil and W. Schnell, CERN Report TH-RF/69-48 (1969); V.K. Neil and A.M. Sessler, Rev. Sci. Instr. 36, 429 (1965).
- [6] B. Zotter and F. Sacherer, Transverse Instabilities of Relativistic Particle Beams in Accelerators and Storage Rings, Proceedings of the First Course of the International School of Particle Accelerators of 'Ettore Majorana' Centre for Scientific Culture, Erice 10-22 November 1976, p. 175.
- PD1 report cited in text: "The Proton Driver Design Study," FERMILAB-TM-2136 (Dec. 2000) (named on p. 1-6 and in Ch. 5 refs).
