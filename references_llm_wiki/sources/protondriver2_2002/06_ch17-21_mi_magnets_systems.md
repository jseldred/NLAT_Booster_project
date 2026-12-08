---
title: Proton Driver Study II (Part 1)
authors: Edited by G.W. Foster, W. Chou, and E. Malamud for the Proton Driver Study II Group (chapter authors in this part: V. Kashkhin [printed spelling]; J. Griffin; D. Wildman; A. Drozhdin, D. Johnson, K. Vaziri; D. Harding; D. Wolff; A. Chen; C. Jensen; N. Mokhov; M. Shea; N. Grossman, D. Harris; P. Martin; C. Brown; W. Chou)
year: 2002 (May 2002)
identifier: FERMILAB-TM-2169
source_file: references/ProtonDriver2_2002.pdf
pages: 190-234 (front matter pp. 1-13 read for context)
part: Part B (A 2-MW Main Injector and Upgrade of Beamlines), Chapters 17 to 21 (Large Aperture Quadrupole; Passive Damper and Active Feedback; Radiation, Shielding and Collimation; Upgrade of Other Technical Systems; Upgrade of Beamlines) and Appendices 2 (R&D Program) and 3 (Charge from the Director). Appendix 1 (Cost Estimates, pp. 227-230) is not covered in this page.
type: design report
topics: [proton-driver, magnets, apertures, collimation, beam-loss, rf-acceleration, extraction, injection]
---

# Proton Driver Study II, Part B: Main Injector large aperture quadrupole, dampers, radiation and collimation, technical systems, beamlines, R&D, charge

Page numbering: the report numbers pages per chapter (for example "17 - 1"). PDF p. 190 = 17-1, p. 194 = 18-1, p. 197 = 19-1, p. 205 = 20-1, p. 216 = 21-1, p. 227 = A-1, p. 231 = A-5, p. 233 = A-7. Front matter: title p. 1, author list p. 2, table of contents pp. 3-5, Executive Summary pp. 7-9, Chapter 1 starts p. 10. All page references below are PDF pages.

**Scope warning.** Everything in Chapters 17 to 21 is about the **Fermilab Main Injector (MI)**, the 8-120 GeV synchrotron that receives beam from the 8 GeV ring, and about the beamlines fed by the MI (NuMI, MiniBooNE, Meson/Neutrino/Proton areas). It is **not** about the 8 GeV ring that would replace the Booster (that is Part A, Chapters 1 to 12, covered in other pages of this wiki). The MI numbers here (120 GeV, 0.65 Hz, 3.3 km class ring, 102 mm quadrupole bore) must not be copied into the Booster replacement design. The parts that do carry over are: the conventional quadrupole design numbers (gradient, bore, current density, saturation) in Chapter 17, the conventional-magnet limits on ramp rate (voltage to ground, eddy currents, heating) in Section 20.1, the two-stage collimation design in Section 19.2, the MI acceptance and kicker apertures that set what the 8 GeV ring must deliver, and the Booster-related R&D in Appendix 2.

## Summary

Part B of PD2 describes what the MI must change to run with $1.5\times10^{14}$ protons per cycle at 120 GeV with a 1.533 s cycle (1.9 MW), five times the MI design intensity, once a new 8 GeV Proton Driver feeds it (pp. 8, 212, 217). This page covers Chapters 17 to 21 and Appendices 2 and 3. Chapter 17 specifies a Large Aperture Quadrupole (LAQ): same design as the regular MI quadrupole, bore 83.48 mm to 102.24 mm, 4 to 6 turns per pole, 19.6 T/m, 2.134 m, 3630 A peak, on the same bus as the regular quadrupoles, with about 1% more gradient loss from saturation at full current (pp. 190-192). Chapter 18 compares a modified versus a new MI rf system for transient beam loading and proposes a modular broadband active longitudinal damper (pp. 194-196). Chapter 19 scales MI radiation issues by about 6 and designs a two-stage collimation system in the MI-30 straight section intercepting 11 kW (pp. 197-203). Chapter 20 covers magnets (no magnet limit down to a 1 s cycle, apart from voltage to ground), power supplies (1.5 s cycle possible at the limit of the present bus voltages; 1.0 s needs twice the voltage), cooling water, kickers (aperture 33 mm V x 81 mm H, enlargement possible), the beam abort dump (290 °C peak in graphite) and controls (pp. 205-215). Chapter 21 covers NuMI, MiniBooNE and the external beam areas (pp. 216-226). Appendix 2 lists R&D, including Booster items (rf cavity aperture, space charge, inductive inserts, magnet field measurement, dual-harmonic 15 Hz supply) (pp. 231-232). Appendix 3 is the Director's charge with the reference parameters (pp. 233-234).

## Key numbers

| Quantity | Value | Units | Context | Page |
|---|---|---|---|---|
| PD2 8 GeV synchrotron circumference | 474.2 | m | Part A ring, same as present Booster; 1:7 with MI | 7, 10-11 |
| MI acceptance at 8 GeV (normalized) | 40π | mm mrad | reason PD2 emittance is 40π | 11 |
| MI protons per cycle, upgrade | $1.5\times10^{14}$ | p | 5 x MI design $3\times10^{13}$ | 8 |
| MI cycle time, upgrade (design) | 1.533 (1.867) | s | 0.65 Hz (0.54 Hz) | 8, 209 |
| MI beam power, upgrade | 1.9 | MW | 120 GeV | 8, 212 |
| PD beam power injected into MI | ~0.13 | MW | at 8 GeV | 201 |
| MI design ramp rate | 240 | GeV/s | with 1.467 s cycle | 205 |
| Kinetic 8 GeV as momentum | 8.889 | GeV/c | injection momentum in ramp tables | 207, 208 |
| Regular MI quadrupole bore diameter | 83.48 | mm | 4 turns/pole | 190 |
| LAQ bore diameter | 102.24 | mm | 6 turns/pole | 190 |
| LAQ gradient | 19.6 | T/m | Table 17.1 | 190 |
| LAQ length | 2.134 | m | | 190 |
| LAQ integrated gradient | 41.87 | T m/m | | 190 |
| LAQ peak / rms current | 3630 / 2000 | A | | 190 |
| LAQ resistance / inductance | 7.3 / 1.5 | mΩ / mH | | 190 |
| LAQ peak / rms power | 96 / 29 | kW | | 190 |
| LAQ conductor | 14.35 x 25.4, hole 6.35 | mm | copper, water cooled | 190 |
| LAQ cooling | 4 circuits, 4 atm, 16 l/min, ΔT 27 °C | | | 190 |
| LAQ weight | 5800 | kg | | 190 |
| Gradient loss at ~3600 A, regular / LAQ | ~0.8 / ~1.9 | % | saturation (read from figure, approx.) | 192 |
| Peak $\lvert B\rvert$ in LAQ iron | 2.07 | units not printed (T presumably) | 2D field map | 191 |
| MI dipole voltage to ground, nominal | up to 500 | V | coil to through-bus 1000 V | 205 |
| MI dipole insulation test | 5000 to ground, 10000 coil-to-bus | V DC | leakage < 5 µA (measured < 0.05 µA) | 205 |
| MI dipole partial-discharge extinction voltage | ~535 | V | one spare dipole, Sept. 2000 | 205 |
| MI sextupole test voltage | 1500 | V | production | 205 |
| MI bus voltages (ramp / invert) | bend 12.0 / -10.8; QD, QF 2.9 / -2.6 | kV | sets ramp-rate limit | 207 |
| Transient beam-loading voltage, modified MI cavity | 140 | kV | after 84 bunches of $3\times10^{11}$ | 195 |
| Max MI cavity voltage at injection (present) | 110 | kV | tuner sparking | 195 |
| Active damper module | 10 kW amplifier, 1 kV peak gap, 100 kHz to 250 MHz | | 50 Ω broadband cavity | 196 |
| Collimation: beam fraction removed | 1% at injection, 0.5% at top energy | | assumption | 203 |
| Collimation: power on each secondary / total | ~5 / 11 | kW | | 203 |
| Collimator: jaw length secondary / primary | 0.5 / 0.1 | m | primary has 1 mm W jaw | 203 |
| Collimator: lattice space incl. bellows | ~0.6 | m | | 203 |
| Collimator motion | 50 mm range, 25 µm steps, 2.5 mm/s | | | 203 |
| Local steel shielding at collimators | ~1 m thick, ~2.5 m long | | | 203 |
| MI kicker aperture (most) | 33 V x 81 H (1.3 x 3.2 in) | mm | | 211 |
| MI-10 kicker aperture | 44 V x 95 H (1.75 x 3.75 in) | mm | | 211 |
| Achievable kicker aperture, MI-30/52/60 | 1.55 V x 3.5 H | in | magnetic gap 2.05 x 4.25 in | 211 |
| MI beam pipe aperture | 2 | in | goal for kicker aperture | 232 |
| Abort dump spot size, 120 GeV | σx 4.88, σy 1.52 | mm | 40π normalized | 212 |
| Abort dump graphite core | 2.4 m long, 6 x 6 in blocks | | lengthen to ~3 m | 212 |
| MI shielding (design / structural) | 24.5 / 26.5 | ft soil equivalent | +2 ft = x5.2 attenuation | 200 |
| MI rf LCW heat load, upgrade | 7.5 (from 3.3) rf; 2.5 (from 0.5) cavity | MW | | 209 |

## Content

### Front matter context (pp. 1-13)

