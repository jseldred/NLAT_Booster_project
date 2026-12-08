---
title: Design Method for High Energy Accelerator Without Transition Energy
authors: Dejan Trbojevic, David Finley, Rod Gerig, and Steve Holmes (Fermi National Accelerator Laboratory)
year: unknown
identifier: none (printed page numbers 1536-1538)
source_file: references/Trbojevic_Transition_Design.pdf
pages: 3
type: paper
topics: [transition-energy, momentum-compaction, fmc-lattice, lattice-design, injection, extraction]
---

# Design Method for High Energy Accelerator Without Transition Energy

Page numbers: PDF p. 1, 2, 3 carry the printed numbers 1536, 1537, 1538. All
references below use PDF page numbers.

## Summary

A three-page conference-style paper from Fermilab (p. 1) that gives a method to
design a ring with negative momentum compaction, so that $1/\gamma_t^2 < 0$,
$\gamma_t$ is imaginary, and the beam never crosses transition (p. 1). The
method works in normalized dispersion space $(\chi, \xi)$ obtained by Floquet's
transformation: outside dipoles the dispersion vector rotates at constant
amplitude, and dipoles change the amplitude (p. 1). Most dipoles are placed
where the normalized dispersion is in the third and fourth quadrants
($D < 0$), so the sum of $D$ over the dipoles is negative (p. 1). The basic
repetitive unit is two regular 55 degree FODO cells with six dipoles each plus
a low-beta cell with two dipoles; straight sections are low-beta insertions
without dipoles (p. 2). The worked example is a 3071 m ring (abstract: 150 GeV)
with $\gamma_t = i\,18.27$, dispersion between $-2.7$ and $+2.7$ m, peak
$\beta_x = 75$ m and $\beta_y = 78$ m (p. 1, p. 3). The authors state the
method applies to any ring regardless of size (p. 3).

## Key numbers

| quantity | value | units | context | page |
|---|---|---|---|---|
| bunch intensity for which transition is a major restriction | order of $10^{11}$ | protons per bunch | introduction, motivation | 1 |
| beam energy of detailed example | 150 | GeV | stated in abstract only | 1 |
| transition gamma of example | $i\,18.27$ (imaginary) | dimensionless | example ring | 3 |
| circumference of example | 3071 | m | example ring | 3 |
| radius of example | 488.8 | m | example ring | 3 |
| horizontal and vertical tunes | "slightly higher than 18" | dimensionless | example ring | 3 |
| dispersion range | $-2.7$ to $+2.7$ | m | example ring, maxima | 3 |
| natural chromaticity, horizontal | $-35.5$ | dimensionless | printed as $Q_x$ | 3 |
| natural chromaticity, vertical | $-26.8$ | dimensionless | printed as $Q_y$ | 3 |
| dispersion in straight section | less than 2 | m | example ring | 3 |
| peak $\beta_x$ | 75 | m | example ring | 3 |
| peak $\beta_y$ | 78 | m | example ring | 3 |
| phase advance per regular FODO cell (chosen) | 55 | degrees | compared with 64 and 90 | 1, 2 |
| dipoles per regular FODO cell | 6 | | repetitive unit | 2 |
| dipoles in low-beta cell | 2, in middle of cell | | repetitive unit | 2 |
| FODO cells per repetitive unit | 2 regular + 1 low-beta | | repetitive unit | 2 |
| phase advance kicker to septum | 90 | degrees | injection / fast extraction; also ES septum to magnetic septum for slow extraction | 2 |
| second example: circumference | 600 | m | one dipole per half cell | 3 |
| second example: dispersion maximum | 1 | m | 600 m ring | 3 |
| length of repetitive unit with straight section | about 270 | m | Fig. 4 (read from figure, approx.) | 3 |
| regular FODO cell length | about 44 | m | Fig. 4 (read from figure, approx.) | 3 |
| $\beta$ in regular cells, max / min | about 77 / 30 | m | Fig. 4 (read from figure, approx.) | 3 |

