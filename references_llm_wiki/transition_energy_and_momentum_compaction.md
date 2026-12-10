---
topic: transition_energy_and_momentum_compaction
scope: Momentum compaction, transition gamma and slip factor (definitions, formulas, sign conventions); what happens at transition crossing and what it costs (measured and simulated); the gamma-t jump; numerical conditions for a 0.8 to 8 GeV, 474.2 m ring not to cross transition.
sources: [alpha_c_tutorial, protondriver2_2002/01_ch01-03_layout_optics, protondriver2_2002/02_ch04_beam_dynamics, protondriver2_2002/03_ch05_technical_systems, protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump, pip2_cdr/01_ch1-2.1_goals_linac, pip2_cdr/02_sec2.2-2.3_transport_booster_modifications, pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems, booster_rookie_book/01_p001-046, booster_rookie_book/02_p047-086, booster_1973/01_p001-053, booster_1973/02_p054-097, wei_ring_design/01_p001-028, wei_ring_design/02_p026-050, tang_ring_design, teng_transition_design, trbojevic_transition_design, gupta_transition_design, jparc_tdr/01_ch1_overview_and_contents, jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction, jparc_tdr/05_sec2.3.1-2.3.2_mr_optics, jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities, jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout, jparc_tdr/12_ch10a_parameter_list, jparc_tdr/13_ch10b_parameter_list, eldred_valishev_rcs, padidar_lattice_optimization, chou_rcs, nagaitsev_lebdev_rcs, bar_rf_booster_tunnel, booster_simplified_madx, main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking, main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities, main_injector_1994/04_ch3.1a_magnets, main_injector_1994/05_ch3.1b_magnets, main_injector_1994/08_ch3.4-3.5_rf_extraction, main_injector_1994/12_appendix_lattice_files, eldred_shiltsev_sc, syphers_eldred_rcs_design]
updated: 2026-12-10
---

# Transition energy and momentum compaction

## What this page covers

The physics of the momentum compaction factor $\alpha_c$, the transition
gamma $\gamma_t$ and the slip factor $\eta$: definitions, how to compute them
from a lattice, sign conventions, higher-order terms, and how $\eta$ enters
longitudinal dynamics and instability thresholds. Then what happens to a
proton beam at transition crossing, what crossing has cost in real machines
and in simulations (Fermilab Booster, Main Injector, AGS and others), the
gamma-t jump systems used to cross faster, and the numerical conditions under
which a 0.8 to 8 GeV (kinetic) proton ring of 474.2 m does not cross
transition at all, with the margin that the references chose.

The Main Injector material comes from two independent sets of sources: the
1994-1995 Main Injector Technical Design Handbook (slugs
`main_injector_1994/...`: the original design case, $\gamma_t = 21.8$ in the
parameter list and 21.60 in the MAD output, MR (Main Ring) operating
experience, simulations of a 0.2 eV s bunch through transition, and the
$\gamma_t$-jump requirements) and the later PD2 and PIP-II studies of the same
ring. They are kept apart where their numbers differ.

The measured cost of transition crossing in the present Booster comes mainly
from the 2019 beam studies of Eldred, Lebedev, Seiya and Shiltsev (slug
`eldred_shiltsev_sc`: existing Booster at 0.4 GeV injection and 15 Hz,
fractional loss at transition versus intensity, bunching factor over the
cycle, loss-power budget). The 2022 Fermilab upgrade-path memo (slug
`syphers_eldred_rcs_design`: a 570 m, 2 to 8 GeV, 20 Hz RCS with
$\alpha_c = 3.0\times10^{-3}$, and a section on Main Injector transition
crossing with the PIP-II $\gamma_t$ jump) adds one more transition-free
8 GeV design and later MI jump numbers.

Neighbouring pages (other topic files of this wiki):

- `transition_free_lattices.md`: lattice constructions that avoid transition
  (high real $\gamma_t$ with missing-dipole modules, negative momentum
  compaction, flexible momentum compaction modules, $\pi$-insertions,
  resonant modulation). This page gives only the formulas and key numbers
  of those designs that are needed to judge the margin.
- `reference_lattices.md`: element-by-element descriptions of PD2, Chou,
  Nagaitsev-Lebedev, Eldred-Valishev, J-PARC and other lattices.
- `existing_booster_lattice_and_magnets.md` and
  `existing_booster_rf_injection_extraction.md`: the present Booster, which
  crosses transition.
- `rf_acceleration_and_ramp.md`: RF voltage, synchronous phase, bucket area
  over the 20 Hz ramp.
- `instabilities_and_impedance.md`: full treatment of microwave, negative-mass,
  head-tail and coupled-bunch thresholds (this page gives only how they depend
  on $\eta$ and on transition).
- `space_charge_apertures_and_beam_parameters.md`: tune shifts, emittances,
  apertures.
- `lattice_design_principles.md`, `machine_parameter_survey.md`,
  `requirements_checklist.md`, `extraction_and_downstream_requirements.md`,
  `lattice_optimization_and_madx_validation.md`.

## Conventions and notation

Convention used on this whole page:

- Momentum deviation $\delta = \Delta p/p$.
- Momentum compaction (first order): $\alpha_c = (\Delta L/L)/\delta =
  \frac{1}{C}\oint D(s)/\rho(s)\,ds$, dimensionless. $D$ is the horizontal
  dispersion in m, $\rho$ the bending radius in m, $C$ the circumference in m.
  Some sources write $\alpha$, $\alpha_0$ or $\alpha_p$ (PIP-II) for it.
- Transition gamma: $\gamma_t = 1/\sqrt{\alpha_c}$. If $\alpha_c < 0$,
  $\gamma_t$ is imaginary, written $\gamma_t = i\,|\alpha_c|^{-1/2}$ (for
  example $\alpha_c = -0.001$ gives $\gamma_t = 31.6\,i$).
- Slip factor: $\eta = \alpha_c - 1/\gamma^2 = 1/\gamma_t^2 - 1/\gamma^2$,
  defined by $\Delta T/T = \eta\,\delta$ for the revolution period $T$.
  **$\eta < 0$ below transition, $\eta > 0$ above.** With imaginary $\gamma_t$,
  $\eta < 0$ at every energy.
- Second order: $\Delta L/L = \eta\,\delta + \eta'\,\delta^2 + \dots$ with
  $\eta' = \alpha' + 3\beta^2/(2\gamma^2)$ (PIP-II form, $\alpha'$ the
  second-order momentum compaction). Wei writes the nonlinear term with a
  dimensionless $\alpha_1$ (see the section on higher order).
- Synchronous phase $\phi_s$ in the sine convention $V = \hat V\sin\phi$, so
  the energy gain per turn is $e\hat V\sin\phi_s$; stable motion needs
  $0 < \phi_s < \pi/2$ below transition and $\pi/2 < \phi_s < \pi$ above.
- Energies: "0.8 to 8 GeV" means kinetic energy. Proton mass
  $m_p c^2 = 0.938272$ GeV in all of my arithmetic.
- $\beta$ without subscript is $v/c$; the betatron function is written
  $\beta_x$, $\beta_y$.

How the sources write it (converted to the page convention in the text below):

| Source | What it writes | Relation to page convention |
|---|---|---|
| alpha_c_tutorial p. 16-17 | $\eta_c = \alpha_c - 1/\gamma^2$, calls $\eta_c$ "the momentum compaction" | same sign as page; name differs [alpha_c_tutorial p. 16] |
| alpha_c_tutorial p. 27-28 | $\Omega^2 \propto \eta_c\cos\varphi_s$ with $\eta_c = 1/\gamma^2 - \alpha_c$ (linac link) | opposite sign to p. 16; inside the source the sign is inconsistent [alpha_c_tutorial p. 27, p. 28] |
| PD2 (protondriver2_2002/01, /02) | $\alpha = 1/\gamma_t^2$; slip $\alpha - 1/\gamma^2$, $\eta = -0.3668$ at injection | same [protondriver2_2002/01_ch01-03_layout_optics p. 42; protondriver2_2002/02_ch04_beam_dynamics p. 48] |
| PIP-II CDR footnote 8 | $\eta = \alpha - 1/\gamma^2$, $\eta' = \alpha' + 3\beta^2/(2\gamma^2)$ | same [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 72] |
| PD2 Ch. 15 (MI) | "drift factor" $\eta = 0.0014$ above transition | same sign (positive above) [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 161] |
| Wei review | "Below transition energy, $\eta < 0$"; symbol list prints "$\alpha_0 = \gamma_T^2$" | same; the symbol list is a misprint for $\gamma_T^{-2}$ [wei_ring_design/02_p026-050 p. 33, p. 44] |
| J-PARC slippage tables | $\eta < 0$ below transition | same [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 587; jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 288] |
| J-PARC MR parameter list | "transition gamma $-31.6$" for $\alpha = -0.001$ | a minus sign on $\gamma_t$ marks imaginary $\gamma_t$; page writes $31.6\,i$ [jparc_tdr/13_ch10b_parameter_list p. 778] |
| J-PARC MR optics | $\alpha = \pm0.0022$ "21 to 21j in terms of transition gamma" | same, $j$ = imaginary unit [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 240] |
| Teng, SYNCH code | prints $\gamma_t^2$ (negative when $\alpha_c<0$); calls $(\Delta p/p)/(\Delta C/C)$ "momentum compaction" in one sentence | $\gamma_t^2 = 1/\alpha_c$; Teng's wording is inverted relative to the usual one [teng_transition_design p. 2-3, p. 12] |
| Trbojevic | $\Delta L/L = (1/\gamma_t^2)\,\Delta p/p$, $\gamma_t = i\,18.27$ | same [trbojevic_transition_design p. 1, p. 3] |
| Gupta | $1/\gamma_t^2 \equiv \alpha$; $\alpha < 0$ means imaginary $\gamma_t$ | same [gupta_transition_design p. 1] |
| BAR note | $\eta = -0.267$ at 800 MeV with $\gamma_T = 6.36$ | same (checked by arithmetic in the source page) [bar_rf_booster_tunnel p. 11] |
| Tang review | "phase slipping factor" $\eta$, sign not stated; its Eq. (5) needs $\eta\cos\phi_s > 0$ for stability | convention not stated [tang_ring_design p. 7, p. 10] |
| Nagaitsev-Lebedev, Padidar, Chou, Eldred | sign of $\eta$ not stated; Nagaitsev and Eldred give a "transition energy" in GeV | Nagaitsev: kinetic 13.3 GeV; Eldred: kinetic or total not stated [nagaitsev_lebdev_rcs p. 3, p. 13; eldred_valishev_rcs p. 19; padidar_lattice_optimization p. 3] |
| Booster papers | $\phi_s$ about 71 deg before and about 111 deg after transition | sine convention, same as page [booster_1973/02_p054-097 p. 88] |
| Main Injector handbook, sec. 2.9 | $\eta = \gamma_t^{-2} - \gamma^{-2}$, "positive above transition" | same [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 130] |
| Main Injector handbook, MAD 8.17 summary | prints "alfa" = 0.214335E-02 and "gamma(tr)" = 21.599969; $1/21.599969^2 = 2.1434\times10^{-3}$ equals alfa | alfa is $\alpha_c$; gamma(tr) is $\gamma_t$, printed real and positive for $\alpha_c > 0$ [main_injector_1994/12_appendix_lattice_files p. 529] |
| Main Injector handbook, RF figures | $\phi_s$ about 40 to 55 deg before transition, about 120 to 135 deg after, 180 deg at flat top | sine convention, same as page [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 304; main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 91] |
| Eldred-Shiltsev (Booster studies 2019) | "transition energy $E_{tr}$ = 4.2 GeV, $\gamma_{tr} = 5.478$"; bunching factor $B_f$ = peak over average current; $\eta$ used for the collimation efficiency, not the slip factor | $E_{tr}$ is kinetic ($(5.478-1)\times0.938272 = 4.20$ GeV); $B_f$ is the inverse of Wei's $B_f$ (average over peak); on this page the collimation efficiency is written $\eta_{coll}$ [eldred_shiltsev_sc p. 2, p. 7, p. 11] |
| Syphers-Eldred upgrade memo (RCS) | "momentum compaction factor 3.0 [$10^{-3}$]"; sign convention not stated, value positive | same as page ($\alpha_c > 0$, real $\gamma_t = 18.26$) [syphers_eldred_rcs_design p. 37] |

## Short answers for the designer

1. Transition is avoided for 0.8 to 8 GeV kinetic energy if $\gamma_t$ is real
   and $\gamma_t > 9.526$ (the $\gamma$ at 8 GeV), that is
   $0 < \alpha_c < 0.01102$, or if $\alpha_c \le 0$ (imaginary or infinite
   $\gamma_t$). PD2 wrote the requirement as $\gamma_t > 9.5$,
   $\alpha < 0.011$ [protondriver2_2002/01_ch01-03_layout_optics p. 23].
2. The real-$\gamma_t$ condition has to hold over the whole momentum
   acceptance, because $\gamma_t$ depends on $\delta$: PD2 $\gamma_t$ goes from
   about 13.64 to 14.42 over $\delta = -0.02$ to $+0.02$ (read from figure)
   [protondriver2_2002/01_ch01-03_layout_optics p. 30]; Chou gives
   $\Delta\gamma_t < 0.4$ at $\delta = \pm1\%$ [chou_rcs p. 2].
3. The margins chosen in 0.6 to 8 GeV designs: PD2 $\gamma_t = 13.82$
   (13.758 in the optics table), "comfortably larger than 9.5"
   [protondriver2_2002/02_ch04_beam_dynamics p. 48;
   protondriver2_2002/01_ch01-03_layout_optics p. 29, p. 40]; Chou
   $\gamma_t = 18.6$ [chou_rcs p. 2]; the 2022 Fermilab example RCS
   (570 m, 2 to 8 GeV, 20 Hz) $\alpha_c = 3.0\times10^{-3}$, i.e.
   $\gamma_t = 18.26$ (my arithmetic), from "tight focusing combined with the
   missing dipole feature" [syphers_eldred_rcs_design p. 36-37];
   Nagaitsev-Lebedev kinetic transition
   energy 13.3 GeV ($\gamma_t = 15.17$, my arithmetic) [nagaitsev_lebdev_rcs p. 3];
   Padidar imposes $\alpha_c \le 5.5\times10^{-3}$ ($\gamma_t \ge 13.5$) as
   "necessary to avoid a loss of longitudinal focusing" from about 1 to about
   8 GeV [padidar_lattice_optimization p. 3, p. 9]. No source derives a
   minimum margin; Tang only says $\gamma_t$ should be "significantly larger
   than the extraction energy" for longitudinal acceptance
   [tang_ring_design p. 7].
4. Only the dispersion inside the dipoles counts:
   $\alpha_c = \frac{1}{C}\oint D/\rho\,ds$ [alpha_c_tutorial p. 16],
   $\Delta L \approx \sum_i D_i\theta_i$ [trbojevic_transition_design p. 1].
   For the 474.2 m ring ($R = 75.47$ m), $\gamma_t > 9.526$ means the
   bend-angle-weighted mean dispersion in the dipoles must be below 0.83 m,
   and $\gamma_t = 13.8$ means about 0.40 m (Note in the section on
   computing $\alpha_c$).
5. In a regular FODO ring $\gamma_t \approx \nu_x$
   [gupta_transition_design p. 1; jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 232].
   The present Booster has $\nu_x = 6.7$, $\gamma_t = 5.446$
   [booster_1973/01_p001-053 p. 10-11, p. 14]. The Main Injector (90 deg FODO
   with dispersion suppressors and dispersion-free straights) has
   $Q_x = 26.425$, $\gamma_t = 21.60$ in its MAD output, ratio 0.82
   [main_injector_1994/12_appendix_lattice_files p. 529]. A ring that must stay below
   transition to 8 GeV without special dispersion tricks therefore needs
   $\nu_x$ well above 9.5; designs with missing-dipole cells reach
   $\gamma_t > \nu_x$ (PD2: $\nu_x = 11.747$, $\gamma_t = 13.758$
   [protondriver2_2002/01_ch01-03_layout_optics p. 40]; Chou: 11.98 and
   18.6 [chou_rcs p. 2]).
6. Large beta functions in the arcs pull $\gamma_t$ down into the energy range
   for any cell type (FODO, doublet, triplet) [nagaitsev_lebdev_rcs p. 3].
   Splitting the arcs into many FODO bends and maximizing the bend radius
   lowers $\alpha_c$ [eldred_valishev_rcs p. 18].
7. Transition crossing almost always causes beam loss at high intensity
   (chromatic nonlinearity, self-field mismatch, instabilities)
   [tang_ring_design p. 6; wei_ring_design/01_p001-028 p. 17]. "Newly designed
   rings usually avoid transition" [wei_ring_design/01_p001-028 p. 18]. Gupta:
   a few percent loss even with jumps, unacceptable for a KAON factory
   [gupta_transition_design p. 1]. Transition is a major restriction for
   intensities of order $10^{11}$ protons per bunch
   [trbojevic_transition_design p. 1]. Main Ring experience: bunches larger
   than about 0.2 eV s are significantly diluted and usually lose some beam at
   transition, because the longitudinal motion is strongly nonlinear and the
   momentum spread large for about 10 ms around transition
   [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 89].
   Bunches smaller than about 0.2 eV s hit the negative-mass instability just
   after transition instead, so the MI must blow the Booster bunches (about
   0.06 to 0.1 eV s) up to about 0.2 eV s before transition and accepts 10 to
   15 % dilution in crossing
   [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 93-94, p. 113-114].
   There is a window in bunch area, not just a limit.
   Measured in the present Booster (2019, 0.4 GeV injection, 15 Hz,
   $\gamma_t = 5.478$, crossing at 17 ms): loss at transition below about
   0.5 % up to a threshold near $6\times10^{12}$ protons per pulse, then
   rising quickly to 7 % at $7\times10^{12}$; attributed most likely to
   longitudinal beam loading and the voltage induced by the large
   longitudinal impedance of the laminated vacuum chamber; above that
   intensity transition loss dominates the cycle
   [eldred_shiltsev_sc p. 3-4]. The 2022 upgrade memo names "prohibitive
   losses at transition crossing" above the $6.5\times10^{12}$ of PIP-II as
   one reason the Booster must be replaced [syphers_eldred_rcs_design p. 5, p. 9].
   The 8e12 of requirement 13 is above the measured threshold.
8. At transition $\eta = 0$: the synchrotron frequency goes to zero, the bunch
   becomes very short with a very large momentum spread
   [trbojevic_transition_design p. 1; booster_1973/02_p054-097 p. 88]. In the
   PIP-II Booster simulation the bunching factor (peak over average) peaks at
   about 21 and the rms momentum spread spikes to about $2.2\times10^{-3}$
   (read from figures) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 65, p. 73].
   Measured in the present Booster: $B_f$ (peak over average) about 2.7 at
   injection, peak about 15 at transition, about 6 at the end of the cycle
   (read from figure); after transition the horizontal beam size at a
   high-dispersion monitor ($D_x = 1.8$ m) oscillates by about $\pm20$ % at
   twice the synchrotron frequency because of the longitudinal mismatch
   across transition, more with higher intensity [eldred_shiltsev_sc p. 7].
9. Crossing needs a 180 deg RF phase jump ($\phi_s \to \pi - \phi_s$) at the
   right turn [alpha_c_tutorial p. 26]; PIP-II needs its timing within
   $\pm5$ turns, and delaying it by 70 turns reduces emittance growth
   [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 74-75]. The
   radial-loop sign also flips at transition [booster_1973/02_p054-097 p. 81].
