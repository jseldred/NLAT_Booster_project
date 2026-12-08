---
topic: instabilities_and_impedance
scope: Collective instabilities and impedance (longitudinal and transverse thresholds, resistive wall, laminated magnets without beam pipe, negative-mass instability, electron cloud, dampers, beam loading and Robinson stability) and what they imply for chamber and lattice choices.
sources: [wei_ring_design/01_p001-028, wei_ring_design/02_p026-050, protondriver2_2002/01_ch01-03_layout_optics, protondriver2_2002/02_ch04_beam_dynamics, protondriver2_2002/03_ch05_technical_systems, protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump, protondriver2_2002/06_ch17-21_mi_magnets_systems, pip2_cdr/02_sec2.2-2.3_transport_booster_modifications, pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems, jparc_tdr/01_ch1_overview_and_contents, jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge, jparc_tdr/05_sec2.3.1-2.3.2_mr_optics, jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities, jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport, jparc_tdr/10_sec3.3_mr_components, jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout, jparc_tdr/13_ch10b_parameter_list, nagaitsev_lebdev_rcs, eldred_valishev_rcs, tang_ring_design, booster_rookie_book/01_p001-046, booster_rookie_book/02_p047-086, bar_rf_booster_tunnel]
updated: 2026-12-08
---

# Instabilities and impedance

## What this page covers

Collective instabilities of a proton rapid cycling synchrotron (RCS) and the
coupling impedances that drive them, as treated in the references:

- coupling impedance definitions and the main contributors (space charge,
  resistive wall, laminated magnets used without a beam pipe, kickers, RF
  cavities, small vacuum components), with impedance budgets;
- longitudinal microwave instability (Keil-Schnell criterion);
- negative-mass instability and what transition crossing costs;
- longitudinal coupled-bunch instability from cavity higher-order modes (HOMs);
- transverse microwave instability, head-tail modes and the role of
  chromaticity below transition, including the eddy-current sextupole;
- resistive-wall coupled-bunch instability;
- the trade-off between vacuum chamber impedance and eddy-current heating;
- electron cloud and the electron-proton (e-p) instability;
- beam loading and Robinson stability;
- dampers, feedback and inductive inserts.

For each instability the page gives the threshold or growth-rate formula with
all symbols, the scaling with quantities the lattice designer controls
(average beta function, slip factor, chamber radius and material, sign of the
chromaticity below transition), the numbers each source obtains, and what
each source concludes for the design.

Neighbouring pages (material that is only summarised here):

- `transition_energy_and_momentum_compaction.md`: definitions of
  $\gamma_t$, $\alpha_c$, $\eta$; transition crossing dynamics in detail.
- `transition_free_lattices.md`: how to keep $\gamma_t$ above 8 GeV or make it
  imaginary.
- `vacuum_chambers_and_component_spacing.md`: chamber options, eddy-current
  heating and field errors, flanges, bellows, RF shielding hardware.
- `rf_acceleration_and_ramp.md`: RF voltage program, cavity hardware,
  beam-loading compensation hardware, cavity lengths.
- `space_charge_apertures_and_beam_parameters.md`: Laslett tune shift,
  aperture and emittance.
- `existing_booster_lattice_and_magnets.md` and
  `existing_booster_rf_injection_extraction.md`: the present Booster, its
  laminated magnets and RF system.
- `magnets_rapid_cycling.md`: magnet design, laminations, ramp rate.
- `collimation_and_beam_loss.md`, `injection_straight_and_h_minus_injection.md`,
  `extraction_and_downstream_requirements.md`, `lattice_design_principles.md`,
  `reference_lattices.md`, `machine_parameter_survey.md`,
  `lattice_optimization_and_madx_validation.md`, `booster_tunnel_and_footprint.md`,
  `requirements_checklist.md`.

## Conventions and notation

- Slip factor: $\eta = \alpha_c - 1/\gamma^2$, with $\alpha_c$ the momentum
  compaction factor and $\gamma_t = 1/\sqrt{\alpha_c}$. So $\eta < 0$ below
  transition and $\eta > 0$ above. Wei, PD2 (Proton Driver 2, FERMILAB-TM-2169),
  the PIP-II CDR and the J-PARC TDR use this sign (checked numerically on the
  source pages, e.g. PD2 $\eta = -0.3668$ at 600 MeV with $\gamma_t = 13.82$
  [protondriver2_2002/02_ch04_beam_dynamics p. 48]). The J-PARC Main Ring
  (MR) has $\alpha_c < 0$ and writes "$\gamma_t = 31.6i$" or "$-31.6$" for an
  imaginary transition gamma; then $\eta = -1/31.6^2 - 1/\gamma^2$
  [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 288].
  Nagaitsev and Lebedev do not state their sign convention
  [nagaitsev_lebdev_rcs p. 13].
- Chromaticity: unnormalized, $\Delta\nu = \xi\,\Delta p/p$ (PD2
  [protondriver2_2002/01_ch01-03_layout_optics p. 29], Nagaitsev [nagaitsev_lebdev_rcs p. 5]).
  "Natural chromaticity" is the value without sextupoles; it is negative.
- Head-tail phase: $\chi = \xi\,\omega_0\,\tau/\eta$ in the form
  $\chi = \xi\sigma_s/(R\eta)$ (PIP-II [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 80])
  or $\omega_\xi\tau_L/\pi = 2f_0\xi\tau_L/|\eta|$ (PD2
  [protondriver2_2002/02_ch04_beam_dynamics p. 49]). With both $\xi$ and
  $\eta$ negative below transition, $\chi > 0$.
- Impedance: longitudinal $Z_\parallel$ in $\Omega$; transverse $Z_\perp$ in
  $\Omega$/m (whole ring) or $\Omega$/m$^2$ (per metre of chamber).
  $Z_\parallel/n$ is $Z_\parallel$ divided by the revolution harmonic
  $n = \omega/\omega_0$. $Z_0 = 377\ \Omega$ is the impedance of free space.
  PD2 writes $Z_0^\parallel$ for $Z_\parallel$ and $Z_1^{x,y}$ for $Z_\perp$.
- Imaginary unit: Wei and J-PARC use $j$ (engineering convention, time
  dependence $e^{j\omega t}$), so a capacitive impedance is $-j|X|$. PD2 and
  Nagaitsev use $i$ with the opposite convention, so the same space-charge
  impedance is $+i|X|$ in PD2 Eq. 4.5. Both describe a capacitive
  impedance. Pay attention to this when combining formulas.
- Units: SI unless stated. Nagaitsev and parts of PIP-II write formulas in
  Gaussian units (conductivity $\sigma$ in s$^{-1}$, $Z_0 = 4\pi/c$); where
  this page converts them, it says so.
- $E_s$ or $E_0$: total energy (checked for PD2 Eq. 4.9, see Section 6).
  $I_0$: average current; $I_{pk}$: peak current; $B_f$: bunching factor
  (average over peak current, $\le 1$). $\langle\beta_\perp\rangle$ or
  $\bar\beta$: average beta function. $\nu$: betatron tune; $[\nu]$ its
  fractional part. $R$ or $R_0$: mean ring radius $C/2\pi$.
- Kinetic energy is written $T$; "8 GeV" means 8 GeV kinetic.

Machines referred to on this page (one row per machine):

| machine | kinetic energy | circumference | repetition rate | $\gamma_t$ | intensity | origin |
|---|---|---|---|---|---|---|
| Fermilab Booster (PIP-II era) | 0.8 to 8 GeV | 474.2 m | 20 Hz (15 Hz now) | 5.47 (crosses) | 6.5e12 per cycle; 8.3e10 per bunch | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 78], [bar_rf_booster_tunnel p. 10, 11] |
| PD2 8 GeV RCS (Booster replacement study, 2002) | 0.6 to 8 GeV | 474.2 m | 15 Hz | 13.82 (no crossing) | 2.5e13, h = 84 | [protondriver2_2002/02_ch04_beam_dynamics p. 48, 51] |
| Nagaitsev-Lebedev RCS | 2 to 8 GeV | 553.2 m | 10 Hz | 13.3 GeV kinetic (no crossing) | 2.6e13, h = 98 | [nagaitsev_lebdev_rcs p. 3] |
| Eldred-Valishev RCS | 1 to 11 GeV | 600 m | 15 Hz | 12.5 GeV (Table 5); 13 GeV (Table 1) | 26e12 | [eldred_valishev_rcs p. 15, 19, 7] |
| J-PARC RCS | 0.4 to 3 GeV | 348.3 m | 25 Hz | below transition; $\eta$ = -0.479 to -0.058 | 8.3e13, h = 2 | [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 587], [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 288] |
| J-PARC MR | 3 to 50 GeV | 1567.5 m | slow cycling | imaginary, $|\gamma_t|$ = 31.6; $\eta$ = -0.058 to -0.0013 | 8 bunches of 4.15e13 | [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 288] |
| SNS accumulator | 1 GeV (no acceleration) | 248 m | 60 Hz | below | 2 MW | [wei_ring_design/01_p001-028 p. 5], [wei_ring_design/02_p026-050 p. 31] |
| LANL PSR accumulator | 0.8 GeV (no acceleration) | 90.2 m | (not given here) | $\eta$ = -0.187 | 3e13 | [wei_ring_design/02_p026-050 p. 34], [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 288] |
| Fermilab Main Injector (MI) | 8 to 120 GeV | 3319.4 m | 1.533 s cycle (PD era) | 21.6 (crosses) | 6 x 2.5e13 | [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 144-145, 159] |
| Fermilab Recycler | 8 GeV fixed | 3319.4 m | | 21.6 | 972 bunches of 8.2e10 | [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 88] |
| BAR (Booster accumulator ring proposal) | 0.8 GeV fixed | 485.49 m | 20 Hz / 100 Hz | 6.36 | 1e13 | [bar_rf_booster_tunnel p. 3, 11] |

Note (not in source): for the Booster replacement (0.8 to 8 GeV, 474.2 m),
$\gamma = 1.8526$, $\beta = 0.8418$, $f_0 = 532.2$ kHz at injection and
$\gamma = 9.526$, $\beta = 0.9945$, $f_0 = 628.7$ kHz at extraction
($m_p = 0.93827$ GeV, $f_0 = \beta c/C$). $1/\gamma^2 = 0.2914$ at 0.8 GeV and
0.01102 at 8 GeV. The slip factor at injection and extraction for several
choices of $\gamma_t$, from $\eta = 1/\gamma_t^2 - 1/\gamma^2$:

| $\gamma_t$ or $\alpha_c$ | $\eta$ at 0.8 GeV | 2 GeV | 5 GeV | 8 GeV |
|---|---|---|---|---|
| 5.47 (present Booster) | -0.258 | -0.069 | +0.008 | +0.022 |
| 10 | -0.281 | -0.092 | -0.015 | -0.0010 |
| 11 | -0.283 | -0.094 | -0.017 | -0.0028 |
| 13.82 (PD2) | -0.286 | -0.097 | -0.020 | -0.0058 |
| 15.17 | -0.287 | -0.098 | -0.021 | -0.0067 |
| $\alpha_c = 0$ ($\gamma_t = \infty$) | -0.291 | -0.102 | -0.025 | -0.0110 |
| $\alpha_c = -0.002$ (imaginary $\gamma_t$) | -0.293 | -0.104 | -0.027 | -0.0130 |

The injection value of $\eta$ hardly depends on the lattice; the extraction
value does, by an order of magnitude. Most thresholds below scale with $|\eta|$.

## Short answers for the designer

1. Every source that designs a new RCS keeps it below transition or makes
   $\gamma_t$ imaginary. A ring that does not cross transition avoids the
   negative-mass instability above transition and the microwave instability
   just after transition, so its bunches can be much brighter (PD2 0.1 eVs
   bunches versus an MI lower limit near 0.3 eVs set by negative-mass
   instability) [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 154-155],
   [wei_ring_design/01_p001-028 p. 17-18], [tang_ring_design p. 6-7].
2. The present Booster loses longitudinal emittance at transition: 0.06 to
   about 0.12 eVs, with about 250 kV induced voltage from the laminated-magnet
   impedance, and needs a Q-jump, a delayed phase jump, a quadrupole damper and
   chromaticity scaled with intensity [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 72-76, 80].
   Eldred and Valishev quote 200 kV deceleration near transition
   [eldred_valishev_rcs p. 6]. A transition jump speeds crossing by 25 times
   but does not cure microwave or negative-mass instabilities
   [booster_rookie_book/02_p047-086 p. 47].
3. Below transition, longitudinal space charge (capacitive) is stabilizing:
   PD2 finds its whole ring longitudinally stable, with the Keil-Schnell limit
   between about 1075 $\Omega$ (3 ms) and 50 $\Omega$ (extraction) and the
   space-charge $Z/n$ always below it [protondriver2_2002/02_ch04_beam_dynamics p. 47-48],
   [wei_ring_design/02_p026-050 p. 33].
4. An inductive wall impedance below transition drives the negative-mass
   instability (J-PARC MR at 50 GeV, $\eta = -0.0013$); the cure there was a
   longitudinal emittance of 10 eVs [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 233].
   Thresholds scale with $|\eta|$, so a $\gamma_t$ just above the extraction
   $\gamma$ (9.53) leaves a very small $|\eta|$ at 8 GeV. Note (not in source):
   scaling PD2's 50 $\Omega$ at $\eta = -0.0058$ linearly in $|\eta|$ gives
   about 9 $\Omega$ for $\gamma_t = 10$ and about 95 $\Omega$ for $\alpha_c = 0$.
