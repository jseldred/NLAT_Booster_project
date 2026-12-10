---
title: H- Stripping Equations and Application to the High Intensity Neutrino Source.
authors: J.-P. Carneiro, FNAL Accelerator Physics Department
year: 2007 (April 11, 2007)
identifier: Beams-doc-2740
source_file: references/Carneiro_Stripping.pdf
pages: 18
type: paper
topics: [injection, beam-loss, magnets, vacuum, proton-driver]
---

# H- Stripping Equations and Application to the High Intensity Neutrino Source

PDF page numbers equal the printed page numbers (page 1 is the title page, printed "1").

## Summary

Internal Fermilab note reviewing the equations for unwanted stripping of the loosely bound electron of an $H^-$ ion by three mechanisms: black-body radiation from the beam pipe, Lorentz (magnetic field) stripping, and residual gas collisions (p. 1). The application is the ~1 km, 8 GeV kinetic energy $H^-$ transfer line of the High Intensity Neutrino Source (HINS) from the linac to the Main Injector (MI10) (p. 1-2). The work is a preamble to putting these effects into the beam dynamics code TRACK (p. 1). Results at 8 GeV: black-body loss $7.86\times10^{-7}$ m$^{-1}$ at 300 K and $2.52\times10^{-8}$ m$^{-1}$ at 150 K; magnetic stripping $1.38\times10^{-10}$ m$^{-1}$ in 480 G dipoles; residual gas $1.32\times10^{-7}$ m$^{-1}$ at $10^{-7}$ Torr (p. 14). Total $\approx 0.9\times10^{-6}$ m$^{-1}$, i.e. ~0.11 W/m at 300 K, which is stated to be unacceptable; cooling the line to 150 K brings it to ~0.02 W/m, acceptable (p. 15). For the Booster replacement, the relevant content is the Lorentz stripping lifetime formula and its fit constants (Table 1, p. 9), which set the maximum dipole field an $H^-$ beam may see in the injection chicane; the source evaluates them only at 8 GeV.

## Key numbers

| quantity | value | units | context | page |
|---|---|---|---|---|
| Binding energy, tightly bound electron | 13.6 | eV | $H^-$ | 1 |
| Binding energy, loosely bound electron | 0.75 | eV | $H^-$ | 1 |
| Electron affinity / threshold $E_0$ in photodetachment cross section | 0.7543 | eV | Eq. 3 | 4 |
| $\sigma_{max}$ photodetachment | $4.2\times10^{-21}$ | m$^2$ | Eq. 3 | 4 |
| Thermal photon density | $\approx 2.02\,T[\mathrm{K}]^3$ | m$^{-3}$ | Planck integral | 2 |
| Thermal photon density at 300 K | $\approx 5.47\times10^{14}$ | m$^{-3}$ | | 2 |
| Doppler factor at 8 GeV | ~19 | - | Eq. 2, $\beta=0.9945$ | 2 |
| $E$-field conversion | $E = 3.197\,p\,B$ | MV/cm, with $p$ in GeV/c, $B$ in T | rest-frame field, Eq. 14 | 8 |
| Lifetime fit, Stinson et al. | $A=7.96\times10^{-14}$ s MV/cm, $C=42.56$ MV/cm | | 50 MeV, $E$ = 1.87-2.14 MV/cm | 9 |
| Lifetime fit, Jason et al. | $A=2.47\times10^{-14}$ s MV/cm, $C=44.94$ MV/cm | | 800 MeV, $E$ = 1.87-7.02 MV/cm | 9 |
| Lifetime fit, Keating et al. | $A=3.073\times10^{-14}$ s MV/cm, $C=44.14$ MV/cm | | 800 MeV, $E$ = 1.87-7.02 MV/cm | 9 |
| HINS transfer line length | ~1 | km | 8 GeV | 1, 2 |
| HINS linac accelerating section length | ~674 | m | to 8 GeV | 1 |
| Transfer-line dipoles (refurbished Main Ring B2) | magnetic length ~6.071, field ~480 | m, G | | 11 |
| Magnetic stripping loss at 480 G, 8 GeV | $\sim1.38\times10^{-10}$ | m$^{-1}$ | ~$1.77\times10^{-5}$ W/m for $10^{14}$ | 11 |
| Black-body loss, 8 GeV, 300 K | $\sim7.86\times10^{-7}$ | m$^{-1}$ | ~0.1 W/m | 8 |
| Black-body loss, 8 GeV, 150 K | $\sim2.52\times10^{-8}$ | m$^{-1}$ | ~$3.2\times10^{-3}$ W/m | 8 |
| Residual gas loss, 8 GeV, $10^{-7}$ Torr (50% H2, 25% N2, 25% O2) | $1.32\times10^{-7}$ | m$^{-1}$ | ~0.016 W/m | 12 |
| Total loss, 300 K / 150 K | $9.18\times10^{-7}$ / $1.57\times10^{-7}$ | m$^{-1}$ | Table 3 | 14 |
| Total power loss, 300 K / 150 K | ~0.11 / ~0.02 | W/m | $10^{14}$ particles per second at 8 GeV | 15 |
| Beam intensity assumed | $1\times10^{14}$ | particles per macropulse (p. 8, 11, 12) or per second (p. 15) | | 8, 15 |
| $H^-$ rest energy | 939.293976 | MeV | $=1.00838$ a.m.u. | 15 |
| $\gamma$, $\beta$ at $W=8$ GeV | 9.517, 0.9945 | - | | 15 |
| Gas density conversion at 20 C | $d_m = 3.3\times10^{22}\,P_m$ | m$^{-3}$, $P_m$ in Torr | Eq. 22 | 12 |

