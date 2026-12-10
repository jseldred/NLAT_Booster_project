---
title: "AccU: Booster- Lattice Design and Painting"
authors: David Johnson (Sr. Engineering Physicist, Proton Source; Deputy L3 Manager Booster Upgrade, Fermilab); slide credits also name J.-F. Ostiguy, Eric Stern, Valeri Lebedev, Vladimir Kashikhin, Ty Omark, Matt Davidson, Howie Pfeffer, Kevin Roon
year: 2024 (October 29-31, 2024)
identifier: Machine Advisory Committee Review (PIP-II), October 29-31, 2024
source_file: references/Johnson_PIP2_Injection.pptx
pages: 28 (slides)
type: slides
topics: [injection, pip-ii, existing-booster, lattice-design, magnets, beam-parameters, apertures]
---

# AccU: Booster- Lattice Design and Painting

Page numbers: the source is a 28-slide PowerPoint deck. `(p. N)` means slide
N. The deck has no speaker notes (two empty notes pages).

How the deck was read: slide text and tables were extracted with python-pptx.
The deck was converted to PDF with LibreOffice and every slide was viewed as
an image; the dense plots of p. 18 were also rendered at 300 dpi. All
embedded raster images were viewed at full resolution as well. The EMF
pictures were rendered and their text records parsed, so the numbers in the
two EMF tables on p. 18 and the EMF captions on p. 19 are exact as printed.
Some pictures are cropped on the slides; where the cropped-out part contains
text, this page says so.

## Summary

A PIP-II review talk (p. 1) on the injection side of the existing Fermilab
Booster for 800 MeV H- injection from the PIP-II linac. The Booster is a
D-F-O-F-D-OO-D-F-O combined-function lattice of 24 periods (19.8 m each,
474.2 m), short straights 0.88 m and long straights 5.68 m, base tunes
$Q_x \approx 6.78$, $Q_y \approx 6.81$ (p. 5, p. 8). Injection moves from
400 MeV in L1 to 800 MeV in the long straight L11, which is lengthened by
1 m (new flange-to-flange length 6.82 m) by shortening the adjacent
combined-function magnets by about 0.75 m (p. 9, p. 10). Injection is
vertical: four ORBUMP magnets make a 97 mm vertical closed-orbit bump, plus
16 mm vertical painting, at a foil where $\beta_x \approx 6.2$ m,
$\beta_y \approx 20$ m, $D_x \approx 2.2$ m; a dedicated absorber in the ring
takes unstripped H- and H0 (p. 8, p. 9, p. 10). The deck gives the foil
matching criterion $\beta_L/\beta_B \ge (\epsilon_L/\epsilon_B)^{1/3}$, the
specified BTL Twiss at the foil, the BTL optics (p. 11, p. 12), the
anti-correlated painting scheme and waveforms (p. 11, p. 16), the optimized
locations and kicks of eight painting magnets outside the injection straight
(p. 18), the design of one universal painting magnet (0.0046 T m, ceramic
beam pipe; p. 18 to 21), and status of the new CFM, ORBUMP magnet, girder and
the 20 kA ORBUMP power supply (p. 23 to 26). Conclusion: the injection
lattice, BTL matching and painting are finalized; one painting magnet design
with a ceramic tube serves all locations (p. 27).

## Key numbers

| quantity | value | units | context | page |
|---|---|---|---|---|
| Booster circumference | 474.2 (also printed "474 m") | m | | 5, 8 |
| Number of periods, period length | 24, 19.8 | , m | ring map label | 5 |
| Cell structure | D-F-O-F-D-OO-D-F-O | | combined-function magnets | 8 |
| Short straight "O" | 0.88 | m | | 8 |
| Long straight "OO" | 5.68 | m | | 8 |
| Long section / short section on cell drawing | 6.0 / 1.2 | m | older drawing, p. 5 | 5 |
| Base tunes | $Q_x \approx 6.78$, $Q_y \approx 6.81$ | | | 8 |
| Injection energy | 400 to 800 | MeV | current to PIP-II | 8 |
| Rep rate | 15 to 20 | Hz | "resonant rep rate" | 8 |
| Injected beam power | 4.5 to 17 | kW | | 8 |
| Twiss at foil (ring) | $\beta_x \approx 6.3$, $\beta_y \approx 19$, $D_x \approx 2.2$ | m | slide 8 | 8 |
| Twiss at foil (ring), used for matching | $\beta_x = 6.17$, $\alpha_x = -0.09$, $\beta_y = 20.3$, $\alpha_y = -0.022$ | m, , m, | | 11 |
| Specified linac Twiss at foil | $\beta_{i,x} \simeq 3.24$, $\alpha_{i,x} \simeq -0.0474$, $\beta_{i,y} \simeq 10.7$, $\alpha_{i,y} \simeq -0.0116$ | m, , m, | | 11 |
| Painted emittance (95 %, normalized) | $16\pi$ | mm mrad | both planes | 11 |
| Painted emittance (95 %, unnormalized) | 10.259 | $\pi$ mm mrad | at 800 MeV | 11 |
| Linac emittance | 0.3 (normalized rms), 0.19236 (unnormalized rms), 1.1541 (95 %) | $\pi$ mm mrad | | 11 |
| L11 straight lengthening | +1 | m | | 9 |
| Adjacent CFM shortening | ~0.75 | m | "Reduce GM length by ~0.75 m" | 9 |
| New injection straight flange to flange | 6.82 | m | | 10 |
| ORBUMP vertical bump | 97 | mm | + 16 mm V painting = 113 mm | 8, 10 |
| Horizontal painting amplitude at foil | 6 | mm | | 8, 18 |
| Vertical painting amplitude | 16 | mm | | 8, 10, 18 |
| Elevations | H- in BTL 221.641, injection 221.544, painting 221.528, proton closed orbit 221.431 | m | | 10 |
| Foil waste beam (H- missing foil) | typical 1 to 2 % of 17 kW, 170 to 350 W | | in cropped-out part of image, see p. 9 | 9 |
| Painting time | about 0.55 | ms | waveform end point (read from figure, approx.) | 16 |
| Painting magnet design integrated field | 0.0046 | T m | with ~20 % overhead, all magnets | 18 |
| Painting magnet max kicks | H 0.389, V 0.781 | mrad | HPMS10, VPML10 | 18 |
| Universal painting magnet gap | 70 | mm | | 20 |
| ORBUMP power supply | 20 kA, 600 us pulse, 20 Hz, 10 cells | | | 26 |
| BTL matching quads, correctors | 8 quads, 6 dipole correctors | | end of BTL | 14 |

Note (not in source): at 800 MeV kinetic energy, $p = 1.4633$ GeV/c,
$\beta\gamma = 1.5596$, $B\rho = 4.881$ T m. Then $16/1.5596 = 10.259$, which
reproduces the unnormalized 95 % emittance on p. 11, and the kick angles on
p. 18 times $B\rho$ reproduce the integrated fields (for example
$0.781 \times 10^{-3} \times 4.881 = 0.00381$ T m).

