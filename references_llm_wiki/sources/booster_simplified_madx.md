---
title: booster_simplified.madx (no title printed; file name)
authors: not stated
year: unknown
identifier: none
source_file: references/booster_simplified.madx
pages: 184 lines
type: lattice file
topics: [madx, existing-booster, beam-parameters, lattice-design]
---

# booster_simplified.madx

Line numbers: the source is a 184-line MAD-X script. `(l. N)` means line N of
the file, counted from 1 (line 1 is empty). There are no page numbers.

## Summary

A MAD-X driver script for the Fermilab Booster at 8 GeV kinetic energy
(l. 2). It does **not** contain the lattice: there are no element
definitions, no cell or ring sequence, no `call` statement. It refers to a
sequence named `booster` (l. 19) and to four strength variables `k1Lfs`,
`k11dl`, `k2lfs`, `k2ldl` (l. 27 to 30) that must be defined in a separate
file loaded before this one. What the script does: defines the beam (proton,
8 GeV kinetic), computes Twiss functions with a dispersion corrected for
$\beta$ (l. 14 to 22), matches the tunes to $Q_x = 6.785$, $Q_y = 6.810$ and
both chromaticities to 0 (l. 25 to 33), plots $\sqrt{\beta}$ and dispersion
over $s = 0$ to 475 m (l. 41), converts the lattice to thin elements
(l. 54), and tracks 10 protons for 10 turns from a truncated Gaussian
distribution with a 95 % normalized emittance of 16e-6 (l. 63 to 178). The
script has several errors (l. 28, 46, 74, 76, 165 to 176) listed under
Caveats. The circumference, number of cells, bend angles and dipole fields
cannot be computed from this file.

## Key numbers

| quantity | value | units | context | line |
|---|---|---|---|---|
| kinetic energy | 8. | GeV (MAD-X energy unit) | `kinetic` | 2 |
| total energy | `pmass + kinetic` = 8.938272 | GeV | `etotal`, used in `Beam` | 4, 12 |
| momentum | 8.888889 | GeV/c | `momentum` (computed, see Note) | 5 |
| $\beta$ (relativistic) | 0.994475 | | `beta` (computed) | 6 |
| $\beta\gamma$ | 9.473680 | | `betagamma` (computed) | 7 |
| particle | proton | | `Beam` | 12 |
| tune targets | $Q_1 = 6.785$, $Q_2 = 6.810$ | | `global` in `match` | 31 |
| chromaticity targets | $dQ_1 = 0$, $dQ_2 = 0$ | | `global` in `match` | 31 |
| matching variables | `k1Lfs`, `k11dl`, `k2lfs`, `k2ldl` | not stated | step 1e-4 each | 27 to 30 |
| matching tolerance | 1e-12 | | `lmdif` | 32 |
| plot range in $s$ | 0 to 475 | m | `hmin`, `hmax` | 41 |
| plot range, axis 1 (`rbetx`, `rbety`) | 0 to 8 | not stated | `vmin`, `vmax` | 41 |
| plot range, axis 2 (`etax`) | -3.5 to 0 | not stated (m) | `vmin`, `vmax` | 41 |
| 95 % normalized emittance | 16.e-6 | not stated (m rad in MAD-X SI units) | "just example values" | 63, 64 |
| relative momentum spread | 0.100/100 = 1.0e-3 | | `sigmap`, defined but not used | 66 |
| Gaussian truncation | 3.035 $\sigma$ | | "99% value of Gaussian" | 117, 118 |
| random seed | 32754 | | `eoption` | 112 |
| number of tracked protons | 10 | | `nprotons` | 103 |
| number of turns | 10 | | `nturns` | 104 |
| tracking aperture limits | {0.5, 1, 1, 1, 100000, 1} | m and rad (see Note) | `maxaper` | 161 |