## Content

### 1 Introduction (p. 1)

HINS is an 8 GeV $H^-$ superconducting linac whose primary mission is to raise Main Injector intensity for the neutrino program. Accelerating section ~674 m long brings the kinetic energy to 8 GeV; a ~1 km transfer line carries the beam to the Main Injector (MI10). $H^-$ has one electron bound by 13.6 eV and one bound by 0.75 eV. Black-body radiation, magnetic field and residual gas can strip the loosely bound one during acceleration and transport.

### 2 Black-body Radiation Stripping (p. 2-8)

#### 2.1 Photo-detachment cross-section (p. 2-4)

Figure 1 (p. 2): schematic: a 24 C beam pipe acts as a black-body radiator; a photon $\gamma$ hits the $H^-$, producing $e^-$ and $H^0$.

Planck spectral density of thermal photons per unit volume emitted by the pipe (p. 2):

$$E(\omega;T)\,d\omega = \frac{\hbar}{\pi^2 c^3}\,\frac{\omega^3}{\exp(\hbar\omega/kT - 1)}\,d\omega \qquad (1)$$

$\omega$: photon angular frequency, $T$: pipe temperature [K], $k$: Boltzmann constant, $\hbar$: reduced Planck constant, $c$: speed of light.
Note (not in source): the printed Eq. 1 places the $-1$ inside the exponential argument; the standard Planck form is $\exp(\hbar\omega/kT)-1$, as also used in Eq. 5.

Integration gives a photon number density $n_\gamma \approx 2.02\,T[\mathrm{K}]^3$ m$^{-3}$; at 300 K, $n_\gamma\approx5.47\times10^{14}$ m$^{-3}$ (p. 2).

Doppler shift from lab frame ($\omega_l$) to beam rest frame ($\omega_r$) (p. 2):

$$\omega_r = \frac{\omega_l}{\sqrt{\frac{1-\beta}{1+\beta}}} \qquad (2)$$

$\beta$ is called "the Lorentz factor of the beam" in the source (it is the velocity $v/c$). At 8 GeV, $\beta\simeq0.9945$ and the Doppler shift factor is ~19. The text says the shift "red-shifts" the photons; the equation and Figure 2 show the photon energy increases (blue shift) for head-on photons.
Note (not in source): $\sqrt{(1+\beta)/(1-\beta)} = 18.98$ at $\beta=0.99446$; at 0.8 GeV kinetic energy ($\beta=0.8416$) it is 3.41.

Figure 2 (p. 3): photon spectral density energy [J s m$^{-3}$] vs photon energy [eV], 0 to 5 eV. Blue curve (left axis, scale $\times10^{-20}$): 300 K lab-frame spectrum, a narrow peak at about 0.07 eV of height about $3.3\times10^{-20}$, essentially zero above ~0.3 eV (read from figure, approx.). Magenta curve (right axis, scale $\times10^{-16}$): spectrum Doppler shifted to the 8 GeV $H^-$ rest frame, broad peak at about 1.4 eV of height about $2.5\times10^{-16}$, falling to about $0.1\times10^{-16}$ at 5 eV (read from figure, approx.).

Photo-detachment cross section without electric field, from Ref. [3] (p. 4):

