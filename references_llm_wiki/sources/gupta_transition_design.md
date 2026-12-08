---
title: High Transition Energy Magnet Lattices
authors: R.C. Gupta (TRIUMF; present address Brookhaven National Laboratory), J.I.M. Botman (TRIUMF; present address Eindhoven University of Technology, The Netherlands), M.K. Craddock (University of British Columbia and TRIUMF)
year: 1985
identifier: IEEE Transactions on Nuclear Science, Vol. NS-32, No. 5, October 1985, pp. 2308-2310; 0018-9499/85/1000-2308$01.00
source_file: references/Gupta_Transition_Design.pdf
pages: 3
type: paper
topics: [transition-energy, momentum-compaction, fmc-lattice, lattice-design, lattice-optimization, proton-driver]
---

# High Transition Energy Magnet Lattices

Page numbers: PDF p. 1, 2, 3 carry the printed numbers 2308, 2309, 2310. All
references below use PDF page numbers.

## Summary

A three-page paper from TRIUMF on lattices for the TRIUMF KAON Factory
synchrotrons (100 uA protons at 30 GeV) that raise the transition energy
$\gamma_t$ above the top energy so transition is never crossed (p. 1). Using
the Courant-Snyder Fourier expansion of the dispersion, the paper shows that
$\gamma_t$ can be changed strongly by creating a harmonic $a_S$ of
$\beta^{3/2}/\rho$ at a superperiodicity $S$ close to the horizontal tune
$\nu$; with $S$ just above $\nu$, $\gamma_t$ rises, and a strong enough
harmonic makes $\alpha$ negative ($\gamma_t$ imaginary) (p. 1). Three methods
are covered: trim quadrupole pairs (modulate $\beta$), missing-magnet lattices
(modulate $1/\rho$), and a "modulated drift" combined-function lattice that
modulates both by clustering magnets toward the superperiod centre (p. 1-2).
A closed-form estimate (Eq. 9) for $\gamma_t$ and $\eta_x$ in a missing-magnet
lattice agrees with DIMAT tracking (Fig. 1, p. 2). The worked example is a
30 GeV combined-function ring with 48 cells, 12 superperiods, $R = 131.6$ m,
built from CERN ISR magnets; drift pattern LSLS is preferred, with optimized
drifts $a, b, c, d = 5.63, 2.34, 4.64, 1.55$ m (p. 2-3). The long drifts serve
as space for rf cavities, injection and extraction (p. 1, p. 3).

## Key numbers

| quantity | value | units | context | page |
|---|---|---|---|---|
| beam current | 100 | uA | TRIUMF KAON Factory | 1 |
| top energy | 30 | GeV | KAON Factory, example ring | 1, 2 |
| typical loss at transition crossing in present machines | a few | % | even with transition jumps | 1 |
| number of cells | 48 | | modulated-drift example | 2 |
| number of superperiods $S$ | 12 | | modulated-drift example | 2 |
| cells per superperiod | 4 | | 48/12; Fig. 2 shows 4 F and 4 D per superperiod | 2 |
| average radius $R$ | 131.6 | m | modulated-drift example | 2 |
| magnet type | CERN ISR, two blocks each 2.5 m long | m | combined-function | 2 |
| field indices of the two blocks | $-229.4$ and $+218.7$ | dimensionless | ISR magnets | 2 |
| optimized drift $a$ (long) | 5.63 | m | LSLS, Fig. 2 labels | 3 |
| optimized drift $b$ (short) | 2.34 | m | LSLS | 3 |
| optimized drift $c$ (long) | 4.64 | m | LSLS | 3 |
| optimized drift $d$ (short) | 1.55 | m | LSLS | 3 |
| number of long drifts in ring (LSLS) | 24 | | 2 per half superperiod | 2 |
| $\nu_x$, regular lattice (zero drift modulation) | about 11.25 | | read from Fig. 3, approx. | 3 |
| $\gamma_t$, regular lattice | about 10.4 | | read from Fig. 3, approx. | 3 |
| peak $\eta_x$, regular lattice | about 1.6 | m | read from Fig. 3, approx. | 3 |
| peak $\beta_x$ / $\beta_y$, regular lattice | about 26 / 27.5 | m | read from Fig. 4, approx. | 3 |
| peak $\beta_x$, optimized lattice | about 30 | m | read from Fig. 7, approx. | 3 |
| peak $\beta_y$, optimized lattice | about 37.5 | m | read from Fig. 7, approx. | 3 |
| $\eta_x$ range, optimized lattice | about $-4.3$ to $+7.3$ | m | read from Fig. 7, approx. | 3 |
| superperiod length | about 69 | m | Fig. 7 abscissa ends near 69 m (read from figure, approx.) | 3 |

Note (not in source): circumference $2\pi R = 2\pi \times 131.6 = 826.9$ m;
superperiod length $826.9/12 = 68.91$ m; regular cell length $826.9/48 = 17.23$ m.

## Content

