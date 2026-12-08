---
topic: instabilities_and_impedance
scope: Collective instabilities and impedance (longitudinal and transverse thresholds, resistive wall, laminated magnets without beam pipe, negative-mass instability, electron cloud, dampers, beam loading and Robinson stability) and what they imply for chamber and lattice choices.
sources: [wei_ring_design/01_p001-028, wei_ring_design/02_p026-050, protondriver2_2002/01_ch01-03_layout_optics, protondriver2_2002/02_ch04_beam_dynamics, protondriver2_2002/03_ch05_technical_systems, protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump, protondriver2_2002/06_ch17-21_mi_magnets_systems, pip2_cdr/02_sec2.2-2.3_transport_booster_modifications, pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems, jparc_tdr/01_ch1_overview_and_contents, jparc_tdr/03_sec2.2.4-2.2.5a_rcs_rf_space_charge, jparc_tdr/05_sec2.3.1-2.3.2_mr_optics, jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities, jparc_tdr/09_sec3.2.3-3.2.6_rcs_vacuum_instrumentation_transport, jparc_tdr/10_sec3.3_mr_components, jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout, jparc_tdr/13_ch10b_parameter_list, nagaitsev_lebdev_rcs, eldred_valishev_rcs, tang_ring_design, booster_rookie_book/01_p001-046, booster_rookie_book/02_p047-086, bar_rf_booster_tunnel, main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking, main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities, main_injector_1994/04_ch3.1a_magnets, main_injector_1994/05_ch3.1b_magnets, main_injector_1994/07_ch3.2-3.3_vacuum_power_supplies, main_injector_1994/08_ch3.4-3.5_rf_extraction, main_injector_1994/09_ch3.6_instrumentation]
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
- dampers, feedback and inductive inserts;
- coherent and incoherent tune shifts from image fields (summary only) and
  slow emittance growth from intrabeam and beam-gas scattering (Section 11).

The Fermilab Main Injector Technical Design Handbook (1994/1995, "MI 1994"
below) adds a complete impedance budget for a Fermilab ring with a metal
chamber in the magnets (space charge, resistive wall, BPMs, bellows, vacuum
valves, laminated Lambertson septa, RF cavity modes), microwave thresholds in
both planes, coupled-bunch growth times, and a damper sizing formula. Its
injection point (8.9 GeV/c momentum, 8.0 GeV kinetic, $\gamma = 9.53$) is the
extraction point of the Booster replacement, so its 8.9 GeV numbers apply
directly to the beam a new Booster delivers.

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
  [nagaitsev_lebdev_rcs p. 13]. MI 1994 writes $\eta = \gamma_t^{-2} - \gamma^{-2}$
  with $\gamma_t = 21.8$, the same sign as this page
  [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 130].
  MI 1994 labels its injection energy "8.9 GeV"; it is the momentum
  8.9 GeV/c (kinetic 8.0 GeV)
  [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 8-9]. This
  page keeps the source label "8.9 GeV" when quoting MI 1994.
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
| Fermilab Main Injector, 1994 design (MI 1994) | 8 GeV (8.9 GeV/c) to 120 or 150 GeV | 3319.419 m (7 x Booster) | < 1.5 s (120 GeV), 2.4 s (150 GeV) | 21.8 (crosses); $\eta = -0.0089$ at injection (Note below) | 498 bunches x 6e10 = 3e13, h = 588 (53 MHz) | [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9], [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 116, 130] |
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

Note (not in source): MI 1994 at injection (8.9 GeV/c, $\gamma = 9.53$,
$\gamma_t = 21.8$) has $\eta = 1/21.8^2 - 1/9.526^2 = 0.00210 - 0.01102 = -0.0089$,
$E_{total} = 8.938$ GeV, $f_0 = 0.9945c/3319.4\ \text{m} = 89.8$ kHz,
$R = 528.3$ m. Its $|\eta|$ at 8 GeV lies between the $\gamma_t = 15.17$ and
$\alpha_c = 0$ rows of the table above, so its 8.9 GeV thresholds are a
direct reference for the extraction end of the Booster replacement once the
current and ring size are scaled.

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
21. MI 1994 gives the only full impedance budget for a Fermilab ring with a
    metal (316L, 1.5 mm) chamber in the magnets. At 8.9 GeV/c the
    longitudinal microwave limit is $|Z_\parallel/n| < 36.9\ \Omega$ and the
    sum of all components is about 10 to 13 $\Omega$, dominated by space charge
    ($-j12.3\ \Omega$); resistive wall, bellows (0.25 to 0.5 $\Omega$),
    valves (resonances to about 3 $\Omega$) and BPMs ($j0.095\ \Omega$) are
    small [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 117, 123-124, 130-133].
22. The same budget at 8.9 GeV/c: transverse $|Z_\perp| < 500$ M$\Omega$/m at
    0.81 GHz, narrowband $R_\perp/Q < 71.6$ M$\Omega$/m; laminated Lambertson
    septa exposed to the beam (25.8 m) add a transverse
    $(1+j)26.8/\sqrt n$ M$\Omega$/m, more than the whole 3.3 km beam pipe at the
    lowest sideband (-35 versus -27.8 M$\Omega$/m)
    [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 122-123, 127-128, 133].
    Exposed laminations are the largest low-frequency transverse source even
    when they are a small fraction of the ring.
23. MI 1994 resistive-wall coupled-bunch growth at 8.9 GeV/c: 0.35 ms at zero
    chromaticity, 2 ms at $\xi = -20$; the Main Ring was stable at
    $2\times10^{13}$ with any one of damper on, $\xi$ = -30 to -40, or octupoles
    on [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 123].
    Damper gain needed 470 V/mm [main_injector_1994/09_ch3.6_instrumentation p. 360].
24. Damper sizing: 1/e damping time $N_D \approx 2/(G\sqrt{\beta_k\beta_d}\sin\Delta\psi)$
    turns, $G$ the kick angle per unit displacement; put kicker and pickup at
    high beta about 90 degrees apart; for injection errors damp faster than
    decoherence, $N \approx 1/(\xi\,\Delta p/p)$ turns (100 turns for $\xi = 10$,
    $\Delta p/p = 10^{-3}$) [main_injector_1994/09_ch3.6_instrumentation p. 359-360].
25. Cavity HOMs: with 18 reused Main Ring 53 MHz cavities, longitudinal
    coupled-bunch growth times are 2.1 ms (223 MHz mode, 111 k$\Omega$ per
    cavity) to about 90 ms; passive HOM dampers cut the 128 MHz mode 25 times
    and the 223 MHz mode about 10 times; a short-batch instability depends on
    $R/Q$, not $R$, so passive dampers do not help and active feedback is needed
    [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 119-120].
26. Intrabeam and beam-gas scattering are slow: MI 1994 at 8.9 GeV/c, 6e10 per
    bunch: IBS longitudinal growth time 45 s, transverse damping times 7800 s
    and 6300 s; beam-gas 1% emittance growth in 44 s at $10^{-8}$ Torr
    [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 114-115].
    Note (not in source): both are 1000 times slower than a 25 ms
    acceleration ramp; no source computes IBS at 0.8 GeV.