Note (not in source): $\gamma_t = i\,18.27$ corresponds to
$1/\gamma_t^2 = \Delta L/L \,/\, (\Delta p/p) \approx -3.0\times10^{-3}$, and
$3071\ \text{m}/(2\pi) = 488.8$ m, so the "radius" is the average radius
$C/2\pi$.

## Content

### Abstract (p. 1)

At relativistic energies, high energy accelerators must cross transition. At
transition the bunch length becomes very small and the momentum spread very
large. The paper prescribes a design method for a circular accelerator that
avoids transition, using Floquet's coordinate transformation of the dispersion
function, and gives a detailed example of a 150 GeV ring without transition
(p. 1).

### 1. Introduction (p. 1)

Transition is one of the major restrictions for high intensity beams (order
$10^{11}$ protons per bunch). At transition the bunch length becomes very small
while the momentum spread becomes very large. Transition occurs during
acceleration because of relativistic effects (p. 1).

Definition of transition gamma, eq. (1) (p. 1):

$$\frac{1}{\gamma_t^2} = \frac{\Delta L / L}{\Delta p / p} \qquad (1)$$

- $L$: total length (circumference) of the accelerator, m.
- $\Delta L$: difference in path length of an off-momentum particle, m. The
  source writes the off-momentum particle as "$(p-\Delta p)$".
- $\Delta p/p$: relative momentum deviation, dimensionless.

To avoid transition, $1/\gamma_t^2$ must be less than zero (p. 1).

Notation: the source does not use the symbol $\alpha_c$. Its quantity
$1/\gamma_t^2$ is the momentum compaction factor with the convention
$\Delta L/L = (1/\gamma_t^2)\,\Delta p/p$; a negative value means a negative
momentum compaction and an imaginary $\gamma_t$ (p. 1). The slip factor
$\eta$ is not discussed.

Dispersion is produced in dipoles, where higher (lower) momentum particles are
bent less (more). The transverse displacement of an off-momentum particle at
position $i$, eq. (2) (p. 1):

$$\Delta x_i = D_i \,\frac{\Delta p}{p} \qquad (2)$$

- $D_i$: horizontal dispersion at position $i$, m.
- $\Delta x_i$: horizontal displacement, m.

Total path length difference around the ring, eq. (3) as printed (p. 1):

$$\Delta L \simeq \sum_i D_i\,\theta_i \qquad (3)$$

- $D_i$: dispersion in dipole $i$, m.
- $\theta_i$: not defined in the source.

Note (not in source): $\theta_i$ is presumably the bending angle of dipole $i$
(rad), and as printed eq. (3) lacks the factor $\Delta p/p$; dimensionally it
gives $\Delta L/(\Delta p/p)$, so that $1/\gamma_t^2 = \sum_i D_i\theta_i / L$.

$1/\gamma_t^2$ is negative if the sum of the dispersion function through the
dipoles is negative; then $\gamma_t$ is imaginary (p. 1).

### 2. Design Method (p. 1)

The horizontal dispersion vector $(D_x,\ dD_x/ds,\ 1)$ is a general solution of
the inhomogeneous Hill equation of motion when horizontal and vertical motion
are treated separately (ref. [1]) (p. 1). A new vector $(\chi, \xi)$ is
defined (ref. [2]) by Floquet's coordinate transformation, eq. (4) (p. 1):

$$\chi \equiv \frac{D}{\sqrt{\beta}} \equiv A\sin\Phi, \qquad
\xi \equiv D'\sqrt{\beta} + \frac{D\,\alpha}{\sqrt{\beta}} \equiv A\cos\Phi \qquad (4)$$

- $D$: horizontal dispersion, m.
- $D' = dD/ds$: slope of the dispersion, dimensionless.
- $\beta$: horizontal betatron function, m.
- $\alpha$: Twiss parameter $\alpha$ (not the momentum compaction), dimensionless.
- $\Phi$: betatron phase, rad.
- $A$: amplitude of the normalized dispersion vector. Units not stated
  (Note (not in source): $\chi$, $\xi$ and $A$ have units of m$^{1/2}$).

The source calls $\beta$, $\alpha$ and $\Phi$ "the Twiss parameters" (p. 1).

Properties stated (p. 1):
- The amplitude $A$ changes only at a dipole, and the change is along the
  $\xi$-axis.