### Abstract (p. 1)

Several methods were investigated to raise the transition energies of the
TRIUMF KAON Factory accelerators (100 uA, 30 GeV) above their acceleration
ranges. This avoids beam loss at transition, which even at the few-percent
level is unacceptable for these currents. All methods need a periodic
perturbation in the bending or the focusing properties or both. In a
combined-function lattice the perturbation comes from clustering the magnets
within each superperiod. The long drifts that result give natural gaps for
extraction and injection elements and rf cavities (p. 1).

### Introduction (p. 1)

- Transition crossing in present proton synchrotrons loses typically a few
  percent of the beam, even with remedial measures such as "transition jumps".
  For the KAON Factory such losses are unacceptable because of the
  contamination (activation) they would cause (p. 1).
- Approach: raise $\gamma_t$ above top energy so it is never crossed. This
  needs a periodic perturbation of bending, focusing or both (p. 1).
- Earlier examples cited (p. 1):
  - Serpukhov proposal (ref. 2): reversed-curvature dipoles (described as an
    early, more extreme high-$\gamma_t$ design).
  - Saturne II (ref. 3): missing magnet cells in a completely regular focusing
    structure.
  - Teng (refs. 4, 5) and Ohnuma (ref. 6): pairs of trim quadrupoles with
    opposite polarity in each superperiod. Hardt (ref. 7): related scheme.
- For TRIUMF: the combined-function lattices are of the "modulated drift"
  type: superperiodicity created by varying drift lengths (hence cell lengths)
  regularly, which clusters the magnets. Similar lattices were adopted for the
  LAMPF II Booster (ref. 8). The TRIUMF separated-function designs also reach
  high $\gamma_t$ through dipole clustering, but via missing magnet cells in a
  completely regular FODO quadrupole lattice (ref. 9) (p. 1).

### Theory (p. 1)

Following Courant and Snyder (ref. 10), the horizontal dispersion $\eta_x$
satisfying the inhomogeneous Hill equation is written in Fourier components
(Eq. 1, p. 1):

$$\eta_x = \beta^{1/2}\,\nu^2 \sum_n \frac{a_n\,e^{in\phi}}{\nu^2 - n^2},
\qquad
a_n = \frac{1}{2\pi}\int_{-\pi}^{\pi} \frac{\beta^{3/2}}{\rho}\,e^{-in\phi}\,d\phi \qquad (1)$$

- $\nu$: horizontal tune (dimensionless)
- $\beta$: horizontal beta function [m]
- $\rho$: bending radius [m]
- $\phi = \mu/\nu$: normalized phase advance, $\mu$ the phase advance [rad]
- $n$: integer
- Note (not in source): $a_n$ has units m$^{1/2}$; $\eta_x$ in m.

The momentum compaction factor is (Eq. 2, p. 1):

$$\frac{1}{\gamma_t^2} \equiv \alpha = \frac{\nu^3}{R}\sum_n \frac{|a_n^2|}{\nu^2 - n^2} \qquad (2)$$

$R$: average radius [m]; the sum runs from $-\infty$ to $+\infty$. Sign
convention: $\alpha = 1/\gamma_t^2$, so $\alpha < 0$ means imaginary
$\gamma_t$ (p. 1).

- In many synchrotrons the $n = 0$ term dominates: $\alpha = \alpha_0 = 1/\nu^2$
  and $\gamma_t \approx \nu$ ($\beta$ replaced by its average $R/\nu$) (p. 1).
- If the harmonic $n = S$ (and $n = -S$) also contributes strongly (Eq. 3, p. 1):

$$\alpha \approx \alpha_0\left(1 + 2|a_S^2|\,\frac{\nu^3}{R}\,\frac{\nu^2}{\nu^2 - S^2}\right) \qquad (3)$$

  neglecting other harmonics; the factor 2 accounts for $a_S$ and $a_{-S}$.

Principle (p. 1):
- Create a harmonic $a_S$ by introducing a superperiodicity $S$. A small
  $a_S$ gives a large change in $\gamma_t$ from $\gamma_t \approx \nu$ if $S$
  is close to $\nu$, i.e. phase advance per superperiod close to $2\pi$.
- To increase $\gamma_t$, $S$ should be just above $\nu$.
- If $\nu < S$ and the harmonic is strong enough, $\alpha$ can become negative,
  making $\gamma_t$ imaginary.
- From Eq. (1), $a_S$ can be produced by modulating $\beta$ (focusing), $1/\rho$
  (bending), or both.
- The natural periodicity of the cell structure does not contribute much to
  $\gamma_t$ because the machine tune is normally much less than the number
  of cells.

### Superperiodicity in the field gradients (p. 1-2)

Courant and Snyder: gradient changes $k(s)$ around the ring (path variable
$s$) give a fractional change in $\beta$ (Eq. 4, p. 1):

$$\frac{\Delta\beta}{\beta} = -\frac{\nu}{\pi}\sum_{n=-\infty}^{\infty}\frac{J_n\,e^{in\phi}}{4\nu^2 - n^2} \qquad (4)$$

