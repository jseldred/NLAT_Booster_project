---
title: "Lecture 8: Off-Momentum Effects and Longitudinal Dynamics in Rings"
authors: not printed on the slides (PDF metadata Author field reads "Sarah Cousineau")
year: unknown (PDF metadata creation date January 2011; not printed on the slides)
identifier: none
source_file: references/Alpha_C_Tutorial.pdf
pages: 28
type: slides
topics: [momentum-compaction, transition-energy, lattice-design, rf-acceleration, beam-parameters]
---

# Lecture 8: Off-Momentum Effects and Longitudinal Dynamics in Rings

Page numbers: the slides carry no printed page numbers. All references below are PDF page numbers (p. 1 to p. 28), one slide per page.

## Summary

Lecture slides (28 slides, lecture 8 of a course; the textbook is not named, only its section numbers are cited on p. 2) on off-momentum effects in rings. The slides carry a logo in the top left that looks like the SNS logo (identification is mine). Topics: the dispersion function and its 3x3 matrix propagation (p. 3 to p. 9), periodic dispersion in a thin-lens FODO cell (p. 10, p. 11), beam size with energy spread (p. 11, p. 12), achromatic sections with a 360 degree FODO example (p. 13, p. 14), the SNS accumulator ring lattice as an example (p. 15), path length, momentum compaction $\alpha_c$, slip factor $\eta_c$ and transition gamma $\gamma_t = 1/\sqrt{\alpha_c}$ (p. 16, p. 17), chromaticity and its correction with sextupoles, including the FODO natural chromaticity $-\frac{1}{\pi}\tan(\varphi_x/2)$ per cell (p. 18 to p. 24), and longitudinal phase stability, transition crossing, the gamma-t jump and the synchrotron frequency (p. 25 to p. 28). No result is specific to a real machine except the SNS ring plot (p. 15). The slides only treat $\alpha_c > 0$ (real $\gamma_t$); negative momentum compaction is not discussed. The sign of $\eta_c$ is not the same on all slides (see Caveats).

## Key numbers

| quantity | value | units | context | page |
|---|---|---|---|---|
| magnetic rigidity relation | $1/\rho[\mathrm{m}] = 0.3\,B[\mathrm{T}]/cp[\mathrm{GeV}]$ | | bending radius in a dipole | 6 |
| quadrupole strength | $k[\mathrm{m^{-2}}] = 0.3\,(\partial B/\partial x)[\mathrm{T/m}]/cp[\mathrm{GeV}]$ | | slide writes the gradient unit as [T] | 18 |
| transition gamma | $\gamma_t = 1/\sqrt{\alpha_c}$ | dimensionless | definition | 16 |
| thin-lens FODO dispersion at F quad | $\eta^+ = \frac{L^2}{2\rho}\kappa(2\kappa+1)$, $\kappa = f/L$ | m | $L$ half-cell length, $f$ half-quad focal length, $\theta \ll 1$ | 10 |
| thin-lens FODO dispersion at D quad | $\eta^- = \frac{L^2}{2\rho}\kappa(2\kappa-1)$ | m | same | 10 |
| natural chromaticity of a FODO cell | $\xi_{x0} = -\frac{1}{\pi}\frac{1}{\sqrt{\kappa^2-1}} = -\frac{1}{\pi}\tan(\varphi_x/2)$ | per cell | thin lens | 24 |
| natural chromaticity of a 90 degree FODO cell | $-1/\pi$ | per cell | | 24 |
| phase advance for an achromat built from FODO cells with bends | 360 | degrees (horizontal) | example on p. 14 uses four cells (identification mine) | 14 |
| example: $\beta_x$, $\beta_y$, peak $D$ | 20, 10, 8 | m | beam-size exercise | 12 |
| example: $\epsilon_x = \epsilon_y$ | 1 | mm mrad | beam-size exercise | 12 |
| example: $\sigma_\delta$ | 0.0007 | dimensionless | beam-size exercise | 12 |
| SNS accumulator ring working point $(\nu_x, \nu_y)$ | (6.40, 6.30) | | four-fold symmetry, arc of four FODO cells, doublet straights | 15 |
| SNS ring peak $\beta_x$ (straight section doublets) | about 27 | m | read from figure, approx. | 15 |
| SNS ring peak $\beta_x$, $\beta_y$ in arc | about 13 | m | read from figure, approx. | 15 |
| SNS ring peak dispersion in arc | about 3.8 | m | read from figure, approx. | 15 |
| synchronous phase range, protons below transition | $0 < \phi_s < \pi/2$ | rad | ring convention $V = V_0\sin\omega t$ | 26, 28 |
| synchronous phase range, protons above transition and electrons | $\pi/2 < \phi_s < \pi$ | rad | same | 26 |
| RF phase jump at transition crossing | 180 | degrees | | 26 |

## Content

### Title and outline (p. 1, p. 2)

Lecture 8, "Off-Momentum Effects and Longitudinal Dynamics in Rings" (p. 1). Outline (p. 2), with section numbers of an unnamed textbook:
- Dispersion (Sections 2.5.4, 5.4)
- Momentum compaction (Section 5.4)
- Chromaticity (Section 12.2)
- Longitudinal dynamics in rings (Chapter 6)

### Equation of motion (p. 3)

Full horizontal equation of motion as printed:

$$x'' + (k_0 + \kappa_{x0}^2)\,x = \kappa_{x0}(\delta - \delta^2) + (k_0 + \kappa_{x0}^2)\,x\delta - k_0\kappa_{x0}x^2 - \tfrac{1}{2}m(x^2 - y^2) + \dots$$

with $x$ the horizontal displacement from the reference orbit (m), $'$ the derivative with respect to the path coordinate $s$, $k_0$ the quadrupole strength (m$^{-2}$), $\kappa_{x0} = 1/\rho_0$ the horizontal curvature of the reference orbit (m$^{-1}$), $m$ the sextupole strength (m$^{-3}$), and