27. A longitudinal emittance that is too small is an instability risk:
    MI 1994 requires about 0.2 eVs at transition against negative-mass
    instability, while the Booster delivered 0.06 eVs (bucket area limited to
    about 0.08 eVs early in its cycle)
    [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 113-114].
    A Booster replacement that does not cross transition does not need
    controlled blow-up for itself, but the downstream ring sets its own
    longitudinal emittance requirement (`extraction_and_downstream_requirements.md`).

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
| MI 1994 (8.9 GeV/c, elliptical pipe 5.08 x 12.3 cm modelled as rectangular, round beam $a$ = 2.7 mm for 20$\pi$ mm mrad 95% normalized) | $-j12.3\ \Omega$ | $-j317$ (x), $-j303$ (y) M$\Omega$/m | [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 117] |

The two MI values at injection differ (about 7 $\Omega$ in PD2 Chapter 14,
12.3 $\Omega$ in MI 1994); the sources do not reconcile them (different beam
size and pipe assumptions are possible; PD2 does not state its beam radius
on the extracted page). MI 1994: the longitudinal space-charge impedance is
below the microwave threshold except near transition, where the budget goes
to zero (no Landau damping from revolution-frequency spread) but the growth
rate also goes to zero; transverse space-charge impedance does not cause
microwave instability because the tune spread always gives Landau damping
[main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 117].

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

MI 1994 resistive-wall impedance from exact solutions for a circular pipe
($b$ = 2.39 cm) and a rectangular pipe (4.78 cm high, 12.0 cm wide, 1.5 mm
wall), resistivity 74 µ$\Omega$ cm (316L stainless), as a function of the
revolution harmonic $n$; $n_c = 0.922$ is where the skin depth equals the
wall thickness (thin-wall regime below, thick-wall above) (Table 2.9-6)
[main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 122, 126]:

| pipe | quantity | $n < n_c$ (thin wall) | $n > n_c$ (thick wall) |
|---|---|---|---|
| circular | $Z_\parallel/n$ | $10.9/n\ \Omega$ | $(1+j)\,11.3/\sqrt n\ \Omega$ |
| circular | $Z_\perp$ | $20.3/n$ M$\Omega$/m | $(1+j)\,21.1/\sqrt n$ M$\Omega$/m |
| rectangular | $Z_\parallel/n$ | $10.8/n\ \Omega$ | $(1+j)\,11.2/\sqrt n\ \Omega$ |
| rectangular | $Z_{\perp x}$ | $8.24/n$ M$\Omega$/m | $(1+j)\,8.55/\sqrt n$ M$\Omega$/m |
| rectangular | $Z_{\perp y}$ | $16.7/n$ M$\Omega$/m | $(1+j)\,17.3/\sqrt n$ M$\Omega$/m |

$Z_{\perp y}$ of the flat pipe is not much below the circular one; $Z_{\perp x}$
is about half of $Z_{\perp y}$. The text calls the low-frequency impedance
"proportional to $\sqrt\omega$ and therefore sharply peaked at the origin";
the table shows $1/\sqrt n$ and $1/n$, so "$\sqrt\omega$" should be read as
$1/\sqrt\omega$ (flagged on the source page)
[main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 122].

Note (not in source): check of the thick-wall circular entry with Wei Eq. 37:
$\delta_s(\omega_0) = \sqrt{2\rho/(\mu_0\omega_0)} = \sqrt{2\times7.4\times10^{-7}/(4\pi\times10^{-7}\times2\pi\times89.8\times10^3)} = 1.45$ mm;
$R Z_0\delta_s/b^3 = 528.3\times377\times1.45\times10^{-3}/0.0239^3 = 21.1$ M$\Omega$/m,
as printed. At the lowest sideband ($n = 0.6 < n_c$) the rectangular vertical
thin-wall entry gives $16.7/0.6 = 27.8$ M$\Omega$/m, the value MI 1994 uses
for the coupled-bunch growth (Section 6).

Resistivity conflict: MI 1994 gives 74 µ$\Omega$ cm $= 7.4\times10^{-7}\ \Omega$m
for the MI stainless pipe; PD2 Chapter 14 prints $7.4\times10^{-6}\ \Omega$m
for the same ring [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 150].
Note (not in source): the MI 1994 value agrees with the 73 µ$\Omega$ cm that
Eldred and Valishev give for 316LN; the PD2 value is probably a factor 10
misprint.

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

Laminated septum magnets exposed to the beam (MI 1994 Lambertsons)
[main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 127-129]:

- Concern: low-frequency impedance from bare laminations. Model: annular
  laminations 0.953 mm thick, inner radius $b$ = 2.54 cm, outer radius
  $d$ = 5.08 cm; the image current flows radially out in one lamination,
  crosses over and flows back in the next, confined to one skin depth;
  impedance = resistance along this path. Lamination resistivity
  20 µ$\Omega$ cm, relative permeability $\mu$ = 100; 25.8 m of Lambertsons
  in the ring.
- Results (Eqs. 2.9-3 to 2.9-5), $n$ the revolution harmonic:
  $$\frac{Z_\parallel}{n} = (1+j)\frac{16.4}{n}\ \mathrm{M\Omega},\qquad Z_\perp = \frac{2c}{b^2}\frac{Z_\parallel}{\omega},\qquad Z_\perp = (1+j)\frac{26.8}{\sqrt n}\ \mathrm{M\Omega/m}.$$
  The printed exponents are mutually inconsistent: with the middle relation,
  $Z_\perp \propto Z_\parallel/n$, so a $1/\sqrt n$ transverse law implies
  $Z_\parallel/n \propto 1/\sqrt n$, not $1/n$ (flagged on the source page;
  the "M$\Omega$" unit of $Z_\parallel/n$ is also as printed). The transverse
  form is the one used in the growth-rate estimate: at $n = 0.6$,
  $26.8/\sqrt{0.6} = 34.6$, the "-35 M$\Omega$/m" of Section 6 (Note (not in
  source): arithmetic mine).
- Aperture sensitivity: 10% larger $b$ lowers $Z_\parallel$ by 10% and
  $Z_\perp$ by 25%.
- Higher frequencies: the gap between laminations treated as a radial
  waveguide (gap $\varepsilon$ = 6, $\sigma$ = 0.01 S/m; lamination
  $\sigma = 0.5\times10^7$ S/m, gap 0.02859 mm). Fig. 2.9-3 (read from figure,
  approx.): Re $Z_\parallel/n$ above 2 $\Omega$ near zero frequency, about
  0.7 $\Omega$ at 0.15 GHz, about 0.75 $\Omega$ at 0.45 GHz, about 0.1 $\Omega$
  from 1.2 to 2 GHz. Fig. 2.9-4: Re $Z_\perp$ above 2 M$\Omega$/m near zero,
  about 1.2 M$\Omega$/m at 0.4 GHz, about 0.15 M$\Omega$/m at 1.5 to 2 GHz.
- At the lowest betatron sideband (54 kHz) the 25.8 m of Lambertsons give
  -35 M$\Omega$/m against -27.8 M$\Omega$/m for the entire 3319 m beam pipe
  (Section 6).

Note (not in source): per metre, the Lambertsons give about 35/25.8 = 1.4
M$\Omega$/m$^2$ at 54 kHz, the pipe about 27.8/3319 = 0.0084 M$\Omega$/m$^2$,
a ratio of about 160. For the Booster replacement this means that any
laminated element whose steel the beam sees (septa, Lambertsons, the present
Booster gradient magnets) must be counted in the transverse budget even if it
is short. MI 1994 does not discuss shielding the Lambertson laminations.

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