10. Cost in the present Booster at PIP-II intensity (simulation): longitudinal
    emittance doubles, from about 0.06 to about 0.12 eV s
    [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 76]; peak
    beam-induced voltage near transition about 250 kV
    [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 74];
    impedance gives about 200 kV deceleration near transition
    [eldred_valishev_rcs p. 6]. Peak RF about 1.2 MV is used, above the
    738 kV/turn needed for acceleration, mainly to limit growth at transition
    [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 73].
    Measured loss at transition at the 15 Hz, 0.4 GeV Booster: < 0.5 % up
    to about $6\times10^{12}$, 7 % at $7\times10^{12}$
    [eldred_shiltsev_sc p. 4]. The administrative loss limit (525 W)
    corresponds to 13 % at injection, 1.2 % at transition and 0.6 % at
    extraction for $4.5\times10^{12}$ at 15 Hz [eldred_shiltsev_sc p. 3].
11. Second-order slip factor matters at crossing: PIP-II optimum
    $\eta' = -0.041$ ($\alpha' = -0.09$), tolerance $\pm0.02$; set by the timing of
    the sextupole polarity flip [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 74-75].
    Wei: the nonlinear time
    $T_{nl} = |\alpha_1 + 3\beta^2/2|\sqrt6\sigma_p\gamma_T/\dot\gamma$;
    remedy $\alpha_1 \approx -3\beta^2/2$ [wei_ring_design/01_p001-028 p. 18].
12. Gamma-t jump rule: jump rate at least ten times the ramp $\dot\gamma$ (MI:
    $\Delta\gamma_t$ from $+1$ to $-1$ in 0.5 ms, 4000 s$^{-1}$, about 17 times
    the ramp) with first-order triplets that keep $\Delta D_{max} \approx 1$ m
    [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 174]. The
    Booster gamma-t system (12 pulsed quads) speeds crossing by a factor 25
    but does not cure microwave or negative-mass instability
    [booster_rookie_book/02_p047-086 p. 47]. At the AGS the jump distorts the
    lattice and limits the aperture [wei_ring_design/01_p001-028 p. 18]. The
    1994 MI handbook asks for about 1 unit of $\gamma_t$ in about 1 ms, about
    one tenth of the about 10 ms of nonlinear motion, and warns that free beam
    pipe for the pulsed quads may be lacking and that a jump does not remove
    the space-charge focusing discontinuity
    [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 94].
    The 2022 memo describes the MI PIP-II jump as 4 sets of pulsed triplets
    crossing "almost 10 times faster" [syphers_eldred_rcs_design p. 45]
    (conflicts with the 8 triplets and 16 to 17 times of PD2 and PIP-II; see
    Open points). The present Booster has "no dedicated $\gamma_t$-jump
    system" according to the 2020 study [eldred_shiltsev_sc p. 2], unlike
    the Gamma-T system described in the rookie book.
13. Hardt negative-mass threshold scales as bunch area
    $S_{th} \propto N_b^{4/5}\dot\gamma^{-7/15}$: five times the bunch charge
    needs 3.6 times the area or 15.8 times faster crossing
    [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 152]. "The
    PD synchrotron does not pass through transition; its bunches can therefore
    be far brighter" (just over 0.1 eV s) than MI bunches above transition
    [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 155].
14. Below transition a capacitive impedance (space charge) defocuses the bunch
    longitudinally; above transition it focuses; an inductive impedance does
    the opposite [wei_ring_design/01_p001-028 p. 18;
    wei_ring_design/02_p026-050 p. 30; tang_ring_design p. 9]. A ring that
    stays below transition can still have a negative-mass instability from
    wall inductance (J-PARC MR at 50 GeV, avoided with 10 eV s longitudinal
    emittance) [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 233-234].
15. Longitudinal and transverse microwave (Keil-Schnell, Sacherer) and
    electron-proton thresholds are proportional to $|\eta|$
    [wei_ring_design/02_p026-050 p. 33, p. 38;
    protondriver2_2002/02_ch04_beam_dynamics p. 46-47]. A high real $\gamma_t$
    close to 9.5 makes $|\eta|$ at 8 GeV small. In PD2 the longitudinal
    Keil-Schnell limit falls from a peak of about 1075 $\Omega$ to about
    50 $\Omega$ at extraction (read from figure)
    [protondriver2_2002/02_ch04_beam_dynamics p. 48].
16. Slip factor at the ends of the 0.8 to 8 GeV cycle: at 0.8 GeV $\eta$ lies
    between $-0.28$ and $-0.30$ for any $\gamma_t \ge 9.5$ or imaginary
    $\gamma_t$; at 8 GeV it is $-0.001$ for $\gamma_t = 10$, $-0.0058$ for
    13.82, $-0.0081$ for 18.6 and $-0.012$ for $\gamma_t = 31.6\,i$ (table in
    the kinematics section). PD2 printed $-0.3668$ (at 600 MeV) and
    $-0.0058$ [protondriver2_2002/02_ch04_beam_dynamics p. 48].
17. Small $|\eta|$ near extraction gives a low synchrotron frequency and
    sensitive frequency and orbit control: J-PARC RCS synchrotron frequency
    falls to 400 Hz near extraction, which forces synchronization to start
    during acceleration (8 ms) [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 593-595];
    field and frequency accuracy of order $10^{-4}$ are needed because the
    slip factors are small [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 587];
    the J-PARC MR needs about 100 ms to debunch at $\eta = -0.0013$
    [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 273].
18. Large $|\eta|$ at injection reduces Landau damping from chromaticity: in
    PD2 at 600 MeV, $\xi_y = -20$ changes the form factor by only about 5 %
    [protondriver2_2002/02_ch04_beam_dynamics p. 49]. A smaller $|\eta|$ at
    the higher (0.8 GeV) injection energy means a long adiabatic bunching
    time, so PIP-II injects with RF on [pip2_cdr/01_ch1-2.1_goals_linac p. 7].
19. Below transition the natural negative chromaticity damps head-tail
    instabilities; ISIS and PSR run without chromaticity control
    [wei_ring_design/02_p026-050 p. 26, p. 33]. A ring that crosses transition
    must flip the chromaticity sign at transition (Booster: negative to
    positive) [eldred_valishev_rcs p. 13;
    pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 74, p. 80]. In a
    below-transition ring chromaticity "does not need to be corrected
    perfectly" [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 233]; PD2 sets a
    small negative value [protondriver2_2002/01_ch01-03_layout_optics p. 29].
20. Imaginary $\gamma_t$ is the other way out; Tang recommends it for top
    energies above about 5 GeV (J-PARC MR, FAIR HESR) and says $\gamma_t$
    outside the range is easy below 5 GeV [tang_ring_design p. 6]. The
    references' 474 m, 8 GeV attempt at imaginary $\gamma_t$ (PD2 "IG",
    $\alpha = -0.006$) was rejected for $\beta_{x,max} = 41.4$ m,
    $\beta_{y,max} = 36.1$ m and $|D|_{max} = 3.8$ m
    [protondriver2_2002/01_ch01-03_layout_optics p. 40, p. 42].
21. The dominant cost of crossing in the MI design simulations is the
    space-charge focusing discontinuity, not single-particle nonlinearity: a
    0.2 eV s bunch grows to 0.206 eV s (280 GeV/c/s ramp) or 0.23 eV s
    (240 GeV/c/s ramp) without collective effects, and to 0.213 / 0.221 eV s
    with $6\times10^{10}$ p/bunch and $Z_\parallel/n = 5\ \Omega$. RF focusing
    keeps its sign through transition but the space-charge term changes sign,
    so the matched bunch shape jumps. More RF voltage after transition cannot
    compensate at the intensities of interest
    [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 93].
22. Near transition the RF system sees the largest momentum spread and the
    largest required voltage: MI $\Delta p/p$ (95 % half width) is $\pm0.2$ %
    at injection, about $\pm0.8$ % near transition, $\pm0.1$ % at extraction;
    the bucket area diverges and the synchrotron frequency goes to zero at
    transition; feedback may be needed to cross reliably because the bend
    field is not repeatable
    [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303-304, p. 312]. The
    MI dipole good-field requirement is largest at transition ($\pm19$ mm for
    40$\pi$ mm mrad and 0.4 eV s, against $\pm17$ mm at injection), and eddy
    currents give a large sextupole there
    [main_injector_1994/04_ch3.1a_magnets p. 146, p. 149].
23. The longitudinal microwave budget (Eq. 2.9-6 of the MI handbook) is
    proportional to $|\eta|$ and goes to zero at transition (growth rate also
    goes to zero); the transverse budget stays finite at transition because
    of the chromaticity term $|(n-\nu_\beta)\eta - \xi|$
    [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 117, p. 130, p. 133].
24. MAD (version 8.17 in the MI appendix) prints "alfa" ($\alpha_c$) and
    "gamma(tr)" ($\gamma_t$) in the TWISS summary
    [main_injector_1994/12_appendix_lattice_files p. 529]. The references show
    only the case $\alpha_c > 0$; how MAD or MAD-X print $\gamma_t$ when
    $\alpha_c < 0$ is not in the sources. Check the sign of alfa.
25. Loss-power budget: allowed fractional loss at kinetic energy $E_k$ is
    $\Delta N_p/N_p = W/((1-\eta_{coll})N_pE_kf_0)$, with $W$ typically about
    1 W per metre of circumference, $\eta_{coll}$ the collimation efficiency
    and $f_0$ the cycle rate [eldred_shiltsev_sc p. 10-11]. Loss at a mid-cycle
    energy (where a crossing ring loses beam at transition) costs several
    times more of the budget than loss at injection. Note (not in source):
    for 474.2 W, $8\times10^{12}$, 20 Hz, $\eta_{coll} = 0$: 2.3 % at
    0.8 GeV, 0.44 % at 4.2 GeV, 0.23 % at 8 GeV (arithmetic in the section on
    measured cost).
26. Transition-free 8 GeV designs in the references now number five with
    real $\gamma_t$ (PD2 13.8, Nagaitsev-Lebedev 15.2, Chou 18.6, the 2022
    Fermilab RCS 18.26, Padidar $\ge 13.5$) and one rejected imaginary one
    (PD2 IG). The 2022 RCS keeps $\beta_{max} = 19$ m and $D_{max} = 0.7$ m
    with 8 superperiods of FODO arcs with two missing-dipole half-cells each
    [syphers_eldred_rcs_design p. 36-37]; it lists "transition-free
    acceleration" among its loss-control measures [syphers_eldred_rcs_design p. 33].

## Definitions

### Path length, momentum compaction and transition gamma

An off-momentum particle follows the dispersion orbit $x = D(s)\delta$. Its
path length, with curvature $\kappa = 1/\rho$, is
[alpha_c_tutorial p. 16]

$$L = \int(1+\kappa x)\,ds = \int\left(1+\frac{\delta D(s)}{\rho(s)}\right)ds,
\qquad \Delta L = L - L_0 = \delta\int\frac{D(s)}{\rho(s)}ds = \delta L_0\alpha_c ,$$

$$\alpha_c = \frac{\Delta L/L_0}{\delta} = \frac{1}{L_0}\oint\frac{D(s)}{\rho(s)}\,ds,
\qquad \gamma_t = \frac{1}{\sqrt{\alpha_c}} .$$

The revolution time $\tau = L/(\beta c)$ changes as
$\Delta\tau/\tau = \Delta L/L - \Delta\beta/\beta$, and with
$\Delta\beta/\beta = \gamma^{-2}\delta$ [alpha_c_tutorial p. 16]

$$\frac{\Delta\tau}{\tau} = \left(\alpha_c - \frac{1}{\gamma^2}\right)\delta
= \left(\frac{1}{\gamma_t^2} - \frac{1}{\gamma^2}\right)\delta = \eta\,\delta .$$

Three regimes [alpha_c_tutorial p. 17]:

- $\gamma < \gamma_t$: $\eta < 0$; a higher-energy particle comes around
  sooner; revolution frequency rises with energy.
- $\gamma > \gamma_t$: $\eta > 0$; a higher-energy particle comes around later;
  revolution frequency falls with energy.
- $\gamma = \gamma_t$: $\Delta\tau = 0$ for all energies (isochronous ring).

The source gives the reason: dispersion puts higher-energy particles on a
longer orbit. "All electron rings operate above transition"; many proton
synchrotrons must pass through transition during acceleration
[alpha_c_tutorial p. 17].

Trbojevic writes the same definition as $1/\gamma_t^2 = (\Delta L/L)/(\Delta p/p)$
and, for discrete dipoles with bend angles $\theta_i$ and dispersion $D_i$
in dipole $i$, $\Delta x_i = D_i\,\delta$ and
$\Delta L \simeq \sum_i D_i\theta_i$ (per unit $\delta$)
[trbojevic_transition_design p. 1]. A negative sum (most dipoles at $D<0$)
gives $1/\gamma_t^2 < 0$ and the beam never crosses transition
[trbojevic_transition_design p. 1].

Teng's geometric picture: in an alternating-gradient ring the dispersion
orbit-length increment is positive but small, so the path length changes
little with momentum (in his words, a "large momentum compaction", because he
calls $(\Delta p/p)/(\Delta C/C)$ the momentum compaction in that sentence).
Reverse bends where the dispersion is large would make the net increment zero
(infinite $\gamma_t$) or negative [teng_transition_design p. 2-3]. Teng then
shows that $\pi$-straight sections can do the same without reverse bending
(details in `transition_free_lattices.md`).

### Imaginary and infinite gamma-t

- $\alpha_c = 0$: $\gamma_t = \infty$; $\eta = -1/\gamma^2$ at all energies
  (the ring behaves like a linac for the slip factor; compare the linac value
  $\eta = 1/\gamma^2$ in the opposite sign convention
  [alpha_c_tutorial p. 28]).
- $\alpha_c < 0$: $\gamma_t$ imaginary; "more correctly transitionless: the
  slip factor $\alpha - 1/\gamma^2$ never becomes positive"
  [protondriver2_2002/01_ch01-03_layout_optics p. 42]. Gupta: $\alpha < 0$
  means imaginary $\gamma_t$ [gupta_transition_design p. 1].
- Codes: SYNCH was modified to print $\gamma_t^2$ instead of $\gamma_t$
  because $\gamma_t$ may be imaginary [teng_transition_design p. 12]. MAD 8.17
  prints "alfa" and "gamma(tr)" in its TWISS summary; for the Main Injector
  alfa = 0.214335E-02 and gamma(tr) = 21.599969, with
  $1/21.599969^2 = 2.1434\times10^{-3}$ = alfa, i.e. alfa is $\alpha_c$
  [main_injector_1994/12_appendix_lattice_files p. 529]. The sources do not
  say how MAD or MAD-X report $\gamma_t$ when $\alpha_c < 0$; the MAD-X
  example in the references does not select any momentum compaction output
  [booster_simplified_madx].

### Higher order: momentum dependence of the path length and of gamma-t

PIP-II footnote 8 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 72]:

$$\frac{\Delta L}{L} = \left(\alpha - \frac{1}{\gamma^2}\right)\delta
+ \left(\alpha' + \frac{3\beta^2}{2\gamma^2}\right)\delta^2 + \dots
= \eta\,\delta + \eta'\,\delta^2 + \dots,\qquad
\eta' = \alpha' + \frac{3\beta_{tr}^2}{2\gamma_{tr}^2},$$

with $\alpha$, $\alpha'$ the first- and second-order momentum compaction and
$\beta_{tr}$, $\gamma_{tr}$ the relativistic factors at transition. (The
left side is written $\Delta L/L$ in the source; by its content it is the
relative longitudinal displacement after one turn, i.e. the time slip.)

Wei uses $\alpha_1$, "first-order nonlinear momentum compaction factor",
dimensionless, in $T_{nl}$ (Eq. 7 below) [wei_ring_design/01_p001-028 p. 18;
wei_ring_design/02_p026-050 p. 44]. Measured AGS values: $\alpha_1 = 2.5$
(jump off, sextupoles off), 16 (jump on, sextupoles on), 90 (jump on,
sextupoles off), from fits of $\gamma_t$ versus $\delta$
[wei_ring_design/01_p001-028 p. 18].

Note (not in source): the PIP-II $\eta'$ and Wei's $(\alpha_1 + 3\beta^2/2)$
agree if $\alpha' = \alpha_1\alpha_0 = \alpha_1/\gamma_t^2$, i.e. if Wei
defines $\alpha_c(\delta) = \alpha_0(1 + \alpha_1\delta + \dots)$; then
$\eta' = (\alpha_1 + 3\beta^2/2)/\gamma_t^2$. Wei does not print the
definition, so this is my reading. With it, the PIP-II optimum
$\alpha' = -0.09$ at $\gamma_t = 5.47$ is $\alpha_1 = -0.09\times29.9 = -2.7$,
and $-3\beta^2/2 = -1.45$.

PD2 (8 GeV ring): $\alpha_0 = 5.251\times10^{-3}$ and "coefficient of
$(\Delta p)^2$ in path length" $\alpha_1 = -8.46\times10^{-3}$, momentum
acceptance $\pm1\%$ [protondriver2_2002/02_ch04_beam_dynamics p. 51].

Momentum dependence of $\gamma_t$ in designs that stay below transition:

| Design | $\gamma_t$ on momentum | $\gamma_t$ off momentum | Origin |
|---|---|---|---|
| PD2 (474.2 m, 8 GeV) | 13.76 | about 13.64 at $\delta=-0.02$ (flat to $-0.01$), about 13.98 at $+0.01$, 14.42 at $+0.02$ (read from figure); "of no concern since all values exceed the requirement" | [protondriver2_2002/01_ch01-03_layout_optics p. 30] |
| Chou (505.3 m, 8 GeV) | 18.6 | $\Delta\gamma_t < 0.4$ at $\delta = \pm1\%$ | [chou_rcs p. 2] |
| AGS, jump on, sextupoles on | about 10.13 at $\delta=-0.0004$ | 10.4 at $-0.0014$, 10.05 at $+0.0006$ (read from figure) | [wei_ring_design/01_p001-028 p. 18] |

Note (not in source): to stay below transition for every particle, the
condition $\gamma_t(\delta) > \gamma(1+\delta)$ must hold for all $\delta$ in
the momentum acceptance, not only on momentum. For a real-$\gamma_t$ lattice
near the 9.53 limit, a $\Delta\gamma_t$ of 0.4 at $\delta = \pm1\%$ (Chou)
would use a large part of the margin.

## Computing alpha_c from the lattice

### Integral and sum forms

- $\alpha_c = \frac{1}{C}\oint D/\rho\,ds$; only $D$ inside bends contributes.
  To change $\gamma_t$, change $D$ inside the dipoles [alpha_c_tutorial p. 16].
  The same integral is J-PARC's Eq. (1) [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 232].
- $\Delta L \approx \sum_i D_i\theta_i$ [trbojevic_transition_design p. 1].
- PD2 estimate of the contribution of the short central dipoles B2 at
  $D \approx 1.7$ m [protondriver2_2002/01_ch01-03_layout_optics p. 29]:

$$\left\langle\frac{D}{\rho}\right\rangle \approx \frac{1.7\ \mathrm{m}}{29.7\ \mathrm{T\,m}/1.49\ \mathrm{T}}
\cdot\frac{1.19\ \mathrm{m}\cdot(5\cdot2)}{474.2\ \mathrm{m}} = 0.0021,$$

  which is 40 % of the total $\alpha = 0.00528$, giving $\gamma_t = 13.8$.
  Removing those dipoles (missing-magnet version) removes about 40 % of
  $\alpha$ [protondriver2_2002/01_ch01-03_layout_optics p. 29, p. 42].

Note (not in source): with uniform $\rho$ and total bend $2\pi$,
$\alpha_c = (1/C)\sum_i D_i\theta_i = (2\pi/C)\langle D\rangle_{dip}$, where
$\langle D\rangle_{dip}$ is the dispersion averaged over the bend angle. So
$\langle D\rangle_{dip} = \alpha_c R$ with $R = C/2\pi$. For $C = 474.2$ m,
$R = 75.47$ m:

| $\gamma_t$ | $\alpha_c$ | $\langle D\rangle_{dip}$ (m) |
|---|---|---|
| 5.446 (present Booster) | 0.0337 | 2.54 |
| 9.53 (limit for 8 GeV) | 0.01101 | 0.831 |
| 10 | 0.0100 | 0.755 |
| 12 | 0.00694 | 0.524 |
| 13.5 (Padidar limit) | 0.00549 | 0.414 |
| 13.8 (PD2) | 0.00525 | 0.396 |
| 15 | 0.00444 | 0.335 |
| 18.26 (2022 Fermilab RCS, $\alpha_c = 3.0\times10^{-3}$) | 0.00300 | 0.226 |
| 18.6 (Chou value) | 0.00289 | 0.218 |
| $\infty$ | 0 | 0 |
| $31.6\,i$ ($\alpha_c = -0.001$) | $-0.001$ | $-0.075$ |
| $12.9\,i$ (PD2 IG, $\alpha = -0.006$) | $-0.006$ | $-0.453$ |

The same relation appears as $\alpha_c \approx 2\pi\langle D\rangle/C$ in a note
on the Eldred-Valishev page (about 0.47 to 0.53 m for their 600 m ring)
[eldred_valishev_rcs p. 19, note in source page], and Chou's
$\gamma_t = 18.6$ corresponds to $\langle D\rangle_{dip} = 0.232$ m in a
505.3 m ring (note in the Chou source page) [chou_rcs p. 2].

Second worked example, the 2022 Fermilab example RCS (570 m, 8
superperiods, 64 dipoles of 1.0 T at 8 GeV, $\alpha_c = 3.0\times10^{-3}$,
$D_{max} = 0.7$ m) [syphers_eldred_rcs_design p. 37]. Dispersion read from
its Fig. 16 (approx.): zero in the straights; inside each arc of 8 dipoles
and two empty half-cells it peaks at 0.70 m at the focusing quads next to
the empty half-cells and 0.65 m at the inner focusing quads, with minima of
0.30 to 0.32 m at the defocusing quads; the first and last dipole of the arc
sit where $D$ rises from or falls to zero [syphers_eldred_rcs_design p. 36].

Note (not in source): checks on this example.
- $R = 570/2\pi = 90.72$ m, so the printed $\alpha_c$ needs
  $\langle D\rangle_{dip} = 3.0\times10^{-3}\times90.72 = 0.272$ m.
- From the figure reading, the six inner dipoles see about 0.3 to 0.7 m
  (mean about 0.5 m) and the two end dipoles about 0 to 0.3 m (mean about
  0.15 m); bend-weighted mean $(6\times0.5 + 2\times0.15)/8 = 0.41$ m, i.e.
  $\alpha_c \approx 4.5\times10^{-3}$, $\gamma_t \approx 14.9$. The printed
  value and the figure differ by about a factor 1.5. The figure is small and
  read approximately; the source gives no tune and no element strengths, so
  the discrepancy cannot be resolved. Either value keeps $\gamma_t$ well
  above 9.53.
- Scaled to 474.2 m: the same $\langle D\rangle_{dip}$ of 0.272 m would give
  $\alpha_c = 0.272/75.47 = 3.6\times10^{-3}$, $\gamma_t = 16.7$; 0.41 m
  would give $5.4\times10^{-3}$, $\gamma_t = 13.6$. A shorter ring with the
  same cell has fewer cells and a lower tune, so these are upper bounds on
  what the cell type gives without re-matching.

Worked example with a printed MAD result, the Main Injector ring (MAD 8.17,
beam line MI_19): circumference 3319.390644 m, alfa = $2.14335\times10^{-3}$,
gamma(tr) = 21.599969, $D_{x,max} = 1.972$ m, $D_x$ rms 1.204 m (rms over the
printed rows, including the dispersion-free straights), $D_y = 0$
[main_injector_1994/12_appendix_lattice_files p. 529]. Bend per arc
half-cell (two 6 m class dipoles) 0.041703 rad; per dispersion-suppressor
half-cell (two 4 m class dipoles) 0.027802 rad; 108 arc and 64 suppressor
half-cells with dipoles [main_injector_1994/12_appendix_lattice_files p. 528,
p. 530-531]. In the arc cells $D_x$ runs from about 1.9 m at the F quad to
about 0.9 m at the D quad (read from figure)
[main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 16].

Note (not in source): checks on the MI example.
- $R = 3319.39/2\pi = 528.30$ m, so $\langle D\rangle_{dip} = \alpha_c R =
  2.14335\times10^{-3}\times528.30 = 1.132$ m.
- Total bend $108\times0.041703 + 64\times0.027802 = 4.504 + 1.779 = 6.283$ rad
  $= 2\pi$. If the arc dipoles see about 1.4 m on average (midway between the
  1.9 m and 0.9 m read from the figure), they give $4.504\times1.4 = 6.31$ m of
  the required $\alpha_c C = 7.115$ m, leaving about 0.8 m from the
  suppressor dipoles (mean about 0.45 m). The printed $\alpha_c$ is consistent
  with the figure.
- Thin-lens 90 deg FODO with half-cell $L = 17.2886$ m and bend per half-cell
  $\theta = 0.0417$ rad gives $D_{max} = L\theta(1+\frac12\sin(\mu/2))/\sin^2(\mu/2)
  = 1.95$ m (check on the MI source page), against 1.9 m (Table 1-1) and
  1.972 m (MAD) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, p. 14].
- The MI's $\langle D\rangle_{dip} = 1.13$ m is 1.4 times the 0.83 m that a
  474.2 m ring may have at most (table above). A ring of MI-type cells
  shrunk to the Booster circumference with the Booster's tune does not stay
  below transition (also stated in the note on the MI appendix source page:
  $Q_x \approx 7$ gives $\gamma_t \approx 6$)
  [main_injector_1994/12_appendix_lattice_files, note in source page].

### Thin-lens FODO dispersion

For a FODO cell ½Q-B-½Q ½Q-B-½Q with half-cell length $L$, bend radius
$\rho$, half-quad focal length $f$ and $\kappa = f/L$, the periodic dispersion
has its maximum at the focusing quad and minimum at the defocusing quad
[alpha_c_tutorial p. 10]:

$$\eta^{\pm} = \frac{L^2}{2\rho}\kappa(2\kappa\pm1).$$

Larger $\kappa$ (weaker focusing, smaller phase advance) gives larger
dispersion and so larger $\alpha_c$ [alpha_c_tutorial p. 10]. Note (from the
tutorial source page, not printed on the slide): $\sin(\varphi/2) = 1/\kappa$;
for 90 deg per cell $\eta^+ = 2.71L^2/\rho$, $\eta^- = 1.29L^2/\rho$.

### Smooth approximation and Fourier (harmonic) formula

Courant-Snyder Fourier form [gupta_transition_design p. 1;
jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 232]:

$$\eta_x = \beta_x^{1/2}\nu^2\sum_n\frac{a_n e^{in\phi}}{\nu^2 - n^2},\qquad
a_n = \frac{1}{2\pi}\int_{-\pi}^{\pi}\frac{\beta_x^{3/2}}{\rho}e^{-in\phi}d\phi,$$

$$\alpha_c = \frac{1}{\gamma_t^2} = \frac{\nu^3}{R}\sum_{n=-\infty}^{\infty}\frac{|a_n|^2}{\nu^2 - n^2},$$

with $\nu$ the horizontal tune, $\beta_x$ in m, $\rho$ in m, $R$ the average
radius in m, $\phi = \mu/\nu$ the normalized phase. (Here $\eta_x$ is the
dispersion function, Gupta's and J-PARC's notation.)

- If the $n=0$ term dominates (regular lattice, $\beta$ replaced by its
  average $R/\nu$): $\alpha_c = 1/\nu^2$, $\gamma_t \approx \nu_x$
  [gupta_transition_design p. 1; jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 232].
- With a superperiodicity $S$ whose harmonic $a_S$ is strong (Eq. 3)
  [gupta_transition_design p. 1]:
  $\alpha \approx \alpha_0\left(1 + 2|a_S|^2\frac{\nu^3}{R}\frac{\nu^2}{\nu^2-S^2}\right)$.
  $S$ just above $\nu$ raises $\gamma_t$; with $\nu < S$ and a strong
  harmonic $\alpha$ can become negative [gupta_transition_design p. 1].
- Missing-magnet lattice ($p$ cells per superperiod, $e$ of them empty, $S$
  superperiods) (Eq. 9) [gupta_transition_design p. 2]:

$$\frac{1}{\gamma_t^2} \approx \frac{1}{\nu^2}\left[1 + 2\frac{\sin^2(\pi e/p)}{\pi^2}\left(\frac{p}{p-e}\right)^2\frac{\nu^2}{\nu^2 - S^2}\right].$$

  Gupta's Fig. 1 ($e/p = 1/4$) shows $\gamma_t$ rising from about 9.3 at
  $\nu/S = 0.70$ to about 14 at 0.85, about 18 at 0.88 and an asymptote near
  $\nu/S \approx 0.9$, with peak dispersion rising from about 4 m to 5.5 m
  and above (read from figure) [gupta_transition_design p. 2]. The lattice
  construction is on `transition_free_lattices.md`.

Check of $\gamma_t \approx \nu_x$ against the sources:

| Ring | $\nu_x$ | $\gamma_t$ | Ratio $\gamma_t/\nu_x$ (Note) | Origin |
|---|---|---|---|---|
| Fermilab Booster (present) | 6.7 | 5.446 | 0.81 | [booster_1973/01_p001-053 p. 10-11, p. 14] |
| Fermilab Booster (2019 operation, nominal injection tunes) | 6.78 | 5.478 | 0.81 | [eldred_shiltsev_sc p. 2, p. 5] |
| 2022 Fermilab example RCS | not given | 18.26 (from $\alpha_c$) | n/a | [syphers_eldred_rcs_design p. 37] |
| PD2 base | 11.747 | 13.758 | 1.17 | [protondriver2_2002/01_ch01-03_layout_optics p. 40] |
| PD2 missing magnet (MM) | 9.048 | 12.349 | 1.36 | [protondriver2_2002/01_ch01-03_layout_optics p. 40] |
| PD2 IG | 8.366 | imaginary ($\alpha=-0.006$) | n/a | [protondriver2_2002/01_ch01-03_layout_optics p. 40] |
| Chou | 11.98 | 18.6 | 1.55 | [chou_rcs p. 2] |
| Nagaitsev-Lebedev | 18.42 | 15.17 (from 13.3 GeV kinetic, Note) | 0.82 | [nagaitsev_lebdev_rcs p. 3] |
| Eldred-Valishev RCS | 16.8 | 14.3 or 13.3 (from 12.5 GeV kinetic or total, Note) | 0.79 to 0.85 | [eldred_valishev_rcs p. 19] |
| J-PARC RCS | 6.68 | 9.14 | 1.37 | [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119, p. 122] |
| J-PARC MR | 22.25 | $31.6\,i$ | n/a | [jparc_tdr/13_ch10b_parameter_list p. 769, p. 778] |
| Gupta regular lattice | about 11.25 | about 10.4 | 0.92 | read from figure [gupta_transition_design p. 3] |
| Fermilab Main Injector (MAD 8.17 output) | 26.425 | 21.60 | 0.817 | [main_injector_1994/12_appendix_lattice_files p. 529] |
| Fermilab Main Injector (Table 1-1) | 26.425 | 21.8 | 0.825 | [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9] |
| Trbojevic example | "slightly higher than 18" | $18.27\,i$ | n/a | [trbojevic_transition_design p. 3] |

Note (not in source): rings with dispersion-free straights and plain FODO arcs
(Booster, Main Injector, Nagaitsev-Lebedev, Eldred-Valishev) have $\gamma_t$
about 0.8 times $\nu_x$; rings that put the dispersion peak in a cell without
dipoles (PD2 central cells with short dipoles, PD2 MM, Chou, J-PARC RCS) reach
1.2 to 1.55 times $\nu_x$. The present Booster tune 6.7 is far below the 9.5
needed.

Note (not in source): cell count implied by $\gamma_t \approx 0.82\,\nu_x$
for a ring of 90 deg FODO cells (straights made of the same cells, as in the
MI). The MI has 72 + 32 = 104 full cells
[main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 14], and
$104\times0.25 = 26$, close to $Q_x = 26.425$. For the 474.2 m ring:

| Target $\gamma_t$ | $\nu_x$ needed ($\gamma_t/0.82$) | 90 deg cells | Mean cell length (m) |
|---|---|---|---|
| 9.53 (bare limit) | 11.6 | 47 | 10.1 |
| 12 | 14.6 | 59 | 8.0 |
| 13.5 (Padidar) | 16.5 | 66 | 7.2 |
| 13.8 (PD2 value) | 16.8 | 68 | 7.0 |

These are scalings from one lattice family, not designs. PD2 reached 13.8
with $\nu_x = 11.75$ by putting the dispersion peak in low-bend cells
(ratio 1.17), which needs fewer cells; see `transition_free_lattices.md`.

Other statements on what sets $\gamma_t$:

- PD2: $\gamma_t$ is set by the horizontal phase advance per cell; about 96
  deg per cell ($m_x = 8$ for 5 modules per arc) puts $\gamma_t$
  "comfortably above the energy reach"; $m_x = 6$ gives insufficient
  horizontal focusing [protondriver2_2002/01_ch01-03_layout_optics p. 40].
  The racetrack shape gives longer straights and arcs with higher transition
  energy [protondriver2_2002/01_ch01-03_layout_optics p. 24-25].
- Nagaitsev-Lebedev: strongly focusing FODO arcs (102 deg per cell) keep
  dispersion small; large arc betas "of any cell type" would put transition
  inside the energy range and increase pipe size and eddy heating
  [nagaitsev_lebdev_rcs p. 3].
- Eldred-Valishev: splitting the achromatic arcs into many FODO bends
  minimizes $\alpha_c$; the bending radius is maximized to reduce $\alpha_c$
  within the circumference [eldred_valishev_rcs p. 18].
- 2022 Fermilab RCS: "The tight-focusing combined with the 'missing
  dipole' feature minimizes the momentum compaction factor to avoid
  transition crossing"; in a FODO cell the peak beta is proportional to the
  cell length, so many alternating quads (arc FODO cell about 8.7 m, read
  from figure) also minimize beta [syphers_eldred_rcs_design p. 36]. Each
  of the 8 superperiods is an achromatic FODO arc (8 dipoles, two empty
  half-cells of about 3.3 m near the arc ends) bookended by triplets and
  about 20 m of dispersion-free straights; element layout on
  `reference_lattices.md` and `transition_free_lattices.md`
  [syphers_eldred_rcs_design p. 35-38].
- J-PARC RCS: a missing-bend middle cell in each 3-cell arc module puts the
  dispersion maximum (5.555 m) where there is no dipole and raises
  $\gamma_t$ to 9.14 "compared to normal FODO lattices for an easier RF
  operation" [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119].
- Teng: a ring of normal NAL main-ring FODO cells (59.1 deg per cell)
  has $\gamma_t^2 = 204.27$ ($\gamma_t = 14.29$); inserting six
  $\pi$-straight sections gives $\gamma_t^2 = -1811$ (mid-D) or $-4778$
  (mid-F), i.e. slightly negative $\alpha_c$ [teng_transition_design p. 12-16].

## Kinematics of the 0.8 to 8 GeV ring and the slip factor

Note (not in source): $m_pc^2 = 0.938272$ GeV, $C = 474.2$ m,
$\gamma = 1 + T/m_pc^2$, $f_{rev} = \beta c/C$, $B\rho = 3.3356\,p$ [T m, GeV/c].

| $T$ (GeV) | $\gamma$ | $\beta$ | $p$ (GeV/c) | $B\rho$ (T m) | $1/\gamma^2$ | $f_{rev}$ (kHz) |
|---|---|---|---|---|---|---|
| 0.4 | 1.4263 | 0.71306 | 0.9543 | 3.183 | 0.49155 | |
| 0.6 | 1.6395 | 0.79244 | | | 0.3720 | 501.0 |
| 0.8 | 1.8526 | 0.84181 | 1.4633 | 4.881 | 0.29135 | 532.2 |
| 2 | 3.1316 | 0.94764 | 2.7844 | 9.288 | 0.10197 | 599.1 |
| 4 | 5.2632 | 0.98178 | 4.8483 | 16.172 | 0.03610 | 620.7 |
| 6 | 7.3947 | 0.99081 | 6.8745 | 22.931 | 0.01829 | 626.4 |
| 8 | 9.5263 | 0.99448 | 8.8889 | 29.650 | 0.01102 | 628.7 |

PD2 printed revolution frequencies 501 kHz at 600 MeV and 629 kHz at 8 GeV
[protondriver2_2002/01_ch01-03_layout_optics p. 22]; BAR printed
519822 Hz at 800 MeV for its 485.49 m ring [bar_rf_booster_tunnel p. 11].

Note (not in source): slip factor $\eta = \alpha_c - 1/\gamma^2$ for candidate
$\gamma_t$ at five kinetic energies of the cycle:

| $\gamma_t$ | $\alpha_c$ | $\eta$ at 0.8 GeV | 2 GeV | 4 GeV | 6 GeV | 8 GeV |
|---|---|---|---|---|---|---|
| 5.47 (present Booster, crosses at about 4.2 GeV) | 0.0334 | $-0.2579$ | $-0.0685$ | $-0.0027$ | $+0.0151$ | $+0.0224$ |
| 9.14 (J-PARC RCS value) | 0.01197 | $-0.2794$ | $-0.0900$ | $-0.0241$ | $-0.0063$ | $+0.0010$ (crosses near 7.6 GeV) |
| 10 | 0.0100 | $-0.2814$ | | | | $-0.00102$ |
| 11 | 0.00826 | $-0.2831$ | | | | $-0.00275$ |
| 12 | 0.00694 | $-0.2844$ | $-0.0950$ | $-0.0292$ | $-0.0113$ | $-0.0041$ |
| 13.5 | 0.00549 | $-0.2859$ | | | | $-0.00553$ |
| 13.82 (PD2) | 0.00524 | $-0.2861$ | $-0.0967$ | $-0.0309$ | $-0.0131$ | $-0.0058$ |
| 15.17 (Nagaitsev-Lebedev) | 0.00435 | $-0.2870$ | $-0.0976$ | $-0.0318$ | $-0.0139$ | $-0.0067$ |
| 18.26 (2022 Fermilab RCS) | 0.00300 | $-0.2884$ | $-0.0990$ | $-0.0331$ | $-0.0153$ | $-0.0080$ |
| 18.6 (Chou) | 0.00289 | $-0.2885$ | $-0.0991$ | $-0.0332$ | $-0.0154$ | $-0.0081$ |
| $\infty$ | 0 | $-0.2914$ | $-0.1020$ | $-0.0361$ | $-0.0183$ | $-0.0110$ |
| $31.6\,i$ (J-PARC MR) | $-0.001$ | $-0.2924$ | $-0.1030$ | $-0.0371$ | $-0.0193$ | $-0.0120$ |
| $12.9\,i$ (PD2 IG) | $-0.006$ | $-0.2974$ | $-0.1080$ | $-0.0421$ | $-0.0243$ | $-0.0170$ |

Points from the table (Note, not in source):