- Through all other elements, propagation is a change of the betatron phase
  $\Phi$ only (rotation at constant $A$), as shown in Fig. 1.
- To make the average horizontal dispersion through the dipoles negative,
  most dipoles should be placed in the lattice where the vector is in the
  third and fourth quadrants of the $(\chi, \xi)$ system (that is, $\chi < 0$,
  so $D < 0$).

**Fig. 1 (p. 1).** "Normalized dispersion function within two FODO cells: 90
(-*-), 64 (-o-), and 55 (-triangle-) degree phase advance per cell."
- Vertical axis: $D/\sqrt{\beta}$ (that is, $\chi$), range $-1$ to $1$.
  Horizontal axis: $(\alpha/\sqrt{\beta})D + \sqrt{\beta}D'$ (that is, $\xi$),
  range $-1.5$ to $1.5$. Units not printed.
- Legend: "55 Cells" (dashed, triangles), "64 Cells" (dashed, circles), "90
  Cells" (dotted, stars), and a solid line "55 Cells, But with the Dispersion
  plotted for the Periodic, Matched Solution".
- All curves are U-shaped: they start in the second quadrant near
  $\xi \approx -1.1$, $\chi \approx 0.5$, pass through the third and fourth
  quadrants, and end in the first quadrant near $\xi \approx 1.1$,
  $\chi \approx 0.5$ (read from figure, approx.).
- Minimum $\chi$ at $\xi = 0$: about $-0.42$, $-0.48$, $-0.59$ for the three
  dashed/dotted curves from top to bottom (read from figure, approx.). From the
  markers, the top curve appears to be 55 degrees and the bottom 90 degrees,
  but the markers are small and the assignment is not certain.
- A small ellipse is drawn at about $(\xi, \chi) = (0, 0.95)$. The text does not
  explain it.

### 3. Design of the Ring (p. 2)

- In a planar ring the horizontal dispersion usually follows the horizontal
  betatron function. For a regular matched FODO cell (Fig. 1) the oscillation
  of the normalized dispersion along the cell stays inside a small trapezoid in
  normalized dispersion space. The center of the trapezoid is on the
  $\chi$-axis above the origin, and the oscillations stay in the first and
  second quadrants of $(\xi, \chi)$ space (p. 2).
- Transitionless lattice designs up to then had high values of the dispersion
  function (p. 2).
- In a regular FODO cell the maximum dispersion depends on the phase advance
  per cell; higher phase advance (90 degrees per cell) gives smaller
  dispersion (p. 2).
- For a transitionless ring the choice of phase advance is different. The
  dispersion of two adjacent regular FODO cells is drawn in normalized
  dispersion space with the starting point in the second quadrant (p. 2).
- Fig. 1 shows two FODO cells for phase advances 55, 64 and 90 degrees per
  cell. Dipoles are vectors parallel to the $\xi$-axis pointing toward
  positive $\xi$. The dipoles are evenly distributed in the third and fourth
  quadrants by choosing a specific starting point in the second quadrant. At
  that starting point $D > 0$ and $D' < 0$ (p. 2).
- A phase advance of 55 degrees per cell is the best of the three "due to the
  lowest dispersion values at both ends of the plot" (p. 2).
- To close and match the dispersion and the betatron functions, a low-beta cell
  is used (p. 2).
- The highest horizontal dispersion in the low-beta cell is at the focusing
  quadrupoles. The two 55 degree FODO cells give the lowest starting value of
  horizontal dispersion for the low-beta cell (p. 2).
- Two regular adjacent FODO cells plus the low-beta cell, with all betatron
  functions matched, form the basic repetitive unit of the lattice without
  transition (p. 2).
- In Fig. 2, the third and fourth quadrants of $(\chi, \xi)$ space contain two
  FODO cells with six dipoles per cell. The low-beta cell occupies most of the
  two upper quadrants. Two dipoles are placed in the middle of the low-beta
  cell. Because $\beta_x$ is very small there, the effect of these two dipoles
  on the dispersion is very small (p. 2).