5. Natural (negative) chromaticity below transition damps head-tail modes.
   Wei: negative chromaticity is needed for damping below transition
   [wei_ring_design/02_p026-050 p. 26]. J-PARC MR: chromaticity need not be
   corrected perfectly below transition [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 233-234].
   MI cure for resistive wall: negative chromaticity below transition, positive
   above [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 151].
   Nagaitsev plans to run at $\xi$ = -10 to -20 (natural about -25)
   [nagaitsev_lebdev_rcs p. 5].
6. But at injection $|\eta|$ is large (-0.29 for 0.8 GeV), so chromaticity
   gives only a small head-tail phase. PD2: with $\xi_y = -20$ and a 10 ns
   bunch, $\chi = 0.55$ and the coupled-bunch form factor drops only 5%;
   octupoles or a damper may be needed [protondriver2_2002/02_ch04_beam_dynamics p. 49].
7. The transverse resistive-wall coupled-bunch instability at the lowest
   betatron sideband is the instability every RCS study finds unstable at
   injection: PD2 3.3 ms (1660 turns) with an Inconel pipe
   [protondriver2_2002/02_ch04_beam_dynamics p. 49]; Nagaitsev about 150 turns
   with 316LN stainless [nagaitsev_lebdev_rcs p. 10]; Booster (laminations)
   80 µs [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 80];
   Recycler $1.8\times10^3$ s$^{-1}$ [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 89].
   All conclude that a transverse damper is needed (PD2: octupoles and/or a
   mode damper).
8. Thick-wall resistive-wall impedance scales as $Z_\perp \propto R\,\delta_s/b^3$
   ($\delta_s \propto \sqrt{\rho}$); thin-wall as $1/(\sigma\,\omega\,b^3 d)$.
   The chamber radius enters as $b^{-3}$ [wei_ring_design/02_p026-050 p. 32],
   [nagaitsev_lebdev_rcs p. 8]. Growth rates scale as $\bar\beta\,Z_\perp/(\gamma\,\nu)$.
9. For a thin metal chamber in a ramped dipole, the product of transverse
   resistive-wall impedance and eddy-current heating is fixed by the ramp:
   $Z_\perp\,dP/dz = (Z_0/4\pi)(\omega_{ramp}^2/\omega)B_{AC}^2$, independent
   of radius, thickness and material. Nagaitsev concludes that a ceramic chamber
   with a thin conducting layer gives no benefit [nagaitsev_lebdev_rcs p. 9].
   J-PARC instead uses ceramic chambers with external copper stripes bridged by
   capacitors [jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 479-483].
10. Laminated magnets used as the vacuum chamber (present Booster) have a large
    impedance: about 300 to 400 $\Omega$ resistive per dipole above 100 MHz,
    about 35 k$\Omega$ for the ring; transverse 13 to 14.5 M$\Omega$/m (real)
    [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 70-71, 79].
    Nagaitsev's laminated-dipole curve is about 70 times the stainless chamber
    at 100 MHz (2.2 versus 0.03 $\Omega$/cm$^2$) [nagaitsev_lebdev_rcs p. 9].
    Eldred and Valishev expect a beam pipe impedance an order of magnitude below
    the Booster laminations and state that above PIP-II intensity a beam pipe in
    the dipoles is needed [eldred_valishev_rcs p. 6, 17].
11. Transverse microwave threshold (PD2, $F|S| = 1$): 0.31 to 0.73 M$\Omega$/m
    vertical, 0.49 to 1.2 M$\Omega$/m horizontal over the ramp; the resistive
    part of the PD2 impedance (0.07 and 0.14 M$\Omega$/m) is well below
    [protondriver2_2002/02_ch04_beam_dynamics p. 48]. The threshold scales as
    $\nu E\,(\Delta E/E)|S|/(\beta R I_{pk})$; in Sacherer's form as
    $1/\langle\beta_\perp\rangle$ [wei_ring_design/02_p026-050 p. 33].
12. Cavity HOM coupled-bunch modes are limited in an RCS because the
    revolution frequency sweeps the beam spectrum through the resonance in
    $\Delta t = 2\gamma^3\beta^2/(Q\dot\gamma)$; for $Q = 5000$ in PD2 the
    minimum is 0.02 ms at about 4 ms [protondriver2_2002/02_ch04_beam_dynamics p. 49-50].
    Late in the cycle they behave as in the present Booster but with faster
    growth [protondriver2_2002/02_ch04_beam_dynamics p. 50]. Damp HOMs
    (two-gap mode of the Booster cavity) and add some active longitudinal
    damping [protondriver2_2002/03_ch05_technical_systems p. 58],
    [protondriver2_2002/02_ch04_beam_dynamics p. 53].
13. Beam loading is heavy in every RCS: induced voltage on resonance is 2 times
    the needed voltage at maximum and about 30 times at the end of the cycle in
    the Booster [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 66];
    2.6 times at 1.2 MV and about 50 times at the end in Nagaitsev's RCS
    [nagaitsev_lebdev_rcs p. 12]; loading factor $Y$ up to 6.1 in the J-PARC
    RCS [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 169-170]. All need
    RF feedback and feedforward; Robinson stability with $Y$ well above 1 needs
    feedback.
14. Robinson second criterion (MI form): $Y\sin\Theta\cos\Theta/\cos\phi_s \le 1$;
    PD2 RCS 0.347 to 0.37 [protondriver2_2002/03_ch05_technical_systems p. 57],
    MI 0.826 [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 163].
    Below transition the cavity is detuned above resonance
    [protondriver2_2002/03_ch05_technical_systems p. 57], [tang_ring_design p. 12].
15. Electron cloud: TiN coating cuts PSR electron flux by more than 100 times
    [wei_ring_design/02_p026-050 p. 38]; the J-PARC e-p stability parameter $U$
    is 0.23 at RCS injection and 0.78 at RCS extraction (unstable for $U > 1$),
    against 3.2 for PSR [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 289].
    The RCS is more immune than an accumulator (none at ISIS)
    [jparc_tdr/01_ch1_overview_and_contents p. 41-42]. Nagaitsev and Eldred
    plan TiN (or diamond-like carbon) [nagaitsev_lebdev_rcs p. 8],
    [eldred_valishev_rcs p. 17].
16. The e-p threshold intensity scales as $|\eta|(\Delta p/p)^2$ and is
    insensitive to chromaticity [wei_ring_design/02_p026-050 p. 38]. Large RF
    voltage raises the PSR threshold from 0.7e13 (0 kV) to about 4e13 (15.5 kV)
    [wei_ring_design/02_p026-050 p. 38].
17. The Booster needs its dampers above 4e12 protons; it has longitudinal
    coupled-bunch dampers (modes 1, 48, 49, 50, using the RF cavities as
    kickers) and transverse dampers, but no bunch-by-bunch damper
    [booster_rookie_book/01_p001-046 p. 37-39].
18. Kicker impedance: in SNS the extraction kicker dominates the transverse
    budget (33 + j125 k$\Omega$/m with 25 $\Omega$ PFN termination)
    [wei_ring_design/02_p026-050 p. 31-32]. Use low-impedance terminations.
19. Ramp-induced eddy currents in a metal chamber give a sextupole proportional
    to $\dot B/B$ that changes chromaticity during the ramp (Nagaitsev
    $\Delta\xi$ = +1.03 / -0.85 at 16 ms) [nagaitsev_lebdev_rcs p. 6]; this is
    suspected of driving head-tail instabilities near injection in the KEK PS,
    CERN PS and AGS [wei_ring_design/02_p026-050 p. 33]. Correction windings on
    the chamber (AGS Booster) are a passive cure [nagaitsev_lebdev_rcs p. 7].
20. Large arc beta functions raise the chamber size and eddy heating and, by
    Nagaitsev's statement, pull transition into the energy range
    [nagaitsev_lebdev_rcs p. 3]. Eldred and Valishev use
    $\chi = \max\beta/\rho^2 \le 0.012$ m$^{-1}$ as an eddy-heating figure of
    merit for an Inconel 718 chamber at 15 Hz [eldred_valishev_rcs p. 16-17].
    Minimizing peak beta helps impedance ($b^{-3}$), heating and Landau damping.

## 1. Coupling impedance: definitions and contributors

### 1.1 Definitions

Wei defines, for a harmonic beam current $\tilde I(\omega)$ exciting fields
$\tilde E, \tilde B$ [wei_ring_design/02_p026-050 p. 31]:

$$Z_\parallel(\omega) = -\frac{1}{\tilde I(\omega)}\oint \tilde E_z\, e^{j\omega s/\beta c}\,ds,$$

$$Z_y(\omega) = \frac{j}{\tilde I\,\Delta y}\oint\left[\tilde E_y + \beta c\tilde B_x\right]_{x=0,\,y=\Delta y} e^{j\omega s/\beta c}\,ds,\qquad
Z_x(\omega) = \frac{j}{\tilde I\,\Delta x}\oint\left[\tilde E_x - \beta c\tilde B_y\right]_{x=\Delta x,\,y=0} e^{j\omega s/\beta c}\,ds,$$

with $\Delta x, \Delta y$ the beam offsets. Tang relates the two for a round
pipe of radius $b$ (Panofsky-Wenzel, his Eq. 8) as
$Z_\parallel = (\omega/c)Z_\perp$ in his notation [tang_ring_design p. 11].
Note (not in source): the usual broadband form of this relation for a round
pipe is $Z_\perp = (2c/(b^2\omega))Z_\parallel$, which is the form PD2 uses in
its Eq. 4.8 (below); Tang's printed form omits the $2/b^2$ factor.

Tang divides impedances into four types: space charge, resistive wall,
broadband (small discontinuities, modelled as a low-Q resonator) and
narrow-band (RF cavity modes, high Q) [tang_ring_design p. 10-11].

### 1.2 Space-charge impedance

Round beam of radius $a$ in a round pipe of radius $b$ (Wei Eq. 36)
[wei_ring_design/02_p026-050 p. 31]:

$$Z_\parallel^{sc} = -j\frac{n g_0 Z_0}{2\beta\gamma^2},\qquad
Z_\perp^{sc} = -j\frac{g_0 Z_0}{\beta^2\gamma^2}\left(\frac{1}{a^2}-\frac{1}{b^2}\right),\qquad g_0 \approx \frac12 + 2\ln\frac{b}{a}.$$

Note (not in source): the printed $Z_\perp^{sc}$ has units of $\Omega$/m$^2$;
a ring length factor (such as $R_0$) is missing to give $\Omega$/m.

Rectangular pipe of half height $h$ and half width $w$ (PD2 Eq. 4.5)
[protondriver2_2002/02_ch04_beam_dynamics p. 47]:

$$\frac{Z_\parallel}{n} = i\frac{Z_0}{2\beta\gamma^2}\left[1 + 2\ln\left(\frac{4h}{\pi a}\tanh\frac{\pi w}{2h}\right)\right].$$

PIP-II Booster (Eq. 2.13) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 71]:
$Z_\parallel^{SC} \approx -iZ_0\,\omega/(\beta\gamma^2\omega_0)\,\ln(r_c/(1.06\sigma_\perp))$,
with $r_c$ the chamber radius and $\sigma_\perp$ the rms beam size.

High-frequency roll-off (MI, PD2 Ch. 14): $g(n) \approx g_0/(1 + n/n_{1/2})$,
$g_0 = 1 + 2\ln(b/a)$, $n_{1/2} = \gamma R(1.60/b + 0.52/a)$
[protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 151].

Scaling: $Z_\parallel^{sc}/n \propto g_0/(\beta\gamma^2)$, so it is largest at
injection and falls by about 30 from 0.8 to 8 GeV (Note (not in source):
$\beta\gamma^2$ = 2.89 at 0.8 GeV and 90.3 at 8 GeV, ratio 31). It grows
only logarithmically with $b/a$. Below transition the reactive impedance is
usually dominated by space charge; a conducting chamber that follows the beam
envelope (ISIS: wires inside the ceramic chamber) reduces it
[wei_ring_design/02_p026-050 p. 31-32]. Tang: a larger pipe weakens the
space-charge impedance [tang_ring_design p. 8].

Numbers:

| machine | $Z_\parallel^{sc}/n$ | $Z_\perp^{sc}$ | origin |
|---|---|---|---|
| SNS (1 GeV, 248 m) | $-j196\ \Omega$ | $j(-5.8+0.45)\times10^3$ k$\Omega$/m | [wei_ring_design/02_p026-050 p. 31] |
| PD2 (0.6 to 8 GeV, 474.2 m, 4 in x 6 in) | about 330 $\Omega$ at injection to 20 $\Omega$ at extraction (from figure) | $i54$ to $i7.3$ M$\Omega$/m (y), $i70$ to $i7.6$ M$\Omega$/m (x) | [protondriver2_2002/02_ch04_beam_dynamics p. 48] |
| MI (8 GeV injection) | about 7 $\Omega$ at injection (from figure) | | [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 150] |

PD2: the transverse space-charge impedance is much larger than the stability
limits, but a reactive impedance does not cause instability if the resistive
part is controlled [protondriver2_2002/02_ch04_beam_dynamics p. 48].

### 1.3 Resistive-wall impedance

Thick wall (wall thickness larger than the skin depth $\delta_s = \sqrt{2\rho/(\mu\omega)}$
[wei_ring_design/01_p001-028 p. 21]), round pipe of radius $b$, Wei Eq. 37
[wei_ring_design/02_p026-050 p. 32]:

$$Z_\parallel^{rw}(n\omega_0) = n(1+j)\frac{\beta Z_0\delta_s}{2b},\qquad Z_\perp^{rw}(n\omega_0) = (1+j)\frac{R_0 Z_0\delta_s}{b^3}.$$