- At injection $\eta$ is almost independent of the lattice ($-0.28$ to
  $-0.30$); the choice of $\gamma_t$ matters only at the high-energy end.
- At 8 GeV $|\eta|$ grows from 0 at $\gamma_t = 9.53$ to $1/\gamma^2 = 0.011$
  at $\gamma_t = \infty$ and beyond for imaginary $\gamma_t$. The ratio
  $|\eta(0.8)|/|\eta(8)|$ is 49 for $\gamma_t = 13.82$, 280 for $\gamma_t = 10$,
  24 for $\gamma_t = 31.6\,i$. PD2 printed $-0.3668$ at its 600 MeV
  injection and $-0.0058$ at 8 GeV, a factor 63
  [protondriver2_2002/02_ch04_beam_dynamics p. 48].
- The present Booster at 0.8 GeV: $\eta = 1/5.4783^2 - 0.2914 = -0.258$
  (note on the BAR source page) [bar_rf_booster_tunnel p. 11]. At the old
  0.4 GeV injection: $0.0334 - 0.4916 = -0.458$. This is the "smaller slip
  factor at higher injection energy" of PIP-II
  [pip2_cdr/01_ch1-2.1_goals_linac p. 7].
- With $d\eta/d\gamma = 2/\gamma^3$, near 8 GeV $\eta$ changes by
  $2.3\times10^{-3}$ per unit of $\gamma$, the same for every lattice.

Transition energies of the machines on this page (Note, not in source:
$T_t = (\gamma_t - 1)m_pc^2$, $E_t = \gamma_t m_pc^2$):

| Machine | $\gamma_t$ | Kinetic $T_t$ (GeV) | Total $E_t$ (GeV) | As printed |
|---|---|---|---|---|
| Booster | 5.446 / 5.47 | 4.17 / 4.19 | 5.11 / 5.13 | "about 4.2 GeV" [booster_1973/01_p001-053 p. 10-11; booster_rookie_book/01_p001-046 p. 29]; 4.2 GeV [eldred_valishev_rcs p. 7] |
| Booster (2019 operation) | 5.478 | 4.20 | 5.14 | "$E_{tr}$ = 4.2 GeV, $\gamma_{tr}$ = 5.478, at $t$ = 17 ms" of the 33.3 ms 15 Hz ramp [eldred_shiltsev_sc p. 2] |
| 2022 Fermilab RCS (570 m) | 18.26 (from $\alpha_c = 3.0\times10^{-3}$) | 16.19 | 17.13 | not printed; also above the $\gamma = 13.79$ of its 12 GeV option [syphers_eldred_rcs_design p. 37, p. 39-40] |
| 2022 Fermilab accumulator ring (570 m, 2 GeV, no acceleration) | 11.04 (from $\alpha_c = 8.2\times10^{-3}$) | 9.42 | 10.36 | not printed [syphers_eldred_rcs_design p. 37] |
| PD2 | 13.82 | 12.03 | 12.97 | "13 GeV" [eldred_valishev_rcs p. 7] |
| Nagaitsev-Lebedev | 15.17 | 13.3 | 14.23 | 13.3 GeV kinetic [nagaitsev_lebdev_rcs p. 3] |
| Main Injector | 21.6 | 19.33 | 20.27 | "crosses transition at 19 GeV" [eldred_valishev_rcs p. 12-13] |
| Main Injector (1994 handbook) | 21.8 (Table 1-1); 21.60 (MAD) | 19.52 / 19.33 | 20.45 / 20.27 | transition at $p = 20.4$ GeV/c (note on source page), injection at 8.9 GeV/c, $\gamma = 9.53$ [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, p. 24] |
| J-PARC RCS | 9.14 | 7.64 | 8.58 | |

Note (not in source): Eldred-Valishev Table 1 gives 4.2 GeV for the Booster
(a kinetic energy) and 13 GeV for PD2 (a total energy), so the table mixes the
two; its 12.5 GeV for the new RCS may be either [eldred_valishev_rcs p. 7, p. 19].

## Longitudinal dynamics and the slip factor

### Phase stability and the RF phase jump

With $V = \hat V\sin\omega t$ [alpha_c_tutorial p. 26]:

- protons below transition: $0 < \phi_s < \pi/2$ (rising slope of the wave);
- protons above transition and electrons: $\pi/2 < \phi_s < \pi$ (falling slope);
- at transition crossing the synchronous phase must jump by 180 deg
  ($\phi_s \to \pi - \phi_s$) so the beam stays phase-stable;
- many proton machines also have a gamma-t jump: pulsed quadrupoles that
  briefly change the momentum compaction by perturbing the dispersion, so that
  the lattice $\gamma_t$ is pushed below the beam $\gamma$.

Measured or simulated phase programs in the Booster: $\phi_s$ about 71 deg
just before transition and about 111 deg after, rising to about 126 deg at
33 ms (read from figure) [booster_1973/02_p054-097 p. 88]; PIP-II 20 Hz:
about 55 deg before, jump to about 125 to 130 deg, rising to about 165 to
175 deg at the end (read from figures)
[pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 65, p. 73]. The
1973 Booster used delay lines in the beam-phase path for the "transition phase
jump control" and changed the sign of the radial position error at
transition [booster_1973/02_p054-097 p. 81, p. 97]. Measured RF voltage
program of the 2019 Booster (15 Hz, 0.4 to 8 GeV, $h = 84$, maximum 1.1 MV;
read from figure, approx.): about 1.1 MV from about 1 ms to 8 ms, falling to
about 0.75 MV at about 17 ms, a step up to about 0.9 MV at transition, about
0.7 MV at 25 to 28 ms, about 0.4 MV near 32 ms, then the bunch-rotation
spikes. Trim-quad currents, RF voltage and RF frequency curves are tuned
empirically to minimize loss at transition and control longitudinal
emittance; the settings were optimized for $4.5\times10^{12}$
[eldred_shiltsev_sc p. 2, p. 4].

Main Injector design programs (read from figures, approx.): 120 GeV antiproton
cycle with bucket area above 0.5 eV s, $\phi_s$ rises to about 40 to 45 deg
just before transition, jumps to about 135 deg at transition (about 0.24 s
from reset), flat, then to about 180 deg at flat top
[main_injector_1994/08_ch3.4-3.5_rf_extraction p. 304]; faster ramp cycle:
about 55 deg before, about 120 deg after, 125 to 130 deg until 0.5 s
[main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 91].
The planned MI low-level RF (numerically controlled oscillators) has a
dedicated phase-offset input for the "transition phase jump"; if the
oscillator is accurate enough phase and radial feedback could be dropped,
but non-repeatability of the bend field "may require feedback to cross
transition reliably" [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 312].

Note (not in source): a ring that stays below transition keeps
$0 < \phi_s < \pi/2$ over the whole cycle and needs neither the phase-jump
hardware nor the radial-loop sign change.

### Synchrotron frequency

Small-amplitude motion $\ddot\varphi + \Omega^2\varphi = 0$ with
[alpha_c_tutorial p. 27]

$$\Omega^2 = \omega_{rev}^2\,\frac{h\,|\eta|\,e\hat V_0|\cos\varphi_s|}{2\pi\beta c p},\qquad
\nu_s = \frac{\Omega}{\omega_{rev}},$$

written here with absolute values because the slide's sign of $\eta_c$ is
inconsistent with its p. 16 (see Conventions). $\omega_{rev}$ angular
revolution frequency (rad/s), $h$ harmonic number, $\hat V_0$ peak RF voltage
per turn (V), $\beta c p$ in eV with $e\hat V_0$ in eV. Nagaitsev-Lebedev write
the same as $\Omega_{s0} = \omega_0\sqrt{eV_0 q\eta/(2\pi mc^2\gamma\beta^2)}$
with $q$ the harmonic number [nagaitsev_lebdev_rcs p. 13].

Note (not in source): $\Omega \propto |\eta|^{1/2}$ at fixed voltage and phase.
At 8 GeV, $\gamma_t = 10$ gives $\Omega$ smaller by $\sqrt{0.0058/0.00102} = 2.4$
than $\gamma_t = 13.82$.

Measured and simulated synchrotron tunes through the cycle:

| Machine | Injection | Peak | Transition | After / at extraction | Origin |
|---|---|---|---|---|---|
| Booster 1973 (15 Hz) | near 0 | about 0.083 at 2 ms | 0 | about 0.004 from 17 to 25 ms | read from figure [booster_1973/02_p054-097 p. 88] |
| Booster (rookie book) | | about 28 kHz | 0 | about 2.5 kHz | read from figure [booster_rookie_book/01_p001-046 p. 29] |
| PIP-II Booster (20 Hz) | about 0.03 | about 0.036 at 1 ms | 0 | about 0.003 to 0.004 | read from figure [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 65] |
| Main Injector design, 120 GeV pbar cycle (8.9 to 120 GeV/c) | $f_s$ about 0.5 kHz | about 0.85 to 0.9 kHz at about 0.13 s | 0 at about 0.24 s | about 0.3 kHz just after, 0.13 to 0.2 kHz at flat top | read from figure [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 304] |
| Main Injector design, faster ramp | | about 0.98 kHz at about 0.12 s | 0 at about 0.17 s | about 0.27 kHz at 0.24 s, 0.08 kHz at 0.61 s | read from figure [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 91] |
| J-PARC RCS (below transition) | 0.0058 | | none | 0.0005; about 400 Hz near extraction | [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 288; jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 593] |
| J-PARC MR (imaginary $\gamma_t$) | 0.0026 | | none | 0.0001 | [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 288] |

### Bucket area

PD2 (MI chapter) [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 161]:

$$A_b = \alpha(\Gamma)\left[\frac{8R}{hc}\right]\sqrt{\frac{2E_sV}{\pi h|\eta|}}\quad[\mathrm{eV\,s}],$$

$R$ mean radius (m), $h$ harmonic number, $E_s$ synchronous energy (eV), $V$
peak ring voltage (V), $\alpha(\Gamma)$ the moving-bucket factor with
$\Gamma = \sin\phi_s$ (0.264 at $\phi_s = 34.5$ deg, 0.222 at 39 deg).

- With constant acceleration rate and RF voltage, the bucket area above
  transition is smallest at $\gamma = \sqrt3\,\gamma_t$
  [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 159]. For a
  ring that never crosses transition this point does not exist (note in the
  source page).
- Bucket area diverges as $|\eta| \to 0$; the adiabatic description fails
  near transition (PIP-II: "divergent near transition, not physical there")
  [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 65].
- PIP-II Booster RF program: bucket area 0.075 eV s before transition and
  about 1.5 times larger after [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 65].
- Main Injector design (read from figures, approx.): 120 GeV antiproton cycle,
  bucket area about 0.5 to 0.6 eV s at injection, growing towards transition,
  a vertical spike at transition, about 1.1 eV s just after, rising to about
  1.6 eV s late in the ramp [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 304];
  faster cycle: about 0.3 to 0.4 eV s before, spike to about 2.4 eV s at
  transition, about 0.6 eV s at 0.19 s
  [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 91].
  The MI needs at least 0.2 eV s of bucket to accept Booster beam
  [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303]; the present Booster
  is limited to about 0.08 eV s of bucket area early in its cycle, and after
  its own transition the cycle is too fast for controlled dilution
  [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 113].
  The 2022 memo sizes a faster (600 GeV/s) MI ramp for a 0.65 eV s bucket
  after transition, 7.5 MV in total, and gives a fundamental RF beam current
  up to 5.2 A after transition for the 240 GeV/s upgrade
  [syphers_eldred_rcs_design p. 43, p. 48].
- Momentum spread through a crossing cycle (MI, 95 % half width):
  $\pm0.2$ % at injection, about $\pm0.8$ % near transition, $\pm0.1$ % at
  extraction [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303]. The
  aperture and good-field region must hold the transition value: MI dipole
  good-field requirement (half width of the $10^{-4}$ region) for
  40$\pi$ mm mrad and 0.4 eV s is $\pm17$ mm at injection and $\pm19$ mm at
  transition [main_injector_1994/04_ch3.1a_magnets p. 149].

Note (not in source): at fixed $V$ and $\phi_s$, $A_b \propto |\eta|^{-1/2}$.
Small $|\eta|$ near extraction gives a large bucket area for the same
voltage. The RF voltage program over the 20 Hz ramp is on
`rf_acceleration_and_ramp.md`.

### Collective effects that change sign at transition

- Longitudinal space charge (capacitive impedance) defocuses the bunch below
  transition and focuses it above; an inductive impedance does the opposite
  [wei_ring_design/01_p001-028 p. 18; wei_ring_design/02_p026-050 p. 30].
  Below transition the bunch spread may push particles out of the bucket;
  compensation by stronger RF focusing or an inductive insert
  [wei_ring_design/02_p026-050 p. 30]. Tang's form [tang_ring_design p. 9-10]:

$$z'' + k_{z0}^2 z - \frac{K_L}{z_m^3}z = 0,\quad
k_{z0} = \sqrt{\frac{qV_{RF}f_{RF}\,\eta\cos\phi_s}{\bar R\beta^3\gamma m_0c^3}},\quad
K_L = -\frac{3}{2}\frac{gNr_c}{\beta^2\gamma^3}\eta ,$$

  with $\Delta Q_z = \frac34\frac{gNr_cR^2\eta}{\beta^2\gamma^3z_m^2Q_{z0}}$.
  $g$ geometry factor, $N$ number of particles, $r_c$ classical radius,
  $z_m$ presumably the bunch half-length, $Q_{z0}$ presumably the zero-current
  synchrotron tune (not defined in source). Sign convention not stated in
  Tang. "Almost all high-intensity strong-focusing synchrotrons work below
  transition without crossing it" [tang_ring_design p. 9].
- Negative-mass instability: from a capacitive (space-charge) impedance above
  transition, or from an inductive impedance below transition
  [wei_ring_design/01_p001-028 p. 18]. Example of the second case: J-PARC MR
  (imaginary $\gamma_t$) at 50 GeV, wall inductance, cured by raising the
  longitudinal emittance up to 10 eV s
  [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 233-234]. Microwave instability
  from capacitive (inductive) broadband impedance after (before) transition;
  from resistive impedance on both sides [wei_ring_design/01_p001-028 p. 18].
- Robinson stability: the cavity detuning sign changes at transition
  [tang_ring_design p. 12]. PD2 detunes the cavities above beam resonance
  below transition [protondriver2_2002/03_ch05_technical_systems p. 57]; in
  the MI above transition the cavity is detuned below resonance
  [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 161].