Note (not in source): with the MAD-X proton mass constant
`pmass` = 0.938272 GeV (the last digits depend on the MAD-X version; they do
not change the numbers below at the precision shown):
$E = 0.938272 + 8 = 8.938272$ GeV;
$pc = \sqrt{E^2 - m^2} = \sqrt{79.8927 - 0.8804} = \sqrt{79.0123} = 8.888889$ GeV;
$\beta = pc/E = 8.888889/8.938272 = 0.994475$;
$\gamma = E/m = 9.526312$;
$\beta\gamma = pc/m = 9.473680$.
Magnetic rigidity $B\rho = p/(0.299792458\ \text{GeV}/(\text{T m}\cdot c)) =
8.888889/0.299792458 = 29.650$ T m.

## Content

### The file in full

```madx

kinetic = 8.;

etotal    = pmass + kinetic ;
momentum  = sqrt( etotal^2-pmass^2 ) ;
beta      = momentum/etotal ;
betagamma = momentum/pmass ;

value, kinetic ;
value, etotal, momentum, beta, betagamma ;

Beam, particle = proton, energy = etotal ;

! Define dispersion correctly:
etax  :=beta*table(twiss,dx); 
detax :=beta*table(twiss,dpx); 

! unperturbed "base" lattice functions
use, sequence = booster;
select, flag=twiss, clear;
select, flag=twiss, column=name,s,betx,alfx,mux,etax,detax,bety,alfy,muy;
twiss , table=TWISS, file='booster.outx';

! adjusting tunes & chromaticity to some desired values
use, sequence = booster ;
match, sequence = booster ;
vary, name = k1Lfs, step = 1.e-4 ;
vary, name = k11dl, step = 1.e-4 ;
vary, name = k2lfs, step = 1.e-4 ;
vary, name = k2ldl, step = 1.e-4 ;
global, sequence = booster, q1 = 6.785, q2 = 6.810, dq1 = 0., dq2 = 0. ;
lmdif, tolerance = 1.e-12 ;
endmatch ;

! twiss functions after adjusting tunes & chromaticity
select, flag=twiss, clear;
select, flag=twiss, column=name,s,betx,alfx,mux,etax,detax,bety,alfy,muy;
twiss , table=TWISS, file='match.outx';

! plot a picture of the lattice functions
plot, haxis=s, hmin=0, hmax=475, vaxis1=rbetx, rbety, vaxis2=etax, vmin=0,-3.5, vmax=8, 0, noline=false, colour=100, 
style=1,interpolate=true,file="booster_twiss",title = "Booster Twiss",noversion=true;


!stop ;
****************************

! This next bit is selecting the line and turning it into thin elements for tracking

!select, flag = makethin, class = sbend, slice = 11 ;
!select, flag = makethin, class = quadrupole, slice = 3;
!select, flag = makethin, class = sbend, thick=true;
!select, flag = makethin, class = quadrupole, thick=true ;
makethin,  sequence = booster,style = teapot;
use, sequence = booster ; 

! lattice functions of the thin element lattice description
select, flag = twiss, clear ;
select, flag = twiss, column = name, s, betx,alfx, mux, etax, detax, bety, alfy, muy;
twiss, sequence=booster, table = twiss, file= 'booster_thin.tfs';


! These are just example values -- no true significance
e95n   : = 16.e-6 ;   !! 95% normalized emittance
e95    : = e95n * pmass/momentum ;  !! 95% geometric emittance
sigmap  : = 0.100/100 ;

! values of betas & alphas at start of line:
!bx0  : = 6.138 ;
!ax0  : = 0.000 ;
!by0  : = 20.082 ;
!ay0  : = 0.000 ;
bx0 : = table(twiss, BOOSTER$START, betx );
ax0 : = tab;e(twiss, BOOSTER$START, alfx );
by0 : = table(twiss, BOOSTER$START, bety );
ay0 : = tab;e(twiss, BOOSTER$START, alfy );
value, bx0, ax0, by0, ay0 ;

! sigma beam sizes in x & y
sigmax : = sqrt( bx0*e95/6. ) ;
sigmay : = sqrt( by0*e95/6. ) ;

value, sigmax, sigmay ;

!****************************************************************
! Invoking the tracking module
track, update  = true, onetable = true,  dump = true,  file = track, 
       recloss = true, onepass  = true , aperture = true ; 


!*******************************************************************
! this tr$macro module is very useful -- it's a way to change parameters as functions
! of the turn #  "tr$turni". (Don't know if we'll have any use for it in your case, though)

tr$macro(tr$turni) : macro = {

};

!end of macro definition

!********************************************************
! # of protons to track plus the total number of turns
nprotons : =10 ;
nturns   = 10 ;

!******************************************************
! this bit generates random Gaussian phase space distributions to launch
! truncate at 99% emittance

! choosing some seed for the random number generator -- pick your favorite number here.

eoption, seed = 32754 ; 

! going to truncate the transverse distributions at the 99% value of Gaussian
! distributions

sigx_max := 3.035 * sigmax ;
sigy_max := 3.035 * sigmay ;
value, sigx_max, sigy_max ;

n = 1 ;
while(n <= nprotons ) {


! these next bits generate Gaussian-distributed phase-space points in the transverse 
! horizontal x-x' & vertical y-y' planes:

! x-x'
 
radiusx   = sigmax * sqrt(-2*log(ranf())) ; 
anglex    = twopi * ranf() ;
xs      : = radiusx * cos(anglex) ;
pxs     : = radiusx * sin(anglex) ;
pxs       = (pxs - ax0*xs)/bx0 ;
xs        = xs + x0 ;
pxs       = pxs + px0 ;

! y-y'

if(radiusx <= sigx_max) {
radiusy   = sigmay * sqrt(-2*log(ranf())) ; 
angley    = twopi * ranf() ;
ys      : = radiusy * cos(angley) ;
pys     : = radiusy * sin(angley) ;
pys       = (pys - ay0*ys)/by0 ;
ys        = ys + y0 ;
pys       = pys + py0 ;

if(radiusy <= sigy_max) {
n          = n+1 ;

start, x=xs, px=pxs, y=ys, py=pys, pt=pts ;

}} ;

};


!******************************************************
! tracking
run, turns = nturns, ffile = 1 , maxaper = {0.5, 1,1,1,100000,1} ;

write, table= trackloss, file = "lost.tfs" ;

! I've commented this next bit out because the Gnuplot installed on my computer
! doesn't recognize it.

setplot, post = 1 ;

plot, haxis =  x, hmin = -.05 , hmax = +.05 ,
      vaxis = px, vmin = -.005, vmax = +.005,
      title = whatever,
      style = 0, colour = 1, symbol = 4,
      table = track,
      multiple = true, 
      file = "trackx" ;

endtrack ;


!*** that was end of tracking ***

stop ;

 
```