## Content

### Slide 1: title (p. 1)

"AccU: Booster- Lattice Design and Painting", David Johnson, Machine Advisory
Committee Review, October 29-31, 2024 (p. 1).

### Slide 2: System Leadership (p. 2)

Biographical slide. David Johnson: Sr. Engineering Physicist, Proton Source;
Deputy L3 Manager Booster Upgrade. Experience listed: Linac Laser Notcher;
proton and pbar injection systems for Main Injector and Recycler; extraction
systems for MI (fast and slow spill), Recycler and NuMI; transport lines
between MI, Recycler, Tevatron and SY; Recycler lattice including injection
and extraction; paper designs of an SSC MEB to HEB transfer line, 8 GeV H-
injection from a Proton Driver into MI/Recycler, 3 and 8 GeV H- transport for
Project X; direct Recycler injection from Booster for NOvA. 45 years in the
Accelerator Division (p. 2). No technical content.

### Slide 3: Today's Topics (p. 3)

Booster layout / injection lattice; BTL to Booster lattice matching; phase
space painting injection; magnet status: ORBUMP magnet system, ORBUMP power
supply, combined function magnets (CFM) (p. 3).

### Slide 4: section title "Booster Layout" (p. 4)

### Slide 5: Booster Layout (p. 5)

Three pictures:

1. Plan view of the Booster ring (drawing with a north arrow pointing to the
   right of the page). Text in the center: "24periods (L=19.8m) S=474.2m".
   Periods labeled PERIOD 1 to PERIOD 24 clockwise from the top: P1 at the
   top, P6/P7 on the left, P12/P13 at the bottom, P18/P19 on the right. The
   LINAC enters at the top right (near P24/P1), MI-8 leaves at the upper left
   (near P3/P4), TeV line at the bottom right (p. 5). Device labels on the
   drawing (positions read from figure, approx.):

   | label | location |
   |---|---|
   | MP02 | P3 (pointer) |
   | Collimators | three pointers, P5 to P7 |
   | Notch Absorber | P12/P13 |
   | RF1 RF2 | P14 |
   | RF3 RF4 | P15 |
   | RF5 RF6 | P16 |
   | RF7 RF8 | P17 |
   | RF19, new RF20 | P18 |
   | RF17 RF18 | P19 |
   | future RF22, future RF21 | P20 |
   | RF9 RF10 | P21 |
   | RF11 RF12 | P22 |
   | RF13 RF14 | P23 |
   | RF15 RF16 | P24 |

   Overlays added on the slide (red labels): "Current 400 MeV injection"
   with a "*" and a red line at the top, at P1/P24 where the LINAC line
   joins; "Extraction" under MP02 at P3; "Future 800 MeV injection" with a
   red oval at P10/P11 and a red line from "PIP-II BTL" at the lower left;
   a red box around the "PERIOD 11" label; "Notch kickers + 1 extraction
   kicker" with a dashed arrow to about P12; "New 2SC" next to P8 (the
   abbreviation is not explained) (p. 5).

2. Photo of the Booster tunnel looking along the L11 straight (label "L11
   straight"): magnets and vacuum components on orange stands along the left
   (inner) wall, an aisle on the right, cable trays and pipes on the ceiling
   (p. 5). No dimensions.

3. Drawing of one half-cell group: F-MAGNET, D-MAGNET, "LONG SECTION 6.0m",
   D-MAGNET, F-MAGNET, "1.2m SHORT SECTION". The magnets sit on girders with
   their power/coil boxes; red dots mark the gap between the F and D magnets
   and the start of the long section (p. 5).

Note (not in source): 474.2/24 = 19.758 m per period. The drawing's 6.0 m
and 1.2 m straights differ from the 5.68 m and 0.88 m on p. 8; the source
does not say how they are measured (the p. 8 values may be flange-to-flange
free space).

### Slide 6: Booster MADX Lattice description (p. 6)

- The MAD-X file is used in PyORBIT and Synergia (J.-F. Ostiguy, Eric Stern)
  for multiturn simulations of phase space painting, large angle scattering,
  acceleration, transition, gamma-t simulations, etc. The injection lattice
  has not functionally changed (p. 6).
- The MAD-X description is being updated: remove obsolete components, verify
  component placement, define elements by flange-to-flange lengths (p. 6).
- Component description for post-processing: 3D model "types" each with an
  insertion point, to generate a 3D CAD model in Fermilab site coordinates
  (models by ADMS Drafting); the MAD-X survey file is post-processed into a
  site-survey-coordinate beam sheet (p. 6).

### Slide 7: section title "Booster Injection Lattice & BTL matching" (p. 7)

### Slide 8: Booster RCS Lattice with New PIP-II Injection Insert (p. 8)

Text (p. 8), "Booster Lattice":

- D-F-O-F-D-OO-D-F-O lattice, circumference 474 m.
- Symmetric straights: short "O" 0.88 m and long "OO" 5.68 m.
- New injection insert.
- $\beta_x \sim 6.3$ m and $\beta_y \sim 19$ m with $D_x \sim 2.2$ m at the
  injection foil.
- Base tunes $Q_x \sim 6.78$ and $Q_y \sim 6.81$.

"Current Booster -> PIP-II": injection energy 400 MeV to 800 MeV; resonant
rep rate 15 Hz to 20 Hz; injected beam power 4.5 kW to 17 kW; PIP-II requires
a waste beam absorber (must be in the ring) (p. 8).

Slide overlay text: "PIP-II injection lattice implemented in PyORBIT by
Francois Ostiguy & SYNERGY by Eric Stern" (p. 8).

Figure, left (p. 8): MAD-X plot "7:Booster, MAD-X 5.02.00 29/05/19", whole
ring, $s$ = 0 to 474 m (axis to 500). Left axis $\beta_{x,y}$ [m] 0 to 40;
right axis x,y [m] 0 to 0.12. Element bar on top, with the injection region
circled at about $s$ = 55 to 80 m. Curves (read from figure, approx.):
$\beta_x$ (black) 24 regular maxima of about 33 to 34.5 m and minima about 6
m; $\beta_y$ (red) flat-topped maxima about 20 to 20.5 m and minima about 5.2
m; vertical orbit $y$ (blue) a single bump peaking at about 0.107 m at
$s \approx 70$ m, zero elsewhere; horizontal orbit $x$ (green) a small bump
with two peaks of about 0.0075 m at $s \approx 60$ and 77 m and about 0.006 m
between, zero elsewhere.

Figure, right (p. 8): zoom "7B:Booster, MAD-X 5.02.00 29/05/19", $s$ = 40 to
100 m, element bar labeled "Injection Insert" with straights L10, S11, L11,
S12, L12 and magnets F D (L10) D F F D (L11) D F F D (L12) D F F; "Notch
kickers + extraction kickers" points to L12. Same axes. Values (read from
figure, approx.): $\beta_x$ 34 at $s$ = 40, minimum about 6.3 at 52 (L10),
maximum 33 at 60 (S11), minimum about 6.3 at 69 (L11 center), maximum 33 at
79 (S12), minimum about 6.3 at 89 (L12), 34 at 99. $\beta_y$ about 20 flat
at 46 to 55, minimum about 5.3 at 60, about 19 to 19.5 flat across L11 (64
to 74), minimum 5.3 at 79, about 20 at 83 to 92. Blue (ORBUMP) bump rises
from $s \approx 59$ to a peak of about 0.107 m at 69 and returns to zero at
about 79; annotation "ORBUMP". Green (labeled x; an overlay box on the slide
labels it "H paint", and an arrow in the image labels it "V. paint") two
peaks about 0.0075 m at 60 and 76, about 0.006 m in between. Captions:
"ORBUMP (97mm) + Vertical Painting (16mm)" (the "(16mm)" is an overlay on
the slide) and "Horizontal Painting (6mm)" (p. 8).