$Z_\perp^{rw}$ grows as $\omega^{-1/2}$ toward low frequency (through
$\delta_s$), so the lowest betatron sideband dominates.

Rectangular chamber (PD2 Eq. 4.6 and 4.8)
[protondriver2_2002/02_ch04_beam_dynamics p. 47-48]:

$$Z_\parallel^{wall} = [1 - i\,\mathrm{sgn}(\omega)]\frac{\rho R}{h\,\delta_s}F_\parallel^{wall},\qquad
Z_{1}^{x,y,wall} = \frac{2c}{h^2\omega}Z_\parallel^{wall}\frac{F^{wall}_{x,y}}{F^{wall}_x},$$

with $\rho$ the resistivity, $h$ the half height, $F_\parallel^{wall} = 0.92698$,
$F_x^{wall} = 0.40825$, $F_y^{wall} = 0.81979$. The denominator is printed as
$F_x^{wall}$ and may be meant as $F_\parallel^{wall}$ (source page note).
PD2, Inconel $\rho = 1.29\times10^{-6}\ \Omega$m in a 4 in x 6 in chamber:
$|Z_\parallel| = 2.5\ \Omega$ (real or imaginary part) at $f_0$, and
$|Z_1^y| = 0.07$, $|Z_1^x| = 0.14$ M$\Omega$/m at $f_0$
[protondriver2_2002/02_ch04_beam_dynamics p. 47-48]. MI, stainless
$\rho = 7.4\times10^{-6}\ \Omega$m (as printed), elliptic chamber 2h = 5.08 cm:
10.6 $\Omega$ at $f_0$ [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 150].

Thin wall (Nagaitsev Eq. 6, Gaussian units), real part per unit length at the
lowest betatron sidebands, valid for $\sqrt{a_w d_w} \ge \delta_w \ge d_w$
[nagaitsev_lebdev_rcs p. 8]:

$$Z_\perp(\omega) = Z_0\frac{c^2}{4\pi^2\sigma_R\,\omega\,a_w^3 d_w},\qquad \delta_w = \frac{c}{\sqrt{2\pi\sigma_w\omega}},$$

$a_w$ chamber radius, $d_w$ wall thickness, $\sigma_R$ conductivity (Gaussian).
Note (not in source): in SI this is $\mathrm{Re}\,Z_\perp/L = c/(\pi\sigma\omega a_w^3 d_w)$
($\Omega$/m$^2$, $\sigma$ in S/m). It follows from the DC resistance per
length $1/(2\pi a_w\sigma d_w)$ times $2c/(\omega a_w^2)$.

Recycler forms (PIP-II Eq. 2.20 and 2.21) [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 88-89]:
single-bunch wake $\bar W_{SB} = (\pi^2/12)\,2C/(\pi b^3\sqrt{\sigma\sigma_\tau})$
(Gaussian units, $b$ half gap, $\sigma_\tau$ rms bunch length); coupled-bunch
$Z_{CB} = Z_0 R(\pi^2/12)\delta/b^3$, with $\delta$ the skin depth at the
coupled-bunch frequency. The $\pi^2/12$ factor is the flat-chamber
(parallel plate) correction.

Thin coatings: the image current flows in a thin layer on a ceramic even when
$\delta_s$ exceeds the layer thickness, unless a lower-impedance external path
exists; at very low frequency, where $\delta_s^2 > b\,t$ ($t$ the layer
thickness), a large reduction of $\mathrm{Re}\,Z_\perp$ is expected (CERN bench
measurements). The SNS injection-kicker ceramic chambers use 1 µm Cu plus
0.1 µm TiN with an external DC bypass, so the image current passes through
the coating above the 200 kHz lowest betatron sideband
[wei_ring_design/02_p026-050 p. 32]. J-PARC: TiN films of tens of µm or
thicker would raise the impedance below 100 MHz; the J-PARC film is 1 to 2 nm
[jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 479-483].

Note (not in source): resistive-wall impedance of candidate metal chambers
in a 474.2 m ring at the lowest sideband at injection
($f = (1 - 0.34) f_0 = 351$ kHz for a fractional tune near 0.34, $\omega = 2.21\times10^6$ s$^{-1}$),
assuming the chamber covers the whole ring (an upper bound):

| chamber | skin depth at 351 kHz | $\sqrt{a d}$ | Re $Z_\perp/L$ (thin-wall SI formula) | ring total |
|---|---|---|---|---|
| 316LN, $a$ = 21.3 mm, $d$ = 0.7 mm, $\rho$ = 0.73 µ$\Omega$m (Nagaitsev chamber) | 0.73 mm | 3.9 mm | 4.7 k$\Omega$/m$^2$ | 2.2 M$\Omega$/m |
| Inconel 718, $a$ = 25.1 mm, $d$ = 0.45 mm, $\rho$ = 1.25 µ$\Omega$m (Eldred chamber) | 0.95 mm | 3.4 mm | 7.6 k$\Omega$/m$^2$ | 3.6 M$\Omega$/m |
| Inconel 718, $a$ = 25.1 mm, $d$ = 0.20 mm | 0.95 mm | 2.2 mm | 17 k$\Omega$/m$^2$ | 8.1 M$\Omega$/m |

Resistivities from [eldred_valishev_rcs p. 16] (printed as 73 and 125
µ$\Omega$ cm$^{-1}$, read as µ$\Omega$ cm). Arithmetic:
$c/(\pi\sigma\omega a^3 d) = 3\times10^8/(\pi\times1.37\times10^6\times2.21\times10^6\times(0.0213)^3\times7\times10^{-4}) = 4.7\times10^3\ \Omega$/m$^2$.
Check against Nagaitsev Fig. 4: at 1 MHz the stainless curve reads about
0.25 $\Omega$/cm$^2$; the thick-wall form $Z_0\delta/(2\pi b^3)$ with
$\delta$ = 0.43 mm gives 0.24 $\Omega$/cm$^2$, consistent.

### 1.4 Laminated magnets used without a beam pipe

The present Booster has no vacuum chamber inside the gradient magnets; the
whole magnet is in vacuum inside a thin stainless skin. Reasons given in 1970s
design: a metal chamber at 15 Hz would need about 0.005 inch wall to keep eddy
currents low and would need support against collapse; ceramic chambers were
expensive and would reduce the aperture; leaving out the chamber reduced the
stored energy [booster_rookie_book/02_p047-086 p. 59]. Cost: the laminations
give a large beam impedance [nagaitsev_lebdev_rcs p. 2], [eldred_valishev_rcs p. 6].

Longitudinal impedance of a laminated magnet (PIP-II Eqs. 2.10 to 2.12)
[pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 68]:

$$Z_\parallel^{LM}(\omega) = iZ_0\frac{\omega}{2\pi c}\int_0^\infty \frac{F_L(\xi)}{1 + F_L(\xi)\tanh\xi}\,\frac{d\xi}{\xi\cosh^2\xi},$$

$$F_L(\xi) = \frac{h}{d+h}\,\frac{\xi}{k_y}\left(1 + (1-i)\frac{\mu\delta_S}{h}\right)\tan\left(k_y\left(\frac{b}{a}-1\right)\right),\qquad
k_y = \sqrt{\frac{\varepsilon\omega^2 a^2}{c^2}\left(1 + (1-i)\frac{\mu\delta_S}{h}\right) - \xi^2},$$

with $a$ the magnet half gap, $b - a$ the lamination depth, $\varepsilon$ the
dielectric constant between laminations, $h$ the spacing between laminations,
$d$ the lamination thickness, $\delta_S$ the skin depth, and the steel
permeability fit (Eq. 2.12)
$\mu(\omega) = 26/(1 + i\omega/\omega_1) + 9/((1 + i\omega/2\omega_2)(1 + 2i\omega/\omega_2))$,
$\omega_1 = 2\pi\times7\times10^7$ s$^{-1}$, $\omega_2 = 2\pi\times3\times10^9$ s$^{-1}$.
At the relevant frequencies the skin depth is comparable to or below the
magnetic domain size, which lowers $\mu$ and makes it complex
[pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 68].

Booster lamination parameters (Table 2.18)
[pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 69]:

| parameter | value |
|---|---|
| magnet length | 2.89 m |
| number of magnets | 48 F + 48 D |
| half gap $a$ (F / D) | 2.1 / 2.9 cm |
| $b$ (outer extent of laminations) | 15.2 cm |
| lamination thickness $d$ | 0.64 mm |
| lamination spacing $h$ | 45 µm |
| steel conductivity $\sigma$ | 2.3e6 S/m |
| $\varepsilon$ | 2.5 |

Results [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 70-71, 78-79]:

- computed real part per dipole: about 380 $\Omega$ (F) and 340 $\Omega$ (D)
  at 200 MHz; imaginary part peaks near 170 $\Omega$ at 70 MHz (F) (from figure);
- measured with a stretched wire on spare dipoles: F fit "350 $\Omega$ in
  parallel with 0.5 µH", D fit "425 $\Omega$ in parallel with 0.3 µH"; D is
  larger than F, opposite to theory (larger aperture should give lower
  impedance), probably from lamination packing; each dipole likely differs;
- beam-based: accelerating phase shift about 2.3 degrees per 1e12 protons
  before transition (82 bunches, 800 kV); the theory is used with the
  lamination gap adjusted to this measurement;
- ring total longitudinal: Re about 35 k$\Omega$ at 200 MHz, about 30 k$\Omega$
  at 500 MHz, about 36 k$\Omega$ at 0.8 to 1 GHz; Im peaks about 15 k$\Omega$
  at 70 MHz (from figure). Note (not in source): $48\times380 + 48\times340 = 34.6$ k$\Omega$,
  consistent with the ring total;
- transverse single magnet (vertical): Re peaks about 0.2 M$\Omega$/m (F) at
  0.13 GHz; ring total Re X about 13 M$\Omega$/m (peak near 0.01 GHz), Re Y
  about 14.5 M$\Omega$/m (peak near 0.13 GHz), -Im about 20 M$\Omega$/m below
  0.05 GHz (from figure).

Nagaitsev Fig. 4 compares per-unit-length transverse impedance (from figure)
[nagaitsev_lebdev_rcs p. 9]:

| frequency | stainless chamber, $a$ = 22 mm, $d$ = 0.7 mm | solid-steel dipole poles | laminated dipole (gap 44 mm, $\mu$ = 500, 0.63 mm laminations) |
|---|---|---|---|
| 1 kHz | 0.9 $\Omega$/cm$^2$ | 0.75 | 0.012 |
| 10 to 16 kHz | peak about 6 | | |
| 100 kHz | | peak about 3 | 0.15 |
| 1 MHz | 0.25 | | 0.45 |
| 10 MHz | 0.08 | 1.1 | about 1 |
| 100 MHz | 0.03 | 0.45 | 2.2 |
| 1 GHz | 0.01 (near 600 MHz) | 0.14 | 3 |

Nagaitsev: permeability and laminations raise the impedance greatly at high
frequency, above 50 MHz where active transverse damping is very hard;
$\mu = 500$ is not justified above about 10 MHz, so the steel curve is somewhat
too high there but still far above stainless [nagaitsev_lebdev_rcs p. 9].

Consequences drawn by the sources:

- Eldred and Valishev: above PIP-II intensity a beam pipe in the dipoles
  would be needed; a pipe would give an impedance about an order of magnitude
  below the laminations [eldred_valishev_rcs p. 6, 17].
- Nagaitsev: newer RCS designs avoid laminated-wall impedance by a chamber
  inside the magnet (J-PARC ceramic; his own thin stainless)
  [nagaitsev_lebdev_rcs p. 2, 6].
- PD2: a conducting pipe in the magnets was ruled out for eddy currents, a
  ceramic one costs aperture, so PD2 Chapter 5 chooses "canned" magnets
  (magnet in vacuum) [protondriver2_2002/03_ch05_technical_systems p. 62];
  Table 5.4.1 lists Inconel tubes in magnets where eddy heating matters and
  stainless elsewhere [protondriver2_2002/03_ch05_technical_systems p. 78].
  The PD2 beam dynamics chapter assumes an Inconel pipe in the magnets
  [protondriver2_2002/02_ch04_beam_dynamics p. 47]. The two PD2 chapters
  therefore differ on the chamber.

### 1.5 Other contributors and impedance budgets

SNS impedance budget below 10 MHz, $f_{rev}$ = 1.058 MHz (Wei Table V)
[wei_ring_design/02_p026-050 p. 31]:

| component | $Z_\parallel/n$ ($\Omega$) | $Z_\perp$ (k$\Omega$/m) |
|---|---|---|
| space charge | $-j196$ | $j(-5.8 + 0.45)\times10^3$ |
| extraction kicker (25 $\Omega$ PFN) | $0.6n + j50$ | $33 + j125$ |
| injection kicker and pipe | $0.5/n$ | 17.5 (lowest tune printed "200 Hz", probably 200 kHz) |
| stripping foil | $j0.05$ | $j4.5$ |
| RF cavities | 0.9 peak | 18 |
| resistive wall | $(j+1)\,0.71$ at $\omega_0$ | $(j+1)\,8.5$ |
| BPMs | $j4$ | $j18$ |
| bellows (unscreened) | $j1.1$ | $j7$ |
| steps (1:3 taper) | $j1.9$ | $j16$ |
| ports (screened) | $j0.49$ | $j4.4$ |
| valves | $j0.15$ | $j1.4$ |
| collimators | $j0.22$ | $j2.0$ |

- Kickers: instability growth relates to the resistive part; the extraction
  kicker is the leading transverse source; the cure is a low PFN termination;
  a 25 $\Omega$ termination flattens Re $Z_y$ of the kicker to 1 to 2 k$\Omega$/m
  (Fig. 43) [wei_ring_design/02_p026-050 p. 32].