**Fig. 2 (p. 2).** "Normalized dispersion function within the repetitive
cell."
- Vertical axis: $\chi = D/\sqrt{\beta}$, range $-1.25$ to $1.25$. Horizontal
  axis: $\xi = \sqrt{\beta}D' + (\alpha/\sqrt{\beta})D$, range $-1.5$ to $1.5$.
  Units not printed.
- One closed curve. Upper part (low-beta cell): peak $\chi \approx 1.12$ at
  $\xi = 0$, shoulders near $(\pm 0.8, 0.8)$. Lower part (two FODO cells):
  minimum $\chi \approx -0.41$ at $\xi = 0$. Extent in $\xi$ about $-1.11$ to
  $+1.11$. Small breaks are visible at about $\xi \approx \pm 0.6$,
  $\chi \approx -0.3$ and at the right edge near $\chi \approx 0.15$ (all read
  from figure, approx.).

### 4. Design of the Straight Sections (p. 2)

- Ideal extraction and injection designs require 90 degrees of phase advance
  between the kickers and the magnetic septum (injection, fast extraction), or
  between the electrostatic septum and the magnetic septum (slow extraction)
  (p. 2).
- Transversely, the beam should not be limited by the physical aperture of the
  downstream element (p. 2).
- The straight sections are low-beta insertions without dipoles (p. 2).
- Two dipoles are taken out of the first half cell of the FODO cell to make room
  for kickers for extraction or injection (p. 2).
- Two more dipoles are removed from the end of the last half FODO cell to allow
  the dispersion match to the rest of the ring (p. 2).

**Fig. 3 (p. 2).** "Normalized dispersion function within the straight section
together with the two FODO cells."
- Axes as in Fig. 2.
- Upper arc (straight section): peak $\chi \approx 0.84$ at $\xi = 0$; it
  joins the lower part through near-vertical segments at
  $\xi \approx \pm 0.84$. Lower arc (FODO cells): minimum $\chi \approx -0.42$
  at $\xi = 0$. Two outer branches leave the junctions near
  $(\pm 0.84, -0.2)$ and end near $(\pm 1.1, 0.16)$ (all read from figure,
  approx.).

### Example ring (p. 3)

Fig. 4 shows $\beta_x$, $\beta_y$ and dispersion through the repetitive cell
with the straight section included (p. 3). Results stated for this example
(p. 3):
- $\gamma_t = i\,18.27$, an imaginary number. (The scan shows "$\gamma_t - i\
  18.27$"; the text says "is equal to", so the sign is "=".)
- Circumference 3071 m, radius 488.8 m.
- Horizontal and vertical tunes slightly higher than 18.
- Dispersion maxima between 2.7 and $-2.7$ m.
- Natural chromaticities $Q_x = -35.5$, $Q_y = -26.8$ (the source uses the
  symbol $Q$ for chromaticity here).
- Dispersion in the straight section less than 2 m.
- Maxima of the betatron functions: $\beta_x = 75$ m, $\beta_y = 78$ m.
- Other transitionless rings were designed as well. One ring had 600 m
  circumference, only one dipole per half cell, and a dispersion maximum of 1 m.
  No further details are given.

**Fig. 4 (p. 3).** "Betatron functions through the repetitive cell together
with the straight section."
- Top panel: dispersion (m), range about $-3$ to $+3$, versus position.
  Bottom panel: Beta (m), range 0 to 100, versus "Repetitive unit (length in
  meters)", 0 to about 270 m. The two beta curves are not labelled $x$ / $y$.
- Dispersion (read from figure, approx.): starts near $+0.9$ m at $s = 0$,
  falls to a plateau near $-2.6$ m over $s \approx 22$ to $65$ m with a bump to
  about $-2.3$ m near $s \approx 44$ m, rises to peaks of about $+2.8$ m at
  $s \approx 100$ and $132$ m with a flat part near $+2.05$ m between them
  ($s \approx 106$ to $128$ m). The same pattern repeats: plateau near
  $-2.6$ m over $s \approx 165$ to $210$ m (bump near $188$ m), peaks near
  $+2.8$ m at $s \approx 242$ and $265$ m with a flat part near $+1.9$ m
  between them ($s \approx 248$ to $258$ m).