$$\delta = \frac{p - p_0}{p_0} = \frac{\Delta p}{p_0}$$

the relative momentum error. The term $\kappa_{x0}\delta$ is circled on the slide.

The homogeneous equation $x'' + (k_0 + \kappa_{x0}^2)x = 0$ has the solution $x(s) = C(s)x_0 + S(s)x_0'$, $x'(s) = C'(s)x_0 + S'(s)x_0'$, with $C$, $S$ the cosine-like and sine-like principal trajectories. The lecture next keeps only the lowest momentum-dependent term (the slide says "highest-order"):

$$x'' + (k_0 + \kappa_{x0}^2)\,x = \kappa_{x0}\delta = \delta/\rho_0(s).$$

### Equation of motion: dispersion function (p. 4)

General solution: homogeneous part plus a particular solution $\delta D(s)$:

$$x(s) = C(s)x_0 + S(s)x_0' + \delta D(s), \qquad x'(s) = C'(s)x_0 + S'(s)x_0' + \delta D'(s),$$

$$D(s) = \int_0^s \frac{1}{\rho(\tilde s)}\left[S(s)C(\tilde s) - C(s)S(\tilde s)\right] d\tilde s .$$

$D(s)$ (m) is the dispersion function. The motion splits as $x(s) = x_\beta(s) + x_\delta(s)$: betatron motion $x_\beta$ plus the displacement $x_\delta = \delta D$ due to the energy error. 3x3 matrix form:

$$\begin{pmatrix} x(s)\\ x'(s)\\ \delta\end{pmatrix} = \begin{pmatrix} C(s) & S(s) & D(s)\\ C'(s) & S'(s) & D'(s)\\ 0 & 0 & 1\end{pmatrix}\begin{pmatrix} x(s_0)\\ x'(s_0)\\ \delta\end{pmatrix}.$$

The slides use $D$ (p. 4 to p. 9, p. 13, p. 16) and $\eta$ (p. 10, p. 11, p. 19 to p. 23) for the same dispersion function.

### Examples of trajectories (p. 5)

Sketch, no numerical axes (units not printed). Top: no betatron motion, $x_\beta = 0$, so $x(s) = x_\delta = \delta D(s)$ and $x'_\delta = \delta D'(s)$; the particle follows a wavy off-momentum closed orbit. Bottom: with betatron motion, $x = x_\beta + x_\delta$ and $x' = x'_\beta + x'_\delta$; the particle (green curve) oscillates around the off-momentum orbit (black curve).

### Where does dispersion come from? Geometry (p. 6)

A particle with momentum slightly below design enters a sector bend. Figure: sector magnet with reference radius $\rho_0$ and off-momentum radius $\rho$, bend angle $\theta_0$; points $(x_i, y_i)$ at entry, $(x_0, y_0)$ reference exit, $(x_\delta, y_\delta)$ off-momentum exit. Coordinates: $x_0 = 0$, $y_0 = \rho_0$; $x_\delta = 0$, $y_\delta = (\rho_0 - \rho)\cos\theta_0 + \rho\cos(\theta - \theta_0)$.

$$\frac{1}{\rho[\mathrm{m}]} = 0.3\,\frac{B[\mathrm{T}]}{cp[\mathrm{GeV}]}, \qquad \frac{\rho}{\rho_0} = \frac{cp}{cp_0} = \frac{p_0 + \Delta p}{p_0} = 1 + \delta .$$

$$\delta D(s) = y_\delta - y_0 = (\rho_0 - \rho)\cos\theta_0 + \rho\cos(\theta - \theta_0) - \rho_0 = -\delta\rho_0\cos\theta_0 + (1+\delta)\rho_0\cos(\theta - \theta_0) - \rho_0 \approx \delta\rho_0(1 - \cos\theta_0).$$

### Where does dispersion come from? Sector bend matrix (p. 7)

Sector bend 2x2 matrix:

$$\mathcal{M}_{SB} = \begin{pmatrix} C(s) & S(s)\\ C'(s) & S'(s)\end{pmatrix} = \begin{pmatrix}\cos(s/\rho_0) & \rho_0\sin(s/\rho_0)\\ -\frac{1}{\rho_0}\sin(s/\rho_0) & \cos(s/\rho_0)\end{pmatrix}.$$

Inserting into the integral of p. 4:

$$D(s) = \frac{1}{\rho_0}\int_0^s\left[\rho_0\sin\frac{s}{\rho_0}\cos\frac{\bar s}{\rho_0} - \rho_0\cos\frac{s}{\rho_0}\sin\frac{\bar s}{\rho_0}\right]d\bar s = \rho_0\left(1 - \cos\frac{s}{\rho_0}\right), \qquad D'(s) = \sin\frac{s}{\rho_0}.$$

3x3 matrix of a sector bend with bend angle $\theta = s/\rho_0$:

$$\mathcal{M}_{s,\rho} = \begin{pmatrix}\cos\theta & \rho_0\sin\theta & \rho_0(1-\cos\theta)\\ -\frac{1}{\rho_0}\sin\theta & \cos\theta & \sin\theta\\ 0 & 0 & 1\end{pmatrix}, \qquad \mathcal{M}_{s,0} = \begin{pmatrix}1 & 1 & 0\\ 0 & 1 & 0\\ 0 & 0 & 1\end{pmatrix}.$$

Note (not in source): $\mathcal{M}_{s,0}$ is printed with a 1 in the (1,2) position; for a field-free element of length $l$ this entry is $l$, so the printed matrix is for unit length or is a typo. The same applies to $\mathcal{M}_{\rm drift}$ on p. 8.

### 3x3 transport matrices for drifts and quadrupoles (p. 8)

Dispersion is generated in bending magnets. Quadrupoles and drifts are not sources of dispersion, but they change the dispersion function because they bend the off-momentum trajectory.