- Ports and bellows need RF shields [nagaitsev_lebdev_rcs p. 8]; J-PARC
  bellows use finger contacts and smooth tapers between ducts
  [jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 483],
  [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 604].
- PD2 broadband estimate $Z_\parallel/n$ = 2 $\Omega$ (Table 4.1)
  [protondriver2_2002/02_ch04_beam_dynamics p. 51]; PD2 Chapter 5 assumes an
  inductive ring impedance from $j30\ \Omega$ at injection to $j5\ \Omega$ at
  extraction for the Robinson analysis [protondriver2_2002/03_ch05_technical_systems p. 57].
- MI chamber impedance other than space charge $|Z_\parallel/n| \lesssim 1\ \Omega$
  [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 150].
- J-PARC MR: longitudinal broadband sources are space charge, wall inductance
  and RF cavities; transverse narrow-band sources are wall resistivity,
  kickers and cavities [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 233].

Comparison of ring impedances:

| machine | chamber in magnets | $Z_\parallel/n$ broadband | Re $Z_\perp$ (resistive, low frequency) | origin |
|---|---|---|---|---|
| Booster (0.8 to 8 GeV, 474.2 m, 20 Hz) | none (laminations) | Re $Z_\parallel$ about 35 k$\Omega$ at 200 MHz (i.e. about 0.1 $\Omega$ per harmonic at $n$ = 380) | about 13 to 14.5 M$\Omega$/m | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 71, 79] |
| PD2 (0.6 to 8 GeV, 474.2 m, 15 Hz) | Inconel (Ch. 4) or canned magnets (Ch. 5) | 2 $\Omega$ (estimate) | 0.07 (y), 0.14 (x) M$\Omega$/m at $f_0$; $-0.088$ M$\Omega$/m at $\nu^c\omega_0$ | [protondriver2_2002/02_ch04_beam_dynamics p. 48, 49, 51] |
| Nagaitsev RCS (2 to 8 GeV, 553.2 m, 10 Hz) | 316LN, 22 mm radius, 0.7 mm | not given | about 0.25 $\Omega$/cm$^2$ at 1 MHz (figure) | [nagaitsev_lebdev_rcs p. 9] |
| SNS (1 GeV, 248 m, 60 Hz) | metal, ceramic kickers | about $j8\ \Omega$ without space charge and extraction kicker, about $j58\ \Omega$ with the kicker (sum of Table V, see note) | resistive wall 8.5 k$\Omega$/m, kicker 33 k$\Omega$/m | [wei_ring_design/02_p026-050 p. 31] |
| MI (8 to 120 GeV, 3319.4 m) | stainless | $\lesssim 1\ \Omega$ | $-18.9$ M$\Omega$/m at $\nu^c\omega_0$ | [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 150-151] |

Note (not in source): the SNS sum of the inductive entries of Table V other
than space charge and the extraction kicker is
$4 + 1.1 + 1.9 + 0.49 + 0.15 + 0.22 + 0.05 = 7.9\ \Omega$; with the kicker
($j50$) it is about $j58\ \Omega$. For the Booster, 35 k$\Omega$ / (200 MHz / 0.6 MHz) = 35 k$\Omega$/333
= 0.1 $\Omega$, so the Booster $Z/n$ is small at 200 MHz but its absolute
resistive impedance is large and broad.

## 2. Longitudinal microwave instability (Keil-Schnell)

### 2.1 Threshold formulas

Wei Eq. 38 (average current, bunching factor) [wei_ring_design/02_p026-050 p. 33]:

$$\left|\frac{Z_\parallel}{n}\right| \le F_\parallel\frac{|\eta|\,B_f\,E_s}{e\beta^2 I_0}\left(\frac{\Delta E}{E_s}\right)^2_{FWHM},$$

$I_0$ average current, $B_f \le 1$ bunching factor, $E_s$ total energy,
$(\Delta E/E_s)_{FWHM}$ full width at half maximum energy spread,
$F_\parallel \approx 1$ for a parabolic distribution. Coasting-beam formulas
apply to bunches if the bunch is much longer than the wake wavelength and the
growth is faster than the synchrotron frequency [wei_ring_design/02_p026-050 p. 33].

PD2 Eq. 4.4 and MI Eq. 14.4 (peak current) [protondriver2_2002/02_ch04_beam_dynamics p. 46-47],
[protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 149]:

$$\left|\frac{Z_\parallel}{n}\right| < \frac{|\eta|E_0}{e\beta^2 I_{pk}}\left[\frac{\Delta E}{E_0}\right]^2_{FWHM}F_\parallel,$$

$F_\parallel$ near 1 for resistive and inductive impedance, large for
capacitive. Note (not in source): $I_{pk} = I_0/B_f$, so this is the same as
Wei's form.

Tang Eq. 9 (rms form) [tang_ring_design p. 11]:
$|Z/n| \le 2\pi\beta^2 E\,\sigma_\delta^2|\eta|F/(eI_0)$, with $\sigma_\delta$
the rms momentum spread. The source page prints $2\pi\beta^2$ in the numerator
while the other two forms have $\beta^2$ in the denominator; with
$\Delta E/E = \beta^2\Delta p/p$ the two agree in $\beta$ dependence
(Note (not in source): $(\Delta E/E)^2/\beta^2 = \beta^2(\Delta p/p)^2$). The
numerical factor differs because of FWHM versus rms and the peak current
definition.

J-PARC uses the Keil-Schnell-Boussard form for bunches (formula not printed
in the extracted page) [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 273].

Scaling with designer-controlled quantities: threshold $\propto |\eta|$;
$\propto (\Delta p/p)^2$ (RF voltage, longitudinal emittance); $\propto B_f$
(second-harmonic RF raises it); independent of beta functions. The lattice
enters only through $\eta$, i.e. through $\gamma_t$ at high energy.

### 2.2 Effect of space charge below and above transition

- Below transition, longitudinal space charge (capacitive) gives
  self-stabilization; transverse space charge lowers the transverse threshold
  [wei_ring_design/02_p026-050 p. 33].
- A capacitive (inductive) impedance defocuses (focuses) the bunch below
  transition and the opposite above; capacitive (inductive) broadband
  impedance can cause microwave instability after (before) transition;
  resistive impedance can on both sides [wei_ring_design/01_p001-028 p. 17-18].
- So below transition the dangerous impedance is the inductive one (wall
  inductance, small discontinuities, kickers) and the resistive one
  (laminations).

### 2.3 Numbers

| machine (energy, circumference, rate) | threshold $|Z_\parallel/n|$ | impedance present | conclusion | origin |
|---|---|---|---|---|
| PD2 (0.6 to 8 GeV, 474.2 m, 15 Hz) | rises to about 1075 $\Omega$ at 3 ms, 800 at 6 ms, 400 at 10.5 ms, 200 at 15 ms, about 50 at 33 ms (figure) | space charge 330 to 20 $\Omega$; resistive wall 2.5 $\Omega$; broadband 2 $\Omega$ | stable | [protondriver2_2002/02_ch04_beam_dynamics p. 47-48] |
| SNS (1 GeV, 248 m) | about 100 $\Omega$ | budget of Table V | stable | [wei_ring_design/02_p026-050 p. 33] |
| Nagaitsev RCS (2 to 8 GeV, 553.2 m, 10 Hz) | 10 to 20 times nominal current at all energies | | stable | [nagaitsev_lebdev_rcs p. 11] |
| J-PARC MR (3 to 50 GeV, 1567.5 m) | 285 $\Omega$ at 3 GeV (10 eVs); 1.9 $\Omega$ at 50 GeV; 0.95 $\Omega$ for 5 eVs | wall inductance | emittance blown up to 10 eVs | [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 273] |
| MI (8 to 120 GeV, 3319.4 m) | about 45 $\Omega$ at injection, 0 at transition, about 5 $\Omega$ after, 2.5 $\Omega$ at 1.1 s (figure) | $\lesssim 1\ \Omega$ plus space charge (7 $\Omega$) | problem only near transition | [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 150] |

PD2: longitudinal microwave stability is not a concern for a 474.2 m ring
staying below transition [protondriver2_2002/02_ch04_beam_dynamics p. 47-48].
In SNS Table VI the longitudinal space charge induces 15 kV against 60 kV of
RF [wei_ring_design/02_p026-050 p. 33].

Note (not in source): the PD2 limit at extraction (50 $\Omega$) used
$\eta = -0.0058$ ($\gamma_t = 13.82$). With the same beam and a $\gamma_t$ of
10 or 11, $|\eta|$ at 8 GeV is 0.0010 or 0.0028, so the limit would be about
9 or 24 $\Omega$ ($50\times0.0010/0.0058$, $50\times0.0028/0.0058$). With
$\alpha_c = 0$ or slightly negative it would be 95 to 113 $\Omega$. The
broadband impedance of a ring with a beam pipe in the magnets (2 $\Omega$ in
PD2) stays below all of these; the margin shrinks most for $\gamma_t$ just above
9.53.

### 2.4 Microwave instability after transition (for reference)

MI Eq. 14.8, growth rate without damping [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 151]:

$$\frac{1}{\tau} = n\omega_0\sqrt{\frac{|\eta||Z_\parallel/n|I_{pk}}{2\pi\beta E_0}}.$$

Just after transition space charge drives it until $|\eta|$ is large enough;
the growth rate peaks at $n_{max} = n_{1/2}/\sqrt3$, 88.6 GHz for the MI.
This does not occur in a ring that never crosses transition.

## 3. Negative-mass instability and transition

### 3.1 Mechanism

- Above transition the capacitive space-charge impedance drives the
  negative-mass instability (Wei lists negative-mass and microwave
  instabilities in the PS, SPS, AGS and KEK PS; cures: reduce impedance,
  shield ports and septa, raise the bunching factor)
  [wei_ring_design/02_p026-050 p. 33].
- Below transition an inductive wall impedance can drive the same instability:
  in the J-PARC MR (imaginary $\gamma_t$, $\eta = -0.0013$ at 50 GeV) the wall
  inductance could cause a negative-mass instability at 50 GeV; it is avoided
  by raising the longitudinal emittance to 10 eVs before injection
  [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 233], [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 273]. The
  J-PARC threshold with 5 eVs is 0.95 $\Omega$ [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 273].
- MI: the longitudinal acceptance is squeezed between a negative-mass lower
  limit (about 0.3 eVs, rising with intensity) and a nonlinear upper limit
  (about 0.4 eVs) [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 154-155].

### 3.2 Hardt criterion (transition crossing)

MI Eq. 14.9 [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 152]:

$$\xi\,n_{max}\left(\frac{r_p}{R}\right)^2\left(\frac{E_{rest}^{5/2}\beta_t^{7/6}}{h^{1/3}\omega_0^{4/3}\gamma_T^{2/3}}\right)\left(\frac{N_b^2 g_0^2|\tan\phi_s|^{1/3}}{S^{5/2}\dot\gamma^{7/6}}\right) = \hat c\,E_{crit},\qquad \xi = 2.44656,$$

blowup when $\hat c \gtrsim 1$; $N_b$ protons per bunch, $S$ bunch area (eVs),
$\dot\gamma$ crossing rate, $h$ harmonic number. Results: no blowup for
$S > 0.081$ eVs at $N_b = 6\times10^{10}$; $S > 0.29$ eVs at $30\times10^{10}$;
matching the present situation at 5 times the intensity needs a 15.8 times
faster crossing [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 152].
The PD ring does not cross transition, so its bunches (just over 0.1 eVs) can
be far brighter [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 155].

### 3.3 Transition crossing costs (why the new ring must not cross)

- Wei: rings that cross see losses (AGS, PS, SPS, KEK PS, FNAL Booster);
  nonadiabatic time $T_c = (\pi E_s\beta^2\gamma_T^3/(qeV|\cos\phi_s|\dot\gamma h\omega_s^2))^{1/3}$
  (Eq. 6); nonlinear time $T_{nl} = |\alpha_1 + 3\beta^2/2|\sqrt6\sigma_p\gamma_T/\dot\gamma$
  (Eq. 7); emittance growth from impedance
  $\Delta S/S \approx h\hat I|Z_\parallel/n|/(3V|\cos\phi_s|\sigma_\phi^2)$ (Eq. 8);
  the jump in $\phi_s$ gives a beam-loading transient; new high-intensity rings
  avoid transition [wei_ring_design/01_p001-028 p. 17-18].
- Booster today ($\gamma_t$ = 5.47, crossed at about 12 ms of the 20 Hz cycle):
  the short bunch near transition induces about 250 kV from the laminated
  magnets, distorting phase space within a few tens of turns; emittance grows
  from 0.06 to about 0.12 eVs; needs Q-jump ($d\eta/dt$ times 1.8), a 70-turn
  delayed phase jump, second-order slip factor tuned to -0.041 ± 0.02 through
  the timing of the sextupole polarity flip, a quadrupole damper, and
  chromaticity proportional to intensity against the head-tail instability
  at transition [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 72-76, 80].
- Booster gamma-t jump: 12 pulsed quads in the even short straights, crossing
  25 times faster; helps against bunch-length oscillations, not against
  microwave or negative-mass instabilities [booster_rookie_book/02_p047-086 p. 47].
- Tang: transition crossing causes loss; $\gamma_t$ should be significantly
  above extraction energy for longitudinal acceptance [tang_ring_design p. 6-7].

Details of transition crossing belong to
`transition_energy_and_momentum_compaction.md` and `transition_free_lattices.md`.

## 4. Longitudinal coupled-bunch instability (cavity higher-order modes)