- Beta (read from figure, approx.): regular FODO cells with maxima about
  77 m and minima about 30 m, the two planes crossing at about 49 m; maxima of
  one plane at $s \approx 22, 66$ m and of the other at $s \approx 44, 88$ m,
  so the FODO cell is about 44 m long. Around $s \approx 100$ to $132$ m: peaks
  of about 72 m at the ends, shoulders near 17 to 20 m, and a minimum of about
  6 to 8 m near $s \approx 117$ m. Around $s \approx 240$ to $268$ m: peaks of
  about 66 m at the ends and a minimum of about 2 to 7 m near
  $s \approx 252$ m.

Note (not in source): the figure does not label which region is the low-beta
cell and which is the straight section. Since the straight section has
dispersion below 2 m (p. 3), the region near $s \approx 240$ to $268$ m, with
flat dispersion near 1.9 m, is most likely the straight section, and the region
near $s \approx 100$ to $132$ m the low-beta cell. The 600 m ring and the
3071 m ring are both described as examples; Fig. 4 belongs to the 3071 m ring.

### Conclusion (p. 3)

- A simple design method for a high energy circular accelerator without
  transition is provided. It applies to any ring, regardless of size (p. 3).
- The absolute values of the maximum dispersion do not exceed 2.7 m, which is
  competitive with traditional lattice designs (p. 3).
- Stability of the betatron and dispersion functions was checked by introducing
  an error in the quadrupole gradient; no noticeable change in any of these
  functions was observed. The size of the error is not given (p. 3).

## Design recipes and rules

From p. 1 to p. 2:

1. Target $1/\gamma_t^2 = \Delta L/L\,/\,(\Delta p/p) < 0$, which requires the
   sum of the dispersion over the dipoles to be negative (eq. 1, 3; p. 1).
2. Work in normalized dispersion space, $\chi = D/\sqrt{\beta}$,
   $\xi = D'\sqrt{\beta} + D\alpha/\sqrt{\beta}$ (eq. 4). Outside dipoles the
   point $(\xi, \chi)$ rotates by the betatron phase advance at constant
   amplitude $A$; each dipole shifts the point along the $\xi$-axis toward
   positive $\xi$ (p. 1, p. 2).
3. Place most dipoles where the point is in the third and fourth quadrants
   ($\chi < 0$, so $D < 0$), distributed evenly over both quadrants (p. 1,
   p. 2).