with (Eq. 5, p. 1)

$$J_n = \int_0^C \beta_0(s)\,k(s)\,e^{-in\phi}\,ds \qquad (5)$$

$C$: circumference [m]; $\beta_0(s)$: unperturbed beta function [m]; $k(s)$:
gradient change. Note (not in source): $k$ is presumably a normalized
gradient in m$^{-2}$, which makes $J_n$ dimensionless; the source does not
state the units.

If the changes have superperiodicity $S$, the main contributions come from
$n = qS$, $q$ integer. Expanding $\beta$ in $\beta_0$ and $\Delta\beta/\beta$
in Eq. (1) and replacing $\beta_0^{3/2}/\rho$ by its average gives (Eq. 6, p. 1):

$$a_S \approx \frac{3\nu}{2\pi}\left(\frac{R}{\nu}\right)^{1/2}\frac{J_S}{4\nu^2 - S^2} \qquad (6)$$

Discussion (p. 2):
- Since the change in $\alpha$ goes as $a_S^2$, $S \approx 2\nu$ might look
  more effective than $S \approx \nu$. But by Eq. (4), $S \approx 2\nu$ gives
  large, undesirable changes in $\beta(s)$ (the $4\nu^2 - n^2$ denominator).
- With $S \approx \nu$ one can combine a large $a_S$ with a small
  $\Delta\beta/\beta$, provided $J_{2S}$ is small: $\beta_0(s)k(s)$ should have a
  significant $S$th harmonic but a negligible $2S$th harmonic.
- Estimate of the increase of peak lattice functions: set the harmonic so that
  $\alpha = 0$ (Eq. 7, p. 2):

$$a_S = \frac{1}{\nu^2}\sqrt{\frac{R}{\nu}\,\frac{(\nu^2 - S^2)}{2}} \qquad (7)$$

  Note (not in source): from Eq. (3), $\alpha = 0$ requires $\nu < S$, so
  $\nu^2 - S^2 < 0$ and the radicand as printed is negative; it should be read
  as $|\nu^2 - S^2|$.
- Comparing with Eq. (6) gives $J_S(S,\nu)$. With only this harmonic present
  ($J_{2S} \approx 0$) (Eq. 8, p. 2):

$$\frac{\Delta\beta}{\beta} \approx \frac{4}{3}\left|1 - \frac{S}{\nu}\right|^{1/2} e^{iS\phi} \qquad (8)$$

  confirming that $\beta$ modulations are small for $\nu \approx S$.

  Note (not in source): substituting Eq. (7) into Eq. (6) and then into Eq. (4)
  with the $n = \pm S$ terms gives
  $|\Delta\beta/\beta| \approx \tfrac{4}{3}\,a_S(\nu/R)^{1/2} = \tfrac{4}{3}\,\nu^{-2}|(\nu^2 - S^2)/2|^{1/2} \approx \tfrac{4}{3}\,\nu^{-1}|1 - S/\nu|^{1/2}$
  for $\nu \approx S$. This has an extra factor $1/\nu$ compared with Eq. (8)
  as printed. I could not resolve the difference; treat Eq. (8) as giving the
  scaling with $|1 - S/\nu|^{1/2}$ only.

### Trim quadrupoles (p. 2)

- A focusing and a defocusing quadrupole, about $\pi$ apart in phase, are
  placed in each superperiod to modulate $\beta$. Detailed analyses: Teng
  (refs. 4, 5), Ohnuma (ref. 6), Hardt (ref. 7, different approach). Also used
  in the proposed SIS lattice (ref. 12) (p. 2).
- Unequal excitation removes a $J_{2S}$ component when present: with strengths
  $k + \delta k$ and $-k + \delta k$, $k$ contributes mainly to $J_S$ and
  $\delta k$ to $J_{2S}$. $\delta k$ is a fitting variable to keep $\beta$
  almost unchanged at the point exactly between the two quadrupoles (p. 2).

### Missing magnet lattice (p. 2)

A harmonic $a_S$ is generated by variation of $1/\rho$. Example: each
superperiod has $p$ cells, $e$ of them empty and $p - e$ filled with dipoles.
For $S$ superperiods with reflection symmetry in each (p. 2):

$$a_S \approx \frac{S}{\pi}\left(\frac{R}{\nu}\right)^{3/2}\int_0^{\pi/S}\frac{1}{\rho}\cos S\phi\,d\phi \approx -\frac{\sin(\pi e/p)}{\pi}\,\frac{\sqrt{R}}{\nu^3}\,\frac{p}{p-e}$$

Note (not in source): for Eq. (9) below to follow from Eqs. (1)-(3), the
factor must be $\sqrt{R}/\nu^{3/2}$, not $\sqrt{R}/\nu^3$ as printed; with
$1/\rho = (1/R)\,p/(p-e)$ in the filled part and the empty cells centred at
$\phi = 0$, the integral gives $-\sin(\pi e/p)/S$, and the result is
$a_S = -\frac{\sin(\pi e/p)}{\pi}\frac{\sqrt{R}}{\nu^{3/2}}\frac{p}{p-e}$,
which reproduces Eq. (9). The printed exponent is likely a typo.