$$\sigma(E) = 8\sigma_{max}\frac{E_0^{3/2}(E-E_0)^{3/2}}{E^3} \qquad (3)$$

$\sigma_{max}=4.2\times10^{-21}$ m$^2$, $E_0=0.7543$ eV, $E$: photon energy in the ion rest frame [eV].

Figure 3 (p. 3): $\sigma$ [m$^2$] vs photon energy [eV]: zero below 0.754 eV, rises steeply to a maximum of $4.2\times10^{-21}$ m$^2$ at about 1.5 eV, then falls to about $1.55\times10^{-21}$ m$^2$ at 5 eV (read from figure, approx.).
Note (not in source): Eq. 3 peaks at $E=2E_0=1.509$ eV with value $\sigma_{max}$, consistent with the figure.

The overlap of the rest-frame photon spectrum (Fig. 2) with $\sigma$ (Fig. 3) gives the black-body stripping (p. 4).

#### 2.2 Total loss per unit length: Hill-Bryant-Herling Equations (p. 4-5)

Following Bryant-Herling [4] and C. Hill [5]. Fraction lost per unit length (Eq. 8 of Ref. [4]) (p. 4):

$$\frac{d^3r}{d\Omega\,d\nu\,dl} = \frac{(1+\beta\cos\alpha)\,n(\nu)\,\sigma(\nu')}{4\pi\beta} \qquad (4)$$

$\beta$: ion velocity / $c$; $\alpha$: angle between photon direction and ion beam; $n(\nu)$: thermal photon density per unit frequency; $\sigma(\nu')$: cross section in the beam rest frame; $l$: path length; $\Omega$: solid angle.
Substitutions: $\epsilon = h\nu/E_0$ ($E_0$ = electron affinity), $d\Omega = 2\pi\sin\alpha\,d\alpha$, $n(\nu)=2\pi n(\omega)$ with

$$n(\omega) = \frac{1}{\pi^2c^3}\,\frac{\omega^2}{[\exp(\hbar\omega/kT)-1]} \qquad (5)$$

and $\omega^2 = \epsilon^2E_0^2/\hbar^2$. Then

$$\frac{d^3r}{d\epsilon\,d\alpha\,dl} = \frac{4\pi E_0^3\epsilon^2\sin\alpha\,(1+\beta\cos\alpha)\,\sigma(\epsilon')}{(hc)^3\beta[\exp(\epsilon E_0/kT)-1]} \qquad (6)$$

Total loss per unit length (Eq. 11 of Ref. [4]) (p. 5):

$$\frac{1}{L} = \int_0^\infty d\epsilon\int_0^\pi d\alpha\,\frac{d^3r}{d\epsilon\,d\alpha\,dl} \qquad (7)$$

$$\frac{1}{L} = \int_0^\infty d\epsilon\int_0^\pi d\alpha\,\frac{4\pi E_0^3\epsilon^2\sin\alpha(1+\beta\cos\alpha)\sigma(\epsilon')}{(hc)^3\beta[\exp(\epsilon E_0/kT)-1]} \qquad (8)$$

Lorentz transformation lab $\epsilon$ to rest frame $\epsilon'$:

$$\epsilon' = \gamma(1+\beta\cos\alpha)\epsilon \qquad (9)$$
$$d\epsilon = \frac{d\epsilon'}{\gamma(1+\beta\cos\alpha)} \qquad (10)$$

$$\frac{1}{L} = \frac{4\pi E_0^3}{\gamma^3\beta(hc)^3}\int_0^\infty d\epsilon'\int_0^\pi d\alpha\,\frac{\epsilon'^2}{(1+\beta\cos\alpha)^2}\cdot\sin\alpha\cdot\sigma(\epsilon')\cdot\frac{1}{[\exp(\epsilon'E_0/kT\gamma(1+\beta\cos\alpha))-1]} \qquad (11)$$

With the cross section written in rest-frame energy $E'$:

$$\sigma(E') = 8\sigma_{max}E_0^{3/2}\frac{(E'-E_0)^{3/2}}{E'^3} \qquad (12)$$

and $u=\cos\alpha$, $du=-d\alpha\sin\alpha$, $\epsilon'=E'/E_0$, $h=2\pi\hbar$:

$$\frac{1}{L} = \frac{8\sigma_{max}E_0^{3/2}}{2\pi^2\beta\gamma^3(\hbar c)^3}\int_0^\infty dE'\int_{-1}^{+1}du\cdot\frac{1}{(1+\beta u)^2}\cdot\frac{(E'-E_0)^{3/2}}{E'}\cdot\frac{1}{[\exp(E'/kT\gamma(1+\beta u))-1]} \qquad (13)$$

$1/L$: fraction of ions lost per meter [m$^{-1}$]; $L$: attenuation length. In the exponent, $E'/kT\gamma(1+\beta u)$ means $E'/[kT\gamma(1+\beta u)]$ (Note (not in source): reading from the physics of Eq. 9; the printed typography is ambiguous).

#### 2.3 Attenuation length and Fraction Lost vs Energy (p. 6)

Figure 4 (p. 6), Eq. 13 integrated for a 300 K pipe, log-log, beam kinetic energy 0.1 to 10 GeV.
(a) Attenuation length [km]: about $10^{10}$ km at 0.1 GeV, about $10^{5}$ km at 1 GeV, about $10^{3}$ km at 10 GeV, decreasing monotonically and flattening above ~5 GeV (read from figure, approx.).
(b) Fraction lost [m$^{-1}$]: about $10^{-13}$ at 0.1 GeV, about $1\times10^{-8}$ at 1 GeV, about $10^{-6}$ at 10 GeV (read from figure, approx.).
Note (not in source): at 0.8 GeV, Figure 4(b) gives roughly $5\times10^{-9}$ m$^{-1}$ (read from figure, approx.); black-body stripping is therefore small at Booster injection energy.

#### 2.4 Attenuation length and Fraction Lost vs Temperature (p. 7)

Figure 5 (p. 7), Eq. 13 at 8 GeV, pipe temperature 50 to 400 K (log vertical axis).
(a) Attenuation length [km]: about $5\times10^{8}$ at 50 K, about $6\times10^{5}$ at 100 K, about $4\times10^{4}$ at 150 K, about $8\times10^{3}$ at 200 K, about $1.3\times10^{3}$ at 300 K, about $4\times10^{2}$ at 400 K (read from figure, approx.).
(b) Fraction lost [m$^{-1}$]: about $2\times10^{-12}$ at 50 K, about $1.5\times10^{-9}$ at 100 K, about $2.5\times10^{-8}$ at 150 K, about $1.3\times10^{-7}$ at 200 K, about $8\times10^{-7}$ at 300 K, about $2.5\times10^{-6}$ at 400 K (read from figure, approx.).

#### 2.5 Application to the FNAL HINS Transfer Line (p. 8)

At 300 K, Eq. 13 gives ~$7.86\times10^{-7}$ m$^{-1}$. With $1\times10^{14}$ linac particles per macropulse, losses ~0.1 W/m, "untolerable activation of the beam-pipe". Cooling to 150 K: ~$2.52\times10^{-8}$ m$^{-1}$, ~$3.2\times10^{-3}$ W/m, negligible.

Figure 6 (p. 8): cross section of a possible 150 K gaseous-nitrogen beam screen inside the vacuum pipe, from [6]. Stainless-steel vacuum pipe, rectangular, 4" wide by 2" high; elliptical beam screen of Al 6063-T6 inside it, held by polyetherimide supports (four, at top, bottom, left, right); a GN$_2$ cooling channel at the upper right of the screen.

### 3 Magnetic Field Stripping (p. 8-11)

#### 3.1 Total loss per unit length by Lorentz Stripping (p. 8-10)

When an $H^-$ is bent, electron and proton are pushed in opposite directions; a strong enough field strips the loosely bound electron. Rest-frame electric field, Ref. [7] (p. 8):

$$E\,[\mathrm{MV/cm}] = 3.197\cdot p\,[\mathrm{GeV}/c]\cdot B\,[\mathrm{T}] \qquad (14)$$

Rest-frame lifetime, two-parameter formula [7] (p. 9):

$$\tau_0 = \frac{A}{E}\exp\left(\frac{C}{E}\right) \qquad (15)$$

$\tau_0$ in s, $E$ in MV/cm. The text calls the constants "$A$ and $B$"; Table 1 lists them as $A$ and $B$; the equation uses $C$. The second constant ($B$ in Table 1) is the $C$ of Eq. 15.

Table 1: $H^-$ ion lifetime measurement, from Ref. [8] (p. 9).

| Experiment | Energy [MeV] | $E$ [MV/cm] | $A$ [$10^{-14}$ s MV/cm] | $B$ (= $C$ in Eq. 15) [MV/cm] | Reference |
|---|---|---|---|---|---|
| Stinson et al. | 50 | 1.87 - 2.14 | 7.96 | 42.56 | [9] (1969) |
| Jason et al. | 800 | 1.87 - 7.02 | 2.47 | 44.94 | [10] (1981) |
| Keating et al. | 800 | 1.87 - 7.02 | 3.073 | 44.14 | [11] (1995) |

Lab-frame lifetime and decay length (p. 9):

$$\tau = \gamma\cdot\tau_0 \qquad (16)$$
$$\lambda = c\beta\gamma\tau_0 \qquad (17)$$
$$\frac{1}{L} = \frac{1}{\beta c\tau} \qquad (18)$$

$\gamma$: Lorentz factor; $\beta c$: ion velocity; $\lambda$: mean decay length [m]; $1/L$: fraction lost per meter [m$^{-1}$].

At 8 GeV, Keating and Jason parameters give mutually consistent lifetimes but are not consistent with the Stinson parameters (p. 9).

Figure 7 (p. 10): lab-frame ion lifetime [s] (log, $10^{-15}$ to $10^{5}$) vs magnetic field [Gauss] (0 to 3000), 8 GeV, curves for Jason, Keating, Stinson. Curves start at ~480 G at about $10^{1}$ s, fall to about $10^{-3}$ s at 600 G, about $10^{-7}$ s at 1000 G, about $10^{-9}$ s at 1500 G; at 3000 G about $3\times10^{-12}$ s (Jason, Keating) and about $10^{-11}$ s (Stinson). The three curves coincide below ~1000 G; above it Stinson lies higher (read from figure, approx.).

Figure 8 (p. 10): fraction lost per meter [m$^{-1}$] (log, $10^{-10}$ to $10^{5}$) vs field [Gauss], 8 GeV. About $10^{-9}$ at 480 G, about $10^{-6}$ at 580 G, about $10^{-5}$ at 680 G, about $10^{-3}$ at 780 G, about $0.1$-$1$ at 1000 G, about $10^{3}$ at 2000 G; at 3000 G about $2\times10^{4}$ (Jason, Keating) and about $5\times10^{3}$ (Stinson) (read from figure, approx.).

#### 3.2 Application to the FNAL HINS Transfer Line (p. 11)

Dipoles: refurbished Main Ring B2, magnetic length ~6.071 m, field ~480 G. Eq. 18 gives ~$1.38\times10^{-10}$ m$^{-1}$, ~$1.77\times10^{-5}$ W/m for $1.0\times10^{14}$ particles per macropulse: negligible.
Note (not in source): reproducing with Keating constants: $p=8.890$ GeV/c, $E=3.197\times8.890\times0.048=1.364$ MV/cm, $\tau_0=2.54$ s, $\gamma=9.517$, $1/L=1.39\times10^{-10}$ m$^{-1}$, matching the source. Jason gives $0.96\times10^{-10}$, Stinson $1.7\times10^{-10}$ m$^{-1}$.

### 4 Residual Gas Stripping (p. 11-14)

#### 4.1 Total loss per unit length by residual gas stripping (p. 11)

Lifetime against molecule species $m$ [12]:

$$\tau_m = \frac{1}{d_m\sigma_m\beta c} \qquad (19)$$

$d_m$: molecular density [m$^{-3}$]; $\sigma_m$: ionisation (electron loss) cross section for molecule $m$ [m$^2$]; $\beta c$: ion velocity [m/s].

$$\frac{1}{\tau_i} = \sum_m\frac{1}{\tau_m} \qquad (20)$$
$$\frac{1}{L} = \frac{1}{\tau_i\beta c} \qquad (21)$$

#### 4.2 Energy dependence of electron cross-section (p. 12-13)

The cross section decreases with energy; the predicted scaling is $1/\beta^2$ ([6], [13]). No data exist at 8 GeV; values are scaled from lower energy.

Table 2: Electron cross-section for $H^-$, units $10^{-18}$ cm$^2$, from Ref. [6] and [13] (p. 12).

| Energy of $H^-$ | H | He | N | O | Ar |
|---|---|---|---|---|---|
| 400 MeV / 800 MeV | 0.2 / - | 0.2 / - | - / 1 | - / 1 | - / 3 |
| 8 GeV (scaled) | 0.1 | 0.1 | 0.7 | 0.7 | 2.2 |

Note (not in source): $10^{-18}$ cm$^2$ = $10^{-22}$ m$^2$.

Figure 9 (p. 13), from Ref. [8]: electron loss cross section $(\sigma_{-1,0}+\sigma_{-1,1})$ [cm$^2$/atom] vs $E_{lab}$ [MeV] (log, about 0.3 MeV to about 800 MeV), with a top axis in $\alpha^2/\beta^2$. (a) He and H: He falls from about $10^{-15}$ near 0.3 MeV to about $3\times10^{-19}$ near 800 MeV; H falls from about $1.5\times10^{-16}$ near 0.3 MeV to about $2.5\times10^{-20}$ near 800 MeV (scan quality limits reading; right-hand axis for He offset by one decade; read from figure, approx.). (b) Xe, Ar, O, N: curves ordered Xe > Ar > O ≈ N; near 800 MeV N and O about $10^{-19}$ cm$^2$ (read from figure, approx.; scan partially illegible). Data points (symbols) at low energy are also shown.

#### 4.3 Application to the FNAL HINS Transfer Line (p. 12-14)

Figure 10 (p. 14): residual gas spectrum on Fermilab beam line A-150 (similar magnets and vacuum as the planned 8 GeV line), courtesy T. Anderson. Vertical axis log, gridlines labeled $1.0\times10^{-6}$ down to $1.0\times10^{-11}$ (units not printed); horizontal axis atomic mass units 1 to ~100. Peaks: H2 (mass 2) highest, about $10^{-8}$; N2 (28) about $5\times10^{-9}$; O2 (32) about $10^{-9}$; Ar (40) about $10^{-9}$; He (4) about $10^{-11}$; several smaller peaks between masses 12 and 45 (read from figure, approx.).

Simplified gas: 50% H2, 25% N2, 25% O2, pessimistic total pressure $10^{-7}$ Torr. At 20 C:

$$d_m[\mathrm{m}^{-3}] = 3.3\times10^{22}\cdot P_m[\mathrm{Torr}] \qquad (22)$$

giving ~$3.3\times10^{15}$ m$^{-3}$, and from Eqs. 19-21 with Table 2:

$$\frac{1}{L} = 1.32\times10^{-7}\ [\mathrm{m}^{-1}] \qquad (23)$$

With $1\times10^{14}$ particles per macropulse at 8 GeV: ~0.016 W/m. Appendix B gives a more rigorous density calculation.
Note (not in source): $1.32\times10^{-7}$ is reproduced by $1.65\times10^{15}\cdot0.1 + 0.825\times10^{15}\cdot0.7 + 0.825\times10^{15}\cdot0.7$ (densities in m$^{-3}$, cross sections in $10^{-22}$ m$^2$), i.e. each diatomic molecule is counted with the single-atom cross section of Table 2. Counting two atoms per molecule would double the result to $2.6\times10^{-7}$ m$^{-1}$.

### 5 Conclusion (p. 14-15)

Table 3: Résumé of stripping loss rates (300 K and 150 K, 8 GeV), p. 14.

| Stripping effect | Loss rate [m$^{-1}$], 300 K | Loss rate [m$^{-1}$], 150 K |
|---|---|---|
| Black-body | $7.86\times10^{-7}$ | $2.52\times10^{-8}$ |
| Magnetic field | $1.38\times10^{-10}$ | $1.38\times10^{-10}$ |
| Residual gas | $1.32\times10^{-7}$ | $1.32\times10^{-7}$ |
| Total | $9.18\times10^{-7}$ | $1.57\times10^{-7}$ |

Results agree with [13]. Total at 300 K and 8 GeV ~$0.9\times10^{-6}$ m$^{-1}$; for $1\times10^{14}$ particles per second at 8 GeV this is ~0.11 W/m. Ref. [8] states this continuous loss rate is unacceptable; MARS simulations showed hot spots of 1000 mR/hr after 30 days of irradiation. Cooling the line to 150 K reduces losses to ~0.02 W/m, acceptable (p. 15).

### Appendix A: Frequently used fundamental physical constants (p. 15-16)

Table 4 (from [14]):

| Quantity | Symbol | Value | Unit |
|---|---|---|---|
| Speed of light in vacuum | $c$ | 299792458 | m s$^{-1}$ |
| Planck constant | $h$ | $6.62606876(52)\times10^{-34}$ | J s |
| $h/2\pi$ | $\hbar$ | $1.054571596(82)\times10^{-34}$ | J s |
| Boltzmann constant | $k$ | $1.3806503(24)\times10^{-23}$ | J K$^{-1}$ |
| Electron volt | eV | $1.602176462(63)\times10^{-19}$ | J |
| Atomic mass unit | $u$ | $931.494013(37)\times10^{6}$ | eV |

Rest mass of $H^-$: $E_0\simeq939.293976$ MeV $\simeq1.00838$ a.m.u. $\gamma=(W+E_0)/E_0\simeq9.517$ and $\beta=\sqrt{1-1/\gamma^2}\simeq0.9945$ for $W=8$ GeV kinetic energy (p. 15). Note that $E_0$ here is the rest energy, not the electron affinity of Section 2.
Pressure: 1 atm = 760 Torr = 1013 mbar; 1 bar = 750 Torr (p. 16).

### Appendix B: Molecular density from Van der Waals Equation (p. 16-17)

$$\left(P + a\frac{n^2}{V^2}\right)(V-nb) = nRT \qquad (24)$$

$P$ [bar], $V$ [L], $T$ [K], $n$ [mol], $R=83.14472\times10^{-3}$ L bar K$^{-1}$ mol$^{-1}$.

Table 5: Van der Waals constants, from [14] (p. 16). Units as printed: $a$ in bar L$^2$/mol$^2$, $b$ also printed as bar L$^2$/mol$^2$.
Note (not in source): the standard unit of $b$ is L/mol; the printed unit for $b$ appears to be a copy error.

| Substance | $a$ | $b$ |
|---|---|---|
| Argon | 1.355 | 0.0320 |
| Carbon dioxide | 3.658 | 0.0429 |
| Hydrogen | 0.2452 | 0.0265 |
| Nitrogen | 1.370 | 0.0387 |
| Oxygen | 1.382 | 0.0319 |
| Water | 5.537 | 0.0305 |
| Xenon | 4.192 | 0.0516 |

Moles per liter $n$ (with $V=1$ L) solve (p. 17):

$$(-ab)\,n^3 + a\,n^2 - (Pb+RT)\,n + P = 0 \qquad (25)$$
$$d_m[\mathrm{m}^{-3}] = n\cdot N_A\cdot10^3 \qquad (26)$$

$N_A=6.0221367\times10^{23}$.

## Design recipes and rules

Magnetic (Lorentz) stripping limit for any element an $H^-$ beam passes through (chicane dipoles, injection bumps, quadrupole fringe or off-axis fields):
1. Compute $p$ [GeV/c] for the $H^-$ ($E_0=939.294$ MeV) at the kinetic energy of interest (p. 15).
2. Rest-frame field $E=3.197\,p\,B$ [MV/cm] (Eq. 14, p. 8).
3. $\tau_0=(A/E)\exp(C/E)$ with Table 1 constants (Keating or Jason for high energy, p. 9).
4. $1/L = 1/(\beta c\gamma\tau_0)$ (Eqs. 16, 18). Fraction lost in a magnet of length $\ell$ is $\approx\ell/L$ when small.
5. Compare with the allowed loss (the source's benchmark: ~$10^{-7}$-$10^{-6}$ m$^{-1}$ corresponds to ~0.01-0.1 W/m for $10^{14}$ particles per second at 8 GeV, with 0.11 W/m judged unacceptable and 0.02 W/m acceptable, p. 15).

Note (not in source), applying steps 1-4 at 0.8 GeV kinetic energy (PIP-II injection, $p=1.4639$ GeV/c, $\gamma=1.8517$, $\beta=0.8416$) with the Keating constants: $1/L = 10^{-8}$ m$^{-1}$ at $B=0.315$ T, $10^{-6}$ m$^{-1}$ at 0.370 T, $10^{-4}$ m$^{-1}$ at 0.447 T, $10^{-2}$ m$^{-1}$ at 0.564 T, $1$ m$^{-1}$ at 0.759 T. Values at fixed field: 0.3 T gives $2.2\times10^{-9}$, 0.5 T gives $1.05\times10^{-3}$ m$^{-1}$ (Jason: $1.5\times10^{-9}$ and $0.9\times10^{-3}$; Stinson: $2.6\times10^{-9}$ and $0.8\times10^{-3}$). The loss rate is extremely steep in $B$: about one decade per 0.03 T near 0.35 T. These numbers extrapolate the 800 MeV fits to $E$ = 1.4-2.4 MV/cm, inside the measured range 1.87-7.02 MV/cm for the upper part.

Black-body stripping: scale with Figure 4 (energy) and Figure 5 (temperature); cooling the pipe from 300 K to 150 K reduces it by a factor ~30 at 8 GeV (p. 8).

Residual gas stripping: $1/L=\sum_m d_m\sigma_m$ with $d_m=3.3\times10^{22}P_m$[Torr] m$^{-3}$ at 20 C, cross sections scaling as $1/\beta^2$ (p. 11-12).

## Relevance to the Booster replacement design

- Requirement 14 (symmetric 4-bump injection chicane with fields that obey the $H^-$ stripping limit; painting magnets): the source supplies the Lorentz stripping formula (Eqs. 14-18, p. 8-9) and the three measured fit constant sets (Table 1, p. 9), which are what is needed to set the maximum field of chicane dipoles and painting bumps that the $H^-$ traverses before the foil. The source only evaluates them at 8 GeV and at 480 G (p. 10-11); the 0.8 GeV numbers above (field for $10^{-6}$ m$^{-1}$ ≈ 0.37 T, for $10^{-8}$ m$^{-1}$ ≈ 0.31 T) are this page's arithmetic, not in the source. Fields that only act on protons after the foil (or on the circulating beam) are not constrained by this.
- Requirement 13 (inject 8e12 at 0.8 GeV): black-body stripping at 0.8 GeV is ~$5\times10^{-9}$ m$^{-1}$ at 300 K (Fig. 4b, read from figure, approx.), negligible over the few tens of meters of $H^-$ path in the injection region. Residual gas stripping formula (Eqs. 19-22) can be applied to the injection straight vacuum, with cross sections larger at 0.8 GeV than at 8 GeV (Table 2: 400/800 MeV values, p. 12).
- Requirement 8 (injection straight): no geometric information; the source does not discuss ring injection, foils, or chicane layout.
- Not applicable: the 8 GeV transfer-line loss budget, the 150 K beam screen (p. 8), and the 480 G B2 dipoles concern an 8 GeV $H^-$ line, not a ring injecting at 0.8 GeV. Requirements 1-7, 9-12, 15, 16 are not informed by this source.

## Caveats

- Eq. 1 as printed has the $-1$ inside the exponential (typo relative to Eq. 5) (p. 2).
- Eq. 15 uses $C$; text and Table 1 call the constant $B$ (p. 9).
- The text calls $\beta$ "the Lorentz factor" and calls the Doppler shift a red shift; it is a blue shift for head-on photons (p. 2).
- Beam intensity is stated as $10^{14}$ per macropulse (p. 8, 11, 12) and as $10^{14}$ per second (p. 15); the W/m values correspond to $10^{14}$ particles per second at 8 GeV.
- Residual gas result counts one atom per diatomic molecule (see note in Section 4.3); the 8 GeV cross sections are scaled, not measured (p. 12).
- Table 5 unit for $b$ printed as bar L$^2$/mol$^2$ (p. 16).
- Lifetime fits are from 50 MeV and 800 MeV measurements over $E$ = 1.87-7.02 MV/cm (p. 9); use outside that range is extrapolation.
- Figure 9 and Figure 10 are low-resolution scans; values read from them are rough.

## References cited in the source

- [7] A. Chao and M. Tigner Editors, "Handbook of Accelerator Physics and Engineering", World Scientific, pp. 442-443.
- [8] W. Chou, "H- Transport and Stripping", Proton Driver Director's Review, March 15-17, 2005.
- [9] G. M. Stinson et al., NIM74 333 (1969)
- [10] A. J. Jason et al., LA-UR-81-1257 (1981)
- [11] P. B. Keating et al., "Electric-field-induced electron detachment of 800-MeV H- ions", Phys. Rev. A 52, 4547 - 4555 (1995).
- [6] W. Chou, "High Energy H- Transport and stripping", FERMILAB-CONF-05-409-AD.
- [13] W. Chou, "8 GeV H- ions : Transport and Injection", Proceedings of Particle Accelerator Conference, Knoxville, Tennessee, 2005.
- [4] H. C. Bryant and G. H. Herling, "Atomic physics with a relativistic H- beam", Journal of Modern Optics, Vol. 53, Nos. 1-2, January 2006.
- [3] B. H. Armstrong, "Empirical Analysis of the H- Photodetachment Cross Section", Physical Review, Vol. 131, N. 3, p. 1132, 1 August 1963.
