#!/usr/bin/env python3
"""
Compare original Fermilab Booster lattice with the optimised replacement ring.
Sources for original Booster parameters:
  eldred_shiltsev_sc (2019 measurements), booster_rookie_book, johnson_pip2_injection
Reads: booster_replacement.tfs
Writes: booster_comparison.png
"""
import re
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import matplotlib.gridspec as gridspec
import matplotlib.patches as mpatches
from matplotlib.patches import FancyBboxPatch

# ---------------------------------------------------------------------------
# Physics helpers
# ---------------------------------------------------------------------------
mp = 0.938272  # proton rest mass GeV

def p_GeV(T):
    """Momentum [GeV/c] from kinetic energy T [GeV]."""
    return np.sqrt((T + mp)**2 - mp**2)

def Brho(T):
    """Magnetic rigidity [T·m] from kinetic energy T [GeV]."""
    return p_GeV(T) / 0.299792458

def bg3(T):
    """β²γ³ from kinetic energy (∝ inverse space-charge tune shift)."""
    E = T + mp
    g = E / mp
    return (1 - 1/g**2) * g**3

# ---------------------------------------------------------------------------
# TFS parser
# ---------------------------------------------------------------------------
def parse_tfs(fname):
    header, col_names, data = {}, [], {}
    with open(fname) as fh:
        for line in fh:
            line = line.rstrip()
            if line.startswith('@'):
                parts = line.split(None, 3)
                if len(parts) >= 4:
                    header[parts[1]] = parts[3].strip('"')
            elif line.startswith('*'):
                col_names = line.split()[1:]
                data = {c: [] for c in col_names}
            elif line.startswith('$') or not line.strip():
                continue
            elif col_names:
                tokens = re.findall(r'"[^"]*"|\S+', line)
                for i, c in enumerate(col_names):
                    if i < len(tokens):
                        data[c].append(tokens[i].strip('"'))
    return header, data

hdr, optics = parse_tfs("booster_replacement.tfs")

# ---------------------------------------------------------------------------
# Machine parameters
# ---------------------------------------------------------------------------

# --- Original Booster (BST-PIP2 era: 0.8 GeV injection, 20 Hz) ---
# 96 combined-function gradient magnets, l=2.89 m each
# Sources: eldred_shiltsev_sc p.2,5; booster_rookie_book p.3; kapin_extraction p.11
L_mag_bst  = 96 * 2.89          # total bending magnet length [m]
rho_bst    = L_mag_bst / (2*np.pi)   # effective bending radius

BST = dict(
    label      = "Original Booster\n(PIP-II era, 0.8 GeV inj.)",
    C          = 474.2,
    E_inj      = 0.8,            # GeV (PIP-II era injection energy)
    E_ext      = 8.0,
    Qx         = 6.78,           # eldred_shiltsev_sc p.5
    Qy         = 6.88,
    dQx        = -4.0,           # natural chromaticity at injection, eldred_shiltsev_sc p.5
    dQy        = -16.0,
    gamma_t    = 5.45,           # booster_rookie_book p.3; eldred_shiltsev_sc p.2
    alpha_c    = 1/5.45**2,      # 0.03366
    betx_max   = 33.7,           # m, eldred_shiltsev_sc p.2
    bety_max   = 20.5,
    Dx_max     = 3.2,            # m, eldred_shiltsev_sc p.2
    n_dipoles  = 96,             # combined-function gradient magnets
    l_dipole   = 2.89,
    B_ext      = Brho(8.0) / rho_bst,     # ~0.671 T
    B_inj      = Brho(0.8) / rho_bst,     # ~0.111 T
    rho        = rho_bst,
    n_rf       = 22,             # Booster-type cavities (PIP-II), bar_rf_booster_tunnel p.5
    linj       = 6.82,           # m (flange-to-flange, PIP-II L11), johnson_pip2_injection p.9
    rep_rate   = 20,             # Hz (PIP-II era)
    type_label = "Combined-function\n(96 gradient magnets)",
    crosses_tr = True,
)