### Beam definition (l. 2 to 12)

- `kinetic = 8.;` (l. 2): kinetic energy. Note (not in source): MAD-X energies
  are in GeV, so 8 GeV.
- `etotal = pmass + kinetic;` (l. 4): total energy. `pmass` is the MAD-X
  built-in proton mass in GeV.
- `momentum = sqrt(etotal^2-pmass^2);` (l. 5): momentum in GeV/c.
- `beta = momentum/etotal;` (l. 6), `betagamma = momentum/pmass;` (l. 7).
- `value, ...` (l. 9, 10) prints these numbers.
- `Beam, particle = proton, energy = etotal;` (l. 12): proton beam with total
  energy `etotal`. No emittance, intensity or bunch length is given in the
  `Beam` command.

Numbers: see the Note under Key numbers.

### Dispersion definition (l. 14 to 16)

```
etax  :=beta*table(twiss,dx);
detax :=beta*table(twiss,dpx);
```

Comment in the file: "Define dispersion correctly" (l. 14). These are
deferred expressions (`:=`) that are evaluated row by row when listed as
Twiss table columns (l. 21, 37, 59).

Note (not in source): MAD-X computes `DX` as the derivative of $x$ with
respect to $p_t = \Delta E/(p_0 c)$. The usual dispersion with respect to
$\delta = \Delta p/p_0$ is $D_x = \beta\, D_{x,p_t}$, because
$p_t \approx \beta\,\delta$ to first order. At 8 GeV, $\beta = 0.9945$, so
the correction is 0.55 %; at 0.8 GeV kinetic ($\beta = 0.8418$) it would be
16 %.

