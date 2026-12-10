#!/usr/bin/env python3
"""
Visualize Fermilab Booster replacement ring lattice geometry and optics.
Reads: booster_replacement.survey, booster_replacement.tfs
Writes: booster_replacement_lattice.png
"""
import re
import numpy as np
import matplotlib
matplotlib.use('Agg')  # non-interactive; remove this line to get a pop-up window
import matplotlib.pyplot as plt
import matplotlib.patches as mpatches
import matplotlib.gridspec as gridspec

# ---------------------------------------------------------------------------
# TFS parser
# ---------------------------------------------------------------------------
def parse_tfs(fname):
    col_names = []
    data = {}
    with open(fname) as fh:
        for line in fh:
            line = line.rstrip()
            if line.startswith('*'):
                col_names = line.split()[1:]
                data = {c: [] for c in col_names}
            elif line.startswith('$') or line.startswith('@') or not line.strip():
                continue
            elif col_names:
                tokens = re.findall(r'"[^"]*"|\S+', line)
                for i, c in enumerate(col_names):
                    if i < len(tokens):
                        data[c].append(tokens[i].strip('"'))
    return data

survey = parse_tfs("booster_replacement.survey")
optics = parse_tfs("booster_replacement.tfs")

# ---------------------------------------------------------------------------
# Survey geometry arrays  (prepend origin for path drawing)
# ---------------------------------------------------------------------------
x  = np.array([0.0] + [float(v) for v in survey['X']])
z  = np.array([0.0] + [float(v) for v in survey['Z']])
kw = ['MARKER'] + [v.strip('"') for v in survey['KEYWORD']]
nm = ['START']  + [v.strip('"') for v in survey['NAME']]

# ---------------------------------------------------------------------------
# Style maps
# ---------------------------------------------------------------------------
ELEM_COLOR = {
    'SBEND':      '#1565C0',
    'QUADRUPOLE': '#C62828',
    'SEXTUPOLE':  '#E65100',
    'RFCAVITY':   '#6A1B9A',
    'DRIFT':      '#BDBDBD',
    'MARKER':     None,
}
ELEM_LW = {
    'SBEND': 4.5, 'QUADRUPOLE': 4.5, 'SEXTUPOLE': 3,
    'RFCAVITY': 3, 'DRIFT': 1.5,
}
BAND_ALPHA = {'SBEND': 0.35, 'QUADRUPOLE': 0.45, 'SEXTUPOLE': 0.35, 'RFCAVITY': 0.35}

# ---------------------------------------------------------------------------
# Figure layout
# ---------------------------------------------------------------------------
fig = plt.figure(figsize=(19, 10))
gs  = gridspec.GridSpec(2, 2, figure=fig,
                         width_ratios=[1.05, 1], hspace=0.42, wspace=0.32)
ax_fp = fig.add_subplot(gs[:, 0])   # floor plan — full left column
ax_b  = fig.add_subplot(gs[0, 1])   # beta functions
ax_d  = fig.add_subplot(gs[1, 1])   # dispersion

# ---------------------------------------------------------------------------
# Floor plan
# ---------------------------------------------------------------------------
for i in range(1, len(x)):
    t     = kw[i]
    color = ELEM_COLOR.get(t)
    if color is None:
        continue
    lw = ELEM_LW.get(t, 2)
    ax_fp.plot([z[i-1], z[i]], [x[i-1], x[i]],
               color=color, linewidth=lw,
               solid_capstyle='round', solid_joinstyle='round')

# Mark injection point
minj_i = next((i for i, n in enumerate(nm) if n == 'MINJ'), None)
if minj_i is not None:
    ax_fp.scatter(z[minj_i], x[minj_i], s=200, zorder=6,
                  color='#00C853', marker='*', edgecolors='k', linewidths=0.6)

# Period boundary markers (MFB markers = start of regular/RF periods)
mfb_indices = [i for i, n in enumerate(nm) if n == 'MFB']
if mfb_indices:
    ax_fp.scatter(z[mfb_indices], x[mfb_indices],
                  s=20, color='#424242', zorder=5, marker='o', alpha=0.5)