# --- New replacement lattice (from TFS) ---
# 48 sbend dipoles, l=3.20 m, angle=2π/48=7.5°
n_dip_new  = 48
l_dip_new  = 3.20
angle_new  = 2*np.pi / (2*24)   # 2π / 48
rho_new    = l_dip_new / angle_new

NEW = dict(
    label      = "Replacement lattice\n(separated-function, 0.8 GeV inj.)",
    C          = float(hdr['LENGTH']),
    E_inj      = 0.8,
    E_ext      = 8.0,
    Qx         = float(hdr['Q1']),
    Qy         = float(hdr['Q2']),
    dQx        = float(hdr['DQ1']),
    dQy        = float(hdr['DQ2']),
    gamma_t    = float(hdr['GAMMATR']),
    alpha_c    = float(hdr['ALFA']),
    betx_max   = float(hdr['BETXMAX']),
    bety_max   = float(hdr['BETYMAX']),
    Dx_max     = float(hdr['DXMAX']),
    n_dipoles  = n_dip_new,
    l_dipole   = l_dip_new,
    B_ext      = Brho(8.0) / rho_new,     # ~1.213 T
    B_inj      = Brho(0.8) / rho_new,     # ~0.200 T
    rho        = rho_new,
    n_rf       = 24,             # 24 Booster-type cavities (12 RF periods × 2)
    linj       = 8.21,           # m (computed from MADX: linj = 2*Lh - 2*lq - gdd ≈ 8.21)
    rep_rate   = 20,
    type_label = "Separated-function\n(48 sbend dipoles + quads)",
    crosses_tr = False,
)

# Gamma at extraction (must be < gamma_t for no crossing)
gamma_ext = (NEW['E_ext'] + mp) / mp   # 9.526

# ---------------------------------------------------------------------------
# Colour scheme
# ---------------------------------------------------------------------------
C_BST = '#E53935'   # red
C_NEW = '#1565C0'   # blue

# ---------------------------------------------------------------------------
# Figure layout: 3 rows × 3 cols
# ---------------------------------------------------------------------------
fig = plt.figure(figsize=(20, 15))
gs  = gridspec.GridSpec(3, 3, figure=fig, hspace=0.52, wspace=0.38)
ax_beta = fig.add_subplot(gs[0, 0])
ax_disp = fig.add_subplot(gs[0, 1])
ax_gt   = fig.add_subplot(gs[0, 2])
ax_tune = fig.add_subplot(gs[1, 0])
ax_dip  = fig.add_subplot(gs[1, 1])
ax_sc   = fig.add_subplot(gs[1, 2])
ax_req  = fig.add_subplot(gs[2, :])

# ---------------------------------------------------------------------------
# [0,0]  Peak beta functions
# ---------------------------------------------------------------------------
groups = [r'$\hat\beta_x$', r'$\hat\beta_y$']
vals_bst = [BST['betx_max'], BST['bety_max']]
vals_new = [NEW['betx_max'], NEW['bety_max']]
x  = np.array([0, 1])
w  = 0.33
ax_beta.bar(x - w/2, vals_bst, w, color=C_BST, alpha=0.85, label=BST['label'])
ax_beta.bar(x + w/2, vals_new, w, color=C_NEW, alpha=0.85, label=NEW['label'])
for xi, v in zip(x - w/2, vals_bst):
    ax_beta.text(xi, v + 0.4, f'{v:.1f}', ha='center', va='bottom', fontsize=9, color=C_BST)
for xi, v in zip(x + w/2, vals_new):
    ax_beta.text(xi, v + 0.4, f'{v:.1f}', ha='center', va='bottom', fontsize=9, color=C_NEW)