MI 1994 component impedances (3319.4 m ring, 316L elliptical chamber
5.08 x 12.3 cm in the magnets)
[main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 116-130]:

- BPMs (208): four striplines cut out of the elliptical pipe, two on top and
  two on the bottom, 40 mm apart centre to centre, each about 1 cm wide,
  40 cm long, 50 $\Omega$, downstream end shorted. Total, low-frequency
  limit: $Z_\parallel/n = j0.095\ \Omega$, $Z_{\perp y} = j5.15$ k$\Omega$/m,
  $Z_{\perp x} = j2.66$ k$\Omega$/m; small because the striplines are narrow
  (p. 123-124).
- Bellows (516): 10 to 17 convolutions over one inch, 1.28 cm deep, modelled
  as a circular pipe of radius 2.67 cm (TBCI). Each bellows as two resonators
  (Eq. 2.9-1)
  $$Z_\parallel(\omega) = \frac{R_s}{1 + jQ(\omega/\omega_r - \omega_r/\omega)},$$
  $R_s$ = 40 $\Omega$, $Q$ = 5.3, $\omega_r/2\pi$ = 4 GHz and $R_s$ = 120
  $\Omega$, $Q$ = 4.3, $\omega_r/2\pi$ = 8.5 GHz. Ring total: $R_s/n$ = 0.47
  $\Omega$ ($R_s/Q$ = 3.9 k$\Omega$) at 4 GHz and 0.658 $\Omega$ (14.4
  k$\Omega$) at 8.5 GHz. Transverse (Eq. 2.9-2)
  $Z_\perp(\omega) = (1/\omega)\,R_\perp\omega_r/(1 + jQ(\omega/\omega_r - \omega_r/\omega))$
  (the "1 +" is not legible in the scan; form taken by analogy with Eq.
  2.9-1), $R_\perp$ = 1.5 k$\Omega$/m, $Q$ = 5.3, 8 GHz; ring total
  $R_\perp/n$ = 8.74 k$\Omega$/m, $R_\perp/Q$ = 146 k$\Omega$/m. The
  resonances (widths 0.75 and 2.0 GHz) are wider than the bunch spectrum
  (rms spread 0.13 GHz at 8.9 GeV, 0.23 GHz at 150 GeV), so the bellows are
  treated as broadband. The bellows will be shielded (RF fingers), which
  roughly halves their contribution (p. 124-125, 130). The shielded bellows
  hardware (316L convolutes, 3 1/4 in long, sliding insert with stainless
  spring fingers) is in [main_injector_1994/07_ch3.2-3.3_vacuum_power_supplies p. 257].
- Vacuum valves (30), two shapes modelled with MAFIA, with and without
  pillbox cavities beside the gate; pipe as a 5.12 x 12.3 cm ellipse,
  74 µ$\Omega$ cm. Modes per valve (Table 2.9-7) (p. 125-127):

| valve | plane | frequency (GHz) | impedance per valve | $Q$ |
|---|---|---|---|---|
| with pillbox | $Z_\parallel$ | 1.511 | 76 k$\Omega$ | 2090 |
| with pillbox | $Z_\parallel$ | 2.460 | 117 k$\Omega$ | 3800 |
| with pillbox | $Z_{\perp x}$ | 1.52 | 1.7 M$\Omega$/m | 3000 |
| with pillbox | $Z_{\perp x}$ | 3.11 | 0.071 M$\Omega$/m | 4000 |
| with pillbox | $Z_{\perp xy}$ (y in Table 2.9-8) | 1.928 | 0.47 M$\Omega$/m | 1980 |
| with pillbox | $Z_{\perp xy}$ | 3.154 | 0.21 M$\Omega$/m | 3810 |
| without pillbox | $Z_\parallel$ | 1.30 | 52 k$\Omega$ | 1600 |
| without pillbox | $Z_\parallel$ | 2.85 | 13.4 k$\Omega$ | 2700 |
| without pillbox | $Z_{\perp x}$ | 2.95 | 0.422 M$\Omega$/m | 2500 |
| without pillbox | $Z_{\perp xy}$ | 3.10 | 0.032 M$\Omega$/m | 2500 |

  Net for 30 valves (Table 2.9-8): with pillbox $|Z_\parallel/n|$ = 135 and
  129 $\Omega$ at the two modes ($R_\parallel/Q$ = 1090 and 924 $\Omega$),
  $|Z_{\perp x}/n|$ = 3.0 and 0.06 k$\Omega$/m ($R/Q$ = 17 and 0.53
  "k$\Omega$" as printed), $|Z_{\perp y}/n|$ = 0.650 and 0.178 k$\Omega$/m
  ($R/Q$ = 7.2 and 1.6); without pillbox 108 and 12.6 $\Omega$ ($R_\parallel/Q$
  = 975 and 150 $\Omega$), x 0.387 k$\Omega$/m (5.04), y 0.028 k$\Omega$/m
  (0.384). These are narrow resonances above the beam spectrum, so they are
  compared with the narrowband limits ($R_\parallel/Q$, $R_\perp/Q$ of
  Section 2.5) and pass. Coupled-bunch growth times from valve modes are all
  above 100 ms except 62 ms for the quadrupole mode of the 2.46 GHz mode.
  The page says $R_\parallel/Q \le 26.7\ \Omega$; Table 2.9-9 gives 26.7
  k$\Omega$; the valve values of order 1 k$\Omega$ only pass against
  k$\Omega$, so "$\Omega$" on p. 127 is likely a misprint (source page note).
- Sector valves in the hardware chapter are RF-shielded gate valves with
  round-to-elliptical transitions; pump ports have slotted screens that pass
  the image current [main_injector_1994/07_ch3.2-3.3_vacuum_power_supplies p. 250-251].
- RF cavities: Section 4 (longitudinal HOMs) and Section 5.5 (transverse).
- Lambertson septa: Section 1.4.

MI 1994 impedance spectra against the microwave limit (Figs. 2.9-5, 2.9-6,
read from figure, approx.) [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 130-132]:

| contribution | 8.9 GeV/c | 150 GeV |
|---|---|---|
| limit $|Z_\parallel/n|$ | about 37 $\Omega$ (flat) | about 6.6 $\Omega$ |
| space charge | about 12 $\Omega$, flat; dominates | small |
| resistive wall | about 3 $\Omega$ at 1 MHz falling to 0.02 $\Omega$ at 100 GHz | same shape, dominates below 0.3 GHz |
| vacuum valves | about 0.1 $\Omega$ with resonances to 2 to 3 $\Omega$ at 1.5 and 2.5 GHz | largest contributor |
| bellows (unshielded) | about 0.25 $\Omega$, peaks 0.4 $\Omega$ at 4 GHz and 0.5 $\Omega$ at 9 GHz | same |
| total | about 10 to 13 $\Omega$ | about 3 $\Omega$ at 1 MHz, 0.25 $\Omega$ at 0.3 GHz, spikes to 3 $\Omega$ |

Both totals are below the limits; the source concludes the impedance is
within budget.

Comparison of ring impedances:

| machine | chamber in magnets | $Z_\parallel/n$ broadband | Re $Z_\perp$ (resistive, low frequency) | origin |
|---|---|---|---|---|
| Booster (0.8 to 8 GeV, 474.2 m, 20 Hz) | none (laminations) | Re $Z_\parallel$ about 35 k$\Omega$ at 200 MHz (i.e. about 0.1 $\Omega$ per harmonic at $n$ = 380) | about 13 to 14.5 M$\Omega$/m | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 71, 79] |
| PD2 (0.6 to 8 GeV, 474.2 m, 15 Hz) | Inconel (Ch. 4) or canned magnets (Ch. 5) | 2 $\Omega$ (estimate) | 0.07 (y), 0.14 (x) M$\Omega$/m at $f_0$; $-0.088$ M$\Omega$/m at $\nu^c\omega_0$ | [protondriver2_2002/02_ch04_beam_dynamics p. 48, 49, 51] |
| Nagaitsev RCS (2 to 8 GeV, 553.2 m, 10 Hz) | 316LN, 22 mm radius, 0.7 mm | not given | about 0.25 $\Omega$/cm$^2$ at 1 MHz (figure) | [nagaitsev_lebdev_rcs p. 9] |
| SNS (1 GeV, 248 m, 60 Hz) | metal, ceramic kickers | about $j8\ \Omega$ without space charge and extraction kicker, about $j58\ \Omega$ with the kicker (sum of Table V, see note) | resistive wall 8.5 k$\Omega$/m, kicker 33 k$\Omega$/m | [wei_ring_design/02_p026-050 p. 31] |
| MI (8 to 120 GeV, 3319.4 m) | stainless | $\lesssim 1\ \Omega$ | $-18.9$ M$\Omega$/m at $\nu^c\omega_0$ | [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 150-151] |
| MI 1994 (8 to 150 GeV, 3319.4 m) | 316L, 1.5 mm, 5.08 x 12.3 cm elliptical | about 10 to 13 $\Omega$ total at 8.9 GeV/c including space charge 12.3 $\Omega$; without space charge below about 3 $\Omega$ (figure) | -27.8 M$\Omega$/m (pipe) plus -35 M$\Omega$/m (Lambertsons) at 54 kHz | [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 122-123, 130-131] |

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

### 2.5 MI 1994 microwave budget: broadband and narrowband, both planes

Parameters (Table 2.9-1): 6e10 per bunch, 498 bunches, 3e13 total;
longitudinal emittance 0.1 eVs at 8.9 GeV/c and 0.25 eVs at 150 GeV;
transverse 20$\pi$ mm mrad (95% normalized); RF voltage 400 kV at both
energies; rms bunch length 1.24 ns (8.9 GeV/c) and 0.69 ns (150 GeV); Main
Ring comparison 3e10 x 1008 [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 116, 124].

Longitudinal broadband, Gaussian momentum distribution (Eq. 2.9-6)
[main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 130]:

$$\left|\frac{Z_\parallel}{n}\right| = \frac{2\pi|\eta|(E/e)\beta^2}{I_p}\left(\frac{\sigma_p}{p}\right)^2,$$

$E$ beam energy (total energy is not stated on the page; the Note below
confirms it), $I_p$ peak bunch current, $\sigma_p/p$ rms momentum spread.
Note (not in source): this is Tang's rms form (Section 2.1). It agrees with
the FWHM form of Wei/PD2 within about 13%: with $(\Delta E/E)_{FWHM} = 2.355\beta^2\sigma_p/p$,
the FWHM form gives $5.55|\eta|E\beta^2(\sigma_p/p)^2/(eI_p)$ against $2\pi = 6.28$ here.

Longitudinal narrowband (resonance narrower than the bunch spectrum)
(Eq. 2.9-7) [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 130]:

$$\frac{R_\parallel}{Q} \le \frac{4|\eta|\beta^2(E/e)}{I_b}\left(\frac{\sigma_p}{p}\right)^2,$$

$R_\parallel$ shunt impedance of the high-$Q$ resonator, $I_b$ average bunch
current (one bunch).

Transverse broadband (Eq. 2.9-8) [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 133]:

$$|Z_\perp| \le 4\sqrt{2\pi}\,\frac{E\,\nu_\beta\,\beta\gamma}{eRI_p}\left|(n - \nu_\beta)\eta - \xi\right|,$$

$\nu_\beta$ betatron tune, $R$ mean radius, $\xi$ chromaticity, $n$ harmonic.
The text says the formula is written in terms of $I_p$ and $\sigma_p/p$, but
$\sigma_p/p$ does not appear in the printed equation. It applies only for
$n > 2\pi/(\omega_0\sigma_\tau)$ ($\sigma_\tau$ rms bunch length); except near
transition $|(n-\nu_\beta)\eta| > |\xi|$ and the chromaticity is neglected,
so the budget is evaluated at $n = 2\pi/(\omega_0\sigma_\tau)$, i.e. at
$f = 1/\sigma_\tau$. Unlike the longitudinal budget, the transverse budget
stays finite at transition because of $\xi$; transverse microwave growth
usually does not occur at transition.

Transverse narrowband (Eq. 2.9-9):

$$\frac{R_\perp}{Q} \le \frac{8\sqrt2\,\beta\gamma\,E\,\nu_\beta|\eta|}{e\pi RI_b}\left(\frac{\sigma_p}{p}\right).$$

Budget (Table 2.9-9) [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 133]:

| quantity | 8.9 GeV/c | 150 GeV |
|---|---|---|
| $|Z_\parallel/n|$ | 36.9 $\Omega$ | 6.6 $\Omega$ |
| $R_\parallel/Q$ | 85.4 $\Omega$ (as printed) | 26.7 k$\Omega$ |
| $|Z_\perp/n|$ | 0.055 M$\Omega$/m | 0.63 M$\Omega$/m |
| $|Z_\perp|$ | 500 M$\Omega$/m | 10.1 G$\Omega$/m |
| at frequency | 0.81 GHz | 1.44 GHz |
| $R_\perp/Q$ | 71.6 M$\Omega$/m | 1450 M$\Omega$/m |

The $|Z_\perp/n|$ budget applies only above the microwave frequency where
the wavelength is below the rms bunch length, so $|Z_\perp|$ is the relevant
number. The text says the longitudinal budgets are most restrictive at
150 GeV (smallest $\sigma_p/p$), except near transition.

Note (not in source): consistency checks at 8.9 GeV/c with
$E = 8.938$ GeV, $\beta^2 = 0.989$, $\beta\gamma = 9.48$, $|\eta| = 0.0089$,
$f_0 = 89.8$ kHz, $R = 528.3$ m, $\nu = 25.4$, Gaussian bunch of 6e10 with
$\sigma_\tau$ = 1.24 ns:

- $I_p = Ne/(\sqrt{2\pi}\sigma_\tau) = 9.61\times10^{-9}/3.11\times10^{-9} = 3.09$ A;
  $I_b = Nef_0 = 8.63\times10^{-4}$ A.
- Eq. 2.9-6 with 36.9 $\Omega$ requires $\sigma_p/p = 4.8\times10^{-4}$, i.e.
  $\sigma_E = 4.2$ MeV; $6\pi\sigma_E\sigma_\tau = 0.099$ eVs, consistent with
  the 0.1 eVs of Table 2.9-1. So $E$ is the total energy.
- Eq. 2.9-7 with these numbers gives $R_\parallel/Q \le 84$ k$\Omega$, not
  85.4 $\Omega$. The table entry is therefore probably 85.4 k$\Omega$; that
  also makes 150 GeV (26.7 k$\Omega$) the more restrictive energy, as the text
  says. The source page flags the 85.4 $\Omega$ entry as inconsistent with
  the text.