- Report: FERMILAB-TM-2169, May 2002, "Proton Driver Study II (Part 1)", edited by G.W. Foster, W. Chou, and E. Malamud for the Proton Driver Study II Group (pp. 1-2). The report is preliminary; Part A (8 GeV synchrotron) is complete, Part B (MI and beamlines) is to be expanded, Part C (8 GeV superconducting linac) is not finished (p. 7).
- Part A ring: 8 GeV, 474.2 m (same as the Booster), 0.5 MW, transition-free lattice with zero-dispersion straights, 15 Hz dual-harmonic resonant supply (15 Hz plus 12.5% of a 30 Hz component, lowering peak rf power by 25%), large-aperture magnets with external vacuum skins and perforated metallic liners, two-stage collimation catching ~99% of losses, doublet lattice with racetrack geometry, solid conductor coils with parallel connections (pp. 7-8). Linac upgraded to 600 MeV, $2.5\times10^{13}$ protons per cycle (pp. 8, 10).
- Table 1.1 (p. 10): PD1 vs PD2: circumference 711.3 / 474.2 m; linac 400 / 600 MeV; peak energy 16 / 8 GeV; protons per cycle $3\times10^{13}$ / $2.5\times10^{13}$; protons per bunch $2.4\times10^{11}$ / $3\times10^{11}$; 15 / 15 Hz; rf 53 / 53 MHz; normalized transverse emittance 60π / 40π mm mrad; beam power 1.2 / 0.5 MW.
- "Because the acceptance of the Main Injector at 8 GeV is 40π, the normalized transverse beam emittance is also chosen to be 40π in PD2" (p. 11). The 474.2 m size gives circumference ratios 1:1 with the Accumulator and 1:7 with the MI (p. 11).
- Part B upgrade (p. 8): MI from $3\times10^{13}$ per cycle, 1.867 s (6-batch), 0.3 MW to $1.5\times10^{14}$ per cycle, 1.533 s, 1.9 MW. Main required item is rf (double the power amplifiers per cavity, add two cavities), plus γt-jump, large aperture quadrupoles, passive dampers and active feedback, collimation, large-aperture kickers, and modest power supply, beam dump and rf cooling upgrades.

### Chapter 17. Large Aperture Quadrupole (V. Kashkhin, pp. 190-193)

**Purpose (p. 190).** In MI straight sections MI-10, MI-30, MI-40, MI-52 and MI-62 (and MI-60 when the NuMI extraction line is in place), the quadrupoles upstream of the Lambertson magnets limit the physical aperture, because the beam is deflected there during injection and extraction. To reduce beam losses there, Large Aperture Quadrupoles (LAQ) replace the regular quadrupoles.

**Design choice (p. 190).** The LAQ has the identical design of the regular MI quadrupole, except:
- aperture diameter 83.48 mm → 102.24 mm;
- turns per pole 4 → 6.

It is based on MI regular quadrupole materials and technology: same copper conductor, same low-carbon laminated steel, same electrical insulation. One change: a separate coil vacuum impregnation technique is used "for better reliability" (p. 190).

**Table 17.1. Large Aperture Quadrupole Parameters (p. 190)**

| Parameter | Value | Units |
|---|---|---|
| Aperture diameter | 102.24 | mm |
| Length | 2.134 | m |
| Strength | 19.6 | T/m |
| Integrated strength | 41.87 | T-m/m |
| Turns/pole | 6 | |
| Peak current | 3630 | A |
| RMS current | 2000 | A |
| Winding resistance | 7.3 | mΩ |
| Inductance | 1.5 | mH |
| Peak power | 96 | kW |
| RMS power | 29 | kW |
| Conductor dimensions | 14.35 × 25.4 | mm |
| Conductor hole diameter | 6.35 | mm |
| Number of water circuits | 4 | |
| Water pressure drop | 4 | atm |
| Water flow | 16 | l/min |
| Water temperature rise | 27 | °C |
| Weight | 5800 | kg |

**Powering and tracking (p. 190).** The LAQs are on the same bus as the regular quadrupoles. Because of its larger aperture the LAQ has higher iron saturation in the pole area. The resulting ~1% gradient difference between regular quadrupole and LAQ "can be compensated by an additional correction coil" (p. 190). Appendix 2 adds that a "4-in." LAQ must be fabricated and measured because the fields must track the regular quadrupoles during the ramp (p. 232).

Note (not in source): consistency checks on Table 17.1.
- $G\,L = 19.6 \times 2.134 = 41.83$ T m/m, versus 41.87 printed (0.1% difference).
- Pole-tip field $B_{tip} = G\,r$ with $r = 51.12$ mm: $B_{tip} \approx 1.00$ T for the LAQ; for the regular quadrupole at the same gradient, $r = 41.74$ mm gives $B_{tip} \approx 0.82$ T.
- Ideal (infinite-permeability) quadrupole ampere-turns per pole: $NI = G r^2/(2\mu_0)$, with $G$ in T/m, $r$ in m, $\mu_0 = 4\pi\times10^{-7}$ T m/A. LAQ: $19.6 \times 0.05112^2 / (2.513\times10^{-6}) \approx 2.04\times10^4$ A-turns, versus $6 \times 3630 = 2.18\times10^4$ A-turns supplied (ideal value is 94% of supplied). Regular quadrupole: $19.6 \times 0.04174^2/(2.513\times10^{-6}) \approx 1.36\times10^4$ versus $4 \times 3630 = 1.45\times10^4$ (also 94%). The ratio $(102.24/83.48)^2 = 1.500$ equals the turn ratio 6/4, which is why the LAQ can share the bus with the regular quadrupoles at the same current.
- Conductor copper area $14.35\times25.4 - \pi(6.35/2)^2 = 364.5 - 31.7 = 332.8$ mm²; current density 10.9 A/mm² peak, 6.0 A/mm² rms.
- $I_{rms}^2 R = 2000^2 \times 7.3$ mΩ $= 29.2$ kW and $I_{peak}^2 R = 96.2$ kW, matching the table.
- Water: $\Delta T = P/(\dot m c_p) = 29\,\text{kW}/(0.267\,\text{kg/s} \times 4186\,\text{J/(kg K)}) = 26$ °C, matching 27 °C if 16 l/min is the total flow through the 4 circuits.
- Stored energy at peak: $\tfrac12 L I^2 = 0.5 \times 1.5\,\text{mH} \times 3630^2 \approx 9.9$ kJ.
- Gradient in Table 17.1 (19.6 T/m) and the normalization gradient in Fig. 17.2 at maximum current (20.47 T/m) differ by 4%. The source does not explain this; possibly the table value is at a lower operating current, but that is not stated.

**Figure 17.1 (p. 191). Flux lines and flux density distribution.** 2D magnetostatic map of one eighth of the cross section (0 to 45° sector), axes X [m] 0 to ~0.33 and Y [m] 0 to ~0.30. Color scale "Component: BMOD" from 1.59×10⁻²⁰ to 2.073 (units not printed; T presumably), midpoint 1.0366. The coil block (red rectangle) sits on the X axis at X ≈ 0.09 to 0.19 m, Y ≈ 0 to 0.027 m (read from figure, approx.). The highest flux density (magenta, ≈2 T) is in the pole root region near X ≈ 0.02 to 0.12 m, Y ≈ 0.02 to 0.10 m; the return yoke at X ≈ 0.24 to 0.33 m is at ≈0.5 to 1 T (cyan/blue) (read from figure, approx.). The yoke outer boundary is at X ≈ 0.33 m, consistent with the 26 in (660 mm) across-flats octagon in Fig. 17.4. The operating point (current) of this map is not stated; the 2.07 T peak suggests maximum current (my inference).

**Figure 17.2 (p. 191). Field quality at injection (left) and maximum current (right).** Same eighth-section geometry, zoom X [m] 0 to ~0.065, Y [m] 0 to 0.05. Plotted quantity: BMOD/(G·sqrt(X²+Y²)) − 1, i.e. the relative deviation of |B| from an ideal quadrupole field, with G = 2.897533 T/m at injection and G = 20.47381 T/m at maximum current (values printed in the plot labels; units of G inferred, not printed). Color scale −5.0×10⁻⁴ to +5.0×10⁻⁴. The pole surface (dark blue region) is near the 45° line at radius ≈ 0.051 m (corner at X = Y ≈ 0.036 m), consistent with the 102.24 mm bore. In both maps the region within ±5×10⁻⁴ (green/yellow) extends along the X axis to X ≈ 0.033 to 0.035 m before the +5×10⁻⁴ (orange/red) contours begin, and the out-of-range white region starts near X ≈ 0.040 to 0.045 m on the axis; along the 45° line the good-field region reaches r ≈ 0.04 m (read from figure, approx.). Injection and maximum-current maps look nearly identical; at maximum current the colored contours near X ≈ 0.035 to 0.045 m are slightly wider (read from figure, approx.). Note (not in source): the good-field radius is therefore about 33 to 35 mm, i.e. 65 to 70% of the 51 mm bore radius, at the ±5×10⁻⁴ level.

**Figure 17.3 (p. 192). Relative gradient change of the regular MI quadrupole and the LAQ.** x axis: current, A (0 to 4000); y axis: relative gradient change (dimensionless, −0.02 to +0.005). Curves (read from figure, approx.):

| Current (A) | Regular | Large Bore (LAQ) |
|---|---|---|
| 0 to ~500 | 0 | 0 to +0.0002 |
| 1000 | 0 | −0.003 |
| 1500 | 0 | −0.0048 |
| 2000 | −0.0008 | −0.0063 |
| 2600 | −0.002 | −0.0095 |
| 3150 | −0.0035 | −0.0115 |
| ~3600 (end) | −0.0077 | −0.0187 |

The LAQ starts to lose gradient from ~500 A; the regular quadrupole only from ~1500 A. Both drop faster above ~3150 A. The difference at full current is ~1.1%, the "~1%" quoted in the text (p. 190).