This gives (Eq. 9, p. 2):

$$\frac{1}{\gamma_t^2} \approx \frac{1}{\nu^2}\left[1 + 2\,\frac{\sin^2(\pi e/p)}{\pi^2}\left(\frac{p}{p-e}\right)^2\frac{\nu^2}{\nu^2 - S^2}\right]$$

$$\eta_x(\phi) = \sqrt{\frac{\beta R}{\nu^3}}\left[1 - 2\,\frac{\sin(\pi e/p)}{\pi}\left(\frac{p}{p-e}\right)\frac{\nu^2}{\nu^2 - S^2}\cos S\phi\right] \qquad (9)$$

Symbols: $p$ cells per superperiod, $e$ empty cells per superperiod, $S$
number of superperiods, $\nu$ horizontal tune, $R$ average radius [m], $\beta$
horizontal beta [m], $\phi$ normalized phase.

Figure 1 compares Eq. (9) with tracking by DIMAT (ref. 11) for a tightly
filled lattice with one of four cells empty in each superperiod ($e/p = 1/4$).
Good numbers are obtained without detailed lattice knowledge (p. 2).

**Fig. 1 (p. 2): "Peak dispersion and $\gamma_t$ as a function of tune in a
missing magnet lattice."** Abscissa: tune per superperiod ($\nu/S$), 0.7 to
1.3. Ordinate: $\eta_x$ max (m) and $\gamma$ transition (dimensionless), 0 to
50. Solid: Eq. (9); dashed: DIMAT. Curves (read from figure, approx.):

| $\nu/S$ | $\gamma_t$ (Eq. 9) | $\gamma_t$ (DIMAT) | $\hat\eta_x$ (Eq. 9) [m] | $\hat\eta_x$ (DIMAT) [m] |
|---|---|---|---|---|
| 0.70 | 9.3 | 9.3 | 3.8 | 4.0 |
| 0.80 | 11.5 | 11.5 | 4.0 | 4.3 |
| 0.85 | 14 | 15 | 4.5 | 4.8 |
| 0.88 | 18 | 22 | 5 | 5.3 |
| 0.90 | about 30, vertical asymptote at about 0.91 | vertical asymptote at about 0.895 | 5.5 | 6 |
| 0.95 | not plotted | not plotted | 10 | 11 |
| 0.98 | not plotted | not plotted | about 35, asymptote near 0.985 | asymptote near 0.98 |
| 1.0 to 1.005 | rises from 0 at $\nu/S = 1.0$ | same | about 50 at 1.005 | same |
| 1.05 | 7.5 | 7 | 10 | 11 |
| 1.07 | 8.5 | 8 | 7.5 | 8.5 |
| 1.10 | 9.7 | 9 | 5.3 | 6.5 |
| 1.20 | 12 | 10.7 | 3.4 | 4.3 |
| 1.30 | 13.2 | 11.7 | 2.8 | 3.6 |

- Note (not in source; my identification): between $\nu/S \approx 0.91$ and
  1.0, $\alpha < 0$ by Eq. (9), so $\gamma_t$ is imaginary and not plotted.
  For $\nu/S > 1$, $\gamma_t$ is lowered below $\nu$ and goes to 0 at
  $\nu/S \to 1^+$.
- Note (not in source): the curves are consistent with $S = 12$. With
  $e/p = 1/4$, the coefficient $2\sin^2(\pi/4)(4/3)^2/\pi^2 = 0.180$; Eq. (9)
  then gives $\alpha = 0$ at $\nu/S = \sqrt{5.55/6.55} = 0.921$, and for $S = 12$
  gives $\gamma_t = 9.30$ at $\nu/S = 0.7$, 11.6 at 0.8, and 13.0 at 1.3, all
  close to the solid curve. The source does not state $S$ or $R$ for Fig. 1.

### Modulated drift lattice (p. 2-3)

A combined-function lattice in which both $\beta$ and $1/\rho$ are modulated
by changing the drift spaces in each superperiod: magnets are clustered more
near the centre of the superperiod than at the ends, so that both modulations
add to a strong $S$th harmonic. Example: 30 GeV, 48 cells, 12 superperiods,
$R = 131.6$ m (p. 2).

Magnets: CERN ISR magnets, "divided in two blocks each 2.5 m long", with field
indices $-229.4$ and $+218.7$ (p. 2). Note (not in source): the source does
not define the field index; in the common convention
$n = -(\rho/B)\,\partial B/\partial x$, $n < 0$ is horizontally focusing. See
also the magnet-length caveat below.