- Eq. 2.9-8 at $n = 1/(f_0\sigma_\tau) = 8981$: $(n-\nu)|\eta| = 79.9$;
  $4\sqrt{2\pi}E\nu\beta\gamma/(eRI_p) = 1.32\times10^{10}\ \Omega$/m; the
  product is $1.06\times10^{12}\ \Omega$/m, 2000 times the table. Multiplying
  by $\sigma_p/p = 4.8\times10^{-4}$ gives 507 M$\Omega$/m, matching the table
  (500 M$\Omega$/m; 500/8981 = 0.056 M$\Omega$/m per harmonic, matching 0.055).
  So the printed Eq. 2.9-8 lacks a factor $\sigma_p/p$, as the text implies.
  With that factor it differs from Wei's Eq. 39 / PD2 Eq. 4.7 (Section 5.1)
  by about a factor $\gamma$: Wei/PD2 give
  $4\times2.355\,\beta E\nu(\sigma_p/p)|S|/(eRI_p)$, MI 1994
  $4\sqrt{2\pi}\,\beta\gamma E\nu(\sigma_p/p)|S|/(eRI_p)$. The sources do not
  resolve this; the PD2/Wei form is the more conservative by $\gamma$
  (9.5 at 8 GeV, 1.85 at 0.8 GeV).
- Eq. 2.9-9 gives 72.8 M$\Omega$/m, matching the table (71.6).

Note (not in source): scaling the MI 1994 8.9 GeV/c longitudinal limit to the
Booster replacement at extraction. Eq. 2.9-6 scales as
$|\eta|(\sigma_p/p)^2/I_p$. For the same bunch (6e10, 0.1 eVs, 1.24 ns) the
only lattice-dependent factor is $|\eta|$: 36.9 $\Omega$ $\times$ 0.0058/0.0089
= 24 $\Omega$ for $\gamma_t$ = 13.82, $\times$ 0.0028/0.0089 = 12 $\Omega$ for
$\gamma_t$ = 11, $\times$ 0.0010/0.0089 = 4 $\Omega$ for $\gamma_t$ = 10, and
46 $\Omega$ for $\alpha_c = 0$. A 474.2 m ring with 84 bunches at 6.5e12 has
7.7e10 per bunch, close to the MI 1994 bunch, but the bunch length at
extraction from the Booster is not set here (`rf_acceleration_and_ramp.md`).
In $Z/n$, a ring 7 times smaller has $n$ 7 times smaller at the same
frequency. A lumped component (a valve, a kicker) with the same $Z$ therefore
gives a 7 times larger $Z/n$, while a distributed impedance proportional to
length (resistive wall) gives about the same $Z/n$ because the ring is also
7 times shorter; space-charge $Z/n$ (Section 1.2) does not depend on the ring
length.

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
- MI 1994 ($\gamma_t$ = 21.8, crossed early in the ramp)
  [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 89-95, 113-114]:
  - Main Ring experience: bunches above about 0.2 eVs are diluted and lose
    some beam at transition, from the nonlinear longitudinal motion and the
    large momentum spread during about 10 ms around transition.
  - Simulation of a 0.2 eVs bunch: single particle, 0.206 eVs after
    transition with the 280 GeV/c/s ramp and 0.23 eVs with the 240 GeV/c/s
    ramp (about 167 GeV/c/s at transition); with 6e10 per bunch and a 5
    $\Omega$ broadband $Z_\parallel/n$, 0.213 eVs (fast) and 0.221 eVs
    (normal). The model is simple; the numbers are not quantitative
    predictions, and real performance is likely worse.
  - The dominant effect is not single-particle nonlinearity but the shape
    mismatch from the discontinuity of longitudinal focusing: RF focusing
    keeps its sign through transition, the space-charge term changes sign.
    More RF voltage after transition cannot compensate at the intensities of
    interest.
  - For emittances below 0.2 eVs the intensity limit is most likely the
    negative-mass instability just after transition; the emittance must be
    raised reproducibly to about 0.2 eVs before transition (then 10 to 15%
    dilution through transition). The Booster delivered about 0.06 eVs
    (1994), its bucket area early in the cycle is limited to about 0.08 eVs,
    and its fast cycle leaves little room for controlled blow-up after its
    own transition. Best simple blow-up method found: inject with a phase
    error about equal to the bunch half-width; filamentation of a
    mismatched bunch hardly lowers the peak current; a second harmonic works
    better but is expensive.
  - Cures kept as options: a $\gamma_t$ jump of about one unit in about 1 ms
    (one tenth of the nonlinear time), matched with groups of three focusing
    quadrupoles 180 degrees apart in betatron phase, or unmatched "similar to
    that in the Booster"; it does not fully remove the space-charge focusing
    discontinuity. Or focus-free second-harmonic RF, which flattens the
    waveform peak, makes the image-charge discontinuity symmetric about
    transition, and suits large emittances.
  - At transition the longitudinal microwave budget goes to zero (Section
    2.5) while the transverse one stays finite through $\xi$.
  - RF consequences in the hardware chapter: $\Delta p/p$ (95% half width)
    grows from ±0.2% at injection to about ±0.8% near transition, a phase
    jump is needed, and feedback may be needed to cross reliably
    [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303, 312].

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
- MI 1994 (18 reused Main Ring 53 MHz cavities, h = 588): HOM impedances
  measured by stretched wire. Growth times from standard perturbation
  theory, no Landau damping, about half of the coupled-bunch modes unstable
  for each HOM, all 18 cavities assumed to have identical HOM frequencies
  (worst case). Longitudinal growth is fastest at 150 GeV: MI 498 bunches of
  6e10; Main Ring 1008 of 3e10, 0.25 eVs (Table 2.9-4)
  [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 119-120]:

| mode frequency (MHz) | $Z_\parallel$ per cavity (k$\Omega$) | dipole, MI (ms) | dipole, MR (ms) | quadrupole, MI (ms) | quadrupole, MR (ms) |
|---|---|---|---|---|---|
| 71.0 | 10.0 | 20.2 | 50.9 | 293 | 483 |
| 100.0 | 2.5 | 65.5 | 177 | 461 | 797 |
| 128.0 | 6.3 | 24.2 | 71.6 | 98.7 | 182 |
| 223.0 | 111.0 | 2.1 | 10.3 | 2.1 | 5.5 |
| 600.0 | 277.0 | 9.1 | 32.7 | 3.5 | 20.8 |
| 850.0 | 49.0 | 91.5 | 350 | 45 | 241 |

  - The 128 MHz mode limited Main Ring performance; a passive damper cut
    its shunt impedance by a factor of 25 to 6.3 k$\Omega$ (the text prints
    "k$\Omega$/m"). A new passive damper lowers the 223 MHz mode to about 10
    k$\Omega$ (growth rate about 10 times lower) and further damps 128 MHz.
    The cavity drawing shows a 128 and 225 MHz mode damper at one end and a
    128 MHz damper at the other [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 307].
  - Short-batch coupled-bunch instability (seen in the Main Ring for about
    11 consecutive bunches at 3e10, relevant to coalescing): it depends on
    $R/Q$, not on $R$, so passive dampers do not help; at 6e10 there could
    be substantial difficulty; active feedback is likely needed.
  - Note (not in source): MI 1994 bunches are 6e10, close to the 7.7e10 per
    bunch of a Booster replacement with 6.5e12 in 84 bunches, but the MI
    growth times are for a 3319 m ring at 150 GeV and do not scale directly;
    they show that one strong HOM (here 111 k$\Omega$ at 223 MHz) can give a
    growth time of a few ms, shorter than a 25 ms ramp, while the other modes
    give tens of ms. With the RCS frequency sweep (PD2 Eq. 4.10 above) such a
    mode is crossed rather than sat on, except near the end of the ramp.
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
MI 1994 instead evaluates the transverse limit at $f = 1/\sigma_\tau$ (0.81
GHz at 8.9 GeV/c) and finds 500 M$\Omega$/m (Section 2.5). Note (not in
source): the two MI limits differ by about two orders of magnitude because they are evaluated at
different frequencies with different formulas (PD2 at the lowest valid
harmonic with Eq. 4.7, MI 1994 at the bunch-length frequency with Eq. 2.9-8,
which also carries an extra factor of about $\gamma$, see the Note in
Section 2.5).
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
- MI 1994 chromaticity, two statements in tension: the impedance section
  treats a negative injection chromaticity as a cure (0 to -20 lengthens
  the resistive-wall growth time from 0.35 to 2 ms; Main Ring stable with
  $\xi$ = -30 to -40) [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 123];
  the magnet chapter requires a corrected chromaticity of +10 in each plane
  through the entire ramp, with natural chromaticity -33.65 (H) and -32.87 (V)
  and effective "natural" values of -77 (H, 150 GeV) and -55 (V, near 20 GeV)
  once dipole saturation and beam-pipe eddy currents are included
  [main_injector_1994/05_ch3.1b_magnets p. 200]. Note (not in source): the MI
  is below transition at injection ($\eta < 0$), where by the rule above a
  positive chromaticity drives the rigid head-tail mode; the source does not
  reconcile the two sections. The sextupole system must in any case span the
  whole range from natural to positive values.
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
- MI 1994 measurement [main_injector_1994/04_ch3.1a_magnets p. 153, 157-158]:
  eddy currents in the stainless dipole beam pipe give dipole, sextupole and
  decapole terms (symmetry allows only these); the dipole term only needs
  more current, the sextupole (as from infinite parallel plates) is
  significant but correctable, decapole and higher are negligible.
  Measured for three ramp rates and two alloys, agreeing with calculation
  within 10%. At 15000 A/s (Fig. 3.1-10, read from figure, approx.) the
  sextupole signal is about 0.024e-4 V s at the end of the ramp without a
  pipe (geometric), plateaus at about 0.11e-4 to 0.13e-4 with 316L and
  0.08e-4 to 0.09e-4 with 330 stainless; the extra signal is proportional to
  $dB/dt$ and smaller for 330 because of its higher resistivity. 316L was
  chosen anyway for cost, availability and compatibility with other vacuum
  parts. The eddy sextupole dominates the dipole field harmonics at
  transition and is corrected by the chromaticity sextupoles.
  Note (not in source): the eddy part above the geometric line is about
  0.10e-4 (316L) and 0.065e-4 (330), ratio 0.65; this is the same trade as in
  Section 7, where higher resistivity lowers eddy effects but raises the
  resistive-wall impedance as $\sqrt\rho$ (thick wall) or $\rho$ (thin wall).

### 5.5 Transverse coupled-bunch modes from RF cavity HOMs

MI 1994, 8.9 GeV/c, transverse cavity impedances from URMEL, same
perturbation approach as Section 4 (Table 2.9-5)
[main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 121]:

| mode frequency (MHz) | $Z_\perp$ per cavity (M$\Omega$/m) | dipole, MI (ms) | dipole, MR (ms) | quadrupole, MI (ms) | quadrupole, MR (ms) |
|---|---|---|---|---|---|
| 398 | 3.3 | 4.0 | 6.8 | 4.2 | 6.6 |
| 454 | 1.9 | 8.1 | 13 | 8.0 | 13.4 |
| 566 | 0.75 | 25.0 | 42 | 26 | 42 |
| 1270 | 1.7 | 25 | 41 | 25 | 48 |
| 1290 | 2.4 | 18.0 | 30 | 18.1 | 29.9 |

MI growth times are about half those of the Main Ring; the Main Ring showed
no transverse coupled-bunch modes from cavity HOMs.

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
| MI 1994 (8.9 GeV/c, 3319.4 m), $\nu_y$ = 25.4, 498 x 6e10 | 316L, 1.5 mm, 4.78 x 12.0 cm rectangular model; plus 25.8 m of laminated Lambertsons | -27.8 M$\Omega$/m (pipe) and -35 M$\Omega$/m (Lambertsons) at $-0.6\,\omega_0$ (54 kHz), mode $s = -26$ | 0.35 ms at $\xi = 0$; 2 ms at $\xi = -20$ | no problem expected: damper (470 V/mm needed), negative chromaticity and octupoles all available; Main Ring stable at 1.5e13 with growth computed as 0.65 ms (-98 M$\Omega$/m) even with damper off, $\xi = 0$, no octupoles | [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 122-123], [main_injector_1994/09_ch3.6_instrumentation p. 360] |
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

Note (not in source): MI 1994's 0.35 ms follows from PD2 Eq. 4.9 with $F = 1$:
$I = 3\times10^{13}\times1.602\times10^{-19}\times89.8$ kHz $= 0.432$ A,
$E_0 = 8.938$ GeV, $\nu = 25.4$, Re $Z_\perp$ = 27.8 + 35 = 62.8 M$\Omega$/m:
rate $= 0.432\times3\times10^8/(4\pi\times25.4\times8.938\times10^9)\times62.8\times10^6 = 2850$ s$^{-1}$,
0.351 ms. So the MI 1994 growth time includes the Lambertsons, which supply
more than half of the impedance. MI 1994 states the frequency as
$0.6\,\omega_0/2\pi = 54$ kHz, which uses $f_0 = 90.3$ kHz from the 150 GeV
revolution period (89.8 kHz at 8.9 GeV/c).