- In an RCS the resonance frequencies are fixed while the revolution
  frequency changes, so each coupled-bunch mode is driven only briefly. PD2
  Eq. 4.10, time to drift through the half width of a resonance of quality
  factor $Q$ [protondriver2_2002/02_ch04_beam_dynamics p. 49]:

  $$\Delta t = \frac{2\beta}{\dot\beta Q} = \frac{2\gamma^3\beta^2}{Q\dot\gamma}.$$

  Growth slower than $\Delta t$ cannot develop. PD2 Fig. 4.7 ($Q$ = 5000):
  0.3 ms at $t = 0$, minimum 0.02 ms at about 4 ms, 0.1 ms at 12 ms, 1 ms at
  25 ms, above 10 ms at 33 ms (figure). Late in the cycle the ring behaves as
  the present Booster with faster growth. The form factor falls as
  $F \sim e^{-(\omega_r\sigma_\tau)^2}$ for a Gaussian bunch
  [protondriver2_2002/02_ch04_beam_dynamics p. 50].

  Note (not in source): for a 20 Hz sinusoidal momentum ramp 0.8 to 8 GeV in
  474.2 m ($p$ = 1.463 to 8.889 GeV/c), $\Delta t$ for $Q$ = 5000 is 0.021 ms
  at 2 ms, 0.018 ms at 4 ms, 0.04 ms at 8 ms, 0.14 ms at 12.5 ms and 0.9 ms at
  20 ms; it diverges at the field maximum (25 ms), where $\dot\gamma = 0$.
  At 20 Hz the end of the cycle is the dangerous part.
- PD2: longitudinal coupled-bunch modes from spurious cavity modes are the
  main problem; the two-gap end-to-end mode of the Booster cavity must be
  damped; HOM suppression plus some active damping is needed; beam current is
  25% higher than in PD1 [protondriver2_2002/03_ch05_technical_systems p. 58],
  [protondriver2_2002/02_ch04_beam_dynamics p. 53].
- J-PARC MR: no significant longitudinal multibunch problem if the cavity
  fundamental is tuned and parasitic resonances are damped below $Q = 5$ or
  pushed above 9 MHz [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 233].
- Recycler (8 GeV, 3319.4 m), "dancing bunches" type instability with HOM
  coupling, PIP-II Eq. 2.18 [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 88]:

  $$\tau_\parallel^{-1} = \frac{M N r_p\,\eta\,R_s\,\omega_r\,\rho_{\omega_r}^2}{\gamma\,C\,Q_s\,Z_0},\qquad \rho_{\omega_r}^2 = e^{-\omega_r^2\sigma_\tau^2},$$

  $M$ bunches, $N$ per bunch, $r_p$ classical proton radius, $R_s$ HOM shunt
  impedance, $\omega_r$ HOM frequency, $\sigma_\tau$ rms bunch length,
  $C$ circumference, $Q_s$ synchrotron tune. For $R_s$ = 35 k$\Omega$,
  150 MHz, $\sigma_\tau$ = 1.9 ns: $\rho^2 = 0.03$, $\tau_\parallel$ = 30 ms,
  $0.02\,\omega_s$; a narrow-band damper could handle it. The rate scales
  with $|\eta|$.
- MI upgrade: HOM dampers at 128 and 225 MHz; Robinson output loads also
  damp modes [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 194-196].
- Booster: longitudinal coupled-bunch dampers on modes 1, 48, 49 and 50,
  driven through the RF cavities (low-Q power amplifiers); the mode
  frequencies are $f_X = f_{RF} + X f_s$ [booster_rookie_book/01_p001-046 p. 38-39].
- SNS: parasitic cavity modes are handled by passive damping or a
  bunch-by-bunch damper [wei_ring_design/02_p026-050 p. 34].

## 5. Transverse instabilities: thresholds, head-tail modes and chromaticity

### 5.1 Transverse microwave threshold

Sacherer form, Wei Eq. 39 [wei_ring_design/02_p026-050 p. 33]:

$$|Z_\perp| \le F_\perp\frac{4B_f E_s}{e\beta\langle\beta_\perp\rangle I_0}\left(\frac{\Delta E}{E_s}\right)_{FWHM}\left|(n - \nu_\perp)\eta + \xi_\perp\right|,$$

$\langle\beta_\perp\rangle$ average beta function, $\nu_\perp$ tune, $\xi_\perp$
chromaticity, $n$ harmonic. Only slow waves ($n > \nu$) are unstable; the
lowest threshold is for $n$ just above the tune. Below transition $\eta < 0$,
and a negative natural chromaticity helps damping [wei_ring_design/02_p026-050 p. 33].

PD2 Eq. 4.7 [protondriver2_2002/02_ch04_beam_dynamics p. 47-48] (Note (not in source):
this is Wei's form with $\langle\beta_\perp\rangle \approx R/\nu$):

$$|Z_1^{x,y}| < \frac{4\nu_{x,y}E_0}{e\beta R I_{pk}}\left[\frac{\Delta E}{E_0}\right]_{FWHM}|S_{x,y}|F_{x,y},\qquad
S_{x,y} = \xi_{x,y} + (\hat n - [\nu_{x,y}])\eta,$$

$\hat n = n + \nu^I$ with $n$ a revolution harmonic, $\nu^I$ and $[\nu]$ the
integer and fractional tune; instability only for $\hat n > [\nu]$; $F$
about 1 for resistive impedance, large for space-charge impedance.

PD2 numbers [protondriver2_2002/02_ch04_beam_dynamics p. 48]:

- coasting-beam theory needs wavelengths much shorter than twice the bunch
  length; with half bunch length $\lesssim 5$ ns this means $f > 50$ MHz,
  $n \gtrsim 100$;
- $\eta$ = -0.3668 at injection, -0.0058 at extraction; chromaticities
  negative in both planes, so $S$ does not vanish; $S \approx 30$ at injection,
  dominated by the slip-factor term; near the end $S$ can be dominated by
  chromaticity; $S$ "should not be expected to help much";
- with $F|S| = 1$: $|Z_1^y| < 0.31$ to 0.73 M$\Omega$/m, $|Z_1^x| < 0.49$ to
  1.20 M$\Omega$/m from injection to extraction;
- resistive wall 0.07 (y) and 0.14 (x) M$\Omega$/m: small; space charge
  $i54 \to i7.3$ (y) and $i70 \to i7.6$ (x) M$\Omega$/m: reactive, no
  instability if the resistive part is controlled.

MI: except near transition the transverse limit is $\lesssim 6.5$ M$\Omega$/m;
coasting-beam theory valid above 83 MHz [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 150-151].
SNS Table VI: transverse microwave threshold about 60 k$\Omega$/m
[wei_ring_design/02_p026-050 p. 33].

Scaling: threshold $\propto |S|/\langle\beta_\perp\rangle$, i.e. a lower average
beta raises it; $\propto |\eta|$ when $S$ is dominated by the slip term
(injection); $\propto \Delta E/E$.

### 5.2 Head-tail instability and the sign of chromaticity

- Head-tail phase $\chi = \xi\sigma_s/(R\eta)$
  [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 80]. The usual
  rule, as stated by the sources: below transition ($\eta < 0$) negative
  chromaticity damps the rigid (0th) head-tail mode; above transition positive
  chromaticity is needed [wei_ring_design/02_p026-050 p. 26],
  [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 151].
- Wei: natural chromaticity is negative with magnitude near the tune; negative
  chromaticity is needed for damping instabilities below transition (citing
  Chao 1993); ISIS and PSR run without chromaticity control; SNS has four
  sextupole families [wei_ring_design/02_p026-050 p. 26]. Chromaticity control
  is necessary above transition (head-tail) and desirable below
  [wei_ring_design/01_p001-028 p. 22].
- Tang: chromaticity correction may be unnecessary in lower-power RCS; ESS
  kept the natural chromaticity for instability control [tang_ring_design p. 8].
- J-PARC MR: natural chromaticity negative and large, so head-tail modes are
  damped up to high orders; it need not be corrected perfectly below
  transition; it is corrected to zero for slow extraction
  [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 233-234, 245].
- Nagaitsev: natural $\xi \approx -25$ in both planes; operation planned
  between -10 and -20 [nagaitsev_lebdev_rcs p. 5].
- PD2: natural $\xi$ = (-13.61, -11.88), zeroed by arc sextupoles in the
  optics design [protondriver2_2002/01_ch01-03_layout_optics p. 29]; the
  beam dynamics chapter expects negative chromaticity in operation
  [protondriver2_2002/02_ch04_beam_dynamics p. 48].
- Booster at transition: the strong head-tail instability is suppressed by
  chromaticity; the threshold is proportional to bunch population (1.5 times
  intensity needs about 1.5 times chromaticity); the sextupole polarity flips
  at transition [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 74, 80].
  A ring that stays below transition needs no polarity flip.
- Resistive-wall head-tail at ISIS is avoided by programming the tunes away
  from the integer [wei_ring_design/02_p026-050 p. 33], [tang_ring_design p. 11].

### 5.3 Head-tail modes with strong space charge (Nagaitsev analysis)

Nagaitsev's RCS (2 to 8 GeV, 553.2 m, 10 Hz) [nagaitsev_lebdev_rcs p. 10-11]:

- stability requires Landau damping plus damper rate above the impedance
  growth rate for every mode; Landau damping depends on
  $q = \Delta\nu_{sc}/Q_s$ (effective space-charge tune shift over synchrotron
  tune); at injection $q$ = 2.4 (Gaussian) or 1.6 (KV);
- the 0th head-tail mode has no Landau damping; the 1st has
  $\Lambda_1 \approx (0.2\ \text{to}\ 0.4)Q_s$; higher modes should not appear;
- air-bag growth rate (Eq. 9):
  $\mathrm{Im}\,\Omega/\omega_0 = N r_0\delta_0\bar\beta_x\,\Gamma(l,\chi,\mu)/(2\pi\gamma a^3)$,
  $\delta_0 = c/\sqrt{2\pi\sigma\omega_0}$ (Gaussian),
  $\Gamma = \sum_p \sqrt{\omega_0/|\omega'|}\,J_l^2(\omega'\hat z/c - \chi)\,\mathrm{sgn}(\omega')$,
  with $N$ per bunch, $r_0$ classical proton radius, $a$ chamber radius,
  $l$ head-tail mode, $\mu$ coupled-bunch mode, $\hat z$ air-bag half length;
- most unstable coupled-bunch mode for $\nu_b$ = 18.44: $\mu = -19$; without
  a damper the 0th mode can only be stabilized by $\chi$; with $\chi = 1.5$
  the 1st mode grows at $0.01Q_s$, 20 to 40 times below its Landau damping;
- at extraction $q = 10$, the first 3 to 4 modes are formally unstable but
  with growth times $\ge 20$ ms against 50 ms of acceleration: no concern;
- Fig. 5: the lowest sideband grows in about 150 turns and needs a
  bunch-by-bunch damper; intra-bunch modes above 50 MHz are damped by
  chromaticity.

Scaling from Eq. 9: growth $\propto N\bar\beta/(\gamma a^3)\times\delta_0$, so
average beta, chamber radius cubed and $\sqrt{\rho}$ of the wall are the
lattice and chamber handles.

PIP-II Booster form (Eq. 2.14) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 79-80]:
$\Delta\nu_{n\mu} = -N r_p\bar\beta(\hat W_{SB} + \hat W_{CB})/(4\pi\beta^2\gamma)$,
with single-bunch and coupled-bunch wake sums depending on $\chi$; parameters
(Table 2.19, p. 78): $N = 8.3\times10^{10}$ per bunch, $\varepsilon_\parallel$ = 4.8 meV s,
$V$ = 0.75 MV, $\dot\gamma$ = 0.5 ms$^{-1}$, beta at the magnets
$(\beta_{xF},\beta_{yF},\beta_{xD},\beta_{yD})$ = (30, 7, 11, 18) m,
$\bar\beta$ = 11 m. Result: single-bunch growth negligible below the TMCI
threshold for small $\chi$; coupled-bunch growth time 80 µs horizontally
without damper.

Recycler single-bunch (Eq. 2.19) [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 88]:
$\tau_{\perp SB}^{-1} = F_{SB}(\chi)N r_p\bar W_{SB}\bar\beta/(4\pi\gamma)$,
$F_{SB} \le 0.1$ (saturating for $\chi \ge 1$); result 20 ms, $0.03\,\omega_s$.

### 5.4 Eddy-current sextupole from the chamber

- A metal chamber in a ramped dipole carries eddy currents that produce a
  sextupole proportional to $\dot B$; relative to the main field this is
  $\propto \dot B/B$, largest at injection. Wei Eq. 12, wide chamber:
  $\partial^2B_y/\partial x^2 = (\mu_0/\rho_r)(d_w/g)\dot B$
  ($\rho_r$ resistivity, $d_w$ wall thickness, $g$ gap)
  [wei_ring_design/01_p001-028 p. 21].
- Head-tail instabilities near injection in the KEK PS, CERN PS and AGS are
  suspected to come from this sextupole; cures: correction windings (AGS
  Booster), chromaticity control, octupoles, tune manipulation
  [wei_ring_design/02_p026-050 p. 33].
- Nagaitsev Eq. 1: $\Delta B_y = iB_{AC}(1 + \pi^2/12 + \pi^4y^2/(240a_w^2))\,a_wd_w/\delta_w^2$;
  maximum $|\Delta B/B| = 8.5\times10^{-4}$; chromaticity contribution at
  16 ms $\Delta\xi_x \approx 1.03$, $\Delta\xi_y \approx -0.85$, small against
  the natural chromaticity and corrected by the sextupoles
  [nagaitsev_lebdev_rcs p. 6].
- MI upgrade: the eddy sextupole scales with ramp rate
  [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 206].

## 6. Resistive-wall coupled-bunch instability

Growth rate, PD2 Eq. 4.9 (same as MI Eq. 14.7)
[protondriver2_2002/02_ch04_beam_dynamics p. 49]:

$$\frac{1}{\tau_\mu^{x,y}} \approx \frac{eMI_b c}{4\pi\nu_{x,y}E_0}\,\mathrm{Re}\,Z_1^{x,y}(\nu^c_{x,y}\omega_0)\,F,$$

$M$ number of bunches, $I_b$ bunch current ($MI_b$ is the average beam
current), $\nu$ tune, $E_0$ total energy, $\nu^c = [\nu] - 1$ the lowest
(negative-frequency) sideband, $F \sim 0.811$ for sinusoidal modes. Worst at
injection.

Note (not in source): check that $E_0$ is total energy: $I = 2.5\times10^{13}\times1.602\times10^{-19}\times501$ kHz $= 2.01$ A
at 600 MeV ($f_0 = 0.792c/474.2$ m), $E_0 = 1.538$ GeV;
$2.01\times3\times10^8/(4\pi\times7.34\times1.538\times10^9)\times0.088\times10^6\times0.811 = 303$ s$^{-1}$,
matching the printed 302 s$^{-1}$.

Scaling: rate $\propto I\,\mathrm{Re}Z_\perp/(\nu E)$; with
$Z_\perp \propto \bar\beta$-weighted sum of wall contributions, $\propto R\sqrt{\rho}/b^3$
(thick wall) or $\propto 1/(\sigma b^3 d)$ (thin wall), and larger at lower
fractional tune frequency $(1-[\nu])f_0$. A fractional tune just below the
integer (small $1 - [\nu]$) lowers the sideband frequency and raises
$\mathrm{Re}Z_\perp$; ISIS moves the tune away from the integer for this reason
[wei_ring_design/02_p026-050 p. 33].

Numbers:

| machine | chamber | Re $Z_\perp$ at lowest sideband | growth | conclusion | origin |
|---|---|---|---|---|---|
| PD2 (0.6 to 8 GeV, 474.2 m, 15 Hz), $\nu_y$ = 7.34, 2.5e13 | Inconel, 4 in x 6 in | -0.088 M$\Omega$/m at $\nu^c$ = -0.66 | 302 s$^{-1}$, 3.30 ms, 1660 turns | chromaticity damping weak ($\chi$ = 0.55 at $\xi_y = -20$, $F$ reduced 5%); octupoles and/or mode damper may be needed | [protondriver2_2002/02_ch04_beam_dynamics p. 49] |
| Nagaitsev RCS (2 to 8 GeV, 553.2 m, 10 Hz), 2.6e13 | 316LN, 22 mm, 0.7 mm | (Fig. 4) | about 150 turns at the lowest sideband | bunch-by-bunch damper; intra-bunch modes by chromaticity | [nagaitsev_lebdev_rcs p. 10] |
| Booster (0.8 to 8 GeV, 474.2 m, 20 Hz) | laminations | 13 to 14.5 M$\Omega$/m | 80 µs (horizontal, no damper) | damper; growth rates reducible several times by bunch-by-bunch damper | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 79-80] |
| MI (8 GeV, 3319.4 m), $\nu_y$ = 25.415 | stainless | -18.9 M$\Omega$/m at $\nu^c$ = -0.585 | 815 s$^{-1}$, 1.22 ms, 110 turns; 5 times faster at 5 times intensity | negative chromaticity below transition, positive above; octupoles; damper | [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 151] |
| Recycler (8 GeV, 3319.4 m), 972 x 8.2e10 | stainless | $Z_{CB}$ of Eq. 2.21 | $1.2\,\omega_s = 1.8\times10^3$ s$^{-1}$ | transverse damper needed; dampers did not work during slip-stacking, chromaticity raised from -6 to -18 at the cost of loss; a "frequency" damper on the sum mode allows low chromaticity with much lower loss | [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 89] |
| SNS (1 GeV, 248 m) | metal | threshold 1.3 k$\Omega$/m at 200 kHz for $\xi = 0$; 100 k$\Omega$/m for $\xi = -3$ | rise time > 300 µs | Note (not in source): $\xi = -3$ raises the threshold by 100/1.3 = 77 times | [wei_ring_design/02_p026-050 p. 33] |
| J-PARC MR (3 to 50 GeV) | metal | | exceeds tolerance | ordinary active feedback | [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 233] |

