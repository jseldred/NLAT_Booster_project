---
title: Requirements for a New D-magnet derived from MADX simulations
authors: Valery Kapin
year: 2019
identifier: Meeting "A new D-magnets in extraction area", 11-Dec-2019 (Dungeon, 2:00pm)
source_file: references/Kapin_Extraction.pdf
pages: 26
type: slides
topics: [extraction, existing-booster, magnets, apertures, beam-loss, madx, pip-ii]
---

# Requirements for a New D-magnet derived from MADX simulations

PDF page numbers equal the slide numbers printed on the slides (slide 1 has no number; slides 2 to 26 match). Units: the slides mix inches and mm; both are kept as printed.

## Summary

Slide deck (26 slides) by V. Kapin on the vertical aperture needed in the gradient magnets (F and D combined-function magnets) around the existing Fermilab Booster 8 GeV extraction in Long 3 (L03). The present extraction uses 5 vertical kickers in L02 (48 kV nominal PFN voltage, 5.23 urad/kV each), a pulsed Lambertson-type septum (BSE104, 44 mrad = 2.52 deg vertical deflection) in L03, and optionally a vertical dipole corrector in the short straight 02 (CPS02, up to 0.5 mrad) as an orbit bump. MADX twiss and tracking (10,000 Gaussian particles, PIP-II emittance $\epsilon_{95\%,n} = 16\pi$ mm mrad at 8 GeV) were used to compute the fraction of the kicked beam lost on the downstream F magnet FMAGU03 and D magnet DMAGU03, and on the septum, versus septum position and versus increase of the magnet half-gaps. Conclusion: assuming the circulating beam sits exactly on the Booster axis, new D and F magnets with at least 5 mm larger half-gaps (+10 mm full gap) are needed to remove losses upstream of the septum (p. 20). The D magnet height is limited by the 2.5 deg extraction pipe, giving $L_{new} \le L_{old} - (h_{new}-H_{old})/\tan\alpha$; a 13" to 16" height increase would shorten a 3 m D magnet to 1.3 m, which is too short (p. 20). The deck also collects historical extraction parameters (1968 design report, 1973 Hubbard, 1977 Cosgrove, 1979 Brown, Rookie Books 1993/2004/2009) and septum drawings (p. 22 to 26).

## Key numbers

| Quantity | Value | Units | Context | Page |
|---|---|---|---|---|
| Existing F magnet full vertical gap $G_F$ | 1.64 (41.7) | in (mm) | 18"x13" Booster magnets, at beam center | 7, 8, 22 |
| Existing D magnet full vertical gap $G_D$ | 2.25 (57.15) | in (mm) | same | 7, 8, 22 |
| Existing F half-gap b | 20.8 | mm | Rookie Book fig. 2.2.1 | 8 |
| Existing D half-gap b | 28.6 | mm | same | 8 |
| Existing magnet outer size | 18.0 x 13.0 | in | width x height (6.50" = 165.10 mm half-height) | 8 |
| 1968 design magnets | 24 x 16 | in | $G_F$ = 2.0", $G_D$ = 2.5" | 7 |
| D variants studied | 2.25, 2.60, 3.0 | in full gap | half-gaps 28.61, 33.00, 38.10 mm | 6, 9 |
| Working spec for new gradient magnet aperture | 2.5 to 3 | in | Pellico BD-5942 | 4 |
| Kicker strength | 5.23 | urad/kV per kicker | S. Chaurize | 6 |
| Kicker nominal / max PFN voltage | 48 / 60 | kV | | 6 |
| Total kick, 4 kickers at 48 kV | 1.0 | mrad | VK | 6 |
| Total kick, 5 kickers at 48 kV | 1.26 | mrad | VK | 6 |
| Number of kickers in L02 | 5 used (4 in MADX, scaled) | | normally at reduced V giving the kick of 4 | 6, 10 |
| Septum deflection | 44 | mrad (2.52 deg) | vertical, upward | 22, 23 |
| Septum length (1977) | 60 | in | gap 1.1" x 1.5" | 22 |
| Septum plate thickness | 0.187 (4.75) | in (mm) | drawing; 0.09" (2.3 mm) in 1973; 5 mm assumed in 1995 Lackey note | 22, 23, 25, 26 |
| Septum bottom to Booster axis | 12 (0.47) | mm (in) | from L03 assembly drawing: 0.66" - 0.19" | 9, 26 |
| Septum good-field region | 1" square, starting 0.04" (~1 mm) from septum conductor | | 2002 MP02 requirements | 12, 23 |
| Extraction pipe angle | 2.5 (drawn >2.5; 3.3 on assembly drawing) | deg | limits D-magnet height downstream of septum | 11, 20, 26 |
| PIP-II emittance | $\epsilon_{95\%,n,x\&y}$ = 16$\pi$ | mm mrad | 8 GeV | 6, 9, 10 |
| Vertical tune | ~6.8 | | periodicity 24, 0.283x2$\pi$ (~101.88 deg) per cell | 22 |
| Phase advance kicker to septum | ~90 (1968), ~93 (1973), ~102 (2019 MADX) | deg | | 7, 8, 22 |
| Extraction radiation level | ~600 | mR @ 1 ft | PIP @ 15 Hz; +33% expected for PIP-II @ 20 Hz | 5 |
| Measured loss at D exit (BLM) | ~1 | % | S. Chaurize | 6 |
| Required half-gap increase (F and D) | >= 5 (D: 5 to 6) | mm | to remove losses upstream of septum | 15, 19, 20 |

## Content

### Slide 1: Title (p. 1)

Title, author, date and meeting as in front matter. Acknowledgments: C. Bhat, S. Chaurize, D. Johnson, W. Pellico, D. Hurd, J. Eldred, K. Seiya, J. Lackey, C.Y. Tan, K. Triplett (p. 1).

### Introduction & Conclusion (p. 2)

- Review of information on the extraction region in Booster Long 3: photos, tunnel visit, previous meeting documents on new D magnets, discussions, Rookie Books, old publications, drawings (p. 2).
- Extraction of geometrical (septum and magnet boundaries) and operational parameters (kicker voltage, vertical shift) (p. 2).
- The 1968 design report ejection used an additional kick between F magnets; its larger 24"x16" magnets had full gaps 2.5" (D) and 2.0" (F) (p. 2).
- MADX simulations with PIP-II emittances (p. 2).
- Losses versus increase of magnet gaps: losses are on the D magnet and at the exit of the F magnet. Removing them needs new D and F magnets with >5 mm increased half-gaps (p. 2).
- To preserve symmetry two D and F magnets must be at downstream Long 3; external height of the D magnet is restricted by the 2.5 deg curve (p. 2).

### D-magnets at Extraction Region in Long 3 (p. 3)

Photos. Left: extraction region in Long 3 containing D magnets, 4 dogleg magnets, a corrector package and the septum. Right: D magnet with the 8 GeV extraction pipe running above it, the pipe rising over the downstream D magnet (circled region near its upstream end) (p. 3). Septum: BSE104-0, Drawing No. ME-412051, "Booster Pulsed Extraction Septum", alignment tags dated 9-13-04 (referenced for alignment) and 5/22/08 (final alignment complete) (p. 3).

### Previous meetings & docs (p. 4)

- W. Pellico, "Boo D magnet for PIP 2 ...", BD-5942-v2, 2017: shorter D magnets increase the long straights where needed; in the extraction region this gives greater separation of doglegs and allows raising the septum. Apertures no smaller than the present 2.24" vertical (VK: 2.25") at beam center; working specification for the new gradient magnet 2.5 to 3 inches (p. 4).
- C. Bhat, "PIP-I+: Boo Magnets Developments", BD-5936-v2, 2017: D magnet (injection): increase vertical aperture by 1/4" (~6 mm) to reduce losses; shorten length to free space in long straights (p. 4).
- K. Seiya in BD-5936-v2: short D magnets must preserve symmetry. Figure: sketch of FMAG - DMAG - Long Straight - DMAG - FMAG, with a shortened DMAG creating a "mini straight" next to the long straight; right inset shows a DMAG box with the beam path bending through it and offset d at both ends (p. 4).