Note (not in source): the left plot's legend labels the blue curve $y$, so
the 97 mm ORBUMP bump is vertical, as p. 9 and p. 10 also state. The peak
of about 0.107 to 0.11 m read from the plot is close to 97 + 16 = 113 mm.

### Slide 9: 800 MeV Booster Injection System (p. 9)

Slide text, "Key Features" (p. 9):

- Injection L11 straight increases by 1 m.
- Reduce adjacent CFMs to L11 by 3/4 m.
- Dedicated injection absorber in RING.
- Dedicated phase space painting magnets outside the injection straight.
- Foil heating not an issue.
- Lattice distortion due to the ORBUMP dipole negligible.
- Small orbit x-y coupling only during injection, due to the off-axis orbit
  through the CFM.
- Excited states of H0 not an issue.
- Lorentz stripping in ORBUMP not an issue.
- Largest loss mechanisms in L11: H- missing the foil; large angle
  scattering.

Caption under the figure: "Booster L11 straight -> PIP-II Injection
Straight" (p. 9).

The embedded picture is cropped on the slide; its cropped-out right part
holds an older version of the key features list with extra items: "Straight
increased by 1 meter"; "Reduce GM length by ~0.75 m"; "Vertical Injection:
elevation of inj beam at foil -> dy(ORBUMP); elevation of closed orbit ->
dy(ORBUMP)+dy(V paint)"; "Maintain Corrector & sector vacuum"; "Largest loss
mechanism H- missing the foil -> into absorber, typical 1-2% of 17 kW ->
170-350W!"; "Next largest loss mechanism: large angle scattering on foil
(function of linac beam centroid on foil)" (p. 9, image content not visible
in the slide view).