Recycler coupled-bunch rate (Eq. 2.22) [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 89]:
$\tau_{\perp CB}^{-1} = |I_n(\chi)|^2\,(MN r_p\bar\beta/(\gamma T))\,Z_{CB}/(Z_0R)$, $T$ revolution period.

Note (not in source): applying PD2 Eq. 4.9 to the Booster replacement at
0.8 GeV with 6.5e12 protons ($I = 6.5\times10^{12}\times1.602\times10^{-19}\times532.2$ kHz $= 0.554$ A,
$E_0 = 1.738$ GeV, $\nu = 7$, $F = 0.811$): rate $= 881\,\mathrm{s^{-1}}$ per
M$\Omega$/m of Re $Z_\perp$. With the whole ring in a 316LN chamber of
21.3 mm radius (2.2 M$\Omega$/m, Section 1.3) this gives about 1900 s$^{-1}$,
0.5 ms or about 280 turns; for laminations (13 M$\Omega$/m) about 90 µs,
consistent with the 80 µs of the PIP-II CDR. Growth scales with $\bar\beta$ and
$1/\nu$ at fixed $Z$; a higher tune with the same chamber lowers it. Both
numbers are short compared with the 25 ms acceleration time at 20 Hz, so a
transverse bunch-by-bunch damper is needed in any case.

## 7. Chamber choice: impedance against eddy currents

(Full treatment of chamber hardware in `vacuum_chambers_and_component_spacing.md`.)

- Requirement: the wall must carry the image current to keep the beam
  impedance low, while a ramped dipole needs a chamber with high impedance to
  eddy currents; Wei lists "a chamber with high impedance to eddy currents but
  low impedance to the beam" among the technology challenges
  [wei_ring_design/01_p001-028 p. 23], [wei_ring_design/02_p026-050 p. 42].
  Options listed: ISIS wires (contoured to the beam envelope), printed silver
  wires, J-PARC external copper strips plus TiN, thin Inconel (Fermilab Proton
  Driver) [wei_ring_design/01_p001-028 p. 23-24].
- Eddy power per length, Wei Eq. 15: $dP/ds = \dot B^2w^2h\,d_w/(2\rho)$
  ($w$ width, $h$ height of the chamber) [wei_ring_design/01_p001-028 p. 23].
  Nagaitsev Eq. 5 (round chamber): $dP/dz = \pi\sigma_R d_w a_w^3\omega_{ramp}^2B_{AC}^2/c^2$
  (Gaussian; in SI drop $c^2$), about 10 W/m for his RCS, no forced cooling;
  a higher ramp frequency or larger $B_{AC}$ needs forced air
  [nagaitsev_lebdev_rcs p. 7].
- Impedance-heating product, Nagaitsev Eq. 7 [nagaitsev_lebdev_rcs p. 9]:

  $$Z_\perp(\omega)\frac{dP}{dz} = \frac{Z_0}{4\pi}\frac{\omega_{ramp}^2}{\omega}B_{AC}^2,$$

  independent of chamber radius, thickness and material. Reducing heating
  raises impedance and vice versa; a ceramic chamber with a thin conducting
  layer is not beneficial (and costs more) because it lowers heating by the
  same factor that it raises impedance. Nagaitsev's compromise: round 316LN,
  22 mm outer radius, 0.7 mm wall, TiN coated; walls below 0.5 mm risk
  long-term integrity [nagaitsev_lebdev_rcs p. 6-9]. Inconel 718 is an
  alternative (higher resistivity and strength, but costly and hard to coat
  with copper) [nagaitsev_lebdev_rcs p. 8]. Correction windings on the
  chamber, as at the AGS Booster, compensate eddy fields for any ramp rate
  and allow thicker, lower-impedance chambers [nagaitsev_lebdev_rcs p. 7].
- J-PARC RCS: titanium duct 0.1 mm x 200 mm would give $10^{-3}$ field error
  and at least 1 kW/m, so rejected; thin metal also rejected for RF leakage
  and impedance; alumina ceramic ducts (dipole 187 x 240 mm, quadrupole
  264 mm) with copper stripes 6 mm x 1.5 mm, at least 50% coverage,
  connected to the flange through capacitors (a high-pass filter for the image
  current), TiN 1 to 2 nm inside
  [jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 479-483].
  Wei describes the J-PARC chamber as 5 to 6 mm alumina with copper strips
  5 to 10 mm wide and 0.5 mm thick and "2-nm" TiN
  [wei_ring_design/01_p001-028 p. 24]. Tang lists ceramic chambers with RF
  shields at ISIS (cages), J-PARC and CSNS (stripes), with TiN
  [tang_ring_design p. 20]. Eldred and Valishev note that such a pipe removes
  the eddy limit on ramp rate [eldred_valishev_rcs p. 17].
- Eldred and Valishev: eddy power per surface area
  $dP/d\Omega \propto \sigma_0 d\,a^2f_{RCS}^2B_{AC}^2$; with $a^2 \propto \max\beta$
  the figure of merit is $\chi = \max[\beta_x,\beta_y]/\rho^2$; $\chi \le 0.012$
  m$^{-1}$ keeps an Inconel 718 pipe (5.02 cm diameter, 0.45 mm wall) below
  20 K rise without forced air at 15 Hz; their lattice has 0.010, the Booster
  0.017, J-PARC RCS 0.22 [eldred_valishev_rcs p. 16-17].
- PD2: Inconel 718 pipe in the MI gamma-t jump quads; Inconel conductivity
  is 4 times lower than stainless [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 174].

Note (not in source): Eq. 7 in SI reads $(\mathrm{Re}Z_\perp/L)(dP/dz) = c\,\omega_{ramp}^2B_{AC}^2/\omega$
(from $c/(\pi\sigma\omega a^3d)$ times $\pi\sigma d a^3\omega_{ramp}^2B_{AC}^2$).
For the Booster replacement, $B\rho$ = 4.881 T m at 0.8 GeV and 29.65 T m at
8 GeV, so $B_{AC} = (29.65 - 4.881)/(2\rho)$. At the lowest sideband at
injection ($\omega = 2.21\times10^6$ s$^{-1}$):

| ramp rate | bend radius $\rho$ | $B_{max}$ | $B_{AC}$ | product (k$\Omega$ W m$^{-3}$) | Re $Z_\perp/L$ if $dP/dz$ = 10 W/m | if 30 W/m |
|---|---|---|---|---|---|---|
| 15 Hz | 25 m | 1.19 T | 0.495 T | 296 | 30 k$\Omega$/m$^2$ | 9.9 k$\Omega$/m$^2$ |
| 20 Hz | 21.2 m | 1.40 T | 0.584 T | 732 | 73 k$\Omega$/m$^2$ | 24 k$\Omega$/m$^2$ |
| 20 Hz | 25 m | 1.19 T | 0.495 T | 526 | 53 k$\Omega$/m$^2$ | 18 k$\Omega$/m$^2$ |
| 20 Hz | 30 m | 0.99 T | 0.413 T | 366 | 37 k$\Omega$/m$^2$ | 12 k$\Omega$/m$^2$ |

Example: 20 Hz, $\rho$ = 25 m, 30 W/m, with 150 m of dipole chamber gives at
least $150\times18$ k$\Omega$/m$^2$ = 2.7 M$\Omega$/m from the dipoles alone.
Eq. 5 for the Nagaitsev chamber (316LN, 21.3 mm, 0.7 mm, $\sigma = 1.37\times10^6$ S/m)
gives 113 W/m at 20 Hz and $\rho$ = 25 m, and 10.4 W/m for Nagaitsev's own
case (10 Hz, $B_{AC}$ = 0.300 T), reproducing his 10 W/m. So at 20 Hz the same
chamber heats about 11 times more and, by Nagaitsev's statement, would need
forced cooling; a larger $\rho$ (weaker dipoles, less space for other
components) and a low peak beta (smaller chamber) are the lattice handles.

## 8. Electron cloud and electron-proton instability

### 8.1 Sources and build-up

- Electron sources: stripping foil, lost protons hitting the wall,
  multipacting, residual gas ionization [wei_ring_design/02_p026-050 p. 34].
  Stripped electrons carry twice the H$^-$ current [wei_ring_design/02_p026-050 p. 35].
  PSR detector fluxes: about 30% (relative) downstream of the extraction
  septum; below 0.1% in TiN-coated sections (Fig. 44)
  [wei_ring_design/02_p026-050 p. 34].
- Multibunch multipacting parameter (Wei Eqs. 41 to 42):
  $\zeta_m = 2b\beta/(s_b\beta_e) \approx \beta^2b^2/(r_eN_0s_b)$, with $b$ pipe
  radius, $s_b$ bunch spacing, $N_0$ protons per bunch, $r_e$ classical
  electron radius. Single bunch (Eqs. 43 to 45): electron oscillation
  frequency $\omega_e = c\sqrt{2\pi r_en_p}$ ($n_p$ proton density);
  $\zeta_s \approx \beta b/\sqrt{r_eN_0s_bB_f}$; energy gain
  $\Delta E_e \approx 4m_ec^2\beta b\sqrt{r_eN_0/(s_b^3B_f^3)}$. Trailing-edge
  multipacting dominates for long bunches far below transition
  [wei_ring_design/02_p026-050 p. 35-37].