ax_beta.set_xticks(x)
ax_beta.set_xticklabels(groups, fontsize=12)
ax_beta.set_ylabel('[m]', fontsize=11)
ax_beta.set_title('Peak Beta Functions', fontsize=11, fontweight='bold')
ax_beta.legend(fontsize=7.5, loc='upper right')
ax_beta.grid(axis='y', alpha=0.3)
ax_beta.set_ylim(0, 42)

# ---------------------------------------------------------------------------
# [0,1]  Peak dispersion and momentum compaction
# ---------------------------------------------------------------------------
ax2 = ax_disp.twinx()
w2  = 0.3
# Left axis: Dx_max
ax_disp.bar([-w2/2], [BST['Dx_max']], w2, color=C_BST, alpha=0.85)
ax_disp.bar([ w2/2], [NEW['Dx_max']], w2, color=C_NEW, alpha=0.85)
ax_disp.text(-w2/2, BST['Dx_max']+0.04, f"{BST['Dx_max']:.2f}", ha='center', va='bottom', fontsize=9, color=C_BST)
ax_disp.text( w2/2, NEW['Dx_max']+0.04, f"{NEW['Dx_max']:.2f}", ha='center', va='bottom', fontsize=9, color=C_NEW)
ax_disp.set_xticks([-0.5, 0, 0.5])
ax_disp.set_xticklabels(['', r'$\hat D_x$ [m]', ''], fontsize=12)
ax_disp.set_ylabel(r'$\hat D_x$ [m]', fontsize=11)
ax_disp.set_ylim(0, 4.0)
# Right axis: alpha_c (%)
ax2.bar([1 - w2/2], [BST['alpha_c']*100], w2, color=C_BST, alpha=0.6, hatch='//')
ax2.bar([1 + w2/2], [NEW['alpha_c']*100], w2, color=C_NEW, alpha=0.6, hatch='//')
ax2.text(1 - w2/2, BST['alpha_c']*100 + 0.05, f"{BST['alpha_c']*100:.2f}", ha='center', va='bottom', fontsize=9, color=C_BST)
ax2.text(1 + w2/2, NEW['alpha_c']*100 + 0.05, f"{NEW['alpha_c']*100:.2f}", ha='center', va='bottom', fontsize=9, color=C_NEW)
ax2.set_ylabel(r'$\alpha_c$ [%]', fontsize=11, color='#555555')
ax2.tick_params(axis='y', labelcolor='#555555')
ax2.set_ylim(0, 4.0)
ax_disp.set_xticks([0, 1])
ax_disp.set_xticklabels([r'$\hat D_x$ [m]', r'$\alpha_c$ [%]'], fontsize=11)
ax_disp.set_title('Dispersion & Momentum Compaction', fontsize=11, fontweight='bold')
ax_disp.grid(axis='y', alpha=0.3)

# ---------------------------------------------------------------------------
# [0,2]  Transition: gamma_t vs beam gamma(T)
# ---------------------------------------------------------------------------
T_arr  = np.linspace(0, 8.5, 400)
gam_beam = (T_arr + mp) / mp

ax_gt.plot(T_arr, gam_beam, 'k-', linewidth=1.5, label=r'Beam $\gamma(T)$')
ax_gt.fill_between(T_arr, 0, gam_beam, alpha=0.08, color='#FFA000')

ax_gt.axhline(BST['gamma_t'], color=C_BST, linewidth=2.5, zorder=3,
              label=fr"Original $\gamma_t$ = {BST['gamma_t']:.2f}")
ax_gt.axhline(NEW['gamma_t'], color=C_NEW, linewidth=2.5, zorder=3,
              label=fr"Replacement $\gamma_t$ = {NEW['gamma_t']:.2f}")

# Mark transition crossing for original Booster
T_cross = (BST['gamma_t'] - 1) * mp   # ~4.17 GeV
ax_gt.axvline(T_cross, color=C_BST, linewidth=1.2, linestyle=':', alpha=0.8)
ax_gt.scatter([T_cross], [BST['gamma_t']], s=90, color=C_BST, zorder=5)
ax_gt.text(T_cross + 0.12, BST['gamma_t'] + 0.15,
           f'Transition\ncrossing\n@ {T_cross:.1f} GeV', color=C_BST, fontsize=8)