4. Start the regular FODO cells at a point in the second quadrant ($D > 0$,
   $D' < 0$) chosen so that the dipoles fall evenly in the third and fourth
   quadrants (p. 2).
5. Use 55 degrees phase advance per FODO cell; of 55, 64 and 90 degrees it gives
   the lowest dispersion values at the ends of the two-cell section (p. 2).
   For a transitionless ring, do not use the conventional rule that higher
   phase advance (90 degrees) gives lower dispersion (p. 2).
6. Close the dispersion and match betatron functions with a low-beta cell. Put
   two dipoles in its middle where $\beta_x$ is small, so they barely change
   the dispersion. The repetitive unit is two regular FODO cells (six dipoles
   each) plus one low-beta cell, all matched (p. 2).
7. Straight sections: low-beta insertions without dipoles. Remove two dipoles
   from the first half cell of the FODO cell to make room for injection or
   extraction kickers, and two more from the end of the last half FODO cell to
   match the dispersion to the rest of the ring (p. 2).
8. Injection / extraction optics: 90 degrees phase advance from kicker to
   magnetic septum (injection, fast extraction), or from electrostatic septum
   to magnetic septum (slow extraction); the beam must not be limited by the
   aperture of the downstream element (p. 2).
9. Check robustness by applying a quadrupole gradient error and looking for
   changes in $\beta$ and $D$ (p. 3).

## Relevance to the Booster replacement design

Requirements from `master_prompt.txt`:

1. **Circumference 474.2 m.** The method is stated to apply to any ring
   regardless of size (p. 3). The detailed example is 3071 m (p. 3); a 600 m
   transitionless ring with one dipole per half cell and 1 m maximum dispersion
   is mentioned without details (p. 3). The 600 m case is the closest in size,
   but no lattice parameters are given for it.
2. **Peak dipole field below 1.4 T.** Not addressed. No magnet lengths, fields
   or gradients are given.
3. **Stable TWISS solution.** The example has matched, periodic optics, and the
   authors report no noticeable change in $\beta$ and $D$ under a quadrupole
   gradient error (p. 3). No MAD input is given.
4. **Minimum spacing between components.** Not addressed.
5. **0.8 to 8 GeV protons.** The example is 150 GeV (p. 1). The method itself
   does not depend on energy. Note (not in source): for protons, kinetic
   energy 0.8 GeV gives $\gamma \approx 1.85$ and 8 GeV gives
   $\gamma \approx 9.53$; an imaginary $\gamma_t$ avoids crossing for any
   $\gamma$.
6. **No transition crossing.** This is the main contribution: the full recipe
   for an imaginary $\gamma_t$ lattice using normalized dispersion space,
   dipole placement where $D < 0$, 55 degree FODO cells and a low-beta
   matching cell (p. 1 to p. 2). Example result: $\gamma_t = i\,18.27$ with
   $|D| \le 2.7$ m (p. 3).
7. **RF real estate for 20 Hz ramp.** Not addressed. Straight sections are
   dipole-free low-beta insertions (p. 2) and could hold RF, but the paper
   does not discuss RF. Note (not in source): the straight-section dispersion
   is up to 2 m (p. 3), not zero.
8. **Injection straight of at least 8 m.** Section 4 gives the injection
   layout rules: 90 degrees between kicker and septum, room for kickers made by
   removing two dipoles from the first half cell, dispersion match by removing
   two more (p. 2). The straight-section length is not stated. In Fig. 4 the
   flat-dispersion part of the presumed straight section is about 10 m long
   (read from figure, approx.; region identification is not labelled in the
   source).
9. **Fit in 10 ft tunnel with aisle.** Not addressed.
10. **Minimize peak beta.** Example peak $\beta_x = 75$ m, $\beta_y = 78$ m
    with FODO cells about 44 m long (read from figure, approx.) (p. 3). The
    low-beta cell and straight section have $\beta$ minima of a few m and
    peaks of about 66 to 72 m at their ends (Fig. 4, read from figure, approx.).
    A Booster-size ring would have much shorter cells; the paper gives no
    scaling of $\beta$ with cell length.

Parts that do not apply directly: the 150 GeV energy and 3071 m circumference
of the example, its tunes near 18, and its chromaticities (p. 1, p. 3).

## Caveats

- Eq. (3) as printed lacks the factor $\Delta p/p$, and $\theta_i$ is not
  defined in the source (p. 1).
- Units of $\chi$, $\xi$, $A$ and of the axes of Fig. 1 to 3 are not printed.
- Fig. 1 curve-to-phase-advance assignment from the markers is uncertain at the
  print resolution. The small ellipse near $(0, 0.95)$ in Fig. 1 is not
  explained.
- The statement that 55 degrees gives "the lowest dispersion values at both
  ends of the plot" (p. 2) is not quantified.
- Fig. 4 does not label which beta curve is $x$ and which is $y$, nor which
  region is the low-beta cell and which the straight section.
- The number of repetitive units in the 3071 m ring, magnet lengths, number of
  dipoles in the ring, and the size of the quadrupole gradient error used in
  the stability check are not given.
- No year, conference name or report number is printed. The PDF is a scanned
  image with a poor text layer; all values were checked against page images.
- The affiliation carries a footnote marker "*" whose footnote text is not on
  the pages.

## References cited in the source

(1) E.D. Courant and H.S. Snyder, "Theory of the Alternating Gradient
Synchrotron," Ann. Phys 3, 1(1958). (p. 3)

(2) D. Trbojevic and R. Gerig, "Design and Commissioning of the DO Vertical
Nondispersive Overpass in the Fermilab Main Ring", Proceedings of the 1989 IEEE
Particle Accelerator Conference, March 20-23, 1989, Chicago, Illinois,
pp.1891-1833. (p. 3; page range as printed)