**Fig. 2 (p. 2): "Magnet rearrangement."** Drawing of one superperiod,
from symmetry point A to symmetry point A, with B at the centre; A and B are
points of reflection symmetry (p. 2).
- Top row (regular lattice): F, D, F, D, F(at B), D, F, D, F, with equal drifts.
  The F magnets at A are drawn as half magnets (shared with the next
  superperiod).
- Bottom row (modulated lattice), element by element from A:
  F/2 (at A) - drift $a$ - D - drift $b$ - F - drift $c$ - D - drift $d$ -
  F (centred on B) - drift $d$ - D - drift $c$ - F - drift $b$ - D - drift $a$ -
  F/2 (at A).
- So per superperiod: 4 F, 4 D (counting the two half F), 8 drifts.

Design logic (p. 2):
- For large $|a_S|$, both $\beta^{3/2}$ and $1/\rho$ should be high around B
  and low around A (or vice versa).
- Shortening drift $d$ raises the magnet density near B ($1/\rho$ higher), and
  also raises $\beta$ near B if the symmetry points are in the middle of
  focusing magnets. Defocusing magnets at the symmetry points would change
  $\beta^{3/2}$ and $1/\rho$ in opposite senses.
- The four drifts $a, b, c, d$ must be optimized so beta functions do not
  grow too much (e.g. from a $2S$th harmonic). Tune changes are constrained by
  the high-$\gamma_t$ requirement. With fixed magnet parameters (as here) the
  allowed magnet shifts are limited; with free field gradients there is more
  flexibility.
- Drift patterns considered: LSLS, LLSS, LMMS (S short, M medium, L long; M
  equals the regular-lattice drift length). Read in order $a, b, c, d$.
- The key factor, through $1/(\nu^2 - S^2)$ in $\gamma_t$ and $\eta_x$, is how
  $\nu_x$ changes with $(a - d)$, especially near $\nu \approx S$. In LSLS, $\nu$
  falls so much with $(a - d)$ that, despite growing $|a_S|$, $\eta_x$
  eventually decreases; $\gamma_t$ keeps increasing because it depends on
  $|a_S^2|/(\nu^2 - S^2)$.

**Fig. 3 (p. 3): "Effect of increasing difference between long and short
drifts."** Abscissa: long drift minus short drift (m), 0 to 7. Left ordinate:
$\eta_x$ (m) and $\nu_x$, 0 to 15. Right ordinate: $\gamma_t$, 0 to 30 (right
scale = 2 x left scale). Curves 1: LSLS, 2: LMMS, 3: LLSS. Solid: $\nu_x$;
long dashes: $\gamma_t$; short dashes: $\hat\eta_x$ (line-style assignment is
my identification from the labels). Values (read from figure, approx.):
- All patterns at 0 m: $\nu_x \approx 11.25$, $\gamma_t \approx 10.4$,
  $\hat\eta_x \approx 1.6$ m.
- $\nu_x$: LSLS falls to about 11.1 at 2 m, 10.9 at 3 m, 10.6 at 4.5 m, 10.1 at
  5.5 m, 8.8 at 7 m. LMMS rises slowly to about 11.9 at 5.1 m (curve ends).
  LLSS rises to about 11.9 at 2.8 m (curve ends).
- $\gamma_t$: all about 11.6 at 2 m. LLSS goes vertical (diverges) at about
  2.45 m. LMMS goes vertical at about 3.1 m. LSLS: about 13.5 at 2.7 m, 16 at
  3 m, 22 at 3.9 m, 30 (top of scale) at about 4.4 m.
- $\hat\eta_x$: all three about 4.2 m at 1.6 m. LLSS reaches 15 m at about
  2.35 m; LMMS reaches 15 m at about 3.75 m; LSLS has a broad maximum of about
  5.6 m near 3.5-4 m and falls to about 4.6 m at 7 m.

**Fig. 4 (p. 3): "Betafunction peak values versus long-short drift
difference."** Abscissa: long drift minus short drift (m), 0 to 7. Ordinate:
betaxmax, betaymax (m), 0 to 50. Solid: $\beta_x$ max; dash-dot: $\beta_y$
max. Values (read from figure, approx.):

| pattern | at 0 m | at 2 m | at 3 m | reaches 50 m at |
|---|---|---|---|---|
| LSLS $\hat\beta_x$ | 26 | 28 | 30.5 (36 at 4 m, 45 at 4.8 m) | about 5.15 m |
| LSLS $\hat\beta_y$ | 27.5 | 32 | 38 | about 4.2 m |
| LMMS $\hat\beta_x$ | 26 | 32 | 40 | about 3.85 m |
| LMMS $\hat\beta_y$ | 27.5 | 31.5 | 35 (38.5 at 4 m, 45 at 4.8 m) | about 5.1 m |
| LLSS $\hat\beta_x$ | 26 | above 50 | above 50 | about 1.75 m |
| LLSS $\hat\beta_y$ | 27.5 | 34 | above 50 | about 2.7 m |