ax_fp.set_aspect('equal')
ax_fp.set_xlabel('Z [m]', fontsize=11)
ax_fp.set_ylabel('X [m]', fontsize=11)
ax_fp.set_title('Ring Floor Plan (top view, 24 periods)', fontsize=12, fontweight='bold')
ax_fp.grid(True, alpha=0.22, linewidth=0.5)

legend_handles = [
    mpatches.Patch(color=ELEM_COLOR['SBEND'],      label='Dipole (SBEND)'),
    mpatches.Patch(color=ELEM_COLOR['QUADRUPOLE'], label='Quadrupole'),
    mpatches.Patch(color=ELEM_COLOR['SEXTUPOLE'],  label='Sextupole'),
    mpatches.Patch(color=ELEM_COLOR['RFCAVITY'],   label='RF Cavity'),
    mpatches.Patch(color=ELEM_COLOR['DRIFT'],      label='Drift'),
    plt.Line2D([0], [0], marker='*', color='#00C853', markersize=12,
               linestyle='', markeredgecolor='k', markeredgewidth=0.6,
               label='Injection point'),
]
ax_fp.legend(handles=legend_handles, loc='lower right', fontsize=9, framealpha=0.85)

# ---------------------------------------------------------------------------
# Optics data
# ---------------------------------------------------------------------------
s_arr = np.array([float(v) for v in optics['S']])
betx  = np.array([float(v) for v in optics['BETX']])
bety  = np.array([float(v) for v in optics['BETY']])
dx    = np.array([float(v) for v in optics['DX']])
kw_o  = [v.strip('"').upper() for v in optics['KEYWORD']]
l_o   = np.array([float(v) for v in optics['L']])

def magnet_band(ax, ymin_frac=0.0, ymax_frac=0.04):
    """Draw a coloured element-type band along the bottom of ax."""
    ylim = ax.get_ylim()
    yspan = ylim[1] - ylim[0]
    y0 = ylim[0] + ymin_frac * yspan
    y1 = ylim[0] + ymax_frac * yspan
    for s_exit, kw_e, l_e in zip(s_arr, kw_o, l_o):
        color = ELEM_COLOR.get(kw_e)
        alpha = BAND_ALPHA.get(kw_e)
        if color is None or alpha is None:
            continue
        ax.fill_betweenx([y0, y1], s_exit - l_e, s_exit,
                         color=color, alpha=alpha, linewidth=0)

# --- Beta functions ---
ax_b.plot(s_arr, betx, color='#1565C0', linewidth=1.5, label=r'$\beta_x$')
ax_b.plot(s_arr, bety, color='#C62828', linewidth=1.5, label=r'$\beta_y$')
ax_b.set_ylabel(r'$\beta$ [m]', fontsize=11)
ax_b.set_xlabel('s [m]', fontsize=11)
ax_b.set_title(r'Beta Functions  ($Q_x$=10.43, $Q_y$=9.40)', fontsize=11, fontweight='bold')
ax_b.legend(fontsize=10, loc='upper right')
ax_b.grid(True, alpha=0.25, linewidth=0.5)
ax_b.set_xlim(0, s_arr[-1])
magnet_band(ax_b, ymin_frac=0.0, ymax_frac=0.045)

# --- Dispersion ---
ax_d.plot(s_arr, dx, color='#2E7D32', linewidth=1.5)
ax_d.axhline(0, color='k', linewidth=0.6, linestyle='--', alpha=0.5)
ax_d.set_ylabel(r'$D_x$ [m]', fontsize=11)
ax_d.set_xlabel('s [m]', fontsize=11)
ax_d.set_title(r'Horizontal Dispersion  ($D_{x,\max}$=2.02 m)', fontsize=11, fontweight='bold')
ax_d.grid(True, alpha=0.25, linewidth=0.5)
ax_d.set_xlim(0, s_arr[-1])
magnet_band(ax_d, ymin_frac=0.0, ymax_frac=0.07)

fig.suptitle(
    'Fermilab Booster Replacement Ring — 474.2 m, 24 periods, 0.8 → 8 GeV protons',
    fontsize=13, fontweight='bold', y=1.005
)

plt.savefig('booster_replacement_lattice.png', dpi=150, bbox_inches='tight')
print("Saved: booster_replacement_lattice.png")
plt.show()