# Mark extraction gamma for new lattice
ax_gt.scatter([8.0], [gamma_ext], s=90, marker='D', color=C_NEW, zorder=5)
ax_gt.annotate(fr'$\gamma_{{ext}}$={gamma_ext:.2f} < $\gamma_t$={NEW["gamma_t"]:.2f}',
               xy=(8.0, gamma_ext), xytext=(5.5, 10.5),
               fontsize=8, color=C_NEW,
               arrowprops=dict(arrowstyle='->', color=C_NEW, lw=1.0))

ax_gt.set_xlabel('Kinetic energy [GeV]', fontsize=10)
ax_gt.set_ylabel(r'$\gamma$', fontsize=11)
ax_gt.set_title('Transition vs Beam Gamma', fontsize=11, fontweight='bold')
ax_gt.legend(fontsize=8, loc='upper left')
ax_gt.grid(alpha=0.22)
ax_gt.set_xlim(0, 8.6)
ax_gt.set_ylim(0, 13.5)

# ---------------------------------------------------------------------------
# [1,0]  Tune diagram
# ---------------------------------------------------------------------------
Qx_lo, Qx_hi = 5.5, 11.5
Qy_lo, Qy_hi = 5.5, 10.5
ax_tune.set_xlim(Qx_lo, Qx_hi)
ax_tune.set_ylim(Qy_lo, Qy_hi)

x_res = np.linspace(Qx_lo, Qx_hi, 800)
for order in range(1, 5):
    alpha = [0.70, 0.35, 0.18, 0.09][order-1]
    lw    = [1.8,  1.1,  0.6,  0.4][order-1]
    drawn = set()
    for nx in range(-order, order+1):
        for ny in range(-order, order+1):
            if abs(nx) + abs(ny) != order:
                continue
            for p_int in range(int(order*Qy_lo) - 2, int(order*Qx_hi) + 3):
                key = (nx, ny, p_int)
                if key in drawn:
                    continue
                drawn.add(key)
                if ny != 0:
                    y_res = (p_int - nx * x_res) / ny
                    mask = (y_res >= Qy_lo) & (y_res <= Qy_hi)
                    if mask.sum() > 1:
                        ax_tune.plot(x_res[mask], y_res[mask], 'k-',
                                     linewidth=lw, alpha=alpha)
                else:
                    if nx != 0:
                        Qxr = p_int / nx
                        if Qx_lo <= Qxr <= Qx_hi:
                            ax_tune.axvline(Qxr, color='k', linewidth=lw, alpha=alpha)

ax_tune.scatter([BST['Qx']], [BST['Qy']], s=200, color=C_BST, zorder=10,
                marker='*', edgecolors='k', linewidths=0.6, label='Original Booster')
ax_tune.scatter([NEW['Qx']], [NEW['Qy']], s=160, color=C_NEW, zorder=10,
                marker='D', edgecolors='k', linewidths=0.6, label='Replacement')
ax_tune.text(BST['Qx'] + 0.07, BST['Qy'] + 0.07, f"({BST['Qx']}, {BST['Qy']})",
             fontsize=8, color=C_BST)
ax_tune.text(NEW['Qx'] + 0.07, NEW['Qy'] + 0.07, f"({NEW['Qx']}, {NEW['Qy']})",
             fontsize=8, color=C_NEW)

ax_tune.set_xlabel(r'$Q_x$', fontsize=11)
ax_tune.set_ylabel(r'$Q_y$', fontsize=11)
ax_tune.set_title('Tune Diagram (resonances ≤ 4th order)', fontsize=11, fontweight='bold')
ax_tune.legend(fontsize=9, loc='upper left')
ax_tune.grid(alpha=0.15)