**Figure 17.4 (p. 192). LAQ cross-section.** Engineering drawing, octagonal yoke with four poles on the diagonals and four coils on the horizontal and vertical axes (coils sit between poles). Dimensions printed (the drawing is a low-resolution image; values partly legible): across flats "26.0" in "[660.4 mm]" (two dimensions, horizontal and diagonal); top dimension "15.0" in "[38x mm]" (last digits not legible; 15.0 in = 381 mm); bore "Ø4.0xx" in "[102.x]" (consistent with 102.24 mm in the text); coil height dimension "2.24" or "2.34" in "[5x.x mm]" (not legible enough to decide). Coil note (partly legible): "COIL: ONE LAYER 6 TURNS, CONDUCTOR 1.000" x .565", HOLE DIAMETER .25"", i.e. 25.4 x 14.35 mm with 6.35 mm hole, matching Table 17.1. The conductor grid drawn in each coil cannot be counted reliably at this resolution.

**Figure 17.5 (p. 193). LAQ end view.** Drawing of the octagonal yoke with coil ends, water and bus connections on the outside, two rectangular terminal/mounting plates at the lower left and right. No dimensions printed.

### Chapter 18. Passive Damper and Active Feedback (pp. 194-196)

#### 18.1 RF Cavity Passive Spurious Mode Damping (J. Griffin, p. 194)

- With higher intensity, spurious resonant modes in the MI rf cavities (and elsewhere) are stronger sources of longitudinal instability.
- Existing cavities have higher-order-mode (HOM) dampers attached to the vacuum seal cooling fans, effective at the two main offending modes, 128 MHz and 225 MHz.
- Originally there were also iris-coupled mode dampers with frequency-selective ferrite (Indiana General Q2) at each end wall; the iris ports may still be there but possibly covered with copper because of water leaks in the ferrite cooling plates. Improved ferrite cooling could be added if measurements show the iris dampers help.
- The cavity revisions of Ch. 15 will probably move the mode frequencies; they must be remeasured.
- Ch. 15 proposes coupling 50 to 70 kW additional rf power out of each cavity into matched water-cooled loads, to give margin against Robinson instability. If the output couplers (inductive loops, possibly capacitive) are placed and configured properly, they can also damp spurious modes.
- Study with cavity codes such as enhanced versions of MAFIA.

#### 18.2 Longitudinal Feedback and Damping (D. Wildman, pp. 194-196)

Two options both lower the cavity shunt impedance $R_s$ by dissipating more power in the cavity (pp. 194-195):
- Modified existing system: lower $R_s$ by lowering $Q$, connecting a 150 kW rf load to the cavity. $R_s/Q$ unchanged.
- New system (Sec. 15.9): lower $R_s$ by lowering the characteristic impedance $Z_0$, $Q$ unchanged; $R_s/Q$ lowered by a factor 4.

In the steady-state beam-loading limit they are equivalent. For transients (time scales short compared to $2Q/\omega$) the induced voltage after a bunch is proportional to $R_s/Q$, so the new system gives 4 times smaller transient voltages (p. 195).

The cavity tuning loop cannot follow on the time scale of a 1.6 µs Booster batch (p. 195). For the modified cavities with narrow bunches of $3\times10^{11}$ protons, the beam-induced voltage in one cavity after 84 bunches is (p. 195)

$$V_b \approx 84\,\omega\,\Delta q\,\frac{R_s}{Q} = 140\ \text{kV},$$

with $\omega$ the rf angular frequency (rad/s), $\Delta q$ the bunch charge (C), $R_s/Q$ in Ω. At injection the cavity voltage is limited to 110 kV by tuner sparking, so the phase shift of the total cavity voltage is $\theta = \arctan(140/110) \approx 52°$; beam is lost because the last bunch loses 140 keV/turn and can gain only 110 keV/turn (p. 195). For the new system: $140/4 = 35$ kV, and at 150 kV injection voltage $\theta = \arctan(35/150) = 13°$, the same as the phase shift observed in the present MI at injection (p. 195).

Note (not in source): with $\Delta q = 3\times10^{11}\times1.602\times10^{-19} = 4.8\times10^{-8}$ C and $\omega = 2\pi\times53$ MHz $= 3.33\times10^8$ s⁻¹ (53 MHz from Table 1.1, p. 10), the formula implies $R_s/Q \approx 140\,\text{kV}/(84\times16.0\,\text{A}) \approx 104$ Ω for the modified cavity.

Conclusions (pp. 195-196):
- If the present MI rf is modified, a fast feedback loop around each cavity is "absolutely necessary" for stability against transient beam loading. The new system without fast feedback would perform like the present MI.
- Fast feedback: a direct loop in the tunnel around each cavity; a fraction of the detected gap voltage is summed with the drive to reduce amplitude and phase excursions.
- Longitudinal coupled-bunch damping will be required in PD2. Modified cavities need redesigned HOM dampers (the three existing passive HOM dampers need more coupling and more power dissipation); any new cavity needs effective HOM dampers.
- If other ring structures drive coupled-bunch instabilities, an active longitudinal damper is needed. Proposed modular system: each module a 50 Ω broadband rf cavity driven by a commercial 10 kW solid-state amplifier, peak gap voltage up to 1 kV over 100 kHz to 250 MHz, driven from the existing resistive wall monitor signal. Start with one module for tests; add modules during commissioning as intensity rises (p. 196).

### Chapter 19. Radiation, Shielding and Collimation (A. Drozhdin, D. Johnson, K. Vaziri, pp. 197-204)

#### 19.1 Radiation and Shielding

**19.1.1 Introduction (p. 197).** Assumes the PD gives about 6.5 times more protons per hour than the original MI design; measured and calculated data are scaled.

**Table 19.1. Main Injector Design Beam Intensities (p. 197)**

| Description | Protons/hr during operation | Type of occupancy |
|---|---|---|
| MI-8 beam line | $5.7\times10^{16}$ | Unlimited |
| MI | $5.7\times10^{16}$ | Unlimited |
| P150 beam line, 8 GeV | $5.7\times10^{16}$ | Unlimited |
| P150 beam line, 120 GeV | $3.9\times10^{16}$ | Unlimited |
| P150 beam line, 150 GeV | $3.3\times10^{16}$ | Unlimited |
| A150 beam line, 150 GeV protons | $3.3\times10^{16}$ | Unlimited |
| A150 beam line, 150 GeV anti-protons | $3.3\times10^{16}$ | Unlimited |
| F0 to AP1 beam line, 8 GeV | $2.9\times10^{17}$ | Minimal |
| F0 to AP1 beam line, 120 GeV | $3.9\times10^{16}$ | Minimal |
| Meson 120 | $3.9\times10^{16}$ | Unlimited/Minimal |
| Recycler Ring (RR)* | $1.5\times10^{16}$ | Unlimited |
| MI-40 beam absorber, 150 GeV (protons/year) | $1.0\times10^{19}$ | Unlimited |

\* RR protons or antiprotons administratively limited to $<1.5\times10^{16}$ per hour to allow access to the Tevatron F0 region during an RR store.

**Table 19.2. Projected Losses Based on the Current MI Design (p. 198)**