$$\mathcal{M}_{\rm drift} = \begin{pmatrix}1 & 1 & 0\\ 0 & 1 & 0\\ 0 & 0 & 1\end{pmatrix}\ \text{(as printed)}, \qquad \mathcal{M}_{\rm thin\,quad} = \begin{pmatrix}1 & 0 & 0\\ -1/f & 1 & 0\\ 0 & 0 & 1\end{pmatrix},$$

$f$ the focal length (m), positive for a focusing quadrupole.

### Propagation of dispersion (p. 9)

$$\begin{pmatrix}x(s)\\x'(s)\\\delta\end{pmatrix} = \mathcal{M}\begin{pmatrix}x(s_0)\\x'(s_0)\\\delta\end{pmatrix} = \mathcal{M}\begin{pmatrix}x_\beta(s_0)+x_\delta(s_0)\\x'_\beta(s_0)+x'_\delta(s_0)\\\delta\end{pmatrix}.$$

Set $x_\beta = 0$, then divide by $\delta$:

$$\begin{pmatrix}D(s)\\D'(s)\\1\end{pmatrix} = \mathcal{M}\begin{pmatrix}D(s_0)\\D'(s_0)\\1\end{pmatrix}.$$

Knowing the 3x3 matrices and the starting dispersion and its slope gives the dispersion anywhere downstream.

### Periodic dispersion in a FODO cell (p. 10)

Cell built from the sequence ½Q - Bend - ½Q ½Q - Bend - ½Q, with bend angle $\theta \ll 1$ so the bend acts like a drift of length $L$ with dispersion source terms. Half-cell matrix as printed (matrices act right to left: focusing half-quad $-1/f$, bend, defocusing half-quad $+1/f$):

$$\mathcal{M}_{1/2} = \begin{pmatrix}1&0&0\\1/f&1&0\\0&0&1\end{pmatrix}\begin{pmatrix}1&L&L^2/2\rho\\0&1&L/\rho\\0&0&1\end{pmatrix}\begin{pmatrix}1&0&0\\-1/f&1&0\\0&0&1\end{pmatrix} = \begin{pmatrix}1-L/f & L & L^2/2\rho\\ -L/f^2 & 1+L/f & \frac{L}{\rho}\left(1+\frac{L}{2f}\right)\\ 0&0&1\end{pmatrix}.$$

Symbols: $L$ half-cell length (m), equal to the bend length here; $\rho$ bending radius (m); $f$ focal length of a half quadrupole (m).