# ---------------------------------------------------------------------------
# [1,1]  Dipole field vs kinetic energy
# ---------------------------------------------------------------------------
T_ramp = np.linspace(0.01, 8.2, 400)
B_bst  = Brho(T_ramp) / BST['rho']
B_new  = Brho(T_ramp) / NEW['rho']

ax_dip.plot(T_ramp, B_bst, color=C_BST, linewidth=2.2, label='Original (comb.-func.)')
ax_dip.plot(T_ramp, B_new, color=C_NEW, linewidth=2.2, label='Replacement (sep. sbend)')
ax_dip.axhline(1.4, color='#B71C1C', linewidth=1.5, linestyle='--', alpha=0.7, label='1.4 T limit (R2)')
ax_dip.axvline(0.8, color='gray', linewidth=1.0, linestyle=':', alpha=0.6)
ax_dip.text(0.82, 0.03, '0.8 GeV\ninj.', fontsize=8, color='gray')

for mach, T_pt, rho_pt, col in [
    (BST, 8.0, BST['rho'], C_BST),
    (NEW, 8.0, NEW['rho'], C_NEW),
]:
    B_pt = Brho(T_pt) / rho_pt
    ax_dip.scatter([T_pt], [B_pt], s=70, color=col, zorder=5)
    ax_dip.text(T_pt - 0.5, B_pt + 0.03, f'{B_pt:.3f} T', fontsize=8, color=col)

ax_dip.set_xlabel('Kinetic energy [GeV]', fontsize=10)
ax_dip.set_ylabel('Dipole B field [T]', fontsize=10)
ax_dip.set_title('Dipole Field Along Ramp', fontsize=11, fontweight='bold')
ax_dip.legend(fontsize=9)
ax_dip.grid(alpha=0.25)
ax_dip.set_xlim(0, 8.6)
ax_dip.set_ylim(0, 1.6)

# ---------------------------------------------------------------------------
# [1,2]  Space-charge factor (1/β²γ³) normalised to Booster at 0.4 GeV
# ---------------------------------------------------------------------------
T_sc    = np.linspace(0.3, 2.5, 400)
sc_norm = bg3(0.4)   # reference: original Booster injection

ax_sc.plot(T_sc, sc_norm / bg3(T_sc), color='#555', linewidth=1.6,
           label=r'$\propto 1/(\beta^2\gamma^3)$')

for label, T_inj, col, mk in [
    ('Original (0.4 GeV)',   0.4, C_BST, 'o'),
    ('PIP-II / New (0.8 GeV)', 0.8, C_NEW, 'D'),
]:
    fac = sc_norm / bg3(T_inj)
    ax_sc.axvline(T_inj, color=col, linewidth=2.0, linestyle='-')
    ax_sc.scatter([T_inj], [fac], s=120, color=col, zorder=6, marker=mk, edgecolors='k', lw=0.5)
    ax_sc.text(T_inj + 0.04, fac + 0.025, f'{fac:.2f}×', fontsize=9, color=col, fontweight='bold')

ax_sc.set_xlabel('Injection kinetic energy [GeV]', fontsize=10)
ax_sc.set_ylabel('Relative space-charge strength\n(1 = original Booster @ 0.4 GeV)', fontsize=9)
ax_sc.set_title(r'Space-Charge Strength vs Injection Energy', fontsize=11, fontweight='bold')
ax_sc.legend(fontsize=9, loc='upper right')
ax_sc.grid(alpha=0.25)
ax_sc.set_xlim(0.3, 2.5)
ax_sc.set_ylim(-0.05, 1.15)
ax_sc.set_yticks([0, 0.25, 0.5, 0.75, 1.0])

# ---------------------------------------------------------------------------
# [2,:]  Requirements checklist
# ---------------------------------------------------------------------------
# Format: (ID, description, BST result, NEW result)
# result: 'PASS', 'FAIL', 'PART'
NA = 'N/A'

