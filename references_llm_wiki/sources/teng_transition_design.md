---
title: Infinite Transition-Energy Lattice Using π-Straight Sections
authors: L. C. Teng (National Accelerator Laboratory)
year: 1971 (dated July 16, 1971)
identifier: FN-232, 0402 (NAL Fermilab Note)
source_file: references/Teng_Transition_Design.pdf
pages: 16
type: paper
topics: [transition-energy, momentum-compaction, fmc-lattice, lattice-design, apertures]
---

# Infinite Transition-Energy Lattice Using π-Straight Sections

PDF page numbers equal the printed page numbers (page 1 carries no printed number; pages 2 to 16 are printed "-2-" to "-16-"). Pages 1 to 12 are typed text; pages 13 to 16 are rotated SYNCH computer printouts (scanned, low quality; the PDF text layer is unusable for them, all numbers below were read from 300 dpi images and checked by transport, see Caveats).

## Summary

A 1971 NAL technical note. Teng shows that the momentum compaction of an alternating-gradient (AG, FODO) ring can be driven to zero (infinite $\gamma_t$) or made negative (imaginary $\gamma_t$) without reverse bending, by inserting $N$ "π-straight sections" (matched straight sections whose horizontal transfer matrix is $-I$, phase advance π) at symmetric locations (p. 1, p. 3). The geometric argument (Sec. I) is that a straight section over an outward swing of the off-momentum orbit removes a positive path-length contribution (p. 2 to 3). A 3×3 matrix dispersion formalism (Sec. II) gives the change of the periodic dispersion caused by the insertions in closed form, Eq. (12), and the condition for zero momentum compaction, Eq. (13), which depends on the phase advance μ of the arc between insertions through $1/\cos(\mu/2)$ (p. 4 to 9). A crude estimate gives $\mu/2 \approx \tan(\mu/2)$ and the approximate maximum tune for a given $N$, Eq. (21) and a table (p. 10 to 11). Example: the 400 GeV NAL main ring FODO cells with 6 π-insertions (15 normal cells between insertions) gives $\nu_x=17.772$, $\nu_y=17.818$ and $\gamma_t^2=-1811$ (insertions at mid-D) or $-4778$ (mid-F), i.e. a small negative momentum compaction, an overshoot attributed to $\nu_x$ being closer to 18 than to $18-\tfrac14$ (p. 11 to 12). The stated drawback is large β and very large dispersion (about 45 m against 5.3 m in the normal cells) at the insertions, which can be reduced by more insertions (6 to 9) (p. 12). Full SYNCH printouts of the cell and superperiod are given (p. 13 to 16).

## Key numbers

| quantity | value | units | context | page |
|---|---|---|---|---|
| beam energy of example | 400 | GeV | NAL main ring, infinite-$\gamma_t$ design | 11 |
| $B\rho$ | 13373.8188 | kG·m | SYNCH input BRHO (= 1337.38 T·m) | 13, 15 |
| orbit radius | 988.0 | m | average radius of the example ring | 12 |
| circumference | 6207.83 | m | Note (not in source): $6\times1034.63862$ m | 14 |
| dipole field | 19.225 (19.225214) | kG | = 1.9225 T | 12, 13 |
| quadrupole gradient | ±213.0 | kG/m | = ±21.3 T/m, same in cells and insertions | 12, 13 |
| dipole length | 6.0706 | m | element B | 13 |
| quadrupole half-length (element QF, QD) | 1.0668 | m | full normal-cell quad = 2 elements = 2.1336 m | 13 |
| drifts O, OO, OOO, OOOO | 0.3048, 2.1082, 4.2672, 29.183356 | m | SYNCH elements O, 00, 000, 0000 | 13 |
| normal FODO cell length | 59.4868 | m | QD centre to QD centre, 8 dipoles | 13 |
| bend angle per cell | 0.06981317 | rad | THETA of cell (= $2\pi/90$) | 15 |
| cell phase advance | 0.16413848 (x), 0.16464660 (y) | 2π | QX, QY per cell (59.09°, 59.27°) | 13, 15 |
| $\gamma_t^2$ of a ring of normal cells | 204.27 | – | $\gamma_t=14.29$ (Note, not in source) | 13, 15 |
| π-insertion length | 142.33662 | m | one π-straight section | 14, 16 |
| π-insertion phase advance | 0.50000 (x and y) | 2π | i.e. π in both planes | 14, 16 |
| number of insertions $N$ | 6 | – | superperiodicity 6 | 11, 14 |
| normal cells between insertions | 15 | – | | 11, 14 |
| superperiod length | 1034.63862 | m | insertion + 15 cells | 14, 16 |
| $\nu_x$, $\nu_y$ | 17.772, 17.818 | – | with insertions | 12, 14 |
| $\gamma_t^2$, mid-D insertion | −1811 (−18.110997E+02) | – | negative momentum compaction | 12, 14 |
| $\gamma_t^2$, mid-F insertion | −4778 (−47.781238E+02) | – | negative momentum compaction | 12, 16 |
| $\alpha_c=1/\gamma_t^2$ | +4.895e−3, −5.52e−4, −2.09e−4 | – | normal ring, mid-D, mid-F; Note (not in source) | – |
| max $\beta_x$, $\beta_y$, $D$ in normal cell | 102.908, 102.626, 5.313 | m | unperturbed cell | 13 |
| max $\beta_x$, $\beta_y$, $D$, mid-D | 179.86, 281.45, 44.53 | m | all in the π-insertion | 14 |
| max $\beta_x$, $\beta_y$, $D$, mid-F | 282.08, 179.88, 45.62 | m | $\beta$ in insertion, $D$ max in normal cell | 16 |

## Content

### Introduction (p. 1)

- It is known that reverse bending can push $\gamma_t$ (transition γ) to ∞ (Vladimirski and Tarasov 1955) (p. 1).
- The note shows that the same can be done by inserting π-straight sections (Garren, Frascati 1965). The effect was noticed in the lattice of the 500 MeV booster proposed for the Argonne ZGS (ANL proposal, June 1969) (p. 1).

### I. Geometrical observation (p. 2 to 3)

**Figure 1 (p. 2).** Schematic, no axes or units. The on-momentum closed orbit is drawn stretched out as a straight horizontal line L. The off-momentum closed orbit is a sinusoid (about 3 periods drawn) oscillating about a dashed line $L_p$ (the mean orbit) drawn slightly above L. Points A, B, C mark successive crossings of the oscillation with $L_p$; AB is a swing below $L_p$ (inward), BC a swing above (outward).