### Lattice: not in the file (l. 19, 27 to 30)

- `use, sequence = booster;` (l. 19, 25, 55) selects a sequence named
  `booster`. The file never defines it, never defines any element (no
  `SBEND`, `RBEND`, `QUADRUPOLE`, `SEXTUPOLE`, `DRIFT`, `MARKER`), and has no
  `call, file=...` statement. The sequence must be defined in another file
  that is loaded first.
- The matching varies `k1Lfs`, `k11dl`, `k2lfs`, `k2ldl` (l. 27 to 30), which
  must also be defined in that other file. The file does not say what they
  are. Note (not in source): the names suggest integrated quadrupole
  strengths ($k_1 L$) and integrated sextupole strengths ($k_2 L$) of two
  families labeled "fs" and "dl"; MAD-X names are case-insensitive, so
  `k1Lfs` equals `k1lfs`. `k11dl` (digit one, digit one) does not match the
  pattern `k1ldl` (digit one, letter l) of the other names and may be a typo;
  if so, the D-family quadrupole strength is not varied (see Caveats).
- `BOOSTER$START` (l. 73 to 76) is the start marker that MAD-X creates for the
  sequence `booster`.

Consequences for the totals the reader may want:

- Circumference: not computable from this file. The only length in the file
  is the plot range `hmax=475` (l. 41). Note (not in source): 475 m is just
  above the Booster circumference of 474.2 m given elsewhere in this wiki
  (`bar_rf_booster_tunnel.md`), which is consistent with plotting one
  full turn.
- Number of cells: not computable; no cell is defined.
- Total bend angle: not computable; no dipole is defined. Note (not in
  source): for any closed planar ring, the sum of bend angles is $2\pi$ rad,
  independent of this file.
- Dipole fields: not computable for any particular magnet, since no dipole
  length or angle is given. Note (not in source): at the file's beam energy,
  $B\rho = 29.650$ T m, so a dipole of length $L$ and bend angle $\theta$ has
  $B = B\rho\,\theta/L$. Summed over a closed ring,
  $\oint B\,dl = 2\pi B\rho = 2\pi \times 29.650 = 186.3$ T m.

### Twiss of the base lattice (l. 18 to 22)

```
use, sequence = booster;
select, flag=twiss, clear;
select, flag=twiss, column=name,s,betx,alfx,mux,etax,detax,bety,alfy,muy;
twiss , table=TWISS, file='booster.outx';
```

Periodic Twiss of `booster` (no initial conditions given, so MAD-X finds the
closed solution); columns name, $s$, $\beta_x$, $\alpha_x$, $\mu_x$, the
corrected dispersion `etax` and its derivative `detax`, $\beta_y$,
$\alpha_y$, $\mu_y$; written to `booster.outx` (l. 18 to 22). Comment:
"unperturbed 'base' lattice functions" (l. 18).

### Tune and chromaticity matching (l. 24 to 33)

```
match, sequence = booster ;
vary, name = k1Lfs, step = 1.e-4 ;
vary, name = k11dl, step = 1.e-4 ;
vary, name = k2lfs, step = 1.e-4 ;
vary, name = k2ldl, step = 1.e-4 ;
global, sequence = booster, q1 = 6.785, q2 = 6.810, dq1 = 0., dq2 = 0. ;
lmdif, tolerance = 1.e-12 ;
endmatch ;
```

Four variables, four global constraints: horizontal tune 6.785, vertical
tune 6.810, both chromaticities 0; minimizer `lmdif` with tolerance 1e-12
(l. 26 to 33). Comment: "adjusting tunes & chromaticity to some desired
values" (l. 24). The matched Twiss is written to `match.outx` (l. 36 to 38).

Note (not in source): MAD-X defines `DQ1`, `DQ2` as derivatives with respect
to the momentum variable it uses; for a zero target the definition does not
matter.

### Plot (l. 40 to 42)