Note (not in source): the MI 1994 rectangular-pipe impedance transferred to
the Booster replacement. Its entries are for 3319.4 m of 316L pipe, 4.78 cm
full height, 1.5 mm wall, as functions of the MI harmonic $n$ ($f = n\times89.8$ kHz).
At the lowest sideband of the Booster replacement at injection,
$f = 0.66\times532$ kHz $= 351$ kHz, the skin depth in 316L is 0.73 mm,
below the 1.5 mm wall, so the thick-wall column applies, at the MI-equivalent
$n = 351/89.8 = 3.9$: Re $Z_{\perp y} = 17.3/\sqrt{3.9} = 8.75$ M$\Omega$/m
for 3319.4 m. Scaled by length to 474.2 m: $8.75\times474.2/3319.4 = 1.25$
M$\Omega$/m. With 881 s$^{-1}$ per M$\Omega$/m from the note above (6.5e12,
0.8 GeV, $\nu = 7$), about 1100 s$^{-1}$, 0.9 ms, for a whole ring in this
pipe, before any laminated septa, kickers or dampers. A 1.5 mm stainless wall
at 20 Hz would heat about twice as much as Nagaitsev's 0.7 mm (Section 7,
heating $\propto d$).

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
| MI 1994 (8 to 150 GeV, 3319.4 m) | 18 Main Ring 53 MHz cavities, h = 588; 150 kV per cavity at injection (tuner sparking limit), 240 kV at transition, 4.0 MV with one cavity off; 112 kW per cavity at 240 GeV/s | transient beam loading of 6e10 per bunch needs about 1.25 A at the gap, 15 A from the power amplifier through the 12:1 cavity step-up; new 200 kW amplifier gives about 21 A (40% margin for tube ageing) | transient compensation: beam signal with one-turn delay drives the amplifier (feedforward); no Robinson analysis | [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303, 306] |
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
- MI 1994 low-level RF: derivative phase feedback damps coherent synchrotron
  oscillations; cavities split into two counter-phased groups (A and B) for
  very low net voltage [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 312].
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
- Transverse damper sizing, MI 1994 [main_injector_1994/09_ch3.6_instrumentation p. 358-360]:
  - 1/e damping time in turns (from Chao, Morton and Rees, PEP Note-281):
    $$N_D \approx \frac{2}{G\sqrt{\beta_k\beta_d}\,\sin\Delta\psi},$$
    $\beta_k, \beta_d$ beta functions at kicker and detector (m),
    $\Delta\psi$ betatron phase advance from detector to kicker, $G = x'/x$
    the kick angle per unit displacement (mrad/mm, i.e. rad/m).
  - Example: 500 V per mm of beam position on 48 in (1.22 m) plates with a
    2 in gap gives 24 turns at 8.9 GeV/c injection. Critical damping is out
    of reach; since the oscillation is not always sampled at its peak,
    better than 2 turns is hard; 2 turns would need 5 kV/mm and about 50 kV
    peak deflection voltage.
  - For injection errors it is enough to damp before the phase space
    dilutes: $N \approx 1/\Delta\nu$, $\Delta\nu = \xi\,\Delta p/p$; 100
    turns for $\xi = 10$, $\Delta p/p = 0.001$.
  - Main Ring dampers: horizontal and vertical slow dampers of 2 MHz
    bandwidth, a vertical bunch-by-bunch damper of 200 MHz bandwidth, gains
    500 to 1000 V/mm. The MI impedance estimate needs 470 V/mm for the
    resistive-wall instability.
  - Electronics: the digital filter scheme designed for the Booster (8 bit
    A/D, 8K dual-port memory, difference of two memory locations to a 10 bit
    D/A: one zero in the z domain plus a variable delay). The one-turn
    difference is a notch filter that removes all revolution harmonics (the
    closed-orbit offset) and passes betatron lines at $nf_{rev} \pm m\nu$.
    Two interleaved cards form a modal (not bunch-by-bunch) damper. Noise
    and revolution harmonics limit the gain; gain must be limited to avoid
    amplifier saturation.
  - Note (not in source): the source's 24 turns imply
    $\sqrt{\beta_k\beta_d}\sin\Delta\psi \approx 62$ m (electric kick
    $500\times1.22/0.0508/8.9\times10^9 = 1.35\times10^{-6}$ rad/mm). The same
    plates and gain in the Booster replacement: at 0.8 GeV ($pc$ = 1.463 GeV,
    $\beta$ = 0.842) $G = 12\,008/(1.463\times10^9\times0.842) = 9.7\times10^{-3}$
    rad/m, at 8 GeV $1.35\times10^{-3}$ rad/m. With
    $\sqrt{\beta_k\beta_d}\sin\Delta\psi$ = 15 m, $N_D$ = 14 turns at
    injection and 99 turns at extraction. The resistive-wall growth times
    estimated in Section 6 (0.5 to 0.9 ms, about 280 to 500 turns at
    injection) are slower than 14 turns, so such a damper has margin at
    injection; at fixed voltage gain $N_D$ grows as $p$ during the ramp,
    while the growth rate falls as $1/E$ (Eq. 4.9), so the margin stays of
    the same order. Damping time scales as
    $1/\sqrt{\beta_k\beta_d}$, a reason to place the damper where beta is
    large even in a low-beta lattice.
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

## 11. Image-field tune shifts and slow emittance growth (MI 1994)

Space charge in general (Laslett formulas, working points, values for the
Booster) is in `space_charge_apertures_and_beam_parameters.md`. This section
keeps only the MI 1994 breakdown into image terms, which depends on the
chamber and the magnet laminations, and the slow growth mechanisms.

Coherent and incoherent tune shifts at 8.9 GeV/c, design intensity (6e10
per bunch, 498 bunches) and 20$\pi$ mm mrad, elliptical pipe (Table 2.9-3)
[main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 117-119]:

| contribution | vertical coherent | vertical incoherent | horizontal coherent | horizontal incoherent |
|---|---|---|---|---|
| electric field (images on the chamber) | -0.180 | -0.0595 | -0.0010 | +0.0572 |
| DC magnetic field (images in the magnet laminations; DC beam current penetrates the chamber) | -0.0111 | -0.0111 | +0.0107 | +0.0107 |
| longitudinal AC magnetic field (images in the chamber wall; bunched current does not penetrate) | +0.143 | +0.0474 | +0.0008 | -0.0045 |
| betatron AC magnetic | +0.0231 | | +0.013 | |
| direct space charge | | -0.0630 | | -0.0630 |
| total | -0.0245 | -0.0862 | +0.0216 | -0.0407 |

Coherent shifts below 0.025 in magnitude are judged harmless. The incoherent
vertical shift -0.086 is large, but the Main Ring calculation gave -0.095
(V) and 0.085 (H, printed positive), so it is not expected to be a problem.
Note (not in source): in this flat chamber (5.08 cm high, 12.3 cm wide) the
vertical incoherent electric image term (-0.0595) is about as large as the
direct term (-0.0630) and has the same sign, while the horizontal one has the
opposite sign; image terms are thus not a small correction for a flat
chamber. A 474.2 m ring at 0.8 GeV has a much larger direct term; see the
neighbour page.

Slow emittance growth [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 113-115]:

- Intrabeam scattering at MI injection (8.9 GeV/c, 6e10 per bunch, 0.15
  eVs, 20$\pi$ mm mrad), growth time defined by
  $1/\tau = (1/\sigma)(d\sigma/dt)$ with $\sigma$ the rms beam size in the
  plane considered: longitudinal 45 s; transverse damped, with damping times
  7800 s (H) and 6300 s (V).
- Beam-gas scattering: an average pressure of about $1\times10^{-8}$ Torr
  gives 1% emittance growth in 44 s for a 20$\pi$ mm mrad beam. (The vacuum
  chapter specifies an MI average pressure below $2\times10^{-8}$ Torr
  [main_injector_1994/07_ch3.2-3.3_vacuum_power_supplies p. 258].)
- Transfer dilution budget into the MI: 1$\pi$ mm mrad from lattice errors
  plus 2$\pi$ mm mrad operational, for 20$\pi$ beams.
- The smallest final emittance comes from programmed dilution to avoid
  instabilities that have no other cure, not from removing all dilution;
  instability problems are simpler with a larger longitudinal emittance.

Note (not in source): the 20 Hz cycle has 25 ms of acceleration, 1800 times
shorter than the 45 s MI longitudinal IBS time. The references give no IBS
calculation at 0.8 GeV or for the bunch density of a 474.2 m ring, so this is
an argument by margin only.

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
   natural and zero. MI 1994 shows how large the effective natural
   chromaticity can become once eddy-current and saturation sextupoles are
   included (-33 natural, -55 to -77 effective)
   [main_injector_1994/05_ch3.1b_magnets p. 200]; at 20 Hz the eddy sextupole
   of a metal chamber, $\propto \dot B$, should be included in the
   sextupole strength budget (Section 5.4).