Choice of LSLS for the 30 GeV ring (p. 2): (a) it gives two long drifts in
every half superperiod (24 in the full machine); (b) it has the lowest
$\hat\beta_x$ and $\hat\eta_x$. The $1/\rho$ modulation of LSLS can be
increased further by lengthening the first long drift $a$ and shortening the
other long drift $c$ (Fig. 5) (p. 2).

**Fig. 5 (p. 3): "Effect of increased difference in long drifts a and c with
short drifts b and d fixed."** Pattern LSLS. Abscissa: difference between the
two long drifts, $a - c$ (m), $-2.5$ to $+2.5$. Ordinate: $\gamma_t$, $\nu_x$,
$\nu_y$, $\hat\beta_x$, $\hat\beta_y$ (m), and $\hat\eta_x$ (m), 0 to 50. The
fixed values of $b$ and $d$ are not stated. Values (read from figure, approx.):

| $a - c$ [m] | $\hat\beta_y$ [m] | $\hat\beta_x$ [m] | $\gamma_t$ | $\nu_x$ | $\nu_y$ | $\hat\eta_x$ [m] |
|---|---|---|---|---|---|---|
| $-2.5$ | 41 | above 50 | 11.2 | 11.2 | 9.5 | 3.0 |
| $-1.85$ | 39.5 | 50 | 11.8 | 11.1 | 9.6 | 3.3 |
| $-1.0$ | 37.5 | 39 | 12.5 | 11.0 | 9.7 | 4.0 |
| $-0.5$ | 37 | 35 | 13.5 | 11.0 | 9.8 | 4.5 |
| 0.2 | 37 | 32 (minimum) | 17 | 11.0 | 9.9 | 6.0 |
| 0.6 | 37 | 32.7 | 25 | 11.0 | 9.9 | 7.0 |
| 0.7 | 37 | 34 | vertical, above 50 | 11.0 | 10.0 | 7.3 |
| 1.0 | 37.5 | 37 | off scale | 11.0 | 10.0 | 8.5 |
| 1.45 | 38.5 | 45 | off scale | 11.1 | 10.0 | 11 |
| 1.6 | 39 | 50 | off scale | 11.1 | 10.0 | 12.5 |
| 2.2 | 41 | above 50 | off scale | 11.4 | 10.1 | 25 |
| 2.5 | 42 | above 50 | off scale | 11.7 | 10.1 | above 50 (50 at about 2.35) |

**Fig. 6 (p. 3): "Layout of one superperiod."** Plan view of one superperiod
as a curved chain of square boxes. Sequence from left (my reading): one single
box, long gap, two boxes, short gap, two boxes, long gap, two boxes, short
gap, two boxes, short gap, two boxes, long gap, two boxes, short gap, two
boxes, long gap, one single box. That is 7 box pairs plus one single box at
each end, 16 boxes in all, consistent with 8 magnets (4 F, 4 D) per
superperiod if each magnet is drawn as two 2.5 m blocks and the end F magnets
are split at A. Gap lengths are not dimensioned. The order of long and short
gaps in the drawing does not match the LSLS sequence $a$ (L), $b$ (S), $c$
(L), $d$ (S) exactly as I read it; the drawing is small and I cannot resolve
the gaps reliably.

**Fig. 7 (p. 3): "Lattice functions for optimized lattice."** Abscissa:
distance (m), 0 to about 69 (one superperiod, A to A). Ordinate: betax,
betay, eta (m), $-5$ to 45. Solid: $\beta_x$; dashed: $\beta_y$; lower solid:
$\eta_x$; magnet boxes drawn at the top (upper boxes F, lower boxes D, my
identification from the $\beta$ maxima). Values (read from figure, approx.):
- Magnet boxes (approx. extents): F 0-2.5, D 8-13, F 16-21, D 25-30, F 32-37
  (centre about 34.5, point B), D 39-44, F 48-53, D 56-61, F 66-69. Each full
  box about 5 m wide.
- $\beta_x$: 27 at 0 m, minimum 4.7 at about 10 m, maximum 30 at about 18 m,
  minimum 10 at about 27.5 m, local maximum 26 at about 34.5 m (B), minimum 10
  at about 41 m, maximum 30 at about 51 m, minimum 4.7 at about 59 m, 27 at
  69 m.
- $\beta_y$: 7.5 at 0 m, maximum 37.5 at about 10.5 m, minimum 8 at about
  18-20 m, maximum 20 at about 27.5 m, minimum 7.5 at about 34.5 m (B),
  maximum 20 at about 41 m, minimum 8 at about 48-50 m, maximum 37.5 at about
  58 m, 7.5 at 69 m.
- $\eta_x$: 7.3 at 0 m (A), 5.5 at 5 m, 1.5 at 10 m, zero at about 14.5 m,
  $-1.5$ at 20 m, $-2$ at 27 m, minimum $-4.3$ at about 34.5 m (B), $-2$ at
  41 m, $-1$ at 49 m, zero at about 54.5 m, $+2.5$ at 60 m, 7.3 at 69 m.