- J-PARC primaries per metre per proton: ionization 7.7e-9, losses 4.4e-6,
  foil 1.9e-5; secondary-emission model
  $Y_2 = Y_s(E/E_{max})\,1.44/(0.44 + (E/E_{max})^{1.44})$ with $Y_s = 2.1$,
  $E_{max}$ = 200 eV [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 285-287].
- Neutralization (cloud over beam line density), J-PARC Table 2.3.8.1-2
  [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 288]:

| ring | RCS inj. | RCS ext. | MR inj. | MR ext. | PSR | ISIS inj. | AGS inj. |
|---|---|---|---|---|---|---|---|
| bottom | 0.020 | 0.0067 | 0.0035 | 0.00001 | 0.034 | 0.003 | 0.0001 |
| peak | 0.042 | 0.023 | 0.05 | 0.0005 | 0.067 | 0.005 | 0.0015 |

### 8.2 Threshold

Wei Eq. 47 to 48 (coasting-beam model) [wei_ring_design/02_p026-050 p. 38]:

$$|Z_\perp| \le F_\perp\frac{4|\eta|E_s}{\sqrt\pi e^2\omega_0 a\langle\beta_\perp\rangle}\sqrt{\frac{B_fR_0r_e}{N_0}}\left(\frac{\Delta p}{p}\right)_{FWHM},$$

$a$ beam radius. The threshold intensity scales as $(\Delta p/p)^2$ and is
insensitive to chromaticity. PSR (Fig. 49): threshold rises linearly with RF
voltage, 0.7e13 at 0 kV to about 4e13 at 15.5 kV; growth about 75 µs (printed
"75 ms"); signal 70 to 200 MHz [wei_ring_design/02_p026-050 p. 38].

J-PARC stability parameter [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 288-289]:

$$U = \frac{\sqrt3\,\lambda_p r_0\beta_r\omega_0}{\gamma\,\omega_e\,|\eta|\,\sigma_\delta}\,\frac{Z_\perp(\omega_e)}{Z_0},\qquad \text{unstable for } U > 1,$$

with the cloud impedance
$Z_\perp(\omega) = (Z_0/4\pi)(\lambda_e/\lambda_p)(L/2\sigma_r^2)(\omega_e/\omega)\,Q/(1 + iQ(\omega_e/\omega - \omega/\omega_e))$,
$\lambda_e, \lambda_p$ line densities, $L$ circumference, $\sigma_r$ rms beam
radius, $\beta_r$ beta function, $\sigma_\delta$ rms energy spread, $r_0$
classical proton radius. Scaling: $U \propto \beta_r/(\gamma|\eta|\sigma_\delta)$
times the neutralization; lower beta, larger $|\eta|$ and larger momentum
spread help.

J-PARC Table 2.3.8.1-1 and 2.3.8.1-3 [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 288-289]:

| ring | L (m) | $\gamma$ | $N_p$ per bunch | $n_b$ | $\sigma_r$ (cm) | $\sigma_E/E$ (%) | $\eta$ | pipe radius (cm) | $U_L$ | $U_H$ |
|---|---|---|---|---|---|---|---|---|---|---|
| J-PARC RCS inj. | 348.3 | 1.4 | 4.15e13 | 2 | 1.9 | 0.6 | -0.48 | 12.5 | 0.07 | 0.23 |
| J-PARC RCS ext. | 348.3 | 4.2 | 4.15e13 | 2 | 1.2 | 0.7 | -0.047 | 12.5 | 0.23 | 0.78 |
| J-PARC MR inj. | 1567.5 | 4.2 | 4.15e13 | 8 | 1.1 | 0.7 | -0.058 | 6.5 | 0.11 | 1.6 |
| J-PARC MR ext. | 1567.5 | 54 | 4.15e13 | 8 | 0.35 | 0.25 | -0.0013 | 6.5 | 0.02 | 1.2 |
| PSR | 90 | 1.85 | 3e13 | 1 | 1.0 | 0.25 | -0.187 | 5 | 1.6 | 3.2 |
| ISIS inj. | 163 | 1.07 | 1.25e13 | 2 | 3.8 | 0.025 | (blank) | 8 | 0.09 | 0.14 |
| AGS inj. | 800 | 3.0 | 1.2e13 | 6 | 0.7 | 0.28 | -0.146 | 5 | 0.004 | 0.06 |

$U_L$ and $U_H$ use the bottom and peak neutralization. PSR is most unstable,
ISIS most stable, the J-PARC rings in between. A debunched beam at 50 GeV in
the MR has a threshold neutralization of about 0.1%, reached in less than
1 ms from gas ionization [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 289-290].

SNS Table VI: e-cloud threshold above 2 nC/m, above 2% neutralization
[wei_ring_design/02_p026-050 p. 33].

### 8.3 RCS versus accumulator, and Fermilab experience

- The RCS is more immune to the e-p instability: none observed at ISIS,
  serious at LANSCE PSR [jparc_tdr/01_ch1_overview_and_contents p. 41-42].
  Tang: e-p is more important in accumulators [tang_ring_design p. 12].
- Recycler: electron cloud in combined-function magnets caused an instability
  [eldred_valishev_rcs p. 6]; electron cloud does not limit the Recycler now;
  scrubbing has lowered the SEY of the stainless pipes; coating is an option;
  e-cloud growth would be too fast for a damper, so generation must be
  suppressed [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 89-90].

### 8.4 Countermeasures and secondary emission yield (SEY)

- TiN coating (about 100 nm) cut the PSR electron flux by more than 100;
  NEG coating; beam scrubbing; clearing electrodes at ±1 kV (SNS BPMs);
  solenoids (factor about 50); a clean beam gap; good vacuum; large aperture
  at high dispersion; large RF voltage; octupoles; feedback
  [wei_ring_design/02_p026-050 p. 38-39].
- SEY data: stainless peak 2.4, TiN 1.7 to 2.0 (Fig. 50)
  [wei_ring_design/02_p026-050 p. 39]; J-PARC MR at 1 keV: stainless chemical
  polish 1.62, electropolish 1.74, electrochemical buffing 1.53, TiN 1.54,
  unprocessed 1.93, titanium 1.67, diamond-like carbon 1.05
  [jparc_tdr/10_sec3.3_mr_components p. 565]; after Ar$^+$ conditioning TiN
  0.82, graphite 0.66 [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 293]; TiN 1 to 2 nm changes SEY from
  6 to 1 on the J-PARC ceramic [jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport p. 479-483]; MI measurement:
  316L stainless about 1.78 falling to 1.41, TiN 1.44 falling to 1.16 with
  scrubbing (figure) [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 90].
- Nagaitsev: whole chamber TiN coated (as at SNS and PEP-II)
  [nagaitsev_lebdev_rcs p. 8]. Eldred and Valishev: TiN or diamond-like
  carbon [eldred_valishev_rcs p. 17].

## 9. Beam loading and Robinson stability

### 9.1 Definitions and criteria

MI and PD2 notation [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 161-163]:

- cavity impedance near resonance $Z_{cav} = R\cos\theta\,e^{i\theta}$,
  $\tan\theta = 2Q\Delta\omega/\omega_0$;
- loaded shunt resistance $R_c = V_g^2/(2P_g)$ ($V_g$ gap voltage, $P_g$
  power dissipated in source and cavity, beam excluded); $i_o = V_g/R_c$;
- image (beam RF) current $i_i$, about 2 times the DC current for a short
  bunch; loading factor $Y = i_i/i_o$; detuning angle
  $\Theta = \arctan(Y\cos\phi_s)$; generator current $i_g = i_o + i_i\sin\phi_s$;
- first Robinson criterion: the RF source dissipation must exceed the power
  given to the beam; it is only a threshold, so MI adds a 70 kW load per
  cavity;
- second Robinson criterion (synchrotron-oscillation stability under heavy
  loading): $Y\sin\Theta\cos\Theta/\cos\phi_s \le 1$; MI value 0.826
  ($\phi_s + \Theta = 80.3°$, near the limit where the bunch rides on the
  crest of $V_g$ and focusing vanishes);
- above transition the cavity is tuned below resonance.

J-PARC RCS notation [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 167-170]:
$I_Te^{-j\phi_L} = -jI_be^{-j\phi_s} + I_ge^{j\phi_g}$;
$\tan\psi = 2Q(f_r - f_{rf})/f_r$; minimum generator current
$I_g = I_0 + I_b\sin\phi_s$, $I_0 = V/R$; detuning $\Delta f\,2Q/f_r = (I_b/I_0)\cos\phi_s$;
cavity dissipation $V^2/2R$, beam power $VI_b\sin\phi_s/2$; Robinson condition
without feedback printed as $Y < 2\cos\phi_b/\sin2\phi_z$ (subscripts
ambiguous as printed); with RF feedback, $Y \sim 1$ is recommended.

Tang: cavities are detuned positively below transition and negatively above;
instability when the beam-loading power equals the generator power; the
threshold is raised by an order of magnitude with feedforward and RF feedback
[tang_ring_design p. 12]. PD2: below transition the cavities are detuned
above resonance [protondriver2_2002/03_ch05_technical_systems p. 57].

Transient beam loading: the voltage step from a passing bunch is
$\Delta V \propto N\,dq\,R/Q$, so a low $R/Q$ cavity reduces it
[protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 171-172],
[protondriver2_2002/06_ch17-21_mi_magnets_systems p. 194-196].

### 9.2 Numbers

| machine | RF system | loading | Robinson / result | origin |
|---|---|---|---|---|
| Booster (0.8 to 8 GeV, 474.2 m, 20 Hz) | 22 cavities, 1.2 MV total, $R_{sh}$ 50 k$\Omega$ per cavity (BAR deck), Q about 500, 44.7 MHz | induced voltage about 2 times needed at maximum voltage, about 30 times at cycle end; 342 V per bunch passage, 35 kV per cavity, detuning angle 50° | "Stable" (Tan BD7879 Eq. 13); paraphasing (two cavity groups at about 180°) gives small net voltage | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 66-67], [bar_rf_booster_tunnel p. 5, 16] |
| PD2 RCS (0.6 to 8 GeV, 474.2 m, 15 Hz) at 5 ms | 20 cavities, $V_c$ = 50 kV each, $R_{sh}$ = 33.8 k$\Omega$ | $i_i \approx 4.5$ A (would give 152 kV on resonance); $\phi_s$ = 14.7°, $\Theta$ = 34.7° | second criterion 0.347; 0.37 at 23 ms ($\phi_s$ = 29.8°); second harmonic lowers peak beam power 1.42 to 1.06 MW | [protondriver2_2002/03_ch05_technical_systems p. 55, 57] |
| Nagaitsev RCS (2 to 8 GeV, 553.2 m, 10 Hz) | 16 cavities h = 98 (1.6 MV max), 10 cavities h = 196 (0.7 MV), 100 k$\Omega$ each | induced voltage 2.6 times needed at 1.2 MV; up to about 50 times at end (60 kV) | harmonic phasing within about 5° | [nagaitsev_lebdev_rcs p. 12-13] |
| J-PARC RCS (0.4 to 3 GeV, 348.3 m, 25 Hz) | 11 MA cavities, Q about 2, 450 kV, 1.4 k$\Omega$ per cavity, 14 to 15.4 k$\Omega$ per ring | $Y$ = 0.62 to 6.09 (maximum at extraction); fundamental beam current 11 to 21 A; implied total R about 17.6 k$\Omega$ | feedforward per harmonic | [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 167-170], [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 587-592], [jparc_tdr/13_ch10b_parameter_list p. 756-757] |
| J-PARC MR (3 to 50 GeV) | MA cavities Q 10 to 20; 1.8 k$\Omega$ per cavity; 10.8 or 11 k$\Omega$ per ring | $Y = I_B/I_0 < 1$ | transient loading at H = 9, 10, 11; 20% more feedforward current | [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 278-279], [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 587], [jparc_tdr/13] |
| MI (8 to 120 GeV, 3319.4 m) | beam RF current $i_b$ = 4.5 A | $\phi_s + \Theta$ = 80.3° | 0.826; 70 kW extra load; low R/Q option 25 $\Omega$ | [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 161-163, 171-172] |
| BAR (0.8 GeV fixed, 485.49 m) | 4 cavities, 0.2 MV | 526 V per bunch, 43.18 kV per cavity, detuning 59° | blank in table; "Need beam loading compensation" | [bar_rf_booster_tunnel p. 16] |

Notes: the J-PARC MR per-ring "Robinson impedance" of 10.8 k$\Omega$ does not
equal 7 x 1.8 = 12.6 k$\Omega$ [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 587];
the J-PARC parameter list gives 14 k$\Omega$ (RCS table 10.2.7) and 15 k$\Omega$
(Table 13) for the RCS [jparc_tdr/13_ch10b_parameter_list p. 756, 777].

### 9.3 Design statements

- PD2: fast feedback around each cavity is "absolutely necessary" for the
  modified MI system; lowering $R_s$ through $Z_0$ rather than $Q$ reduces the
  transient voltage (which scales with $R/Q$) by 4 times; with the old system
  $V_b \approx 84\,\omega\,\Delta q\,R_s/Q$ = 140 kV against 110 kV available
  ($\theta = 52°$, beam loss); the new one gives 35 kV, $\theta$ = 13°
  [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 194-196].
- J-PARC RCS: heavy beam loading mostly at injection and extraction where
  the accelerating voltage is small; beam-current feedforward planned per
  Fourier component [jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge p. 156, 168-170]; with Q about 2 the
  cavities need feedforward at many harmonics [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 589-592].