### Booster Wide Aperture D-magnets, Functional Requirements (p. 5)

C. Bhat, BD-7088-v2, March 2019: functional requirements for three wide aperture D magnets at the 8 GeV extraction (installation of two). Purpose: reduce extraction losses. With PIP at 15 Hz the radiation level in the extraction region is ~600 mR @ 1 ft, from scraping of particles in the tail of the transverse distribution in the D magnets. This rises by ~33% for PIP-II at 20 Hz. Increasing the D magnet aperture from 2.25" to 3" reduces scraping loss by about 33% (p. 5).

### Some useful info during discussions (p. 6)

- C. Bhat: D magnet with reduced L; full gap 2.25" -> (2.6") -> 3.0". PIP-II $\epsilon_{95\%,n,y,8\,GeV} = 16\pi$ mm mrad. Task: losses versus aperture (p. 6).
- D. Johnson: high losses by BLM at D exit; several new magnets: BGMD, BGMF, BGDS, BGDW (extraction; aperture and length not yet known) (p. 6).
- S. Chaurize: trajectory in the D magnet is parallel to the axis; BLM at D exit shows high losses (~1%); each kicker 5.23 urad/kV, $V_{nominal}$ = 48 kV ($V_{max}$ = 60 kV); VK: 1.0 mrad by 4 kickers, 1.26 mrad by 5 kickers. Normally 5 kickers are used at reduced voltage (kick as for 4). Septum BSE104 now in use, BSE102 former; drawing ME-412051 (p. 6).
- W. Pellico: survey data (11 Apr 2008), septum versus floor only (p. 6).

Note (not in source): 5.23 urad/kV x 48 kV = 0.251 mrad per kicker; 4 x 0.251 = 1.004 mrad, 5 x 0.251 = 1.255 mrad.

### Ejection in 1968 Design report (24x16 magnets) (p. 7)

Figure 9-12 of the 1968 design report, "Booster-Synchrotron Ejection": vertical position Z (cm, -3 to +3) versus S (m, 0 to 30). Element row along S: Kicker (0 to ~3.5 m), D (~5 to 8), F (~9 to 11.5), Bump (~12.5), F (~13 to 16), D (~16.5 to 19.5), Septum (~20 to 24), Bump (~24.5), D (~25 to 28), F (~28.5 to 30) (read from figure, approx.). The hatched beam envelope (full height 1.2 cm at start, labeled "6.00 cm / 2.36 inch" for the full aperture between F poles, VK annotation) is kicked upward, reaches ~+2 cm near S = 20 m and enters the septum at ~+2.5 to +3 cm, exiting as "10 BeV Beam out". Dashed: "Beam path just prior to extraction" peaking at ~+1.7 cm at the septum. VK ruler annotations: 2.22 cm / 0.87" (F pole half-aperture at S ~11 m) and 3.17 cm / 1.25" (D half-aperture at S ~27 m) (p. 7).

