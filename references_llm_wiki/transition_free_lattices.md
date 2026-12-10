---
topic: transition_free_lattices
scope: Lattice constructions that keep transition out of the 0.8 to 8 GeV range (high real gamma-t and imaginary gamma-t), with recipes, equations, worked examples, costs in beta and dispersion, and a comparison of the methods.
sources: [teng_transition_design, trbojevic_transition_design, gupta_transition_design, jparc_tdr/05_sec2.3.1-2.3.2_mr_optics, jparc_tdr/13_ch10b_parameter_list, jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction, jparc_tdr/01_ch1_overview_and_contents, jparc_tdr/12_ch10a_parameter_list, jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities, protondriver2_2002/01_ch01-03_layout_optics, protondriver2_2002/02_ch04_beam_dynamics, chou_rcs, nagaitsev_lebdev_rcs, eldred_valishev_rcs, padidar_lattice_optimization, wei_ring_design/01_p001-028, wei_ring_design/02_p026-050, tang_ring_design, alpha_c_tutorial, booster_rookie_book/01_p001-046, syphers_eldred_rcs_design]
updated: 2026-12-10
---

# Transition-free lattices

## What this page covers

How to build a ring lattice that never crosses transition between 0.8 and 8 GeV: the two routes (a real $\gamma_t$ above $\gamma=9.53$, or an imaginary $\gamma_t$, i.e. negative momentum compaction), every construction method found in the references as a step-by-step recipe with its equations (Teng $\pi$-straight insertions, Gupta harmonic methods: trim quadrupoles, missing magnets, modulated drifts; Trbojevic normalized-dispersion method; missing-bend modules of the J-PARC main ring and RCS; strong-focusing achromatic arcs of Proton Driver II, Chou and the Syphers-Eldred 2022 RCS), every worked example with its element sequence and optics numbers, the rejected PD2 missing-magnet and negative-alpha lattices, the mechanism and key numbers of the other candidate rings, and a comparison of the methods by peak beta, peak dispersion, straight-section length, magnet count and tune constraints, and what the choice of transition-free construction implies for each of the 16 requirements of `master_prompt.txt`.

Neighbouring pages (by file name):
- `transition_energy_and_momentum_compaction.md`: general physics of transition, slip factor, what crossing costs, gamma-t jump.
- `reference_lattices.md`: complete element-by-element descriptions of PD2, Chou, Nagaitsev-Lebedev, Eldred-Valishev, Eldred-Padidar, J-PARC RCS and MR, and of the Syphers-Eldred 2022 RCS (this page gives its mechanism, figure-read element sequence and optics numbers in Section 9.4).
- `lattice_design_principles.md`: cell types, thin-lens FODO formulas, achromats and dispersion suppressors, chromaticity correction.
- `lattice_optimization_and_madx_validation.md`: optimization workflow; Teng SYNCH printouts and PD2 cell as MAD-X benchmarks.
- `existing_booster_lattice_and_magnets.md`, `existing_booster_rf_injection_extraction.md`: the present Booster ($\gamma_t=5.45$, crossed) and its gamma-t jump.
- `rf_acceleration_and_ramp.md`, `space_charge_apertures_and_beam_parameters.md`, `instabilities_and_impedance.md`: longitudinal and transverse consequences of the slip factor and of large dispersion.
- `magnets_rapid_cycling.md`, `booster_tunnel_and_footprint.md`, `injection_straight_and_h_minus_injection.md`, `extraction_and_downstream_requirements.md`, `collimation_and_beam_loss.md`: hardware for requirements 11 to 16; this page gives only what the transition-free construction implies for them.

## Conventions and notation

- Momentum compaction: $\alpha_c=(\Delta C/C)/(\Delta p/p)=\frac1C\oint D/\rho\,ds$. Transition gamma: $\gamma_t=1/\sqrt{\alpha_c}$. $\alpha_c<0$ means imaginary $\gamma_t$, written here $\gamma_t=|\gamma_t|\,i$ with $|\gamma_t|=1/\sqrt{|\alpha_c|}$.
- Slip factor: $\eta=\alpha_c-1/\gamma^2$, negative below transition (as in the alpha_c tutorial, PD2 Ch. 4, J-PARC MR Ch. 2.3.7 and Wei) [alpha_c_tutorial p. 16-17; protondriver2_2002/02_ch04_beam_dynamics p. 48; wei_ring_design/02_p026-050 p. 33]. Tang does not define a sign [tang_ring_design p. 6].
- Horizontal dispersion: $D$ (m), slope $D'$. Sources write $\eta_x$ (Gupta, J-PARC, Wei), $x_p$ or XEQ (Teng), $D$ (Trbojevic, PD2). Twiss functions $\beta_x,\beta_y$ (m), $\alpha_x$ (Twiss alpha, not the momentum compaction).
- Source notations converted here: Gupta and J-PARC write $\alpha$ for $\alpha_c$; Trbojevic writes $1/\gamma_t^2$; Wei writes $\alpha_0$; PD2 writes $\alpha$. Teng prints $\gamma_t^2$ (SYNCH), negative for $\alpha_c<0$. Syphers-Eldred write $\eta_x$ for the dispersion and give a positive "momentum compaction factor" without stating a sign convention [syphers_eldred_rcs_design p. 36-37]. The J-PARC parameter list and the RAMA code print "transition gamma $-31.6$" for $\alpha_c=-0.001$ (sign of $\alpha_c$ carried by $\gamma_t$) [jparc_tdr/13_ch10b_parameter_list p. 778; jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 273]. Teng's Section I uses "momentum compaction" for the inverse ratio $(\Delta p/p)/(\Delta C/C)$, so "infinite momentum compaction" there means $\alpha_c=0$ [teng_transition_design p. 2-3].
- Phase advances in degrees or in units of $2\pi$ as stated; $\nu$ is the tune; $\mu$ a phase advance in rad.
- Energies are kinetic unless stated. Where a source does not say (Chou, Eldred-Valishev), the page says so. Syphers-Eldred state kinetic energies [syphers_eldred_rcs_design p. 15].
- "Read from figure, approx." marks values read from plots by the source extraction; "Note (not in source)" marks arithmetic or inferences added here or by the source extraction.
- Equation numbers in parentheses are the source's own; equations labelled (2.x) are numbered on this page.

## Short answers for the designer

1. The condition: $\gamma_t>9.53$ ($0<\alpha_c<0.0110$) or $\alpha_c<0$. PD2 writes it as $\gamma_t>9.5$, $\alpha<0.011$ [protondriver2_2002/01_ch01-03_layout_optics p. 23]. Keep a margin: the Booster-class designs use $\gamma_t/\gamma_{top}=1.4$ to 2.0 (PD2 13.76, NL 15.2, Chou 18.6, Syphers-Eldred 18.3 from $\alpha_c=3.0\times10^{-3}$); Padidar imposes $\alpha_c\le5.5\times10^{-3}$ ($\gamma_t\ge13.5$) [protondriver2_2002/01_ch01-03_layout_optics p. 29; chou_rcs p. 2; syphers_eldred_rcs_design p. 37; padidar_lattice_optimization p. 3]. Tang: $\gamma_t$ "significantly larger" than the extraction energy [tang_ring_design p. 7].
2. Only dispersion inside dipoles counts: $\alpha_c=\frac1C\oint D/\rho\,ds$. With equal-radius dipoles $\alpha_c=\langle D\rangle_{dip}/R$; at 474.2 m ($R=75.47$ m) $\gamma_t>9.53$ needs $\langle D\rangle_{dip}<0.83$ m, $\gamma_t\ge13.8$ needs $<0.40$ m (Note, Section 2.1).
3. A regular lattice has $\gamma_t\approx\nu_x$ [gupta_transition_design p. 1; jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 232]. The present Booster has $\gamma_t=5.45$ and crosses transition [protondriver2_2002/01_ch01-03_layout_optics p. 12].
4. The best-documented solution at exactly 474.2 m is PD2: 44 doublet cells of 10.777 m, arcs of 5 achromatic 3-cell modules at $(288°,216°)$ per module, $\gamma_t=13.76$, $\hat\beta=15.1/20.3$ m, $\hat D=2.52$ m, but 1.49 T dipoles [protondriver2_2002/01_ch01-03_layout_optics p. 19-29].
5. The highest $\gamma_t$ at Booster size: Chou, 505 m, 48 doublet cells of 90°, achromatic 3-cell missing-dipole modules (bend, no bend, bend), $\gamma_t=18.6$, $\hat\beta=15.6/16.2$ m, $\hat D=2.4$ m, one dipole and one quad type, 1.5 T [chou_rcs p. 1-2].
6. Achromatic missing-dipole module rule (Chou): two equal bends 180° apart in phase are an achromat; with 90° cells the module (B, O, B) is 270° and the arc phase must be a multiple of $2\pi$ (4 modules = $6\pi$) for dispersion-free straights without suppressors [chou_rcs p. 1-2].
7. Imaginary $\gamma_t$ at the same circumference doubled peak beta in the PD2 study (IG: $\alpha_c=-0.006$, $\hat\beta=41.4/36.1$ m, $D$ from $-3.8$ to $+2.8$ m) and was rejected [protondriver2_2002/01_ch01-03_layout_optics p. 40-42].
8. The PD2 missing-magnet variant (central short dipoles removed) was rejected for $\hat D\approx3$ m, $\hat\beta\approx26/30$ m (text); its table version has $\gamma_t=12.35$, $\hat D=4.33$ m, $\hat\beta=19.2/20.7$ m; the two disagree [protondriver2_2002/01_ch01-03_layout_optics p. 40-42].
9. Missing-bend imaginary-$\gamma_t$ module (J-PARC MR): `(1/2D) B F B D O F O D B F B (1/2D)`, 270° per module, 8 modules per arc = $6\times360°$, $\alpha_c=-0.001$, tunable from $-0.0022$ to $+0.0022$ with arc quads, $\hat\beta\approx35$ to 36 m, $\hat D=3.0$ m with 17 m cells [jparc_tdr/13_ch10b_parameter_list p. 769, 778; jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 237-240].
10. The difference between the MR (imaginary) and the RCS or Chou (real) missing-bend modules: in the MR the periodic dispersion is negative at the module ends where the bends are ($-0.45$ to $-0.56$ m); in the RCS and Chou the module is an achromat ($D=0$ at the ends) and $D\ge0$ in all bends (Note, Section 6.5).
11. Gupta harmonic rule: choose the superperiodicity $S$ just above $\nu_x$; $\alpha_c\approx\nu^{-2}[1+2|a_S|^2(\nu^3/R)\nu^2/(\nu^2-S^2)]$; for a missing-magnet lattice with $e$ of $p$ cells empty, $\alpha_c=0$ at $\nu/S=1/\sqrt{1+K}$, $K=2\sin^2(\pi e/p)(p/(p-e))^2/\pi^2$ (0.921 for $e/p=1/4$) [gupta_transition_design p. 1-2]. Avoid $S\approx2\nu$ (beta beating) [gupta_transition_design p. 2].
12. Near the $\alpha_c=0$ point of the harmonic method the dispersion grows fast: $e/p=1/4$ gives $\hat D=4.5$ m at $\gamma_t=14$, 5.5 m near $\gamma_t=30$, about 10 m in the imaginary region at $\nu/S=0.95$ [gupta_transition_design p. 2].
13. Teng $\pi$-straights: insert $N$ dispersion-free straights with $M=-I$ at quad centres; choose the arc phase between them with $\mu/2\approx\tan(\mu/2)$ (first root $\mu\approx515°$); $\nu\approx nN-1/4$; upper tune limit $N(\tfrac12+\tfrac1\pi\cot\tfrac\pi{4N})$: 5.06 ($N=3$), 8.40 ($N=4$), 12.5 ($N=5$) [teng_transition_design p. 9-11]. Cost: dispersion about 8.5 times the unperturbed value, beta about 2.7 times [teng_transition_design p. 12-16].
14. Trbojevic: place most dipoles where $D<0$ using two 55° FODO cells started in the second quadrant of $(\xi,\chi)$ space, close with a low-beta cell whose two dipoles sit at small $\beta_x$; example $\gamma_t=18.27\,i$ with $|D|\le2.7$ m and $\hat\beta=75/78$ m in a 3071 m ring [trbojevic_transition_design p. 1-3].
15. Dispersion-free straights for RF and injection are standard in all transition-free designs (avoid synchro-betatron coupling, simplify injection) [protondriver2_2002/01_ch01-03_layout_optics p. 23; jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 236; padidar_lattice_optimization p. 3].
16. Large beta in the arcs pulls transition into the energy range regardless of cell type [nagaitsev_lebdev_rcs p. 3]; high cell phase advance helps: PD2 $m_x=8$ (96° per cell) is enough, $m_x=6$ is not [protondriver2_2002/01_ch01-03_layout_optics p. 40].
17. In missing-bend lattices the chromaticity sextupoles can only go in the empty (high-dispersion) cells; expect stronger sextupoles and smaller dynamic aperture [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 242].
18. Removing dipoles raises the field of the remaining ones: at 8 GeV ($B\rho=29.65$ T m) 1.4 T needs at least 133.1 m of dipole in total (Note, not in source); PD2 and Chou have 124.8 m at 1.49 to 1.5 T [protondriver2_2002/01_ch01-03_layout_optics p. 27; chou_rcs p. 2]; Syphers-Eldred run 64 dipoles at 1.0 T (186 m of dipole, Note) [syphers_eldred_rcs_design p. 37].
19. $\gamma_t$ varies with momentum: PD2 13.64 to 14.42 over $\pm2$ % (read from figure), Chou $\Delta\gamma_t<0.4$ over $\pm1$ % [protondriver2_2002/01_ch01-03_layout_optics p. 30; chou_rcs p. 2].
20. With an imaginary $\gamma_t$ the slip factor at 8 GeV is larger in magnitude than with $\gamma_t=13.8$ ($-0.012$ at $\alpha_c=-0.001$ vs $-0.0057$); at 0.8 GeV it is $-0.29$ in all cases (Note, Section 1).
21. Lowest peak dispersion of any transition-free 8 GeV design: Syphers-Eldred 2022 RCS, 570 m, 8 superperiods, each an achromatic FODO arc with one empty ("missing dipole") half-cell near each arc end, bounded by quadrupole triplets and dispersion-free inserts: $\alpha_c=3.0\times10^{-3}$ ($\gamma_t=18.3$, Note), $\hat\beta_x=\hat\beta_y=19$ m (in the insertion triplets; about 15 m in the arc, read from figure), $\hat D=0.7$ m, 64 dipoles at 1.0 T, 136 quadrupoles at 14 T/m, about 20 m of dispersion-free straight per superperiod [syphers_eldred_rcs_design p. 35-38]. Element positions are known only from a figure; no strengths or MAD-X input are given (Section 9.4).
22. Two families of high-real-$\gamma_t$ construction appear at 8 GeV and reach similar $\gamma_t$: (a) bend-free cells inside achromatic modules that carry the dispersion peak (Chou, $\hat D=2.4$ m; PD2 $\hat D=2.52$ m; J-PARC RCS 5.56 m); (b) short strongly focusing FODO cells (about 100° per cell) with missing dipoles only as dispersion suppressors at the arc ends (Syphers-Eldred $\hat D=0.7$ m, Nagaitsev-Lebedev about 0.6 m, Eldred-Valishev 1.2 m) [chou_rcs p. 2; protondriver2_2002/01_ch01-03_layout_optics p. 19; jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 122; syphers_eldred_rcs_design p. 37; nagaitsev_lebdev_rcs p. 4; eldred_valishev_rcs p. 19]. Note (not in source): (b) gives 3 to 4 times less peak dispersion at about the same peak beta, paid for with more magnets (Syphers-Eldred: 8 dipoles and 17 quadrupoles per 71 m superperiod against Chou's 8 dipoles and 32 quadrupoles per 168 m period) and weaker dispersion at the sextupoles.
23. Dispersion-free straights between achromatic arcs serve RF, injection, extraction kickers and septa, and collimation; putting the extraction kicker and septum there avoids enlarged dipole apertures [syphers_eldred_rcs_design p. 36; jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 236-237]. They also give $D=D'=0$ at the injection point automatically (requirement 14).

## How to use this page (design sequence)

Note (not in source): a sequence assembled from the recipes above, for orientation.
1. Fix the target: $\gamma_t\ge13$ to 14 (real, margin about 1.4 as in PD2 and Padidar) or $\alpha_c<0$.
2. Pick the mechanism: achromatic missing-dipole modules or high-phase-advance achromatic arcs (real $\gamma_t$; Sections 7, 9.1 to 9.4); missing-bend modules with negative end dispersion, $\pi$-straights, harmonic modulation or normalized-dispersion design (imaginary $\gamma_t$; Sections 3 to 6).
3. Check the phase conditions of the chosen method (module phase, arc phase multiple of $2\pi$, $S$ versus $\nu$, insertion phase $\pi$).
4. Evaluate $\alpha_c=\frac1C\oint D/\rho\,ds$ from the computed optics and $\langle D\rangle_{dip}$ against the table in Section 2.1.
5. Check $\gamma_t$ over $\Delta p/p=\pm1$ % and the peak $\beta$, $D$ against the comparison in Section 10.

## 1. The target for a 0.8 to 8 GeV ring

Kinematics (Note, not in source; $m_p=0.938272$ GeV): at 0.8 GeV kinetic $\gamma=1.8526$, $1/\gamma^2=0.29137$; at 8 GeV kinetic $\gamma=9.5263$, $1/\gamma^2=0.011019$, $B\rho=29.65$ T m. Average radius of the 474.2 m ring $R=C/2\pi=75.47$ m.

Two ways to never cross transition between 0.8 and 8 GeV:

1. Real $\gamma_t$ above the top energy: $\gamma_t>9.53$, equivalently $0<\alpha_c<0.01102$. PD2 states the same requirement, "$\gamma_t>9.5$, equivalently $\alpha=1/\gamma_t^2<0.011$" [protondriver2_2002/01_ch01-03_layout_optics p. 23]. $\gamma_t$ below the injection energy is also allowed in principle [tang_ring_design p. 6]; Note (not in source): here that needs $\gamma_t<1.85$, $\alpha_c>0.29$, which no source considers for a ring of this kind.
2. Imaginary $\gamma_t$: $\alpha_c<0$. Then $\eta=\alpha_c-1/\gamma^2<0$ at every energy; PD2 calls this "more correctly transitionless: the slip factor $\alpha-1/\gamma^2$ never becomes positive" [protondriver2_2002/01_ch01-03_layout_optics p. 42]. $\alpha_c=0$ exactly ($\gamma_t=\infty$) is the boundary case of Teng [teng_transition_design p. 1].

Margin. Tang: $\gamma_t$ "should be significantly larger than the extraction energy to guarantee sufficient longitudinal acceptance" [tang_ring_design p. 7]. Padidar: $\alpha_c<5.5\times10^{-3}$ ($\gamma_t>13.5$, Note) is "necessary to avoid a loss of longitudinal focusing when accelerating the beam from about 1 GeV to about 8 GeV" [padidar_lattice_optimization p. 3]. Margins used by the references ($\gamma_t/\gamma_{top}$, Note, not in source): PD2 $13.76/9.53=1.44$; Chou $18.6/9.53=1.95$; Syphers-Eldred $18.26/9.53=1.92$ ($\gamma_t=1/\sqrt{0.0030}=18.26$, i.e. 16.2 GeV kinetic; the source says only that transition is never crossed [syphers_eldred_rcs_design p. 37]); Nagaitsev-Lebedev $15.17/9.53=1.59$; J-PARC RCS $9.14/4.20=2.18$; Padidar limit $13.5/9.53=1.42$; Eldred-Valishev $14.3/12.7=1.13$ (if 12.5 GeV is kinetic; 1.05 if total).

Rule of thumb in Tang: for top energy below about 5 GeV, put $\gamma_t$ outside the energy range ("easy"); above, use an imaginary-$\gamma_t$ lattice (J-PARC MR, FAIR HESR) [tang_ring_design p. 6]. All 8 GeV-class rings in the references (PD2, Chou, Nagaitsev-Lebedev, Eldred-Valishev, Syphers-Eldred, Padidar) nevertheless use a real $\gamma_t$ of 13 to 19 [protondriver2_2002/01_ch01-03_layout_optics p. 29; chou_rcs p. 2; nagaitsev_lebdev_rcs p. 3; eldred_valishev_rcs p. 19; syphers_eldred_rcs_design p. 37; padidar_lattice_optimization p. 3]. Syphers-Eldred also keep 12 GeV at 20 Hz as an option of the same lattice [syphers_eldred_rcs_design p. 39-40]; Note (not in source): $\gamma_t=18.3$ stays above $\gamma=13.8$ at 12 GeV kinetic (margin 1.32). The only imaginary-$\gamma_t$ design studied for an 8 GeV ring in the references (PD2 IG) was rejected for beta and dispersion size [protondriver2_2002/01_ch01-03_layout_optics p. 42].

$\gamma_t$ depends on momentum. PD2: 13.64 at $\Delta p/p=-2$ %, 13.76 at 0, about 13.98 at $+1$ %, 14.42 at $+2$ % (read from figure, approx.) [protondriver2_2002/01_ch01-03_layout_optics p. 30]. Chou: $\Delta\gamma_t<0.4$ over $\pm1$ % [chou_rcs p. 2]. The AGS measurement in Wei shows $\gamma_t$ varying by about 1 to 2 units over $\Delta p/p$ of a few $10^{-3}$ when $\alpha_1$ is large [wei_ring_design/01_p001-028 p. 18]. A design close to the limit must check $\gamma_t$ over the full momentum acceptance.

Slip factor at the ends of the cycle (Note, not in source; $\eta=\alpha_c-1/\gamma^2$):

| $\alpha_c$ | $\gamma_t$ | $\eta$ at 0.8 GeV | $\eta$ at 8 GeV |
|---|---|---|---|
| 0.00528 (PD2) | 13.76 | -0.2861 | -0.00574 |
| 0.00289 (Chou) | 18.6 | -0.2885 | -0.00813 |
| 0.0030 (Syphers-Eldred) | 18.26 | -0.2884 | -0.00802 |
| 0 | $\infty$ | -0.2914 | -0.01102 |
| -0.001 (J-PARC MR value) | 31.6 i | -0.2924 | -0.01202 |
| -0.006 (PD2 IG) | 12.9 i | -0.2974 | -0.01702 |

At injection $\eta$ is set almost entirely by $1/\gamma^2$; the lattice choice changes $|\eta|$ at 8 GeV by up to a factor of 3. PD2 (600 MeV injection) quotes $\eta=-0.3668$ at injection and $-0.0058$ at extraction [protondriver2_2002/02_ch04_beam_dynamics p. 48]. Longitudinal consequences (bucket area, debunching, Landau damping) are treated in `transition_energy_and_momentum_compaction.md` and `rf_acceleration_and_ramp.md`; two facts from the references: a transition-free ring has large $|\eta|$ at injection, which makes chromaticity ineffective for Landau damping of head-tail and coupled-bunch modes there (plan octupoles or a damper) [protondriver2_2002/02_ch04_beam_dynamics p. 49]; with imaginary $\gamma_t$ and small $|\eta|$ at top energy (J-PARC MR, $\eta=-0.0013$ at 50 GeV) debunching takes about 100 ms [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 273, 290].

## 2. Common theory: what sets the momentum compaction

### 2.1 Definitions and exact forms

$$\alpha_c=\frac{\Delta C/C}{\Delta p/p}=\frac{1}{C}\oint\frac{D(s)}{\rho(s)}\,ds,\qquad \gamma_t=\frac{1}{\sqrt{\alpha_c}} \qquad (2.1)$$

[jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 232; alpha_c_tutorial p. 16]. $D$ is the horizontal dispersion (m), $\rho$ the bending radius (m), $C$ the circumference (m). Only the dispersion inside dipoles counts: straight sections and dipole-free cells contribute nothing whatever their dispersion.

Sum over thin dipoles: $\alpha_c=\sum_i D_i\theta_i/C$ with $\theta_i$ the bend angle of dipole $i$ (Trbojevic Eq. 3, corrected as in Section 5) [trbojevic_transition_design p. 1].

Note (not in source): if all dipoles have the same bending radius, $\int_{dipoles}ds=2\pi\rho$, so

$$\alpha_c=\frac{2\pi\langle D\rangle_{dip}}{C}=\frac{\langle D\rangle_{dip}}{R}$$

where $\langle D\rangle_{dip}$ is the dispersion averaged over the length of all dipoles. The source extraction of Eldred-Valishev applies the same estimate to their ring ($\langle D\rangle\approx0.47$ to 0.53 m, consistent with their Fig. 10) [eldred_valishev_rcs p. 19]. For $C=474.2$ m ($R=75.47$ m) this gives the most direct design target:

| target | $\alpha_c$ | required $\langle D\rangle_{dip}$ |
|---|---|---|
| $\gamma_t=9.53$ (limit) | 0.01102 | < 0.832 m |
| $\gamma_t=12$ | 0.00694 | < 0.524 m |
| $\gamma_t=13.8$ (PD2 margin) | 0.00525 | < 0.396 m |
| $\gamma_t=18.6$ (Chou margin) | 0.00289 | < 0.218 m |
| $\gamma_t=\infty$ | 0 | = 0 |
| imaginary | < 0 | < 0 |

Chou's ring illustrates it: $\langle D\rangle_{dip}=0.232$ m against a 2.4 m dispersion peak in the bend-free cells (source extraction's arithmetic) [chou_rcs p. 2].