- Chromaticity: negative chromaticity is needed for damping (head-tail)
  instabilities below transition [wei_ring_design/02_p026-050 p. 26]; the
  transverse threshold contains $|(n-\nu_\perp)\eta + \xi_\perp|$, and below
  transition ($\eta<0$) the natural negative chromaticity helps
  [wei_ring_design/02_p026-050 p. 33]. PD2 writes the effective chromaticity
  $S = \xi + (\hat n - [\nu])\eta$ and finds $S \approx 30$ at injection
  [protondriver2_2002/02_ch04_beam_dynamics p. 47-48]. The MI sextupole
  ramps were computed for $\xi = -20$ below and $+20$ above transition
  [main_injector_1994/05_ch3.1b_magnets p. 201]; eddy currents in the beam
  pipe give a "natural" vertical chromaticity of $-55$ near 20 GeV, i.e. near
  MI transition [main_injector_1994/05_ch3.1b_magnets p. 200]. Below
  transition the MI resistive-wall coupled-bunch growth time rises from
  0.35 ms at $\xi = 0$ to 2 ms at $\xi = -20$ (8.9 GeV)
  [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 123].
  Measured chromaticity program of the 2019 Booster (read from figure,
  approx.): $Q'_x$ from about $-13$ at injection (minimum $-16$ at 3 ms) to
  about $-7$ at 16 ms, $-1$ at 17.5 ms, $+1$ at 19 ms, $+17$ to $+19$ at 26
  to 28.5 ms; $Q'_y$ about $-4.5$ until 17 ms, $-2.5$ at 18 ms, $+4$ at
  20 ms, about $+11$ to $+12$ at 21.5 to 22.5 ms. The zero crossing near
  17 to 19 ms coincides with transition (identification on the source page,
  not in the paper) [eldred_shiltsev_sc p. 3]. Measured injection loss
  grows about as $(Q'_{avg})^{1.9}$, and there is an intensity-dependent
  lower limit on operational chromaticity for coherent stability
  [eldred_shiltsev_sc p. 5].

### Instability thresholds proportional to |eta|

Longitudinal Keil-Schnell (Wei form) [wei_ring_design/02_p026-050 p. 33]:

$$\left|\frac{Z_\parallel}{n}\right| \le F_\parallel\frac{|\eta|B_fE_s}{e\beta^2I_0}\left(\frac{\Delta E}{E_s}\right)^2_{FWHM},$$

$B_f \le 1$ bunching factor (average over peak), $E_s$ total energy, $I_0$
average bunch current, $F_\parallel \approx 1$ for a parabolic distribution.
PD2 writes it with $I_{pk}$ and no $B_f$ [protondriver2_2002/02_ch04_beam_dynamics p. 46];
Tang as $|Z/n| \le 2\pi\beta^2E\sigma_\delta^2|\eta|F/(eI_0)$ [tang_ring_design p. 11].

Transverse (Sacherer): $|Z_\perp| \le F_\perp\frac{4B_fE_s}{e\beta\langle\beta_\perp\rangle I_0}
(\Delta E/E_s)_{FWHM}|(n-\nu_\perp)\eta + \xi_\perp|$
[wei_ring_design/02_p026-050 p. 33].

Electron-proton: $|Z_\perp| \le F_\perp\frac{4|\eta|E_s}{\sqrt\pi e^2\omega_0a\langle\beta_\perp\rangle}
\sqrt{\frac{B_fR_0r_e}{N_0}}(\Delta p/p)_{FWHM}$ [wei_ring_design/02_p026-050 p. 38].

Microwave growth rate above threshold
[protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 151]:

$$\frac{1}{\tau} = n\omega_0\sqrt{\frac{|\eta||Z_0^\parallel/n|I_{pk}}{2\pi\beta E_0}} .$$

Main Injector handbook forms (Gaussian momentum distribution), with
$\eta = \gamma_t^{-2} - \gamma^{-2}$, $\gamma_t = 21.8$, $E$ beam energy (eV),
$I_p$ peak and $I_b$ average bunch current (A), $\sigma_p/p$ rms momentum
spread, $R$ mean radius (m), $\nu_\beta$ betatron tune, $\xi$ chromaticity
[main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 130, p. 133]:

$$\left|\frac{Z_\parallel}{n}\right| = \frac{2\pi|\eta|(E/e)\beta^2}{I_p}\left(\frac{\sigma_p}{p}\right)^2,\qquad
\frac{R_\parallel}{Q} \le \frac{4|\eta|\beta^2(E/e)}{I_b}\left(\frac{\sigma_p}{p}\right)^2,$$

$$|Z_\perp| \le 4\sqrt{2\pi}\,\frac{E\,\nu_\beta\,\beta\gamma}{eRI_p}\left|(n-\nu_\beta)\eta - \xi\right|,\qquad
\frac{R_\perp}{Q} \le \frac{8\sqrt2\,\beta\gamma E\nu_\beta|\eta|}{e\pi RI_b}\frac{\sigma_p}{p}.$$

(Broadband longitudinal, narrowband longitudinal, broadband transverse,
narrowband transverse. The transverse broadband form applies for
$n > 2\pi/(\omega_0\sigma_\tau)$.) Budget at 8.9 GeV (MI injection, below
MI transition): $|Z_\parallel/n| = 36.9\ \Omega$, $|Z_\perp| = 500$ M$\Omega$/m
at 0.81 GHz; at 150 GeV 6.6 $\Omega$ and 10.1 G$\Omega$/m
[main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 133].
Note (not in source): at 8.9 GeV/c ($\gamma = 9.53$) the MI has
$\eta = 1/21.8^2 - 1/9.53^2 = 0.00210 - 0.01101 = -0.0089$, about the
$|\eta|$ a 474.2 m ring with $\gamma_t \approx 20$ would have at 8 GeV.

Values and consequences:

- At transition all these limits go to zero (the MI handbook: the
  longitudinal space-charge impedance, $-j\,12.3\ \Omega$ at 8.9 GeV, is below
  the microwave threshold "except near transition", where the budget goes to
  zero but the growth rate also goes to zero; the transverse budget stays
  finite at transition because of $\xi$
  [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 117, p. 133]): the MI longitudinal Keil-Schnell
  limit drops to 0 at transition (figure)
  [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 150]; the
  bunching factor falls to about 0.03 at transition (MI) [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 148-149]
  and about 0.05 in the 1973 Booster [booster_1973/02_p054-097 p. 88].
  (PIP-II plots the inverse quantity, peak about 21
  [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 65]; the 2019
  Booster measurement, also peak over average, gives about 2.7 at injection,
  about 10 at 15.5 ms, peak about 14.8 at about 16.8 ms (transition), about
  8 at 20 ms and about 6 at 30 to 33 ms, read from figure
  [eldred_shiltsev_sc p. 7]. Note (not in source): 14.8 peak over average is
  0.068 average over peak in Wei's convention.)
- PD2 (below transition all cycle): Keil-Schnell limit about 1075 $\Omega$ at
  3 ms, 200 $\Omega$ at 15 ms, about 50 $\Omega$ at 33 ms (extraction); the
  space-charge $|Z/n|$ falls from about 330 $\Omega$ (read from figure)
  [protondriver2_2002/02_ch04_beam_dynamics p. 48].
- J-PARC MR (imaginary $\gamma_t$): Keil-Schnell-Boussard limit 285 $\Omega$ at
  3 GeV with 10 eV s, 1.9 $\Omega$ at 50 GeV, 0.95 $\Omega$ for 5 eV s
  [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 273].
- With a given impedance the e-p threshold intensity scales as
  $(\Delta p/p)^2$ and is insensitive to chromaticity
  [wei_ring_design/02_p026-050 p. 38]; J-PARC notes weak Landau damping of
  e-p at the MR top energy, where $Q_s = 0.0001$
  [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 290].

Full treatment: `instabilities_and_impedance.md`.

## What happens at transition crossing

### Kinematics of the crossing

- $\eta \to 0$: synchrotron frequency goes to 0; synchrotron motion stops;
  the adiabatic condition fails [alpha_c_tutorial p. 27;
  booster_1973/02_p054-097 p. 88;
  pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 65].
- The bunch becomes very short and its momentum spread very large
  [trbojevic_transition_design p. 1]. PIP-II Booster simulation: rms bunch
  length minimum about 5 to 8 deg at transition (about 50 deg at
  injection); rms $\Delta p/p$ spike about $2.2\times10^{-3}$ (read from
  figures) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 65, p. 73].
- The large momentum spread at transition was a reason to put the Booster
  $\gamma_t$ "far enough below" extraction, so that it does not disturb the
  transfer [booster_1973/01_p001-053 p. 11].
- Space-charge (Laslett) tune shifts have a peak at transition because the
  bunch is short (MI figures) [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 148-149];
  in the PIP-II Booster the tune shift at transition (about $-0.06$) is
  smaller than at injection (about $-0.19$) (read from figure)
  [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 66]. In the
  2019 Booster measurement at $4.6\times10^{12}$ the vertical incoherent
  tune shift, computed from measured $N_p$, $\varepsilon_y$ and $B_f$, shows
  only a "small temporary increase" at transition, from about 0.12 at
  16.5 ms to about 0.14 at about 17 ms (read from figure), against a peak of
  0.65 about 1 ms after injection [eldred_shiltsev_sc p. 9]. At 4.2 GeV
  the $1/(\beta\gamma^2)$ factor outweighs the factor-15 bunching.
- Transverse size at transition: the vertical size is small, while the
  horizontal size is dominated by $D_x\,\delta p/p$ and becomes very large,
  so the Booster losses at transition are assumed to be at the horizontal
  aperture [eldred_shiltsev_sc p. 10]. After transition $\sigma_x$ at a
  monitor with $\beta_x = 6.0$ m, $D_x = 1.8$ m oscillates by about
  $\pm20$ % at twice the synchrotron frequency (longitudinal mismatch across
  transition, growing with intensity) [eldred_shiltsev_sc p. 6-7]. The
  emittance spikes that the ionization profile monitors show at transition
  are judged instrumental (the monitor's space-charge correction depends on
  $B_f$) [eldred_shiltsev_sc p. 7-8].

### Characteristic times (Wei)

Nonadiabatic time [wei_ring_design/01_p001-028 p. 17-18]:

$$T_c = \left(\frac{\pi E_s\beta^2\gamma_T^3}{qeV_{rf}|\cos\phi_s|\dot\gamma h\omega_s^2}\right)^{1/3},$$

$E_s$ particle energy, $qe$ charge, $V_{rf}$ peak RF voltage, $\phi_s$
synchronous phase, $\dot\gamma$ acceleration rate, $h$ harmonic number,
$\omega_s$ angular revolution frequency (as defined in the source). High
$\dot\gamma$ reduces complications.

Nonlinear (Johnsen) time: particles of different momenta cross at different
times [wei_ring_design/01_p001-028 p. 18]:

$$T_{nl} = \left|\alpha_1 + \frac{3\beta^2}{2}\right|\frac{\sqrt6\,\sigma_p\gamma_T}{\dot\gamma},$$

$\sigma_p$ rms momentum spread at transition. Longitudinal emittance growth
scales with $T_{nl}/T_c$. Remedies: a lattice with $\alpha_1 \approx -3\beta^2/2$,
lower RF voltage, faster crossing.

MI numbers (PIP-II era): $T_c \approx 1.5$ ms, $T_{nl} = 2.3$ ms; the nominal
bipolar jump keeps $|\gamma - \gamma_t| \ge 1 \sim 2\dot\gamma T_{nl}$ except
for about 0.5 ms [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 85-86].
MI crossing is dominated by nonlinear effects because of the large
longitudinal emittance after slip-stacking
[pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 85]. Without a jump
a low-energy tail forms after transition, the same at zero and full charge
(so nonlinear, not space charge), and exceeds the MI momentum aperture; a full
jump removes it and half the jump keeps the beam inside the aperture
[pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 87]. The 2022
memo shows the same picture at $E = 20.992$ GeV after transition: core
$\delta p/p$ within about $\pm0.005$, without the jump a tail to about
$-0.01$, $z$ within about $\pm0.5$ m (read from figure); these simulations
omit longitudinal space charge and $Z/n$, and the memo says that without
slip-stacking the longitudinal emittance is smaller and space charge at
transition needs study [syphers_eldred_rcs_design p. 45-47].

### Collective effects at crossing

- Self-field mismatch: below transition space charge defocuses, above it
  focuses, so the matched bunch shape changes suddenly at transition
  [wei_ring_design/01_p001-028 p. 17-18]. Emittance growth from a reactive
  impedance [wei_ring_design/01_p001-028 p. 18]:

$$\frac{\Delta S}{S} \approx \frac{h\hat I|Z_\parallel/n|}{3V_{rf}|\cos\phi_s|\sigma_\phi^2},$$

  $\hat I$ peak current at transition, $\sigma_\phi$ rms phase spread, $n$
  harmonic; exact for a parabolic distribution under space charge.
- Resistive impedance shifts the synchronous phase and causes growth; the jump
  in $\phi_s$ causes a severe beam-loading transient. Countermeasures: lower
  impedance, higher RF voltage, faster crossing
  [wei_ring_design/01_p001-028 p. 18].
- PIP-II Booster: before transition no emittance growth; at transition
  "almost instant growth": the short bunch induces a large voltage (peak
  about 250 kV) that distorts phase space in a few tens of turns, made worse
  by the absence of synchrotron motion; energy sag in the bunch centre and
  unrecoverable effective-emittance growth
  [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 74]. The
  measured impedance-induced phase shift before transition is about 2.3 deg
  per $10^{12}$ protons (read from figure)
  [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 71]. Cavity
  beam loading was not included and is significant near transition
  [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 75].
  The 2019 measurements attribute the threshold loss at transition most
  likely to longitudinal beam loading and the voltage induced by the large
  longitudinal impedance of the laminated vacuum chamber (the Booster
  magnets have no beam pipe), and more generally to "3D dynamics including
  transverse and longitudinal coherent instabilities"; ESME and BLonD
  simulations of $\gamma_t$ jumps for PIP-II were under way
  [eldred_shiltsev_sc p. 2, p. 4, p. 10].
- Negative-mass instability after crossing (above transition with space
  charge). Hardt criterion (blow-up when $\hat c \gtrsim 1$)
  [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 152]:

$$\xi\,n_{max}\left(\frac{r_p}{R}\right)^2\left(\frac{E_{rest}^{5/2}\beta_t^{7/6}}{h^{1/3}\omega_0^{4/3}\gamma_T^{2/3}}\right)
\left(\frac{N_b^2g_0^2|\tan\phi_s|^{1/3}}{S^{5/2}\dot\gamma^{7/6}}\right) = \hat c\,E_{crit},$$

  so $S_{th} \propto N_b^{4/5}\dot\gamma^{-7/15}$ (scaling derived on the
  source page and matching the printed numbers). The text on p. 155 says the
  threshold depends on emittance as $\varepsilon^{-3}$; Eq. (14.9) gives
  $S^{-5/2}$ [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 152, p. 155].
- Microwave instability right after transition; the peak harmonic of the
  growth is at $n_{max} = n_{1/2}/\sqrt3$, 88.6 GHz in the MI example
  [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 151].
- Transverse: head-tail at transition needs chromaticity that scales with
  intensity [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 80];
  sextupoles had to be added to the 1973 Booster to stop losses just before
  transition above $1.5\times10^{11}$ protons per pulse
  [booster_1973/02_p054-097 p. 57].

### Main Injector design case (1994 handbook, section 2.5)

Machine: 3319.4 m, 8.9 GeV/c injection ($\gamma = 9.53$) to 120 or 150 GeV,
$\gamma_t = 21.8$, $6\times10^{10}$ p/bunch at $h = 588$ (53 MHz), ramp
240 GeV/c/s nominal (about 167 to 168 GeV/c/s at transition) or a faster
parabola reaching 280 GeV/c/s before transition
[main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, p. 24;
main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 89, p. 93].

- Main Ring experience: bunches above about 0.2 eV s are significantly diluted
  and usually lose some beam. Cause: strong nonlinearity of the longitudinal
  motion and large momentum spread for about 10 ms around transition
  [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 89].
- Faster crossing is the first cure: the prototype dipole supply sustained
  nearly 300 GeV/c/s; reaching that rate at transition passes the transition
  region nearly twice as fast as the nominal MI ramp and nearly three times as
  fast as in the Main Ring, at the cost of more RF voltage early [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 89].
  The MI RF can give 240 kV per cavity at the transition frequency, 4.0 MV
  with one of 18 cavities off [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303].
- Simulation of a 0.2 eV s bunch [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 89-93]:

| Case | Ramp | Collective effects | Final emittance (eV s) | Loss |
|---|---|---|---|---|
| single particle | 280 GeV/c/s (fast) | none | 0.206 | |
| single particle | 240 GeV/c/s ramp, about 167 GeV/c/s at transition | none | 0.23 | |
| collective | fast | $6\times10^{10}$ p, $Z_\parallel/n = 5\ \Omega$ broadband | 0.213 (figure: about 0.210 to 0.211) | none stated |
| collective | 240 GeV/c/s | same | 0.221 (figure: about 0.221 to 0.222, peak about 0.224 after transition) | no loss, "significant dilution" |

  The emittance is flat before transition and jumps at transition with large
  oscillations (figures, approx.). The source says the collective model is
  simple, the numbers are not quantitative predictions, and real performance
  is likely worse [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 89, p. 93].
- Interpretation [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 93]: for MI parameters the single-particle pathologies
  are not the most important. The results reflect the shape mismatch from the
  discontinuity of longitudinal focusing: RF focusing keeps the same sign but
  the space-charge term changes sign at transition. Raising the RF voltage
  after transition cannot compensate, because there is not enough voltage at
  the intensities of interest.
- Bunch-area window [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 93-94, p. 113-114]: above about 0.2 eV s the limit is
  dilution and loss from nonlinear motion; below about 0.2 eV s "the
  intensity limit will most likely be negative mass instability" just after
  transition. The Booster delivered about 0.06 eV s in 1994 (0.1 eV s in
  Table 1.1, "a little optimistic"), so the MI must raise the emittance
  reproducibly to about 0.2 eV s by transition; 0.2 eV s can be taken
  through with 10 to 15 % dilution. Most dilution methods leave the peak
  current high (dense core); the most effective simple one is injecting with a
  phase error about equal to the bunch half-width [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 114].
- Cures kept as options [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 93-95]: (1) a $\gamma_t$ jump (next section) for
  the small-emittance, negative-mass-limited case; (2) focus-free crossing
  with second-harmonic RF, cheaper, for larger emittances: the second
  harmonic flattens the waveform peak so all particles receive the needed
  energy, bunches debunch slowly and re-form after transition, and the
  image-charge focusing discontinuity becomes symmetric about transition and
  partly cancels; demonstrated in Main Ring experiments with some operational
  improvement. It is less general than a jump. The MI design permits either;
  the decision was left to operating experience. Advantages of the MI over the
  MR that might make both unnecessary: 2 to 3 times faster ramp through the
  troublesome range, larger momentum aperture, lower longitudinal impedance.

Note (not in source): the about 10 ms of nonlinear motion in the 1994
handbook and the PIP-II-era $T_{nl} = 2.3$ ms, $T_c \approx 1.5$ ms for the
same ring (previous subsection) describe different beams (0.2 eV s single
batch versus slip-stacked beam) and different definitions; they are not a
conflict to be resolved.

Later outcome for the same ring: crossing with less than 0.3 % loss in
operation, a 0.2 % transition-loss budget in PIP-II, and the first-order
$\gamma_t$ jump adopted in the PIP-II baseline [eldred_valishev_rcs p. 12-13;
pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 81, p. 86].

### Operational knobs used in the present Booster (PIP-II)

[pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 72-76]

- RF voltage near transition raised to about 1.2 MV, above the 738 kV/turn
  maximum accelerating voltage, to reduce emittance growth mainly after
  transition (suppress tails) (p. 73).
- Phase jump size tuned to minimize momentum oscillations; phase jump delayed
  by 70 turns; a feedback like the radial loop damps bunch-length
  oscillations; quadrupole damper (p. 74).
- Second-order slip factor: optimum $\alpha' = -0.09$, $\eta' = -0.041$
  (consistency: $3\beta_{tr}^2/(2\gamma_{tr}^2) = 0.0485$ at $\gamma_t = 5.47$),
  set by the timing of the sextupole polarity flip; $\eta'$ versus
  horizontal chromaticity: about 0.21 at $\xi_x = -15$, 0.11 at 0, $-0.05$ at
  $+20$; optimum near $\xi_x \approx +19$ (read from figure) (p. 74-75).
- Tolerances: $\eta'$ within $\pm0.02$; phase-jump timing within $\pm5$ turns.
  "There is no reliable way to measure transition time and $\eta'$ at
  transition to this accuracy"; final setting is empirical (p. 75).
- Q-jump (see next section) raises $d\eta/dt$ by 1.8 (p. 73).

## Measured and simulated cost of transition crossing

| Machine and case | Energy, circumference, rate | Measured or simulated | Cost | Origin |
|---|---|---|---|---|
| Fermilab Booster, PIP-II, $6.5\times10^{12}$ (simulation $N_p = 6.79\times10^{12}$) | 0.8 to 8 GeV, 474.2 m, 20 Hz, $\gamma_t = 5.47$ | simulated (code benchmarked on Booster measurements) | $\varepsilon_L$ about 0.06 to about 0.12 eV s; about 98 % of particles within 0.1 eV s | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 72, p. 76] |
| Fermilab Booster | 0.4 to 8 GeV, 474.2 m, 15 Hz | measured, qualitative | "200 kV deceleration near transition where the bunch is shortest; after transition this causes large longitudinal emittance growth" | [eldred_valishev_rcs p. 6] |
| Fermilab Booster, 2019 studies, up to $6\times10^{12}$ | 0.4 to 8 GeV, 474.2 m, 15 Hz, $\gamma_t = 5.478$ | measured (beam current toroid, BLM cross-check) | loss at transition below about 0.5 % | [eldred_shiltsev_sc p. 4] |
| same, $7\times10^{12}$ (record injected intensity) | same | measured | loss at transition about 7 % ("quickly", threshold-like above $6\times10^{12}$); total cycle loss about 15 % | [eldred_shiltsev_sc p. 4] |
| same, 19-turn injection (about $6.5\times10^{12}$ injected) | same | measured, read from figure | intensity step from about 5.92 to about 5.75 ($10^{12}$) at about 20 ms, about 5.67 by 25 ms | [eldred_shiltsev_sc p. 3] |
| same, nominal $4.5\times10^{12}$ | same | measured | total cycle loss $4.2\pm0.5$ %, mostly at injection; transition loss small at optimal tune-up | [eldred_shiltsev_sc p. 4, p. 10] |
| Fermilab Booster, 1973 | 0.2 to 8 GeV, 474.2 m, 15 Hz | measured | losses just before transition above $1.5\times10^{11}$ p/pulse without sextupoles | [booster_1973/02_p054-097 p. 57] |
| Main Injector, PD2 upgrade, 0.35 eV s bunch, no jump | 8 to 120 GeV, 3319.4 m, $\gamma_t = 21.6$ | simulated (tracking, no NMI) | loss 0.74 %, final rms 0.101 eV s | [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 156] |
| same, with $\gamma_t$ jump | | simulated | loss 0, final rms 0.077 eV s | [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 156] |
| same, 0.38 eV s, no jump | | simulated | loss 1.39 % | [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 156] |
| same, 0.40 eV s, no jump | | simulated | loss 1.94 % | [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 156] |
| same, inductive insert | | simulated | marginal benefit | [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 156] |
| Main Injector, Hardt estimate | $N_b = 6\times10^{10}$ / $30\times10^{10}$, 240 GeV/s | analytic | bunch area must exceed 0.081 / 0.29 eV s, or crossing 15.8 times faster | [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 152] |
| Main Injector, acceptance window | | analytic and simulation | longitudinal emittance squeezed between NMI limit (about 0.3 eV s) and nonlinear limit (about 0.4 eV s); a 2-unit jump in 0.5 ms removes loss up to 0.4 eV s | [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 154-155] |
| Main Ring (MR) operating experience, quoted in MI handbook | 8 to 150 GeV, 6283 m | measured, qualitative | bunches above about 0.2 eV s "significantly diluted" and usually some loss; about 10 ms of nonlinear motion | [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 89] |
| Main Injector 1994 design, 0.2 eV s, $6\times10^{10}$ p/bunch, $Z_\parallel/n = 5\ \Omega$ | 8.9 to 120 GeV/c, 3319.4 m, $\gamma_t = 21.8$, 240 GeV/c/s ramp | simulated | 0.2 to 0.221 eV s (+10.5 %), no loss | [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 89, p. 93] |
| same, fast ramp | 280 GeV/c/s | simulated | 0.2 to 0.213 eV s (+6.5 %) | [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 93] |
| same, single particle only | 240 / 280 GeV/c/s | simulated | 0.23 / 0.206 eV s | [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 93] |
| Main Injector 1994 design, planning value | | estimate | about 0.2 eV s needed against negative-mass instability, crossed with 10 to 15 % dilution | [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 114] |
| Main Injector, PIP-II | 8 to 120 GeV, 3319.4 m, 0.7 to 1.2 s cycle | budget | transition losses 0.2 % | [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 81] |
| Main Injector (operation) | | measured | crosses at 19 GeV with < 0.3 % loss; slip-stacking triples $\varepsilon_L$ and makes crossing harder | [eldred_valishev_rcs p. 12-13] |
| Main Injector, PIP-II jump, 2022 memo | 8 to 120 GeV, 3319.4 m | simulated, no longitudinal space charge or $Z/n$ | without jump a low-momentum tail to $\delta p/p \approx -0.01$ after transition; with jump none (read from figure) | [syphers_eldred_rcs_design p. 45-47] |
| Fermilab Booster above PIP-II intensity | 0.8 to 8 GeV, 474.2 m, 20 Hz | expectation | "collective effects may give prohibitive losses at transition crossing" above $6.5\times10^{12}$ | [syphers_eldred_rcs_design p. 5] |
| AGS, CERN PS, SPS, KEK PS, FNAL Booster | | measured, qualitative | beam loss and emittance growth; SPS raised injection energy to avoid transition for intense single bunches | [wei_ring_design/01_p001-028 p. 17] |
| AGS, PS, SPS, KEK PS | | measured, qualitative | negative-mass and microwave instabilities; cured by lower impedance and better bunching factor | [wei_ring_design/02_p026-050 p. 33] |
| Generic (KAON factory study) | | | "a few percent" loss even with jumps | [gupta_transition_design p. 1] |