1968 parameters: beam out at 10 BeV; kicker 0.72 mrad; septum 100 mrad; phase advance kicker to septum ~90 deg; bump magnets move the beam close to the septum during the last turns to minimize the kicker angle. VK: this may help avoid the F magnet; CPS02 now replaces the bump (p. 7).

Figure 9-4, magnet cross sections of 1968 "F" and "D" magnets: 24" wide x 16" high. F: $G_F/2$ = 25.4 mm [1.0"], $G_F$ = 2.0". D: $G_D/2$ = 31.8 mm [1.25"], $G_D$ = 2.5". Present Booster uses 18"x13" magnets with $G_F$ = 1.64", $G_D$ = 2.25" (p. 7).

### 1968 Ejection & existing apertures (18x13 magnets) (p. 8)

Same Figure 9-12 overlaid (green) with the vertical apertures of the present 18x13 magnets. VK ruler values: D half-aperture 2.86 cm / 1.13"; F half-aperture 2.08 cm / 0.82"; 1968 F 2.22 cm / 0.87"; 1968 D 3.17 cm / 1.25"; the kicked envelope top clears the existing D pole near S ~19 m by 0.16 cm; marks of 0.54 cm and 0.28 cm between the envelope and the dashed pre-extraction path near S ~17 to 19 m (p. 8, read from figure).

Extraction trajectories must be similar to "1968": same lattice ($\nu$ = 6.7/6.8), 8 GeV close to 10 BeV, kicker 1 mrad ~ 0.72 mrad, septum 100 mrad (as printed), phase advance kicker to septum ~102 deg, dipoles in CPS02 (max ~0.5 mrad) could act as bump (to avoid F magnets) (p. 8).

Conclusion on slide: most losses on the D magnet; some at the exit of the F magnet (p. 8).

Cross sections from Booster Rookie Book v4.1, figure 2.2.1 (p. 8):

| Dimension | Focusing magnet | Defocusing magnet |
|---|---|---|
| Overall width | 18.0" | 18.0" |
| Overall height | 2 x 6.50" (6.50" = 165.10 mm) | 2 x 6.50" |
| Gap 2b at beam center | 1.64" [41.7 mm], b = 20.8 mm | 2.25" [57.2 mm], b = 28.6 mm |
| Coil spacing 2a | 6.50" [165.1 mm], a = 82.6 mm | 6.0" [152.4 mm], a = 76.2 mm |
| Turns per coil | 24 | 28 |
| Other printed dims | 2.50", 2.25", 5.00" (approx. legible), 3.25", 1.5" | 2.50", 2.25", 3.75", 2.25" |

Pole faces are tapered (hyperbolic-like gradient profile); the gap value is at beam center.

### Task setup: Septum & D-magnet cross-sections (p. 9)

Overlay drawing at the D magnet / septum, vertical dimensions from the Booster axis (p. 9):
- D full gap 57.10 mm / 2.25".
- Half-gap options (from axis to pole): 28.61 mm / 1.13" (existing 2.25"), 33.00 mm / 1.30" (2.60"), 38.10 mm / 1.50" (3.0").
- Septum bottom at 12.0 mm / 0.5" above axis (found from J. Lackey assembly drawing and septum drawings).
- Kicked beam center ("5 kickers @48kV") at 25.0 mm / 1.0" above axis; a further mark 24.0 mm / 0.9" (green). Note (not in source): 0.9" = 22.9 mm, so the 24.0 mm / 0.9" label is not self-consistent as printed.
- Beam ellipses for rms, 95%, 99%, 100% drawn at the D magnet and at the septum.

Beam size table printed on slide ($\sigma$, mm; D-magnet and Long (septum)):

| Plane/location | rms | 95% | 99% | 100% |
|---|---|---|---|---|
| y (D & L) | 2.4 | 5.9 | 7.2 | 9.0 |
| x (D) | 2.6 | 5.6 | 6.8 | 8.4 |
| x (L) | 1.9 | 3.8 | 4.6 | 5.6 |

Percentage of particles inside emittance $\epsilon$: $1-\exp(-n/2)$, with $n = \epsilon/\epsilon_{rms}$ (p. 9). Beam trajectory approximately parallel between D magnets and septum. Assumption: circulating beam exactly on the Booster axis. Possible scraping of tail particles (p. 9).

Note (not in source): for y, 5.9/2.4 = 2.46 ~ $\sqrt{6}$ (95%), 7.2/2.4 = 3.0 ~ $\sqrt{9.2}$ (99%), consistent with the formula. With $\beta\gamma$ = 9.49 at 8 GeV kinetic, $\epsilon_{95,n}$ = 16 mm mrad gives $\epsilon_{rms}$ ~ 16/(6 x 9.49) = 0.28 mm mrad geometric, so $\sigma_y$ = 2.4 mm implies $\beta_y$ ~ 20 m at the D magnet (assuming the $\epsilon_{95} = 6\epsilon_{rms}$ convention).

### MADX simulation conditions and tasks (p. 10)

Booster uses 5 kickers at $V_{nominal}$ = 48 kV PFN (pulse forming network) voltage each. Four variants presented (p. 10):
1. 5 kickers at 20%-reduced voltage, no dipole in CPS02.
2. 5 kickers at nominal voltage, no dipole in CPS02.
3. 5 kickers at 20%-reduced voltage, CPS02 dipole 0.5 mrad.
4. 5 kickers at 8%-reduced voltage, CPS02 dipole 0.5 mrad.