Optimized drift lengths (p. 3): $a = 5.63$ m, $b = 2.34$ m, $c = 4.64$ m,
$d = 1.55$ m.

Note (not in source): $a - c = 0.99$ m, $b - d = 0.79$ m, $a - d = 4.08$ m.
Sum of drifts per half superperiod $= 14.16$ m. If each F and D magnet is 5 m
(two 2.5 m blocks), one superperiod is $2\times(14.16 + 4\times 5) = 68.32$ m,
close to $2\pi R/12 = 68.91$ m and to the Fig. 7 abscissa and box widths.
If each F or D were a single 2.5 m block, the superperiod would be only
48.3 m, which contradicts Fig. 7. Element positions from A with 5 m magnets:
F/2 0-2.5, D 8.13-13.13, F 15.47-20.47, D 25.11-30.11, F 31.66-36.66 (centre
34.16), matching the Fig. 7 boxes to within about 0.5 m.

Note (not in source): with 96 magnets of 5 m, the bending length is 480 m, so
$\rho = 480/(2\pi) = 76.4$ m. At 30 GeV kinetic energy,
$p = 30.92$ GeV/c, $B\rho = 103.2$ T m and $B \approx 1.35$ T (1.31 T if 30 GeV
is the total energy). This ignores the gradient contribution and assumes all
96 magnets bend equally, which the source does not state.

### Conclusion (p. 3)

Several methods for high-$\gamma_t$ lattices were described. The modulated
drift lattice with combined-function magnets gets an $S$th-harmonic
dispersion from both the bending and the focusing distributions, and gives
long drifts suitable for rf cavities and for extraction and injection systems
(p. 3).

## Design recipes and rules

1. Start from $\gamma_t \approx \nu$ for a regular lattice ($\alpha_0 = 1/\nu^2$)
   (p. 1).
2. Choose the number of superperiods $S$ just above the horizontal tune $\nu$
   (phase advance per superperiod just below $2\pi$) to raise $\gamma_t$; with
   a strong enough harmonic $\alpha < 0$ and $\gamma_t$ becomes imaginary (p. 1).
   $S < \nu$ lowers $\gamma_t$ (Fig. 1, $\nu/S > 1$ branch, p. 2).
3. Generate the harmonic $a_S$ of $\beta^{3/2}/\rho$ by modulating $1/\rho$
   (missing magnets, magnet clustering), $\beta$ (trim quadrupoles, gradient
   modulation), or both in phase (p. 1-2).
4. Avoid $S \approx 2\nu$ and keep the $2S$th harmonic of $\beta_0 k$ small, so
   that $\Delta\beta/\beta$ stays small (Eq. 4, p. 2). With trim quadrupole
   pairs, use the unequal excitation $\delta k$ to cancel $J_{2S}$ (p. 2).
5. Quick estimate for a missing-magnet lattice: Eq. (9) gives $\gamma_t$ and
   $\eta_x$ from $p$, $e$, $S$, $\nu$, $R$ without detailed lattice
   calculation; agreement with DIMAT is good (Fig. 1, p. 2).
6. Watch the tune: $\gamma_t$ and $\eta_x$ depend on $1/(\nu^2 - S^2)$, so the
   tune shift caused by the modulation itself can dominate (p. 2).
7. In a combined-function modulated-drift lattice, put the symmetry points in
   the middle of focusing magnets, and cluster magnets toward the superperiod
   centre (B) so $\beta^{3/2}$ and $1/\rho$ are both high there (p. 2).
8. Among drift patterns, LSLS gives the lowest $\hat\beta_x$ and
   $\hat\eta_x$ and two long drifts per half superperiod; then increase
   $a - c$ to strengthen the $1/\rho$ modulation further (p. 2, Figs. 3-5).

## Relevance to the Booster replacement design

1. Circumference 474.2 m: the source example is 826.9 m ($R = 131.6$ m, note
   above). The scaling laws (Eqs. 2, 3, 9) apply at any size; the specific
   drifts and magnets do not (p. 1-2).
2. Peak dipole field below 1.4 T: the source gives no field values. My
   estimate for the ISR-magnet ring is about 1.3-1.35 T at 30 GeV (note in
   Modulated drift section), under assumptions stated there. Field indices of
   the ISR blocks are $-229.4$ and $+218.7$ (p. 2).
3. Stable TWISS: Fig. 7 gives a stable periodic solution with $\nu_x \approx 11$,
   $\nu_y \approx 10$ (Fig. 5) for the optimized lattice (p. 3).
4. Minimum spacing: shortest drift in the optimized lattice is
   $d = 1.55$ m (p. 3). No flange or component spacing rules are given.
5. 0.8 to 8 GeV: not covered (source is 30 GeV). Note (not in source): 8 GeV
   kinetic corresponds to $\gamma = 1 + 8/0.93827 = 9.53$, so the replacement
   needs real $\gamma_t > 9.53$ with margin, or imaginary $\gamma_t$.