Note (not in source): the percentages in the MI 1994 rows are my arithmetic
from the printed emittances. The measured Booster transition losses
(2019) are for 0.4 GeV injection and 15 Hz; no source gives a measured loss
at transition for the Booster in its PIP-II configuration (0.8 GeV, 20 Hz),
for which the PIP-II cost is given only as simulated emittance growth.

### Measured transition losses in the present Booster (2019 studies)

[eldred_shiltsev_sc p. 2-4, p. 10-11]

Machine during the studies: 474.2 m, 0.4 to 8 GeV, 15 Hz, $h = 84$,
maximum 1.1 MV, $\gamma_t = 5.478$ crossed 17 ms into the 33.3 ms ramp,
24 FOFDOOD cells of 96 deg, $\beta_{max}$ 33.7 / 20.5 m, $D_{max}$ 3.2 m,
nominal $4.5\times10^{12}$ in 81 bunches, longitudinal emittance (95 %)
about 0.08 eV s at injection growing "somewhat" through the cycle, no
dedicated $\gamma_t$-jump system (p. 2).

Three kinds of loss were separated (p. 4):

1. Intensity-independent loss of about 1 to 2 % at injection (notch
   clearing, $1.4\pm0.4$ %).
2. Loss of order 5 % shortly after injection, attributed to space charge,
   fitted over the first 8 ms by
   $\Delta N_p/N_p = 0.01 + 0.07\,(N_p/7\times10^{12})^3$.
3. Threshold-like loss of order 5 % during and after transition above
   $N_p = 6\times10^{12}$: below about 0.5 % up to the threshold, then
   quickly about 7 % at $7\times10^{12}$. Transition settings were
   optimized for $4.5\times10^{12}$ and not retuned during the study.

At nominal intensity losses occur mostly at injection; at higher intensity
loss at transition dominates (p. 3). The mechanism differs from the
injection loss; most likely longitudinal beam loading and the voltage
induced by the laminated-chamber impedance (p. 4). Losses at transition are
assumed to be at the horizontal aperture, where $D_x\,\delta p/p$ dominates
the beam size (p. 10).

Note (not in source): Fig. 4 of the source (19-turn injection, read from
figure) shows a step from about 5.92 to about 5.75 ($10^{12}$) at about
20 ms on a time axis where injection is at about 2 ms, i.e. at transition;
that is 2.9 % of the beam, and 4.2 % to the 5.67 at 25 ms. 19 turns at
$0.34\times10^{12}$ per turn is $6.5\times10^{12}$ injected (p. 2),
consistent with the threshold behaviour.

Loss-power budget (p. 3, p. 10-11). The administrative limit is
$W = 525$ W (35 J per cycle at 15 Hz), typically about 1 W per metre of
circumference. The allowed fractional loss at kinetic energy $E_k$ is

$$\frac{\Delta N_p}{N_p} = \frac{W}{(1-\eta_{coll})N_pE_kf_0},$$

$\eta_{coll}$ the collimation efficiency (fraction of losses directed into
absorbers; the source writes $\eta$), $f_0$ the cycle rate. For
$4.5\times10^{12}$ at 15 Hz this is 13 % at injection (0.4 GeV), 1.2 % at
transition (4.2 GeV) and 0.6 % at extraction.

Note (not in source): the same formula for the replacement ring with
$W = 474.2$ W (1 W/m), $N_p = 8\times10^{12}$, $f_0 = 20$ Hz,
$\eta_{coll} = 0$: $N_pf_0 = 1.6\times10^{14}$ s$^{-1}$; at 0.8 GeV
($1.282\times10^{-10}$ J) $474.2/(1.6\times10^{14}\times1.282\times10^{-10}) = 2.3$ %;
at 4.2 GeV 0.44 %; at 8 GeV 0.23 %. A crossing ring at this intensity
would have to keep transition loss well below 0.5 % (times
$1/(1-\eta_{coll})$), against the measured 7 % at $7\times10^{12}$ in the
present Booster. Full treatment of loss budgets: `collimation_and_beam_loss.md`.

Note (not in source): what the MI numbers mean for a Booster-size ring. The
MI crosses at $\gamma_t = 21.8$ with a 0.2 eV s bunch and a 240 to
280 GeV/c/s ramp. In the present Booster at 20 Hz the cost is a doubling,
0.06 to 0.12 eV s (PIP-II simulation, table above), i.e. far larger relative
growth than the MI's 6 to 11 %, for bunches below the 0.2 eV s that the MI
handbook names as the negative-mass safe size. A new 0.8 to 8 GeV ring that
crossed transition would be in the small-bunch, negative-mass-limited regime;
the references give no case of a Booster-class ring crossing transition
without emittance growth of this order. The measured Booster loss threshold
near $6\times10^{12}$ [eldred_shiltsev_sc p. 4] lies below the
$8\times10^{12}$ of requirement 13.

## Gamma-t jump systems

Principle: pulsed quadrupoles change the dispersion in the dipoles for a short
time, so $\gamma_t$ moves quickly past $\gamma$; the effective crossing rate
$|\dot\gamma - \dot\gamma_T|$ can be many times $|\dot\gamma|$
[alpha_c_tutorial p. 26; wei_ring_design/01_p001-028 p. 18]. Quadrupoles in
$\pi$ doublets at high dispersion are common; for rings that must cross
(RHIC), an optically matched jump with several quad families at different
dispersion is preferred [wei_ring_design/01_p001-028 p. 18].

Note (not in source): from $\alpha_c = \gamma_t^{-2}$,
$\Delta\alpha_c \approx -2\Delta\gamma_t/\gamma_t^3$ for small jumps (note on
the PD2 MI source page). For the MI, $\Delta\gamma_t = 2$ at
$\gamma_t = 21.6$ is $\Delta\alpha_c \approx -3.97\times10^{-4}$.

| System | Ring | Hardware | Jump | Rate | Side effects | Origin |
|---|---|---|---|---|---|---|
| MI first-order jump (PD2 design, PIP-II baseline) | MI, 3319.4 m, 8 to 120 GeV, $\gamma_t = 21.6$ | 8 pulsed quad triplets (24 quads); two quads in the arc and one of twice the integrated strength in the straight, $\pi$ phase advance between quads; each triplet optically closed | $\gamma_t$ from $+1$ to $-1$ (about 0.25 per triplet) in 0.5 ms; PIP-II profile 21.6 to 22.6 to 20.65 to 21.6 over 10.5 ms (read from figure) | 4000 s$^{-1}$, about 17 times the ramp (PD2), 16 times (PIP-II) | $\Delta D_{max} \approx 1$ m; 15 of 24 locations needed retrofits | [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 174-175; pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 86, p. 181] |
| MI jump, 1994 handbook requirement | MI, 3319.4 m, $\gamma_t = 21.8$ | pulsed quads changing dispersion, not tune; matched design (Visnjic, TM-1888): gradient changes in groups of three focusing quads 180 deg apart in betatron phase, giving only local dispersion and beta waves; doublet schemes (Bogacz-Ng MI Note-107; Peggs-Tepikian-Trbojevic, RHIC) as alternatives; fallback: quad correction coils or an unmatched jump "similar to that in the Booster" | about 1 unit | in about 1 ms, about 1/10 of the about 10 ms nonlinear time, "an order of magnitude faster than the ramp" | free beam pipe at the right lattice points may be lacking; the jump does not completely remove the space-charge focusing discontinuity, some dilution remains | [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 94-95] |
| MI jump, Eldred-Valishev summary | same | pulsed triplets | 0.5 unit in PIP-II; 1.0 possible but may need optics compensation | | | [eldred_valishev_rcs p. 12-13] |
| MI jump, 2022 upgrade memo | same, $\gamma_t = 21.6$ | 4 sets of pulsed triplets, each two quads in the arc and one of twice the integrated strength in the dispersion-free straight | $\gamma_t$ 21.6 up to 22.2 at about 5 ms, down to about 21.1 by 5.5 ms, back to 21.6 (read from figure); beam $\gamma$ 20.3 to 23.0 over the 10 ms plotted | "almost 10 times faster" crossing | $Q_x$ moves between about 0.425 and 0.457 during the jump, $Q_y$ about 0.415 to 0.410 (read from figure) | [syphers_eldred_rcs_design p. 45, p. 47] |
| Booster Gamma-T | Booster, 474.2 m | 12 pulsed quads (6 F, 6 D) in even short straights | rapid reduction of $\gamma_t$ | crossing 25 times faster | phase-jump timing moved nearly 1 ms earlier; little or no net tune shift; helps against phase-space dilution and bunch-length oscillations, not against microwave or negative-mass instability | [booster_rookie_book/02_p047-086 p. 47] |
| Booster 1973 plan | Booster | tune jump with pulsed quads in the 1.2 m straights | | | | [booster_1973/01_p001-053 p. 13] |
| Booster, 2019 operation | Booster, 474.2 m, 15 Hz | "no dedicated $\gamma_t$-jump system"; trim-quad currents, RF voltage and RF frequency curves tuned to minimize loss | | | threshold loss above $6\times10^{12}$ remains | [eldred_shiltsev_sc p. 2, p. 4] |
| PIP-II Q-jump | Booster, 20 Hz | the 24 existing trim quads in the short straights ($\beta_x = 34$ m), switched from + to $-$ current at 1.58 kG/ms (170 V, 63.7 A/ms) | $d\alpha/dn = 7.56\times10^{-6}$ per turn, 200-turn ramp | $d\eta/dt$ times 1.8 | $\Delta Q_x \approx 0.09$ ($\pm0.045$) | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 72-73] |
| AGS jump | AGS | pulsed quads | $\gamma_t$ on momentum from about 8.45 to about 10.1 (read from figure) | | lattice distortion limits aperture; correction with existing sextupoles partly successful; $\alpha_1$ rises from 2.5 to 16 (sextupoles on) or 90 (off) | [wei_ring_design/01_p001-028 p. 18] |

Engineering of the MI pulsed quads and power supply
[protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 174-188]: GTO
switch with a 1 kHz resonant pulse-forming circuit; pulsed quad 0.85 T
integrated (as listed in the source page), 200 A, 400 $\mu$H, at most 17 in
long; Inconel 718 beam pipe, 0.025 in wall (4.89 by 2.09 in elliptical);
maximum instantaneous pipe power about 7300 W; circuit $Q \approx 13.5$.
Rule: keep the jump rate at least an order of magnitude above the ramp rate
[protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 174].

Note (not in source): PIP-II check on the source page: at transition
$d\gamma/dn = 0.738/938.27 = 7.9\times10^{-4}$ per turn, so
$d\eta/dn = 2\gamma_t^{-3}d\gamma/dn = 9.6\times10^{-6}$; adding
$7.56\times10^{-6}$ gives a factor 1.79, matching 1.8; and
$\dot\gamma \approx 0.49$ ms$^{-1}$, matching Table 2.19's 0.5 ms$^{-1}$
[pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 73, p. 78].

Note (not in source): rate of the 1994 MI requirement against the ramp. At
167 GeV/c/s, $\dot\gamma = \dot p/(m_pc) = 167/0.938 = 178$ s$^{-1}$; at
280 GeV/c/s, 298 s$^{-1}$. A jump of 1 unit in 1 ms is 1000 s$^{-1}$, i.e.
5.6 or 3.4 times the beam's $\dot\gamma$. The handbook's "order of magnitude"
therefore refers to the time scale (1 ms against the about 10 ms of nonlinear
motion), not to $\dot\gamma_t/\dot\gamma$. The later PD2 design asks for 2
units in 0.5 ms, 4000 s$^{-1}$, about 17 times the ramp (row above).

Note (not in source): rate in the 2022 memo figure. The fast part of the
jump, 22.2 to 21.1 between about 5 and 5.5 ms, is about 1.1 units in
0.5 ms, 2200 s$^{-1}$; the beam goes from $\gamma$ = 20.3 to 23.0 in 10 ms,
270 s$^{-1}$; ratio about 8, consistent with "almost 10 times faster"
[syphers_eldred_rcs_design p. 45, p. 47].

Alternative crossing method: focus-free crossing with a second-harmonic RF
system. PD2 mentions it without study (good against nonlinear effects,
unknown against collective effects)
[protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 174]; the 1994
MI handbook describes it as demonstrated in Main Ring experiments and suited
to large emittances where the peak current is below the microwave and
negative-mass thresholds
[main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 94-95].

A ring that stays below transition needs none of this hardware (no pulsed
quads, no phase-jump timing, no chromaticity flip)
[alpha_c_tutorial p. 26; booster_rookie_book/02_p047-086 p. 47], and no
second-harmonic system for focus-free crossing
[main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 94-95].

## Margin from transition and consequences of small |eta|

### What the sources require or choose

| Source | Requirement or choice | Origin |
|---|---|---|
| PD2 | $\gamma_t > 9.5$, $\alpha < 0.011$; achieved 13.8, "comfortably larger than 9.5" | [protondriver2_2002/01_ch01-03_layout_optics p. 23, p. 29] |
| 2022 Fermilab RCS (570 m, 2 to 8 GeV, 20 Hz; 12 GeV option) | $\alpha_c = 3.0\times10^{-3}$ ($\gamma_t = 18.26$) "to avoid transition crossing"; no margin rule stated; a 12 GeV, 20 Hz option with 1.4 T dipoles is tabulated ($\gamma = 13.79$), the source does not restate $\alpha_c$ for it | [syphers_eldred_rcs_design p. 36-37, p. 39-40] |
| Padidar (637 m, about 1 to 8 GeV) | $\alpha_c < 5.5\times10^{-3}$ "necessary to avoid a loss of longitudinal focusing when accelerating the beam from about 1 GeV to about 8 GeV"; optimum found about $0.6\times10^{-3}$ ($\gamma_t \approx 40$; derived from a figure on the source page, one pixel of reading error is about $0.3\times10^{-3}$) | [padidar_lattice_optimization p. 3, p. 9, p. 17, p. 19] |
| Tang | $\gamma_t$ "significantly larger than extraction energy to guarantee sufficient longitudinal acceptance"; no number | [tang_ring_design p. 7] |
| J-PARC RCS (0.4 to 3 GeV) | $\gamma_t = 9.14$ chosen much higher than top $\gamma = 4.2$ for longitudinal matching to the MR and "easier RF operation", accepting a longer circumference | [jparc_tdr/01_ch1_overview_and_contents p. 51; jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119] |
| J-PARC MR | "favorable to place the transition energy, where the phase focusing becomes zero, well above the top energy"; imaginary $\gamma_t$ chosen; $\alpha_c$ knob $-0.0022$ to $+0.0022$ | [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 232, p. 239-240] |
| Booster 1973 (crossing machine) | $\gamma_t$ far enough below extraction that the large momentum spread and small synchrotron frequency at transition do not disturb transfer | [booster_1973/01_p001-053 p. 11] |
| Tang (alternative) | extraction just below transition as an alternative to bunch rotation | [tang_ring_design p. 17] |
| Wei | near-transition operation for short bunches needs control of $\alpha_1$ | [wei_ring_design/01_p001-028 p. 7] |

Ratios $\gamma_t/\gamma_{ext}$ chosen (Note, not in source): PD2
$13.82/9.526 = 1.45$; Nagaitsev-Lebedev $15.17/9.526 = 1.59$; Chou
$18.6/9.526 = 1.95$; 2022 Fermilab RCS $18.26/9.526 = 1.92$ at 8 GeV and
$18.26/13.79 = 1.32$ for its 12 GeV option if $\alpha_c$ is unchanged; Padidar limit $13.48/9.526 = 1.42$; J-PARC RCS
$9.14/4.197 = 2.18$; Eldred-Valishev RCS (11 GeV, $\gamma = 12.72$)
$14.3/12.72 = 1.12$ if 12.5 GeV is kinetic, $13.3/12.72 = 1.05$ if total.

### Effects of small |eta| near extraction

- Synchrotron frequency falls as $|\eta|^{1/2}$: J-PARC RCS from several kHz to
  400 Hz near extraction; bunch-to-bucket synchronization must start during
  acceleration and takes about 8 ms
  [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 593-595].
- Frequency and orbit control: "slippage factors are relatively small because
  of the high-transition-energy lattice"; dipole field accuracy of order
  $10^{-4}$ and the frequency program must be as accurate; a frequency step
  of 300 Hz at 5 ms after injection in the RCS corresponds to a 2.5 mm orbit
  error [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 587-588].
- Debunching at flat top takes about 100 ms in the J-PARC MR because of the
  small slip factor [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 273].
- Keil-Schnell and e-p thresholds fall in proportion to $|\eta|$; PD2's
  Keil-Schnell limit is lowest late in the cycle (about 50 $\Omega$ at 33 ms)
  [protondriver2_2002/02_ch04_beam_dynamics p. 48]. Coupled-bunch modes driven
  by HOMs late in the cycle behave like those in a storage ring (long drift
  times) [protondriver2_2002/02_ch04_beam_dynamics p. 50].
- Bucket area at fixed voltage grows as $|\eta|^{-1/2}$ (formula above).

### Effects of large |eta| at injection

- Chromaticity is not effective for Landau damping: PD2, $\xi_y = -20$
  reduces the form factor by only about 5 %
  [protondriver2_2002/02_ch04_beam_dynamics p. 49].
- PIP-II: the smaller $|\eta|$ at 0.8 GeV (compared with 0.4 GeV) gives a long
  bunching time, so adiabatic bunching is avoided by injecting with RF on;
  the lower slip factor lowers the voltage needed for longitudinal focusing,
  so the peak voltage at 20 Hz stays about the same as at 15 Hz
  [pip2_cdr/01_ch1-2.1_goals_linac p. 7;
  pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 64].

## Comparison of machines