For each: MADX TWISS for 5 individual trajectories (not envelopes, unlike the 1968 report) with y(s=0) = 0, +-1.2 mm, +-3.0 mm (rms and 95% emittance); MADX TRACK with 10,000 Gaussian particles to (a) find the optimal septum position d (septum bottom to Booster axis); (b) losses versus D-magnet half-gap increase $\Delta_a(D)$ with existing F ($\Delta_a(F)$ = 0); (c) losses versus $\Delta_a(F)$ with existing D; (d) losses versus $\Delta_a(D)$ with a new F gap $\Delta_a(F)$ = +X. Beam with $\epsilon_{95\%,n,x\&y}$ = 16$\pi$ mm mrad starts at injection (S24). Technically only 4 kickers in L02 were used in MADX, with kick angles equivalent to 5 kickers (p. 10).

### Lattice layout of extraction region, cells 02 to 03 (p. 11, 13, 16, 18)

Header drawing "FNAL Booster (Extraction - Cells 02-03)", s in m. Element order and tick labels (s, m; tick labels read from enlarged image, small and partly blurred) (p. 11):

| Element | s labels at edges (m) | Comment |
|---|---|---|
| DMAGU02 | ends at ~25.84 (25.84/25.95 pair) | D magnet upstream of L02 |
| L02: MKS02 (4 boxes, "4(5) Vkickers") | 25.95 to 28.03, 28.14 to 29.22 (approx.) | first two kickers |
| IBEX02 | 29.60 to 29.71 | between kicker pairs |
| MKS02 x2 | 29.71 to 30.79, 30.91 to 31.99 (approx.) | second two kickers |
| CPL02 | ~32.0 to 32.6 | corrector package L02 |
| DMAGD02 | 32.64 to 35.53 | |
| FMAGD02 | 36.03 to ~38.9 | |
| CPS02 | ~39.5 to 40.1 | corrector package short straight 02 (vertical dipole VS02) |
| FMAGU03 | 40.12 to 43.01 | |
| DMAGU03 | 43.51 to 48.40 as read (see caveat) | outlined red: candidate new magnet |
| L03: dog03_1, CPL03, dog03_2 | 48.4 to 49.2 | dogleg and corrector |
| BSE (SEPT03) | 49.17 to ~50.7 (49.93 marked at center) | septum |
| dog03_3, dog03_4, BPML03, IBEX03 | ~50.7 to 52.40 | extraction line leaves at >2.5 deg over DMAGD03 |
| DMAGD03 | 52.40 to 55.29 | outlined red: candidate new magnet |

Note (not in source): DMAGD02 (32.64 to 35.53) and DMAGD03 (52.40 to 55.29) are both 2.89 m long, FMAGU03 is 2.89 m; gaps D-F 0.50 m (35.53 to 36.03, 43.01 to 43.51). The DMAGU03 downstream tick reads 48.40, which would give a 4.89 m magnet; 46.40 would match the 2.89 m length of the others. The digit is not clear. The drawing is a schematic and the s axis is not linear.

Below the header: hatched "vertical aperture limits" boxes (pole tips) above the trajectories: D-type boxes at ~25 to 27 m, ~33 to 36 m and ~44 to 47 m, bottoms at about 22 to 23 mm; F-type boxes at ~36.5 to 39 m and ~40.5 to 43 m, bottoms at about 16 mm on the plot scale (read from figure, approx.; the boxes are drawn in schematic s positions).

### Trajectories: 1) 20%-reduced V without CPS02 (p. 11)

Plot: Y (m, -5e-3 to 35e-3) versus S (m, 25 to 50); five trajectories with Y_start = 0, +-1.2, +-3.0 mm. Central (red) trajectory (read from figure, approx.): 0 up to s ~27 m, ~2 mm at 31 m, ~5 mm at 35 m, ~6 mm at 37 m, ~9 mm at 40 m, ~14 mm at 43 m, ~19.5 mm at 45 m, peak ~20.5 mm at ~46 m, 19.8 mm at the septum. Outer (+3 mm) curve: ~10 mm bump at ~35 m, peak ~23 mm at ~46 m. Lower (-3 mm) ~18 mm at 46 to 50 m. Printed: y(sept) = 19.8 mm, y'(sept) = -0.2 mrad, axis-parallel trajectory; "Far from magnet poles, no problems (?)" (p. 11).

### Track: 1) a) "d opt" (p. 12)

Plot: losses (%, log 0.01 to 10) versus $d_{bottom}^{septum}$ (mm, 0 to 12), with $\Delta_a(F)$ = 0, $\Delta_a(D)$ = 0.
- %-Septum (circulating beam), orange: 10% at d ~3.3 mm, falls to ~1% at ~5.5 mm, 0.06% at ~6.3 mm, 0.02% at 8 mm, then to zero just above 8 mm (p. 12, partly read from figure).
- %-Septum (extracted beam), dark red dotted: 0.01% at ~7 mm, 0.11% at ~7.8 mm, 0.83% at ~8.5 mm, 10% at ~11 mm.
- Constant lines: 0.04% FmagU03 (extracted beam), 0.01% DmagnU03 (extracted beam).
- Optimal d_sept > ~8 mm.
Text: practically incompatible requirements: circulating beam demands $d_{SEP03} \ge 8$ mm (8 mm gives one-turn loss ~0.02%); extracted beam demands $d_{SEP03} < 8$ mm (0.11% loss at 8 mm). No safety gap for orbit fluctuations from systematic and random errors; the septum good-field area starts ~1 mm above the septum plate (p. 12).

### Trajectories: 2) nominal V without CPS02 (p. 13)