```
plot, haxis=s, hmin=0, hmax=475, vaxis1=rbetx, rbety, vaxis2=etax,
      vmin=0,-3.5, vmax=8, 0, noline=false, colour=100,
      style=1,interpolate=true,file="booster_twiss",title = "Booster Twiss",noversion=true;
```

Horizontal axis $s$ from 0 to 475 m; first vertical axis `rbetx`, `rbety`
from 0 to 8; second vertical axis `etax` from -3.5 to 0; output file
`booster_twiss`, title "Booster Twiss" (l. 41, 42).

Note (not in source): in the MAD-X plot module `rbetx` and `rbety` are
$\sqrt{\beta_x}$ and $\sqrt{\beta_y}$ in m$^{1/2}$; an axis 0 to 8 m$^{1/2}$
covers $\beta$ up to 64 m. The dispersion axis from -3.5 to 0 m means the
author expected `etax` to be negative over the ring, which depends on the
sign convention of the bend angles in the (missing) lattice file. These are
plot limits, not lattice values.

`!stop ;` (l. 45) is commented out, so the script continues.

### Thin-lens conversion (l. 48 to 60)

The `select, flag = makethin, ...` lines (l. 50 to 53) are all commented out.
`makethin, sequence = booster, style = teapot;` (l. 54) converts the
sequence to thin elements, then `use` (l. 55) and a Twiss of the thin lattice
written to `booster_thin.tfs` (l. 58 to 60). Comment: "This next bit is
selecting the line and turning it into thin elements for tracking" (l. 48).

Note (not in source): with no `select, flag=makethin` active, MAD-X uses its
default slicing (one slice per element).

### Beam distribution parameters (l. 63 to 83)

Comment: "These are just example values -- no true significance" (l. 63).

| variable | definition | meaning (file comment) | line |
|---|---|---|---|
| `e95n` | `16.e-6` | "95% normalized emittance" | 64 |
| `e95` | `e95n * pmass/momentum` | "95% geometric emittance" | 65 |
| `sigmap` | `0.100/100` | not commented; not used later | 66 |
| `bx0`, `by0` | `table(twiss, BOOSTER$START, betx / bety)` | beta at start of line | 73, 75 |
| `ax0`, `ay0` | `tab;e(twiss, BOOSTER$START, alfx / alfy)` | alpha at start of line (broken, see Caveats) | 74, 76 |
| `sigmax` | `sqrt(bx0*e95/6.)` | "sigma beam sizes in x & y" | 80 |
| `sigmay` | `sqrt(by0*e95/6.)` | same | 81 |

Commented-out fixed values (l. 69 to 72): `bx0 = 6.138`, `ax0 = 0.000`,
`by0 = 20.082`, `ay0 = 0.000`. Note (not in source): these look like
$\beta_x = 6.138$ m and $\beta_y = 20.082$ m with $\alpha = 0$ at the start
of the sequence, from an earlier version of the script; the file does not
say where they come from.

Note (not in source): units are not stated. If `e95n` is in m rad, then at
8 GeV $\varepsilon_{95} = 16\times10^{-6}/9.47368 = 1.689\times10^{-6}$ m
rad. The factor 6 follows from a 2D Gaussian: the fraction inside the
emittance $\varepsilon$ is $1 - e^{-\varepsilon/(2\varepsilon_{rms})}$, so
95 % gives $\varepsilon_{95} = -2\ln(0.05)\,\varepsilon_{rms} = 5.99\,
\varepsilon_{rms}$, and $\sigma = \sqrt{\beta\,\varepsilon_{rms}} =
\sqrt{\beta\,\varepsilon_{95}/6}$. With the commented values,
$\sigma_x = \sqrt{6.138 \times 1.689\times10^{-6}/6} = 1.31$ mm and
$\sigma_y = \sqrt{20.082 \times 1.689\times10^{-6}/6} = 2.38$ mm.

### Tracking setup (l. 85 to 119)

- `track, update = true, onetable = true, dump = true, file = track,
  recloss = true, onepass = true, aperture = true;` (l. 87, 88): tracking
  module with losses recorded, aperture checks on, one table for all
  particles, `onepass` (no closed-orbit search).