- Tang: ferrite cavities with heavy beam loading (ISIS lowers the Q at
  injection); 6 to 7 low-level RF loops [tang_ring_design p. 21].
- Booster today: PLL damps dipole synchrotron oscillations
  [booster_rookie_book/01_p001-046 p. 33]; beam loading requires paraphasing
  and strong feedback [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 66-67].

Cavity counts, lengths and RF voltage for a 20 Hz ramp are in
`rf_acceleration_and_ramp.md`.

## 10. Dampers, feedback and inductive inserts

- Booster: any beam above 4e12 requires the dampers; pickups at Long 17;
  longitudinal coupled-bunch dampers use the RF cavities as kickers;
  transverse dampers have their own kickers; no bunch-to-bunch damper;
  coupled-bunch modes 1, 48, 49, 50 [booster_rookie_book/01_p001-046 p. 37-39];
  a quadrupole (bunch-length) damper is needed after transition
  [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 72-74]. The H and V transverse dampers occupy period 9/10
  [bar_rf_booster_tunnel p. 9].
- Bunch-by-bunch damper with gain $g$ adds $\mathrm{Im}(\Delta\nu_{n\mu}) = -g|I_n(\chi)|^2$
  (PIP-II Eq. 2.15); it can reduce growth rates several times
  [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 80].
- Nagaitsev: bunch-by-bunch damper for the lowest sideband (about 150 turns);
  chromaticity for intra-bunch modes above 50 MHz [nagaitsev_lebdev_rcs p. 10].
- Eldred and Valishev: instabilities handled by chromaticity and
  bunch-by-bunch dampers [eldred_valishev_rcs p. 17].
- PD2: octupoles and/or a mode damper for the resistive-wall mode
  [protondriver2_2002/02_ch04_beam_dynamics p. 49]; active longitudinal damper
  modules for the MI: 50 $\Omega$ cavity, 10 kW, 1 kV, 100 kHz to 250 MHz
  [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 194-196].
- J-PARC MR: transverse resistive wall needs ordinary active feedback
  [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 233]; MR beam damper table: 1 MHz to a few 10 MHz
  [jparc_tdr/13_ch10b_parameter_list p. 787].
- SNS: slow feedback for resistive-wall orbit drift; fast feedback for
  e-cloud and coupled-bunch modes [wei_ring_design/02_p026-050 p. 34];
  coupled-bunch: fast feedback and Landau damping [wei_ring_design/02_p026-050 p. 33].
- Tang: large momentum spread helps Landau damping; dampers
  [tang_ring_design p. 11].
- Inductive inserts (ferrite) to cancel space-charge impedance:
  - CERN accumulator needs inductive $Z/n$ = 70 $\Omega$ with real part
    $\le 1\ \Omega$ [wei_ring_design/02_p026-050 p. 32];
  - PSR: about 4 µH of ferrite; a self-bunching instability near 72 MHz from
    a TM01 resonance at 84 MHz with Q 4 to 5, cured by heating the ferrite to
    130 °C [protondriver2_2002/03_ch05_technical_systems p. 59-61];
  - Booster: two inserts (about 10 µH) gave no improvement and no 73 MHz
    signal up to 4.6e12; 6 to 8 more planned [protondriver2_2002/03_ch05_technical_systems p. 59-61],
    [protondriver2_2002/06_ch17-21_mi_magnets_systems p. 231-232];
  - PD2: "attractive but less crucial"; capture simulated with space charge
    only [protondriver2_2002/02_ch04_beam_dynamics p. 50-51].

## Consequences for the Booster replacement

Requirements from `master_prompt.txt`, with what this topic implies.

1. Circumference 474.2 m. Same as PD2, so PD2 numbers transfer with only the
   intensity and injection energy scaled (PD2: 2.5e13 at 0.6 GeV, 15 Hz;
   here 6.5e12 or more at 0.8 GeV, 20 Hz). $f_0$ = 532 to 629 kHz; the lowest
   resistive-wall sideband is at $(1 - [\nu])f_0$, a few hundred kHz. Note
   (not in source): with 6.5e12 the beam current at injection is 0.55 A,
   3.6 times less than PD2's 2.0 A, so PD2's thresholds expressed in current
   have that much more margin, and growth rates are that much slower at equal
   impedance.
2. Peak dipole field below 1.4 T. Sets $\rho \ge 21.2$ m
   (Note (not in source): $29.65/1.4 = 21.2$ m), hence $B_{AC} \le 0.58$ T.
   Eddy heating and the Nagaitsev impedance-heating product scale as
   $B_{AC}^2 \propto 1/\rho^2$ (Section 7). Using longer, weaker dipoles lowers
   both, at the cost of space.
3. Stable MAD-X Twiss. No direct instability content. Chromaticity
   correction should allow running at negative chromaticity below transition
   (Nagaitsev: $\xi$ = -10 to -20 from a natural -25
   [nagaitsev_lebdev_rcs p. 5]); do not plan to zero it at injection. Two or
   more sextupole families with enough strength to set any value between
   natural and zero.
4. Minimum spacing between components. Leave space for: a transverse
   bunch-by-bunch damper kicker and pickup (needed in all studies, Section 6),
   RF-shielded bellows and ports, smooth tapers between chamber shapes, and
   for the longitudinal damper (in the Booster done through the RF cavities)
   [nagaitsev_lebdev_rcs p. 8], [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 604],
   [booster_rookie_book/01_p001-046 p. 37-39]. The sources do not give
   lengths for these.
5. 0.8 to 8 GeV. At injection $|\eta| \approx 0.29$ for any lattice; the
   transverse microwave and resistive-wall modes are worst there; chromaticity
   gives only a small head-tail phase ($\chi \approx 0.5$ in PD2), so a damper
   is needed. At 8 GeV $|\eta|$ depends on $\gamma_t$ (Conventions table);
   longitudinal thresholds scale with it.
6. No transition crossing. Avoids the negative-mass instability above
   transition, microwave growth after transition, the 250 kV induced voltage
   and the doubling of longitudinal emittance seen in the Booster, the
   Q-jump and phase-jump systems, and the sextupole polarity flip
   (Sections 3.3, 5.2). Two choices:
   - real $\gamma_t$ just above 9.53: $|\eta|$ at 8 GeV is 0.001 to 0.003
     for $\gamma_t$ = 10 to 11; Keil-Schnell and negative-mass thresholds then
     fall to about 9 to 24 $\Omega$ (PD2 scaling, Section 2.3) and the bunch
     must be long in energy spread; any inductive impedance below transition
     then drives negative-mass instability (J-PARC MR, $|\eta|$ = 0.0013
     needed 10 eVs). PD2 chose $\gamma_t$ = 13.82 ($\eta$ = -0.0058 at 8 GeV)
     and found a 50 $\Omega$ limit;
   - $\alpha_c \le 0$ (imaginary $\gamma_t$): $|\eta| \ge 0.011$ at 8 GeV,
     about 2 times PD2. This gives the largest longitudinal margin at
     extraction, and larger $|\eta|$ also raises the e-p threshold ($U \propto 1/|\eta|$)
     and the chromatic head-tail damping term.
   The sources do not discuss how the choice affects bunch rotation or
   transfer to the Recycler.
7. RF real estate for 20 Hz. Beam loading at the Booster intensity is
   already strong (induced voltage 2 to 30 times needed); RF feedback and
   feedforward are needed; cavity HOMs must be damped (two-gap mode); at
   20 Hz the HOM sweep time is shortest early in the cycle and longest near
   extraction, so late-cycle coupled-bunch modes need damping
   (Section 4 note). Keep RF cavities in dispersion-free straights
   (PD2 optics choice, see `rf_acceleration_and_ramp.md`).
8. Injection straight at least 8 m. The foil and stripped electrons are the
   main electron source in an accumulator (stripped electrons carry twice the
   H$^-$ current) [wei_ring_design/02_p026-050 p. 35]; Nagaitsev sends the two
   1.1 MeV electrons per H$^-$ (about 90 W) to an electron dump that must keep
   secondary electrons away from the beam [nagaitsev_lebdev_rcs p. 18], and
   coats the chamber with TiN [nagaitsev_lebdev_rcs p. 8]. Injection kickers and their terminations add
   transverse impedance (SNS: kickers dominate the budget); use low-impedance
   terminations [wei_ring_design/02_p026-050 p. 32].
9. Fits the 10 ft tunnel with aisle space. A beam pipe in the dipoles
   (recommended by Eldred and Valishev above PIP-II intensity) and the damper
   and RF hardware need space; magnets in vacuum (present Booster) are compact
   but have 10 to 70 times more impedance than a stainless pipe
   (Section 1.4). The sources do not give transverse sizes of dampers.
10. Minimize peak beta. Directly helps: transverse thresholds scale as
    $1/\langle\beta_\perp\rangle$ (Sacherer) and growth rates as $\bar\beta$
    (resistive wall, head-tail, e-p $U \propto \beta_r$); a smaller beam
    allows a smaller chamber, but resistive-wall impedance scales as $b^{-3}$,
    so the chamber should not be reduced as fast as the beam. Eldred and
    Valishev's figure of merit $\max\beta/\rho^2 \le 0.012$ m$^{-1}$ ties peak
    beta to eddy heating [eldred_valishev_rcs p. 16-17]. Nagaitsev: large
    arc betas would grow the pipe and the heating, and would move transition
    into range [nagaitsev_lebdev_rcs p. 3].

Chamber decision, summarised (Note (not in source), drawn from Sections 1.4,
6 and 7): at 20 Hz a thin stainless or Inconel chamber in the dipoles has a
heating of order 50 to 110 W/m (forced cooling) if kept as thin and small as
Nagaitsev's, and a resistive-wall coupled-bunch growth time near 0.5 ms at
injection (damper needed). Laminated magnets without a pipe have about 6 times
more transverse impedance and the large longitudinal resistive impedance that
caused the Booster's transition problems; a ring below transition removes the
transition part of that problem but not the transverse coupled-bunch one.
A ceramic chamber with external stripes (J-PARC) is the third option;
Nagaitsev argues against a ceramic with a thin internal layer.

## Open points and gaps in the references

- No source computes instability thresholds for a 0.8 to 8 GeV, 474.2 m,
  20 Hz ring with 6.5e12 or more protons. PD2 (15 Hz, 0.6 GeV, 2.5e13) is the
  closest; its numbers need scaling.
- No source gives a complete impedance budget (kickers, BPMs, bellows,
  collimators, RF cavities) for a Fermilab RCS; the only full budget is SNS
  (an accumulator) [wei_ring_design/02_p026-050 p. 31].
- Effect of a very small $|\eta|$ at 8 GeV (real $\gamma_t$ just above 9.53)
  on longitudinal stability, bunch rotation and Recycler transfer is not
  studied for a Fermilab ring; only the J-PARC MR (imaginary $\gamma_t$, 50 GeV)
  treats this regime.
- Which chamber to use at 20 Hz is not settled: Nagaitsev (10 Hz) uses thin
  316LN and argues against thin-layer ceramics; J-PARC (25 Hz) uses ceramic
  with external stripes; PD2 Chapter 4 assumes Inconel in the magnets while
  Chapter 5 chooses canned magnets; Eldred and Valishev (15 Hz) use Inconel
  718 with a heating figure of merit. None evaluates 20 Hz with a 1.4 T limit.
- Laminated-magnet impedance: theory and measurement disagree (measured D
  larger than F) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 70]; Nagaitsev's laminated curve uses
  $\mu$ = 500, which he says is not justified above 10 MHz [nagaitsev_lebdev_rcs p. 9].
- Electron cloud: no build-up simulation for a Fermilab RCS; the J-PARC $U$
  table and PSR data are the only quantitative guides.
- Damper specifications (bandwidth, kick strength, length) for a new ring are
  not given; the Booster damper is described only operationally.
- Robinson analysis for a 20 Hz ring with modern cavities is not given; PD2
  (15 Hz) and the BAR deck are the nearest.
- Transverse mode coupling (TMCI) is mentioned only as a threshold below
  which single-bunch growth is negligible [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 80]; no threshold
  number is given.
- Intrabeam scattering is negligible for SNS [wei_ring_design/02_p026-050 p. 40];
  no source treats it for an RCS.
- Discrepancies found in the sources:
  - Keil-Schnell written with average current and $B_f$ (Wei), peak current
    (PD2, MI) and rms spread with a $2\pi$ factor (Tang); numerical factors differ.
  - Wei's $Z_\perp^{sc}$ lacks a length factor; Tang's Panofsky-Wenzel form
    lacks the $2/b^2$ factor.
  - PD2 Eq. 4.8 denominator printed $F_x^{wall}$, probably $F_\parallel^{wall}$.
  - PSR e-p growth printed as 75 ms; 75 µs is meant.
  - SNS injection kicker "lowest tune at 200 Hz", probably 200 kHz.
  - TiN thickness: 1 to 2 nm (J-PARC TDR), "2-nm" (Wei, for J-PARC), about
    100 nm (Wei, PSR and SNS), 1.5 µm and 0.1 to 0.2 µm test samples (J-PARC).
  - Booster induced voltage near transition: about 250 kV (PIP-II CDR) versus
    200 kV deceleration (Eldred and Valishev).
  - J-PARC MR Robinson impedance per ring 10.8 k$\Omega$ versus 7 x 1.8 =
    12.6 k$\Omega$; J-PARC RCS ring impedance 14 versus 15 k$\Omega$ in two
    tables.
  - J-PARC RCS Robinson condition printed with ambiguous subscripts.
  - MI vertical tune printed 24.415 in the coupled-bunch calculation, 25.415
    elsewhere.