Note (not in source): Syphers-Eldred, $C=570$ m ($R=90.72$ m), $\alpha_c=3.0\times10^{-3}$ [syphers_eldred_rcs_design p. 37] imply $\langle D\rangle_{dip}=0.003\times90.72=0.272$ m. Their figure shows $D=0$ at the first and last dipole entrance, 0.30 to 0.70 m in the inner six dipoles (read from figure, approx.) [syphers_eldred_rcs_design p. 36]; a crude length average of those readings is 0.3 to 0.45 m, so the figure confirms the printed $\alpha_c$ only to within about 50 %. Here the dispersion is small everywhere, including the bends, instead of being parked in a bend-free cell as in Chou.

### 2.2 Fourier (Courant-Snyder) form

$$\alpha_c=\frac{\nu_x^3}{R}\sum_{n=-\infty}^{\infty}\frac{|a_n|^2}{\nu_x^2-n^2},\qquad a_n=\frac{1}{2\pi}\int_0^{2\pi}\frac{\beta_x(\phi)^{3/2}}{\rho(\phi)}e^{-in\phi}\,d\phi \qquad (2.2)$$

[gupta_transition_design p. 1; jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 232]. $\phi$ is the normalized horizontal phase ($\mu/\nu_x$, 0 to $2\pi$ around the ring), $R$ the average radius. The dispersion itself is $D=\beta^{1/2}\nu^2\sum_n a_ne^{in\phi}/(\nu^2-n^2)$ [gupta_transition_design p. 1].

- The $n=0$ term gives $\alpha_c\approx1/\nu_x^2$, i.e. $\gamma_t\approx\nu_x$ for a regular lattice [gupta_transition_design p. 1; jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 232].
- A harmonic $n>\nu_x$ of $\beta_x^{3/2}/\rho$ contributes negatively; a strong one with $n$ just above $\nu_x$ drives $\alpha_c$ to zero or below [gupta_transition_design p. 1; jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 232].
- The cell periodicity contributes little because the tune is normally much less than the number of cells [gupta_transition_design p. 1].

### 2.3 The two routes

Route 1, lower a positive $\alpha_c$ (high real $\gamma_t$):
- Strong focusing: in a regular FODO cell higher phase advance (up to 90° per cell) gives smaller dispersion [trbojevic_transition_design p. 2]; $\gamma_t\approx\nu_x$ for regular lattices. PD2: $m_x=8$ ($96°$ per cell) gives $\gamma_t$ above the energy reach, $m_x=6$ gives insufficient horizontal focusing [protondriver2_2002/01_ch01-03_layout_optics p. 40]. Nagaitsev-Lebedev: 102° FODO cells keep dispersion small, $T_t=13.3$ GeV [nagaitsev_lebdev_rcs p. 3-4]. Eldred-Valishev: splitting achromatic arcs into many short FODO bends minimizes both peak beta and $\alpha_c$ [eldred_valishev_rcs p. 18].
- Keep arc beta small: Nagaitsev-Lebedev state that large beta values in the arcs would bring transition into the energy range regardless of cell type (FODO, doublet, triplet) [nagaitsev_lebdev_rcs p. 3].
- Short FODO cells (about 8.5 m, about 100° per cell, Note) with an empty half-cell near each arc end as dispersion suppressor: Syphers-Eldred, $\alpha_c=3.0\times10^{-3}$ with $\hat D=0.7$ m; the source states that "the tight-focusing combined with the 'missing dipole' feature minimizes the momentum compaction factor to avoid transition crossing" and that in FODO cells peak beta is proportional to cell length [syphers_eldred_rcs_design p. 36-37].
- Achromatic modules that put the dipoles at low $D$ and the dispersion peak in a bend-free cell (missing-dipole module): Chou ($\gamma_t=18.6$), J-PARC RCS ($\gamma_t=9.14$ at $\nu_x=6.68$), PD2 short central dipole carrying 40 % of $\alpha_c$ [chou_rcs p. 1-2; jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119; protondriver2_2002/01_ch01-03_layout_optics p. 29].
- Dispersion-free straights carry phase advance without contributing to $\alpha_c$.

Route 2, make $\alpha_c\le0$ (imaginary $\gamma_t$): put most bends where $D<0$.
- Harmonic approach: superperiodicity $S$ just above $\nu_x$ (Gupta; KAON factory rings) [gupta_transition_design p. 1; wei_ring_design/01_p001-028 p. 8].
- Modular approach: supercells with missing dipoles placing the bends at negative dispersion (J-PARC MR; Servranckx et al. 1989, Iliev and Servranckx 1993 as cited by Wei) [wei_ring_design/01_p001-028 p. 8; jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 236].
- $\pi$-straight insertions (Teng) [teng_transition_design p. 3].
- Normalized dispersion design (Trbojevic) [trbojevic_transition_design p. 1-2].
- Reverse bends (Vladimirski and Tarasov 1955; Serpukhov proposal), mentioned but not worked out in the references [teng_transition_design p. 1; gupta_transition_design p. 1].
- Low-$\beta$ regions coinciding with negative dispersion (PD2 IG triangle) [protondriver2_2002/01_ch01-03_layout_optics p. 42].

Wei's summary: newly designed rings usually avoid transition "by choice of injection and extraction energy or by lattice manipulation, creating negative dispersion in the bends" [wei_ring_design/01_p001-028 p. 18]. Costs as stated by Wei: the harmonic approach gives large dispersion oscillations and no dispersion-free sections; the modular approach usually needs many quadrupole families [wei_ring_design/01_p001-028 p. 8].

### 2.4 Normalized dispersion picture (useful for any method)

$\chi=D/\sqrt\beta$, $\xi=D'\sqrt\beta+D\alpha_x/\sqrt\beta$. Between dipoles $(\xi,\chi)$ rotates by the phase advance at fixed amplitude; a dipole moves it along $+\xi$ [trbojevic_transition_design p. 1]. Note (not in source): in this picture a module is an achromat when the dipole kicks bring the point back to the origin; Chou's "two equal bends separated by 180° in betatron phase form an achromatic bend" [chou_rcs p. 1] is the simplest case, and the 360° achromat of FODO cells in the alpha_c tutorial is another [alpha_c_tutorial p. 13-14].

## 3. Method A: Teng pi-straight insertions (zero or negative alpha_c without reverse bends)

Source: L. C. Teng, NAL FN-232 (1971) [teng_transition_design p. 1-16].

### 3.1 Idea

- In a FODO (AG) ring the off-momentum closed orbit oscillates about a mean orbit. Over an inward swing (AB) the first-order path-length increment is negative, over an outward swing (BC) it is positive; the net is positive but small, which gives a large $\alpha_c$ (low $\gamma_t$) [teng_transition_design p. 2-3].
- Reverse bending over BC turns its increment negative and can cancel the net positive increment, giving $\alpha_c=0$ (Vladimirski and Tarasov 1955) [teng_transition_design p. 1, 3].
- Teng's variant: make the curvature zero over BC, i.e. make BC a straight section with horizontal phase advance $\pi$ (a "pi-straight section"). The increment over BC becomes zero, and AB + BC is still negative, about half of the reverse-bend case. Zero total increment (infinite $\gamma_t$) can still be reached [teng_transition_design p. 3].
- Advantages over reverse bending: no reverse-bend magnets, and the long straights are needed anyway for injection, extraction and RF [teng_transition_design p. 3].
- Any matched long straight section with phase advance close to $\pi$ can be used; the exact $\pi$-straight is the simplest to analyse [teng_transition_design p. 3]. The effect was first noticed in the lattice of the 500 MeV booster proposed for the Argonne ZGS (1969); Garren (Frascati 1965) proposed $\pi$-straights [teng_transition_design p. 1].

### 3.2 Formalism (3x3 dispersion matrices)

Horizontal optics plus dispersion transfer matrix [teng_transition_design p. 4]:

$$\begin{pmatrix} a & b & e\\ c & d & f\\ 0&0&1\end{pmatrix} \equiv (M|D),\qquad M=\begin{pmatrix}a&b\\c&d\end{pmatrix},\quad D=\begin{pmatrix}e\\f\end{pmatrix}$$