- `tr$macro(tr$turni) : macro = { };` (l. 95 to 97): an empty macro called
  every turn. Comment: it can change parameters as a function of the turn
  number `tr$turni`; "Don't know if we'll have any use for it in your case"
  (l. 92, 93).
- `nprotons : =10;` `nturns = 10;` (l. 103, 104).
- `eoption, seed = 32754;` (l. 112): random seed ("pick your favorite
  number").
- `sigx_max := 3.035 * sigmax;` `sigy_max := 3.035 * sigmay;` (l. 117, 118):
  truncation of the transverse distributions "at the 99% value of Gaussian"
  (l. 114, 115). Note (not in source): for a 2D Gaussian the amplitude $r$
  enclosing 99 % satisfies $1 - e^{-r^2/2\sigma^2} = 0.99$, so
  $r = \sigma\sqrt{2\ln 100} = 3.0349\,\sigma$, matching 3.035.

### Particle generation loop (l. 121 to 156)

For each plane (x shown, y identical with `sigmay`, `ay0`, `by0`):

$$r = \sigma_x \sqrt{-2\ln u_1}, \quad \phi = 2\pi u_2,$$
$$x = r\cos\phi, \quad p_x = \frac{r\sin\phi - \alpha_{x0}\, r\cos\phi}{\beta_{x0}},$$
then $x \to x + x_0$, $p_x \to p_x + p_{x0}$ (l. 130 to 136), where
$u_1, u_2$ are uniform random numbers from `ranf()`, $\sigma_x$ = `sigmax` (m),
$\alpha_{x0}$ = `ax0`, $\beta_{x0}$ = `bx0` (m), and `x0`, `px0` are offsets.
A particle is kept only if $r_x \le$ `sigx_max` (l. 140) and $r_y \le$
`sigy_max` (l. 149); then `n` is incremented and `start, x=xs, px=pxs,
y=ys, py=pys, pt=pts;` (l. 152) adds it. The loop runs `while (n <=
nprotons)` with `n = 1` at the start (l. 121, 122), so it produces 10
accepted particles.

Note (not in source): $r$ is Rayleigh distributed, so $x$ and the
normalized momentum are independent Gaussians with rms $\sigma_x$; the
$p_x$ formula gives $\langle p_x^2\rangle = \sigma_x^2(1+\alpha^2)/\beta^2 =
\varepsilon\gamma_{Twiss}$, as it should. `x0`, `px0`, `y0`, `py0`, `pts`
are not defined in this file; if not defined elsewhere, MAD-X takes
undefined variables as 0, so the beam is centered with $p_t = 0$ (I would
need to check whether MAD-X warns).

### Run and output (l. 159 to 183)

- `run, turns = nturns, ffile = 1, maxaper = {0.5, 1,1,1,100000,1};`
  (l. 161): 10 turns, coordinates written every turn. Note (not in source):
  `maxaper` lists the limits for $(x, p_x, y, p_y, t, p_t)$, here
  $|x| < 0.5$ m, $|p_x| < 1$, $|y| < 1$ m, $|p_y| < 1$, $|t| < 10^5$ m,
  $|p_t| < 1$.
- `write, table= trackloss, file = "lost.tfs";` (l. 163): lost particles.
- `setplot, post = 1;` and `plot, haxis = x, hmin = -.05, hmax = +.05,
  vaxis = px, vmin = -.005, vmax = +.005, ... table = track, multiple =
  true, file = "trackx";` (l. 168 to 176): phase-space plot $x$ from -0.05 to
  0.05 m, $p_x$ from -0.005 to 0.005.
- `endtrack;` (l. 178), `stop;` (l. 183).

## Design recipes and rules

1. Use `etax := beta*table(twiss,dx)` (and `detax` for `dpx`) to get the
   dispersion with respect to $\Delta p/p$ from MAD-X output (l. 14 to 16).
2. Tune and chromaticity matching pattern: two quadrupole families and two
   sextupole families, `global` constraints on `q1`, `q2`, `dq1`, `dq2`,
   `lmdif` (l. 26 to 33).
3. Beam size from a 95 % normalized emittance:
   $\sigma = \sqrt{\beta\,\varepsilon_{95,n}/(6\beta\gamma)}$ (l. 65, 80).
4. Truncated Gaussian launch at 3.035 $\sigma$ (99 %) for tracking (l. 117
   to 149).

## Relevance to the Booster replacement design

Requirements from `master_prompt.txt`:

1. Circumference 474.2 m: the file has no lattice; only the plot range
   0 to 475 m (l. 41) hints at the ring length.
2. Peak dipole field below 1.4 T: no dipoles in the file. It gives the beam
   energy, from which $B\rho = 29.650$ T m at 8 GeV kinetic (Note, see Key
   numbers). Note (not in source): $\oint B\,dl = 2\pi B\rho = 186.3$ T m;
   with all dipoles at the same field $B \le 1.4$ T the total dipole length
   must be at least $186.3/1.4 = 133.1$ m, 28 % of 474.2 m. At 0.8 GeV
   kinetic, $pc = 1.463296$ GeV and $B\rho = 4.881$ T m, so the field ratio
   over the cycle is $29.650/4.881 = 6.07$.
3. Stable Twiss in MAD-X: the file shows the periodic Twiss call, tune and
   chromaticity matching, and the thin-lens conversion; these are usable as a
   template for the new lattice (l. 18 to 60). The tune targets 6.785 / 6.810
   are the author's choice for the existing Booster model (l. 31).
4. Spacing between components: not addressed.
5. 0.8 to 8 GeV: the file sets 8 GeV kinetic only (l. 2). For injection the
   same script needs `kinetic = 0.8`; then the `beta` factor in `etax`
   matters (0.8418).
6. Transition: not addressed; no momentum compaction output is selected.
   Note (not in source): MAD-X writes `alfa` and `gammatr` to the Twiss
   summary table, which the script does not print.
7. RF: no cavities in the file.
8. Injection straight: not addressed.
9. Tunnel and aisle: not addressed.
10. Peak beta: the plot axis allows $\sqrt{\beta}$ up to 8 m$^{1/2}$ (64 m);
    the commented start values are $\beta_x = 6.138$ m, $\beta_y = 20.082$ m
    (l. 69 to 72). No lattice values are computed in the file.

The binary in the repository is a Windows executable; the script was not run
for this page.

## Caveats

Errors and inconsistencies in the file (none of them fixed here):

- No lattice: `booster` and the four `k` variables are not defined here
  (l. 19, 27 to 30). The script cannot run on its own.
- `k11dl` (l. 28) is likely a typo for `k1ldl`, by analogy with `k1Lfs`,
  `k2lfs`, `k2ldl`; I cannot confirm this without the lattice file. If the
  lattice defines `k1ldl`, the match varies a new, unused variable `k11dl`
  and cannot set both tunes with only one quadrupole family.
- `tab;e(...)` (l. 74, 76) instead of `table(...)`: the `;` ends the
  statement, so `ax0` and `ay0` are set to an undefined variable `tab` (zero
  if MAD-X treats it as an undefined variable), and `e(twiss, ...)` is an
  invalid statement. Effect: $\alpha_{x0} = \alpha_{y0} = 0$ in the
  distribution, which is only correct if the sequence starts at a symmetry
  point.
- Line 46 is a row of `*` characters without `!` or `//`. I would need to
  check whether MAD-X accepts it as a comment or reports an error.
- The comment on l. 165, 166 says the plot below is commented out, but
  `setplot` and `plot` (l. 168 to 176) are active.
- `e95n : = ...`, `nprotons : =10` write `:=` with a space; I would need to
  check that MAD-X accepts this (MAD-X removes blanks in most statements).
- `x0`, `px0`, `y0`, `py0`, `pts` (l. 135, 136, 146, 147, 152) are not
  defined in the file.
- `sigmap` (l. 66) is defined but not used; there is no longitudinal
  distribution.
- Emittance and the plot axes have no units in the file.

## References cited in the source

None.