6. No transition crossing: this is the main content. Rule: $S$ just above
   $\nu$, harmonic $a_S$ from bending and/or focusing modulation (p. 1);
   closed-form estimate Eq. (9) for missing-magnet lattices (p. 2); Figs. 1, 3,
   5 show how fast $\gamma_t$ rises and then goes through infinity (into
   imaginary values) as the modulation grows (p. 2-3).
7. RF real estate: the LSLS pattern gives 24 long drifts (of 5.63 and 4.64 m in
   the optimized case) in the ring, stated to suit rf cavities (p. 2-3).
8. Injection straight of at least 8 m: the longest drift in the example is
   5.63 m (p. 3), shorter than 8 m. A longer straight would need a different
   modulation or more drift length.
9. Tunnel width: not addressed.
10. Minimize peak beta: Figs. 4 and 5 quantify the cost of modulation:
    regular lattice $\hat\beta_x \approx 26$ m, $\hat\beta_y \approx 27.5$ m;
    optimized lattice $\hat\beta_x \approx 30$ m, $\hat\beta_y \approx 37.5$ m
    (read from figures, approx.). LSLS has the lowest $\hat\beta_x$ of the three
    patterns; $a - c$ near 0.2 m minimizes $\hat\beta_x$ in Fig. 5 (p. 3).

Does not apply directly: the 30 GeV energy, 100 uA current, ISR magnets,
$R = 131.6$ m, and the specific drift lengths. The method itself (superperiod
harmonic near the tune) is general.

## Caveats

- The source does not state $\gamma_t$ of the optimized lattice (Fig. 7). In
  Fig. 5 the $\gamma_t$ curve diverges at $a - c \approx 0.7$ m, while the
  optimized lattice has $a - c = 0.99$ m. Fig. 7 shows $\eta_x < 0$ over most
  of the magnets near B. Both suggest (my inference, not stated) that the
  optimized lattice may have $\alpha$ near zero or negative, i.e. very large or
  imaginary $\gamma_t$. The fixed $b$, $d$ used in Fig. 5 are not stated, so
  this comparison is not certain.
- Fig. 5 at $a - c = 1.0$ m reads $\hat\beta_x \approx 37$ m and
  $\hat\eta_x \approx 8.5$ m, while Fig. 7 shows $\hat\beta_x \approx 30$ m and
  $\hat\eta_x \approx 7.3$ m. The two figures may use different $b$, $d$ or a
  different definition of the abscissa; the source does not explain.
- Magnet length: the text says the ISR magnets are "divided in two blocks each
  2.5 m long" with field indices $-229.4$ and $+218.7$. Whether each F or D
  element in Fig. 2 is one 2.5 m block or a 5 m magnet is not stated; the
  arithmetic and Figs. 6-7 favour 5 m per F or D (note above).
- Field index sign convention and the units of $k(s)$ are not defined.
- Eq. (7) radicand is negative as printed for $\nu < S$; magnitude implied.
- The missing-magnet $a_S$ expression has $\nu^3$ where $\nu^{3/2}$ is needed
  for consistency with Eq. (9) (my check).
- Eq. (8) prefactor could not be reproduced from Eqs. (4), (6), (7); I get an
  extra $1/\nu$ (my check).
- Fig. 1 does not state $S$, $R$ or $\beta$; $S = 12$ is my inference.
- Fig. 3 line-style assignment (which dashed curve is $\gamma_t$ and which is
  $\eta_x$) is my reading, supported by the right-axis label and the text.
  A small extra mark near (2.9 m, 13) in Fig. 3 looks like a stray label; it
  is unreadable.
- Fig. 6 gap order could not be read reliably.
- Analysis is linear (Fourier/perturbation); no chromaticity, apertures,
  space charge or dynamic aperture discussed.

## References cited in the source

1. M.K. Craddock et al., IEEE Trans. NS-32 (to be published).
2. V.V. Vladimirski and E.K. Tarasov, Problems of Cyclic Accelerators, USSR Ac. of Sci., Moscow (1955).
3. H. Bruck et al., Proc. IX Int. Conf. High Energy Accelerators, SLAC, 1974, p.615.
4. L.C. Teng, Part. Accel. 4, 81 (1972).
5. L.C. Teng, NAL, TM-276 (1970).
6. S. Ohnuma, FNAL, $\bar{p}$ note no. 105 (1980).
7. W. Hardt, Proc. IX Int. Conf. High Energy Accelerators, SLAC (1974) 434.
8. LAMPF II proposal, LA-UR-84-3982 (1984). H.A. Thiessen, IEEE Trans. NS-32 (to be published).
9. J.I.M. Botman et al., IEEE Trans. NS-32 (to be published).
10. E.R. Courant and H.S. Snyder, Ann. of Physics 3 (1958) 1.
11. R.V. Servranckx and K.L. Brown, SLAC report 270, UL-28 (1984).
12. D. Franczak et al., IEEE Trans. NS-30 (1983) 2120.