All energies kinetic unless stated. $\eta$ values are printed in the source
unless marked (N) for my arithmetic with $\eta = 1/\gamma_t^2 - 1/\gamma^2$.

| Machine | Energy range (GeV) | C (m) | Rep. rate | $\nu_x$ | $\gamma_t$ | $\alpha_c$ | $\eta$ inj / ext | Crosses? | Origin |
|---|---|---|---|---|---|---|---|---|---|
| Fermilab Booster (1973 design) | 0.2 to 8 | 474.2 | 15 Hz | 6.7 | 5.446 (SYNCH 5.445831) | 0.0337 (N) | | yes, about 4.2 GeV, about 15 ms | [booster_1973/01_p001-053 p. 10-14; booster_1973/02_p054-097 p. 88] |
| Fermilab Booster (rookie book) | 0.4 to 8 | 474.2 | 15 Hz | | 5.45 | | | yes, about 4.2 GeV at about 17 ms | [booster_rookie_book/01_p001-046 p. 3, p. 29] |
| Fermilab Booster, PIP-II | 0.8 to 8 | 474.2 | 20 Hz | | 5.47 | | $-0.258$ / $+0.022$ (N) | yes, about 12 ms of 25 ms | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 65, p. 78] |
| Fermilab Booster (2019 studies) | 0.4 to 8 | 474.20 | 15 Hz | 6.78 (injection) | 5.478 | 0.0333 (N) | $-0.458$ / $+0.022$ (N) | yes, 4.2 GeV at 17 ms of 33.3 ms | [eldred_shiltsev_sc p. 2, p. 5] |
| BAR note (Booster value) | | 474.2 | | | 5.4783 | | | yes | [bar_rf_booster_tunnel p. 11] |
| PD2 8 GeV ring | 0.6 to 8 | 474.2 | 15 Hz | 11.747 (11.880 tuned) | 13.82 (13.758 optics table) | $5.251\times10^{-3}$ ($5.28\times10^{-3}$ optics) | $-0.3668$ / $-0.0058$ | no | [protondriver2_2002/02_ch04_beam_dynamics p. 48, p. 51; protondriver2_2002/01_ch01-03_layout_optics p. 28-29, p. 40] |
| PD2 alternative MM | 0.6 to 8 | 474.2 | 15 Hz | 9.048 | 12.349 | 0.0066 | | no | [protondriver2_2002/01_ch01-03_layout_optics p. 40] |
| PD2 alternative IG | 0.6 to 8 | 474.2 | 15 Hz | 8.366 | $12.9\,i$ (N) | $-0.006$ | | no | [protondriver2_2002/01_ch01-03_layout_optics p. 40, p. 42] |
| Chou (Project X RCS) | 2 to 8 | 505.294 | not given | 11.98 | 18.6 | $2.89\times10^{-3}$ (N) | $-0.099$ / $-0.0081$ (N) | no | [chou_rcs p. 1-2] |
| Nagaitsev-Lebedev | 2 to 8 | 553.2 | 10 Hz | 18.42 | 15.17 (N, from $T_t = 13.3$ GeV) | $4.34\times10^{-3}$ (N) | $-0.098$ / $-0.0067$ (N) | no | [nagaitsev_lebdev_rcs p. 3] |
| ICD-2 (Eldred table) | 2 to 8 | 553 | 10 Hz | | transition energy 12 GeV | | | no | [eldred_valishev_rcs p. 7] |
| Eldred-Valishev RCS | 1 to 11 | 600 | 15 Hz | 16.8 | 14.3 or 13.3 (N, from 12.5 GeV; Table 1 says 13 GeV) | 0.0049 or 0.0056 (N) | | no | [eldred_valishev_rcs p. 7, p. 19] |
| 2022 Fermilab example RCS | 2 to 8 (12 GeV option) | 570 ($\le 570$ in Table IV) | 20 Hz | not given | 18.26 (N) | $3.0\times10^{-3}$ | $-0.099$ / $-0.0080$ (N) | no | [syphers_eldred_rcs_design p. 32, p. 37] |
| 2022 Fermilab accumulator ring (option) | 2 (storage, no ramp) | 570 | | not given | 11.04 (N) | $8.2\times10^{-3}$ | $-0.094$ at 2 GeV (N) | no | [syphers_eldred_rcs_design p. 37] |
| Padidar integrable RCS | about 1 to about 8 | 637.05 | | | $\ge 13.5$ (constraint); about 40 at optimum (from figure) | $\le 5.5\times10^{-3}$; about $0.6\times10^{-3}$ | | no | [padidar_lattice_optimization p. 3, p. 9, p. 17] |
| J-PARC RCS | 0.4 to 3 | 348.333 | 25 Hz | 6.68 | 9.14 (also 9.17, 8.95) | 0.012 (also 0.0125) | $-0.479$ / $-0.058$ (p. 587); $-0.48$ / $-0.047$ (p. 288) | no | [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119, p. 122; jparc_tdr/01_ch1_overview_and_contents p. 49; jparc_tdr/13_ch10b_parameter_list p. 778; jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 587; jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 288] |
| J-PARC MR | 3 to 50 | 1567.5 | about 0.3 Hz (3.53 s) | 22.25 | $31.6\,i$ (printed $-31.6$) | $-0.001$ (knob $\pm0.0022$) | $-0.044$ / $-0.0013$ (p. 587); $-0.058$ / $-0.0013$ (p. 288) | no | [jparc_tdr/01_ch1_overview_and_contents p. 52; jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 234, p. 240; jparc_tdr/13_ch10b_parameter_list p. 778] |
| Fermilab Main Injector | 8 to 120 | 3319.419 | 1.2 to 1.33 s ramp (PIP-II), 240 GeV/s | | 21.6 | | | yes, 19 GeV | [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 159, p. 174; eldred_valishev_rcs p. 12-13] |
| Fermilab Main Injector (1994 handbook) | 8.9 GeV/c to 120 / 150 GeV/c | 3319.419 (MAD: 3319.390644) | 1.5 s (120 GeV) to 2.4 s (150 GeV) minimum cycle | 26.425 | 21.8 (Table 1-1); 21.599969 (MAD) | $2.14335\times10^{-3}$ (MAD) | $-0.0089$ (N, $\gamma_t = 21.8$) at injection / $+0.0021$ at 150 GeV (N) | yes, $p \approx 20.4$ GeV/c | [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9; main_injector_1994/12_appendix_lattice_files p. 529] |
| Trbojevic example | up to 150 (abstract) | 3071 | | slightly above 18 | $18.27\,i$ | $-3.0\times10^{-3}$ (N) | | no | [trbojevic_transition_design p. 1, p. 3] |
| Teng NAL example | 400 | | | about 17.75 | $\gamma_t^2 = -1811$ / $-4778$ | $-5.5\times10^{-4}$ / $-2.1\times10^{-4}$ (N) | | no | [teng_transition_design p. 11-16] |
| AGS (gold beam data) | | | | | about 8.45, jump to about 10.1 | | | yes | [wei_ring_design/01_p001-028 p. 18] |

Peak lattice functions of the designs that avoid transition (to judge the
cost in peak beta, requirement 10):

| Design | $\gamma_t$ | $\beta_{x,max}$ / $\beta_{y,max}$ (m) | $D_{max}$ (m) | Origin |
|---|---|---|---|---|
| PD2 base | 13.758 | 15.141 / 20.332 | 2.523 | [protondriver2_2002/01_ch01-03_layout_optics p. 40] |
| PD2 MM (table) | 12.349 | 19.225 / 20.695 | 4.334 | [protondriver2_2002/01_ch01-03_layout_optics p. 40] |
| PD2 MM (text) | raised (no number) | about 26 / about 30 | about 3 | [protondriver2_2002/01_ch01-03_layout_optics p. 42] |
| PD2 IG | $12.9\,i$ | 41.363 / 36.120 | 2.809 / $-3.819$ | [protondriver2_2002/01_ch01-03_layout_optics p. 40] |
| Chou | 18.6 | 15.6 / 16.2 | 2.4 | [chou_rcs p. 2] |
| 2022 Fermilab RCS (570 m) | 18.26 | 19 / 19 | 0.7 | [syphers_eldred_rcs_design p. 37] |
| 2022 Fermilab accumulator ring (570 m, 2 GeV) | 11.04 | 32 / 32 | 3.3 | [syphers_eldred_rcs_design p. 37] |
| Nagaitsev-Lebedev | 15.17 | about 14.5 to 15 in regular cells (read from figure); $\sqrt{\beta_x\beta_y}$ raised from 5.5 to 20.5 m at the foil | about 0.6 (read from figure) | [nagaitsev_lebdev_rcs p. 3-4] |
| Eldred-Valishev | 14.3 or 13.3 | 13 (arcs), 30 (straights) | 1.2 | [eldred_valishev_rcs p. 19] |
| J-PARC RCS | 9.14 | 26.3 (table) | 5.555 | [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119, p. 122] |
| J-PARC MR | $31.6\,i$ | about 35 to 39 (read from figure) | about 3.0 / $-1.25$ | [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 236-238] |
| Trbojevic example | $18.27\,i$ | 75 / 78 | $\pm2.7$ | [trbojevic_transition_design p. 3] |
| Main Injector (crosses; for scale) | 21.60 | 60.0 / 63.1 | 1.972 | [main_injector_1994/12_appendix_lattice_files p. 529] |
| Present Booster (crosses; for scale) | 5.478 | 33.7 / 20.5 | 3.2 | [eldred_shiltsev_sc p. 2] |

## Consequences for the Booster replacement

Requirements from master_prompt.txt, with what this topic implies.

1. **Circumference 474.2 m.** $R = 75.47$ m. Note (not in source):
   $\alpha_c = \langle D\rangle_{dip}/R$, so $\gamma_t > 9.53$ needs a
   bend-angle-weighted dispersion in the dipoles below 0.83 m, and the PD2 or
   Padidar margin ($\gamma_t \approx 13.5$ to 13.8) needs about 0.40 m. PD2
   reached $\gamma_t = 13.8$ in exactly this circumference
   [protondriver2_2002/01_ch01-03_layout_optics p. 29]. The present Booster
   lattice in this circumference has $\gamma_t = 5.45$ to 5.48 and cannot be
   kept [eldred_shiltsev_sc p. 2]. The 2022 Fermilab RCS reaches
   $\alpha_c = 3.0\times10^{-3}$ in 570 m; its cell type scaled to 474.2 m
   gives $\gamma_t$ of about 13.6 to 16.7 before re-matching (Note in the
   section on computing $\alpha_c$) [syphers_eldred_rcs_design p. 37].
2. **Peak dipole field below 1.4 T.** At 8 GeV, $B\rho = 29.65$ T m, so
   $\rho \ge 21.2$ m (also Padidar's constraint
   [padidar_lattice_optimization p. 4]). $\alpha_c$ does not depend on $\rho$
   directly once the dispersion in the dipoles is fixed (Note above), but
   Eldred-Valishev state that a larger bend radius lowers $\alpha_c$ within the
   circumference [eldred_valishev_rcs p. 18]. The PD2 IG (imaginary
   $\gamma_t$) lattice used 1.26 T dipoles, PD2 base 1.49 to 1.5 T
   [protondriver2_2002/01_ch01-03_layout_optics p. 41, p. 24]; the 2022
   Fermilab RCS 1.0 T (14 T/m quads), with 1.4 T for its 12 GeV option
   [syphers_eldred_rcs_design p. 37, p. 40]. Note (not in source): missing
   dipole cells take bend length out of the ring; with fewer dipoles the
   field per dipole rises. In 474.2 m, $2\pi\times29.65/1.4 = 133$ m of
   dipole is the minimum at 1.4 T, which leaves about 340 m for quads,
   straights, gaps and empty half-cells.
3. **Stable TWISS solution.** Check $\alpha_c$ (or $\gamma_t^2$) in the
   optics output, and its value over $\delta = \pm1\%$ (PD2 and Chou report
   $\gamma_t(\delta)$ [protondriver2_2002/01_ch01-03_layout_optics p. 30;
   chou_rcs p. 2]). MAD 8 prints "alfa" ($\alpha_c$) and "gamma(tr)" in the
   TWISS summary, as in the MI appendix (alfa $2.14335\times10^{-3}$,
   gamma(tr) 21.599969) [main_injector_1994/12_appendix_lattice_files p. 529].
   The sources do not say how MAD-X reports an imaginary $\gamma_t$; compute
   $\alpha_c$ and use the sign of $\alpha_c$.
4. **Minimum spacing between components.** No pulsed gamma-t jump quads are
   needed if transition is not crossed, which frees the space the present
   Booster uses for 12 Gamma-T quads and their supplies
   [booster_rookie_book/02_p047-086 p. 47]. The MI handbook names the lack
   of free beam pipe at the right lattice points as a practical obstacle to a
   matched jump [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 94].
5. **Protons 0.8 to 8 GeV.** $\gamma = 1.853$ to 9.526. $\eta(0.8\ \mathrm{GeV})$
   is $-0.28$ to $-0.30$ for any acceptable lattice; $\eta(8\ \mathrm{GeV})$ is
   set by the lattice: $-0.0041$ ($\gamma_t = 12$), $-0.0058$ (13.82),
   $-0.0081$ (18.6), $-0.011$ ($\alpha_c = 0$), $-0.012$ ($31.6\,i$) (Note,
   table above). The receiving ring (MI, $\gamma_t = 21.6$ to 21.8) still
   crosses transition and wants about 0.2 eV s bunches by then; the 1994 MI
   handbook complains that the present Booster gives about 0.06 eV s, limited
   by about 0.08 eV s of bucket early in the cycle and by too little time
   after its own transition for controlled dilution
   [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 113-114].
   Note (not in source): a ring with no transition can program a controlled
   longitudinal blow-up anywhere in the cycle without the crossing penalty;
   the extraction emittance target is on
   `extraction_and_downstream_requirements.md`.
6. **No transition crossing.** Condition: $\alpha_c < 1/9.526^2 = 0.01102$
   (real $\gamma_t > 9.526$) for every momentum in the acceptance, or
   $\alpha_c \le 0$. Margins chosen by the references: $\gamma_t = 13.8$
   (PD2, 474.2 m), 15.2 (Nagaitsev-Lebedev), 18.6 (Chou), 18.26 (2022
   Fermilab RCS, 570 m, 20 Hz [syphers_eldred_rcs_design p. 37]), $\ge 13.5$
   (Padidar). Note (not in source): $\gamma_t \ge 13.5$ ($\alpha_c \le 5.5\times10^{-3}$,
   $|\eta(8\ \mathrm{GeV})| \ge 0.0055$) is the margin supported by two
   independent sources; a value just above 9.53 would satisfy the
   requirement literally but give $|\eta| \approx 0.001$ at extraction, with
   low synchrotron frequency, low instability thresholds and strong
   sensitivity of $\gamma_t(\delta)$. In a plain FODO ring $\gamma_t \approx
   0.8\nu_x$ to $\nu_x$, so $\nu_x$ of about 12 or more is needed without
   missing-dipole cells; with missing-dipole cells PD2 had $\nu_x = 11.7$.
   With MI-type 90 deg FODO cells ($\gamma_t/\nu_x = 0.82$) the Note in the
   section on computing $\alpha_c$ gives about 47 cells (mean 10.1 m) for the
   bare limit and about 66 to 68 cells (mean about 7 m) for
   $\gamma_t = 13.5$ to 13.8.
   How to build such lattices: `transition_free_lattices.md`.
   Why the requirement matters, in numbers from the references: measured
   transition loss in the present Booster is below 0.5 % up to about
   $6\times10^{12}$ and 7 % at $7\times10^{12}$, with no jump system
   [eldred_shiltsev_sc p. 2, p. 4], and the 2022 memo expects "prohibitive
   losses at transition crossing" above $6.5\times10^{12}$
   [syphers_eldred_rcs_design p. 5]; crossing
   costs a doubling of longitudinal emittance in the present Booster at
   PIP-II intensity (0.06 to 0.12 eV s, simulation)
   [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 76]; 6 to 11 %
   dilution in the MI design for a 0.2 eV s bunch even with a 5 $\Omega$
   impedance only, and loss in the Main Ring for bunches above about
   0.2 eV s [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 89, p. 93];
   negative-mass instability for smaller bunches
   [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 93-94];
   the dominant collective effect (space-charge focusing sign change) cannot
   be removed by more RF voltage or fully by a jump
   [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 93-94];
   $\Delta p/p$ four times the injection value near transition (MI,
   $\pm0.8$ % against $\pm0.2$ %) [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303];
   and a jump system of about 1 unit of $\gamma_t$ in about 1 ms or faster
   with pulsed quads that need free beam pipe at high-dispersion locations
   [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 94].
7. **RF for a ramp of at least 20 Hz.** Below transition all cycle:
   $0 < \phi_s < \pi/2$, no 180 deg phase jump, no radial-loop sign change, no
   extra voltage for crossing (the present Booster uses about 1.2 MV peak
   against 738 kV/turn needed for acceleration, mainly for transition
   [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 73]; the MI
   design also peaks its voltage, 3.4 to 3.8 MV, around transition (read from
   figures) [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 304;
   main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 91]). Robinson
   detuning keeps one sign [tang_ring_design p. 12;
   protondriver2_2002/03_ch05_technical_systems p. 57]. At fixed voltage the
   bucket area scales as $|\eta|^{-1/2}$ and the synchrotron frequency as
   $|\eta|^{1/2}$; a very high or imaginary $\gamma_t$ gives the largest
   $|\eta|$ at 8 GeV. RF cavities sit in dispersion-free straights to avoid
   synchro-betatron coupling [protondriver2_2002/01_ch01-03_layout_optics p. 23].
   The 2022 RCS puts 20 cavities (1.2 MV) in the about 20 m of
   dispersion-free straight per superperiod that its transition-free arcs
   leave [syphers_eldred_rcs_design p. 37-38]. The present Booster's
   voltage program dips to about 0.75 MV before transition and steps to
   about 0.9 MV at transition (read from figure)
   [eldred_shiltsev_sc p. 2]; without transition the program is set by
   acceleration and bucket area alone.
   Details: `rf_acceleration_and_ramp.md`.
8. **Injection straight of at least 8 m.** Not set by this topic. Note: the
   dispersion-free straights used by every transition-free design above also
   serve injection; Nagaitsev-Lebedev warn that raising beta at the foil is
   fine locally but large betas in the arcs would bring transition into
   the energy range [nagaitsev_lebdev_rcs p. 3].
9. **Fits the 10 ft tunnel with aisle space.** No gamma-t jump hardware or
   phase-jump hardware needed. The sources give no tunnel-width
   implications of $\gamma_t$. Aperture: in a crossing ring the momentum
   spread and the dipole good-field requirement peak at transition (MI:
   $\pm0.8$ % and $\pm19$ mm) [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303;
   main_injector_1994/04_ch3.1a_magnets p. 149]; a ring that stays below
   transition does not have this peak.
10. **Minimize peak beta.** High real $\gamma_t$ is compatible with low beta:
    PD2 ($\gamma_t = 13.8$, $\beta_{max} \approx 20$ m), Chou (18.6, 16 m),
    Nagaitsev-Lebedev (15.2, about 15 m in regular cells). The imaginary-$\gamma_t$
    attempt at 474 m (PD2 IG) had $\beta_{x,max} = 41$ m and was rejected;
    Trbojevic's imaginary-$\gamma_t$ example has 75 to 78 m; "small $\beta$ in
    one place requires large $\beta$ elsewhere"
    [protondriver2_2002/01_ch01-03_layout_optics p. 42;
    trbojevic_transition_design p. 3]. Large arc betas lower $\gamma_t$
    [nagaitsev_lebdev_rcs p. 3]; removing the dipoles from the
    high-dispersion cell raises $\gamma_t$ but in PD2 raised $D_{max}$ and
    $\beta_{max}$ [protondriver2_2002/01_ch01-03_layout_optics p. 42]. The
    2022 Fermilab RCS shows the opposite is possible: missing-dipole FODO
    arcs with $\gamma_t = 18.26$, $\beta_{max} = 19$ m, $D_{max} = 0.7$ m,
    using short (about 8.7 m) FODO cells because peak beta scales with cell
    length [syphers_eldred_rcs_design p. 36-37]. The present Booster has
    33.7 / 20.5 m and $D_{max} = 3.2$ m at $\gamma_t = 5.48$
    [eldred_shiltsev_sc p. 2].