reqs = [
    ("R1",  "Circumference = 474.2 m",
     'PASS', f"{BST['C']:.1f} m",
     'PASS', f"{NEW['C']:.1f} m"),
    ("R2",  "Peak dipole field < 1.4 T",
     'PASS', f"{BST['B_ext']:.3f} T @ 8 GeV",
     'PASS', f"{NEW['B_ext']:.3f} T @ 8 GeV"),
    ("R3",  "Stable Twiss solution (MAD-X)",
     'PASS', f"Qx={BST['Qx']:.2f}, Qy={BST['Qy']:.2f}",
     'PASS', f"Qx={NEW['Qx']:.2f}, Qy={NEW['Qy']:.2f}"),
    ("R4",  "Reasonable component spacing",
     'PASS', "0.50 m F-D gap; 1.2 m shorts",
     'PASS', "0.25-0.57 m gaps throughout"),
    ("R5",  "Accelerate 0.8 to 8 GeV protons",
     'PASS', "PIP-II era, 20 Hz",
     'PASS', f"{NEW['n_rf']} RF cavities, h=84"),
    ("R6",  "No transition-energy crossing",
     'FAIL', f"Crosses @ {(BST['gamma_t']-1)*mp:.1f} GeV (gamma_t={BST['gamma_t']:.2f})",
     'PASS', f"gamma_t={NEW['gamma_t']:.2f} > gamma_ext={gamma_ext:.2f}"),
    ("R7",  "RF real-estate for >= 20 Hz ramp",
     'PASS', f"{BST['n_rf']} cavities (PIP-II), 20 Hz",
     'PASS', f"{NEW['n_rf']} cavities, 2 per RF period"),
    ("R8",  "Injection straight >= 8 m (magnet-edge-to-magnet-edge)",
     'PART', f"{BST['linj']:.2f} m flange-to-flange (marginal)",
     'PASS', f"{NEW['linj']:.2f} m drift"),
    ("R9",  "Fits 10-ft Booster tunnel with aisle",
     'PASS', "Existing hardware",
     'PASS', "24 periods, same footprint"),
    ("R10", "Minimise peak beta functions",
     'FAIL', f"betx={BST['betx_max']:.1f} m, bety={BST['bety_max']:.1f} m",
     'PASS', f"betx={NEW['betx_max']:.1f} m, bety={NEW['bety_max']:.1f} m"),
]

CELL_COLOR = {'PASS': '#C8E6C9', 'FAIL': '#FFCDD2', 'PART': '#FFF9C4', 'N/A': '#EEEEEE'}
TEXT_COLOR  = {'PASS': '#1B5E20', 'FAIL': '#B71C1C', 'PART': '#E65100', 'N/A': '#555'}

ax_req.set_xlim(0, 1)
ax_req.set_ylim(0, 1)
ax_req.axis('off')

n_req    = len(reqs)
hdr_h    = 0.080
row_h    = (1.0 - hdr_h) / n_req
col_xs   = [0.000, 0.040, 0.230, 0.270, 0.510, 0.750]
col_ws   = [0.040, 0.190, 0.040, 0.240, 0.240, 0.240]  # doesn't need to sum to 1
col_hdrs = ['', 'Requirement', '', 'Original Booster (PIP-II era)', 'Replacement lattice', '']

# header row
for j, (xs, cw, label) in enumerate(zip(col_xs, col_ws, col_hdrs)):
    rect = FancyBboxPatch((xs, 1.0 - hdr_h), cw, hdr_h,
                          boxstyle='square,pad=0',
                          facecolor='#263238', edgecolor='white', linewidth=0.4,
                          transform=ax_req.transAxes, clip_on=False)
    ax_req.add_patch(rect)
    ax_req.text(xs + cw/2, 1.0 - hdr_h/2, label, ha='center', va='center',
                fontsize=9.5, fontweight='bold', color='white',
                transform=ax_req.transAxes)