4. Minimum spacing between components. Leave space for: a transverse
   bunch-by-bunch damper kicker and pickup (needed in all studies, Section 6),
   RF-shielded bellows and ports, smooth tapers between chamber shapes, and
   for the longitudinal damper (in the Booster done through the RF cavities)
   [nagaitsev_lebdev_rcs p. 8], [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 604],
   [booster_rookie_book/01_p001-046 p. 37-39]. Lengths from MI 1994: damper
   kicker plates 48 in (1.22 m) [main_injector_1994/09_ch3.6_instrumentation p. 359];
   stripline BPMs 40 cm, which can sit inside the quadrupole bore so they
   need no separate slot [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 123],
   [main_injector_1994/09_ch3.6_instrumentation p. 342]; shielded bellows
   3 1/4 in convolute [main_injector_1994/07_ch3.2-3.3_vacuum_power_supplies p. 257].
   MI 1994 also counted 516 bellows and 30 valves in 3319 m (Note (not in
   source): about one bellows per 6.4 m) and found them minor in the
   impedance budget once shielded. Other damper and taper lengths are not
   given.
5. 0.8 to 8 GeV. At injection $|\eta| \approx 0.29$ for any lattice; the
   transverse microwave and resistive-wall modes are worst there; chromaticity
   gives only a small head-tail phase ($\chi \approx 0.5$ in PD2), so a damper
   is needed. At 8 GeV $|\eta|$ depends on $\gamma_t$ (Conventions table);
   longitudinal thresholds scale with it. The MI 1994 8.9 GeV/c budget
   (36.9 $\Omega$ at $\eta = -0.0089$ with 6e10 bunches of 0.1 eVs,
   Section 2.5) is the closest Fermilab reference for the extraction end;
   scaled by $|\eta|$ it becomes about 4 $\Omega$ for $\gamma_t$ = 10 and
   46 $\Omega$ for $\alpha_c = 0$ (Note (not in source), Section 2.5).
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
   (Section 4 note). MI 1994 HOM data: one strong cavity mode (223 MHz,
   111 k$\Omega$ per cavity, 18 cavities) gave a 2.1 ms growth time before a
   passive damper; transverse HOMs gave 4 to 25 ms (Sections 4, 5.5).
   Transient beam loading for 6e10 per bunch needed about 1.25 A at each
   gap and a one-turn-delay feedforward (Section 9.2). Keep RF cavities in dispersion-free straights
   (PD2 optics choice, see `rf_acceleration_and_ramp.md`).
8. Injection straight at least 8 m. The foil and stripped electrons are the
   main electron source in an accumulator (stripped electrons carry twice the
   H$^-$ current) [wei_ring_design/02_p026-050 p. 35]; Nagaitsev sends the two
   1.1 MeV electrons per H$^-$ (about 90 W) to an electron dump that must keep
   secondary electrons away from the beam [nagaitsev_lebdev_rcs p. 18], and
   coats the chamber with TiN [nagaitsev_lebdev_rcs p. 8]. Injection kickers and their terminations add
   transverse impedance (SNS: kickers dominate the budget); use low-impedance
   terminations [wei_ring_design/02_p026-050 p. 32]. Septa: if the
   injection or extraction septa are laminated and seen by the beam, MI 1994
   shows that 25.8 m of Lambertsons can exceed the transverse resistive-wall
   impedance of the whole ring (Section 1.4).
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
    into range [nagaitsev_lebdev_rcs p. 3]. The exception is the damper:
    its damping time scales as $1/\sqrt{\beta_k\beta_d}$ (MI 1994,
    Section 10), so the kicker and pickup want locally large beta and about
    90 degrees of phase between them.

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
  collimators, RF cavities) for a Fermilab RCS. Full budgets exist for SNS
  (an accumulator) [wei_ring_design/02_p026-050 p. 31] and for the Main
  Injector at 8.9 GeV/c (MI 1994: space charge, resistive wall, BPMs,
  bellows, valves, Lambertsons, RF cavities; no kickers or collimators)
  [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 116-133].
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
- Damper specifications for a new RCS are not given. MI 1994 gives a sizing
  formula, a required gain (470 V/mm for the MI), plate length (48 in) and
  Main Ring bandwidths (2 MHz slow, 200 MHz bunch-by-bunch); the Booster
  damper is described only operationally.
- Robinson analysis for a 20 Hz ring with modern cavities is not given; PD2
  (15 Hz) and the BAR deck are the nearest.
- Transverse mode coupling (TMCI) is mentioned only as a threshold below
  which single-bunch growth is negligible [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 80]; no threshold
  number is given.
- Intrabeam scattering is negligible for SNS [wei_ring_design/02_p026-050 p. 40];
  MI 1994 gives 45 s (longitudinal) at 8.9 GeV/c
  [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 114];
  no source treats it at 0.8 GeV or for an RCS.
- Electron cloud, Robinson stability, kicker impedance and collimator
  impedance are not treated in MI 1994.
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
    elsewhere (PD2); MI 1994 uses 25.4.
  - MI $\gamma_t$: 21.8 in MI 1994, 21.6 in PD2 Chapter 14; the MI 1994
    coalescing simulation header uses $\eta = 2.3643\times10^{-3}$ at 150
    GeV, implying $\gamma_t \approx 20.4$.
  - MI stainless resistivity: 74 µ$\Omega$ cm (MI 1994) versus
    $7.4\times10^{-6}\ \Omega$m (PD2 Chapter 14), a factor 10.
  - MI space-charge $Z_\parallel/n$ at injection: 12.3 $\Omega$ (MI 1994)
    versus about 7 $\Omega$ (PD2 Chapter 14 figure); microwave limit at
    injection 36.9 $\Omega$ (MI 1994) versus about 45 $\Omega$ (PD2 figure),
    for different bunch parameters.
  - MI 1994 Table 2.9-9 $R_\parallel/Q$ = 85.4 $\Omega$ at 8.9 GeV/c;
    Eq. 2.9-7 gives about 84 k$\Omega$ (Section 2.5), so k$\Omega$ is
    probably meant; p. 127 gives the 150 GeV limit as 26.7 $\Omega$, the table
    as 26.7 k$\Omega$.
  - MI 1994 Eq. 2.9-8 (transverse broadband) lacks the factor $\sigma_p/p$
    the text mentions; with it the table is reproduced, and the formula then
    carries a factor of about $\gamma$ more than Wei/PD2.
  - MI 1994 Lambertson Eqs. 2.9-3 ($1/n$) and 2.9-5 ($1/\sqrt n$) are
    inconsistent with Eq. 2.9-4; Eq. 2.9-2 (bellows, transverse) is partly
    illegible.
  - MI 1994 resistive-wall text says "proportional to $\sqrt\omega$ ...
    peaked at the origin"; the table and physics give $1/\sqrt\omega$.
  - MI 1994 chromaticity: impedance section relies on negative injection
    chromaticity (-20, Main Ring -30 to -40); magnet chapter requires +10
    through the whole ramp.
  - MI 1994 vacuum pressure: about $10^{-8}$ Torr (beam-gas estimate) versus
    below $2\times10^{-8}$ Torr (vacuum chapter).