Same plot format. Central trajectory (approx.): ~2 mm at 31 m, ~6 mm at 35 m, ~7 mm at 37 m, ~11 mm at 40 m, ~17 mm at 43 m, peak ~25 mm at ~46 m, 24.8 mm at septum; +3 mm curve: ~11 mm at ~35 m, peak ~27.5 mm at ~46 m; -3 mm curve ~22.5 mm at 50 m (read from figure, approx.). Printed: y(sept) = 24.8 mm, y'(sept) = -0.3 mrad, axis-parallel. "Close to both F & D magnet poles, problems (?)" (p. 13).

### Track: 2) a), b) (p. 14)

a) Losses versus septum position ($\Delta_a$ = 0 for both magnets). %-Septum (circulating): 5.23% at ~3.5 mm, 1.97% at ~5 mm, 0.38% at ~6 mm, 0.06% at ~7 mm, 0.02% at ~7.8 mm, 0.00% at 8 to 10 mm. %-Septum (extracted): 0.00% at 10 mm, 0.01% at 12 mm, rising steeply above. Constant: 8.06% FmagU03 (extracted beam), 2.90% DmagnU03 (extracted beam). Optimal range 9 mm < d_sept < 11 mm; "safety gap" ~3 mm for errors and septum good-field (p. 14).

b) d_sept = 11 mm, $\Delta_a(F)$ = 0, $\Delta_a(D)$ variable: %-DmagnU03 2.90% at 0, 0.16% at 1 mm, ~0.01% at ~1.4 mm. FmagU03 stays 8.06%. Septum 0.00% (circulating and extracted). Essential 8% loss on F magnet even with +2 mm D half-gap (p. 14).

### Track: 2) c), d) (p. 15)

c) d_sept = 11 mm, $\Delta_a(D)$ = 0, $\Delta_a(F)$ variable (0 to 5 mm):

| $\Delta_a(F)$ (mm, approx.) | FmagU03 loss (%) | DmagnU03 loss (%) |
|---|---|---|
| 0 | 8.06 | 2.90 |
| 1 | 2.52 | 7.54 |
| 2 | 0.63 | 9.39 (at ~2.2) |
| 3 | 0.19 | ~10 |
| 4 | 0.01 | 10.01 |
| 5 | 0.00 | 10.02 |

Septum 0.00%. Losses on F go to zero at +5 mm half-gap, losses on D rise from 2.9% to 10%. Optimal $\Delta_a(F)$ ~ 5 mm (p. 15).

d) d_sept = 11 mm, $\Delta_a(F)$ = 5 mm, $\Delta_a(D)$ variable: DmagnU03 10.02% at 0, 4.61% at ~1, 1.63% at ~2, 0.45% at ~3, 0.03% at ~4.3, 0.01% at 5 mm. Septum and FmagU03 0.00%. Optimal $\Delta_a(D)$ > 5 mm; text: D losses go to zero at half-gap +6 mm (p. 15, values at x from figure, approx.).

### Trajectories: 3) 20%-reduced V with CPS02 (p. 16)

VS02 vertical kick 0.5 mrad. Thick curves (extracted beam): central ~2 mm at 31 m, ~5 mm at 35 m, ~7 mm at 38 m, ~11 mm at 40 m, ~17 mm at 43 m, ~23.5 mm at 46 to 50 m; +3 mm curve ~10 mm at 35 m, ~26 mm at 46 m. Thin curves (circulating beam with CPS02 bump only, identification as circulating beam is mine): central 0 up to ~40 m, ~2.5 mm at 45 m, ~4 mm at 50 m; envelope ~-1 to +6 mm at 50 m (read from figure, approx.). Printed y(sept) = 23.5 mm. "There is bend between F magnets" (p. 16).

### Track: 3) a, c, d (p. 17)

a) Top-left plot, d variable, $\Delta_a$ = 0: %-Septum (circulating) drops from 10% at ~5 mm to 0.04% at ~10.8 mm and ~0 at ~12 mm; %-Septum (extracted) 0.01% at ~11 mm, 0.02% at ~12 mm, 0.18% at ~12.3 mm, 0.96% at ~12.7 mm. Constant: DmagnU03 1.47%, FmagU03 0.69%. Optimal d_sept ~11 mm. No "safety gap"; most losses on D (1.47%), 0.69% on F; CPS02 redistributes losses (p. 17).
b) plot not shown: 0.69% remains on F magnet (p. 17).
c) Bottom-left plot, d = 11 mm, $\Delta_a(D)$ = 0, $\Delta_a(F)$ variable: FmagU03 0.69% at 0, 0.22% at ~1, 0.02% at ~2.9, 0.00% at ~4 mm; DmagnU03 1.47%, 1.89%, 2.08%, 2.09%, 2.10% rising with $\Delta_a(F)$; septum circulating 0.04%, extracted 0.01%. Optimal $\Delta_a(F)$ ~ 4 mm. Losses move from F to D (p. 17).
d) Center plot, d = 11 mm, $\Delta_a(F)$ = 4 mm, $\Delta_a(D)$ variable: DmagnU03 2.10% at 0, 0.63% at ~1, 0.12% at ~2, 0.03% at ~3, 0.01% at ~3.8, 0.00% at ~4.5 mm; FmagU03 0.00%; septum 0.04% (circulating), 0.01% (extracted). $\Delta_{a_y}^{D}$ = 4 to 5 mm and $\Delta_{a_y}^{F}$ = 4 mm exclude losses on F and D, with ~0.04% on septum (p. 17).

### Trajectories: 4) 8%-reduced V with CPS02 (p. 18)