Argument (p. 2 to 3):
- In an AG lattice, with the curvature of L (say downward), an inward-swing section AB of the off-momentum orbit has a negative first-order length increment; an outward-swing section BC has a positive one.
- The net orbit-length increment is generally positive but small, roughly that of the mean orbit $L_p$. So an AG lattice has a small dispersion orbit-length increment, hence a large momentum compaction. (The source uses "momentum compaction" for the ratio $(\Delta p/p)/(\Delta C/C)$ in this sentence, so that small path-length change means large momentum compaction and infinite $\gamma_t$ means "∞ momentum compaction"; see Caveats.)
- Reverse bending: if the curvature of L is reversed over BC, the increment over BC becomes negative; AB + BC then has a large negative value. A few such reverse bends can cancel the small positive net increment, giving zero total dispersion orbit-length increment, "∞ momentum compaction" and infinite $\gamma_t$ (p. 3).
- Variant: make the curvature zero over BC, i.e. make BC a π-straight section. The increment over BC is then zero and AB + BC still has a large negative value, roughly half that with reverse bending. Zero total increment and infinite $\gamma_t$ can still be reached (p. 3).
- Practical advantages over reverse bending: (a) no reverse bending magnet; (b) long straight sections are needed anyway for injection, extraction, rf cavities, etc. (p. 3).
- Any matched long straight section with phase advance close to π can be used over BC; the π-straight section is the simplest to analyse (p. 3).

### II. Dispersion formalism (p. 4 to 5)

The 3×3 horizontal optics-dispersion transfer matrix (Eq. 1, p. 4):

$$\begin{pmatrix} a & b & e\\ c & d & f\\ 0&0&1\end{pmatrix} \equiv (M|D),\qquad M=\begin{pmatrix}a&b\\c&d\end{pmatrix},\quad D=\begin{pmatrix}e\\f\end{pmatrix}$$

$M$ is the 2×2 optics transfer matrix, $D$ the dispersion transfer vector. Rules (p. 4 to 5):

(a) For a dispersion vector $(\xi,\xi',1)^T$ written $\Xi=(\xi,\xi')^T$:
$$(M|D)\,\Xi = M\Xi + D \quad (2)$$
(b) $$(M_2|D_2)(M_1|D_1) = (M_2M_1\,|\,M_2D_1+D_2) \quad (3)$$
(c) $$(M|D)^n = \big(M^n\,|\,(1-M^n)(1-M)^{-1}D\big) \quad (4)$$
(d) If $(M|D)$ spans one periodicity cell and $X=(x,x')^T$ is the periodic dispersion vector (conventionally $(x_p,x_p')$; subscript $p$ dropped since only dispersion is treated), then $(M|D)X = MX + D = X$ and
$$D=(1-M)X. \quad (5)$$
(e) For the π-straight section the optics-dispersion transfer matrix is $(-1|0)$, i.e. $M=-I$, $D=0$ (p. 5).

Notation: $x$ is the dispersion function (orbit displacement per unit $\Delta p/p$), $x'$ its derivative; units not stated in the text. Note (not in source): in the SYNCH printouts it is XEQ, and its values are consistent with metres (the normal-cell $\gamma_t^2=204.3$ follows from $D\approx4.2$ m in the bends).

### III. Effect of π-straight section insertion (p. 5 to 9)

**Figure 2 (p. 5).** Schematic of a line of repetition lengths. Thick vertical bars at A′, A, B and a fourth one to the right mark the (future) insertion locations. P lies just after A′, Q just after B; dashed marks at P, at the homologous point after A, and at Q. Labelled spans: $(M_1|D_1)$ from A′ to P; $(M_2|D_2)$ from P to A; $(M_A|D_A)$ from A to B; $(M_P|D_P)$ from P to the homologous point one repetition length later. An arrow points right from Q. A to B is one repetition length, which may contain many cells (p. 5).