Figure (p. 9): MAD-X envelope plot (title partly hidden: "14:Booster 6 ...
envelope at ... MeV ... MAD-X 5.0x ... 24.28"), horizontal axis $s$ (m) from
5.0 to 14.0 with ticks every 1.8 m (6.8, 8.6, 10.4, 12.2, partly covered);
vertical axis -50 to 250, units not printed (curves labeled envyp, envym and
a green center curve; my reading: vertical envelope upper, lower and center
in mm). Cartoon overlays: a "Gradient Magnet" (overlay "CFM") at each end, four
orange "ORBUMP" boxes, the foil, an "ABSORBER" with a "detector" strip, and a
"corrector". H- (blue arrow) arrives at about 195 on the vertical scale,
is bent down to the foil, "ORBUMP OFF" path dashed straight through; after the
foil, unstripped H- is bent up into the absorber, H0 goes straight into the
absorber, H+ (protons) follows the closed orbit back to about 10 (p. 9).

Values (read from figure, approx.): green center curve about 9 at both ends,
rising from $s \approx 6.8$ m to a plateau of about 100 at $s \approx 9.0$ to
9.8 m and back to about 9 at $s \approx 12.2$ m; black (upper) about 26 at
the ends and 117 on the plateau; red (lower) about -7 at the ends and 83 on
the plateau. Element positions on the cartoon (read from figure, approx.,
scaled with the $s$ axis): ORBUMP 1 at 6.6 to 7.2 m, ORBUMP 2 at 8.5 to 9.1
m, foil at 9.25 m, ORBUMP 3 at 9.6 to 10.2 m, ORBUMP 4 at 11.5 to 12.1 m,
absorber at 12.25 to 12.8 m, corrector at 13.0 to 13.25 m, gradient magnets
ending at about 6.4 m and starting at about 13.35 m. The boxes are cartoons
placed over the plot, so these positions are only indicative.

### Slide 10: Vacuum Layout and Elevation View of BTL and Booster ORBITS (p. 10)

Upper drawing (schematic plan of the injection straight, not to scale), in
order along the beam (p. 10):

| element | label / dimension printed |
|---|---|
| GMF (gradient magnet F) | "~ 2.9m" |
| corrector (small blue block) | |
| GMDS | "~ 2.1m"; "New CFM girder" spans GMF and GMDS |
| ion pump IP under the GMF-GMDS gap | 600 liter |
| BTL enters (green line) above the ring orbit (red) | "BTL" |
| gap, circled red | "~ 1m" |
| OB 1 | |
| spool | IP ~600 liter |
| OB 2 | |
| foil | IP 600 liter |
| OB 3 | |
| spool | IP ~600 liter |
| OB 4 | circled red at the downstream end |
| ABS (absorber) | |
| BMA (yellow, corrector package) | |
| GMDS | |
| IP | 600 liter; "New CFM girder" spans GMDS and GMF |
| GMF | |

"New Injection girder" spans OB 1 to OB 4. "New SS Length (f-f) 6.82m"
spans from the end of the upstream GMDS to after the BMA (p. 10). Green line:
H- path (BTL), bent at OB 1 down to the foil and at OB 4 up to the absorber;
blue: H0 to the absorber; red: proton closed orbit, bumped up by OB 1/OB 2 to
the foil and back by OB 3/OB 4; black dashed: unbumped closed orbit.

Lower drawing, elevation view (p. 10). Elevations and offsets printed:

| level | elevation | offset printed |
|---|---|---|
| H- in the BTL (after the "BTL dog-leg") | 221.641 m | $\delta$ = -97 mm to the injection elevation |
| injection elevation (foil) | 221.544 m | |
| painting level (closed orbit at end of painting) | 221.528 m | $\delta$ = +16 mm "painting" |
| proton (unbumped closed orbit) | 221.431 m | $\delta$ = +97 mm to 221.528; $\delta$ = +113 mm to 221.544 |

The H- (green) runs at 221.641 m, is bent down after OB 1 to the injection
elevation at the foil, and (if unstripped) bent up to the absorber. H0 (blue)
goes straight from the foil to the absorber. The proton orbit (red) is bumped
from 221.431 m to the 221.528 to 221.544 m band (yellow: painting range) and
returns to 221.431 m, passing through an opening in the absorber block (p. 10).
A small overlay arrow (pink) marks the painting offset at the foil.

Note (not in source): differences check: 221.641 - 221.544 = 0.097 m;
221.544 - 221.528 = 0.016 m; 221.528 - 221.431 = 0.097 m; 221.544 - 221.431
= 0.113 m. The H- in the BTL runs 210 mm above the unbumped ring orbit.

Note (not in source): the new straight (6.82 m) is 1.14 m longer than the
5.68 m long straight of p. 8, consistent with "increases by 1 m" (p. 9).

### Slide 11: Matching Linac Beam into Booster [1] (p. 11)

Text (p. 11):

- PIP-II has adopted anti-correlated phase space painting (Valery Lebedev).
- The anti-correlated process uses sine and cosine functions; the
  horizontal phase is painted from the outside of the ring phase space and
  the vertical from the inside out.
- The linac beam is fixed in position and angle on the foil during the
  injection process.
- "Want to paint a 95% transverse emittance $\epsilon_{x,y} = 16\pi$
  mm-mrad" (p. 11).

Matching criterion (image of text, p. 11): "Desired Linac phase space for
injection to minimize parasitic hits on the injection is given by
$$\frac{\beta_L}{\beta_B} \ge \left(\frac{\epsilon_L}{\epsilon_B}\right)^{1/3}$$
ensures the injected beam has the correct aspect ratio. The smaller the
ratio the lower the number of parasitic hits. Use un-normalized 95%
emittance." Here $\beta_L$, $\epsilon_L$ are the linac beta function and
emittance at the foil, $\beta_B$, $\epsilon_B$ those of the Booster
(painted) beam.

Cartoon (p. 11): three yellow Booster phase-space ellipses A, B, C with a red
linac ellipse at the right edge: A, linac ellipse long and flat (too small
$\beta_L$); B, linac ellipse tall and narrow (too large); C, linac ellipse of
similar aspect to the Booster ellipse, labeled "Matched".

Image of text (p. 11): "$\epsilon_{i,x,y} \simeq 6 \times 0.25\, \beta\gamma\,
\pi$ mm-mrad." (cut from a paper; the start of the sentence is cut off).

Booster lattice functions at foil (p. 11):
$\beta_x = 6.17$ m, $\alpha_x = -0.09$, $\beta_y = 20.3$ m,
$\alpha_y = -0.022$.

Linac lattice functions on foil (p. 11):
$$\beta_{i,x} = \left(\frac{\epsilon_{i,x}}{\epsilon_x}\right)^{1/3}\beta_x \simeq 3.24\ \mathrm{m},\quad
\alpha_{i,x} = \left(\frac{\epsilon_{i,x}}{\epsilon_x}\right)^{1/3}\alpha_x \simeq -0.0474,$$
$$\beta_{i,y} = \left(\frac{\epsilon_{i,y}}{\epsilon_y}\right)^{1/3}\beta_y \simeq 10.7\ \mathrm{m},\quad
\alpha_{i,y} = \left(\frac{\epsilon_{i,y}}{\epsilon_y}\right)^{1/3}\alpha_y \simeq -0.0116.$$
$\epsilon_{i}$: injected (linac) emittance, $\epsilon_{x,y}$: painted
Booster emittance.

Note (not in source): $3.24/6.17 = 0.525$, so these values use
$(\epsilon_i/\epsilon)^{1/3} = 0.525$, i.e. $\epsilon_i/\epsilon = 0.145$;
with $\epsilon = 10.259$ this is $\epsilon_i \approx 1.49 \approx 6 \times
0.25$ $\pi$ mm mrad. All four values are the Booster values times 0.525.

Figure (p. 11), two MATLAB plots "Horizontal Booster & Linac Phase Space
Ellipse" and "Vertical Booster & Linac Phase Space Ellipse", axes x [mm] or
y [mm] -20 to 20 and Theta(x), Theta(y) -2.5e-3 to 2.5e-3 (rad, unit not
printed); overlay caption "Start of painting". Printed values:

| quantity | horizontal | vertical |
|---|---|---|
| $\epsilon_n^{95}$(B) | 16 $\pi$ mm mr | 16 $\pi$ mm mr |
| $\epsilon^{95}$(B) | 10.259 $\pi$ mm mr | 10.259 $\pi$ mm mr |
| $\epsilon_n$(L) | 0.3 $\pi$ mm mr | 0.3 $\pi$ mm mr |
| $\epsilon$(L) | 0.19236 $\pi$ mm mr | 0.19236 $\pi$ mm mr |
| $\epsilon^{95}$(L) | 1.1541 $\pi$ mm mr | 1.1541 $\pi$ mm mr |
| $\beta$(B) | 6.17 | 20.03 |
| $\alpha$(B) | -0.095 | -0.028 |
| $\beta$(L) | 3.0003 | 9.7401 |
| $\alpha$(L) | -0.046196 | -0.013616 |
| ratio betax$^{1/3}$ | 0.48627 | 0.48627 |
| linac offset x(L)$_{off}$ | 6.0615 (mm) | 10.9767 (mm) |

(The vertical panel labels its quantities $\beta_x$, $\alpha_x$ and "ratio
betax", as printed.) Ellipses (read from figure, approx.): horizontal Booster
ellipse x from -7.9 to 8.0 mm, angle $\pm 1.3\times10^{-3}$; linac ellipse
centered at 6.06 mm, x from 4.2 to 8.0 mm, angle $\pm 0.62\times10^{-3}$,
touching the Booster ellipse on its outer edge. Vertical Booster ellipse y
from -14.3 to 14.3 mm, angle $\pm 0.72\times10^{-3}$; linac ellipse centered at
11.0 mm, y from 7.8 to 14.2 mm, angle $\pm 0.35\times10^{-3}$, touching the
outer edge.

Note (not in source): the plot uses a second set of linac values:
$\epsilon^{95}(L) = 6 \times 0.19236 = 1.1541$, $(1.1541/10.259)^{1/3} =
0.483$, while the printed ratio $0.48627 = 3.0003/6.17$. The specified
values in the equations (3.24 m, 10.7 m) correspond to a larger linac
emittance (about 1.49). The source does not reconcile the two sets.

Reference [1]: J.-F. Ostiguy, "Beam Parameters & Transverse Phase Space
Painting", PIP-II doc DB 7970 (p. 11).

### Slide 12: BTL Matching into Booster (p. 12)

Left (p. 12): CAD plan view of the end of the BTL and the Booster tunnel
(magenta floor, orange walls) with labels "Injection Absorber", "Foil
Changer", "ORBUMP injection insert", "CHUTE"; the BTL (dark line) comes in
at a shallow angle from a side enclosure at the lower right and merges with
the ring at the injection insert; ovals mark BTL quadrupole groups. No
dimensions.

Right (p. 12): MAD-X plot of the end of the BTL ("x86_64 GNU/Linux version
8.21/0, 01/09/20"), $s$ = 0 to about 28.2 m, axis "$\beta$ (m), D (m)" from
-5 to 60; legend $\beta_x$, $\beta_y$, $D_x$, $D_y$; "$\delta_E/p_0c = 0$".
Element bar (positions read from figure, approx.): QB1 at 0.2 m, QB2 at 0.7
m ("End of line"), Chute 0.9 to 10.8 m, QB3 about 11.4 to 12.1 m, QB4 about
12.5 to 12.9 m, BVUP 13.1 to 15.0 m, BVDN 15.9 to 17.9 m, QB6 (two labels)
18.0 to 19.4 m, ORBUMP two boxes at about 25.7 to 26.5 and 27.5 to 28.1 m,
Stripping Foil at the end. Annotation "$\sigma_x$ = 2.97 mm" in the high-beta
region.

Curves (read from figure, approx.): solid curve 13 at $s$ = 0, small peak
13.8 at 0.3, minimum 11.7 at 0.8, rising to 32 at 11.8, jumping to 55 at
12.5, flat at 55 to 54 until 18.1, falling to 30 at 19 and to about 3.3 at
the foil (28.2 m). Dashed curve 6.3 at 0, 7 at 0.8, minimum 5.7 at 3 to 4,
rising to 18 at 11.7, dropping to 11.5 at 12.5, about 11 flat to 18,
peaking at 18.3 at 19, falling to about 10 at the foil. Dotted (dispersion)
curve at about 0 over the whole length. A red oval on the slide marks the
end values at the foil; blue ovals on the CAD view mark four BTL quadrupole
groups.

Note (not in source): the end values (about 3.3 and 10) match the
specified $\beta_{i,x} = 3.24$ m and $\beta_{i,y} = 10.7$ m of p. 11, so I
identify the solid curve as $\beta_x$ and the dashed one as $\beta_y$. The
plot shows $D \approx 0$ at the foil of the BTL while the ring has
$D_x \approx 2.2$ m there (p. 8); the source does not discuss dispersion
matching.

### Slide 13: CAD Model of Injection Straight (p. 13)

Elevation view of the injection girder in the tunnel. Labels: "ORBUMP
magnets x4", "Girder", "600 l/s Ion pumps" (three under the girder, under
spools and foil), "Foil Changer" (above the center, between ORBUMP 2 and 3),
"Spool pieces" (two, between ORBUMP 1-2 and 3-4), "3-plate distribution
stripline" (on a rack above the magnets), "Injection Absorber" (tall block
on its own stand downstream), "BMA corrector, sector vacuum valve, pump out
port" (downstream of the absorber) (p. 13). No dimensions printed.

### Slide 14: Mini-Summary (p. 14)

- The Booster injection lattice is stable and used by PyORBIT and Synergia
  for tracking studies; lattice clean-up in process.
- The design linac lattice functions at the injection foil are specified by
  matching the curvature of the linac phase space at the foil to the
  curvature of the circulating Booster phase space [1].
- The end of the BTL at the foil has been matched to the specified values.
- Eight quads at the end of the BTL independently adjust the injected H and V
  Twiss functions at the foil.
- Six dipole correctors at the end of the BTL independently adjust the H and
  V beam position on the foil (p. 14).

### Slide 15: section title "Phase Space painting" (p. 15)

### Slide 16: Phase Space Painting Waveforms (p. 16)

Text: phase space painting (proposed and developed by Valeri Lebedev) has
been stable and discussed at previous P2MACs. A complete description of the
PIP-II painting options with magnet requirements is in PIP-II doc DB
7900-v1, J.-F. Ostiguy, D.E. Johnson (p. 16).

Figure 1 (p. 16): "H and V Painting Trajectory, Anti-correlated sinusoidal
Paintin Function" (as printed). Horizontal axis "Horizontal closed orbit
[mm]" from +1 to -7; vertical axis "Booster Vertical closed orbit [mm]" 96 to
114. The closed orbit starts at "Start Injection" (x = -6.1, y = 113), moves
along a curve through (-5, 106.7), (-4, 104.7), (-3, 103.4), (-2, 102.6), (-1,
102.15) to "End Injection" at (0, 102), then drops vertically to "Remove from
foil" at (0, 97) (read from figure, approx.).

Figure 2 (p. 16): "S10 Hor Painting", legend "S10 Hor Integrated Field
[G-m]", formula $\cos[\frac{\pi}{2}(1-2\varepsilon)\tau]$. Axes: time during
painting [sec] 0 to 6e-4; integrated field [Gauss-m] 0 to 20. Values (read
from figure, approx.): 18.3 at t = 0, 17.6 at 1e-4, 15.5 at 2e-4, 12.2 at
3e-4, 7.7 at 4e-4, 2.7 at 5e-4, 0 at 5.5e-4 s.

Figure 3 (p. 16): "L10 Ver Painting", legend "S10 Vertical Integrated Field
[G-m]", formula $1-\sin[\frac{\pi}{2}(1-2\varepsilon)\tau]$. Axes as above,
field 0 to 40 G-m. Values (read from figure, approx.): 37.8 at t = 0, 27.4 at
1e-4, 17.6 at 2e-4, 9.4 at 3e-4, 3.5 at 4e-4, 0.4 at 5e-4, 0 at 5.5e-4 s.

$\varepsilon$ and $\tau$ are not defined on the slide. Note (not in source):
$\tau$ is presumably time normalized to the painting time and $\varepsilon$ a
small parameter; 18.3 G m = 0.00183 T m and 37.8 G m = 0.00378 T m are close
to the HPMS10 and VPML10 values on p. 18 (0.00189 and 0.0038 T m). The
vertical span 113 to 102 mm on figure 1 is 11 mm, against the 16 mm quoted on
p. 8 and p. 10; the source does not explain the difference.

### Slide 17: Limited space for painting magnets (p. 17)

Five pictures (p. 17):

1. Photo labeled "L09, L10, L11": a straight with a yellow corrector package
   (BMA) and vacuum hardware between the gradient magnets on their orange
   stands; little free beam pipe.
2. Photo labeled "L12": similar, yellow corrector package with cables and
   pipes, no free space.
3. Photo labeled "PMG11U": a short gap between two gradient magnets (labels
   "10_3D" and "10_4U" on the magnets) with a pump tee and a short beam pipe;
   "Painting magnet Installed here" with an arrow to the short pipe.
4. CAD view: "Region where painting magnet to be installed. Size approx. +/-
   6" H & V and ~9.8" longitudinal", a blue pipe part F10215786 next to the
   yellow BMA on stand F00394633 over the Booster girder F09010466.
5. Drawing of a bellows and BPM assembly: "Bellows ID 4.5"", "BPM ID 4.5"".

Note (not in source): 6 in = 152 mm, 9.8 in = 249 mm, 4.5 in = 114 mm.

### Slide 18: Optimized Painting Magnet Location (p. 18)

Text, "Results of Optimization" (p. 18): reduced peak field; only one magnet
per location; universal design for all magnets; minimizes power supply
requirements; design integrated field for all magnets 0.0046 T m (with ~20 %
overhead).

Figure, horizontal (p. 18): MAD-X plot "4I: 5mm Hor Injection insert, MAD-X
5.05.02 29/08/24", $s$ = 150 to 260 m; left axis $\beta_x$, $\beta_y$ (m) 0
to 40; right axis y, x (m) -0.03 to 0.03. Blue triangles mark PM09, PM10,
HS11, HS12 at about $s$ = 178.6, 196.5, 216.3 and 236.6 m (read from figure,
approx.), each at a $\beta_x$ maximum. $\beta_x$ maxima 33.5 to 34.3 m,
minima about 6.1 m; $\beta_y$ maxima about 20.5 m, minima about 5.2 m;
L11 center at about $s$ = 207 m with $\beta_y \approx 19$. Horizontal orbit
x (blue) starts at about $s$ = 178, rises to 0.0095 m at $s \approx 198$,
plateau 0.006 m from 202 to 212, second peak 0.0095 m at 217, back to 0 at
about 234 (read from figure, approx.). y (green) zero.

Figure, vertical (p. 18): "4I: 5mm Hor Injection insert, MAD-X 5.05.02
28/08/24", $s$ = 180 to 240 m, right axis x, y (m) -0.020 to 0.020. Labels
"Long 10", "Long 11", "Long 12" and VPML10, VPMG11U, VPMG11D, VPML12, with
blue triangles on the element bar at about $s$ = 188.9 (L10 center), 201.4
and 213.1 (the two ends of L11) and 227.2 m (L12 center) (read from
figure, approx.). Vertical orbit y (blue) 0 until $s \approx 188$,
rising to 0.016 m flat from 204 to 211, back to 0 at about 227. $\beta_x$
maxima 33.3 m at 197 and 217, 34.3 at 237, minima about 6.1 at 188, 208, 227;
$\beta_y$ about 20 to 20.6 in L10 and L12, about 19 in L11, minima 5.2 at
197 and 217.

Tables (p. 18). Horizontal painting magnets (short straights):

| quantity | HPMS09 | HPMS10 | HPMS11 | HPMS12 |
|---|---|---|---|---|
| betax (m) | 35 | 32.4 | 34 | 33.6 |
| betay (m) | 5.15 | 5.25 | 5.25 | 5.2 |
| sigx [mm] | 7.76 | 7.47 | 7.65 | 7.60 |
| sigy [mm] | 2.97 | 3.00 | 3.00 | 2.98 |
| 3 sigma_x (mm) | 23.27 | 22.40 | 22.94 | 22.81 |
| 3 sigma_y (mm) | 8.90 | 8.99 | 8.99 | 8.94 |
| 10 sigma_x (mm) | 77.58 | 74.66 | 76.47 | 76.02 |
| 10 sigma_y (mm) | 29.67 | 29.96 | 29.96 | 29.81 |
| kick angle [mrad] | 0.268 | 0.389 | 0.385 | 0.275 |
| integrated B field [T m] | 0.00131 | 0.00189 | 0.00186 | 0.00134 |

Vertical painting magnets (long straights):

| quantity | VPML10 | VPMG11U | VPMG11D | VPML12 |
|---|---|---|---|---|
| betax (m) | 6.1 | 16.8 | 17.5 | 6 |
| betay (m) | 20 | 13.1 | 12.6 | 20 |
| sigx [mm] | 3.23 | 5.36 | 5.47 | 3.20 |
| sigy [mm] | 5.85 | 4.73 | 4.64 | 5.85 |
| 3 sigma_x (mm) | 9.69 | 16.08 | 16.41 | 9.61 |
| 3 sigma_y (mm) | 17.54 | 14.20 | 13.92 | 17.54 |
| 10 sigma_x (mm) | 32.29 | 53.59 | 54.69 | 32.03 |
| 10 sigma_y (mm) | 58.47 | 47.32 | 46.41 | 58.47 |
| kick angle [mrad] | 0.781 | 0.191 | 0.226 | 0.778 |
| integrated B field [T m] | 0.0038 | 0.0009 | 0.0011 | 0.0038 |

Rectangles on the slide highlight the betax row and the 10 sigma_x row
(horizontal table) and the betay row and 10 sigma_y row (vertical table).

Note (not in source): $\sigma^2/\beta = 7.76^2/35 = 1.72$ and $2.97^2/5.15 =
1.71$ mm mrad, so the sigmas use an rms unnormalized emittance of about 1.71
$\pi$ mm mrad, which is $16/(6 \times 1.5596)$, the painted 95 % emittance
divided by 6. VPMG11U and VPMG11D sit at the two ends of L11, outside the
ORBUMP region, where $\beta_x \approx 17$ m and $\beta_y \approx 13$ m (my
reading of the names, positions and table values).

### Slide 19: Eddy current from dB/dt -> Requires ceramic beam pipe (p. 19)

Credit: Vladimir Kashikhin (p. 19).

Figure 1 (p. 19), caption "Field penetration phase shift & amplitude
shielding": INT(By*dz) [T m], 0 to 0.005, versus time [ms], 0 to 1.4. "3D No
Pipe" (orange): rises from 0 at t = 0 to a peak of 0.0043 at t = 0.6 ms,
falls to 0 at 1.2 ms. "3D Inconel 1mm" (blue): peak 0.0041 at 0.62 ms, 0.0005
at 1.2 ms (read from figure, approx.).

Figure 2 (p. 19), Inconel pipe: homogeneity [%] (-15 to 15) versus x [m]
(-0.04 to 0.04) for times 0.1, 0.2, 0.3, 0.6, 0.7, 0.8, 0.9, 1 ms. At 0.1 ms
the field error runs from about +12.5 % at x = -0.03 m to -11.5 % at +0.03
m; the slope decreases with time; at 1 ms it is reversed, about -5 % at
-0.03 m to +2.5 % at +0.03 m (read from figure, approx.). Caption: "Besides
Inconel pipe produces large field distortions +/-10%".

Figure 3 (p. 19), no pipe: homogeneity [%] (-6 to 4) versus x [m], same
times; all curves nearly identical, from about +2.8 % at x = -0.03 m to
about -4.3 % at +0.03 m (read from figure, approx.). Caption: "Without pipe
<1%. The 3% gradient is from the parallel gap and will be compensated by pole
profile 3% angular tilt".

Figure 4 (p. 19), C-magnet cross section (dimensions printed): beam pipe OD
= 0.127 m; 5.5 mm clearance from pipe to pole edge; gap G = 0.138 m; total
width W = +/- 180 = 0.360 m; height above the beam axis H+ = +0.270 m,
below H- = -0.14 m; coil on the back leg at the top with a connector block.

Figure 5 (p. 19): 3D OPERA model of the C-magnet with surface flux density
contours (scale 2.37e-5 to 5.02e-1 T), caption "Iron flux density at 0.6
ms. Int(By*dz)=0.00477 T-m".

Figure 6 (p. 19): $B_y$ [T] along the axis versus position (axis labeled
"X, m", -0.4 to 0.4; my reading: longitudinal), peak 0.018 T at 0, 0.010 at
about ±0.08 m, 0.005 at about ±0.15 m, about 0.0017 at ±0.3 m (read from
figure, approx.); overlay "steel" marking the iron, about ±0.05 m. Caption:
"INT(By*dz) = 0.0044 T-m for z=+/-0.3 m, but the peak field is 0.018 T".
Text: "Magnet length =.1016 m, Gap 0.138m".

Bottom line (p. 19): "Initial Int Bx 0.0179 T-m [450A/1.1 kV] -> shift from
short to long straight Int Bx 0.0038 T-m [112A/250V] -> reduce gap x 2
[66A/120V]". The current/voltage labels sit under each stage.

Note (not in source): 0.0044/0.018 = 0.24 m effective length for a 0.1016 m
iron length with a 0.138 m gap. 0.1016 m = 4.0 in.

### Slide 20: Universal Painting magnet with 70 mm gap (Horizontal Orientation) (p. 20)

Figure (p. 20), credit Vladimir Kashikhin: 3D model of the C-magnet:
"ARNON5 Laminated Core", "Solid Cu conductor coil", "Cu Septum plate" on the
open side. Dimensions printed (units not printed; my reading: mm, from the
70 mm gap in the title): gap 70; core height 170; depth along the beam 100;
overall width 260, split 90 + 90 + 70 (a "0" marks the beam axis between
the second 90 and the 70).

Figure (p. 20): drawing of the "Spool piece in short straight for current
Booster correctors" (inches): overall length 11.00; sections (2.47), 7.26,
(1.12); flange (ø11.78); tube (ø6.61) and (ø6.00); parts 1 to 4. Overlays:
"Ceramic beam tube", "184.4 mm" on the 7.26 in section; a rectangular
ceramic tube outline (red, with cross-hatched wall) drawn inside the round
tube on the end view. The rectangle is not dimensioned.

Figure (p. 20): oscilloscope trace (Teledyne LeCroy, credit Ty Omark),
"Validation of power supply: use AWG to replicate vertical waveform; yellow
AWG output; green power supply output; pink tracking error ~2%". Readouts:
max(C1) = 92.0 A, max(C2) = 2.73 A, max(C4) = 92.0 A, max(C3) = 353 V, min(C3)
= -367 V; C1 and C4 20.0 A/div, C2 2.00 A/div, C3 200 V/div; timebase 200
us/div. The current pulse rises for about 0.6 ms to 92 A and falls to zero
in about 0.55 ms (read from figure, approx.).

Note (not in source): 7.26 in = 184.4 mm. Peak tracking error 2.73 A of 92 A
is 3 %; the slide says ~2 %.

### Slide 21: Summary & Path Forward for Painting Magnet (p. 21)

A single universal magnet for both H and V painting; one magnet at each
lattice location; eddy-current impact evaluated with reduced fields and
various beam pipe materials; a single rectangular ceramic beam pipe chosen;
power supply validated against the specification; workable solution to move
to PDR and final design (p. 21).

### Slide 22: section title "Component Status" (p. 22)

### Slide 23: Technical Progress: Combined Function Magnets, Magnetic Model (p. 23)

- 2D field maps of the standard "D", the short "D" and the wide "gap" magnet
  (not wide aperture).
- 3D OPERA models of all three CFM "D" types; TRS updated and PDR completed.
- Impact of random field errors of the two new "D" magnets determined for
  50- and 100-unit errors; all can be compensated with Booster correctors.
- Magnetic design transferred to another APSTD senior magnet design engineer
  (p. 23).

### Slide 24: Technical Progress: CFM Physical (p. 24)

- Detailed 3D model of the standard "D" CFM created from the 1970 assembly
  drawings, together with the Opera 3D magnetic model.
- NX model being parameterized for the short and wide-gap designs.
- Detailed 3D model of the short "BGDS" CFM for PIP-II injection created with
  the preliminary magnetic design.
- Final prints of the existing gradient magnet girders identified to model a
  short gradient magnet girder.
- Prototype testing before FDR: epoxy vacuum impregnation test; drawings to
  vendor; stacking plan; outgassing studies of candidate epoxies (p. 24).

Pictures (p. 24): end view of a CFM (rectangular core with a round opening
and the hyperbolic-looking pole tips inside, coil leads on the right); top
and side sections showing a slightly curved magnet with the coil running
along its length; drawing F10233709 "CFM VPI PROTOTYPE CORE ASSEMBLY" with
section A-A and a parts list (core, end poles, mid pole, bag sealing plate,
feedthroughs, side plates, etc.). No dimensions readable at the image
resolution.

### Slide 25: Technical Progress (ORBUMP) (p. 25)

- ORBUMP magnet: revised half-core clamping; copper conductor with cooling
  channels; simplified manifold design; reduced complexity, cost and
  connections; preparing for PRR.
- ORBUMP girder: injection girder design and Ansys structural analysis
  complete (EN12427); drawings out for budgetary quotes and manufacturing
  comments; installation plans under discussion; preparing for PRR.
- ORBUMP distribution stripline: developed during magnet development;
  responsibility transferring to AD/Target systems (stripline experts)
  (p. 25).

Pictures (p. 25): ORBUMP magnet CAD (box core with a single-turn conductor
loop, water fittings on top); manifold "Old version" and "New version"
(plan and side views, the new one with straight blue and red headers); the
injection girder (steel frame with four magnet support plates on legs); the
stripline elevation (two buses running over four ORBUMP magnets). No
dimensions printed.

### Slide 26: Technical Progress: ORBUMP Power Supply (p. 26)

- 10-cell switched capacitor supply delivering 20 kA in a 600 us pulse at
  20 Hz; a single-cell prototype is being developed; control racks and
  charging cabinets started; crowbar design started; PS cabinet ordered;
  formal schematics (power, water/cooling) in progress, some under review
  (p. 26).
- Drawing: front view of five cabinets each holding two cells, overall
  "18ft 4in" wide and "7ft" high; side view "5ft" deep. Credits: Matt
  Davidson, Howie Pfeffer, Kevin Roon (p. 26).

Note (not in source): 18 ft 4 in = 5.59 m, 7 ft = 2.13 m, 5 ft = 1.52 m.

### Slide 27: Summary (p. 27)

- PIP-II Booster lattice provided to PyORBIT and Synergia for painting, large
  angle scattering, acceleration and transition studies.
- Lattice for the injection insert and revised painting system complete.
- BTL to Booster matching parameters finalized.
- Booster phase space painting process finalized.
- Lattice locations for painting magnets optimized.
- Only a single painting magnet design required, with ceramic beam tube (used
  as either H or V).
- Survey data and 3D lattice model for the Booster in progress.
- Good progress on CFM, ORBUMP magnet and ORBUMP PS (p. 27).

### Slide 28: closing (p. 28)

"Thank you for your Attention. Questions?"; PIP-II web and social media
links (p. 28).

## Design recipes and rules

1. Foil matching (p. 11): choose the injected beam's Twiss at the foil so
   that $\beta_L/\beta_B \ge (\epsilon_L/\epsilon_B)^{1/3}$, with unnormalized
   95 % emittances; scale both $\beta$ and $\alpha$ of the ring by
   $(\epsilon_i/\epsilon)^{1/3}$: $\beta_{i} = (\epsilon_i/\epsilon)^{1/3}\beta$,
   $\alpha_{i} = (\epsilon_i/\epsilon)^{1/3}\alpha$. A smaller ratio gives
   fewer parasitic foil hits.
2. Anti-correlated painting (p. 11, p. 16): keep the linac beam fixed on the
   foil; move the ring closed orbit; horizontal waveform
   $\cos[\frac{\pi}{2}(1-2\varepsilon)\tau]$ (painting from outside in phase
   space), vertical $1-\sin[\frac{\pi}{2}(1-2\varepsilon)\tau]$ (inside
   out); painting lasts about 0.55 ms.
3. Painting magnet placement (p. 18, p. 19): put the horizontal painting
   magnets where $\beta_x$ is large (short straights, $\beta_x \approx 33$ to
   35 m) and the vertical ones where $\beta_y$ is large (long straights,
   $\beta_y \approx 20$ m), outside the injection straight; this cut the
   required integrated field from 0.0179 to 0.0038 T m, allowed a 2x smaller
   gap, and cut the supply from 450 A/1.1 kV to 66 A/120 V.
4. Fast-ramped painting magnets need a non-metallic (ceramic) beam pipe: a 1
   mm Inconel pipe delays and shields the field and causes $\pm 10$ % field
   errors across $\pm 3$ cm (p. 19).
5. Vertical injection geometry (p. 10): H- arrives above the ring orbit; a
   four-magnet ORBUMP chicane raises the closed orbit by 97 mm plus up to 16
   mm painting to the foil; unstripped H- and H0 go to an absorber inside the
   ring right after the chicane.

## Relevance to the Booster replacement design

Requirements from `master_prompt.txt`:

1. Circumference 474.2 m: confirmed for the present Booster, 24 periods of
   19.8 m (p. 5).
2. Peak dipole field: not addressed for the main magnets. Painting magnet
   peak field 0.018 T (p. 19).
3. Stable Twiss: gives the present Booster optics for comparison: $\beta_x$
   about 6 to 34.5 m, $\beta_y$ about 5.2 to 20.5 m, $D_x \approx 2.2$ m at
   the L11 foil, tunes 6.78/6.81 (p. 8, p. 18).
4. Spacing between components: the injection straight layout of p. 10 and
   p. 13 (four ORBUMPs, two spools, foil changer, absorber, BMA corrector,
   sector valve, pump-out port, 600 l/s ion pumps in 6.82 m flange to
   flange); free space for a painting magnet in a short straight about ±6 in
   transverse and 9.8 in long (p. 17); spool piece 11.00 in (p. 20).
5. 0.8 to 8 GeV: 800 MeV injection, 17 kW injected beam power at 20 Hz
   (p. 8).
6. Transition: not addressed (only that transition studies are run, p. 6,
   p. 27).
7. RF: the ring map shows the RF stations RF1 to RF22 in periods 14 to 24,
   with RF20 new and RF21/22 future (p. 5).
8. Injection straight of at least 8 m: the present PIP-II solution fits in
   6.82 m flange to flange (L11 lengthened by 1 m, adjacent CFMs shortened by
   ~0.75 m), with the ORBUMP chicane, foil and absorber laid out in
   p. 9, p. 10 and p. 13. This is a worked example of a straight shorter than
   8 m.
9. Tunnel: the L11 photo shows the components along one wall and the aisle
   along the other (p. 5); the BTL enters from a side enclosure at a shallow
   angle (p. 12). No tunnel dimensions are given.
10. Peak beta: present values above (p. 8, p. 18).
13. Emittance at injection: painted 95 % normalized emittance $16\pi$ mm mrad
    (10.259 unnormalized at 800 MeV), linac 0.3 $\pi$ mm mrad normalized rms
    (p. 11). Beam sizes at the painting magnets (p. 18): $\sigma_x$ up to 7.76
    mm at $\beta_x = 35$ m, $\sigma_y$ up to 5.85 mm at $\beta_y = 20$ m.
14. Injection design: directly informs it. $D_x \approx 2.2$ m at the foil in
    the existing design (not zero) (p. 8); four-bump vertical chicane of 97
    mm; painting 6 mm H, 16 mm V; specified BTL Twiss at the foil
    ($\beta_x$ 3.24 m, $\beta_y$ 10.7 m, $\alpha$ small) and how the BTL is
    matched (8 quads, 6 correctors at the end of the BTL, BTL optics on
    p. 12); painting magnet kicks 0.19 to 0.78 mrad, integrated fields 0.0009
    to 0.0038 T m, a universal 70 mm gap C-magnet with ceramic pipe, painting
    time about 0.55 ms (p. 16 to 21); ORBUMP supply 20 kA, 600 us, 20 Hz
    (p. 26). The deck states that Lorentz stripping in ORBUMP is not an
    issue but gives no ORBUMP field values (p. 9).
16. Extraction: the ring map marks extraction at MP02 (P3) and notch and
    extraction kickers in L12 (p. 5, p. 8). No parameters.

Parts that do not apply: the CFM, ORBUMP magnet and power supply status
slides (p. 23 to 26) concern the existing Booster's hardware; the
replacement ring would have its own magnets.

## Caveats

- Positions read off plots and the ring map (p. 5, p. 8, p. 9, p. 12,
  p. 18) are approximate.
- Several pictures are cropped on the slides; on p. 9 the cropped part of
  the image contains text (including the 170 to 350 W waste beam) that the
  audience did not see.
- The slide 9 envelope plot has its axis title and units covered by cartoon
  boxes; the element boxes are drawn over the plot and their $s$ positions
  are only indicative.
- The p. 10 layout is a schematic, not to scale (for example the "~2.9 m"
  GMF is drawn shorter than the 6.82 m straight would imply).
- Inconsistencies in the source: vertical painting 16 mm (p. 8, p. 10, p.
  18) against an 11 mm span on the p. 16 trajectory plot; two sets of linac
  Twiss at the foil (3.24/10.7 m in the equations, 3.0003/9.7401 m in the
  plots) (p. 11); straights 0.88/5.68 m (p. 8) against 1.2/6.0 m on the cell
  drawing (p. 5); "~2%" tracking error against 2.73 A / 92 A (p. 20).
- The formula "$\epsilon_{i,x,y} \simeq 6 \times 0.25 \beta\gamma \pi$
  mm-mrad" is a fragment of a sentence cut from a paper (p. 11).
- $\varepsilon$ and $\tau$ in the painting waveforms are not defined (p. 16).
- The dimensions on the universal painting magnet drawing have no units
  printed (p. 20).
- "New 2SC" (p. 5) is not explained.

## References cited in the source

- [1] J.-F. Ostiguy, "Beam Parameters & Transverse Phase Space Painting",
  PIP-II doc DB 7970 (p. 11, p. 14).
- PIP-II doc DB 7900-v1, J.-F. Ostiguy, D.E. Johnson (complete description of
  PIP-II phase space painting options with magnet requirements) (p. 16).
- EN12427 (injection girder Ansys structural analysis) (p. 25).