$V_{PFN}$ = 0.92 x 48 kV; VS02 0.5 mrad. Legend: thick set "mks02x1.15", thin set "mks02=0.0" (kickers off, circulating beam with CPS02 bump). Thick central: ~2 mm at 31 m, ~6 mm at 35 m, ~11 mm at 40 m, ~18 mm at 43 m, peak ~26.5 mm at ~47 m; +3 mm curve peak ~29 mm at ~46 m, ~10.5 mm at ~35 m. Thin central ~4.5 mm at 50 m (read from figure, approx.). Printed y(sept) = 23.5 mm (same value as variant 3, as printed). "Very similar to curves in 1968 Design report" (p. 18).

Note (not in source): 1.15 = 5 x 0.92 / 4, i.e. 4 simulated kickers scaled to represent 5 kickers at 0.92 $V_{nom}$; similarly 0.8 x 5/4 = 1.0 for variants 1 and 3. Kick: 5 x 0.251 x 0.92 = 1.155 mrad.

### Track: 4) a, d (p. 19)

a) Left plot, d variable (5 to 15 mm), $\Delta_a$ = 0: %-Septum (circulating) 4.64% at ~8 mm, 1.63% at ~9 mm, 0.33% at ~10 mm, 0.04% at ~11 mm, 0.02% at ~11.6 mm, 0.00% at ~12.3 mm; %-Septum (extracted) 0.00% at 13 mm, 0.01% at ~14 mm, 0.22% at ~15 mm. Constant: DmagnU03 11.37%, FmagU03 10.95%. Optimal d_sept ~13 mm; "safety gap" ~2 mm; huge losses on both D (11%) and F (11%) (p. 19).
b) not shown: $\Delta_{a_y}^D$ = 4 mm removes D losses, 11% remain on F (p. 19).
c) not shown: $\Delta_{a_y}^F$ = +4 mm gives 0% on F and 22% on D (p. 19).
d) Right plot, d = 13 mm, $\Delta_a(F)$ = 5 mm, $\Delta_a(D)$ variable (0 to 7 mm): DmagnU03 5.81% at ~2, 2.27% at ~2.8, 0.66% at ~3.8, 0.11% at ~4.8, 0.03% at ~5.8, 0.00% at ~6.3 mm (above 10% below ~1.5 mm); FmagU03 0.01%; septum 0.0%. Optimal $\Delta_a(D)$ > 6 mm. $\Delta^F$ = 5 mm and $\Delta^D$ = 6 mm exclude losses on F and D, 0% on septum with 2 mm safety gap (p. 19).

### Summary table of variants (compiled from p. 11 to 19)

| Variant | Kick | CPS02 | y(sept) (mm) | Optimal d_sept (mm) | Loss F / D at $\Delta_a$=0 (%) | Half-gap increase to clear F / D (mm) |
|---|---|---|---|---|---|---|
| 1 | 0.8 V_nom | off | 19.8 | >~8, no safety gap | 0.04 / 0.01 | not needed; septum limiting |
| 2 | V_nom | off | 24.8 | 9 to 11 | 8.06 / 2.90 | 5 / 6 |
| 3 | 0.8 V_nom | 0.5 mrad | 23.5 | ~11, no safety gap | 0.69 / 1.47 | 4 / 4 to 5 |
| 4 | 0.92 V_nom | 0.5 mrad | 23.5 | ~13, safety gap ~2 | 10.95 / 11.37 | 5 / 6 |

### Specification for new D & F magnets (p. 20)

Assuming the circulating beam exactly on the Booster axis (p. 20):
- To exclude losses on the D and F magnets upstream of the septum, new D and F magnets need at least 5 mm increased half-gaps (+10 mm full gaps).
- The loss versus half-gap curves can be used if smaller gaps are designed.
- The established safety gaps are ~2 mm; increasing them increases the full gaps correspondingly.
- The external height of the D magnet is limited by the 2.5 deg path of the extraction pipe, so a taller D magnet must be shorter:

$$L_{new} \le L_{old} - \frac{h_{new} - H_{old}}{\tan\alpha}, \quad \alpha = 2.5^\circ \approx 0.044$$

with $L_{old}$, $L_{new}$ the old and new D-magnet lengths and $H_{old}$, $h_{new}$ the old and new external heights (same length units).

Example: old H = 13", new h = 16", old L = 3 m gives new L = 1.3 m, too short (p. 20).

Note (not in source): (16-13)" = 76.2 mm; 76.2 mm / 0.044 = 1.73 m; 3 - 1.73 = 1.27 m, consistent with 1.3 m. tan(2.5 deg) = 0.0437.

### Supporting slides (p. 21 to 26)

#### Extraction parameters found in References (p. 22)

- 1973 Hubbard report: vertical apertures $G_F$ = 1.64" [41.7 mm], $G_D$ = 2.25" [57.15 mm]; betatron phase advance kicker center to septum lip ~93 deg; 1.1 mrad (0.063 deg) kick gives $\delta y$ = 23 mm at septum; fast kicker has 4 sections, pulse-line voltage max ~75 kV; septum (old "circle" design) deflects vertically 44 mrad [2.52 deg]; septum 15 mm above center (printed "-15mm above center"); gap 1.1" x 1.1"; septum thickness (Cu+Fe) ~0.09" [2.3 mm] (p. 22).
- Figure C-2 (TM-405, 0300), magnet cross section dimensions (inch): 18 wide, 6.5 half-height, 2.25, 2.5, 1.75, 1.125, 6, 3.75, 2.25; 28 turns (D magnet) (p. 22).
- 1977 Cosgrove PAC report: new septum magnet operated well over 18 months; 60" long; gap 1.1" x 1.5"; deflection 44 mrad [2.52 deg]. Figures 1a, 1b: septum cross section (steel, copper, steel strips, fiberglass epoxy insulation, cooling water tubes) and side view (inner coil, current leads, current crossover) (p. 22).
- 1979 Brown PAC report: vertical tune ~6.8 at periodicity 24, $\Delta\phi_{cell}$ ~ 0.283 (2$\pi$) [~101.88 deg]; L3 is 15 cells from L12: $\Delta\phi$ ~ 4.25 (2$\pi$) [~90 deg], so maximum displacement comes from the kicker in L12; septum angle 44 mr (2.52 deg) (p. 22).