11. **Magnet designs with 2D cross-section and FEA over the ramp.** The
    transition condition must hold at every field level of the ramp, with the
    real (saturated, eddy-current-affected) magnets. Note (not in source):
    $\alpha_c$ is set by the dispersion in the dipoles, which depends on the
    quad-to-dipole strength ratio; if quad gradients fall behind the dipole
    field at 8 GeV (saturation), focusing weakens, $\nu_x$ drops and with
    $\gamma_t \approx 0.8$ to $1.5\,\nu_x$ (table in the section on computing
    $\alpha_c$) $\gamma_t$ drops toward the beam $\gamma$ exactly where the
    margin is smallest. A design at $\gamma_t \approx 13.5$ tolerates a
    roughly 30 % fall to 9.53; a design at 10 tolerates about 5 %. Recompute
    $\alpha_c$ with the FEA field ratios at injection, mid ramp and
    extraction. What the references give: in a crossing ring the dipole
    good-field requirement peaks at transition (MI $\pm19$ mm against
    $\pm17$ mm at injection) and eddy currents give a large sextupole there
    [main_injector_1994/04_ch3.1a_magnets p. 146, p. 149]; MI beam-pipe eddy
    currents give a vertical chromaticity of $-55$ near transition
    [main_injector_1994/05_ch3.1b_magnets p. 200]. The 2022 RCS fields are
    1.0 T and 14 T/m at 8 GeV with 43 T/s at 20 Hz
    [syphers_eldred_rcs_design p. 37]. No source quantifies the tolerance
    of $\gamma_t$ to dipole-quad tracking errors.
12. **2D birds-eye and 3D mockup.** No gamma-t jump quads (present Booster
    Gamma-T: 12 pulsed quads in the short straights
    [booster_rookie_book/02_p047-086 p. 47]) and no phase-jump hardware need
    to be drawn. A missing-dipole lattice has empty half-cells in the arcs
    (about 3.3 m each, two per superperiod in the 2022 RCS, read from
    figure) [syphers_eldred_rcs_design p. 36], which the mockup must show
    as free space usable for correctors, diagnostics or pumps. Placement
    belongs to `booster_tunnel_and_footprint.md` and
    `vacuum_chambers_and_component_spacing.md`.
13. **Transfer to the Recycler with no worse emittance than the PIP-II
    Booster; $8\times10^{12}$ at 0.8 GeV; tracking of tune space.**
    - Transition is one of the two measured intensity limits of the present
      Booster: transition loss rises from < 0.5 % to 7 % between $6$ and
      $7\times10^{12}$ [eldred_shiltsev_sc p. 4]; $8\times10^{12}$ is above
      that threshold. A transition-free ring removes this limit and the
      PIP-II simulated doubling of longitudinal emittance (0.06 to
      0.12 eV s) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 76].
      Note (not in source): the PIP-II era extracted longitudinal emittance
      includes this crossing growth, so a ring without transition starts
      with that growth as margin against the "no worse emittance" target.
      The requirement as written concerns transverse emittance as well;
      transition affects transverse emittance in the present Booster only
      through the horizontal size oscillation and losses described above.
    - Space charge: the bunching factor peaks at transition (about 15 in
      the present Booster) but at 4.2 GeV this raises $\Delta Q_{SC}$ only
      from about 0.12 to 0.14; the space-charge limit is at injection (peak
      0.65 about 1 ms after injection at $4.6\times10^{12}$, 0.4 GeV)
      [eldred_shiltsev_sc p. 7, p. 9]. A ring without transition has no
      $B_f$ peak in mid cycle. Tune shift formulas and budgets:
      `space_charge_apertures_and_beam_parameters.md`.
    - Loss budget: at $8\times10^{12}$, 20 Hz, 1 W/m, the allowed loss is
      2.3 % at 0.8 GeV, 0.44 % at 4.2 GeV and 0.23 % at 8 GeV (Note in the
      section on measured cost; formula from [eldred_shiltsev_sc p. 10-11]).
    - Aperture: in a crossing ring the horizontal size peaks at transition
      ($D_x\,\delta p/p$ dominated; Booster losses there are at the
      horizontal aperture [eldred_shiltsev_sc p. 10]); MI $\Delta p/p$
      $\pm0.8$ % near transition against $\pm0.2$ % at injection
      [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 303]. Without
      transition the largest $D_x\,\delta p/p$ is set by the injected
      momentum spread and the RF program.
    - Tracking: a single-particle tracking study of the operable tune space
      must use momenta over the full acceptance; $\gamma_t(\delta)$ must stay
      above $\gamma(1+\delta)$ (Note in the section on higher order), and
      with $\eta < 0$ throughout, the synchrotron tune never goes to zero
      during the cycle. Note (not in source): $\nu_s$ falls as
      $|\eta|^{1/2}$ toward extraction (table of synchrotron tunes), so
      synchrotron-sideband resonances move close to the betatron lines late
      in the cycle.
14. **$D_x' = 0$ at the injection centre, symmetric 4-bump chicane,
    painting, BTL matching.** Dispersion-free straights contribute nothing to
    $\alpha_c$; making the injection straight dispersion-free (as every
    transition-free design here does) costs no $\gamma_t$. Note (not in
    source): the chicane dipoles bend in a $D = 0$ region; their own
    contribution $\sum D_i\theta_i$ is second order (the chicane makes a
    local dispersion of order its bend angle times its length, closed at
    the exit), so its effect on $\alpha_c$ is negligible for chicane angles
    of tens of mrad; check it in MAD-X with the bump on. Raising beta at the
    foil is fine locally, but large betas in the arcs lower $\gamma_t$
    [nagaitsev_lebdev_rcs p. 3]. Large $|\eta|$ at 0.8 GeV ($-0.28$ to
    $-0.30$ for any acceptable lattice) and a long adiabatic bunching time
    lead PIP-II to inject with RF on [pip2_cdr/01_ch1-2.1_goals_linac p. 7];
    the present Booster injects with RF near zero and captures over about
    300 $\mu$s [eldred_shiltsev_sc p. 2]. Details:
    `injection_straight_and_h_minus_injection.md`.
15. **Sextupoles, chromaticity to zero, third-order resonances.** No
    chromaticity sign flip is needed (the present Booster swings $Q'_x$ from
    about $-13$ at injection through zero near transition to about $+17$
    to $+19$ late in the cycle [eldred_shiltsev_sc p. 3]; MI computed
    sextupole ramps for $\xi = -20$ below and $+20$ above transition
    [main_injector_1994/05_ch3.1b_magnets p. 201]). Below transition the
    head-tail term favours slightly negative chromaticity
    [wei_ring_design/02_p026-050 p. 26, p. 33], and the present Booster has
    an intensity-dependent lower limit on chromaticity for coherent
    stability while injection loss grows as about $(Q'_{avg})^{1.9}$
    [eldred_shiltsev_sc p. 5]. Requirement 15 asks for zero; the references
    support zero to slightly negative in a below-transition ring
    [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 233;
    protondriver2_2002/01_ch01-03_layout_optics p. 29]. Sextupoles also set
    the second-order momentum compaction: AGS $\alpha_1$ changed from 16 to
    90 when sextupoles were switched off (with the jump on)
    [wei_ring_design/01_p001-028 p. 18]; PD2 has
    $\alpha_1 = -8.46\times10^{-3}$ [protondriver2_2002/02_ch04_beam_dynamics p. 51].
    Check $\gamma_t(\delta)$ over $\pm1$ % with the final sextupole
    settings. Resonance treatment: `lattice_design_principles.md`.
16. **Extraction kicker and septum.** The 2022 RCS places the extraction
    kicker and septum in the dispersion-free straights between its
    transition-free arcs, so dipole apertures need not be enlarged
    [syphers_eldred_rcs_design p. 36]. Small $|\eta|$ at 8 GeV
    ($-0.0058$ at $\gamma_t = 13.8$, $-0.0080$ at 18.26) means low synchrotron
    frequency at extraction and slow bunch manipulation (J-PARC RCS: 400 Hz,
    8 ms synchronization) [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 593-595].
    The present Booster (above transition at extraction, $\eta \approx +0.022$)
    does a snap bunch rotation about 2 ms before extraction (650 kV, then
    130 kV) for slip-stacking in the Recycler [eldred_shiltsev_sc p. 2-3].
    Note (not in source): at fixed voltage the rotation time scales as
    $|\eta|^{-1/2}$; going from $|\eta| = 0.022$ to 0.0058 makes it about
    1.9 times longer. The receiving MI still crosses transition at
    $\gamma_t = 21.6$ with its own jump [syphers_eldred_rcs_design p. 45].
    Details: `extraction_and_downstream_requirements.md`.

## Open points and gaps in the references

- No source derives a minimum margin $\gamma_t - \gamma_{ext}$ or a minimum
  $|\eta|$ at extraction. Padidar's $\alpha_c \le 5.5\times10^{-3}$ is stated
  without derivation [padidar_lattice_optimization p. 3]; Tang's
  "significantly larger" has no number [tang_ring_design p. 7]; PD2's
  "comfortably larger" is qualitative.
- Tang's rule that $\gamma_t$ outside the range is "easy" below 5 GeV and
  imaginary $\gamma_t$ is for higher energies has no derivation
  [tang_ring_design p. 6]; PD2, Chou and Nagaitsev-Lebedev all reach 8 GeV
  with real $\gamma_t$.
- No source gives a complete, accepted imaginary-$\gamma_t$ lattice for
  474.2 m and 8 GeV; the only one (PD2 IG) was rejected for large beta and
  dispersion [protondriver2_2002/01_ch01-03_layout_optics p. 42].
- No source treats the longitudinal acceptance at 8 GeV as a function of
  $\gamma_t$ for a 20 Hz, 474.2 m ring; only the scalings
  $A_b \propto |\eta|^{-1/2}$ and $\Omega \propto |\eta|^{1/2}$ follow from the
  printed formulas.
- How MAD-X reports $\gamma_t$ when $\alpha_c < 0$ is not in the sources.
  The only printed MAD summary (MAD 8.17, MI) has $\alpha_c > 0$
  [main_injector_1994/12_appendix_lattice_files p. 529].
- The MI 1994 crossing simulations use only a 5 $\Omega$ broadband impedance
  and a "simple" collective model; the source says they are not quantitative
  predictions and that real performance is likely worse
  [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 89, p. 93].
  No source simulates crossing in a ring of Booster size at 20 Hz other than
  the present Booster (PIP-II).
- Momentum dependence of $\gamma_t$ is given only for PD2 (figure) and Chou
  (one number); no source gives a tolerance on $\alpha_1$ for a ring that does
  not cross transition.
- Measured transition loss in the present Booster exists only for the
  0.4 GeV, 15 Hz configuration (< 0.5 % up to about $6\times10^{12}$, 7 % at
  $7\times10^{12}$, settings optimized for $4.5\times10^{12}$ and not
  retuned) [eldred_shiltsev_sc p. 4]. No source gives a measured transition
  loss for the PIP-II configuration (0.8 GeV, 20 Hz); PIP-II gives emittance
  growth from simulation and says transition time and $\eta'$ cannot be
  measured to the needed accuracy
  [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 75]. The 2019
  paper does not measure longitudinal emittance growth at transition.
- The 2022 Fermilab RCS gives $\alpha_c$ but no tunes, element strengths or
  $\gamma_t(\delta)$ [syphers_eldred_rcs_design p. 35-37]; its
  $\gamma_t/\nu_x$ ratio cannot be added to the table.
- No source quantifies how much $\gamma_t$ moves with dipole-quad tracking
  errors or saturation over a 20 Hz ramp (relevant to requirement 11).
- Conflicts between sources:
  - Booster $\gamma_t$: 5.446 (SYNCH 5.445831) [booster_1973/01_p001-053 p. 11, p. 14],
    5.45 [booster_rookie_book/01_p001-046 p. 3], 5.47
    [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 78], 5.4783
    [bar_rf_booster_tunnel p. 11], 5.478 [eldred_shiltsev_sc p. 2]. The 1973 Booster source page also infers
    from figure readings that transition at 15 to 16 ms corresponds to
    $\gamma$ of 4.5 to 4.9, lower than 5.446 [booster_1973/02_p054-097 p. 88,
    note on source page].
  - Transition time in the Booster cycle: about 15 ms of 33 ms (1973)
    [booster_1973/02_p054-097 p. 88] vs about 17 ms (rookie book)
    [booster_rookie_book/01_p001-046 p. 29] and 17 ms of 33.3 ms (2019)
    [eldred_shiltsev_sc p. 2]; about 12 ms of 25 ms at 20 Hz
    [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 65].
  - Booster $\gamma_t$-jump hardware: the rookie book describes a Gamma-T
    system of 12 pulsed quads that crosses 25 times faster
    [booster_rookie_book/02_p047-086 p. 47]; the 2019 study says there is
    "no dedicated $\gamma_t$-jump system" and that trim-quad, RF voltage and
    frequency curves are tuned instead [eldred_shiltsev_sc p. 2]; PIP-II
    proposes a Q-jump with the existing trim quads
    [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 72-73]. The
    sources do not say whether or when the Gamma-T system was removed.
  - MI PIP-II jump: 8 triplets (24 quads), $+1$ to $-1$ in 0.5 ms, 16 to 17
    times the ramp [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 174;
    pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 86], against
    "4 sets of pulsed triplets", "almost 10 times faster" and a plotted
    profile 21.6, 22.2, 21.1, 21.6 [syphers_eldred_rcs_design p. 45, p. 47];
    the PIP-II CDR figure shows 21.6, 22.6, 20.65, 21.6 over 10.5 ms.
  - Peak bunching factor (peak over average) at Booster transition: about
    15 measured at 15 Hz, 0.4 GeV (intensity of the plot not stated; the
    tune-shift calculation at $4.6\times10^{12}$ uses this $B_f(t)$)
    [eldred_shiltsev_sc p. 7, p. 9] against about 21 simulated for PIP-II (20 Hz,
    0.8 GeV, $6.79\times10^{12}$)
    [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 65]; different
    cycles, intensities and RF programs, so not a direct conflict.
  - 2022 Fermilab RCS: printed $\alpha_c = 3.0\times10^{-3}$ needs a
    bend-weighted dispersion of 0.27 m in the dipoles, while the dispersion
    read from its Fig. 16 suggests about 0.41 m ($\alpha_c \approx
    4.5\times10^{-3}$) (my arithmetic, figure reading approximate)
    [syphers_eldred_rcs_design p. 36-37].
  - PD2 $\gamma_t$ 13.82 [protondriver2_2002/02_ch04_beam_dynamics p. 48] vs
    $\alpha_0 = 5.251\times10^{-3}$, which gives 13.80
    [protondriver2_2002/02_ch04_beam_dynamics p. 51], vs 13.758 and
    $\alpha = 0.00528$ in the optics chapter
    [protondriver2_2002/01_ch01-03_layout_optics p. 29, p. 40].
  - PD2 missing-magnet lattice: text says removing the dipole raises
    $\gamma_t$ with $D_{max} \approx 3$ m and $\beta$ 26 / 30 m; the table gives
    $\gamma_t = 12.349$ (lower than PD2), $D_{max} = 4.334$ m and $\beta$
    19.2 / 20.7 m [protondriver2_2002/01_ch01-03_layout_optics p. 40, p. 42].
  - J-PARC RCS $\gamma_t$: 9.14 with $\alpha = 0.012$
    [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119;
    jparc_tdr/12_ch10a_parameter_list p. 740], 9.17
    [jparc_tdr/01_ch1_overview_and_contents p. 49], 8.95 with 0.0125
    [jparc_tdr/13_ch10b_parameter_list p. 778].
  - J-PARC slip factors: Table 3.4.5.1 gives RCS extraction $-0.058$ and MR
    injection $-0.044$ [jparc_tdr/11_sec3.4-4_rf_system_tunnel_layout p. 587];
    Table 2.3.8.1-1 gives $-0.047$ and $-0.058$
    [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 288]. Note
    (not in source): $0.012 - 1/4.197^2 = -0.045$ and
    $-0.001 - 1/4.197^2 = -0.058$, so the p. 587 table appears to swap the two
    values.
  - Eldred-Valishev transition energy of their RCS: 13 GeV (Table 1) vs
    12.5 GeV (Table 5), kinetic or total not stated
    [eldred_valishev_rcs p. 7, p. 19]. Their ICD-2 entry (553 m, 2 to 8 GeV,
    10 Hz) has 12 GeV, while Nagaitsev-Lebedev's 553.2 m, 2 to 8 GeV, 10 Hz
    design has 13.3 GeV kinetic [eldred_valishev_rcs p. 7;
    nagaitsev_lebdev_rcs p. 3]; the sources do not say whether these are the
    same design.
  - Hardt threshold dependence on emittance: $\varepsilon^{-3}$ in the text
    vs $S^{-5/2}$ in Eq. (14.9)
    [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 152, p. 155].
  - MI: the bucket-area minimum at $\gamma = 36.2$ implies
    $\gamma_t = 36.2/\sqrt3 = 20.9$, against 21.6 in Ch. 16 (note on source
    page); "at $\gamma = 7.75$ the drift factor $\eta = 0.0014$" fits
    $\gamma = 36.2$, not 7.75 (note on source page)
    [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 159, p. 161].
  - MI jump speed: about 17 times the ramp (PD2) vs about 16 times (PIP-II)
    vs "thirteen times the maximum ramp rate" (for 300 GeV/c/s)
    [protondriver2_2002/05_ch13-16_mi_dynamics_rf_gammat_jump p. 155, p. 174;
    pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 86]; the 1994
    handbook asked for about 1 unit in about 1 ms (3.4 to 5.6 times the beam
    $\dot\gamma$ by my arithmetic)
    [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 94].
  - MI $\gamma_t$: 21.8 in Table 1-1 and in the microwave formulas
    [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9;
    main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 130]
    vs 21.599969 in the MAD 8.17 output of the same handbook
    [main_injector_1994/12_appendix_lattice_files p. 529] and 21.6 in PD2 and
    PIP-II. The coalescing simulation header uses $\eta = 2.3643\times10^{-3}$
    at 150.94 GeV, which implies $\gamma_t \approx 20.4$ (note on source page)
    [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 98].
  - MI ramp rate at transition: "about 167 GeV/c/s"
    [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 93]
    vs 168 GeV/c/s [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 24].
  - Duration of nonlinear motion at MI transition: about 10 ms (1994
    handbook, Main Ring experience)
    [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 89]
    vs $T_{nl} = 2.3$ ms (PIP-II era)
    [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 85-86];
    different definitions and beams.
  - Sign of $\eta$ inside alpha_c_tutorial: p. 16-17 vs p. 27-28
    [alpha_c_tutorial p. 16, p. 28]. Wei's symbol list misprint
    $\alpha_0 = \gamma_T^2$ [wei_ring_design/02_p026-050 p. 44]. Teng's inverted
    use of "momentum compaction" [teng_transition_design p. 2].