$M$ is the 2x2 betatron matrix, $D$ the dispersion-generation vector (here $D$ is Teng's symbol for a vector; elsewhere on this page $D$ is the dispersion function). Rules [teng_transition_design p. 4-5]:

- $(M|D)\,\Xi = M\Xi + D$ for $\Xi=(\xi,\xi')^T$ (Eq. 2).
- $(M_2|D_2)(M_1|D_1) = (M_2M_1\,|\,M_2D_1+D_2)$ (Eq. 3).
- $(M|D)^n = \big(M^n\,|\,(1-M^n)(1-M)^{-1}D\big)$ (Eq. 4).
- Periodic dispersion vector $X=(x,x')^T$ of a cell: $D=(1-M)X$ (Eq. 5). Here $x$ is the dispersion function (m), $x'$ its slope.
- A $\pi$-straight has $(M|D)=(-1|0)$: $M=-I$, no dispersion generated [teng_transition_design p. 5].

Insert $\pi$-straights at points A, B, ... separated by one repetition length (which may contain many cells) of phase advance $\mu$ (not counting the insertion). For a running point P in the repetition length, with $M_1$ the matrix from the start of the repetition length to P, the change of the periodic dispersion is [teng_transition_design p. 6-8]:

$$\Delta X_P = -2(1-M_P^2)^{-1}M_1(1-M_A)X_A = -\frac{1}{\cos\frac{\mu}{2}}M_1M_A^{-1/2}X_A \qquad (10)$$

with the intermediate identities $(1-M_P^2)^{-1} = (1-M_P^{-2})/(4\sin^2\mu)$ and $(1-M_A^{-2})(1-M_A)=4\cos\tfrac{\mu}{2}(1-\cos\mu)M_A^{-1/2}$; $M_A^{-1/2}$ is $M_A$ with $\mu$ replaced by $-\mu/2$ [teng_transition_design p. 7]. Written out with the unperturbed Twiss functions [teng_transition_design p. 8]:

$$\Delta x = \bar x - x = -\frac{\sqrt\beta}{\cos\frac{\mu}{2}}\left[(\cos\phi+\alpha_A\sin\phi)\frac{x_A}{\sqrt{\beta_A}} + \sin\phi\,\sqrt{\beta_A}\,x_A'\right] \qquad (12)$$

- $\bar x$, $x$: dispersion with and without the insertions (m).
- $\beta$: horizontal beta at the running point (m); $\alpha_A$, $\beta_A$, $x_A$, $x_A'$: Twiss alpha, beta, dispersion and its slope at the insertion point, all before insertion.
- $\phi$: horizontal phase measured from the middle of the repetition length (phase from its start minus $\mu/2$).

New path-length integral per repetition length (the insertion itself contributes zero) [teng_transition_design p. 9]:

$$\int_{-\mu/2}^{\mu/2}\frac{\bar x}{\rho}\beta\,d\phi = \int_{-\mu/2}^{\mu/2}\frac{x}{\rho}\beta\,d\phi - \frac{1}{\cos\frac{\mu}{2}}\left[(C+\alpha_AS)\frac{x_A}{\sqrt{\beta_A}} + S\sqrt{\beta_A}\,x_A'\right] \qquad (13)$$

$$C\equiv\int_{-\mu/2}^{\mu/2}\frac{\beta^{3/2}}{\rho}\cos\phi\,d\phi,\qquad S\equiv\int_{-\mu/2}^{\mu/2}\frac{\beta^{3/2}}{\rho}\sin\phi\,d\phi$$

$\rho(\phi)$ is the bending radius (m). Note (not in source): $\beta\,d\phi=ds$, so the left side is $\int D/\rho\,ds$ over one repetition length, i.e. $C_{ring}\,\alpha_c/N$. Because of the $1/\cos(\mu/2)$ factor, a choice of $\mu$ near an odd multiple of $\pi$ makes the second term cancel the first: $\alpha_c=0$ [teng_transition_design p. 9].

### 3.3 Crude design rule for the arc phase advance and the tune

Insert at points with $\alpha_A=0$, hence $x_A'=0$ (quadrupole centres). Approximating $C\approx 2\langle\beta^{3/2}/\rho\rangle\sin(\mu/2)$ and $\int x\beta/\rho\,d\phi\approx\langle\beta^{3/2}/\rho\rangle\langle x/\sqrt\beta\rangle\mu$ with $\langle x/\sqrt\beta\rangle\approx x_A/\sqrt{\beta_A}$, zero $\alpha_c$ requires [teng_transition_design p. 9-10]:

$$\frac{\mu}{2}\approx\tan\frac{\mu}{2} \qquad (17)$$

Let $\mu=(2n-1)\pi-2\pi\varepsilon$ ($n$ integer). With $N$ symmetric insertions, $2\pi\nu=N(\mu+\pi)$ so $\nu=nN-\varepsilon N$ (Eq. 18). The source states that $\nu$ must be (integer) $\pm 1/4$ and sets $\varepsilon N=1/4$, $\varepsilon=1/(4N)$ (Eq. 19); then $\mu=2\pi(\nu/N-\tfrac12)$ (Eq. 20) and [teng_transition_design p. 10-11]:

$$\nu \approx N\left(\frac12+\frac1\pi\cot\frac{\pi}{4N}\right) \qquad (21)$$

which the source calls the approximate upper limit of the tune for $N$ insertions [teng_transition_design p. 11]:

| $N$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| $\nu$ (Eq. 21) | 0.82 | 2.54 | 5.06 | 8.40 | 12.5 | 17.5 | 23.3 | 29.9 | 37.2 | 45.4 |

- The 1/4 rule is stated without justification [teng_transition_design p. 11]. With $\nu=nN-1/4$, it is $\nu+1/4$, not the integer part of $\nu$, that is a multiple of $N$ (the source extraction's reading of the example) [teng_transition_design p. 11].
- Note (not in source): the non-zero roots of $x=\tan x$ (with $x=\mu/2$) are $x=4.4934$, $7.7253$, $10.9041$ rad, i.e. $\mu=514.9°$, $885.2°$, $1249.4°$ of horizontal phase between insertions, and $\nu=N(\mu/2\pi+\tfrac12)=1.930N$, $2.959N$, $3.971N$. Teng's example ($N=6$, $\nu_x=17.77$) is on the second root ($2.959\times6=17.75$). For a Booster-size ring the first root gives $\nu_x\approx5.8$ ($N=3$), $7.7$ ($N=4$), $9.65$ ($N=5$), $11.6$ ($N=6$). These are crude-estimate values; the example shows the estimate overshoots into $\alpha_c<0$ (next subsection).
- Note (not in source): a matched periodic dispersion-free straight of total horizontal phase advance $\pi$ has $M = I\cos\mu + J\sin\mu = -I$ for $\mu=\pi$, so two FODO cells of $90°$ each, matched to the arc, form a $\pi$-straight.

### 3.4 Worked example: 400 GeV NAL main ring with 6 pi-straights

SYNCH printouts are given in full [teng_transition_design p. 13-16]; units m, kG, kG/m, kG m (inferred by the source extraction). The source extraction checked every row by thick-lens transport.

Parameters [teng_transition_design p. 12-14]:

| quantity | value |
|---|---|
| beam energy | 400 GeV, $B\rho=13373.8188$ kG m (1337.38 T m) |
| average orbit radius | 988.0 m; circumference $6\times1034.63862=6207.83$ m (Note, not in source) |
| dipole | B: 6.0706 m, 19.225214 kG (1.9225 T); 720 dipoles, $2\pi/720$ each (Note, not in source) |
| quadrupoles | half-quad elements QF, QD 1.0668 m each, $\pm213.0$ kG/m ($\pm21.3$ T/m); same gradient in cells and insertions |
| drifts | O 0.3048 m, OO 2.1082 m, OOO 4.2672 m, OOOO 29.183356 m |
| normal FODO cell | 59.4868 m, 8 dipoles, bend 0.06981317 rad ($2\pi/90$), phase advance 0.16413848 (x), 0.16464660 (y) in units of $2\pi$ (59.09°, 59.27°) |
| ring of normal cells only | $\gamma_t^2=204.27$, $\gamma_t=14.29$ (Note, not in source) |
| insertions | $N=6$ $\pi$-straights, 142.33662 m each, phase 0.5000 (x and y) in units of $2\pi$ |
| arc between insertions | 15 normal cells |
| superperiod | CSTR + 15 C = 1034.63862 m, 6 superperiods |
| tunes | $\nu_x=17.772$, $\nu_y=17.818$ |
| $\gamma_t^2$ | $-1811$ (insertion at mid-D), $-4778$ (insertion at mid-F) |
| $\alpha_c=1/\gamma_t^2$ | $+4.895\times10^{-3}$ (normal ring), $-5.52\times10^{-4}$ (mid-D), $-2.09\times10^{-4}$ (mid-F) (Note, not in source) |

Element sequences [teng_transition_design p. 13, 15]:

- Normal cell (mid-D start), 59.4868 m: `QD OO B O B O B O B O QF QF OO B O B O B O B O QD`, i.e. half-QD (1.0668) - OO (2.1082) - 4 x [B (6.0706) - O (0.3048)] - QF (2.1336, two half elements) - OO - 4 x [B - O] - half-QD.
- $\pi$-straight CSTR, 142.33662 m: `OOOO QF QF QF QF OOO QD QD QD QD OOOO OOOO QF QF QF QF OOO QD QD QD QD OOOO`, i.e. 29.1834 m drift - QF block (4 x 1.0668 = 4.2672 m) - 4.2672 m drift - QD block (4.2672 m) - 2 x 29.1834 m drift - QF block - 4.2672 m drift - QD block - 29.1834 m drift. All quads at the normal-cell gradient $\pm213$ kG/m. Symmetry point at 71.16831 m.
- Superperiod: CSTR followed by 15 normal cells; starts at the centre of a normal-cell QD (mid-D case) or QF (mid-F case). In both cases the first quad block after the first 29.18 m drift is a QF block.

Optics, normal cell (mid-D start) [teng_transition_design p. 13]:

| s (m) | element end | $\beta_x$ (m) | $\alpha_x$ | $D$ (m) | $D'$ | $\beta_y$ (m) | $\alpha_y$ |
|---|---|---|---|---|---|---|---|
| 0.00000 | start (QD centre) | 35.3506 | 0.000 | 3.23260 | 0.00105 | 102.6260 | 0.000 |
| 3.17500 | OO | 38.8932 | -0.721 | 3.38143 | 0.05615 | 93.7404 | 1.630 |
| 15.62100 | B (2nd) | 62.8877 | -1.207 | 4.18885 | 0.07360 | 59.1817 | 1.146 |
| 28.67660 | O (4th) | 101.0653 | -1.717 | 5.26368 | 0.09105 | 35.9058 | 0.637 |
| 29.74340 | QF centre | 102.9083 | 0.000 | 5.31289 | 0.00107 | 35.2307 | 0.000 |
| 45.36440 | B | 59.3576 | 1.149 | 4.08015 | -0.07148 | 62.7044 | -1.204 |
| 59.48680 | QD centre | 35.3506 | 0.000 | 3.23260 | 0.00105 | 102.6260 | 0.000 |

Maxima: $\beta_x=102.908$ m, $\beta_y=102.626$ m, $D=5.313$ m [teng_transition_design p. 13].

Optics through the $\pi$-straight, mid-D case (rows 0 to 22 of the superperiod printout) [teng_transition_design p. 14]:

| s (m) | element end | $\psi_x$ ($2\pi$) | $\beta_x$ | $\alpha_x$ | $D$ (m) | $D'$ | $\psi_y$ ($2\pi$) | $\beta_y$ | $\alpha_y$ |
|---|---|---|---|---|---|---|---|---|---|
| 0.00000 | start | 0 | 35.3506 | 0.000 | -0.30970 | 0.76391 | 0 | 102.6260 | 0.000 |
| 29.18336 | OOOO | 0.10984 | 59.4426 | -0.826 | 21.98382 | 0.76391 | 0.04410 | 110.9155 | -0.284 |
| 33.45056 | QF block end | 0.12171 | 50.0345 | 2.813 | 21.97685 | -0.76710 | 0.04963 | 149.4319 | -9.598 |
| 37.71776 | OOO | 0.13949 | 29.2714 | 2.053 | 18.70348 | -0.76710 | 0.05320 | 242.6932 | -12.257 |
| 40.91816 | inside QD block | 0.16035 | 21.6217 | 0.466 | 17.72756 | 0.14896 | 0.05509 | 281.4509 | 0.813 |
| 41.98496 | QD block end | 0.16833 | 21.0741 | 0.050 | 18.04785 | 0.45242 | 0.05570 | 274.6736 | 5.502 |
| 71.16831 | OOOO (centre) | 0.32419 | 58.6482 | -1.338 | 31.25098 | 0.45242 | 0.09555 | 50.5097 | 2.179 |
| 100.35167 | OOOO | 0.37039 | 177.2536 | -2.726 | 44.45410 | 0.45242 | 0.41268 | 20.2563 | -1.143 |
| 101.41847 | inside QF block | 0.37134 | 179.8606 | 0.297 | 44.53302 | -0.30469 | 0.42053 | 23.2239 | -1.656 |
| 104.61887 | QF block end | 0.37436 | 150.4376 | 8.391 | 40.00096 | -2.48888 | 0.43758 | 40.7536 | -4.116 |
| 108.88607 | OOO | 0.38028 | 87.4695 | 6.365 | 29.38039 | -2.48888 | 0.44920 | 83.9007 | -5.995 |
| 113.15327 | QD block end | 0.39016 | 59.4425 | 0.826 | 22.60323 | -0.76391 | 0.45591 | 110.9341 | 0.285 |
| 142.33662 | OOOO (end) | 0.50000 | 35.3506 | 0.000 | 0.30970 | -0.76391 | 0.50000 | 102.6261 | 0.000 |

Across the insertion the phase advances by exactly 0.5 in both planes and $(D,D')$ changes sign, as required by $(-1|0)$ [teng_transition_design p. 14]. At the QD centres of the 15 normal cells that follow, $D$ oscillates between $-21.72$ and $+27.65$ m (unperturbed value 3.23 m) [teng_transition_design p. 14]. Summary: $\nu_x=17.77246$, $\nu_y=17.81819$, $\gamma_t^2=-1811.1$, maxima $\beta_x=179.86$ m (index 13, in the insertion QF block), $D=44.53$ m (same place), $\beta_y=281.45$ m (insertion QD block) [teng_transition_design p. 14].

Mid-F case (insertion starts at a QF centre) [teng_transition_design p. 16]: start $\beta_x=102.9083$ m, $\beta_y=35.2307$ m, $D=-0.91806$ m, $D'=0.43129$; insertion maxima $\beta_x=282.08$ m (QF block next to the second 29.18 m drift pair), $\beta_y=179.88$ m; insertion $D$ peaks at 26.30 m; in the normal cells $D$ at QF centres oscillates between $-35.87$ and $+45.62$ m (unperturbed 5.31 m). $\gamma_t^2=-4778.1$. Mid-D and mid-F swap the planes of the beta maxima.

The two results ($\gamma_t^2=-1811$ and $-4778$ instead of $\infty$) mean that the path-length increment was over-reduced: negative momentum compaction, "presumably because the $\nu_x$ values chosen are closer to 18 than 1/4" [teng_transition_design p. 12].

### 3.5 Costs stated by the source

- $\beta$ is large in the $\pi$-straights, "inherent in the design of the $\pi$-straight section" [teng_transition_design p. 12].
- "Serious drawback": very large local dispersion maxima (about 45 m against 5.3 m in the normal cells, a factor 8.4), which make stringent demands on magnet aperture. Inherent in the method. Reduced by increasing the number of insertions (e.g. from 6 to 9) [teng_transition_design p. 12].
- Peak $\beta_x/\beta_y$ rise from 103/103 m to 180/281 m (mid-D) or 282/180 m (mid-F) [teng_transition_design p. 13-16].
- Section IV is a "very crude estimate" [teng_transition_design p. 10]. Note (not in source): in the example $\mu/2=7.735$ rad and $\tan(\mu/2)=8.35$.

### 3.6 Recipe (Teng)

1. Start from a regular FODO ring; compute its periodic $\beta$, $D$, $\mu_{cell}$ [teng_transition_design p. 9].
2. Choose the number of insertions $N$ (superperiodicity) and insertion points at quadrupole centres ($\alpha_x=0$, $D'=0$) [teng_transition_design p. 9].
3. Build each insertion as a dispersion-free matched straight with horizontal transfer matrix $-I$ (phase $\pi$); Teng also uses $\pi$ vertically [teng_transition_design p. 5, 14].
4. Choose the arc phase advance between insertions $\mu$ so that Eq. (13) gives zero (or negative) path-length increment; crude rule $\mu/2\approx\tan(\mu/2)$, $\nu\approx nN-1/4$, upper limit Eq. (21) [teng_transition_design p. 9-11].
5. Compute $\gamma_t^2$ numerically (the sign is sensitive to $\mu$ and to D-centre or F-centre insertion points) and trim the arc phase [teng_transition_design p. 12].
6. Size apertures for the large dispersion wave in the arcs and the large beta in the insertions; add insertions to reduce it [teng_transition_design p. 12].
7. The insertion can use the normal-cell quadrupoles only (same gradient, blocks of 4 half-quads) [teng_transition_design p. 15].

## 4. Method B: Gupta harmonic methods (trim quadrupoles, missing magnets, modulated drifts)

Source: R. C. Gupta, J. I. M. Botman, M. K. Craddock, IEEE Trans. Nucl. Sci. NS-32 (1985) 2308, for the TRIUMF KAON Factory (100 uA, 30 GeV) [gupta_transition_design p. 1-3]. Motivation: even with $\gamma_t$ jumps, transition crossing in proton synchrotrons loses "typically a few percent", unacceptable for activation at these currents [gupta_transition_design p. 1].

### 4.1 Principle: a superperiod harmonic near the tune

Start from Eq. (2.2) in Section 2 (Courant-Snyder Fourier form). In most rings the $n=0$ term dominates and $\gamma_t\approx\nu_x$. If a superperiodicity $S$ is imposed, the harmonics $n=\pm S$ add [gupta_transition_design p. 1]:

$$\alpha_c \approx \frac{1}{\nu^2}\left(1 + 2|a_S|^2\,\frac{\nu^3}{R}\,\frac{\nu^2}{\nu^2 - S^2}\right) \qquad (3)$$

(source's Eq. 3 as printed has $\alpha_0=1/\nu^2$ outside; the factor 2 counts $a_S$ and $a_{-S}$; other harmonics neglected).

Rules from Eq. (3) [gupta_transition_design p. 1]:
- A small $a_S$ changes $\gamma_t$ strongly if $S$ is close to $\nu$ (phase advance per superperiod close to $2\pi$).
- To raise $\gamma_t$, choose $S$ just above $\nu$ (phase advance per superperiod just below $2\pi$). Then $\nu^2-S^2<0$ and the harmonic lowers $\alpha_c$.
- With $\nu<S$ and a strong enough harmonic, $\alpha_c<0$: imaginary $\gamma_t$.
- $S<\nu$ lowers $\gamma_t$ below $\nu$ (Fig. 1 branch $\nu/S>1$) [gupta_transition_design p. 2].
- $a_S$ is the $S$-th harmonic of $\beta^{3/2}/\rho$: it can be made by modulating $\beta$ (focusing), $1/\rho$ (bending), or both in phase.
- The natural cell periodicity contributes little because the tune is normally much less than the number of cells.

Limit on the beta modulation [gupta_transition_design p. 1-2]: a gradient perturbation $k(s)$ changes beta as

$$\frac{\Delta\beta}{\beta} = -\frac{\nu}{\pi}\sum_{n}\frac{J_n\,e^{in\phi}}{4\nu^2 - n^2},\qquad J_n = \int_0^C \beta_0(s)\,k(s)\,e^{-in\phi}\,ds \qquad (4, 5)$$

and the harmonic it creates is

$$a_S \approx \frac{3\nu}{2\pi}\left(\frac{R}{\nu}\right)^{1/2}\frac{J_S}{4\nu^2 - S^2} \qquad (6)$$

- $S\approx2\nu$ would be more effective for $\alpha_c$ (change goes as $a_S^2$) but gives large beta beating (denominator $4\nu^2-n^2$). Use $S\approx\nu$ and keep the $2S$-th harmonic $J_{2S}$ of $\beta_0k$ small [gupta_transition_design p. 2].
- Harmonic needed for $\alpha_c=0$ [gupta_transition_design p. 2]: $a_S = \nu^{-2}\sqrt{(R/\nu)\,|\nu^2 - S^2|/2}$ (Eq. 7; the printed radicand is $(\nu^2-S^2)$, negative for $\nu<S$; magnitude implied, source extraction's correction).
- With only this harmonic, $\Delta\beta/\beta\approx\tfrac43|1-S/\nu|^{1/2}e^{iS\phi}$ (Eq. 8): beta modulation is small for $\nu\approx S$ [gupta_transition_design p. 2]. The source extraction could not reproduce the prefactor (it finds an extra $1/\nu$); use Eq. 8 only for the scaling with $|1-S/\nu|^{1/2}$.

### 4.2 Variant B1: trim quadrupole pairs (beta modulation)

- In each superperiod, one focusing and one defocusing trim quadrupole about $\pi$ apart in phase modulate $\beta$ (Teng, Ohnuma; Hardt with a different approach; used in the proposed SIS lattice) [gupta_transition_design p. 2].
- Excite them unequally, $k+\delta k$ and $-k+\delta k$: $k$ feeds mainly $J_S$, $\delta k$ mainly $J_{2S}$; use $\delta k$ as a fitting variable to keep $\beta$ nearly unchanged at the point midway between the two quads [gupta_transition_design p. 2].
- No worked example or numbers are given for this variant in the references.

### 4.3 Variant B2: missing-magnet lattice (bending modulation), closed-form estimate

Each superperiod has $p$ cells, of which $e$ are empty (no dipoles) and $p-e$ filled; $S$ superperiods with reflection symmetry. The harmonic is [gupta_transition_design p. 2]:

$$a_S \approx -\frac{\sin(\pi e/p)}{\pi}\,\frac{\sqrt{R}}{\nu^{3/2}}\,\frac{p}{p-e}$$

(printed with $\nu^3$; the source extraction shows that $\nu^{3/2}$ is needed for consistency with Eq. 9, so the printed exponent is likely a typo). Result [gupta_transition_design p. 2]:

$$\frac{1}{\gamma_t^2} \approx \frac{1}{\nu^2}\left[1 + 2\,\frac{\sin^2(\pi e/p)}{\pi^2}\left(\frac{p}{p-e}\right)^2\frac{\nu^2}{\nu^2 - S^2}\right]$$

$$D_x(\phi) = \sqrt{\frac{\beta R}{\nu^3}}\left[1 - 2\,\frac{\sin(\pi e/p)}{\pi}\left(\frac{p}{p-e}\right)\frac{\nu^2}{\nu^2 - S^2}\cos S\phi\right] \qquad (9)$$

- $p$: cells per superperiod; $e$: empty cells per superperiod (centred at $\phi=0$); $S$: number of superperiods; $\nu$: horizontal tune; $R$: average radius (m); $\beta$: horizontal beta (m); $\phi$: normalized phase ($0$ to $2\pi$ around the ring).
- Eq. (9) agrees well with DIMAT tracking for $e/p=1/4$ (one of four cells empty) [gupta_transition_design p. 2].

Fig. 1 of the source, $e/p=1/4$ (read from figure, approx.) [gupta_transition_design p. 2]:

| $\nu/S$ | $\gamma_t$ Eq. 9 | $\gamma_t$ DIMAT | $\hat D_x$ Eq. 9 (m) | $\hat D_x$ DIMAT (m) |
|---|---|---|---|---|
| 0.70 | 9.3 | 9.3 | 3.8 | 4.0 |
| 0.80 | 11.5 | 11.5 | 4.0 | 4.3 |
| 0.85 | 14 | 15 | 4.5 | 4.8 |
| 0.88 | 18 | 22 | 5 | 5.3 |
| 0.90 | about 30 (asymptote about 0.91) | asymptote about 0.895 | 5.5 | 6 |
| 0.95 | imaginary (not plotted) | imaginary | 10 | 11 |
| 0.98 | imaginary | imaginary | about 35 (asymptote near 0.985) | asymptote near 0.98 |
| 1.05 | 7.5 | 7 | 10 | 11 |
| 1.10 | 9.7 | 9 | 5.3 | 6.5 |
| 1.20 | 12 | 10.7 | 3.4 | 4.3 |
| 1.30 | 13.2 | 11.7 | 2.8 | 3.6 |

- Note (not in source; source extraction): with $e/p=1/4$ the coefficient $2\sin^2(\pi/4)(4/3)^2/\pi^2=0.180$; $\alpha_c=0$ at $\nu/S=\sqrt{1/1.180}=0.921$; the curves are consistent with $S=12$. Between $\nu/S\approx0.91$ and 1.0, $\gamma_t$ is imaginary [gupta_transition_design p. 2].
- The peak dispersion diverges as $\nu\to S$ (Fig. 1). The usable window for a high real $\gamma_t$ is narrow: $\gamma_t$ goes from 14 to 30 between $\nu/S=0.85$ and 0.90 while $\hat D_x$ grows from 4.5 to 5.5 m [gupta_transition_design p. 2].

Note (not in source): general form of the $\alpha_c=0$ condition from Eq. (9). Let $K = 2\sin^2(\pi e/p)(p/(p-e))^2/\pi^2$. Then $\alpha_c=0$ at $\nu/S=1/\sqrt{1+K}$, and $\alpha_c<0$ for $1/\sqrt{1+K}<\nu/S<1$.

| $e/p$ | $K$ | $\nu/S$ at $\alpha_c=0$ |
|---|---|---|
| 1/4 | 0.180 | 0.921 |
| 1/3 | 0.342 | 0.863 |
| 1/2 | 0.811 | 0.743 |

($K$ for $e/p=1/3$: $2\times0.75\times2.25/9.870=0.342$; for $e/p=1/2$: $2\times1\times4/9.870=0.811$.) Eq. (9) is a smooth approximation (it replaces $\beta$ by $R/\nu$). Applied to the J-PARC MR module ($e/p=1/3$, phase per module $0.75\times2\pi$, so $\nu/S=0.75$) it gives $\alpha_c\nu^2=1-0.342\times0.5625/0.4375=0.56>0$, while the real lattice reaches $\alpha_c$ from $-0.0022$ to $+0.0022$ (Section 6). With only 3 cells per superperiod the smooth approximation is not reliable; use Eq. (9) only for orientation and check with MAD-X.

### 4.4 Variant B3: modulated-drift combined-function lattice (bending and focusing modulated together)

Worked example: 30 GeV ring, 48 combined-function cells, $S=12$ superperiods (4 cells each), $R=131.6$ m, CERN ISR magnets "divided in two blocks each 2.5 m long" with field indices $-229.4$ and $+218.7$ [gupta_transition_design p. 2]. Note (not in source; source extraction): circumference $2\pi R=826.9$ m, superperiod 68.91 m, regular cell 17.23 m; the arithmetic and Figs. 6-7 favour 5 m per F or D magnet.

Construction [gupta_transition_design p. 2]:
- Cluster the magnets toward the superperiod centre B and away from the symmetry points A, by changing the drift lengths. Then $1/\rho$ (magnet density) and $\beta^{3/2}$ are both high around B and low around A, so the two modulations add to a strong $S$-th harmonic.
- Put the symmetry points in the middle of focusing magnets: shortening the drift $d$ then raises both $1/\rho$ and $\beta$ near B. Defocusing magnets at the symmetry points would modulate $\beta^{3/2}$ and $1/\rho$ in opposite senses.
- One superperiod, A to A (Fig. 2): `F/2 - a - D - b - F - c - D - d - F(centred on B) - d - D - c - F - b - D - a - F/2`; 4 F and 4 D per superperiod, 8 drifts.
- Drift patterns compared (order $a,b,c,d$; S short, M medium = regular drift, L long): LSLS, LLSS, LMMS.
- The key factor is how $\nu_x$ changes with $(a-d)$, through $1/(\nu^2-S^2)$. In LSLS $\nu_x$ falls with $(a-d)$ so much that $\hat D_x$ eventually decreases while $\gamma_t$ keeps rising.
- Optimized LSLS drifts [gupta_transition_design p. 3]: $a=5.63$ m, $b=2.34$ m, $c=4.64$ m, $d=1.55$ m. Note (not in source): half superperiod drift sum 14.16 m; with 5 m magnets the superperiod is $2\times(14.16+4\times5)=68.32$ m, close to 68.91 m.

Fig. 3, effect of long minus short drift (read from figure, approx.) [gupta_transition_design p. 3]:

| quantity | at 0 m (regular) | LSLS | LMMS | LLSS |
|---|---|---|---|---|
| $\nu_x$ | 11.25 | 11.1 at 2 m, 10.9 at 3 m, 10.6 at 4.5 m, 8.8 at 7 m | rises to 11.9 at 5.1 m | rises to 11.9 at 2.8 m |
| $\gamma_t$ | 10.4 | 13.5 at 2.7 m, 16 at 3 m, 22 at 3.9 m, 30 at 4.4 m | diverges at 3.1 m | diverges at 2.45 m |
| $\hat D_x$ (m) | 1.6 | broad maximum 5.6 at 3.5-4 m, 4.6 at 7 m | 15 at 3.75 m | 15 at 2.35 m |

Fig. 4, peak beta versus long minus short drift (read from figure, approx.) [gupta_transition_design p. 3]:

| pattern | at 0 m | at 2 m | at 3 m | reaches 50 m at |
|---|---|---|---|---|
| LSLS $\hat\beta_x$ | 26 | 28 | 30.5 (36 at 4 m) | 5.15 m |
| LSLS $\hat\beta_y$ | 27.5 | 32 | 38 | 4.2 m |
| LMMS $\hat\beta_x$ | 26 | 32 | 40 | 3.85 m |
| LMMS $\hat\beta_y$ | 27.5 | 31.5 | 35 | 5.1 m |
| LLSS $\hat\beta_x$ | 26 | above 50 | above 50 | 1.75 m |
| LLSS $\hat\beta_y$ | 27.5 | 34 | above 50 | 2.7 m |

LSLS was chosen: two long drifts per half superperiod (24 in the ring) and the lowest $\hat\beta_x$ and $\hat D_x$ [gupta_transition_design p. 2]. Its $1/\rho$ modulation can be raised further by lengthening $a$ and shortening $c$ (Fig. 5).

Fig. 5, LSLS, $b$ and $d$ fixed (values not stated), versus $a-c$ (read from figure, approx.) [gupta_transition_design p. 3]:

| $a-c$ (m) | $\hat\beta_y$ | $\hat\beta_x$ | $\gamma_t$ | $\nu_x$ | $\nu_y$ | $\hat D_x$ (m) |
|---|---|---|---|---|---|---|
| -1.0 | 37.5 | 39 | 12.5 | 11.0 | 9.7 | 4.0 |
| -0.5 | 37 | 35 | 13.5 | 11.0 | 9.8 | 4.5 |
| 0.2 | 37 | 32 (min) | 17 | 11.0 | 9.9 | 6.0 |
| 0.6 | 37 | 32.7 | 25 | 11.0 | 9.9 | 7.0 |
| 0.7 | 37 | 34 | diverges | 11.0 | 10.0 | 7.3 |
| 1.0 | 37.5 | 37 | off scale | 11.0 | 10.0 | 8.5 |
| 1.6 | 39 | 50 | off scale | 11.1 | 10.0 | 12.5 |

Optimized lattice (Fig. 7, one superperiod, read from figure, approx.) [gupta_transition_design p. 3]: $\hat\beta_x\approx30$ m (min 4.7 m), $\hat\beta_y\approx37.5$ m (min 7.5 m), $D_x$ from $+7.3$ m at A (symmetry point, F magnet) to $-4.3$ m at B (superperiod centre); $D_x<0$ over the central magnets. The source does not state $\gamma_t$ of the optimized lattice. Since Fig. 5 diverges at $a-c\approx0.7$ m and the optimized lattice has $a-c=0.99$ m, the source extraction infers (not stated) that $\alpha_c$ of the optimized lattice is near zero or negative [gupta_transition_design p. 3].

Long drifts of 5.63 m and 4.64 m serve as space for RF, injection and extraction [gupta_transition_design p. 1, 3].

### 4.5 Recipe (Gupta)

1. Start from a regular lattice with $\gamma_t\approx\nu_x$ [gupta_transition_design p. 1].
2. Choose $S$ just above $\nu_x$ (phase per superperiod just below $2\pi$). Avoid $S\approx2\nu$ [gupta_transition_design p. 1-2].
3. Create the $S$-th harmonic of $\beta^{3/2}/\rho$: missing dipoles, magnet clustering, trim quad pairs, or a combination in phase [gupta_transition_design p. 1-2].
4. Estimate $\gamma_t$ and $\hat D_x$ with Eq. (9) (missing magnets) [gupta_transition_design p. 2].
5. Watch the tune: $\gamma_t$ and $D_x$ depend on $1/(\nu^2-S^2)$, and the modulation itself shifts $\nu$ [gupta_transition_design p. 2].
6. Keep $J_{2S}$ small (unequal trim excitation, drift pattern) to limit beta growth [gupta_transition_design p. 2].
7. The analysis is linear; chromaticity, apertures, space charge and dynamic aperture are not discussed [gupta_transition_design p. 3].

## 5. Method C: Trbojevic normalized-dispersion design (imaginary gamma_t)

Source: D. Trbojevic, D. Finley, R. Gerig, S. Holmes (Fermilab), 3-page conference paper, printed pages 1536-1538, year not printed [trbojevic_transition_design p. 1-3].

### 5.1 Principle

- Transition is a major restriction for bunches of order $10^{11}$ protons: bunch length very small, momentum spread very large at transition [trbojevic_transition_design p. 1].
- $1/\gamma_t^2=(\Delta L/L)/(\Delta p/p)$ (Eq. 1). To avoid transition, $1/\gamma_t^2<0$ [trbojevic_transition_design p. 1].
- $\Delta L\simeq\sum_i D_i\theta_i$ (Eq. 3 as printed; $\theta_i$ is not defined in the source and the factor $\Delta p/p$ is missing). Note (not in source; source extraction): with $\theta_i$ the bend angle of dipole $i$, $\alpha_c=\sum_i D_i\theta_i/L$; it is negative when the dispersion summed over the dipoles is negative [trbojevic_transition_design p. 1].
- Normalized dispersion coordinates by Floquet transformation (Eq. 4) [trbojevic_transition_design p. 1]:

$$\chi \equiv \frac{D}{\sqrt{\beta}} \equiv A\sin\Phi, \qquad \xi \equiv D'\sqrt{\beta} + \frac{D\,\alpha_x}{\sqrt{\beta}} \equiv A\cos\Phi$$

  $D$ (m), $D'$, horizontal $\beta$ (m), Twiss $\alpha_x$, betatron phase $\Phi$; $\chi$, $\xi$, $A$ in m$^{1/2}$ (Note, not in source).
- Outside dipoles the point $(\xi,\chi)$ rotates about the origin by the betatron phase advance at constant amplitude $A$. A dipole changes $A$, moving the point along the $\xi$ axis toward positive $\xi$ [trbojevic_transition_design p. 1-2].
- To make $\alpha_c<0$, place most dipoles where the point is in the third and fourth quadrants ($\chi<0$, i.e. $D<0$) [trbojevic_transition_design p. 1].
- Note (not in source): the shift of $\xi$ in a thin dipole of angle $\theta$ is $\Delta\xi=\sqrt\beta\,\theta$, so dipoles at small $\beta_x$ barely change the dispersion. This is why the source puts two dipoles at the low-$\beta_x$ centre of the matching cell (below).

### 5.2 Construction

1. Regular FODO cells: in a matched FODO cell the normalized dispersion stays in a small trapezoid centred on the positive $\chi$ axis (first and second quadrants, $D>0$ everywhere) [trbojevic_transition_design p. 2].
2. Instead, take two adjacent FODO cells and start them at a point in the second quadrant ($D>0$, $D'<0$) chosen so that the dipoles of the two cells fall evenly in the third and fourth quadrants. The trajectory is U-shaped: from the second quadrant through the third and fourth to the first [trbojevic_transition_design p. 2, Fig. 1].
3. Phase advance per cell: 55° is best of 55°, 64° and 90° "due to the lowest dispersion values at both ends of the plot". For a transitionless ring, the usual rule (90° per cell gives the smallest dispersion) does not apply [trbojevic_transition_design p. 2]. In Fig. 1 the minimum $\chi$ at $\xi=0$ is about $-0.42$, $-0.48$, $-0.59$ m$^{1/2}$ for the three curves (assignment to 55, 64, 90 degrees uncertain; read from figure, approx.).
4. Close the dispersion and match beta with a low-beta cell. Its highest $D$ is at its focusing quadrupoles. Put two dipoles in the middle of the low-beta cell where $\beta_x$ is very small, so their effect on $D$ is very small. The two 55° FODO cells give the lowest starting $D$ for the low-beta cell [trbojevic_transition_design p. 2].
5. Basic repetitive unit: two regular FODO cells with six dipoles per cell (12 dipoles, all at $D<0$) plus one low-beta cell with two dipoles; all betatron functions matched [trbojevic_transition_design p. 2]. In normalized space the low-beta cell occupies most of the upper half plane (peak $\chi\approx1.12$), the FODO cells the lower half (minimum $\chi\approx-0.41$) [trbojevic_transition_design p. 2, Fig. 2, read from figure, approx.].
6. Straight sections: low-beta insertions without dipoles. Remove two dipoles from the first half cell of the FODO cell to make room for injection or extraction kickers, and two more dipoles from the end of the last half FODO cell to match the dispersion to the rest of the ring [trbojevic_transition_design p. 2].
7. Injection and fast extraction: 90° phase advance from kicker to magnetic septum; slow extraction: 90° from electrostatic septum to magnetic septum; the beam must not be limited by the aperture of the downstream element [trbojevic_transition_design p. 2].
8. Robustness check: apply a quadrupole gradient error and look for changes in $\beta$ and $D$ (the source saw no noticeable change; error size not given) [trbojevic_transition_design p. 3].

### 5.3 Worked example

| quantity | value |
|---|---|
| energy | 150 GeV (abstract) [trbojevic_transition_design p. 1] |
| circumference / average radius | 3071 m / 488.8 m [trbojevic_transition_design p. 3] |
| $\gamma_t$ | $i\,18.27$; Note (not in source): $\alpha_c=-1/18.27^2=-3.0\times10^{-3}$ |
| tunes | both "slightly higher than 18" |
| dispersion | between $-2.7$ and $+2.7$ m; less than 2 m in the straight sections |
| peak beta | $\beta_x=75$ m, $\beta_y=78$ m |
| natural chromaticity | $-35.5$ (x), $-26.8$ (y) |
| regular FODO cell | about 44 m long, $\beta$ about 77 / 30 m max / min (Fig. 4, read from figure, approx.) |
| repetitive unit with straight | about 270 m (Fig. 4, read from figure, approx.) |

Fig. 4 shape (read from figure, approx.) [trbojevic_transition_design p. 3]: $D$ is on a plateau near $-2.6$ m over the FODO cells, rises to peaks of about $+2.8$ m at the ends of the low-beta cell and of the straight, with a flat part near $+2.0$ m (low-beta cell) and $+1.9$ m (straight, about 10 m long). Beta minima of about 6 to 8 m (low-beta cell) and 2 to 7 m (straight) with peaks of 66 to 72 m at their ends. Which region is the low-beta cell and which the straight is not labelled; the source extraction identifies the straight by its lower dispersion.

Other designs mentioned: a 600 m transitionless ring with one dipole per half cell and maximum dispersion 1 m; no further details [trbojevic_transition_design p. 3]. The method is stated to apply "to any ring, regardless of size" and the maximum $|D|$ of 2.7 m is "competitive with traditional lattice designs" [trbojevic_transition_design p. 3].

Not given in the source: number of repetitive units, magnet lengths, fields, gradients, dipole count of the ring, cell phase in the low-beta cell [trbojevic_transition_design, caveats].

## 6. Method D: missing-bend modules (J-PARC main ring, imaginary gamma_t; J-PARC RCS, high real gamma_t)

### 6.1 J-PARC 50 GeV main ring (MR): why and how

Machine: 3 to 50 GeV kinetic, $3.3\times10^{14}$ ppp, about 0.3 Hz (3.53 s cycle, 1.7 s linear ramp), circumference 1567.5 m, average radius 249.475 m, superperiodicity 3 [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 232-234; jparc_tdr/13_ch10b_parameter_list p. 765-767].

- At 50 GeV $\gamma=54.3$. A regular FODO lattice of this size has $\nu_x\approx20$ to 30 and $\gamma_t\approx\nu_x$, inside the acceleration range. It is "favorable to place the transition energy ... well above the top energy, avoiding the instabilities and associated beam losses"; an imaginary $\gamma_t$ lattice is chosen [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 232].
- $\alpha_c$ is made negative by modulating $\rho$ with missing-bend sections in each arc rather than modulating $\beta_x$, "to avoid a larger beam size, although the ring circumference becomes slightly large" [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 233]. The overview says the missing-bend structure "generates negative dispersion at the bending magnets" with relatively small beta modulation [jparc_tdr/01_ch1_overview_and_contents p. 51-52].
- Design considerations in order: (1) imaginary $\gamma_t$; (2) long straights for injection, abort, extraction, collimation, RF; (3) dispersion-free straights (no transverse-longitudinal coupling at the electrostatic septum and the RF cavities); (4) a reasonable range for adjusting tune, chromaticity and $\alpha_c$ [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 236].

### 6.2 The MR arc module

- Module = 3 FODO cells starting with a defocusing quadrupole; the two half cells in the middle (the centre cell) have no bends. The dispersion then peaks at the module centre and is negative at both ends of the module "with appropriate phase advance". The focusing quadrupole at the module centre is split, with a focusing sextupole between the halves [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 236].
- Parameter-list form: `(1/2D) B F B D O F O D B F B (1/2D)`, 8 modules per arc [jparc_tdr/13_ch10b_parameter_list p. 769]. B = dipole, F/D = focusing/defocusing quadrupole, O = drift without bend (the source extraction's reading; no legend in the source).
- Horizontal phase advance per module $270°$ ($0.75\times2\pi$). 8 modules give $8\times270°=6\times360°$: the arc transfer matrix is the identity, no dispersion leaks into the straights, no separate dispersion suppressor [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 237, 244]. The 8 modules with 270° also cancel the third-order resonance driving terms of the chromaticity sextupoles and of the average sextupole component of the bends [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 237, 244].
- Vertical phase advance per module about 270° (0.75 at $Q_V=22.28$), can go down to 200°; 0.690 at $Q_V=20.82$ and 0.625 at $Q_V=19.28$ [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 237, 251]. 270° vertical is best for the sextupoles but puts the tunes near the coupling resonance $\nu_x-\nu_y=0$ [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 237].
- Text conflict: p. 233 says "six modules" per arc; p. 237, p. 244 and the parameter list say 8. 8 is consistent with $8\times270°=6\times360°$ and with the 96 dipoles [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 233, 237; jparc_tdr/13_ch10b_parameter_list p. 769].

Magnets [jparc_tdr/13_ch10b_parameter_list p. 771-772]: 96 dipoles, 5.85 m, $\rho=89.381$ m, 0.143 T at 3 GeV, 1.9 T at 50 GeV, gap 106 mm; 216 quadrupoles in 11 families, 1.35 to 18 T/m, lengths 0.86 to 1.86 m (arc families QFN 1.56 m x 48, QDN 1.86 m x 48, QFX 1.26 m x 48, QDX 1.66 m x 27); 72 sextupoles (SFN1, SFN2, SDN, 24 each), 0.7 m, up to 230 T/m$^2$. Note (not in source; source extraction): 4 dipoles per module, 32 per arc, 3.75° (65.45 mrad) per dipole; arc 406.4 m, module 50.8 m; $96\times5.85=561.6\ \mathrm{m}=2\pi\times89.381$ m.

Module element sequence read from Fig. 2.3.2.1 (positions approximate, $\pm0.3$ m; element types from the drawing symbols; labels illegible) [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 236]:

| # | element | s start-end (m) | length (m) |
|---|---|---|---|
| 1 | end of QD / small element | 0-0.7 | about 0.7 |
| 2 | bend B1 | 0.7-6.5 | about 5.9 |
| 3 | small elements (corrector, BPM or sextupole) | 6.6-7.4 | |
| 4 | QF (cell 1) | 7.4-9.2 | about 1.8 |
| 5 | bend B2 | 9.8-15.7 | about 5.9 |
| 6 | QD | 16.6-18.6 | about 2.0 |
| 7 | narrow element | 18.9-19.7 | about 0.8 |
| 8 | drift (missing bend) | 19.7-22.2 | about 2.5 |
| 9 | QF half | 22.2-23.5 | about 1.3 |
| 10 | SF (between QF halves) | 23.8-24.8 | about 1.0 |
| 11 | QF half | 24.9-26.4 | about 1.5 |
| 12 | drift (missing bend) | 26.4-28.6 | about 2.2 |
| 13 | element of unclear type | 28.6-29.8 | about 1.2 |
| 14 | QD | 30.1-32.1 | about 2.0 |
| 15 | bend B3 | 32.8-38.7 | about 5.9 |
| 16 | QF (cell 3) | 39.5-41.2 | about 1.8 |
| 17 | bend B4 | 41.9-47.8 | about 5.9 |
| 18 | QD (module end) | 48.5-50.4 | about 2.0 |

Periodic module optics, Fig. 2.3.2.1 (read from figure, approx.) [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 236]:

| s (m) | location | $\beta_x$ (m) | $\beta_y$ (m) | $D_x$ (m) |
|---|---|---|---|---|
| 0 | module start, next to QD | 9.9 | 32 | -0.46 |
| about 4.3 | first bend | | | -0.56 (minimum) |
| 8.2 | QF cell 1 | 35 (max) | 4.7 (min) | about -0.45 |
| 12.2 | | | | 0 |
| 17.6 | QD, start of missing-bend cell | 3.9 (min) | 27 (max) | about +0.9 |
| 23.2-25.3 | split QF + SF, module centre | 17.4 | 6.9 | +2.5 (flat top) |
| 31.2 | QD, end of missing-bend cell | 3.9 | 27 | about +0.8 |
| 36.2 | | | | 0 |
| 40.7 | QF cell 3 | 35 | 4.7 | about -0.45 |
| 50.8 | module end | 8.4 | 36 | -0.45 |

So all four bends sit where $D_x\le0$ or near zero (from $-0.56$ m to about $+0.9$ m at the bend nearest the centre cell), and the positive dispersion (up to 2.5 m) lies in the bend-free centre cell, where it does not contribute to $\oint D/\rho\,ds$. Note (not in source): this is the same mechanism as Trbojevic's method (most bends at $D<0$) and the same harmonic picture as Gupta's missing-magnet lattice with $e/p=1/3$.

Ring-level optics [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 238; jparc_tdr/13_ch10b_parameter_list p. 769, 778]:

| quantity | value |
|---|---|
| arc max $\beta$ (H / V) | 35.0 / 35.7 m (parameter list, at tunes 22.25, 22.23) |
| arc max $D_x$ | 3.0 m (parameter list); in the matched arc the 8 dispersion peaks are 2.1, 3.0, 3.0, 2.1, 2.1, 3.0, 3.0, 2.1 m and the minima $-1.0$ to $-1.25$ m (Fig. 2.3.2.3, read from figure, approx.) |
| insertion max $\beta$ (H / V) | 34.4 / 33.4 m; max $D$ 0 |
| $\alpha_c$ | $-0.001$ (printed "transition gamma" $-31.6$, i.e. $\gamma_t=31.6\,i$) |
| design tunes | (22.33, 22.28) in Sec. 2.3.2.6; (22.25, 22.23) in the parameter list; optimum for DA (22.40, 22.28) |
| natural chromaticity | about $-30$ both planes |

- The arc is entered with $D=D'=0$, so the dispersion beats about the periodic module solution (peak 3.0 m instead of 2.5 m). Note (not in source; source extraction): since $4\times270°=3\times360°$, the beat closes every 4 modules [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 238].
- Insertions (116.1 m each): 3 regular FODO cells (cell about 16.6 m, $\beta$ 6 to 27 m) plus matching sections at both ends with long half cells of about 10.5 to 11 m between quadrupole centres for septa, and a short half cell with $\beta_x\approx37$ m, $\alpha_x\approx0$ for the electrostatic septum. Parameter list: "Matching (high beta and zero alpha) + Phase shifter + Matching". 4 arc quadrupole families plus 7 insertion families = 11 [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 237; jparc_tdr/13_ch10b_parameter_list p. 769].

### 6.3 alpha_c as a tuning knob in the MR

The arc quadrupoles vary $\alpha_c$ continuously from $-0.0022$ to $+0.0022$, "21 to 21j in terms of transition gamma" [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 239-240]. Maxima of the lattice functions versus $\alpha_c$ (read from figure, approx.; that these are maxima is presumed, not stated):

| $\alpha_c$ | -0.002 | -0.001 | 0 | +0.001 | +0.002 |
|---|---|---|---|---|---|
| $\hat D_x$ (m), high $\nu_y$ case | 2.65 | 2.53 | 2.34 | 2.09 | 1.63 |
| $\hat\beta_x$ (m), high $\nu_y$ | 37.6 | 35.2 | 32.8 | 31.7 | 31.2 |
| $\hat\beta_y$ (m), high $\nu_y$ | 31.5 | 35.8 | 37.9 | 40.5 | > 50 |
| $\hat D_x$ (m), low $\nu_y$ case | 2.58 | 2.43 | 2.25 | 2.01 | 1.61 |
| $\hat\beta_y$ (m), low $\nu_y$ | 40.3 | 36.5 | 33.2 | 32.9 | 40.9 |

The more negative $\alpha_c$, the larger the dispersion: from about 1.6 m at $+0.002$ to about 2.6 m at $-0.002$. Beta maxima stay between about 31 and 42 m except at the ends of the range [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 239-240].

### 6.4 Costs of the missing-bend imaginary-gamma_t lattice (MR)

- Chromaticity sextupoles can only go in the missing-bend cell (dispersion is almost zero elsewhere), so they are stronger and the dynamic aperture is smaller than in a normal FODO lattice [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 242].
- DA (10,000 turns, synchrotron motion): 2 sextupole families 230/180 $\pi$ mm mrad (on/off momentum), 3 families 230/200, 6 families 180/130; physical aperture 81 $\pi$ mm mrad. More families reduce the chromatic tune shift but not the DA [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 243].
- Below transition (negative $\alpha_c$) the natural chromaticity need not be fully corrected; negative chromaticity damps head-tail modes [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 233-234].
- The circumference becomes "slightly large" compared with a ring of the same bending without missing bends [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 233].
- Removing bends from 1/3 of the cells raises the field in the remaining bends: MR dipoles reach 1.9 T at 50 GeV [jparc_tdr/13_ch10b_parameter_list p. 771].

### 6.5 J-PARC 3 GeV RCS: missing-bend arc for a high real gamma_t

Machine: 0.4 to 3.0 GeV kinetic, 25 Hz, 348.333 m, superperiodicity 3, 1 MW [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 118-119].

- Each superperiod: two 3-cell DOFO arc modules with a missing-bend middle cell, plus one 3-cell dispersion-free insertion [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119, 122].
- The horizontal dispersion is maximum in the missing-bend cell. This raises $\gamma_t$ to 9.14 ($\alpha_c=0.012$) "compared to normal FODO lattices for an easier RF operation" [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119, 122]. The overview gives 9.17 [jparc_tdr/01_ch1_overview_and_contents p. 49]; the parameter list 9.14 (Ch. 10a) and 8.95 with $\alpha_c=0.0125$ (RF table, Ch. 10b) [jparc_tdr/12_ch10a_parameter_list p. 740; jparc_tdr/13_ch10b_parameter_list p. 778].
- The overview says $\gamma_t$ is chosen far above 3 GeV so that the RCS beam can be matched longitudinally to the MR, "although the ring circumference becomes longer than the low transition gamma lattice" [jparc_tdr/01_ch1_overview_and_contents p. 51].
- The missing-bend cell holds the chromaticity sextupoles and the longitudinal primary collimator; $\beta_x$ is suppressed there for longitudinal collimation [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119].
- Arc element order (Fig. 2.2.2.1.1): `QDX BM QFN BM QDN QFX QDN BM QFN BM QDX BM QFN BM QDN QFX QDN BM QFN BM QDX`; insertion `QDX QFL QDL QFM QDL QFL QDX` [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 120]. 24 dipoles (15° each), 54 quadrupoles in 7 families (Note, source extraction).
- Cell lengths (read from figure, approx.): module 35.3 to 35.7 m = QDX-BM-QFN-BM-QDN (about 13.2 m) + missing-bend cell QDN-QFX-QDN (about 9.5 m) + QDN-BM-QFN-BM-QDX (about 12.8 m); insertion about 44.7 m [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 121].
- Optics (read from figure, approx.): $D_x$ rises from 0 at the first dipole, about 1.0 m at QFN, 2.3 m at QDN, flat maximum about 5.5 m in the missing-bend cell (table: 5.555 m), back to 0 at the module end; each module returns $D=D'=0$. $\beta_x$ about 21 m at QFN, 13.7 m at the missing-bend centre, 2.4 to 5.4 m at QDN [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 121].
- Table values: max $\beta$ 26.3/26.3 m (arc and insertion), max $D$ 5.555 m (arc), 0 (insertion), tunes (6.68, 6.27), natural chromaticity $-8.5/-8.8$ [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 122].
- Note (not in source): this RCS mechanism is the opposite of the MR one. In the RCS the dispersion is positive in all bends and largest in the bend-free cell, and each module is an achromat ($D=0$ at the module ends), so the bends sit at low positive $D$; $\alpha_c$ is reduced but stays positive. In the MR the module is not an achromat (periodic $D$ negative at the module ends), so the outer bends sit at $D<0$ and $\alpha_c$ can go negative.
- Note (not in source): $\gamma_t=9.14$ is below $\gamma=9.53$ at 8 GeV, so this lattice as built would cross transition in a Booster replacement; a lattice of this type for 8 GeV needs a higher $\gamma_t$ with margin.

### 6.6 Recipe (missing-bend module, from J-PARC)

1. Choose $\rho$ modulation (missing bends) over $\beta$ modulation to keep beam size small; accept a somewhat larger circumference [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 233].
2. Module = 3 FODO cells, QD at the start, bends removed from the centre cell: `(1/2D) B F B D O F O D B F B (1/2D)` [jparc_tdr/13_ch10b_parameter_list p. 769].
3. For $\alpha_c<0$ (MR): set the horizontal phase per module so that the periodic dispersion is negative at the module ends and in the outer bends (270° per module in the MR); for a high real $\gamma_t$ (RCS): make each module an achromat with the dispersion peak in the empty cell [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 236-237; jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119-121].
4. Choose the number of modules per arc so that the arc phase is a multiple of $2\pi$ (MR: $8\times270°=6\times360°$): the arc is transparent and the straights are dispersion free without suppressors [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 237].
5. Use the same phase per module vertically if the working point allows (sextupole driving terms cancel), or lower it (down to 200°) [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 237, 244].
6. Put chromaticity sextupoles in the empty cell (split QF + SF in the MR); expect stronger sextupoles and smaller DA [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 236, 242].
7. Keep separate arc quadrupole families (4 in the MR) to tune $\alpha_c$ and separate insertion families (7) to tune the total tune [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 237-240].

## 7. Method E: high real gamma_t from strong focusing and achromatic arcs (Proton Driver II)

Source: Proton Driver Study II, FERMILAB-TM-2169 (2002), Chapter 3 [protondriver2_2002/01_ch01-03_layout_optics p. 22-42]. Machine: 600 MeV to 8 GeV, 474.2 m (same as the Booster), 15 Hz, racetrack with superperiodicity 2. The full lattice is in `reference_lattices.md`; here only the mechanism that sets $\gamma_t$ and the key numbers.

### 7.1 Requirement as stated

Transition is avoided by requiring $\gamma_t$ beyond the extraction energy: $\gamma_t>9.5$, equivalently $\alpha_c=1/\gamma_t^2<0.011$ [protondriver2_2002/01_ch01-03_layout_optics p. 23]. The design has $\gamma_t=13.758$ ($\alpha_c=0.00528$), "comfortably larger than 9.5" [protondriver2_2002/01_ch01-03_layout_optics p. 29, 40].

### 7.2 Mechanism

- High horizontal phase advance per cell in the arcs: $(8\pi/15,\ 2\pi/5)=(96°,72°)$ average per cell; 5 three-cell modules per arc with $(8\pi/5,\ 6\pi/5)$ per module, $(8\pi,6\pi)$ per arc [protondriver2_2002/01_ch01-03_layout_optics p. 25].
- Each module is a first-order achromat, so dispersion is zero between modules and in the two 75.44 m straights; bends occupy only the arcs (2 x 161.66 m) [protondriver2_2002/01_ch01-03_layout_optics p. 24-25].
- Because each module is an achromat, $D$ is small in the two outer long dipoles (B1, 5.646 m, 16.2°). The short central dipole (B2, 1.188 m, 3.4°) sits at $D\approx1.7$ m and contributes about 40 % of $\alpha_c$ [protondriver2_2002/01_ch01-03_layout_optics p. 29]:

$$\langle D/\rho\rangle \approx \frac{1.7\ \text{m}}{29.7\ \text{T m}/1.49\ \text{T}}\cdot\frac{1.19\ \text{m}\times(5\times2)}{474.2\ \text{m}} = 0.0021$$

- Choice of module phase: with 5 modules per arc the module phase must be $(m_x\pi/5,\ m_y\pi/5)$; zero dispersion in the straights needs $m_x$ even and each module an achromat. $m_x=8$ "puts $\gamma_t$ comfortably above the energy reach"; $m_x=6$ gives insufficient horizontal focusing [protondriver2_2002/01_ch01-03_layout_optics p. 40].
- Racetrack: longer straights and arcs with higher transition energy [protondriver2_2002/01_ch01-03_layout_optics p. 24-25].
- Note (not in source): PD2 has $\nu_x=11.75$ and $\gamma_t=13.76$, i.e. $\gamma_t/\nu_x=1.17$, higher than the FODO rule $\gamma_t\approx\nu_x$. The gain comes from the achromatic modules (low $D$ at the long dipoles) and from concentrating all bending in arcs with 96° cells while the straights carry phase but no bending.

### 7.3 Key numbers

| quantity | value |
|---|---|
| cell | 44 identical doublet cells of 10.777 m (15 per arc, 7 per straight) |
| main magnets | QF 1.262 m, QD 1.126 m at $\pm10.02$ T/m; B1 20 x 5.646 m, B2 10 x 1.188 m, 1.49 T (Table 2.2: 1.5 T) |
| tunes | (11.747, 8.684) |
| $\hat\beta_x$, $\hat\beta_y$, $\hat D_x$ | 15.14, 20.33, 2.52 m; $D=0$ in straights |
| $\alpha_c$, $\gamma_t$ | 0.00528, 13.758 |
| natural chromaticity | $-13.61$, $-11.88$ |
| $\gamma_t$ versus $\Delta p/p$ | 13.64 at $-2$ %, 13.76 at 0, about 13.98 at $+1$ %, 14.42 at $+2$ % (read from figure, approx.) |
| design bounds | $\beta\le20$ m, $D\le2.5$ m (gives about $\pm5$ cm maximum horizontal excursion) |

[protondriver2_2002/01_ch01-03_layout_optics p. 19, 23, 25, 27, 29, 30]

Note (not in source; source extraction): a transfer-matrix reconstruction of the cell (thick quads, rectangular bends) reproduces $\mu=(96.4°,69.1°)$ per straight cell, module $(288.1°,216.1°)$, $\hat D=2.52$ m, $\alpha_c=0.00527$, $\gamma_t=13.77$ [protondriver2_2002/01_ch01-03_layout_optics p. 25-29].

Present Booster for comparison: $\gamma_t=5.45$ (transition crossed), max $\beta$ 33.7 m, max $D$ 3.2 m [protondriver2_2002/01_ch01-03_layout_optics p. 12].

## 8. Proton Driver II rejected alternatives: missing-magnet and negative-alpha lattices

Three alternatives were considered; MAD files were posted at a web address that is not part of the references [protondriver2_2002/01_ch01-03_layout_optics p. 40].

Table 3.4.2, optical properties (lengths in m) [protondriver2_2002/01_ch01-03_layout_optics p. 40]:

| property | PD2 (baseline) | MM (missing magnet, racetrack) | IG (imaginary $\gamma_t$, triangle) |
|---|---|---|---|
| $\Delta\psi_{cell}$ | $(8\pi/15, 2\pi/5)$ | $(\pi/2, \pi/2)$ | $(\pi/2, \pi/2)$ |
| cells / arc | 3 x 5 = 15 | 3 x 4 = 12 | N/A |
| cells / straight | 7 | 6 | 4 |
| $(\nu_x,\nu_y)$ | (11.747, 8.684) | (9.048, 8.784) | (8.366, 7.805) |
| max $(\beta_x,\beta_y)$ | (15.141, 20.332) | (19.225, 20.695) | (41.363, 36.120) |
| min $(\beta_x,\beta_y)$ | (4.105, 4.570) | (5.578, 4.642) | (1.014, 1.252) |
| max $D_x$ | 2.523 | 4.334 | 2.809 |
| min $D_x$ | 0.0 | -0.061 | -3.819 |
| $\alpha_c$ | 0.0053 | 0.0066 | -0.006 |
| $\gamma_t$ | 13.758 | 12.349 | N/A (imaginary) |

Table 3.4.3, hardware [protondriver2_2002/01_ch01-03_layout_optics p. 41]:

| lattice | element | name | number | length (m) | field |
|---|---|---|---|---|---|
| MM | dipole | B1 | 2x4x2 = 16 | 7.780 | 1.49 T |
| MM | quad | QF | (6+3x4)x2 = 36 | 1.059 | 10.29 T/m |
| MM | quad | QD | (6+3x4)x2 = 36 | 1.059 | -10.07 T/m |
| MM | free space (total) | | | 273.401 | |
| IG | dipole | B2 | 3x2x3 = 18 | 7.88 | 1.26 T |
| IG | dipole | B2145 | 2x2x3 = 12 | 2.95 | 1.26 T |
| IG | quad | QFS+QFS | 2x3 = 6 | 0.50 | 8.13 T/m |
| IG | quad | QDS+QDS | 1x3 = 3 | 0.50 | -8.13 T/m |
| IG | quad | QDAF+QDS | 2x3 = 6 | 0.50 | -8.13 T/m |
| IG | quad | QDLBX | 3x3 = 9 | 1.00 | -8.13 T/m |
| IG | quad | QFLBX | 3x2x3 = 18 | 1.00 | 8.13 T/m |
| IG | quad | QDLBY | 2x2x3 = 12 | 0.72 | -8.13 T/m |
| IG | quad | QFLBY | 2x3 = 6 | 0.72 | 8.13 T/m |
| IG | trim quad | QDT | 4x2x3 = 24 | 0.24 | -2.03 T/m |
| IG | trim quad | QFT | 2x3x3 = 18 | 0.24 | 2.03 T/m |
| IG | sextupole | HS1 | 2x3x3 = 18 | 0.25 | 16.86 T/m$^2$ |
| IG | sextupole | VS1 | 2x3x3 = 18 | 0.25 | -24.70 T/m$^2$ |
| IG | sextupole | HS2 | 2x2x3 = 12 | 0.25 | -16.86 T/m$^2$ |
| IG | sextupole | VS2 | 2x2x3 = 12 | 0.25 | 24.70 T/m$^2$ |
| IG | free space (total) | | | 254.38 | |

Note (not in source; source extraction): MM has 124.48 m of dipole (PD2: 124.8 m) and 72 quads; 36 cells would average 13.17 m (cell length not printed). IG has 177.24 m of dipole at 1.26 T.

### 8.1 Missing-magnet lattice (MM)

- The short central dipoles are removed from the central cells: more free space, about 40 % of $\alpha_c$ removed (raising $\gamma_t$), lengths and strengths adjusted so each module stays a linear achromat. Only one quad and one dipole species: "one of the simplest lattices" [protondriver2_2002/01_ch01-03_layout_optics p. 42].
- Rejected: maximum dispersion about 3 m, $\beta_{x,max}\approx26$ m, $\beta_{y,max}\approx30$ m, too large for $\varepsilon_{inv}=40\pi$ mm mrad at injection [protondriver2_2002/01_ch01-03_layout_optics p. 42].
- Conflict in the source: the text (about 3 m, 26 m, 30 m, $\gamma_t$ raised) and Table 3.4.2 (max $D_x$ 4.334 m, max $\beta$ 19.2/20.7 m, $\gamma_t=12.35$, lower than the baseline 13.76) disagree. The table MM has $90°$ cells and 4 modules per arc, i.e. a different focusing than the baseline; the two may be different MM versions. The source does not say [protondriver2_2002/01_ch01-03_layout_optics p. 40, 42].
- Note (not in source): in the table MM the free space (273.4 m) is 50.7 m more than the baseline (222.7 m).

### 8.2 Negative-alpha triangular lattice (IG, "imaginary gamma_t")

- Superperiod-3 triangle with negative momentum compaction; "more correctly transitionless: the slip factor $\alpha-1/\gamma^2$ never becomes positive" [protondriver2_2002/01_ch01-03_layout_optics p. 42].
- Mechanism: each arc has three low-$\beta_x$ and two low-$\beta_y$ regions; the low-$\beta_y$ regions coincide with negative dispersion, which makes $\alpha_c$ negative. "Small $\beta$ in one place requires large $\beta$ elsewhere" [protondriver2_2002/01_ch01-03_layout_optics p. 42].
- Rejected: max $|D|\approx3.8$ m with $\beta_{x,max}\approx41$ m and $\beta_{y,max}\approx36$ m too large [protondriver2_2002/01_ch01-03_layout_optics p. 42].
- Numbers: $\alpha_c=-0.006$, tunes (8.366, 7.805), 4 cells per straight, dipoles at 1.26 T (below 1.4 T), min $\beta$ about 1 m, $D$ from $-3.82$ to $+2.81$ m, 9 quadrupole types plus trims [protondriver2_2002/01_ch01-03_layout_optics p. 40-41].
- Note (not in source): $\gamma_t=i/\sqrt{0.006}=12.9\,i$.

### 8.3 Other PD2 phase-advance variants

- $(8\pi/15,\ \pi/3)=(96°,60°)$ per cell, $\pi$ vertical per module: with parallel-face dipoles the vertical edge focusing puts the module on the half-integer stop band (unstable, or $\beta_y$ does not match into the straights) [protondriver2_2002/01_ch01-03_layout_optics p. 40-41].
- $(8\pi/5,\ 7\pi/5)$ per module was not studied; the resonance $2\nu_x+2\nu_y=44$ with 44 cells and space charge "could be ominous" [protondriver2_2002/01_ch01-03_layout_optics p. 41].
- Penalty of the chosen $(8\pi/5,6\pi/5)$: the sextupole driving term of $\nu_x+2\nu_y=29$ adds over an arc and cancels only over the ring, so superperiodicity must be kept (arc-to-arc phase error below about 21 to 24°) [protondriver2_2002/01_ch01-03_layout_optics p. 36-38].

## 9. Other rings in the references: how each keeps gamma_t out of range

Complete descriptions of the 8 GeV candidate rings are in `reference_lattices.md`. Here: the mechanism and the key numbers.

### 9.1 Chou: 3-cell missing-dipole module, 90 degree doublet cells (gamma_t = 18.6)

[chou_rcs p. 1-2]. 2 to 8 GeV, 505.294 m (Debuncher footprint), triangle, $h=90$; repetition rate not given.
- Two equal bends 180° apart in betatron phase form an achromatic bend. Module = (cell + bend, cell without bend, cell + bend) of 90° cells: zero dispersion in and out; the bends sit at low dispersion, the dispersion peak (2.4 m) is in the bend-free cell [chou_rcs p. 1].
- Any number of modules can be chained without dispersion suppressors; bend-free cells inserted between modules form dispersion-free straights and are automatically matched [chou_rcs p. 1].
- 90°/90° cells (270°/270° module) chosen so that sextupole pairs two modules apart (540° = $3\pi$) cancel the geometric aberrations; 90°/60° cells would also work [chou_rcs p. 1].
- Ring: 48 identical doublet cells of 10.527 m; arc = 4 modules (12 cells, $6\pi$), straight = 4 bend-free cells (42.108 m), 3 periods. One dipole type: 24 x 5.2 m, 1.5 T, gap 7.5 cm; one quad type: 96 x 1.238 m, 10.26 T/m [chou_rcs p. 2].
- Results: $\gamma_t=18.6$, $\hat\beta_x/\hat\beta_y=15.6/16.2$ m, $\hat D=2.4$ m, $\nu=11.98/12.21$, $\xi=-15.1/-15.5$, free spaces 7.55 m x 24, 1.18 m x 48, 0.50 m x 48 [chou_rcs p. 2].
- Reconstructed cell (source extraction): bend cell = Q 1.238 - 0.50 - Q 1.238 - 1.17548 - B 5.2 - 1.17548 (10.52696 m); bend-free cell = Q - 0.50 - Q - 7.55096 [chou_rcs p. 2].
- Note (not in source): $\gamma_t/\nu_x=18.6/12=1.55$, the highest ratio in the references; the achromatic module is the reason.

### 9.2 Nagaitsev-Lebedev: 102 degree FODO, missing dipoles at the arc ends (T_t = 13.3 GeV)

[nagaitsev_lebdev_rcs p. 3-5]. 2 to 8 GeV, 10 Hz, 553.2 m (MI/6), racetrack with two 7-cell straights.
- Transition energy placed outside the energy range with a strongly focusing FODO arc (102° per cell) that keeps the dispersion small; tunes 18.42/18.44; kinetic transition energy 13.3 GeV [nagaitsev_lebdev_rcs p. 3-4]. Note (not in source; source extraction): $\gamma_t=15.17$, $\alpha_c=4.34\times10^{-3}$.
- FODO with a missing dipole for dispersion suppression ("a natural choice"); source extraction: 66 cells of 8.382 m, 100 dipoles in 104 slots, one missing dipole at each end of each arc [nagaitsev_lebdev_rcs p. 3-4].
- Regular cells $\hat\beta\approx14.5$ to 15 m, $\beta_{min}\approx1.8$ to 2 m; dispersion 0.27 to 0.60 m in the arc, 0 in the straights; 40 m beta at the injection foil insertion (read from figure, approx.) [nagaitsev_lebdev_rcs p. 4].
- Stated rule: large beta in the arcs would bring transition into the energy range regardless of cell type [nagaitsev_lebdev_rcs p. 3].

### 9.3 Eldred-Valishev: achromatic FODO arcs with triplets (transition 12.5 GeV)

[eldred_valishev_rcs p. 18-19]. 1 to 11 GeV, 15 Hz, 600 m, 8 superperiods.
- Series of achromatic FODO arcs bookended by focusing triplets and dispersion-free inserts; many short FODO bends minimize peak beta and $\alpha_c$; bending radius maximized (35 m) to reduce $\alpha_c$ and eddy heating [eldred_valishev_rcs p. 18].
- Max beta 13 m (arc), 30 m (straight); max dispersion 1.2 m; tunes 16.8, 17.9; chromaticity $-24.5$; transition energy 12.5 GeV (Table 5; Table 1 says 13 GeV) [eldred_valishev_rcs p. 7, 19]. Kinetic or total not stated: $\gamma_t=14.3$ ($\alpha_c=0.0049$) or 13.3 (0.0056) (Note, source extraction).
- Its Table 1 lists PD2 (474 m, 8 GeV) with transition energy 13 GeV and the PIP-II Booster with 4.2 GeV (crossed) [eldred_valishev_rcs p. 7].

### 9.4 Syphers-Eldred 2022: FODO arcs with missing dipoles bounded by triplets (gamma_t = 18.3), worked example

Source: R. Ainsworth, ..., J. Eldred, ..., M. J. Syphers et al., "An Upgrade Path for the Fermilab Accelerator Complex", FERMILAB TM-2754-AD-APC-PIP2-TD, arXiv:2106.02133v3 (2022), Sec. IV.C [syphers_eldred_rcs_design p. 35-38]. Machine: 2 to 8 GeV kinetic, 20 Hz, 35e12 protons per pulse, circumference "$\le570$ m" (Table IV) and 570 m (Tables II and V), superperiodicity 8 [syphers_eldred_rcs_design p. 15, 32, 37]. The source calls it "an example in lieu of a full optimization"; "many lattice solutions are compatible" [syphers_eldred_rcs_design p. 35]. It cites the Eldred-Valishev RCS (Section 9.3) as its Ref. [1] and Nagaitsev-Lebedev as Ref. [13] [syphers_eldred_rcs_design p. 9-10, references]; the architecture (8 superperiods, achromatic FODO arcs, triplets, dispersion-free inserts) is the same as Eldred-Valishev's.

#### 9.4.1 Construction as stated

- Each of the 8 superperiods is an achromatic FODO arc "bookended by focusing triplets that convey the beam through long dispersion-free inserts" [syphers_eldred_rcs_design p. 35-36].
- Beta: in a FODO cell peak beta is proportional to the cell length, so many alternating focusing quadrupoles minimize beta and beam size [syphers_eldred_rcs_design p. 36].
- Transition: "The tight-focusing combined with the 'missing dipole' feature minimizes the momentum compaction factor to avoid transition crossing" [syphers_eldred_rcs_design p. 36]. $\alpha_c=3.0\times10^{-3}$, positive; transition is never crossed [syphers_eldred_rcs_design p. 37]. Note (not in source): $\gamma_t=1/\sqrt{0.0030}=18.26$, kinetic transition energy $(18.26-1)\times0.938=16.2$ GeV.
- Superperiodicity is chosen "to enhance dynamic aperture" and keeps the option of integrable optics or electron lenses [syphers_eldred_rcs_design p. 33].
- The straights between arcs carry significant phase advance, so self-contained collimation units fit there; the extraction kicker and septum both go between arcs, which gives clean separation without enlarged dipole apertures [syphers_eldred_rcs_design p. 36].
- Space is left for dipole, tune and chromaticity correctors (not shown); an operating point and dynamic aperture study is still required [syphers_eldred_rcs_design p. 36].
- The 10 m insertion is sized for a 2 GeV injection that receives beam from an accumulator ring or uses laser stripping; for direct foil injection the beta functions and the insertion length would be increased [syphers_eldred_rcs_design p. 36]. The foil-injection chicane drawn in the same report needs a 17 m uninterrupted straight at 2 GeV [syphers_eldred_rcs_design p. 34-35].

#### 9.4.2 Parameters (Table V)

| quantity | value |
|---|---|
| circumference | 570 m |
| superperiodicity | 8 (superperiod 71.25 m, Note) |
| maximum $\beta_x$, $\beta_y$ | 19, 19 m |
| maximum dispersion | 0.7 m |
| momentum compaction factor | $3.0\times10^{-3}$ |
| injection insertion length | 12 m (Table V); "10 meters" in the text (p. 36) |
| additional straights per superperiod | 2 x 5.3 m |
| dipoles per superperiod | 8 (64 total) |
| quadrupoles per superperiod | 17 (136 total) |
| dipole field at 8 GeV | 1.0 T (0.31 T at 2 GeV) |
| quadrupole gradient at 8 GeV | 14 T/m |
| dispersion-free straight per superperiod | "20 m" (p. 38) |

[syphers_eldred_rcs_design p. 15, 36-38]. Tunes, chromaticity, cell phase advance, element lengths and strengths are not given.

#### 9.4.3 Element sequence of one superperiod (read from Fig. 16, approx.)

$s=0$ is the middle of the injection insertion. "Q+" is drawn above the axis and identified by the source extraction as horizontally focusing ($\beta_x$ and the arc dispersion peak there); polarity is not labelled in the source [syphers_eldred_rcs_design p. 36].

| # | element | s start-end (m) |
|---|---|---|
| | insertion drift (half) | 0-5.4 |
| 1 | Q- (narrow) | 5.4-5.9 |
| 2 | Q+ (wide) | 6.2-7.3 |
| 3 | Q- (wide) | 8.1-9.1 |
| | dispersion-free straight | 9.1-14.3 (about 5.2 m) |
| 4 | Q+ | 14.3-15.1 |
| 5 | B1 | 15.6-18.1 |
| 6 | Q- | 18.4-19.3 |
| | missing dipole (empty half-cell) | 19.3-22.6 |
| 7 | Q+ | 22.6-23.5 |
| 8 | B2 | 23.9-26.4 |
| 9 | Q- | 26.9-27.7 |
| 10 | B3 | 28.2-30.7 |
| 11 | Q+ | 31.0-31.9 |
| 12 | B4 | 32.4-34.8 |
| 13 | Q- | 35.3-36.1 |
| 14 | B5 | 36.6-39.1 |
| 15 | Q+ | 39.5-40.3 |
| 16 | B6 | 40.8-43.2 |
| 17 | Q- | 43.7-44.6 |
| 18 | B7 | 45.0-47.5 |
| 19 | Q+ | 48.0-48.8 |
| | missing dipole (empty half-cell) | 48.8-52.2 |
| 20 | Q- | 52.2-53.1 |
| 21 | B8 | 53.5-55.9 |
| 22 | Q+ | 56.4-57.2 |
| | dispersion-free straight | 57.2-62.3 (about 5.1 m) |
| 23 | Q- (wide) | 62.3-63.3 |
| 24 | Q+ (wide) | 64.1-65.4 |
| 25 | Q- (narrow) | 65.8-66.3 |
| | insertion drift (half) | 66.3-71.25 |

17 quadrupoles and 8 dipoles, as in Table V. Arc half-cell about 4.2 to 4.5 m; dipoles about 2.4 to 2.5 m long; quad-to-dipole gaps about 0.3 to 0.5 m [syphers_eldred_rcs_design p. 36, read from figure, approx.]. The superperiod is mirror symmetric about $s=35.6$ m.

Structure of the arc (Note, not in source): from Q4 to Q22 the arc has 11 quadrupoles, i.e. 5 FODO cells (Q+ centres at about 14.7, 23.1, 31.5, 39.9, 48.4, 56.8 m, spacing about 8.4 m) and 10 half-cells. Eight half-cells carry one dipole each; the 2nd and 9th half-cells are empty. So the "missing dipole" is not in the arc centre (as in Chou's B, O, B module or the J-PARC modules) but one half-cell in from each arc end, the same idea as Nagaitsev-Lebedev's "FODO with a missing dipole for dispersion suppression" at each arc end (Section 9.2).

#### 9.4.4 Optics (read from Fig. 16, approx.)

[syphers_eldred_rcs_design p. 36]

| location | s (m) | $\beta_x$ (m) | $\beta_y$ (m) | $D$ (m) |
|---|---|---|---|---|
| insertion centre | 0 | 6.5 | 13 | 0 |
| insertion, near Q1 | about 5 | | 15 | 0 |
| triplet centre quad Q2 | about 6.7 | 18.5 (peak) | | 0 |
| triplet, near Q3 | about 8.7 | | 19 (peak) | 0 |
| after triplet | about 9 | 8 | | 0 |
| end of 5.2 m straight (Q4) | about 14.5 | 13.5 | 3 | 0 |
| arc Q+ quads | about 23, 31.5, 40, 48.5 | 14.5 to 15 | about 2.7 (min) | 0.70 at 23 and 48.5; 0.65 at 31.5 and 40 |
| arc Q- quads | about 27, 36, 44 | about 2 (min) | 14.5 to 15 | 0.32 (27, 44), 0.30 (36) |

$D=0$ for $s<16$ m and $s>55.5$ m: the arc is an achromat and the straights and insertion are dispersion free. Dispersion-free length per superperiod about $10.3+5.2+5.1=20.6$ m (source extraction's sum, consistent with the "20 m" of p. 38).

Notes (not in source):
- Phase advance per arc cell from the figure: thin-lens FODO has $\hat\beta/\check\beta=(1+\sin\frac\mu2)/(1-\sin\frac\mu2)$. With $\hat\beta\approx14.5$ to 15 m and $\check\beta\approx2$ m the ratio is 7.25 to 7.5, $\sin\frac\mu2=0.758$ to 0.765, $\mu\approx99°$ to $100°$. Check: $\hat\beta=L_c(1+\sin\frac\mu2)/\sin\mu=8.45\times1.76/0.987=15.1$ m, consistent. So the arc cells are close to the 102° of Nagaitsev-Lebedev and the 96° of PD2. With 5 cells the arc carries roughly $5\times100°\approx500°$ horizontally; the source gives no phase or tune, so the achromat condition cannot be checked from the source.
- Periodic dispersion for comparison: a thin-lens FODO with every half-cell bent ($\theta=2\pi/64=0.0982$ rad, $L_{half}=4.22$ m, $\sin\frac\mu2=0.76$) has $\hat D=L_{half}\theta(1+\frac12\sin\frac\mu2)/\sin^2\frac\mu2=4.22\times0.0982\times1.38/0.578=0.99$ m. The arc stays below this (0.70 m peak) because it is a 5-cell achromat started at $D=0$, not a periodic FODO.
- Momentum compaction check: $\langle D\rangle_{dip}=\alpha_cR=0.003\times90.72=0.272$ m is required; the figure gives a length average of roughly 0.3 to 0.45 m (Section 2.1). The figure cannot confirm $\alpha_c$ to better than about 50 %.
- Dipole length: 64 dipoles at 1.0 T at 8 GeV ($B\rho=29.65$ T m) need $2\pi\times29.65/64=2.91$ m each (186 m total), while the figure shows about 2.5 m. Either the figure reading or the stated field is imprecise; 2.5 m dipoles would need 1.16 T (Note: $29.65\times0.0982/2.5$).
- Quadrupole strength: 14 T/m at $B\rho=29.65$ T m is $K_1=0.47$ m$^{-2}$, below Padidar's limit $|K_1|\le1.2$ m$^{-2}$ [padidar_lattice_optimization p. 4]. The source does not give quadrupole lengths.

Aperture as stated: at 2 GeV, $24\pi$ mm mrad 95 % normalized emittance and a maximum beta of 30 m (not the 19 m of the lattice), the $8\sigma$ size is 6.4 cm; with $\pm3$ mm orbit the pipe is 7.0 cm in diameter (also printed "2.25 in", which is 5.7 cm); collimator-to-pipe acceptance ratio 1.78 (J-PARC 1.5) [syphers_eldred_rcs_design p. 37]. RF: the 20 m of dispersion-free straight per superperiod holds up to eight parallel-biased (2.5 m, 60 kV) or sixteen perpendicular-biased cavities; 20 cavities (1.2 MV) for 20 Hz from 2 GeV, so three superperiods suffice for RF [syphers_eldred_rcs_design p. 37-38].

#### 9.4.5 Comparison with the other high-real-gamma_t examples

Energies kinetic. "Free" = dispersion-free straight length summed over the ring.

| ring | C (m) | periods | cell | $\gamma_t$ | $\hat\beta_x/\hat\beta_y$ (m) | $\hat D$ (m) | where $\hat D$ sits | dipoles at 8 GeV | quads | free straight | source |
|---|---|---|---|---|---|---|---|---|---|---|---|
| PD2 | 474.2 | 2 | doublet 10.777 m, 96°/72° | 13.76 | 15.14/20.33 | 2.52 | arc, near short central dipole | 20 x 5.646 m + 10 x 1.188 m, 1.49 T (124.8 m) | 88 main (44 doublets) | 2 x 75.44 m = 150.9 m | [protondriver2_2002/01_ch01-03_layout_optics p. 19-29] |
| Chou | 505.3 | 3 | doublet 10.527 m, 90°/90° | 18.6 | 15.6/16.2 | 2.4 | bend-free centre cell of each module | 24 x 5.2 m, 1.5 T (124.8 m) | 96 | 3 x 42.1 m = 126.3 m | [chou_rcs p. 2] |
| Nagaitsev-Lebedev | 553.2 | 2 | FODO 8.382 m, 102° | 15.17 (Note) | about 15 arc, 40 at foil | about 0.6 | arc | 100 dipoles in 104 slots | see `reference_lattices.md` | two 7-cell straights | [nagaitsev_lebdev_rcs p. 3-4] |
| Eldred-Valishev | 600 | 8 | FODO arcs + triplets | 14.3 or 13.3 (Note) | 13 arc, 30 straight | 1.2 | arc | $\rho=35$ m | see `reference_lattices.md` | not given here | [eldred_valishev_rcs p. 18-19] |
| Syphers-Eldred | 570 | 8 | FODO about 8.4 to 8.7 m, about 100° (Note) + triplets | 18.26 (Note) | 19/19 (insertion triplets); about 15 arc | 0.7 | arc Q+ next to the empty half-cells | 64, 1.0 T (186 m, Note) | 136 at 14 T/m | about 8 x 20.6 m = 165 m | [syphers_eldred_rcs_design p. 36-38] |

What the comparison shows (Notes, not in source; ratios of the table values):
- Syphers-Eldred reach the same $\gamma_t$ as Chou (18.3 vs 18.6) with 3.4 times less peak dispersion (0.7 vs 2.4 m) and less than a third of PD2's (2.52 m). The mechanism differs: Chou keeps $D$ low in the bends by parking the dispersion peak in a bend-free cell; Syphers-Eldred keep $D$ low everywhere with short, strongly focusing FODO cells and use the empty half-cells only to close the dispersion at the arc ends.
- Peak beta is similar across the Booster-size designs (15 to 20 m). In Syphers-Eldred the 19 m maximum is in the insertion triplets; the arc stays near 15 m, like Chou and Nagaitsev-Lebedev.
- The price is magnet count and gradient: 136 quadrupoles in 570 m (0.24 per m) against 88 in 474.2 m for PD2 (0.19 per m) and 96 in 505.3 m for Chou (0.19 per m), and 14 T/m against about 10 T/m (PD2 10.02, Chou 10.26 T/m). The dipoles are longer in total (186 m at 1.0 T) and therefore at lower field than in PD2 and Chou (124.8 m at 1.49 to 1.5 T).
- Free straight fraction: Syphers-Eldred about 165/570 = 29 %, PD2 150.9/474.2 = 32 %, Chou 126.3/505.3 = 25 %. Syphers-Eldred split it into 24 short pieces (8 insertions of about 10 m and 16 straights of about 5.2 m); PD2 into two long straights made of 7.1 m free drifts; Chou into three straights with 7.55 m drifts.
- Low dispersion has two sides. Good: the momentum term of the horizontal aperture, $\hat D\,\Delta p/p$, is 7 mm at $\pm1$ % against 25 mm for PD2. Bad: chromaticity sextupoles act through $\beta D$, so at $D\le0.7$ m they must be about 3.4 times stronger than at Chou's 2.4 m for the same correction (Note, scaling only).
- Scaling to 474.2 m: 8 superperiods give 59.28 m each (12.0 m less than 71.25 m), 7 give 67.74 m, 6 give 79.03 m. With 8 superperiods and the same 64 dipoles (same bend angle each), removing both 5.2 m arc-end straights (10.4 m) and 1.6 m of insertion leaves an insertion of about 8.7 m between triplet ends; whether the triplets still match is not checked. If $\langle D\rangle_{dip}=0.272$ m is kept, $\alpha_c=0.272/75.47=3.6\times10^{-3}$, $\gamma_t=16.7$. At 1.4 T the 64 dipoles need only 2.08 m each (133.1 m total); at 1.0 T, 2.91 m each.

### 9.5 Padidar (Eldred integrable-optics RCS): DBA arcs, alpha_c as a constraint

[padidar_lattice_optimization p. 3-4, 16]. 637.05 m, 12 identical cells; each cell = two double-bend achromat arcs (a quadrupole triplet between two dipoles) around a dispersion-free RF straight and a dispersion-free nonlinear-insert straight.
- Constraint $\alpha_c\le5.5\times10^{-3}$ for 1 to 8 GeV; dipoles $\rho\ge21.2$ m (1.4 T at 8 GeV); $|K_1|\le1.2$ m$^{-2}$; 0.2 m minimum spacing [padidar_lattice_optimization p. 3-4].
- The ring is large "because of the many periodic cells, low momentum compaction and dispersion-free straights" [padidar_lattice_optimization p. 3].
- Peak beta minimized from 29.91 m to 17.80 m; at the optimum $\alpha_c\approx0.6\times10^{-3}$ ($\gamma_t\approx40$), read from figures by the source extraction, approx. [padidar_lattice_optimization p. 16-19].

### 9.6 Existing Fermilab Booster (for comparison)

$\gamma_t=5.45$, crossed at about 4.2 GeV, about 17 ms into the cycle; RF phase jump and a gamma-t jump system are used [booster_rookie_book/01_p001-046 p. 3, 29; protondriver2_2002/01_ch01-03_layout_optics p. 12]. Max $\beta$ 33.7 m, max $D$ 3.2 m [protondriver2_2002/01_ch01-03_layout_optics p. 12]. Details in `existing_booster_lattice_and_magnets.md` and `existing_booster_rf_injection_extraction.md`.

### 9.7 Summary table of rings

Energies kinetic. "Method" refers to the sections of this page.

| ring | energy (GeV) | C (m) | rep. rate | method | $\alpha_c$ | $\gamma_t$ | $\gamma_{top}$ | tunes $(\nu_x,\nu_y)$ | $\hat\beta_x/\hat\beta_y$ (m) | $\hat D$ (m) | source |
|---|---|---|---|---|---|---|---|---|---|---|---|
| present Booster | 0.4-8 | 474.2 | 15 Hz design | regular combined-function lattice | 0.0337 (Note) | 5.45 (crossed) | 9.53 | | 33.7 (max) | 3.2 | [protondriver2_2002/01_ch01-03_layout_optics p. 12] |
| PD2 baseline | 0.6-8 | 474.2 | 15 Hz | E: 96° doublet arcs, achromatic modules | 0.00528 | 13.76 | 9.53 | 11.747, 8.684 | 15.14/20.33 | 2.52 | [protondriver2_2002/01_ch01-03_layout_optics p. 19, 29] |
| PD2 MM (table) | 0.6-8 | 474.2 | 15 Hz | missing magnet, 90° cells | 0.0066 | 12.35 | 9.53 | 9.048, 8.784 | 19.23/20.70 | 4.33 | [protondriver2_2002/01_ch01-03_layout_optics p. 40] |
| PD2 IG | 0.6-8 | 474.2 (Note: same study) | 15 Hz | negative $\alpha_c$, low-$\beta_y$ at $D<0$ | -0.006 | 12.9 i (Note) | 9.53 | 8.366, 7.805 | 41.36/36.12 | 2.81 (min -3.82) | [protondriver2_2002/01_ch01-03_layout_optics p. 40] |
| Chou | 2-8 | 505.294 | not given | missing-dipole achromatic module, 90° doublets | 0.00289 (Note) | 18.6 | 9.53 | 11.98, 12.21 | 15.6/16.2 | 2.4 | [chou_rcs p. 2] |
| Nagaitsev-Lebedev | 2-8 | 553.2 | 10 Hz | 102° FODO, missing dipoles at arc ends | 0.00434 (Note) | 15.17 (Note; $T_t=13.3$ GeV) | 9.53 | 18.42, 18.44 | about 15 arc, 40 at foil | about 0.6 | [nagaitsev_lebdev_rcs p. 3-4] |
| Eldred-Valishev | 1-11 | 600 | 15 Hz | achromatic FODO arcs + triplets | 0.0049 or 0.0056 (Note) | 14.3 or 13.3 (Note) | 12.7 | 16.8, 17.9 | 13 arc, 30 straight | 1.2 | [eldred_valishev_rcs p. 19] |
| Syphers-Eldred | 2-8 | 570 | 20 Hz | E: about 100° FODO arcs, missing dipole one half-cell from each arc end, triplets | 0.0030 | 18.26 (Note) | 9.53 | not given | 19/19 (about 15 arc, figure) | 0.7 | [syphers_eldred_rcs_design p. 37] |
| Padidar optimum | about 1-8 | 637.05 | not given | DBA cells, $\alpha_c$ constraint | about 0.0006 (figure) | about 40 | 9.53 | $\nu_x=\nu_y$ imposed | 17.80 (peak) | not given | [padidar_lattice_optimization p. 3, 16] |
| J-PARC RCS | 0.4-3 | 348.333 | 25 Hz | D: missing-bend achromatic modules | 0.012 | 9.14 | 4.20 | 6.68, 6.27 | 26.3/26.3 | 5.555 | [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 122] |
| J-PARC MR | 3-50 | 1567.5 | 0.3 Hz | D: missing-bend 270° modules | -0.001 (range ±0.0022) | 31.6 i | 54.3 | 22.25, 22.23 | 35.0/35.7 arc | 3.0 | [jparc_tdr/13_ch10b_parameter_list p. 769, 778] |
| Teng example | 400 | 6207.8 | | A: 6 $\pi$-straights in 59° FODO | -0.00055 / -0.00021 | 42.6 i / 69.1 i (Note) | 427 | 17.77, 17.82 | 180/281 or 282/180 | 44.5 / 45.6 | [teng_transition_design p. 12-16] |
| Trbojevic example | 150 | 3071 | | C: normalized dispersion, 55° FODO + low-$\beta$ cell | -0.0030 (Note) | 18.27 i | 161 | slightly above 18 | 75/78 | 2.7 (min -2.7) | [trbojevic_transition_design p. 3] |
| Gupta modulated drift | 30 | 826.9 (Note) | | B3: LSLS drift modulation | not stated | not stated (diverges near the optimum) | 33 | about 11 / 10 | about 30/37.5 | about 7.3 (min -4.3) | [gupta_transition_design p. 3] |

Notes (not in source): present Booster $\alpha_c=1/5.45^2=0.0337$; Teng $\gamma_t=i/\sqrt{5.52\times10^{-4}}=42.6\,i$ and $i/\sqrt{2.09\times10^{-4}}=69.1\,i$; $\gamma_{top}$ for 400, 150, 30 GeV kinetic is 427, 161, 33.0. The PD2 IG is stated to be a triangular superperiod-3 lattice in the same study; its circumference is not printed separately.

## 10. Comparison of the methods

### 10.1 Method table

Numbers are from the worked examples; their energy and size are given so that the reader can judge transfer to a 474.2 m, 0.8 to 8 GeV ring. "Unperturbed" means the same lattice without the transition measure.

| method | $\gamma_t$ type | tune / phase constraint | peak $\beta$ (example) | peak $D$ (example) | straight sections | magnets | main costs stated |
|---|---|---|---|---|---|---|---|
| A. Teng $\pi$-straights (Sec. 3) | $\infty$ or imaginary | insertions with phase $\pi$ (M = -I); arc phase between insertions just below an odd multiple of $\pi$ ($\mu/2\approx\tan\mu/2$); $\nu\approx nN-1/4$; $\nu\lesssim N(\tfrac12+\tfrac1\pi\cot\tfrac{\pi}{4N})$ | 180/281 m vs 103/103 m unperturbed (400 GeV, 6208 m) | 44.5 to 45.6 m vs 5.3 m unperturbed (factor 8.4) | built in: $N$ long dispersion-free straights (4 x 29.2 m drifts each in the example) | no new types; insertion uses the cell quads | very large $D$ wave in arcs, large $\beta$ in insertions; fewer than about 4 insertions only allow low tunes [teng_transition_design p. 11-16] |
| B1. Gupta trim quad pairs (Sec. 4.2) | high real or imaginary | $S$ just above $\nu_x$; F and D trims about $\pi$ apart per superperiod | no example | no example | not created by the method | 2 trims per superperiod | beta beating; keep $J_{2S}$ small [gupta_transition_design p. 2] |
| B2. Gupta missing magnets (Sec. 4.3) | high real or imaginary | $S$ just above $\nu_x$; $\alpha_c=0$ at $\nu/S=1/\sqrt{1+K}$ (0.921 for $e/p=1/4$, 0.863 for 1/3) | no example | $\hat D$ 4.5 m at $\gamma_t=14$, 5.5 m at $\gamma_t\approx30$, 10 m at $\nu/S=0.95$ (Fig. 1, $e/p=1/4$, size not stated) | empty cells give drift space | fewer dipoles, higher field for the same bend | $D$ diverges as $\nu\to S$; narrow window [gupta_transition_design p. 2] |
| B3. Gupta modulated drift (Sec. 4.4) | high real (to near $\infty$) | $S=12$ just above $\nu_x\approx11$; LSLS pattern | about 30/37.5 m vs 26/27.5 m regular (30 GeV, 827 m) | about 7.3 m (min -4.3) vs 1.6 m regular | long drifts 5.63 m and 4.64 m (24 in the ring) | one combined-function magnet type, drifts changed | beta growth from $2S$ harmonic; strong tune shift with modulation [gupta_transition_design p. 2-3] |
| C. Trbojevic normalized dispersion (Sec. 5) | imaginary | 55° per FODO cell; 2 cells + 1 low-$\beta$ cell per repetitive unit; 90° kicker-septum | 75/78 m (150 GeV, 3071 m, cells about 44 m) | 2.7 m (min -2.7), < 2 m in straights | low-beta insertions without dipoles, about 10 m flat region (figure) | not given | not stated; low-beta cell needs extra quads [trbojevic_transition_design p. 2-3] |
| D. Missing-bend module, imaginary (J-PARC MR, Sec. 6) | imaginary, tunable | 270° per 3-cell module; arc = multiple of $2\pi$ (8 modules) | 35.0/35.7 m arc, 34.4/33.4 m insertion (50 GeV, 1567.5 m, cells about 17 m) | 3.0 m arc (min about -1.25), 0 in insertions | three 116 m dispersion-free insertions with 10.5 to 11 m half cells | 11 quad families (4 arc, 7 insertion), dipoles 1.9 T at 50 GeV | stronger sextupoles, smaller DA; slightly larger circumference [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 233, 242] |
| D'. Missing-bend achromatic module, real (J-PARC RCS, Chou) | high real | module = achromat (Chou: 90° cells, 270° module); arc = multiple of $2\pi$ | RCS 26.3 m (348 m); Chou 15.6/16.2 m (505 m, 10.5 m cells) | RCS 5.56 m; Chou 2.4 m | dispersion-free straights from bend-free cells (Chou 4 x 10.5 m cells per straight, longest drift 7.55 m) | Chou: 1 dipole + 1 quad type; RCS 7 quad families | dipoles need higher field (fewer of them); sextupoles only in the empty cells [chou_rcs p. 1-2; jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119-122] |
| E. Strong focusing + achromatic arcs (PD2, NL, EV, Syphers-Eldred) | high real | PD2: module $(8\pi/5,6\pi/5)$, $m_x$ even, arc = identity; NL: 102° FODO; Syphers-Eldred: about 100° FODO (Note), 5-cell achromatic arc with empty 2nd and 9th half-cells, 8 superperiods | PD2 15.1/20.3 m (474.2 m, 10.8 m cells); NL about 15 m; EV 13 m arc; Syphers-Eldred 19 m (triplets), about 15 m arc (570 m, about 8.5 m cells) | PD2 2.52 m; NL 0.6 m; EV 1.2 m; Syphers-Eldred 0.7 m | PD2 two 75.4 m straights (7.1 m free per cell); Syphers-Eldred 8 x (10.3 + 2 x 5.2) m | PD2 2 quad + 2 dipole types (1.49 T); Syphers-Eldred 64 dipoles at 1.0 T, 136 quads at 14 T/m | needs high cell phase advance and many quadrupoles; $\gamma_t$ margin 1.4 to 1.6 in PD2, NL, EV, 1.9 in Syphers-Eldred [protondriver2_2002/01_ch01-03_layout_optics p. 19-29; nagaitsev_lebdev_rcs p. 3-4; eldred_valishev_rcs p. 19; syphers_eldred_rcs_design p. 36-37] |
| PD2 MM (Sec. 8.1) | high real | 90° cells, 4 modules per arc | 19.2/20.7 m (table) or about 26/30 m (text) | 4.33 m (table) or about 3 m (text) | free space 273 m total | 1 dipole type (16 x 7.78 m, 1.49 T), 1 quad type | rejected: $\beta$, $D$ too large for 40$\pi$ mm mrad at injection [protondriver2_2002/01_ch01-03_layout_optics p. 40-42] |
| PD2 IG (Sec. 8.2) | imaginary ($\alpha_c=-0.006$) | 90° cells; low-$\beta_y$ at negative $D$ | 41.4/36.1 m | 2.81 m, min -3.82 m | 4 cells per straight | 2 dipole types at 1.26 T, 7 quad types + trims, 4 sextupole families | rejected: $\beta$ and $D$ too large [protondriver2_2002/01_ch01-03_layout_optics p. 40-42] |

### 10.2 What the comparison shows

- Every method that pushes $\alpha_c$ to zero or below raises peak dispersion and/or peak beta relative to a regular lattice of the same size. Factors in the examples: Teng $D$ x8.4 to 8.6 and $\beta$ x2.7; Gupta B3 $D$ x4.6 and $\beta_y$ x1.4; PD2 IG $\beta_x$ x2.7 and $\beta_y$ x1.8 relative to PD2 baseline [teng_transition_design p. 13-16; gupta_transition_design p. 3; protondriver2_2002/01_ch01-03_layout_optics p. 40]. Note (not in source): the factors are ratios of the numbers in the table above.
- The imaginary-$\gamma_t$ examples with modest functions (J-PARC MR: $\beta\le36$ m, $D\le3$ m; Trbojevic: $\beta\le78$ m, $|D|\le2.7$ m) are large rings with long cells (17 m and 44 m); the source pages do not show how their beta scales at 474 m. Note (not in source): in FODO-type cells peak beta scales roughly with cell length (Eldred-Valishev state this for FODO cells [eldred_valishev_rcs p. 18]), so the J-PARC MR module rebuilt with 10 m cells would have about 21 m peak beta if the phase advances are kept; this is a scaling estimate, not a source value.
- The high-real-$\gamma_t$ achromatic designs at the Booster size (PD2 474.2 m, Chou 505 m) reach $\hat\beta\approx16$ to 20 m and $\hat D\approx2.4$ to 2.5 m with $\gamma_t=13.8$ to 18.6 and one or two magnet types [protondriver2_2002/01_ch01-03_layout_optics p. 19; chou_rcs p. 2]. The Syphers-Eldred 570 m ring reaches $\gamma_t=18.3$ (Note) with $\hat\beta=19$ m and only $\hat D=0.7$ m, at the cost of 136 quadrupoles at 14 T/m and 64 dipoles [syphers_eldred_rcs_design p. 37]; comparison in Section 9.4.5.
- High real $\gamma_t$ does not require large dispersion anywhere: the bend-free-cell modules (Chou, J-PARC RCS) concentrate $D$ (2.4 to 5.6 m) where it does not count, while short strongly focusing FODO arcs (Syphers-Eldred, Nagaitsev-Lebedev) keep $D\le0.7$ m everywhere [chou_rcs p. 2; jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 122; syphers_eldred_rcs_design p. 36; nagaitsev_lebdev_rcs p. 4].
- In the PD2 study the imaginary-$\gamma_t$ option at the same circumference doubled the peak beta (41 m vs 20 m) [protondriver2_2002/01_ch01-03_layout_optics p. 40].
- Missing-magnet variants free space but raise the field in the remaining dipoles; the J-PARC MR text calls the circumference "slightly large" [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 233].
- Straight-section length: Teng and J-PARC create long dispersion-free straights as part of the method; Gupta B3 gives only short drifts (5.6 m); Chou and PD2 straights are chains of regular cells with free drifts of 7.1 to 7.55 m, below 8 m [gupta_transition_design p. 3; chou_rcs p. 2; protondriver2_2002/01_ch01-03_layout_optics p. 25]; Syphers-Eldred have one 10 m (Table V: 12 m) insertion between triplets per superperiod plus two 5.2 m straights [syphers_eldred_rcs_design p. 36-37].

## Consequences for the Booster replacement

Requirements from `master_prompt.txt` (16 items: 1 to 10 basic requirements, 11 to 16 further design objectives), numbered as there.

1. Circumference 474.2 m. PD2 is the only transition-free design at exactly this circumference (44 x 10.777 m, $\gamma_t=13.76$) [protondriver2_2002/01_ch01-03_layout_optics p. 19, 25]. Chou's module scheme is stated to work for other sizes and shapes [chou_rcs p. 2]; Note (not in source): 48 cells at 474.2 m are 9.879 m each, and the arc phase must stay a multiple of $2\pi$ (4 modules of 270°). Teng's method at this size (Note, not in source, crude estimate from Section 3.3): $N=4$ insertions on the first root give $\nu_x\approx7.7$ and about 5.7 cells of 90° per arc, i.e. about 31 cells of about 15 m; $N=4$ on the second root ($\nu_x\approx11.8$, about 9.8 arc cells) or $N=6$ on the first root ($\nu_x\approx11.6$) give about 46 to 47 cells of about 10 m. A J-PARC MR module (50.8 m) does not fit 474.2 m without shortening the cells; Note (not in source): 474.2 m holds about 9 such modules and no straights. The Syphers-Eldred lattice is 570 m ("$\le570$ m" in Table IV) [syphers_eldred_rcs_design p. 32, 37]; Note (not in source): at 474.2 m its 8 superperiods would be 59.28 m instead of 71.25 m, which removes the two 5.2 m straights per superperiod or shortens the insertion (Section 9.4.5).
2. Peak dipole field below 1.4 T. At 8 GeV, $B\rho=29.65$ T m, so the total dipole length must be at least $2\pi\times29.65/1.4=133.1$ m (Note, not in source). Missing-dipole and missing-bend lattices place this length in fewer slots: PD2 (124.8 m, 1.49 T) and Chou (124.8 m, 1.5 T) are both above 1.4 T [protondriver2_2002/01_ch01-03_layout_optics p. 27; chou_rcs p. 2]; the PD2 IG lattice uses 177.2 m of dipole at 1.26 T [protondriver2_2002/01_ch01-03_layout_optics p. 41]; the J-PARC MR runs 1.9 T at 50 GeV [jparc_tdr/13_ch10b_parameter_list p. 771]; Syphers-Eldred run 1.0 T at 8 GeV with 64 dipoles and call 1.4 T (their 12 GeV option) "a reasonable maximum dipole field in line with the maximum field of the Main Injector dipole" [syphers_eldred_rcs_design p. 37, 40]. The short-FODO route spreads the bending over many dipoles and so stays below 1.4 T more easily than the bend-free-cell modules. Note (not in source): a Chou-type ring at 474.2 m with 24 dipoles of 5.546 m (1.4 T) and the Chou doublet (2 x 1.238 m + 0.50 m) leaves $9.879-2.976-5.546=1.357$ m, i.e. 0.68 m on each side of the dipole, below the PD2 quad-to-dipole minimum of 0.85 m [protondriver2_2002/01_ch01-03_layout_optics p. 24].
3. Stable Twiss in MAD-X. Benchmarks with known answers: Teng SYNCH printouts (normal cell: $\gamma_t^2=204.27$, $\hat\beta=102.9$ m, $\hat D=5.31$ m; with 6 $\pi$-straights: $\nu=17.772/17.818$, $\gamma_t^2=-1811$ or $-4778$) [teng_transition_design p. 13-16]; the PD2 cell reconstruction reproduces $\gamma_t=13.77$ [protondriver2_2002/01_ch01-03_layout_optics p. 25-29]. See `lattice_optimization_and_madx_validation.md`.
4. Minimum spacing. PD2: 0.47 m between doublet quads, 0.85 m quad to dipole, 0.19 m trim to main quad [protondriver2_2002/01_ch01-03_layout_optics p. 24-25]; Chou: 0.50 m and 1.175 m [chou_rcs p. 2]; Padidar: 0.2 m minimum [padidar_lattice_optimization p. 4]. Teng's 400 GeV example has 0.3048 m between dipoles and 2.108 m quad to dipole [teng_transition_design p. 13]. Syphers-Eldred: about 0.3 to 0.5 m between quad and dipole ends in the arc (read from figure, approx.) [syphers_eldred_rcs_design p. 36]; short FODO cells (about 8.5 m with 8 dipoles and 17 quads per 71 m) leave the least room per element of all the examples. Details in `vacuum_chambers_and_component_spacing.md`.
5. 0.8 to 8 GeV. The lattice condition does not depend on the injection energy; $\eta$ at 0.8 GeV is about $-0.29$ for all candidate lattices (Section 1, Note). Only the top energy sets the real-$\gamma_t$ requirement ($\gamma_t>9.53$).
6. No transition crossing. The references support two working routes at Booster size: (a) high real $\gamma_t$ with achromatic arcs and dispersion-free straights, $\gamma_t=13.8$ (PD2) to 18.6 (Chou), with peak $\beta\approx16$ to 20 m and $\hat D\approx2.4$ to 2.5 m, or with short FODO arcs $\gamma_t=18.3$ and $\hat D=0.7$ m at $\hat\beta=19$ m (Syphers-Eldred, 570 m) [syphers_eldred_rcs_design p. 37]; (b) imaginary $\gamma_t$, which at 474.2 m was only studied in PD2 (IG, $\alpha_c=-0.006$) and rejected for $\hat\beta\approx41$ m and $|D|$ up to 3.8 m [protondriver2_2002/01_ch01-03_layout_optics p. 40-42; chou_rcs p. 2]. Tang's rule (imaginary $\gamma_t$ above about 5 GeV) [tang_ring_design p. 6] is not followed by any of the 8 GeV designs. Whatever the route, check $\gamma_t$ over $\Delta p/p=\pm1$ % (PD2: $\pm0.1$ to 0.7 change over $\pm2$ %) [protondriver2_2002/01_ch01-03_layout_optics p. 30].
7. RF real estate for 20 Hz. RF must sit where $D=0$ (synchro-betatron coupling) [protondriver2_2002/01_ch01-03_layout_optics p. 23; jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 236]. The bend-free cells of missing-bend modules have the highest dispersion in the ring and are used for sextupoles and collimators, not RF [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119; chou_rcs p. 1]. PD2 plans 21 Booster cavities (2.35 m each, 49.35 m) for 15 Hz in its dispersion-free straights, three per 7.05 m cell [protondriver2_2002/01_ch01-03_layout_optics p. 24]. Syphers-Eldred: 20 m of dispersion-free straight per superperiod holds up to eight 2.5 m parallel-biased cavities (60 kV each), so 20 cavities (1.2 MV, 2 to 8 GeV at 20 Hz) need three of the eight superperiods [syphers_eldred_rcs_design p. 37-38]; Note (not in source): their straights come in 5.2 m and 10 m pieces, i.e. two and four 2.5 m cavities. Voltage for 20 Hz is in `rf_acceleration_and_ramp.md`.
8. Injection straight of at least 8 m. Longest free drift: PD2 about 7.1 m per cell, Chou 7.55 m, Gupta B3 5.63 m, all below 8 m [protondriver2_2002/01_ch01-03_layout_optics p. 25; chou_rcs p. 2; gupta_transition_design p. 3]. Methods that create long straights: Teng insertions (29.2 m drifts at 400 GeV), J-PARC MR insertion half cells of 10.5 to 11 m between quad centres, Trbojevic low-beta straights with dipoles removed for kickers [teng_transition_design p. 13; jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 237; trbojevic_transition_design p. 2]. Note (not in source): a PD2-type cell with 8 m free drift needs about 11.75 m instead of 10.777 m (7.03 m free now). Syphers-Eldred: insertion of 10 m (text) or 12 m (Table V) between triplets in every superperiod, sized for 2 GeV injection from an accumulator ring or by laser stripping; foil injection at 2 GeV would need a 17 m straight and larger beta [syphers_eldred_rcs_design p. 34-37]. Injection requirements are in `injection_straight_and_h_minus_injection.md`.
9. 10 ft tunnel with aisle. Not addressed by the transition-free sources. Note (not in source): larger peak dispersion widens the horizontal aperture through the term $D_{max}\Delta p/p$ of the PD2 aperture formula [protondriver2_2002/01_ch01-03_layout_optics p. 18]: 7 mm at $D=0.7$ m (Syphers-Eldred) and $\pm1$ %, 25 mm at $D=2.5$ m, 38 mm at 3.8 m, 45 cm at Teng's 45 m; this feeds magnet width (see `booster_tunnel_and_footprint.md`, `magnets_rapid_cycling.md`).
10. Minimize peak beta. Lowest peak beta among transition-free designs in the references: Eldred-Valishev 13 m (arcs; 30 m straights), Nagaitsev-Lebedev about 15 m (40 m at the foil), PD2 15.1/20.3 m, Chou 15.6/16.2 m, Padidar 17.8 m, Syphers-Eldred 19/19 m whole ring with about 15 m in the arcs [eldred_valishev_rcs p. 19; nagaitsev_lebdev_rcs p. 4; protondriver2_2002/01_ch01-03_layout_optics p. 19; chou_rcs p. 2; padidar_lattice_optimization p. 16; syphers_eldred_rcs_design p. 36-37]. Syphers-Eldred state the rule behind it: in FODO cells peak beta is proportional to cell length, so use many short cells [syphers_eldred_rcs_design p. 36]. The peak tends to sit in the insertion (triplets, injection foil), not in the transition-free arc. All are real-$\gamma_t$ designs. The only imaginary-$\gamma_t$ design at this size has 41 m [protondriver2_2002/01_ch01-03_layout_optics p. 40]. Note (not in source): requirement 10 therefore points to route (a) unless a negative-$\alpha_c$ design with peak beta near 20 m can be found; none is documented in the references.
11. Magnet design and FEA over the ramp. The transition-free construction fixes how many dipoles there are, their field and the quadrupole gradient. Examples at 8 GeV: PD2 1.49 T dipoles and $\pm10.02$ T/m quads; Chou 1.5 T and 10.26 T/m; Syphers-Eldred 1.0 T and 14 T/m, 43 T/s peak $\dot B$ at 20 Hz from 0.31 T [protondriver2_2002/01_ch01-03_layout_optics p. 27; chou_rcs p. 2; syphers_eldred_rcs_design p. 37]. Note (not in source): for 0.8 to 8 GeV the field ratio is $29.65/4.88=6.1$ ($B\rho=4.88$ T m at 0.8 GeV), against 3.2 for 2 to 8 GeV, so the dipole sweeps a wider range for the same peak field; at 20 Hz sinusoidal $\dot B_{max}=\pi f(B_{max}-B_{min})$ is $62.83\times(1.4-0.23)=73$ T/s for 1.4 T peak and $62.83\times(1.0-0.165)=52$ T/s for 1.0 T peak. Field quality matters for $\gamma_t$ only through the optics; Trbojevic saw no noticeable change of $\beta$ and $D$ for a gradient error of unstated size [trbojevic_transition_design p. 3]; the sextupole component of the bends is cancelled by the 270° module arrangement in the J-PARC MR [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 237, 244]. No transition-free source gives cross sections or FEA; see `magnets_rapid_cycling.md`.
12. Birds-eye and 3D layout. The transition-free choice sets the longitudinal pattern: empty half-cells or bend-free cells (missing dipoles) alternate with bend cells; Syphers-Eldred have 8 dipoles of about 2.5 to 2.9 m and 17 quadrupoles per 71.25 m superperiod with 0.3 to 0.5 m quad-to-dipole gaps (figure) [syphers_eldred_rcs_design p. 36-37]; Chou 24 dipoles of 5.2 m in a triangle; PD2 a racetrack [chou_rcs p. 2; protondriver2_2002/01_ch01-03_layout_optics p. 24-25]. Note (not in source): the Booster tunnel is a circle; a racetrack (PD2) or triangle (Chou) needs straights that follow the tunnel curve, while 8 equal superperiods (Syphers-Eldred) are closer to uniform curvature. The references do not show a transition-free layout in the Booster tunnel (see `booster_tunnel_and_footprint.md`).
13. Space charge, aperture and tracking at 0.8 GeV. With a transition-free lattice $\eta\approx-0.29$ at 0.8 GeV (Section 1), so chromaticity is ineffective for Landau damping at injection (plan octupoles or a damper) [protondriver2_2002/02_ch04_beam_dynamics p. 49]. Peak dispersion enters the horizontal aperture (requirement 9 above). The PD2 MM lattice was rejected because $\hat\beta$ and $\hat D$ were too large for $40\pi$ mm mrad at injection [protondriver2_2002/01_ch01-03_layout_optics p. 42]. Syphers-Eldred size a 7.0 cm pipe from $8\sigma$ at $\beta=30$ m for $24\pi$ mm mrad (95 %, normalized) at 2 GeV, and quote a space-charge tune shift of $-0.62$ for 35e12 at 0.8 GeV in their ring against $-0.2$ at 2 GeV [syphers_eldred_rcs_design p. 33, 37]; Note (source extraction's arithmetic): scaled linearly to 8e12 at 0.8 GeV this is about $-0.14$ for the same emittance, bunching and circumference. Superperiodicity is chosen to enhance dynamic aperture [syphers_eldred_rcs_design p. 33]; PD2's sextupole driving term $\nu_x+2\nu_y=29$ adds over an arc and cancels only over the ring [protondriver2_2002/01_ch01-03_layout_optics p. 36-38]. No transition-free source gives single-particle tracking at 0.8 GeV; details in `space_charge_apertures_and_beam_parameters.md`.
14. $D'=0$ at the injection centre, symmetric 4-bump chicane. Every achromatic-arc design here gives $D=D'=0$ in its straights (PD2, Chou, J-PARC, Syphers-Eldred), so the condition holds automatically at any point of a dispersion-free straight; the J-PARC MR and Chou need no separate suppressors [protondriver2_2002/01_ch01-03_layout_optics p. 24-25; chou_rcs p. 1; jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 237; syphers_eldred_rcs_design p. 36]. A symmetric insertion is natural in the Syphers-Eldred superperiod (mirror symmetric, $s=0$ at the insertion centre, $\beta_x\approx6.5$ m, $\beta_y\approx13$ m there, read from figure) [syphers_eldred_rcs_design p. 36]. Their foil chicane at 2 GeV: four magnets over 17 m, inner and inflector 0.17 T, outer 0.34 T, 6 m between inner and outer magnets for painting [syphers_eldred_rcs_design p. 34]. Note (not in source): fitting such a chicane into a transition-free ring at 474.2 m means lengthening one insertion beyond what the regular cells give (PD2 7.03 m, Chou 7.55 m, Syphers-Eldred 10 m free). Chicane and stripping limits at 0.8 GeV: `injection_straight_and_h_minus_injection.md`.
15. Sextupoles. In bend-free-cell modules the dispersion is concentrated in the empty cells, so the sextupoles go there (J-PARC MR split QF + SF; J-PARC RCS; Chou) and are strong, with reduced DA [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 236, 242; jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119]. Resonance cancellation by phase: Chou pairs sextupoles two modules apart ($540°$) [chou_rcs p. 1]; J-PARC MR 8 modules of 270° cancel third-order driving terms [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 237, 244]. In short-FODO arcs (Syphers-Eldred) the dispersion is low everywhere (0.30 to 0.70 m) and the source says only that space is left for chromaticity correctors [syphers_eldred_rcs_design p. 36-37]. Note (not in source): sextupole chromatic effect scales with $k_2\beta D$, so at $D\le0.7$ m the sextupoles must be several times stronger than at 2.4 m; natural chromaticity of PD2 ($-13.6/-11.9$) and Chou ($-15.1/-15.5$) give the scale to correct [protondriver2_2002/01_ch01-03_layout_optics p. 29; chou_rcs p. 2]. Below transition negative chromaticity damps head-tail, so full correction is not always needed [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 233-234]. See `lattice_design_principles.md`.
16. Extraction kicker and septum. Put both in dispersion-free straights between arcs; Syphers-Eldred do this to avoid enlarged dipole apertures, and give the straights significant phase advance [syphers_eldred_rcs_design p. 36]. Kicker to septum $90°$ [trbojevic_transition_design p. 2]; the J-PARC MR insertion has long half cells of 10.5 to 11 m for septa and a point with $\beta_x\approx37$ m, $\alpha_x\approx0$ for the electrostatic septum [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 237]. Note (not in source): with 5.2 m and 10 m straight pieces (Syphers-Eldred) or 7 m free drifts (PD2, Chou), kicker and septum each need their own straight, about $90°$ apart; the 8-superperiod layout has 24 such pieces. Kicker and septum parameters: `extraction_and_downstream_requirements.md`.

## Open points and gaps in the references

- No reference gives a complete imaginary-$\gamma_t$ lattice at about 474 m with peak beta near 20 m. The PD2 IG lattice is described only by Tables 3.4.2 and 3.4.3 and one paragraph; its MAD files were on a web page that is not in the references [protondriver2_2002/01_ch01-03_layout_optics p. 40-42].
- PD2 missing-magnet lattice: text and table disagree ($\hat D$ 3 m vs 4.33 m, $\hat\beta$ 26/30 m vs 19.2/20.7 m, $\gamma_t$ said to rise but table 12.35 < 13.76) [protondriver2_2002/01_ch01-03_layout_optics p. 40, 42].
- J-PARC MR: the optics section does not give quadrupole gradients, the exact module start point or element labels (drawings illegible); 8 vs "six" modules per arc in the text; design tunes (22.33, 22.28) vs parameter list (22.25, 22.23); nominal $\alpha_c=-0.001$ only in the parameter list and overview [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 233, 236, 244; jparc_tdr/13_ch10b_parameter_list p. 769, 778].
- J-PARC RCS $\gamma_t$: 9.14 (optics section, Ch. 10a), 9.17 (overview), 8.95 with $\alpha_c=0.0125$ (Ch. 10b RF table) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 122; jparc_tdr/01_ch1_overview_and_contents p. 49; jparc_tdr/13_ch10b_parameter_list p. 778]. The phase advance per RCS arc module is not given.
- Teng: Section IV is a crude estimate that overshoots to $\alpha_c<0$ in the example; the "integer $\pm1/4$" tune rule is unexplained; only the horizontal plane is treated [teng_transition_design p. 10-12].
- Gupta: printed exponent $\nu^3$ in the missing-magnet $a_S$ should be $\nu^{3/2}$; Eq. (7) radicand sign; Eq. (8) prefactor not reproducible; the optimized modulated-drift lattice has no stated $\gamma_t$; Fig. 1 does not state $S$ or $R$; no example for trim quadrupoles [gupta_transition_design p. 1-3].
- Trbojevic: Eq. (3) lacks $\Delta p/p$ and does not define $\theta_i$; no magnet lengths, fields, number of repetitive units, or straight-section length; regions of Fig. 4 unlabelled; the 600 m ring is only mentioned [trbojevic_transition_design p. 1-3].
- Eldred-Valishev: transition energy 12.5 GeV (Table 5) vs 13 GeV (Table 1), kinetic or total not stated [eldred_valishev_rcs p. 7, 19]. Chou: kinetic or total not stated (1.5 T is consistent with kinetic) [chou_rcs p. 2].
- Reverse-bend lattices are mentioned (Vladimirski-Tarasov, Serpukhov) but not worked out [teng_transition_design p. 1; gupta_transition_design p. 1].
- Nonlinear momentum compaction ($\alpha_1$) and $\gamma_t$ versus momentum are given only for PD2 and Chou (and the AGS in Wei); the references do not give them for imaginary-$\gamma_t$ lattices [protondriver2_2002/01_ch01-03_layout_optics p. 30; chou_rcs p. 2; wei_ring_design/01_p001-028 p. 18].
- Dynamic aperture of imaginary-$\gamma_t$ lattices is documented only for the J-PARC MR (50 GeV, 1567.5 m) [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 243-254].
- Sensitivity of $\gamma_t$ to quadrupole errors: Trbojevic reports no noticeable change of $\beta$ and $D$ for an unstated gradient error; no other source quantifies it [trbojevic_transition_design p. 3].
- Syphers-Eldred 2022: the example lattice is not optimized; element positions are known only from a figure; no element lengths, strengths, tunes, chromaticity or phase advances are printed; the figure dipole length (about 2.5 m) disagrees with 64 dipoles at 1.0 T (2.91 m needed); insertion 10 m (text) vs 12 m (Table V); the figure-averaged dispersion in the bends (0.3 to 0.45 m) is above the 0.272 m implied by $\alpha_c=3.0\times10^{-3}$; $\gamma_t$ versus momentum is not given [syphers_eldred_rcs_design p. 35-37].
- None of the transition-free sources treats requirements 11, 12 and 16 in hardware detail (magnet cross sections and FEA, 3D layout, kicker and septum design), and none gives single-particle tracking of a transition-free lattice at 0.8 GeV injection.
- The references do not discuss transition-free lattices inside a fixed existing tunnel geometry (the Booster tunnel footprint); PD2 is a racetrack in a new tunnel and Chou a triangle in the Debuncher enclosure [protondriver2_2002/01_ch01-03_layout_optics p. 14; chou_rcs p. 1].