#### Extraction parameters found in References (p. 23)

- Rookie Book 1993 & 2004: at nominal voltage 4 kickers give a bit >1 mrad (RB-2004); circulating orbit ~10 mm below the septum plate (RB-2004); ~30 mm vertical displacement needed to put the beam at the center of the septum field; kicker voltages run 55 to 60 kV; septum plate approximately 10 mm above the vertical centerline (p. 23).
- Rookie Book 2004: four kickers at Long 2 displace the beam upward about 25 mm before the septum in the next long straight; septum 44 mrad [2.52 deg] (p. 23).
- Figure 7.1, "L3 (or L13) Extraction": Long 2 (or Long 12) has four kickers mk05, mk06, BEX3 (BEX13), mk07, mk08 (mk01 to mk04); Long 3 (or Long 13) has DOG3 (DOG13), pulsed septum MP02 (MP01), DOG3 (DOG13), BEX3 (BEX13); Long 4 (Long 14) has BEX3 (BEX13); extraction line magnet VBC1 (ML01) above the ring downstream (p. 23).
- 1995 Lackey note: septum thickness 5 mm assumed. 2009 Rookie Book repeats the above. 2002 new septum MP02 requirements: good-field region 1" square beginning 0.04" [~1 mm] from the septum conductor (p. 23).

#### Photo BSE magnets at TD (p. 24)

Five septa BSE102 to BSE106 appear to correspond to Drawing ME-412051. BSE104 (in use) has photos dated 5-Jan-2004; BSE106 dated 2004-03-24; BSE102 (used before, stored in Booster tunnel) many photos dated 16-July-2002. Photos show the septum end view: rectangular aperture surrounded by a copper conductor loop and laminations (p. 24).

#### Example. Taking sizes from drawing (p. 25)

Drawing 5530-ME-412051, sheet 1 of 6, rev J, "Booster Pulsed Extraction Septum Magnet Assembly", originator A. Makarov, drawn Jablonski 4-23-02, section C-C, 1/2 scale. Dimensions (inch / mm as annotated): outer width 6.75 / 171.42; 7.18 / 182.42 (height reference); 6.79 / 172.56; 6.80 / 172.83; 0.22 / 5.61; 1.68 / 42.73 (aperture width); 1.10 / 27.83 (aperture height); 3.72 / 94.40 (to input flange center); 0.92 / 23.25; 12.00 / 304.80 (base); other values 1.680, 1.100, 4.484, 5.750 (p. 25).

Septum plate detail (inch, VK mm): 0.187 [4.76 mm] (4.75 mm) total; 0.148 +- 0.005 (3.8 mm); 0.550 +- 0.005 (14 mm); 1.100 REF (28 mm, aperture height); R 0.375 +- 0.005 (R 9.5 mm) cooling tube grooves; 0.116; 0.085 +- 0.005; 0.335 REF (8.5 mm); flatness 0.002 (p. 25).

#### L03 Assembly ~2008 by J. Lackey (p. 26)

Elevation drawing of L03 (from Kiyomi Seiya, PDF), two halves. Dimensions printed (units inches unless marked; mm conversions as annotated): 17.177; 75.28; 40.000 (drawn between the two dogleg magnet centers; identification mine); 3.869; 6.00" / 152.48 mm; 1.01" / 25.62 mm; 3.00 / 76.19 mm; 12.00 / 304.87 mm; 6.70" / 170.28 mm; 0.76 / 19.40 mm (vertical, near the "Boo magnets vertical axis (center-line)" label; meaning not stated); 0.762; 0.66 / 16.73 mm (septum plate top above Booster axis, per the 0.66" - 0.19" annotation); 5.827; 79.304; 1.273; 0.654; 1.010; 0.456; 0.100; 176.8 deg; 19.250; 2.000. Annotation: for septum plate thickness ~0.187", septum bottom to Booster axis = 0.66" - 0.19" = 0.47" [12 mm]. Second half: 10.853; 14.853; 3.3 deg (drawn at the septum exit, apparently the extraction line angle; identification mine); 1.83 / 46.48 mm; 4.520; 4.971; 1.456; 5.777; 6.228; 178.2 deg; 40.000; 71.718; 31.718. Layout: two dogleg magnets, corrector, septum (BSE) whose input flange axis is below the septum plate, then two more dogleg magnets with the extraction pipe rising at 3.3 deg (p. 26).

## Design recipes and rules