Without insertion, from A to B (p. 5 to 6):
$$(M_A|D_A) = (M_2|D_2)(M_1|D_1) = (M_2M_1\,|\,M_2D_1+D_2)$$
$$M_2D_1 + D_2 = D_A = (1-M_A)X_A \quad (6)$$
From P to Q (two repetition lengths):
$$(M_P|D_P)^2 = (M_1|D_1)(M_2|D_2)(M_1|D_1)(M_2|D_2) = (M_1M_2M_1M_2\,|\,M_1M_2M_1D_2+M_1M_2D_1+M_1D_2+D_1)$$
$$M_1M_2M_1D_2+M_1M_2D_1+M_1D_2+D_1 = (1-M_P^2)X_P \quad (7)$$
Insert π-straight sections at A, B and all homologous locations. New P to Q matrix (p. 6):
$$(M_1|D_1)(-1|0)(M_2|D_2)(M_1|D_1)(-1|0)(M_2|D_2) = (M_1M_2M_1M_2\,|\,M_1M_2M_1D_2-M_1M_2D_1-M_1D_2+D_1)$$
New periodic dispersion vector at P, $\bar X_P=(\bar x,\bar x')^T_P$:
$$(1-M_P^2)\bar X_P = M_1M_2M_1D_2-M_1M_2D_1-M_1D_2+D_1 = M_1M_2M_1D_2+M_1M_2D_1+M_1D_2+D_1-2M_1(M_2D_1+D_2) = (1-M_P^2)X_P - 2M_1(1-M_A)X_A \quad (8)$$
$$\Delta X_P \equiv \bar X_P - X_P = -2(1-M_P^2)^{-1}M_1(1-M_A)X_A \quad (9)$$
Simplification (p. 7), with μ the phase advance across one repetition length, not including the π-insertion:
$$(1-M_P^2)^{-1} = \frac{1-M_P^{-2}}{4\sin^2\mu}$$
$$(1-M_P^{-2})M_1 = (1-M_2^{-1}M_1^{-1}M_2^{-1}M_1^{-1})M_1 = M_1(1-M_1^{-1}M_2^{-1}M_1^{-1}M_2^{-1}) = M_1(1-M_A^{-2})$$
$$(1-M_A^{-2})(1-M_A) = (2-M_A-M_A^{-1})(1+M_A^{-1}) = 2(1-\cos\mu)(M_A^{1/2}+M_A^{-1/2})M_A^{-1/2} = 4\cos\tfrac{\mu}{2}(1-\cos\mu)M_A^{-1/2}$$
where $M_A^{-1/2}$ is $M_A$ with the phase advance μ replaced by $-\mu/2$. Altogether:
$$\Delta X_P = -2(1-M_P^2)^{-1}M_1(1-M_A)X_A = -\frac{1}{2\sin^2\mu}M_1(1-M_A^{-2})(1-M_A)X_A = -\frac{1}{\cos\frac{\mu}{2}}M_1M_A^{-1/2}X_A \quad (10)$$
$M_1$ is the matrix from the beginning of the repetition length (A′) to P; $M_A^{-1/2}$ reduces its phase advance by μ/2, so (p. 8):
$$M_1M_A^{-1/2} = \begin{pmatrix} \sqrt{\frac{\beta_P}{\beta_A}}(\cos\phi_P+\alpha_A\sin\phi_P) & \sqrt{\beta_A\beta_P}\sin\phi_P\\[4pt] -\frac{1}{\sqrt{\beta_A\beta_P}}\big[(\alpha_P-\alpha_A)\cos\phi_P+(1+\alpha_A\alpha_P)\sin\phi_P\big] & \sqrt{\frac{\beta_A}{\beta_P}}(\cos\phi_P-\alpha_P\sin\phi_P)\end{pmatrix} \quad (11)$$
with $\phi_P$ = (phase advance from A′ to P) − μ/2. All $\alpha_A,\beta_A,\alpha_P,\beta_P$ and phases are values before insertion of the π-straight sections. Taking the first row and dropping subscript P (P is the running point):
$$\Delta x = \bar x - x = -\frac{\sqrt\beta}{\cos\frac{\mu}{2}}\left[(\cos\phi+\alpha_A\sin\phi)\frac{x_A}{\sqrt{\beta_A}} + \sin\phi\,\sqrt{\beta_A}\,x_A'\right] \quad (12)$$
with φ = (phase from the beginning of the repetition length) − μ/2 = phase measured from the "middle" of the repetition length. Eq. (12) can also be derived by matching orbit-equation solutions with inversions at A, B, ...; the author considers the above derivation the shortest (p. 8).

New dispersion orbit-length increment per repetition length with the π-insertions (the increment in the π-straight itself is zero) (p. 9):
$$\int_{-\mu/2}^{\mu/2}\frac{\bar x}{\rho}\beta\,d\phi = \int_{-\mu/2}^{\mu/2}\frac{x}{\rho}\beta\,d\phi + \int_{-\mu/2}^{\mu/2}\frac{\Delta x}{\rho}\beta\,d\phi = \int_{-\mu/2}^{\mu/2}\frac{x}{\rho}\beta\,d\phi - \frac{1}{\cos\frac{\mu}{2}}\left[(C+\alpha_AS)\frac{x_A}{\sqrt{\beta_A}} + S\sqrt{\beta_A}\,x_A'\right] \quad (13)$$
$$C\equiv\int_{-\mu/2}^{\mu/2}\frac{\beta^{3/2}}{\rho}\cos\phi\,d\phi,\qquad S\equiv\int_{-\mu/2}^{\mu/2}\frac{\beta^{3/2}}{\rho}\sin\phi\,d\phi$$
$\rho=\rho(\phi)$ is the radius of curvature of the on-momentum orbit. Note (not in source): $\beta\,d\phi = ds$, so the left side is $\oint x/\rho\,ds$ per repetition length, i.e. the path-length change per unit $\Delta p/p$, proportional to $\alpha_c$.

Because of the denominator $\cos(\mu/2)$, a suitable choice of μ lets the second term cancel the first: zero dispersion orbit-length increment, infinite $\gamma_t$ (p. 9).

### IV. Crude estimate and examples (p. 9 to 12)

Assume the π-straights are inserted where $\alpha_A=0$, hence $x_A'=0$. Zero increment from Eq. (13) gives (p. 9 to 10):
$$\int_{-\mu/2}^{\mu/2}\frac{x}{\rho}\beta\,d\phi = \frac{C}{\cos\frac{\mu}{2}}\frac{x_A}{\sqrt{\beta_A}} \quad (14)$$
Crude estimates, with ⟨ ⟩ "some kind of average" over the periodicity length from −μ/2 to μ/2:
$$C \approx \left\langle\frac{\beta^{3/2}}{\rho}\right\rangle\int_{-\mu/2}^{\mu/2}\cos\phi\,d\phi = 2\left\langle\frac{\beta^{3/2}}{\rho}\right\rangle\sin\frac{\mu}{2} \quad (15)$$
$$\int_{-\mu/2}^{\mu/2}\frac{x}{\rho}\beta\,d\phi \approx \left\langle\frac{\beta^{3/2}}{\rho}\right\rangle\left\langle\frac{x}{\sqrt\beta}\right\rangle\int d\phi = \left\langle\frac{\beta^{3/2}}{\rho}\right\rangle\left\langle\frac{x}{\sqrt\beta}\right\rangle\mu \quad (16)$$
Assuming the two averages of $\beta^{3/2}/\rho$ are roughly equal, and since $x/\sqrt\beta$ is more or less constant in a normal lattice, $\langle x/\sqrt\beta\rangle\approx x_A/\sqrt{\beta_A}$, Eqs. (14) to (16) give
$$\frac{\mu}{2}\approx\tan\frac{\mu}{2}. \quad (17)$$
Let $\mu=(2n-1)\pi-2\pi\varepsilon$, $n$ integer. Then $\tan(\mu/2)=\cot(\varepsilon\pi)$ and $2\pi\nu = N(\mu+\pi) = 2\pi nN - 2\pi\varepsilon N$, so
$$\nu = nN-\varepsilon N \quad (18)$$
where $N$ is the number of symmetrically inserted π-straight sections and ν the betatron tune including the π-insertions (p. 10 to 11). "In the first place ν must have a value (integer) ± 1/4." Setting $\varepsilon N=1/4$:
$$\varepsilon=\frac{1}{4N} \quad (19)$$
"and that the integral part of ν must be a multiple of N" (p. 11). Solving (18) for n and inserting in μ:
$$\mu = 2\pi\left(\frac{\nu}{N}-\frac12\right) \quad (20)$$
Substituting (19) and (20) in (17):
$$\nu \approx N\left(\frac12+\frac1\pi\cot\frac{\pi}{4N}\right) \quad (21)$$
This gives an approximate upper limit of ν for a given number N of π-insertions (p. 11):

| N | ν | N | ν |
|---|---|---|---|
| 1 | 0.82 | 6 | 17.5 |
| 2 | 2.54 | 7 | 23.3 |
| 3 | 5.06 | 8 | 29.9 |
| 4 | 8.40 | 9 | 37.2 |
| 5 | 12.5 | 10 | 45.4 |

Note (not in source): Eq. (21) recomputed gives 0.818, 2.537, 5.064, 8.401, 12.549, 17.507, 23.276, 29.855, 37.245, 45.445, consistent with the table. On "the integral part of ν must be a multiple of N": with $\nu=nN-\tfrac14$ it is $\nu+\tfrac14$ (the nearest integer above), not the integral part, that is a multiple of N; the example (ν ≈ 18 − 1/4 with N = 6) follows this reading.

**Example (p. 11 to 12).** FODO cells similar to those of the NAL main ring, 6 (N = 6) π-straight sections, infinite-$\gamma_t$ lattice for 400 GeV, ν ≈ 18 − 1/4 (n = 3). 15 normal cells between two π-insertions. SYNCH results at 400 GeV (p. 12):

| parameter | value |
|---|---|
| orbit radius | 988.0 m |
| bending magnet field | 19.225 kG |
| quadrupole field gradient | ±213.0 kG/m |
| $\nu_x$ | 17.772 |
| $\nu_y$ | 17.818 |
| $\gamma_t^2$ | −1811 (π-insertion at mid-D), −4778 (mid-F) |

- SYNCH prints $\gamma_t^2$ instead of $\gamma_t$, which may be imaginary. The two values correspond to π-straights inserted in the middle of the defocusing or the focusing quadrupoles (p. 12).
- The large negative $\gamma_t^2$ (instead of ∞) means the dispersion orbit-length increment was over-reduced and is slightly negative in both cases (negative momentum compaction), "presumably because the $\nu_x$ values chosen are closer to 18 than 1/4" (p. 12). Note (not in source): the source's sign convention is $\gamma_t^2 = 1/\alpha_c$ with $\alpha_c=(\Delta C/C)/(\Delta p/p)$, so $\gamma_t^2<0$ means $\alpha_c<0$ and imaginary $\gamma_t$.
- Note (not in source): per repetition length (15 cells) $\mu = 15\times0.16413848\times2\pi = 15.470$ rad; Eq. (20) with ν = 17.75 gives 15.446 rad. With n = 3, ε = 0.0379 against the design 1/(4N) = 0.0417.
- β-values are rather large in the π-straight sections; this is inherent in the design of the π-straight section (p. 12).
- Serious drawback: the very large local maximum of $x$ ($x_p$ or $x_{eq}$, the dispersion), which makes stringent demands on the magnet aperture there. This is inherent in the method used to compensate the dispersion orbit-length increase. The local maxima can be reduced by increasing the number of π-insertions (say from 6 to 9) (p. 12).
- SYNCH was modified by J. MacLachlan to print $\gamma_t^2$ (p. 12).

### SYNCH printouts (p. 13 to 16)

Header on p. 13 and p. 15: "SYNCH RUN MR01 / MAIN RING WITH NEW L S INSERTION FOR HIGH GAMMA-T"; handwritten "MID-D INSERTION" (p. 13, 14) and "MID-F INSERTION" (p. 15, 16). Units are not printed; SYNCH conventions as read here: lengths in m, fields in kG, gradients in kG/m, Bρ in kG·m (Note (not in source): $B\rho=13373.8188$ kG·m = 1337.38 T·m corresponds to p = 400.94 GeV/c, i.e. kinetic energy 400 GeV for protons; $\rho=B\rho/B=695.64$ m; dipole bend angle $6.0706/695.64=8.7266$ mrad $=2\pi/720$; 720 dipoles in the ring).

**Element definitions (p. 13, identical on p. 15):**

| SYNCH name | type | length (m) | strength | notes |
|---|---|---|---|---|
| GF | parameter | – | 213. (kG/m) | focusing gradient |
| GD | parameter | – | −213. (kG/m) | defocusing gradient |
| BRHO | parameter | – | 13373.8188 (kG·m) | |
| BO | parameter | – | 19.225214 (kG) | dipole field |
| B | MAG | 6.0706 | gradient 0., field BO | dipole |
| QF | MAG | 1.0668 | gradient GF, field 0. | half of a normal-cell F quad |
| QD | MAG | 1.0668 (see Caveats) | gradient GD, field 0. | half of a normal-cell D quad |
| O | DRF | 0.3048 | – | drift between dipoles |
| OO | DRF (printed "00") | 2.1082 | – | drift quad to dipole |
| OOO | DRF (printed "000") | 4.2672 | – | drift between QF and QD blocks in insertion |
| OOOO | DRF (printed "0000") | 29.183356 | – | long drift in insertion |

**Normal cell C (p. 13, mid-D version), 22 elements, CYC 22, length 59.4868 m:**

QD OO B O B O B O B O QF QF OO B O B O B O B O QD

i.e. half-QD (1.0668) – OO (2.1082) – 4×[B (6.0706) – O (0.3048)] – QF (2.1336, two elements) – OO – 4×[B – O] – half-QD. Half-cell 29.7434 m. On p. 15 (mid-F) the same cell is listed starting from the QF centre: QF OO B O B O B O B O QD QD OO B O B O B O B O QF.

**Straight cell CSTR (π-insertion, p. 15 bottom, same in both cases), 22 elements, length 142.33662 m:**

OOOO QF QF QF QF OOO QD QD QD QD OOOO OOOO QF QF QF QF OOO QD QD QD QD OOOO

i.e. 29.1834 m drift – QF block 4.2672 m – 4.2672 m drift – QD block 4.2672 m – 2×29.1834 m drift – QF block – 4.2672 m drift – QD block – 29.1834 m drift. Each quad block is 4 elements of 1.0668 m at the normal-cell gradient ±213 kG/m. Symmetry point at s = 71.16831 m.

**Superperiod S (p. 14, p. 16):** "SUPERPERIOD CONSISTS OF CSTR + 15C", CYC 37, 6 superperiods: CSTR followed by 15 normal cells C. Length 1034.63862 m. In the mid-D case the superperiod (and CSTR) starts at the centre of a QD of the normal lattice; in the mid-F case at the centre of a QF. In both cases the first quad block after the 29.18 m drift is a QF block.

Column meaning in the tables below: s (m) at the end of the element named; ψ = PSIX, PSIY, phase advance in units of 2π (Note (not in source): identified because ψ at the cell end equals QX, QY); β (m), α; D = XEQ (dispersion, m), D′ = DXEQ. The printouts also have columns "BETAX" (second occurrence), YEQ, DYEQ and "RET". They are omitted here: the second BETAX column is $\sqrt{\beta_x}$ (checked on every row), RET is $\sqrt{\beta_y}$ truncated to one decimal (checked), YEQ and DYEQ are 0.00000 on every row. These identifications are mine. A dagger (†) marks a digit that is unclear in the scan; the value given is the one that agrees with a transport check (Note (not in source): thick-lens transport of the listed elements with $k=213/13373.8188=0.015927$ m⁻², starting from row 0, reproduces the insertion rows to 5 digits in x and to about 0.01 % in y).

#### Normal cell, mid-D start (p. 13)

| pos | s (m) | elem | ψx | βx | αx | D | D′ | ψy | βy | αy |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | 0.00000 | – | 0.00000 | 35.3506 | −.000 | 3.23260 | .00105 | 0.00000 | 102.6260 | .000 |
| 1 | 1.06680 | QD | .00477 | 36.0276 | −.638 | 3.26306 | .05615 | .00166 | 100.7878 | 1.713 |
| 2 | 3.17500 | OO | .01374 | 38.8932 | −.721 | 3.38143 | .05615 | .00512 | 93.7404 | 1.630 |
| 3 | 9.24560 | B | .03593 | 49.0846 | −.958 | 3.74877 | .06487 | .01662 | 75.3782 | 1.394 |
| 4 | 9.55040 | O | .03691† | 49.6722 | −.970 | 3.76854 | .06487 | .01727 | 74.5319 | 1.382 |
| 5 | 15.62100 | B | .05423 | 62.8877 | −1.207 | 4.18885 | .07360 | .03184 | 59.1817 | 1.146 |
| 6 | 15.92580 | O | .05500 | 63.6272 | −1.219 | 4.21128 | .07360 | .03266 | 58.4867 | 1.134 |
| 7 | 21.99640 | B | .06856 | 79.8659 | −1.456 | 4.68457 | .08233 | .05130 | 46.1534 | .897 |
| 8 | 22.30120 | O | .06917 | 80.7582 | −1.468 | 4.70966 | .08233 | .05236 | 45.6100 | .885 |
| 9 | 28.37180 | B | .07993 | 100.0221 | −1.705 | 5.23593 | .09105 | .07619 | 36.2975 | .648 |
| 10 | 28.67660 | O | .08041 | 101.0653 | −1.717 | 5.26368 | .09105 | .07753 | 35.9058 | .637 |
| 11 | 29.74340 | QF | .08207 | 102.9083 | −.000 | 5.31289 | .00107 | .08232 | 35.2307 | .000 |
| 12 | 30.81020 | QF | .08373 | 101.0653 | 1.717 | 5.26595 | −.08894 | .08711 | 35.9055 | −.636 |
| 13 | 32.91840 | OO | .08717 | 93.9986 | 1.635 | 5.07845 | −.08894 | .09611 | 38.7630 | −.719 |
| 14 | 38.98900 | B | .09864 | 75.5902 | 1.398 | 4.56504 | −.08021 | .11837 | 48.9306 | −.956 |
| 15 | 39.29380 | O | .09929 | 74.7418 | 1.386 | 4.54059 | −.08021 | .11935 | 49.5169 | −.968 |
| 16 | 45.36440 | B | .11391 | 59.3576 | 1.149 | 4.08015 | −.07148 | .13673 | 62.7044 | −1.204 |
| 17 | 45.66920 | O | .11464 | 58.6611 | 1.137 | 4.05836 | −.07148 | .13750 | 63.4423 | −1.216 |
| 18 | 51.73980 | B | .13322† | 46.3013 | .899 | 3.65090 | −.06276 | .15110 | 79.6455 | −1.453 |
| 19 | 52.04460 | O | .13427 | 45.7563 | .888 | 3.63177 | −.06276 | .15171 | 80.5346 | −1.465 |
| 20 | 58.11520 | B | .15803 | 36.4204 | .650 | 3.27729 | −.05403 | .16250 | 99.7483 | −1.700 |
| 21 | 58.42000 | O | .15937 | 36.0276 | .638 | 3.26082 | −.05403 | .16298 | 100.7885 | −1.712 |
| 22 | 59.48680 | QD | .16414 | 35.3506 | .000 | 3.23260 | .00105 | .16465 | 102.6260 | .000 |

Cell summary (p. 13; p. 15): THETA = .06981317 rad (p. 15; the p. 13 copy is blurred), QX = .16413848, QY = .16464660, GAMMA-T SQUARE = 20.42716 E+01 (last digit printed 5 on p. 13 and 6 on p. 15 as read). MAXIMA: BETAX(11) = 102.90832138, XEQ(11) = 5.31289263, BETAY(1) = 102.62603720 (index as printed).

#### Normal cell, mid-F start (p. 15)

Same cell starting at the QF centre. Rows 0 to 11 equal rows 11 to 22 of the table above, rows 11 to 22 equal rows 0 to 11 (to within one unit in the last printed digit, e.g. βx 46.3010 here against 46.3013 on p. 13), except the phases, which are:

| pos | s (m) | elem | ψx | βx | ψy | βy |
|---|---|---|---|---|---|---|
| 0 | 0.00000 | – | 0.00000 | 102.9083 | 0.00000 | 35.2307 |
| 1 | 1.06680 | QF | .00166 | 101.0653 | .00479 | 35.9056 |
| 2 | 3.17500 | OO | .00510 | 93.9986 | .01379 | 38.7630 |
| 3 | 9.24560 | B | .01657 | 75.5902 | .03604 | 48.9306 |
| 4 | 9.55040 | O | .01722 | 74.7418 | .03703 | 49.5169 |
| 5 | 15.62100 | B | .03175 | 59.3576 | .05440 | 62.7044 |
| 6 | 15.92580 | O | .03257 | 58.6611 | .05517 | 63.4423 |
| 7 | 21.99640 | B | .05115 | 46.3010 | .06878 | 79.6455 |
| 8 | 22.30120 | O | .05220† | 45.7563 | .06939 | 80.5346 |
| 9 | 28.37180 | B | .07596 | 36.4204 | .08018 | 99.7483 |
| 10 | 28.67660 | O | .07730 | 36.0276 | .08066 | 100.7885 |
| 11 | 29.74340 | QD | .08207 | 35.3506 | .08232 | 102.6260 |
| 12 | 30.81020 | QD | .08684 | 36.0276 | .08399 | 100.7878 |
| 13 | 32.91840 | OO | .09581 | 38.8932 | .08744 | 93.7404 |
| 14 | 38.98900 | B | .11799 | 49.0846 | .09894 | 75.3782 |
| 15 | 39.29380 | O | .11898 | 49.6722 | .09959 | 74.5319 |
| 16 | 45.36440 | B | .13630 | 62.8877 | .11416 | 59.1817 |
| 17 | 45.66920 | O | .13706 | 63.6272 | .11498 | 58.4867 |
| 18 | 51.73980 | B | .15063 | 79.8659 | .13362 | 46.1534 |
| 19 | 52.04460 | O | .15124 | 80.7582 | .13468 | 45.6100 |
| 20 | 58.11520 | B | .16200 | 100.0221 | .15851 | 36.2975 |
| 21 | 58.42000 | O | .16248 | 101.0653 | .15986 | 35.9058 |
| 22 | 59.48680 | QF | .16414 | 102.9083 | .16465 | 35.2307 |

(αx, D, D′, αy as in the mid-D table at the corresponding element; e.g. row 0: αx −.000, D 5.31289, D′ .00107; row 11: D 3.23260, D′ .00105.) Summary as for mid-D (p. 15): THETA = .06981317, QX = .16413848, QY = .16464660, $\gamma_t^2$ = 20.427163E+01; MAXIMA BETAX = 102.908, XEQ = 5.31289263, BETAY = 102.626.

#### Superperiod with π-insertion at mid-D (p. 14)

Rows 0 to 22 are the π-insertion (bracketed and labelled "π insertion" by hand on the printout).

| pos | s (m) | elem | ψx | βx | αx | D | D′ | ψy | βy | αy |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | 0.00000 | – | 0.00000 | 35.3506 | .000 | −.30970 | .76391 | 0.00000 | 102.6260 | .000 |
| 1 | 29.18336 | OOOO | .10984 | 59.4426 | −.826 | 21.98382 | .76391 | .04410 | 110.9155 | −.284 |
| 2 | 30.25016 | QF | .11267 | 60.1439 | .172 | 22.59737 | .38461 | .04561 | 113.5630 | −2.212 |
| 3 | 31.31696 | QF | .11552 | 58.7167 | 1.158 | 22.80195 | −.00165 | .04707 | 120.4710 | −4.302 |
| 4 | 32.38376 | QF | .11849 | 55.2640 | 2.059 | 22.59385 | −.38789 | .04842 | 132.1435 | −6.706 |
| 5 | 33.45056 | QF | .12171 | 50.0345 | 2.813 | 21.97685 | −.76710 | .04963 | 149.4319 | −9.598 |
| 6 | 37.71776 | OOO | .13949 | 29.2714 | 2.053 | 18.70348 | −.76710 | .05320 | 242.6932 | −12.257 |
| 7 | 38.78456 | QD | .14572 | 25.5761 | 1.432 | 18.05243 | −.45532 | .05387 | 264.8631 | −8.399 |
| 8 | 39.85136 | QD | .15273 | 23.0868† | .916 | 17.72908 | −.15180 | .05449 | 278.1003 | −3.935 |
| 9 | 40.91816 | QD | .16035 | 21.6217 | .466 | 17.72756 | .14896 | .05509 | 281.4509 | .813 |
| 10 | 41.98496 | QD | .16833 | 21.0741 | .050 | 18.04785 | .45242 | .05570 | 274.6736 | 5.502 |
| 11 | 71.16831 | OOOO | .32419 | 58.6482 | −1.338 | 31.25098 | .45242 | .09555 | 50.5097 | 2.179 |
| 12 | 100.35167 | OOOO | .37039 | 177.2536† | −2.726 | 44.45410 | .45242 | .41268 | 20.2563 | −1.143 |
| 13 | 101.41847 | QF | .37134 | 179.8606 | .297 | 44.53302 | −.30469 | .42053 | 23.2239 | −1.656 |
| 14 | 102.48527 | QF | .37229 | 176.0005 | 3.299 | 43.80597 | −1.05629 | .42729 | 27.4074 | −2.289 |
| 15 | 103.55207 | QF | .37328 | 165.9514 | 6.064 | 42.28611 | −1.78878 | .43294 | 33.1119 | −3.090 |
| 16 | 104.61887 | QF | .37436 | 150.4376 | 8.391 | 40.00096 | −2.48888 | .43758 | 40.7536 | −4.116 |
| 17 | 108.88607 | OOO | .38028 | 87.4695 | 6.365 | 29.38039 | −2.48888 | .44920 | 83.9007 | −5.995 |
| 18 | 109.95287 | QD | .38237 | 75.8621 | 4.581 | 26.98389 | −2.01078 | .45109 | 95.5243 | −4.835 |
| 19 | 111.01967 | QD | .38474 | 67.6849 | 3.130 | 25.07723 | −1.56917 | .45279 | 104.2832 | −3.326 |
| 20 | 112.08647 | QD | .38737 | 62.3417 | 1.908 | 23.62579 | −1.15605 | .45437 | 109.5462 | −1.578 |
| 21 | 113.15327 | QD | .39016 | 59.4425 | .826 | 22.60323 | −.76391 | .45591 | 110.9341 | .285 |
| 22 | 142.33662 | OOOO | .50000 | 35.3506 | .000 | .30970 | −.76391 | .50000 | 102.6261 | .000 |

Rows 23 to 37 are the ends of the 15 normal cells (QD centres). On all of them βx = 35.3506, αx = ±.000, βy = 102.6260, αy = .000 (row 25: βy 102.6261).

| pos | s (m) | ψx | D | D′ | ψy |
|---|---|---|---|---|---|
| 23 | 201.82342 | .66414 | −21.47005 | −.32097 | .66465 |
| 24 | 261.31022 | .82828 | −19.22367 | .43518 | .82929 |
| 25 | 320.79702 | .99242 | 4.86398 | .76908 | .99394 |
| 26 | 380.28382 | 1.15655 | 27.36492 | .35599 | 1.15859 |
| 27 | 439.77062 | 1.32069 | 26.39444 | −.40232 | 1.32323 |
| 28 | 499.25742 | 1.48483 | 2.89643 | −.76831 | 1.48788 |
| 29 | 558.74422 | 1.64897 | −20.27461 | −.38601 | 1.65253 |
| 30 | 618.23102 | 1.81311 | −20.58223 | .37275 | 1.81717 |
| 31 | 677.71782 | 1.97725 | 2.27278 | .76939 | 1.98182 |
| 32 | 737.20462 | 2.14138 | 26.06132 | .41934 | 2.14647 |
| 33 | 796.69142 | 2.30552 | 27.64633 | −.33814 | 2.31111 |
| 34 | 856.17822 | 2.46966 | 5.48622 | −.76572 | 2.47576 |
| 35 | 915.66502 | 2.63380 | −18.86580 | −.44753 | 2.64041 |
| 36 | 975.15182 | 2.79794 | −21.72462 | .30695 | 2.80505 |
| 37 | 1034.63862 | 2.96208 | −.30970 | .76391 | 2.96970 |

Summary (p. 14): THETA = 6.28318522 (= 2π; Note (not in source): total bend of the ring), QX = 17.77246329, QY = 17.81819445, GAMMA-T SQUARE = −18.110997E+02 (last digits as read), MAXIMA: BETAX(13) = 179.86062717, XEQ(13) = 44.53301928, BETAY(9) = 281.45094544.

Observations from the table (mine, from the numbers above): across the insertion ψ advances by exactly 0.5 in both planes and (D, D′) changes sign (−0.30970, 0.76391) → (0.30970, −0.76391), as required by the $(-1|0)$ matrix. Inside the normal cells the dispersion at QD centres oscillates between about −21.7 m and +27.6 m, compared with 3.23 m in the unperturbed lattice.

#### Superperiod with π-insertion at mid-F (p. 16)

| pos | s (m) | elem | ψx | βx | αx | D | D′ | ψy | βy | αy |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | 0.00000 | – | 0.00000 | 102.9083 | .000 | −.91806 | .43129 | 0.00000 | 35.2307 | .000 |
| 1 | 29.18336 | OOOO | .04398† | 111.1843 | −.284 | 11.66841 | .43129 | .11011 | 59.4017 | −.828 |
| 2 | 30.25016 | QF | .04551 | 109.7900 | 1.583 | 12.02153 | .22973 | .11290 | 62.3561 | −1.911 |
| 3 | 31.31696 | QF | .04709 | 104.5118 | 3.335 | 12.15709 | .02402 | .11553 | 67.6537 | −3.132 |
| 4 | 32.38376 | QF | .04878 | 95.7303 | 4.847 | 12.07262† | −.18213 | .11791 | 75.8347 | −4.583 |
| 5 | 33.45056 | QF | .05067 | 84.0781 | 6.010 | 11.76966† | −.38498 | .12030 | 87.4457 | −6.367 |
| 6 | 37.71776 | OOO | .06227 | 40.8284 | 4.126 | 10.12686 | −.38498 | .12592 | 150.4347 | −8.394 |
| 7 | 38.78456 | QD | .06690† | 33.1686 | 3.098 | 9.80683 | −.21590 | .12699 | 165.9558 | −6.067 |
| 8 | 39.85136 | QD | .07255 | 27.4500 | 2.295 | 9.66482 | −.05073 | .12798 | 176.0126 | −3.303 |
| 9 | 40.91816 | QD | .07929 | 23.2554 | 1.660 | 9.69826 | .11352 | .12893 | 179.8803 | −.301 |
| 10 | 41.98496 | QD | .08713 | 20.2789 | 1.147 | 9.90775† | .27982 | .12988 | 177.2801 | 2.723 |
| 11 | 71.16831 | OOOO | .40465 | 50.5675 | −2.184 | 18.07394 | .27982 | .17603 | 58.7649 | 1.338 |
| 12 | 100.35167 | OOOO | .44444 | 275.2799 | −5.516 | 26.24012 | .27982 | .33144 | 21.1123 | −.048 |
| 13 | 101.41847 | QF | .44505 | 282.0757 | −.816 | 26.30029 | −.16720 | .33941 | 21.6544 | −.464 |
| 14 | 102.48527 | QF | .44565 | 278.7211 | 3.942 | 25.88447 | −.61119 | .34703 | 23.1148 | −.914 |
| 15 | 103.55207 | QF | .44627† | 265.4577 | 8.416 | 25.00319 | −1.04412 | .35403 | 25.5999 | −1.430 |
| 16 | 104.61887 | QF | .44694† | 243.2413 | 12.283 | 23.66345 | −1.45816 | .36025 | 29.2911 | −2.051 |
| 17 | 108.88607 | OOO | .45058 | 149.7796 | 9.619 | 17.44118 | −1.45816 | .37803 | 50.0304 | −2.809† |
| 18 | 109.95287 | QD | .45171 | 132.4539 | 6.720 | 16.03922 | −1.17416 | .38125 | 55.2519 | −2.056 |
| 19 | 111.01967 | QD | .45305 | 120.7569 | 4.311 | 14.92841 | −.91148 | .38422 | 58.6964 | −1.154 |
| 20 | 112.08647 | QD | .45451 | 113.8353 | 2.216 | 14.08860† | −.66535 | .38707 | 60.1158 | −.169 |
| 21 | 113.15327 | QD | .45602 | 111.1843 | .284 | 13.50454 | −.43129 | .38990 | 59.4078 | .828 |
| 22 | 142.33662 | OOOO | .50000 | 102.9083 | .000 | .91806 | −.43129 | .50000 | 35.2307 | .000 |

Rows 23 to 37 (QF centres of the normal cells): βx = 102.9083, αx = ±.000, βy = 35.2307, αy = .000 on all rows.

| pos | s (m) | ψx | D | D′ | ψy |
|---|---|---|---|---|---|
| 23 | 201.82342 | .66414 | −35.11868 | −.18439 | .66465 |
| 24 | 261.31022 | .82828 | −31.83113 | .24289 | .82929 |
| 25 | 320.79702 | .99242 | 7.58321 | .43497 | .99394 |
| 26 | 380.28382 | 1.15655 | 44.78940 | .20503 | 1.15859 |
| 27 | 439.77062 | 1.32069 | 43.60021 | −.22328 | 1.32323 |
| 28 | 499.25742 | 1.48483 | 5.17225 | −.43339 | 1.48788 |
| 29 | 558.74422 | 1.64897 | −33.11891 | −.22094 | 1.65253 |
| 30 | 618.23102 | 1.81311 | −34.03078 | .20744 | 1.81717 |
| 31 | 677.71782 | 1.97725 | 3.32354 | .43510 | 1.98182 |
| 32 | 737.20462 | 2.14138 | 42.61274 | .24061 | 2.14647 |
| 33 | 796.69142 | 2.30552 | 45.62360 | −.18686 | 2.31111 |
| 34 | 856.17822 | 2.46966 | 9.42772 | −.43155 | 2.47576 |
| 35 | 915.66502 | 2.63380 | −30.77030 | −.25547 | 2.64041 |
| 36 | 975.15182 | 2.79794 | −35.87331 | .17012 | 2.80505 |
| 37 | 1034.63862 | 2.96208 | −.91806 | .43129 | 2.96970 |

Summary (p. 16): THETA = 6.28318522, QX = 17.77246330, QY = 17.81819444 (the scan shows "17.61819444"; p. 12 gives 17.818 and the ψy column gives 6 × 2.96970 = 17.818), GAMMA-T SQUARE = −47.781238E+02, MAXIMA: BETAX(13) = 282.07573930 (the "8" looks like "9" in the scan; the table row and transport give 282.0757), XEQ(33) = 45.62359546, BETAY(9) = 179.88027938.

Observations (mine): in the mid-F case the largest dispersion (45.6 m) is in the normal cells, at QF centres; at QF centres of the normal cells D oscillates between about −35.9 m and +45.6 m, against 5.31 m without insertions. The largest βx (282 m) sits in the QF block next to the centre of the insertion; mid-D and mid-F swap the planes of the β maxima (180 m and 281 m).

## Design recipes and rules

1. Start from a regular FODO ring. Choose $N$ symmetric insertion points with $\alpha=0$ (quadrupole centres) so that $x_A'=0$ (p. 9).
2. Insert at each point a matched straight section whose horizontal transfer matrix is $-I$ (phase advance π, zero dispersion generation, $(-1|0)$) (p. 5). In the example it also has phase advance π vertically (p. 14, p. 16). Any matched long straight with phase advance close to π works; π is the simplest (p. 3).
3. The change of the periodic dispersion in the arcs is Eq. (12); the new momentum-compaction integral per repetition length is Eq. (13). Choose μ, the arc phase advance between insertions, so that the second term of (13) cancels the first (p. 9).
4. Crude rule: $\mu/2\approx\tan(\mu/2)$, i.e. $\mu$ just below an odd multiple of π: $\mu=(2n-1)\pi-2\pi\varepsilon$ with $\varepsilon=1/(4N)$ (p. 10 to 11).
5. Tune: $\nu = nN - 1/4$ (ν must be integer ± 1/4, per the source); $\mu = 2\pi(\nu/N - 1/2)$; approximate upper limit $\nu\approx N(\tfrac12+\tfrac1\pi\cot\tfrac{\pi}{4N})$; see the table for N = 1 to 10 (p. 11). Fewer insertions allow only low tunes (N = 2: 2.54; N = 3: 5.06; N = 4: 8.40).
6. Check $\gamma_t^2$ numerically: being slightly past the crude estimate gives negative $\gamma_t^2$ (negative momentum compaction); in the example ν = 17.77 instead of 17.75 gave $\gamma_t^2$ = −1811 or −4778 (p. 12). The sign and size of $\gamma_t^2$ are sensitive to the arc phase advance and to whether the insertion sits at a D or an F quad.
7. Expect large β in the π-straights and large dispersion (about 8 times the normal-cell value in the example) in the insertion and/or arcs; the aperture there must be sized for it. More insertions (6 to 9 in the example) reduce the dispersion maxima (p. 12).
8. A π-straight can be built from the normal-cell quads only: drift 29.18 m – F block – short drift – D block – 2 × 29.18 m drift – F block – short drift – D block – 29.18 m drift, all at the normal gradient (p. 15).

## Relevance to the Booster replacement design

Requirements from `master_prompt.txt`:

1. Circumference 474.2 m: not addressed. The example ring is 6207.83 m (radius 988.0 m) at 400 GeV (p. 12, p. 14). The formalism (Sec. II to IV) is independent of ring size.
2. Realistic conventional magnets, peak dipole field < 1.4 T: the example uses 1.9225 T dipoles and 21.3 T/m quads at 400 GeV (p. 12), above the 1.4 T limit; the numbers do not transfer. The method needs no reverse-bend magnets (p. 3), which keeps the dipole count and field fixed for a given bend.
3. Stable Twiss in MAD-X: the SYNCH tables (p. 13 to 16) are a complete, transport-checked benchmark; the element list can be rebuilt in MAD-X to validate a γt-control script (expected: Qx 17.772, Qy 17.818, $\gamma_t^2$ = −1811 / −4778).
4. Minimum spacing between components: the example has 0.3048 m between dipoles and 2.1082 m from quad to dipole (p. 13); no discussion of flanges.
5. 0.8 to 8 GeV: not addressed (single energy, 400 GeV).
6. No transition crossing: this is the central contribution. The note shows how to make $\alpha_c\to0$ or $\alpha_c<0$ (imaginary $\gamma_t$) with π-straight insertions, gives the closed-form dispersion change, Eq. (12), and the zero-$\alpha_c$ condition, Eq. (13) (p. 8 to 9). For an 8 GeV ring the requirement is $\gamma_t > \gamma_{\max}$ or imaginary $\gamma_t$ (Note (not in source): $\gamma=9.53$ at 8 GeV kinetic, $\gamma=1.85$ at 0.8 GeV). The tune table (p. 11) bounds N against the ring tune: a ring with ν about 5 needs N ≥ 3, ν about 8 needs N ≥ 4, by Eq. (21).
7. RF real estate for ≥ 20 Hz: the π-straights are long straights "needed anyway for injection, extraction, rf cavities, etc." (p. 3); in the example each insertion has 4 drifts of 29.18 m (p. 13). Ramp rate is not discussed.
8. Injection straight ≥ 8 m: the π-insertion provides long drifts (29.18 m in the example, p. 13). The high dispersion in the insertion (up to 44.5 m at 400 GeV, p. 14) matters for where injection is placed.
9. Fit in the 10 ft tunnel with aisle space: not addressed.
10. Minimise peak β: the note states the drawback directly. β is large in the π-straights (inherent) and the dispersion maximum is very large, making stringent aperture demands; adding insertions reduces it (p. 12). Example: peak βx/βy rise from 103/103 m to 180/281 m (mid-D) or 282/180 m (mid-F), peak dispersion from 5.3 m to 44.5 m or 45.6 m (p. 13 to 16). This trade-off has to be weighed against requirement 6.

## Caveats

- Section IV is a "very crude estimate" (p. 10): it assumes the two averages of $\beta^{3/2}/\rho$ are equal and $x/\sqrt\beta$ is constant. The example overshoots to negative $\alpha_c$ (p. 12). Note (not in source): in the example $\mu/2 = 7.735$ rad while $\tan(\mu/2)=8.35$, so Eq. (17) is only approximate.
- Terminology: in Sec. I the source says a small orbit-length increment means "large momentum compaction" and that zero increment gives "∞ momentum compaction" (p. 2 to 3). This is the inverse of the modern usage, where the momentum compaction factor $\alpha_c=(\Delta C/C)/(\Delta p/p)=1/\gamma_t^2$ goes to zero. In Sec. IV the source uses "negative momentum compaction" in the modern sense for $\gamma_t^2<0$ (p. 12).
- The statement "ν must have a value (integer) ± 1/4" (p. 11) is given without justification.
- Only the horizontal dispersion is treated; the vertical phase advance of the insertion (also π in the example) is not discussed in the text.
- QD element length: the header prints a value that reads as "1.0558" (p. 13) or "1.0568" (p. 15) in the scan, but the s-column increments across every QD element are 1.0668 m, and transport with 1.0668 m reproduces the tables. 1.0668 m is used here.
- Values marked † in the tables are digits that are unclear in the scan; the value given agrees with a thick-lens transport check (mine). Other unclear printout values: the normal-cell THETA on p. 13 is blurred (p. 15 gives .06981317); the last digit of the normal-cell $\gamma_t^2$ (204.2715 or 204.2716); mid-F QY and BETAX maximum (see p. 16 summary). Small differences (≤ 0.01 % in βy) between my transport and the printed vertical functions remain, so the check confirms readings but is not a reproduction of SYNCH.
- Units are not printed in the SYNCH output; m, kG, kG/m and kG·m are inferred (Note, not in source) and are consistent with the text (orbit radius 988.0 m, 19.225 kG, 213.0 kG/m, p. 12).
- The "SYNCH output attached" contains "other parameters" (p. 12); all printed numbers are transcribed above except the derived columns (√βx, √βy truncated, YEQ = DYEQ = 0) that are omitted as described.

## References cited in the source

- V. V. Vladimirski and E. K. Tarasov, "Theoretical Problems of the Ring Accelerators," Moscow, Academy of Sciences, 1955. (reverse bending for infinite $\gamma_t$) (p. 1)
- A. A. Garren, p. 22, Proceedings of the V International Conference on High Energy Accelerators, Frascati, 1965. (π-straight sections) (p. 1)
- Argonne National Laboratory Accelerator Division Proposal, June 1969 (500 MeV booster proposed for the Argonne ZGS, where the effect was noticed). (p. 1)