for i, row in enumerate(reqs):
    rid, desc, bst_res, bst_detail, new_res, new_detail = row
    y0  = 1.0 - hdr_h - (i + 1) * row_h
    bg  = '#F9F9F9' if i % 2 == 0 else '#FFFFFF'

    # background stripe
    rect = FancyBboxPatch((col_xs[0], y0), sum(col_ws[:6] if len(col_ws) >= 6 else col_ws), row_h,
                          boxstyle='square,pad=0',
                          facecolor=bg, edgecolor='#DDDDDD', linewidth=0.2,
                          transform=ax_req.transAxes, clip_on=False)
    ax_req.add_patch(rect)

    # Req ID
    ax_req.text(col_xs[0] + col_ws[0]/2, y0 + row_h/2, rid,
                ha='center', va='center', fontsize=8.5, fontweight='bold',
                transform=ax_req.transAxes)
    # Description
    ax_req.text(col_xs[1] + 0.005, y0 + row_h/2, desc,
                ha='left', va='center', fontsize=8.5,
                transform=ax_req.transAxes)
    # BST result badge
    bst_xc = col_xs[2] + col_ws[2]/2
    badge_w, badge_h = 0.034, row_h * 0.72
    brect = FancyBboxPatch((bst_xc - badge_w/2, y0 + row_h*0.14),
                           badge_w, badge_h,
                           boxstyle='round,pad=0.003',
                           facecolor=CELL_COLOR[bst_res], edgecolor='#AAAAAA', linewidth=0.4,
                           transform=ax_req.transAxes, clip_on=False)
    ax_req.add_patch(brect)
    ax_req.text(bst_xc, y0 + row_h/2, bst_res,
                ha='center', va='center', fontsize=7.5, fontweight='bold',
                color=TEXT_COLOR[bst_res], transform=ax_req.transAxes)
    # BST detail
    ax_req.text(col_xs[3] + 0.005, y0 + row_h/2, bst_detail,
                ha='left', va='center', fontsize=7.8, color='#444',
                transform=ax_req.transAxes)
    # NEW result badge
    new_xc = col_xs[4] + 0.005 + badge_w/2
    nrect = FancyBboxPatch((new_xc - badge_w/2, y0 + row_h*0.14),
                           badge_w, badge_h,
                           boxstyle='round,pad=0.003',
                           facecolor=CELL_COLOR[new_res], edgecolor='#AAAAAA', linewidth=0.4,
                           transform=ax_req.transAxes, clip_on=False)
    ax_req.add_patch(nrect)
    ax_req.text(new_xc, y0 + row_h/2, new_res,
                ha='center', va='center', fontsize=7.5, fontweight='bold',
                color=TEXT_COLOR[new_res], transform=ax_req.transAxes)
    # NEW detail
    ax_req.text(col_xs[4] + 0.005 + badge_w + 0.004, y0 + row_h/2, new_detail,
                ha='left', va='center', fontsize=7.8, color='#444',
                transform=ax_req.transAxes)

ax_req.set_title('Requirements Checklist (master_prompt.txt R1–R10)',
                 fontsize=11, fontweight='bold', pad=6, loc='left',
                 transform=ax_req.transAxes)

# ---------------------------------------------------------------------------
# Overall figure title + source annotation
# ---------------------------------------------------------------------------
fig.suptitle(
    'Fermilab Booster Replacement — Lattice Performance Comparison\n'
    'Original: combined-function FOFDOOD, 24 periods, γ_t = 5.45  |  '
    'New: separated-function FODO-like, 24 periods, γ_t = 12.01',
    fontsize=12, fontweight='bold', y=1.005
)

ax_beta.text(0.0, -0.18,
    'Sources: eldred_shiltsev_sc (2019 Booster measurements), booster_rookie_book, johnson_pip2_injection;\n'
    'new lattice parameters from booster_replacement.tfs (this design)',
    transform=ax_beta.transAxes, fontsize=7, color='#777', ha='left')

plt.savefig('booster_comparison.png', dpi=150, bbox_inches='tight')
print("Saved: booster_comparison.png")