1. Size gradient-magnet vertical apertures near extraction with the kicked trajectory, not only the circulating beam: in the existing Booster the kicked beam passes ~20 to 27 mm above axis in the F and D magnets just upstream of the septum (p. 11 to 19).
2. For a Gaussian beam, fraction inside $n\,\epsilon_{rms}$ is $1-\exp(-n/2)$; use 95% normalized emittance 16$\pi$ mm mrad at 8 GeV for PIP-II (p. 9, 10).
3. Choose septum position by balancing circulating-beam loss on the septum (needs larger d) and extracted-beam loss (needs smaller d); leave a safety gap (~2 to 3 mm) for orbit errors plus the ~1 mm septum good-field offset (p. 12, 14, 19).
4. Increasing only one magnet gap moves losses to the other: increase both F and D half-gaps together, by >=5 mm (F) and 5 to 6 mm (D) for the present geometry (p. 15, 19, 20).
5. A bump between kicker and septum (CPS02 dipole, 0.5 mrad) reduces required kicker strength and redistributes losses (p. 16 to 19).
6. Height of magnets under a rising extraction line is limited: $L_{new} \le L_{old} - (h_{new}-H_{old})/\tan\alpha$ (p. 20).
7. Place kicker ~90 to 100 deg of vertical phase upstream of the septum (p. 7, 8, 22).

## Relevance to the Booster replacement design

- Req. 1, 9 (circumference, tunnel): the s positions of L02 to L03 elements and the 2.89 m D/F magnet lengths with 0.5 m D-F gaps describe the present cell geometry (p. 11). The extraction pipe rises at 2.5 to 3.3 deg over the downstream D magnet, which constrains magnet height in the extraction straight (p. 20, 26).
- Req. 2, 11 (magnets): present gradient magnets are 18" x 13" with gaps 1.64" (F) and 2.25" (D), 24 and 28 turns per coil; 1968 design was 24" x 16" with 2.0"/2.5" gaps (p. 7, 8). Working specification for new gradient magnets: 2.5 to 3" gap (p. 4). New lattice magnets near extraction should have half-apertures at least ~5 to 6 mm above the present values (p. 20).
- Req. 4, 8 (spacing, straights): extraction long straight L03 holds dogleg magnets (40.000 drawn between their centers, units not printed), corrector, 60"-class septum, BPM, IBEX (p. 22, 26); L02 holds 4 to 5 kickers ~1.1 m each plus IBEX and corrector (p. 11). Shorter D magnets are proposed to lengthen straights (p. 4).
- Req. 5 (8 GeV): all extraction numbers are for 8 GeV kinetic energy; PIP-II emittance 16$\pi$ mm mrad (95%, normalized) (p. 6).
- Req. 7 (20 Hz): PIP-II at 20 Hz raises extraction losses ~33% over 15 Hz operation (p. 5).
- Req. 10 (beta): beam sizes at D magnet ($\sigma_y$ = 2.4 mm, $\sigma_x$ = 2.6 mm) and septum ($\sigma_x$ = 1.9 mm) give the scale of the existing optics (p. 9).
- Req. 13 (aperture, emittance): extraction aperture losses at 95% emittance 16$\pi$ are a stated limit in the present ring (p. 5, 6).
- Req. 16 (extraction kicker and septum): directly relevant. Existing scheme: 5 vertical kickers (5.23 urad/kV, 48 kV nominal, 60 kV max; ~1.0 to 1.26 mrad total), ~90 to 102 deg phase advance to a vertical Lambertson-type septum 44 mrad, septum plate 4.75 mm, septum bottom ~12 mm above axis, good-field region 1" square starting 1 mm from conductor, kicked beam ~20 to 25 mm at septum (p. 6, 10 to 19, 22 to 26). Loss on the F and D magnets upstream of the septum is the high-loss problem, removed only with >=5 mm larger half-gaps (p. 20).
- Not applicable: req. 3, 6, 12, 14, 15. The analysis assumes the present Booster lattice (tune ~6.7/6.8, 24 periods), not a new lattice.

## Caveats

- All results assume the circulating beam sits exactly on the Booster axis (p. 9, 10, 20).
- Only 4 kickers were modeled in MADX, scaled to represent 5 (p. 10).
- Values read from loss plots and trajectory plots are approximate; the s positions of the lattice header (p. 11) are small blurred labels; the DMAGU03 end label (48.40 versus 46.40) is ambiguous. The s axis of the header drawing is not linear.
- The "Vertical aperture limits" boxes on p. 11 to 18 are schematic; their apparent bottoms (~22 mm D, ~16 mm F) do not match the half-gaps 28.6 / 20.8 mm and their meaning (pole tip or beam pipe) is not stated.
- The septum deflection is 44 mrad in the 1970s to 2004 references, while p. 8 says "Septum: 100mrad" for the present trajectories, copying the 1968 value.
- p. 9: "24.0 mm / 0.9 inch" is internally inconsistent.
- Variants 3 and 4 both print y(sept) = 23.5 mm although the 4th has a larger kick and a higher plotted trajectory (~26.5 mm peak).
- Units on most p. 26 dimensions are not printed (presumably inch).

## References cited in the source

- W. Pellico, "Boo D magnet for PIP 2 ...", BD-5942-v2, 2017 (p. 4).
- C. Bhat, "PIP-I+: Boo Magnets Developments", BD-5936-v2, 2017 (p. 4).
- C. Bhat, BD-7088-v2, March 2019 (functional requirements, wide aperture D magnets) (p. 5).
- 1968 Booster design report, Figures 9-4 and 9-12 (p. 7, 8).
- 1973 Hubbard report; TM-405 figure C-2 (p. 22).
- 1977 Cosgrove PAC report; 1979 Brown PAC report (p. 22).
- Booster Rookie Book 1993, 2004, 2009 (v4.1 fig. 2.2.1, figure 7.1) (p. 8, 23).
- 1995 Lackey note; 2002 New Septum MP02 Requirements (p. 23).
- Drawing ME-412051 (5530-ME-412051), Booster Pulsed Extraction Septum Magnet Assembly (p. 3, 25).