The periodic solution $\eta(s)$ must have an extremum ($\eta' = 0$) at each quadrupole:

$$\begin{pmatrix}\eta^-\\0\\1\end{pmatrix} = \mathcal{M}_{1/2}\begin{pmatrix}\eta^+\\0\\1\end{pmatrix}.$$

With $\kappa = f/L$:

$$\eta^+ = \frac{f^2}{\rho}\left(1 + \frac{L}{2f}\right) = \frac{L^2}{2\rho}\kappa(2\kappa+1), \qquad \eta^- = \frac{f^2}{\rho}\left(1 - \frac{L}{2f}\right) = \frac{L^2}{2\rho}\kappa(2\kappa-1).$$

$\eta^+$ is the maximum (at the focusing quadrupole), $\eta^-$ the minimum (at the defocusing quadrupole).

Note (not in source): I checked the matrix product and both results by hand; they are correct. In this thin-lens FODO the phase advance per cell $\varphi$ satisfies $\sin(\varphi/2) = 1/\kappa$ (consistent with p. 24). For 90 degrees per cell, $\kappa = \sqrt{2}$, giving $\eta^+ = 2.71\,L^2/\rho$ and $\eta^- = 1.29\,L^2/\rho$.

### Periodic dispersion: general solution and beam size (p. 11)

Dispersion equation of motion: $\eta'' + K\eta = 1/\rho$, with $K$ the total focusing function (m$^{-2}$). Periodic solution:

$$\eta(s) = \frac{\sqrt{\beta(s)}}{2\sin\pi\nu}\int_s^{s+L_p}\frac{\sqrt{\beta(\sigma)}}{\rho(\sigma)}\cos\nu\left[\varphi(s) - \varphi(\sigma) + \pi\right]d\sigma,$$

with $\beta$ the betatron function (m), $\nu$ the tune, $L_p$ the period length (m), $\varphi$ the betatron phase. As printed, the cosine argument is $\nu[\varphi(s) - \varphi(\sigma) + \pi]$.

Note (not in source): in the usual form of this formula the betatron phase is normalized so that it advances by $2\pi$ per period ($\varphi = \psi/\nu$); the slide does not state this normalization.

RMS beam size has a betatron part and an energy-spread part:

$$\sigma_u(s) = \sqrt{\epsilon_u\beta(s) + \eta^2(s)\sigma_\delta^2}, \qquad \sigma_{u'}(s) = \sqrt{\epsilon_u\gamma_u(s) + \eta'^2(s)\sigma_\delta^2},$$

with $\epsilon_u$ the rms emittance in plane $u$ (m rad), $\gamma_u$ the Twiss gamma (m$^{-1}$), $\sigma_\delta$ the rms relative momentum spread.

### Example (p. 12)

Exercise: one lattice location with $\beta_x = 20$ m, $\beta_y = 10$ m, peak dispersion 8 m, $\epsilon_x = \epsilon_y = 1$ mm mrad, $\sigma_\delta = 0.0007$; compute the horizontal and vertical rms beam sizes. No answer is given.

Note (not in source): with the formula of p. 11 and vertical dispersion zero, $\sigma_x = \sqrt{20\times10^{-6} + (8\times0.0007)^2}$ m $= \sqrt{2.0\times10^{-5} + 3.14\times10^{-5}}$ m $= 7.2$ mm, and $\sigma_y = \sqrt{10\times10^{-6}}$ m $= 3.2$ mm. The dispersion term is larger than the betatron term here.

### Achromaticity (p. 13)

If $D = D' = 0$ at some location, $D = 0$ everywhere downstream up to the next bend. Such a section is called achromatic. From the integral of p. 4 the slide writes

$$D(s) = -S(s)I_c + C(s)I_s, \qquad D'(s) = -S'(s)I_c + C'(s)I_s,$$

$$I_c = \int_0^s\frac{1}{\rho_0(\tilde s)}C(\tilde s)\,d\tilde s = 0, \qquad I_s = \int_0^s\frac{1}{\rho_0(\tilde s)}S(\tilde s)\,d\tilde s = 0.$$

The achromat condition is $I_c = I_s = 0$.

Note (not in source): expanding the integral of p. 4 gives $D = S(s)I_c - C(s)I_s$, the opposite overall sign of the printed line. The condition $I_c = I_s = 0$ is not affected.

### Example: achromatic bend (p. 14)

The integrals vanish in a lattice segment with 360 degree horizontal phase advance through a FODO section with bends.

Figure (p. 14): horizontal axis $S$ (m), 0 to 30; vertical axis "Beta (m), Dispersion (m), 10xsin(phi)", from $-15$ to 15. Three curves (read from figure, approx.):
- Horizontal beta (blue): starts at 2.0 m at $s = 0$, peaks of 11.0 m at $s \approx 3.5$, 10.5, 17.5, 24.5 m; minima of about 2.0 to 2.3 m at $s \approx 7$, 14, 21 m; ends at 2.0 m at $s \approx 28$ m.
- Dispersion (red): 0 at $s = 0$ with zero slope, about 0.4 m at $s = 4$, 0.9 m at $s = 7$, peak 3.2 m at $s \approx 10.5$, dip 1.9 m at $s \approx 14$, peak 3.2 m at $s \approx 17.5$, 0.9 m at $s = 21$, 0.3 m at $s = 25$, 0 at $s \approx 28$ m.
- $10\sin(\text{phase})$ (green): 0 at $s = 0$, maximum 10 at $s \approx 7$ (90 degrees), 0 at $s \approx 14$ (180 degrees), minimum $-10$ at $s \approx 21$ (270 degrees), 0 at $s \approx 28$ m (360 degrees).

Identification (mine, not labelled on the figure): the segment is four FODO cells of about 7 m each with about 90 degrees horizontal phase advance per cell. Dispersion peaks coincide with $\beta_x$ peaks (focusing quadrupoles). Dispersion and its slope are zero at both ends.

### Accelerator lattices: SNS accumulator ring (p. 15)

Left: layout drawing of one quarter of the ring (straight section and arc). Text on the slide: "Four-fold symmetry", "Arc: four FODO cells", "S.S.: doublets". Legend: dipole (red square), large straight quadrupole (dark blue), narrow straight quadrupole (light blue outline), large arc quadrupole, regular quadrupole, large sextupole (green, thick), regular sextupole (green, thin), multipole/dipole corrector (brown). Element names readable on the drawing (high-resolution render), along the arc from the lower straight to the upper straight:
- lower straight: QVX12, QVX13, DHVCX10 (far end); DHVCX13, QHX10, QVX11 (near arc);
- arc: SVX1, QVX1, DVCX1+QSX1+SSX1, DHX1, DHCX2+QSX2+SSX2, SHX2, QHX2, DHX2, DVCX3+QSX3, QVX3, SVX3, DHX3, DHCX4, QHX4, SHX4, DHX4, SVX5, DVCX5+QSX5, QVX5, DHX6 (the label of the fifth dipole is not clearly readable; it may be DHX5), DHCX6, QHX6, SHX6, DHX7, SVX7, QVX7, DVCX7+QSX7, DHX8, QHX8, DHCX8+QSX8+SSHX8, OHX8, DHX9, DVCX9+QSX9+SSVX9, OVX9, QVX9;
- upper straight: QHX10, QVX11, DHVCX10, QVX12, QHX13, DHVCX13.
The drawing shows 8 dipoles in the arc (DHX1 to DHX9 labels; one label unreadable), with quadrupoles alternating QV and QH between dipoles. No lengths or strengths are given.

Right: plot "Working point (6.40, 6.30)". Horizontal axis $S$ (m), 0 to about 62. Left axis $\beta$ (m), 0 to 30; right axis $\eta$ (m), $-1$ to 4. Element boxes are drawn along the zero line. Values (read from figure, approx.):
- Straight section, $s = 0$ to about 30 m: $\beta_x = 2.5$ m at $s = 0$, peaks of about 27 m at $s \approx 7.3$ and $s \approx 22.7$ m (doublet quadrupoles), about 7.2 m at $s \approx 15$ m. $\beta_y = 13$ m at $s = 0$, minimum about 6.4 m at $s \approx 7.5$ and 22.5 m, peaks about 14.7 m at $s \approx 8.7$ and 21.3 m, 11.2 m at $s \approx 15$ m. $\eta = 0$ for $s < 31.5$ m.
- Arc, $s \approx 30$ to 62 m: $\beta_x$ peaks about 12.8 m at $s \approx 34$, 42, 50, 58 m; $\beta_y$ peaks about 13.0 to 13.4 m at $s \approx 30$, 38, 46, 54, 62 m; minima about 2.1 to 2.5 m. Eight large boxes (dipoles, identification mine) at roughly $s \approx 32$, 36, 40, 44, 48, 52, 56, 60 m. $\eta$: 0 at $s \approx 31.5$ m, about 0.4 m at 34 m, 1.0 m at 38 m, peak 3.8 m at 42 m, dip 2.1 m at 46 m, peak 3.8 m at 50 m, 1.0 m at 54 m, 0.4 m at 58 m, 0 at $s \approx 60.5$ m.

Identification (mine): the plot is one superperiod (one quarter of the ring), starting at the middle of a straight section; the arc FODO cell length is about 8 m; the arc of four FODO cells brings the dispersion to zero at both ends, so the doublet straight sections are dispersion-free. Note (not in source): if the arc has 360 degrees horizontal phase advance as on p. 14, the remaining $6.40/4 - 1 = 0.60$ of horizontal tune per superperiod would come from the straight section; the slide does not give this split.

### Path length and momentum compaction (p. 16)

Path length, with $\kappa = 1/\rho$:

$$L = \int(1 + \kappa x)\,ds = \int\left(1 + \frac{1}{\rho}\delta D(s)\right)ds .$$

Deviation from the ideal path length $L_0$:

$$\Delta L = L - L_0 = \delta\int\frac{D(s)}{\rho(s)}\,ds = \delta L_0\alpha_c .$$

Momentum compaction factor:

$$\alpha_c = \frac{\Delta L/L_0}{\delta}.$$

Travel time around the ring, $\tau = L/(c\beta)$ ($\beta = v/c$ here, not the betatron function):

$$\frac{\Delta\tau}{\tau} = \frac{\Delta L}{L} - \frac{\Delta\beta}{\beta}, \qquad \frac{\Delta\tau}{\tau} = \left(\alpha_c - \frac{1}{\gamma^2}\right)\frac{\Delta p}{p} = \eta_c\frac{\Delta p}{p}.$$

The slide calls $\eta_c$ "the momentum compaction" (in red). Transition gamma:

$$\gamma_t = \frac{1}{\sqrt{\alpha_c}} .$$

Note (not in source): the standard name for $\eta_c$ is the phase-slip factor (slip factor). The step from the second to the third line uses $\Delta\beta/\beta = \gamma^{-2}\Delta p/p$.

### Path length and momentum compaction: three cases (p. 17)

$$\frac{\Delta\tau}{\tau} = \eta_c\frac{\Delta p}{p} = \left(\frac{1}{\gamma_t^2} - \frac{1}{\gamma^2}\right)\frac{\Delta p}{p}.$$

- $\gamma > \gamma_t$: $\eta_c > 0$, $\Delta\tau$ increases with energy, revolution frequency decreases with energy.
- $\gamma < \gamma_t$: $\eta_c < 0$, $\Delta\tau$ decreases with energy, revolution frequency increases with energy.
- $\gamma = \gamma_t$: $\Delta\tau = 0$, independent of energy. Such a ring is called isochronous.

Reason given: the dispersion function makes higher-energy particles follow an orbit of slightly larger radius than the ideal orbit. All electron rings operate above transition. Many proton/hadron synchrotrons must pass through transition during acceleration.

### Chromaticity (p. 18)

Quadrupole focusing strength $k[\mathrm{m^{-2}}] = 0.3\,(\partial B/\partial x)[\mathrm{T}]/cp[\mathrm{GeV}]$ (gradient unit printed as [T]; Note (not in source): the gradient is in T/m). A particle with momentum error $\delta$ sees $k = 0.3\,(\partial B/\partial x)/((1+\delta)cp)$. Besides dispersion, off-momentum particles see weaker or stronger quadrupole focusing. Figure (p. 18): a thin lens with focal points $f(\Delta p/p < 0)$ closest, $f(\Delta p/p = 0)$, and $f(\Delta p/p > 0)$ farthest (no numbers). Analogy: chromatic aberration in light optics, from the wavelength dependence of the refractive index; special optical materials make a telescope image achromatic.

### Chromaticity: equations of motion (p. 19)

As printed:

$$x'' + (k_0 + \kappa_{x0}^2)x = \kappa_{x0}(\delta - \delta^2) + (k_0 + \kappa_{x0}^2)x\delta - k_0\kappa_{x0}x^2 - \tfrac{1}{2}m(x^2 - y^2) + \dots$$

$$y'' - (k_0 + \kappa_{y0}^2)y = \kappa_{y0}(\delta - \delta^2) - (k_0 - \kappa_{y0}^2)y\delta + k_0\kappa_{y0}y^2 + mxy + \dots$$

The slide marks terms by source with colored circles: dipole (red: $\kappa_{x0}^2$, $\kappa_{x0}(\delta-\delta^2)$, $\kappa_{x0}$ terms), quadrupole (blue: $k_0$ terms), sextupole (green: $\frac12 m(x^2-y^2)$).

Substitute $x = x_\beta + x_\delta = x_\beta + \delta\eta$, $y = y_\beta$, and drop terms in $\delta^2$, $x_\beta^2$, $y_\beta^2$:

$$x_\beta'' + (k + \kappa_{x0}^2)x_\beta = (k + \kappa_{x0}^2)x_\beta\delta - m x_\beta\delta\eta$$
$$y_\beta'' - (k + \kappa_{x0}^2)y_\beta = -(k + \kappa_{x0}^2)y_\beta\delta - m y_\beta\delta\eta$$

or, with $K = k + \kappa_{x0}^2$:

$$x_\beta'' + Kx_\beta = (K - m\eta)\delta x_\beta, \qquad y_\beta'' - Ky_\beta = -(K - m\eta)\delta y_\beta .$$

Annotations: the $(k + \kappa_{x0}^2)x_\beta\delta$ term is the "modified focusing strength due to momentum error $\delta$"; the $m x_\beta\delta\eta$ term is "additional focusing from displaced closed orbit in sextupoles due to dispersion".

Note (not in source): in the vertical equations the subscripts mix $\kappa_{x0}$ and $\kappa_{y0}$ and the sign in front of $\kappa^2$ differs between lines; for a ring that bends only horizontally $\kappa_{y0} = 0$ and the vertical focusing is $-k$. The transcription keeps the slide as printed.

### Chromaticity: tune shift (p. 20)

The new term is another gradient error, so it changes the beta functions and the tunes. Tune shift from gradient errors (from the previous lecture), as printed:

$$\Delta\nu_x = -\frac{1}{4\pi}\oint\beta_x(\Delta k)\,ds .$$

With the gradient error $(k - m\eta)$:

$$\Delta\nu_x = -\delta\frac{1}{4\pi}\oint\beta_x(k - m\eta)\,ds = \delta\xi_x, \qquad \Delta\nu_y = \delta\frac{1}{4\pi}\oint\beta_y(k - m\eta)\,ds = \delta\xi_y .$$

$\xi_{x,y}$ is the chromaticity (tune change per unit $\delta$). With sextupoles off, the chromaticity is the natural chromaticity, which "always has a negative value":

$$\xi_{x0} = -\frac{1}{4\pi}\oint\beta_x k\,ds, \qquad \xi_{y0} = \frac{1}{4\pi}\oint\beta_y k\,ds .$$

Note (not in source): the sign of the first line holds when $\Delta k$ means the perturbation on the right-hand side of the equation of motion (p. 19); with $\Delta k$ defined as added focusing the usual formula has a plus sign. The final expressions for $\xi$ are the standard ones.

### Why do we care? (p. 21)

1. Non-zero chromaticity makes each particle's tune depend on energy, so an energy spread gives a tune spread. A large tune spread covers a large area of the tune plane and part of the beam can sit on a resonance line.
2. The chromaticity value determines whether certain intensity-dependent motion is stable or unstable.

### How sextupoles work (p. 22)

Sextupole field:

$$\frac{e}{cp}B_x = mxy, \quad \frac{e}{cp}B_y = \frac{1}{2}m(x^2 - y^2) \quad\Rightarrow\quad (y = 0):\ \frac{e}{cp}B_x = 0,\ \frac{e}{cp}B_y = \frac{1}{2}mx^2 .$$

Vertical field gradient:

$$\frac{e}{cp}\frac{\partial B_y}{\partial x} = mx = m\delta\eta,$$

taking the off-momentum coordinates $y = 0$, $x = \delta\eta$. A sextupole at a dispersive location thus gives quadrupole focusing in the horizontal plane with strength proportional to $\delta$: higher-momentum particles are focused horizontally, lower-momentum particles defocused. This counteracts the energy dependence of quadrupole focusing. Figure: quadrupole lens plus sextupole lens bringing $\Delta p/p > 0$, $= 0$, $< 0$ rays to a common focus (no numbers).

### Chromaticity correction: sextupole magnets (p. 23)

Correct the chromaticity to $\xi_x = \xi_y = 0$:

$$\xi_x = \xi_{x0} + \frac{1}{4\pi}\oint m\beta_x\eta\,ds, \qquad \xi_y = \xi_{y0} - \frac{1}{4\pi}\oint m\beta_y\eta\,ds .$$

At least two sextupoles are needed to set both chromaticities to zero. With two sextupoles of strengths $m_1$, $m_2$ (m$^{-3}$) and length $l$ (m):

$$\xi_x = \xi_{x0} + \frac{1}{4\pi}\left(m_1 l\eta_1\beta_{x1} + m_2 l\eta_2\beta_{x2}\right) = 0, \qquad \xi_y = \xi_{y0} - \frac{1}{4\pi}\left(m_1 l\eta_1\beta_{y1} + m_2 l\eta_2\beta_{y2}\right) = 0 .$$

Sextupoles at locations with large dispersion are more effective. One also needs $\beta_x \gg \beta_y$ at one sextupole and $\beta_y \gg \beta_x$ at the other.

### Chromaticity in FODO cells (p. 24)

Natural chromaticity of one half FODO cell (thin lenses, $\beta^+$ and $\beta^-$ the beta values at the focusing and defocusing quadrupoles):

$$\xi_{x0} = -\frac{1}{4\pi}\oint\beta_x k\,ds = -\frac{1}{4\pi}\left(\beta^+\int k^+ds + \beta^-\int k^-ds\right) = -\frac{1}{4\pi}\left(\beta^+ - \beta^-\right)\int k\,ds .$$

Full FODO cell:

$$\xi_{x0} = -\frac{1}{\pi}\frac{1}{\sqrt{\kappa^2 - 1}} = -\frac{1}{\pi}\tan(\varphi_x/2),$$

$\kappa = f/L$ as on p. 10, $\varphi_x$ the horizontal phase advance per cell. A FODO channel with 90 degrees phase advance per cell has natural chromaticity $-1/\pi$ (per cell).

Note (not in source): with the thin-lens FODO results $\beta^\pm = L\kappa(\kappa\pm1)/\sqrt{\kappa^2-1}$ and $\int k\,ds = 1/f$ per half quadrupole, the half-cell value is $-1/(2\pi\sqrt{\kappa^2-1})$, and the full cell doubles it, which reproduces the slide. For a ring of $N$ identical cells the natural chromaticity is $N$ times the per-cell value.

### Longitudinal motion in rings: phase stability (p. 25)

The longitudinal formalism of linacs holds for rings. The synchronous phase is chosen by the need to accelerate and by the sign of the momentum compaction, so that phase stability is achieved.

Figure (p. 25): $\sin(\omega t)$ versus $\omega t$ (deg), 0 to 500, vertical axis $-1.5$ to 1.5. Blue, red and green dots mark low-energy, on-energy and high-energy particles at four regions:
- "Acceleration in linac": dots on the rising slope near $\omega t \approx 50$ to 70 deg, $\sin \approx 0.75$ to 0.95.
- "$\gamma > \gamma_{tr}$ with accel or energy loss": falling slope near $\omega t \approx 145$ to 155 deg, $\sin \approx 0.4$ to 0.6.
- "$\gamma > \gamma_{tr}$ no accel, no energy loss": zero crossing near $\omega t \approx 180$ deg, falling slope.
- "$\gamma < \gamma_{tr}$, no accel, no energy loss": zero crossing near $\omega t \approx 360$ deg, rising slope.
- "$\gamma < \gamma_{tr}$, with accel or energy loss": rising slope near $\omega t \approx 395$ to 405 deg, $\sin \approx 0.55$ to 0.75.
(read from figure, approx.) Below transition the stable phase is on the rising slope of the RF wave, above transition on the falling slope.

### Phase stability (p. 26)

- Electron storage rings and synchrotrons: $\pi/2 < \phi_s < \pi$.
- Proton storage rings and synchrotrons below transition: $0 < \phi_s < \pi/2$.
- Proton storage rings and synchrotrons above transition: $\pi/2 < \phi_s < \pi$.
- Proton synchrotrons may start with $\gamma < \gamma_{tr}$ and, as energy increases, cross to $\gamma > \gamma_{tr}$ ("transition crossing"). During this event the synchronous phase of the RF system must jump by 180 degrees so that the beam stays phase-stable.
- Proton accelerators often have a "gamma-t jump" system: a set of pulsed quadrupole magnets that momentarily changes the momentum compaction by perturbing the dispersion function, so that the lattice $\gamma_{tr}$ is pushed below the proton $\gamma$.

### Longitudinal equation of motion: small oscillations (p. 27)

Equation of motion for the particle phase $\varphi$ (deviation from the synchronous phase):

$$\ddot\varphi + \Omega^2\varphi = 0, \qquad \Omega^2 = \omega_{\rm rev}^2\,\frac{h\,\eta_c\,e\hat V_0\cos\varphi_s}{2\pi\beta c p},$$

with $\omega_{\rm rev}$ the angular revolution frequency (rad/s), $h$ the harmonic number defined by $f_{RF} = h f_{\rm rev}$, $\hat V_0$ the peak RF voltage per turn (V), $\varphi_s$ the synchronous phase, $\beta = v/c$, $p$ the momentum. The energy gain per turn is $e\hat V_0\sin\varphi_s$. $\Omega$ is the synchrotron frequency; the synchrotron tune is

$$\nu_s = \frac{\Omega}{\omega_{\rm rev}} .$$

Note (not in source): $e\hat V_0$ and $cp$ must be in the same energy unit. For $\Omega^2 > 0$ below transition with $0 < \varphi_s < \pi/2$ ($\cos\varphi_s > 0$), $\eta_c$ must be positive below transition. This matches the sign convention of p. 28, $\eta_c = 1/\gamma^2 - \alpha_c$, and is opposite to p. 16 and p. 17 (see Caveats).

### Longitudinal motion: link to the linac result (p. 28)

Linac small-amplitude longitudinal frequency, as printed:

$$\omega_l^2 = \frac{\omega^2 qE_0T\lambda\sin(-\phi_s)}{2\pi mc^2\gamma_s^3\beta_s}.$$

Symbols not defined on the slide. Note (not in source): $\omega$ is the RF angular frequency, $q$ the charge, $E_0$ the average accelerating field (V/m), $T$ the transit-time factor, $\lambda$ the RF wavelength (m), $m$ the particle mass, $\gamma_s$, $\beta_s$ of the synchronous particle.

Equivalence with the ring formula:
- Linac convention $V_{RF} = V_0\cos\omega t$; ring convention $V_{RF} = V_0\sin\omega t$.
- Hence $\varphi_s^{\rm ring} = \phi_s^{\rm linac} + \pi/2$, and $\cos(\varphi_s^{\rm ring}) = \cos(\phi_s^{\rm linac} + \pi/2) = \sin(-\phi_s^{\rm linac})$.
- Momentum compaction (slip factor) in a linac: $\eta_c = \left(\frac{1}{\gamma^2} - \alpha_c\right) = \frac{1}{\gamma^2}$, since $\alpha_c = (\Delta L/L)/(\Delta p/p) = 0$ with no bends and no dispersion.
- Energy gain per ring revolution: $e\hat V_0 = qE_0TC = qE_0T(h\beta\lambda)$, with $C$ the circumference.
- Combining these gives the linac frequency. The linac longitudinal dynamics applies to the ring, with parameters that contain the momentum compaction factor, which is zero in a linac.

## Design recipes and rules

1. Compute dispersion by propagating $(D, D', 1)^T$ with 3x3 matrices: sector bend $\mathcal{M}_{s,\rho}$, drift, thin quadrupole (p. 7 to p. 9). Bends are the only source; quadrupoles and drifts change $D$ but do not create it (p. 8).
2. For a periodic FODO arc with small bend angle, the dispersion maximum and minimum sit at the focusing and defocusing quadrupoles: $\eta^\pm = \frac{L^2}{2\rho}\kappa(2\kappa\pm1)$, $\kappa = f/L$ (p. 10). Larger $\kappa$ (weaker focusing, smaller phase advance) gives larger dispersion.
3. Momentum compaction is $\alpha_c = \frac{1}{L_0}\oint\frac{D}{\rho}ds$ and $\gamma_t = 1/\sqrt{\alpha_c}$ (p. 16). Only the dispersion inside bends contributes. To change $\gamma_t$, change $D$ inside the dipoles.
4. To make a straight section dispersion-free, build an achromat: arrange $I_c = \oint C/\rho\,ds = 0$ and $I_s = \oint S/\rho\,ds = 0$ over the bending section (p. 13). A FODO section with bends and 360 degrees total horizontal phase advance satisfies this (p. 14); the example uses four cells of about 90 degrees (identification mine). The SNS ring uses an arc of four FODO cells and dispersion-free doublet straights (p. 15).
5. Beam size at a dispersive location: $\sigma_u = \sqrt{\epsilon_u\beta + \eta^2\sigma_\delta^2}$ (p. 11). Use it to size apertures in the arcs.
6. Natural chromaticity of a thin-lens FODO cell is $-\frac{1}{\pi}\tan(\varphi_x/2)$ per cell, $-1/\pi$ for 90 degrees (p. 24). Correct with at least two sextupole families at high dispersion, one where $\beta_x \gg \beta_y$ and one where $\beta_y \gg \beta_x$ (p. 23), using $\xi_x = \xi_{x0} + \frac{1}{4\pi}\sum m_i l\eta_i\beta_{xi}$, $\xi_y = \xi_{y0} - \frac{1}{4\pi}\sum m_i l\eta_i\beta_{yi}$.
7. For a proton ring that stays below transition, keep $0 < \phi_s < \pi/2$ through the whole cycle; no 180 degree RF phase jump and no gamma-t jump system is needed (p. 26). If the ring crosses transition, a phase jump is required and a gamma-t jump with pulsed quadrupoles is often used (p. 26).
8. Synchrotron frequency $\Omega^2 = \omega_{\rm rev}^2\,h\eta_c e\hat V_0\cos\varphi_s/(2\pi\beta cp)$; energy gain per turn $e\hat V_0\sin\varphi_s$ (p. 27).

## Relevance to the Booster replacement design

Requirements from `master_prompt.txt`:

- (1) Circumference 474.2 m: not addressed. The source has no ring of this size; the SNS plot (p. 15) is a different ring.
- (2) Peak dipole field below 1.4 T: the source gives only the rigidity relation $1/\rho = 0.3B/cp$ (p. 6) and the quadrupole relation $k = 0.3\,\partial B/\partial x/cp$ (p. 18), with which bend radius and gradients can be converted to fields. Note (not in source): at 8 GeV kinetic energy, $cp = 8.89$ GeV, so $B < 1.4$ T needs $\rho > 21.2$ m.
- (3) Stable TWISS solution: p. 9 to p. 11 give the periodic dispersion condition and the thin-lens FODO solution; useful to check MAD-X output (DX at F and D quads, $\eta^\pm$).
- (4) Component spacing: not addressed.
- (5) 0.8 to 8 GeV protons: not addressed directly. Note (not in source): $\gamma = 1.853$ at 0.8 GeV and $\gamma = 9.526$ at 8 GeV kinetic energy (proton mass 0.938272 GeV); $\beta = 0.842$ and 0.994.
- (6) No transition crossing: the source defines $\alpha_c = \frac{1}{L_0}\oint D/\rho\,ds$ and $\gamma_t = 1/\sqrt{\alpha_c}$ (p. 16), the slip factor and the three regimes (p. 17), and states that crossing requires a 180 degree RF phase jump and often a gamma-t jump system (p. 26). Note (not in source): staying below transition up to 8 GeV with real $\gamma_t$ needs $\gamma_t > 9.53$, that is $\alpha_c < 1/9.526^2 = 0.0110$. The source does not treat $\alpha_c \le 0$ (imaginary $\gamma_t$), which is the other way to avoid transition; see the flexible-momentum-compaction sources for that. Rule 3 above (only $D$ inside dipoles counts) is the lever for either approach.
- (7) RF real estate for 20 Hz: the source gives the synchrotron frequency, energy gain per turn $e\hat V_0\sin\varphi_s$ and the stable phase range below transition $0 < \phi_s < \pi/2$ (p. 26, p. 27). It gives no ramp-rate or voltage numbers. A dispersion-free straight (rule 4) is the usual place for RF cavities; the source shows such straights only in the SNS example (p. 15).
- (8) Injection straight of at least 8 m: the achromat condition (p. 13, p. 14) and the SNS layout with dispersion-free doublet straights between arcs of four FODO cells (p. 15) show how to get dispersion-free straight sections. The SNS straight section in the plot is about 30 m long per superperiod (read from figure, approx.).
- (9) 10 ft tunnel width: not addressed.
- (10) Minimize peak beta: the SNS plot shows the cost of doublet straights: $\beta_x \approx 27$ m in the straights against about 13 m in the arc FODO cells (p. 15, read from figure, approx.). The beam-size formula (p. 11) and the exercise (p. 12) show that the dispersion term can exceed the betatron term at a dispersive location, so peak dispersion matters for the aperture as much as peak beta.

Parts that do not apply: the linac comparison (p. 28), electron-ring phase ranges (p. 26) and the optics analogies (p. 18, p. 22) carry no design numbers. All formulas are first-order (linear in $\delta$, thin lens for FODO results).

## Caveats

- Sign of the slip factor is not consistent: p. 16 and p. 17 use $\eta_c = \alpha_c - 1/\gamma^2 = 1/\gamma_t^2 - 1/\gamma^2$ (negative below transition), while p. 28 uses $\eta_c = 1/\gamma^2 - \alpha_c$ (positive below transition). The synchrotron frequency formula of p. 27 together with the phase ranges of p. 26 is consistent only with the p. 28 sign. Check which convention a given formula assumes. MAD-X uses its own convention, not given here.
- The slides call both $\alpha_c$ ("momentum compaction factor") and $\eta_c$ ("momentum compaction") by similar names (p. 16). The standard name for $\eta_c$ is slip factor.
- $\gamma_t = 1/\sqrt{\alpha_c}$ assumes $\alpha_c > 0$. The slides do not discuss negative $\alpha_c$.
- p. 13: the printed $D(s) = -S I_c + C I_s$ has the opposite sign to what the integral of p. 4 gives; the achromat condition is unchanged.
- p. 7, p. 8: the drift-like matrices are printed with 1 in the (1,2) entry instead of the length $l$.
- p. 19: the vertical equations mix $\kappa_{x0}$ and $\kappa_{y0}$ and have inconsistent signs in front of $\kappa^2$; transcribed as printed.
- p. 20: the sign of the gradient-error tune-shift formula depends on how $\Delta k$ is defined (see note there).
- p. 15: SNS values are read from a figure; one dipole label in the layout drawing is not clearly readable; no element lengths or strengths are given.
- p. 12: the exercise has no printed answer; the values in the note are my arithmetic.
- Author and year are not printed on the slides; they come from the PDF metadata only.

## References cited in the source

The slides cite only section numbers of an unnamed textbook: Sections 2.5.4, 5.4 (dispersion, momentum compaction), Section 12.2 (chromaticity), Chapter 6 (longitudinal dynamics in rings) (p. 2). No other references are printed.