| Category | Energy | Protons | Per hour |
|---|---|---|---|
| Operational losses | 8 GeV | $1.0\times10^{19}$/year (#) | $1.67\times10^{15}$/hr |
| Operational losses | 120 GeV | $4.1\times10^{18}$/year | $6.83\times10^{14}$/hr |
| Accidental losses | 8 GeV | $5.7\times10^{16}$/accident | |
| Accidental losses | 120 GeV | $8.5\times10^{15}$/accident | |

(#) 1 year = 6000 operational hours. Issues: groundwater contamination, activated air, residual activation of equipment and cooling water, shielding (p. 198).

**19.1.2 Ground Water Contamination (p. 198).** Federal limit for tritium in groundwater: 20 pCi/ml. Reduction factors from a geological contaminant transport code (Table 19.3):

| Location | Reduction factor due to seepage |
|---|---|
| MI-62 | $1.0\times10^{-9}$ |
| MI-52 | $6.5\times10^{-9}$ |
| MI-40 | $1.1\times10^{-7}$ |
| MI-30 | $6.7\times10^{-7}$ |
| MiniBooNE target area (vicinity of MI injection) | $<9.7\times10^{-15}$ |

The weakest reduction is $6.7\times10^{-7}$ at MI-30; groundwater is not an issue at PD intensities. Tritium in sump samples from 17 MI locations has been ≤ 0.1 pCi/ml.

**19.1.3 Activated Air Emissions (p. 199).** DOE access limit 0.1 DAC (Derived Air Concentration). Table 19.4 (scaled from measurements, assuming 2% beam loss):

| Expected beam extracted per hour | E (GeV) | DAC (current MI) | PD2 (DAC x 6) | PD2 DAC (1-hour delay) | PD2 DAC (2-hour delay) |
|---|---|---|---|---|---|
| $5.70\times10^{16}$ | 8 | 0.33 | 2.01 | 0.14 | 0.02 |
| $3.90\times10^{16}$ | 120 | 1.74 | 10.46 | 0.74 | 0.08 |
| $3.30\times10^{16}$ | 150 | 1.74 | 10.46 | 0.74 | 0.08 |

Column 4 is immediately after beam off. More than 95% of the activity is ¹¹C (20 min half-life) and ¹³N (10 min). Delays before entry meet the DOE limit.

**19.1.4 Residual Activity (pp. 199-200).** Kickers 622 and 100 show 20 to 50 mrem/hr; they are next to the Lambertsons at MI-62 and MI-10, which dominate. Linear scaling with intensity gives rem/hr levels at some places. Most short-lived isotopes in iron decay within the first hour; waiting a few more hours lowers dose only by about 2. "If MI beam optics is not improved, access and repairs will become more difficult." Cooling water activity will also rise.

**Table 19.5. Residual dose rate history of MI components, mrem/hr at 1 ft, one hour after beam-off (p. 200).** NR: < 20 mrem/hr or not surveyed. (Some entries are printed in red in the source; the meaning of the red color is not stated.)

| Survey date | MI10 LAM | Q105 | Q109 | Q112 | Q113 | Q114 | Q313 | 321 LAM | MI40 LAM | MI52 LAM | MI62 LAM | Q626 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 2/21/2002 | 30 | 30 | 40 | NR | 50 | NR | NR | 400 | 40 | 150 | 100 | NR |
| 1/9/2002 | 60 | NR | 30 | NR | 40 | NR | NR | 125 | 20 | 150 | 150 | 20 |
| 11/18/2001 | 50 | NR | NR | NR | NR | NR | NR | NR | NR | NR | 60 | 20 |
| 10/7/2001 | 70 | NR | NR | NR | NR | 170 | NR | 100 | 40 | 200 | 100 | 25 |
| 7/10/2001 | 50 | NR | NR | 40 | NR | NR | 50 | 70 | 40 | 30 | 120 | 40 |
| 1/15/2001 | 50 | NR | NR | NR | NR | NR | NR | 60 | 30 | 20 | 50 | 60 |
| 11/6/2000 | 70 | NR | NR | NR | NR | NR | NR | 160 | 80 | 50 | 200 | 350 |
| 9/5/2000 | 150 | NR | NR | NR | NR | NR | NR | 100 | 100 | 50 | 70 | 130 |
| 7/5/2000 | 100 | NR | NR | NR | NR | NR | NR | 120 | 100 | 50 | 100 | 200 |
| 6/23/2000 | 200 | NR | NR | NR | NR | NR | 100 | 175 | 120 | 60 | 100 | 300 |
| 3/16/2000 | 150 | NR | NR | NR | NR | NR | NR | 150 | 100 | 45 | 25 | 20 |
| 2/23/2000 | 130 | NR | NR | NR | NR | NR | NR | NR | 100 | 50 | NR | NR |
| 2/7/2000 | 200 | NR | NR | NR | NR | NR | NR | NR | NR | 100 | 50 | 35 |
| 1/22/2000 | 500 | NR | NR | NR | NR | NR | NR | 300 | 150 | 200 | 75 | 90 |

**19.1.5 Shielding (p. 200).** If dose outside shielding rises by 6, two options: (a) design soil-equivalent shielding is about 24.5 ft (Preliminary Safety Analysis Report); the enclosure is built to support 26.5 ft. Two extra feet give about 5.2 times more attenuation, almost enough to keep present berm postings. (b) Most berms are "Unlimited Occupancy" (< 50 µrem/hr); a factor 5 higher makes them "Controlled Area"; a few places (e.g. MI-8 service building) may need fencing as "Radiation Area"; access procedures may change at AP2 and the MI-8 cross-over. Option (b) is much cheaper.
Note (not in source): 5.2 for 2 ft corresponds to a factor ≈ 2.3 per foot of soil.

**19.1.6 Conclusion (p. 200).** PD injection will not significantly affect MI operations; most issues are handled by operations, procedures and postings. Residual activity in beamline equipment is the only issue that needs further R&D.

#### 19.2 Collimation (pp. 201-203)

**19.2.1 Requirements (p. 201).**
- PD beam power injected into the MI ~0.13 MW; tight MI aperture defined by the extraction and injection Lambertson magnets; complicated orbit bumps during the cycle. These constrain beam losses.
- All eight MI straight sections are occupied by rf, injection or extraction. Horizontal orbit bumps that move the closed orbit toward the Lambertson septa prevent horizontal collimators close to the beam in injection/extraction straights. Only MI-30 is usable.
- MI-30 has a kicker at its center used for MI→Recycler extraction and Recycler→MI injection, and a horizontal closed-orbit bump (Fig. 19.1) from MI-22 to MI-32 to reduce kicked-beam displacement. Resolution: retract primary and secondary collimators during antiproton recycling cycles.
- Zero dispersion in the straight sections complicates momentum collimation; special measures such as "beam-in-gap cleaning" (suggested for SNS) may be needed for off-momentum particles.

**Figure 19.1 (p. 201).** Horizontal closed-orbit bump vs path length. x axis: path length, m (1400 to 2100); y axis: horizontal bump, mm (−30 to +30). Lattice element markers along y = 0; labels MI-22 (~1510 m), MI-30 (~1720 m), MI-32 (~1930 m). Bump extrema (read from figure, approx.): +21 mm at ~1500 m, −26 at ~1560, +26 at ~1620, −29 at ~1690, ~0 near the MI-30 center (~1720), −29 at ~1750, +26 at ~1810, −26 at ~1865, +25 at ~1925, −15 at ~1990 m. The bump is zero outside ~1470 to ~2010 m.

**Figure 19.2 (p. 202).** Beta functions and collimator locations in MI-30. x axis: path length, m (~1630 to ~1825); y axis: beta functions, m (−10 to 70). Two curves (horizontal and vertical; the legend line styles cannot be told apart in the scan). Peaks alternate between the two planes about every 17 m; peak values ~45 to 60 m, minima ~6 to 10 m (read from figure, approx.). Specifically, maxima near 1640 (30 m), 1660 (60), 1677 (55), 1695 (55), 1712 (60), 1730 (60), 1747 (55), 1764 (55), 1781 (60), 1798 (60), 1813 (42), 1825 (30) m (read from figure, approx.). Collimator labels (read from figure, approx.): prH ~1712 m, KM (kicker magnet, my identification) ~1712 m, H1 ~1722 m, prV ~1730 m, V1 ~1735 m, H2 ~1781 m, V2 ~1798 m. PrH, PrV primary; H1, H2, V1, V2 secondary.

**Figure 19.3 (p. 202). Secondary collimator cross-section.** L-shaped jaw (vertical jaw plus horizontal jaw) inside a vacuum tank; cooling water tubes outside the jaw. Dimensions: 30 mm (weld relief offset at top), 90 mm (jaw height), 70 mm (tank inner height), 100 mm (jaw width), 125 mm (tank width). "Possible size of circulating beam 5-15 mm" (ellipses drawn). Label "collimator in a working position".

**19.2.2 Parameters (p. 203).**
- Two-stage system: one primary and two secondary collimators per plane (horizontal and vertical). Secondaries at optimal phase advance downstream of primaries, so halo is caught at the secondaries on the first turn after scattering in the primary.
- Assumed 1% of beam collimated at injection and 0.5% at top energy. Simulation: most power on the two secondaries, ~5 kW each; total 11 kW. Needs local steel shielding ~1 m thick, ~2.5 m long, covering the secondaries and the first downstream quadrupole.
- Whole system in the downstream 2.5 periods of MI-30; 1.5 periods left upstream for electron cooling and the Recycler kicker in a low-radiation region.
- Distributed collimators in free drift spaces around the ring could be studied but are "much more complicated and expensive" at this power.
- Mechanics as Tevatron Run II collimators: secondary = 2 stainless steel pieces, 0.5 m long, welded in an "L"; inside a stainless box with bellows at each end; full motion range 50 mm, steps down to 25 µm, max speed 2.5 mm/s; LVDT position read-back. Primary = same assembly with 0.1 m long "L" blocks and 1 mm thick machined tungsten jaws bolted on (steel blocks act as heat sink). Whole assembly including bellows ~0.6 m of lattice space.
- Cooling: standard LCW through channels outside the box removes 11 kW DC from one collimator; 2.2 gal/min gives 20 °C rise.
Note (not in source): 2.2 US gal/min = 0.139 kg/s; 0.139 x 4186 x 20 = 11.6 kW, consistent.

### Chapter 20. Upgrade of Other Technical Systems (pp. 205-215)

#### 20.1 Magnets (D. Harding, pp. 205-206)

Statement (p. 205): magnet properties do not limit running the MI at its design rate of 240 GeV/s with a 1.467 s cycle. Shorter cycles down to 1 s "appear viable", but tests are advised before running much faster than design. The section treats the 1 s case. There are about two dozen magnet types; the section covers the most numerous.

**20.1.1 Voltage to ground (p. 205).** Doubling the ramp rate (1 s cycle) doubles the inductive voltage across each magnet, the dominant factor for ring magnets.
1. Dipoles: nominal ramp gives up to 500 V coil-to-ground and 1000 V coil-to-through-bus; in faults coil-to-ground reaches 1000 V. Doubling the ramp rate roughly doubles these with the existing bus configuration. Insulation designed for 5000 V DC to ground and 10,000 V coil-to-through-bus; every production magnet tested at these with leakage limit < 5 µA; actual current below the 0.05 µA measurement limit. AC operation is more demanding because of partial discharge: in Sept. 2000 C. Jach measured one spare MI dipole and found a partial-discharge extinction voltage of about 535 V. This is safe for present operation but should be examined further for higher ramp rates (more samples, localize the discharge).
2. Quadrupoles: doubling the ramp rate needs additional quadrupole power supplies; spacing them around the ring keeps voltage to ground as now. Corona tests on old and new quadrupoles suggested.
3. Sextupoles: tested to 1500 V in production.
4. Other magnets (p. 206): strings are short enough that voltage to ground is not an issue.

Note (not in source): for a single magnet the inductive voltage is $V = L\,dI/dt$; for a string of $n$ magnets fed from one point the voltage to ground grows with the number of magnets between the supply and the far end, which is why adding distributed supplies (item 2) keeps it constant.

**20.1.2 Field quality (p. 206).** Steel field shape is not expected to vary with ramp rate during acceleration; a small change of strength and of the dipole sextupole component at injection is possible (MI Technical Design Handbook sec. 3.1, p. 15), handled by small dipole and sextupole bus current changes.

**20.1.3 Beam tube eddy currents (p. 206).** Eddy currents double with ramp rate: (i) heating is negligible because the beam tube is in close contact with the pole, which is a good heat sink; (ii) field distortion is mainly a sextupole. The sextupole system was sized for the dipole saturation sextupole at 150 GeV; the extra eddy-current sextupole on a 120 GeV ramp is small compared to that (MI-Note 0100), so the present sextupoles can compensate.

**20.1.4 Magnet heating (p. 206).** Ramp rate is not high enough for significant eddy-current heating in the magnets. All ring and beamline magnets are designed to run DC at peak current, so rms dissipation is not a concern while cooling water is at nominal pressure and temperature. The shorter cycle has lower rms power than the design antiproton-production cycle and the design slow-spill cycle.

#### 20.2 Power Supplies (D. Wolff, pp. 206-209)

**20.2.1 Present capability (p. 207).** Rectifier station voltage sets the ramp-rate limit.

| Bus | Ramp | Invert |
|---|---|---|
| Bend bus | 12.0 kV | −10.8 kV |
| QD bus | 2.9 kV | −2.6 kV |
| QF bus | 2.9 kV | −2.6 kV |

A ramp with total cycle ≈1.5 s (goal 1.533 s) was made with minimal change to the existing $23 ramp (6-Booster-batch injection for NuMI). Changes (p. 207):
1. Injection time 0.5 s → 0.34 s.
2. 22 GeV ramping segment 240 → 305 GeV/s.
3. 85 GeV ramping segment 230 → 277 GeV/s.
4. Flattop 98 ms → 20 ms.
5. 105 GeV invert segment −300 → −330 GeV/s.
6. 60 GeV invert segment −280 → −300 GeV/s.

Resulting cycle 1.5049 s meets the goal, but supplies run at their limits; AC mains sag on hot summer days could spoil current regulation. Measure the regulation margin; if too small, upgrade one supply in each bus (already done a few years earlier for one supply in each quadrupole bus for the 1.5 s antiproton stacking cycle) (pp. 207-208).

**Figure 20.1 (p. 207). Bend bus current and voltage waveform for 1.5 s cycle.** Table printed with the figure (columns Time, Momentum, Pdot, Pddot; units not printed; Time presumably s, Momentum GeV/c, Pdot GeV/c/s, Pddot GeV/c/s²). Values transcribed from a low-resolution image; digits of the Time column are partly uncertain.

| Time | Momentum | Pdot | Pddot |
|---|---|---|---|
| 0.24000 | 8.889 | 0.00 | 0.00 |
| 0.26367 (uncertain) | 8.96 | 6.00 | 253.52 (uncertain) |
| 0.40521 | 9.5 | 20.00 | 337.04 |
| 0.48212 | 22 | 305.00 | 2706.00 |
| 0.69862 | 85 | 277.00 | −129.22 |
| 0.84538 (uncertain) | 115 | 121.00 | −1034.80 |
| 0.92706 | 119.7 | 0.00 | −1557.55 (uncertain) |
| 0.94706 | 119.7 | 0.00 | 0.00 |
| 1.03615 (uncertain) | 105 | −330.00 | −2704.08 (uncertain) |
| 1.17901 | 60 | −300.00 | 210.00 |
| 1.26747 | 11 | −220.00 | 424.49 (uncertain) |
| 1.40656 (uncertain) | 6.7 | 0.00 | 5627.91 (uncertain) |
| 1.45521 | 7.7945 | 45.00 | 925.08 (uncertain) |
| 1.50385 | 8.889 | 0.00 | −925.08 (uncertain) |
| 1.50485 | 8.889 | 0.00 | 0.00 |

Plot: x axis time 0 to 1.6 (units not printed, s presumably); left axis 0 to 8000 (current, units not printed, A presumably); right axis −16 to +16 ×10³ (voltage, units not printed, V presumably). Current (red): flat ≈500 at 0 to 0.4, rises to peak ≈7000 at ≈0.92 to 0.95, falls to ≈400 at ≈1.4, then ≈500 at 1.5. Voltage (green): ≈0 until 0.4, rises to ≈12×10³ at ≈0.48, flat to ≈0.7, falls to ≈3×10³ at ≈0.85 to 0.9, to ≈−11×10³ at ≈1.04 to 1.2, rises to ≈−9×10³ at ≈1.37, then ≈0 to +2×10³ at 1.4 to 1.5 (read from figure, approx.). The 12 kV plateau equals the bend bus ramp limit.

Note (not in source): 8.889 GeV/c is the momentum of a proton with 8 GeV kinetic energy: $p = \sqrt{T^2 + 2 T m_p} = \sqrt{64 + 2\times8\times0.93827} = 8.889$ GeV/c.

**20.2.2 1.0 s cycle (pp. 208-209).** Needs about twice the voltage of the 1.5 s ramp. Proposal: add to every MI service building two bend supplies and one quadrupole supply; this doubles operating voltage-to-ground on the bend bus and keeps quadrupole buses the same. The parabolic segments of the $23 ramp are abandoned; supplies ramp to maximum voltage as fast as possible while keeping regulation. "Whether the proton beam will behave well with such a ramp is unknown" (p. 208).

**Figure 20.2 (p. 208). Bend bus current and voltage for 1.0 s cycle.** Table (same columns and units caveat; time digits partly uncertain):

| Time | Momentum | Pdot | Pddot |
|---|---|---|---|
| 0.34000 | 8.889 | 0.00 | 0.00 |
| 0.41037 | 30 | 600.00 | 8526.36 (uncertain) |
| 0.52901 (uncertain) | 100 | 580.00 | −158.57 (uncertain) |
| 0.59656 (uncertain) | 119.7 | 0.00 | −8539.07 (uncertain) |
| 0.61656 (uncertain) | 119.7 | 0.00 | 0.00 |
| 0.66783 (uncertain) | 105 | −580.00 | −11442.18 (uncertain) |
| 0.82653 (uncertain) | 15 | −550.00 | 189.33 (uncertain) |
| 0.85711 (uncertain) | 6.7 | 0.00 | 18222.89 (uncertain) |
| 0.90575 | 7.7945 | 45.00 | 925.08 (uncertain) |
| 0.95440 | 8.889 | 0.00 | −925.08 (uncertain) |
| 0.95540 | 8.889 | 0.00 | 0.00 |

Plot title (partly legible): "Main Injector Bend Power Supplies, Ramp Current and Voltage for a 1.0 Second, 120 GeV Ramp". x axis 0 to 1.0; left axis 0 to 8000; right axis −40 to +40 ×10³ (units not printed). Current: ≈500 until ≈0.35, peak ≈7000 at ≈0.6 to 0.62, minimum ≈400 at ≈0.87, ≈500 at 0.95. Voltage: 0 until ≈0.35, ≈+23×10³ from ≈0.41 to ≈0.53, ≈+3×10³ near 0.6 to 0.62, ≈−20×10³ from ≈0.67 to ≈0.83, then back to ≈0 to +2×10³ (read from figure, approx.). Note (not in source): the 1.0 s ramp uses 600 GeV/s, 2.5 times the MI design 240 GeV/s, and needs about 24 kV on the bend bus, twice the present 12 kV.

Infrastructure for 1.0 s (pp. 208-209): enlarge each service building for 2 bend + 1 quad supplies; transformers, pads and feeders outside each building; one more high-current DC quad bus to the tunnel at each building; double the number of feeders (duct bank at MI-60 may need expansion); Kautz Road substation: two more 345 kV transformers, expanded building for breakers and relaying, two more harmonic filters.

#### 20.3 Mechanical and Utility (A. Chen, pp. 209-210)

Repetition rate 0.54 → 0.65 Hz (1.867 → 1.533 s): magnet heat load change insignificant; power supply heat load within the ~20% margin of service buildings; rf heat load rises strongly (p. 209).

**Table 20.1. LCW requirements for RF System Upgrade (p. 209)**

| | Present | Upgraded |
|---|---|---|
| Flow rate for 95 °F rf | 2100 gpm | 4000 gpm |
| Heat load for 95 °F rf | 3.3 MW | 7.5 MW |
| Flow rate for 90 °F cavity | 730 gpm | 1500 gpm |
| Heat load for 90 °F cavity | 0.5 MW | 2.5 MW |

MI-60 pump room (p. 210): 95 °F LCW for rf supplies: a third heat exchanger raises capacity 6.6 → 9.9 MW (requires building modifications: remove swinging door, widen garage door, move pumps and manifolds); four pumps upgraded to double flow. 90 °F LCW for cavities: existing exchanger designed for 3 MW, about 30 years old, partly clogged; may need replacement to take 2.5 MW. Piping: double flow, by an added pipe of the same size (cheaper where space allows); at penetrations replace the 10-inch pipe with a larger one. Cooling ponds at full capacity; the 5 MW extra needs either a new ~5 acre pond near the MI (about $400 K) or Tevatron ponds 20 to 24 (> 5 acres, < 1000 ft of piping to Pond 24).

#### 20.4 Kickers (C. Jensen, pp. 210-211)

- Most MI kickers were designed for a 1.467 s cycle (antiproton production), so 1.5 s is fine except the MI-60 (NuMI) and MI-52 (120/150 GeV proton extraction) 6-batch kickers. NuMI: buy a larger PFN charging supply (now 1.833 s cycle). MI-52: PFN not designed for continuous 1.5 s operation; would need full rebuild if 6-batch beam is needed down P1/P2, plus more cooling of the high-voltage load (pp. 210-211).
- Apertures (p. 211): ≈1.3 in V x 3.2 in H (33 mm x 81 mm) for all MI kickers except MI-10, ≈1.75 in V x 3.75 in H (44 x 95 mm). Kickers at MI-30, MI-52, MI-60 could go to ≈1.55 in V x 3.5 in H without magnet or supply redesign, since the gap in the magnetic material is ≈2.05 in V x 4.25 in H. MI-40 and MI-62 kickers (identical, from the old Main Ring) have less room and would probably have to be rebuilt. Replacement for ceramic vacuum chambers under study: Pyrex and PEEK (high-temperature plastic); PEEK probably compatible with MI vacuum.

**Figure 20.3 (p. 211). Existing (dashed) and proposed (solid) vacuum chamber cross section and typical beam size at kicker locations (units mm).** Several glyphs are missing in the printed labels; the label "8eV-4 σ95 -40π" probably refers to 8 GeV, 95% beam size, 40π emittance (my reading). Shapes and dimensions:
- Proposed chamber (green, solid, racetrack): 39.9 V x 90.6 H.
- Existing chamber (blue, dashed, ellipse): 33.0 V x 81.0 H.
- Beam size at quadrupole (black ellipse; label printed "eam ie at uad"): 21.0 V x 49.0 H.
- Beam size 4 m from quadrupole (red; label printed "eam ie 4m from uad"): 30.0 V x 38.0 H.
Note (not in source): 1.55 in x 3.5 in = 39.4 x 88.9 mm, close to the 39.9 x 90.6 mm in the figure. The vertical beam size 4 m from the quadrupole (30 mm) fills 91% of the existing 33 mm vertical aperture.

#### 20.5 Beam Abort Dump (N. Mokhov, pp. 212-214)

- Concerns at 5 x more protons: instantaneous temperature rise in the graphite core, its integrity and cooling, radiation above grade. MARS Monte Carlo.
- Parameters: 120 GeV, $1.5\times10^{14}$ protons per pulse, 1.533 s cycle, 1.9 MW. Normalized emittance 40π mm mrad gives rms spot at the dump σx = 4.88 mm, σy = 1.52 mm.
- Geometry from the MI Technical Design Handbook: graphite core of 6 in x 6 in blocks, 2.4 m long, in a water-cooled aluminum box, surrounded by steel and concrete.
- Results: dose on the outer berm surface 5 times higher than now (proportional), acceptable. Peak absorbed dose in graphite up to 10 Mrad per pulse, acceptable. Peak instantaneous temperature: 290 °C in graphite (Tevatron dump graphite core ~1000 °C, operated since 1980), 186 °C in the aluminum box, 386 °C on the axis of the downstream steel. To avoid overheating water and metals (especially with successive aborts) these must drop by at least a factor 2: lengthen the graphite core upstream from 2.4 m to about 3 m. A thermal analysis of heat removal before the next abort is also needed (p. 212).

Note (not in source): $1.5\times10^{14} \times 120$ GeV $\times 1.602\times10^{-10}$ J/GeV = 2.88 MJ per pulse; divided by 1.533 s gives 1.88 MW, consistent with 1.9 MW.

**Figure 20.4 (p. 213). Isodose contours (Rad per pulse) in the beam abort setup.** MARS14 (2002), "MI Abort Dump Upgrade". Axes R, cm (0 to 400) vs Z, cm (≈ −100 to ≈ 1150). Color scale "Absorbed dose (Rad/spill)" from 10⁶ (top bin labeled 2.6×10⁶) down to 10⁻⁶. Highest dose (grey, > 10⁵) on axis at Z ≈ 50 to 350 cm, R < ≈ 20 cm; 10³ to 10⁵ (green) out to R ≈ 90 cm over Z ≈ 50 to 450 cm; 10¹ to 10³ (blue) out to R ≈ 200 cm around Z ≈ 200 to 300 cm and extending to Z ≈ 1150 cm near R < 50 cm (read from figure, approx.).

**Figure 20.5 (p. 214). Maximum instantaneous temperature on the beam axis in the abort dump.** "MI beam abort dump: 120 GeV at 1.5×10¹⁴ ppp, MARS14 May 17, 2002", initial temperature T₀ = 27 °C. x axis thickness, cm (0 to ~460): graphite (C) 0 to ≈240, aluminum (Al) ≈240 to ≈270, iron (Fe) ≈270 to 460. y axis: instantaneous axial temperature, °C (0 to 400). Curve (read from figure, approx.): 140 °C at 10 cm, 200 at 30 cm, peak ≈290 at ≈100 to 110 cm, 275 at 150, 220 at 200, ≈165 at 240, ≈187 at ≈255 (Al), sharp peak ≈386 at ≈275 cm (start of Fe), 160 at 290, 110 at 300, 55 at 340, ≈30 at 400, ≈27 at 460.

#### 20.6 Controls (M. Shea, pp. 214-215)

- A 1.5 s cycle needs a large increase in rf, main magnet supply changes, more cooling water, and a new γt system. Ramp control patterned after the Tevatron and MI ramp controllers (as in PD1) (p. 214).
- RF: each high-level rf station has an IRM (Internet Rack Monitor); adding a second power tube per cavity needs 18 more IRMs and cable interface chassis (p. 215).
- Cooling: total cooling roughly double present capacity; PLC controls added (p. 215).

### Chapter 21. Upgrade of Beamlines (pp. 216-226)

#### 21.1 NuMI Beamline (N. Grossman, D. Harris, pp. 216-222)

- Baselines differ: NuMI $4\times10^{13}$ per cycle and 0.4 MW; MI $3\times10^{13}$ and 0.3 MW (p. 216).
- NuMI: 120 GeV protons on a 0.94 m graphite target about 40 m below ground; two-horn focusing; 675 m decay pipe; hadron absorber about 725 m from the upstream edge of the first horn; monitors upstream and downstream of the absorber and in two alcoves in dolomite. Target, horns, decay pipe water cooled (p. 216).

**Table 21.1. NuMI Baseline Design Parameters vs. Proton Driver Era Parameters (p. 217)**

| | NuMI Baseline | Proton Driver Era |
|---|---|---|
| Beam energy (GeV) | 120 | 120 |
| Protons per cycle | $4\times10^{13}$ | $1.5\times10^{14}$ |
| Cycle time (s) | 1.87 | 1.53 |
| Protons per second | $2.13\times10^{13}$ | $1\times10^{14}$ |
| Average beam current (mA) | 3.4 | 16 |
| Target beam power (MW) | 0.41 | 1.9 |
| Normalized transverse emittance (mm-mrad) | 40π | 40π |
| Longitudinal emittance (95%, eV-s) | 1 | 0.2 |
| Momentum acceptance | ±0.7% | ±0.7% |
| Dynamic aperture | Matches that of the MI | >80π |

**Figure 21.1 (p. 217).** Conceptual plan and elevation of NuMI (not to scale): MI/NuMI stub, carrier pipe, pre-target, target enclosure with target shaft, labyrinths, stripline penetration, decay region, hadron absorber, muon alcoves, MINOS shaft and MINOS enclosure; NuMI target and MINOS service buildings; air exhausts. No dimensions.

Findings:
- Primary beam (p. 216): optics need not change because the line matches the MI dynamic aperture, provided losses per minute stay the same, i.e. fractional loss per pulse reduced by 5; may need collimators in the NuMI line. Power supplies adequate at 1.5 s except the kicker supply (larger charging supply).
- Target and horns (p. 218): present target fails at same spot size (graphite too hot). With spot size and target transverse size 3 times larger, graphite does not yield at 2 MW; new target cooling needed. Horns: wear mainly from pulsing; NuMI horn lifetime at 1.87 s at least one year, upgrade maybe 9 months; supply modifiable at minimal cost.
- Target area cooling (p. 218): total extent about 48 m; now air cooled at high flow; likely water cooling at 5x power; ~$5.5 M to redesign, fabricate, de-install and re-install Target Hall cooling and shielding.
- Decay pipe (pp. 218-219): upstream window Al center with steel outer ring; with spot 3x larger in both planes and intensity x4 the upstream window need not change; downstream window not a concern. Decay pipe heat load x5; cooling water bulk temperature may reach 60 °F; extra cooling roughly $1 M.
- Hadron absorber (p. 219): water-cooled Al core plus uncooled steel; hottest Al module +60 °C over water, first steel block +300 °C. Intensity alone fine for Al, steel may be too hot. With spot and target 3x larger, beam area at absorber ≈3.5x and integrated rate 5x.
- Monitors (p. 219): radiation-hard (ceramic, metal); muon monitors see tens of Mrad nominal; ceramic tested above Grad; saturation at most a few percent at 4x pulse intensity.
- Groundwater (pp. 219-220): ³H (12.3 yr) and ²²Na (2.67 yr). Table 21.2:

| Regulation | Water use type | Annual dose equivalent (mrem) | ³H (pCi/ml) | ²²Na (pCi/ml) |
|---|---|---|---|---|
| 40CFR Part 141/35 IAC 620 | Drinking | 4 | 20 | 0.4 (inferred) |
| DOE Order 5400.5 | Surface | 100 | 2000 | 10 |
| DOE Order 5400.5 | Drinking | 4 | 80 | 0.4 |

  No measurable ³H or ²²Na expected in wells; surface discharges at least a factor 20 below limits, so x5 is still below. Main concern: "interface region" between glacial till and dolomite (lined carrier tunnel). Loss limit for normal operation 2.1×10⁹ p/s in most of the primary line (groundwater or residual activation), 2.1×10⁷ p/s in the carrier tunnel interface region; these limits apply at any intensity, so MI collimators may be needed to reduce halo (p. 220). Discharge water 60 to 90 °F expected for NuMI, higher with PD; more cooling ponds likely.
- Airborne (pp. 220-221): target chase air recirculated; for x5 the chase must be better sealed to stay below ~40 Ci/yr; alternatives: modify the FNAL air permit with IEPA, or reduce ventilation (raises humidity, reduces air cooling).
- Prompt radiation (p. 221): area at upstream shaft side of the equipment door may become a radiation area; transmission line penetration to power supply room may exceed 5 mrem/hr. NuMI portion inside the MI needs more earth shielding, done with the MI upgrade.
- Residual dose (p. 221): above Target Hall shielding mostly < 5 mrem/hr, hot spots need an extra 1.5 ft concrete layer; below the cap < ~50 mrem/hr mostly; decay tunnel egress path up to 500 mrem/hr; hadron absorber area ~100s of mrem/hr; chase components 100 R/hr to several thousand R/hr now, x5 after upgrade.
- 1 s repetition (p. 222): major changes to power supplies, cooling, horns, target; not quantified.
- Summary (p. 222): main upgrades are cooling (Target Hall shield pile, decay pipe, hadron absorber), new target, tighter sealing; minor kicker supply upgrade, perhaps a few primary-line collimators. Cost for 5x intensity at 1.5 s: $5 M to $18 M, expected $9 M.

#### 21.2 MiniBooNE Beamline (P. Martin, pp. 222-225)

- Elements: beryllium target, horn, horn power supply, target pile, decay region, beam absorber. Baseline: 1.6 µs pulses of $5\times10^{12}$ protons at 5 Hz average, 30 kW. Beam extracted by a switch magnet at the downstream end of the MI-8 line (p. 222).
- **Figure 21.2 (p. 223).** Layout: "Fermilab 8 GeV Booster" ring → target & horn → decay pipe "25 or 50 m" → absorber → "450 m of dirt" → detector. Not to scale.
- Spill duration (pp. 222-223): horn and supply designed for 1.6 µs spill at 7.5 Hz (operation 5 Hz); horn current pulse is a half-sine of 140 µs width. A 10 µs spill has little effect (current uniform to better than 1%). A 1 ms pulse from an 8 GeV linac would need a full supply redesign; sprayed-water cooling is near its limit; long spills would hurt the experiment's background rejection.
- Intensity (p. 223): target absorbs ~1 kW; x5 needs a new target with larger cooling surface and larger beam size, and a horn with larger inner diameter (Joule heating from the current pulse dominates; beam heating minor at the baseline 2.5×10¹³ protons per second). Target pile absorbs ~10 kW, x5 feasible (steel cooled on three surfaces). Decay region and absorbers take over half the beam power; air cooling via air-to-air heat exchanger, designed for 15 to 20 kW; x5 may be possible with higher temperature; beyond x5 needs water (pp. 223-224).
- Radiation (p. 224): MI-12 service building ~0.1 mrem/hr (x5 fine); berm over decay region ~1 mrem/hr, 5 mrem/hr would need fencing. Air: ~10 Ci/yr predicted; x5 reduction would be needed. Groundwater: decay region double-walled liner failed at the bottom; dewatering by pumping monitoring wells; at x5, water may need tanks and sampling or disposal as liquid waste (very expensive). Horn change: longer cooldowns.
- Summary (p. 224): five-fold intensity probably near the limit of what can be done.
- Cost considerations (p. 225): MiniBooNE line starts near the end of MI-8 just before MI injection; switch magnet just downstream of quad Q851. A proton driver that does not use the MI-8 line (e.g. the 8 GeV SC linac) needs a new extraction. From the MI: kicker just downstream of Q100, Lambertson after Q102, then a much harder bend (~60 degrees in shorter space, new magnets), demolition of MI-10 service building and parts of enclosures; ~$8 M; MI dedicated to MiniBooNE about one third of the time at 5 Hz. From the Recycler: avoids MI-10 building demolition but rebuilds MI enclosure near Q636 to Q100; several $M; dedicates the Recycler, and either the PD injects into the Recycler or the MI is dedicated one third of the time.

**Table 21.3. Proton pulse length and protons per pulse (p. 225)**

| Scheme | Pulse length | Protons per pulse |
|---|---|---|
| 8 GeV synchrotron | 1.6 µs | $2.5\times10^{13}$ |
| 8 GeV linac, via MI or RR | ~10 µs | $1.5\times10^{14}$ |

Synchrotron at 5 Hz gives $1.25\times10^{14}$ protons/s (5x MiniBooNE design); linac at 1 Hz gives $1.5\times10^{14}$ protons/s (6x) (p. 225).

#### 21.3 Meson, Neutrino and Proton External Beam Areas (C. Brown, p. 226)

In the 1990s the Tevatron delivered up to 1×10¹³ protons/min at 800 GeV to these areas. In FY2002 the F-sector Main Ring remnant and Switchyard are being modified for 120 GeV MI protons to the Meson Area, limited by shielding to 5×10¹² protons per 3 s MI cycle. In the PD era, 120 GeV delivery to any area is "relatively easy"; full PD intensity would need shielding upgrades, not estimable yet.

### Appendix 2. R&D Program (W. Chou, pp. 231-232)

**A2.1 R&D for the synchrotron-based 8 GeV Proton Driver (pp. 231-232).** PD1 (FERMILAB-TM-2136, Ch. 19) grouped R&D in categories A (useful also for the present proton source; highest priority), B (critical, under way, partly under the US-Japan Accord), C (later). Still valid for PD2, except e.g. the stranded conductor coil study is no longer needed because of the magnet design change. High-priority items:
- Booster 53 MHz rf cavity modification: enlarge the central pipe aperture from 2-1/4 in to 5 in and raise voltage per cavity from 55 kV to 66 kV (also benefits the present Booster; Ch. 5.1).
- Space charge study in the present Booster (theory, simulation, machine experiments; ORNL and RAL participation).
- Inductive inserts in the present Booster: expected to reduce space-charge potential-well distortion and losses (PSR experience and simulations). Two 1 m ferrite modules installed, no adverse effects; 8 more planned for the October 2002 shutdown.
- Booster magnet DC and AC field measurement in E4R: two spare Booster magnets and a 15 Hz resonant supply; stretched wire and rotating coil ("mole"); compare with machine data such as chromaticity.
- Dual resonance power supply test in E4R: add a choke and a capacitor to the 15 Hz resonant supply to add a 12.5% 30 Hz component to the magnet current. This gives 25% lower maximum dB/dt; since peak rf power is proportional to dB/dt, peak rf power drops too (pp. 231-232).
- Linac front end: high-brightness H⁻ sources and a 200 MHz RFQ (PD1 Ch. 13).

Note (not in source): the source gives only the result (12.5% of a 30 Hz component gives 25% lower maximum dB/dt); the waveform phase convention is not stated in this part.

**A2.2 R&D for the Main Injector Upgrade (p. 232).** As Accelerator Improvement Projects:
- γt-jump system: build a prototype triplet (two 0.5 m and one 1 m quadrupoles), pulsed supply, several Inconel pipes; field measurements.
- Dual power amplifier rf test in MI-60: no experience with two amplifiers per cavity; Y567B tetrode at 800 kW at high duty cycle untested; test stand is high priority.
- LAQs: fabricate a "4-in." LAQ and measure; fields must track the regular quadrupoles on the same bus during the ramp.
- Large aperture kickers: PEEK pipes replacing ceramic would raise vertical aperture from 1.3 in to 1.6 in, not enough; goal 2 in, the MI beam pipe aperture. Both PEEK and ceramic to be studied.
- Collimators: build primary and secondary (Ch. 19.2) and beam-test in the MI.
- Passive damper (spare MI cavity) and active feedback (ongoing).

### Appendix 3. Charge from the Director (pp. 233-234)

Memo dated January 10, 2002, from Mike Witherell to Bill Foster and Weiren Chou, "Design study of proton driver options for the Main Injector". Prepare a common document on two Proton Driver approaches (the 8-16 GeV synchrotron of FERMILAB-TM-2136 and an 8 GeV superconducting linac) and the MI modifications for higher intensity. Parameters to use (p. 233):

| Parameter | Value |
|---|---|
| Peak (kinetic) energy | 8 GeV |
| Protons per Main Injector acceleration cycle | $1.5\times10^{14}$ (= 1.9 MW @ 0.67 Hz) |
| Protons per second at 8 GeV | $3.0\times10^{14}$ (= 380 kW) |

Report contents: design concept and technical components, siting, preliminary cost; description and cost of upgrades to the MI, its beamlines, and the MiniBooNE line. Optional future upgrades: higher beam power at 8 GeV; higher power up to 120 GeV via reduced MI cycle time; an accumulator or compressor ring for a Neutrino Factory driver; the linac as an 8 GeV electron source (pp. 233-234). Both options to a comparable state; most effort on the linac. Interim report before the ICFA Workshop at Fermilab, April 8-12; final report by May 15, 2002. Steve Holmes provides Directorate guidance including the primary reference parameters (p. 234).

Note (not in source): $3.0\times10^{14}$ p/s x 8 GeV x $1.602\times10^{-10}$ J/GeV = 384 kW, consistent with 380 kW. At 15 Hz this is $2.0\times10^{13}$ protons per pulse; the PD2 synchrotron design uses $2.5\times10^{13}$ (p. 10).

## Design recipes and rules

1. **Enlarging a quadrupole bore while keeping the same power bus (Ch. 17, p. 190).** Keep the pole profile family, conductor, steel and insulation; scale the turns per pole with the square of the bore radius so the same current gives the same gradient: $N_2/N_1 = (r_2/r_1)^2$. The MI example: 83.48 → 102.24 mm diameter, 4 → 6 turns (ratio 1.500 = 6/4) (Note: the scaling argument is mine; the numbers are the source's). Expect higher pole saturation in the larger bore: ~1% more gradient loss at full current (Fig. 17.3, p. 192), to be corrected with an extra trim coil (p. 190), and verify tracking with a prototype field measurement (p. 232).
2. **Conventional quadrupole operating point (Ch. 17, p. 190).** A copper, water-cooled, laminated-steel quadrupole reaches 19.6 T/m in a 102 mm bore (≈1.0 T pole tip, Note: computed) at 3630 A with 6 turns/pole, conductor current density ≈11 A/mm² peak and ≈6 A/mm² rms (Note: computed), with the iron reaching ≈2.07 T (Fig. 17.1). Good-field region (|ΔB/B| < 5×10⁻⁴) about 65 to 70% of the bore radius (Fig. 17.2, read from figure).
3. **Ramp rate limits of conventional magnets (Sec. 20.1, pp. 205-206).** Check, in this order: (a) inductive voltage to ground, which scales with dB/dt and with the number of magnets per power-supply section; distribute supplies to hold it constant (quadrupoles) or accept doubling (dipoles); compare with the partial-discharge extinction voltage (≈535 V measured on one MI dipole), not only the DC hipot rating (5 kV); (b) eddy currents in the beam tube scale with dB/dt and mainly create a sextupole, which the chromaticity sextupoles must absorb; (c) eddy-current heating in the steel and tube; (d) rms coil heating, which is not a problem if coils are designed to run DC at peak current.
4. **Power-supply limited ramp (Sec. 20.2, p. 207).** The ramp rate is set by the available bus voltage (Note, not in source: $V \approx L_{bus}\,dI/dt + R I$, with $L_{bus}$ the total inductance of the string); the source states that a 1.0 s cycle needs about twice the voltage of the 1.5 s cycle (p. 208). Running at the voltage limit leaves no regulation margin against AC mains sag.
5. **Two-stage collimation layout (Sec. 19.2, p. 203).** One primary and two secondaries per plane, secondaries at optimal phase advance downstream so halo is intercepted on the first turn; plan for ≈1% of beam collimated at injection; put the whole system in one straight with local steel shielding ≈1 m thick and ≈2.5 m long over the secondaries and the next quadrupole; reserve ≈0.6 m of lattice space per collimator unit; zero-dispersion straights need an extra method for off-momentum halo.
6. **Transient beam loading check (Sec. 18.2, p. 195).** Estimate the voltage induced by a full batch, $V_b \approx n_b\,\omega\,\Delta q\,R_s/Q$, compare with the available cavity voltage; the phase shift $\theta = \arctan(V_b/V_{rf})$ must stay small (≈13° is the MI operating experience). Lowering $R_s$ via $Z_0$ (not via $Q$) reduces transients.

## Relevance to the Booster replacement design

Requirements from `master_prompt.txt`, with what this part of the source provides. All of it is about the Main Injector or its beamlines unless stated.

1. **Circumference 474.2 m.** Front matter only: PD2 chooses 474.2 m, the present Booster size, giving a 1:7 ratio with the MI and 1:1 with the Accumulator, which simplifies transfers (pp. 7, 11). Chapters 17 to 21 do not address the 8 GeV ring circumference.
2. **Realistic conventional magnets, peak dipole < 1.4 T.** Chapter 17 is a concrete, engineered conventional quadrupole: 19.6 T/m in a 102.24 mm bore, 2.134 m, 3630 A, 6 turns/pole, 14.35 x 25.4 mm hollow copper, laminated low-carbon steel, ≈2.07 T peak in the iron, ~1.9% gradient loss from saturation at ~3600 A (pp. 190-192). This bounds what a room-temperature quadrupole can do; a Booster-replacement quadrupole with a ~100 mm bore should stay at or below ≈20 T/m (≈1 T pole tip) to avoid strong saturation. Note: the MI quadrupole is a slow-ramping (0.5 to 1 Hz) magnet; a 20 Hz ring needs laminations and eddy-current design beyond what this chapter covers. No dipole field values are given in this part.
3. **Stable TWISS in MAD-X.** Not addressed. Fig. 19.2 gives MI FODO beta values (≈6 to 60 m, ~17 m between alternating peaks) for orientation only (p. 202).
4. **Minimum spacing between components.** Collimator assembly with bellows needs ≈0.6 m of lattice space (p. 203); collimators need ≈2.5 m long local shielding including the next quadrupole (p. 203). No general flange or spacing rule.
5. **0.8 to 8 GeV.** The MI injection momentum at 8 GeV kinetic is 8.889 GeV/c (pp. 207-208). The MI acceptance at 8 GeV is 40π mm mrad normalized, which sets the extraction emittance of the 8 GeV ring (p. 11). MI kicker apertures 33 mm V x 81 mm H with 8 GeV, 40π beam sizes of 21 x 49 mm at a quadrupole and 30 x 38 mm 4 m away (p. 211); these are MI-side constraints on the beam the new ring delivers.
6. **No transition crossing.** Not addressed for the 8 GeV ring here. The MI itself needs a γt-jump system (R&D item, p. 232), showing that transition crossing is a problem at high intensity in the downstream machine, consistent with the transition-free choice for the 8 GeV ring (p. 7).
7. **RF real estate for ≥ 20 Hz.** Appendix 2 lists the Booster 53 MHz cavity upgrade: beam pipe aperture 2-1/4 in → 5 in, voltage 55 → 66 kV per cavity (p. 231), and the dual-harmonic supply (15 Hz + 12.5% of 30 Hz) that cuts maximum dB/dt and hence peak rf power by 25% (pp. 231-232). Section 20.1 gives the magnet-side checks for faster ramps (voltage to ground, partial discharge, eddy-current sextupole, heating) (pp. 205-206). Section 18.2 gives the transient beam-loading estimate and the advantage of low $R_s/Q$ cavities (p. 195), which also applies to a high-intensity Booster replacement. Booster batch length 1.6 µs, 84 bunches of $3\times10^{11}$ (p. 195).
8. **Injection straight ≥ 8 m.** Not addressed for the 8 GeV ring. MI lesson: quadrupoles upstream of Lambertsons limit aperture during injection/extraction and need larger bores (pp. 190, 232); orbit bumps at septa prevent placing horizontal collimators in injection/extraction straights (p. 201).
9. **Fit in the 10 ft tunnel with aisle.** LAQ cross-section: 26.0 in (660 mm) across flats, 5800 kg for 2.134 m (pp. 190, 192). Note (not in source): a quadrupole of this size (0.66 m wide) would use about 22% of a 3.05 m tunnel width.
10. **Minimize peak beta.** Not addressed.

Collimation (Sec. 19.2) is relevant as a design pattern: the PD2 8 GeV ring also uses a two-stage system (p. 7), and the MI chapter gives hardware dimensions (Fig. 19.3: 100 x 90 mm L-jaw, 125 x 70 mm tank; 0.5 m secondary and 0.1 m primary jaws; 1 mm tungsten primary) and power levels (5 kW per secondary at 1% loss of a 0.13 MW beam) (pp. 202-203).

Parts that do not apply: everything about 120 GeV operation, MI ramps, abort dump, LCW, kickers at specific MI locations, NuMI, MiniBooNE, external beam areas, radiation scaling for the MI enclosure (different energy, machine, and shielding).

## Caveats

- This is Part B of the report and concerns the Main Injector (8-120 GeV, ~0.5-1 Hz), not the 8 GeV rapid-cycling ring.
- Fig. 17.4 dimension labels are in a low-resolution embedded image; only "26.0 [660.4 mm]" and the coil note are clearly readable; the 15.0 in label's mm value, the bore diameter digits, and the 2.24 / 2.34 in coil dimension are uncertain.
- Table 17.1 gives 19.6 T/m, while the Fig. 17.2 normalization at maximum current is 20.47381 T/m; the source does not reconcile these.
- The operating current of the field map in Fig. 17.1 is not stated.
- Ramp tables in Figs. 20.1 and 20.2 are transcribed from small images; several Time and Pddot digits are marked uncertain; units are not printed in the tables or on the plot axes.
- Fig. 20.3 labels have missing glyphs in the source ("eam ie at uad"); the reading "beam size at quad" is mine.
- In Fig. 19.2 the horizontal and vertical curves cannot be told apart in the scan.
- Table 19.5 has some entries in red; the source does not say why.
- The radiation analysis scales by "about 6.5" (p. 197) in the text and by 6 in Table 19.4 (p. 199); the source uses both.
- The report calls itself preliminary (p. 7).
- Appendix 1 (Cost Estimates, pp. 227-230), which contains the cost tables for the LAQs, collimators, kickers and beamline upgrades, is not covered on this page.

## References cited in the source

Only those relevant to magnets, collimation, or the 8 GeV ring, copied as printed:
- "The Proton Driver Design Study," FERMILAB-TM-2136. (December 2000) (p. 232; also p. 10).
- "Fermilab Main Injector Technical Design Handbook," Fermilab (1994) (p. 215; cited for field quality vs ramp rate in Sec. 20.1.2 as "section 3.1, page 15", p. 206).
- MI-Note 0100 (eddy-current sextupole vs saturation sextupole; cited by number only, p. 206).
- N.V. Mokhov, "The MARS Code System User's Guide," Fermilab-FN-628 (1995); N.V. Mokhov and O.E. Krivosheev, "MARS Code Status," Fermilab-Conf-00/181 (2000) (p. 215).
- C.M. Bhat, P. Martin, and T. Leveling, "Main Injector and Recycler Ring Shielding Assessment", MI Note-0225, Jan. 14, 1998; "Main Injector 8 GeV Beamline Shielding Assessment", MI Note-0205, Feb. 10, 1997 (p. 203).
- S. D. Holmes, "Main Injector Safety Assessment Document," July 1998 (p. 204).
