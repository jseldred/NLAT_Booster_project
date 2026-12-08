---
title: Accelerator Technical Design Report for High-intensity Proton Accelerator Facility Project, J-PARC
authors: High-intensity Proton Accelerator Project Team (Center for Proton Accelerator Facility, Tokai Research Establishment, Japan Atomic Energy Research Institute, Tokai-mura, Naka-gun, Ibaraki-ken). Preface and Chapter 1 written by Yoshishige YAMAZAKI; Editor in Chief Yoshishige YAMAZAKI.
year: 2003 (March 2003; received January 31, 2003)
identifier: JAERI-Tech 2003-044; KEK Report 2002-13 (cover also carries JP0350116)
source_file: references/JPARC TDR.pdf
pages: 1-54
part: Front matter (cover, abstract, English table of contents, list of authors), Preface, and Chapter 1 "Overview" (Sections 1.1 to 1.6 with references). The Japanese-language table of contents (PDF 15-24) is not transcribed. Chapter 2 starts at PDF p. 55.
type: design report
topics: [j-parc, rcs, beam-parameters, transition-energy, fmc-lattice, apertures, space-charge, rf-acceleration]
---

# Accelerator Technical Design Report for J-PARC, part 1: front matter, contents, Chapter 1 Overview

PDF page = printed page + 32 for the numbered body pages (printed page "- 1 -" of the Preface is PDF p. 33; printed "- 22 -" is PDF p. 54). The front matter uses roman numerals: abstract "i" = PDF 3, Japanese abstract "ii" = PDF 4, English contents "iii" to "xi" = PDF 5-13, PDF 14 blank, Japanese contents "xiii" to "xxii" = PDF 15-24, list of authors "xxiii" to "xxix" = PDF 25-31, PDF 32 blank. All page references below are PDF pages.

## Summary

This is the second version (updated January 2003) of the J-PARC accelerator Technical Design Report (p. 35-36). The complex is a 400 MeV normal-conducting H⁻ linac (600 MeV with a superconducting extension for the ADS), a 3 GeV rapid-cycling synchrotron (RCS, 25 Hz, 1 MW, 348.333 m) and a 50 GeV main ring (MR, 0.3 Hz, 0.75 MW, 1567.5 m) (p. 3, 39, 49, 52). Chapter 1 gives the design logic:
- Why an RCS instead of a full-energy linac plus accumulator ring (AR): lower beam current (1/3 of a 1 GeV AR for the same power) and lower injection energy; at 400 MeV injection the allowed ratio of beam loss to beam current is 7.5 times that of an AR. Costs: large-aperture magnets, a strong RF system, ceramic vacuum chambers with RF shields, stranded coils, precise tracking of magnet families (p. 41-43).
- RCS lattice: three-fold symmetry with three long dispersion-free straights (RF; injection plus collimation; extraction), transition energy far above 3 GeV ($\gamma_t$ = 9.17, $\alpha$ = 0.012), bending-magnet gap 210 mm, small beta at the bends, physical aperture 486 π mm mrad, collimator 324, painting 216, so an emittance growth of 1.5 is allowed; Laslett tune shift 0.16 with a second harmonic RF (bunching factor 0.41) (p. 47-50).
- MR lattice: imaginary transition gamma ($\alpha$ = -0.001) by the missing-bend method, small beta modulation, dispersion-free straights (p. 51-52).
- RF: magnetic-alloy (FINEMET) loaded cavities giving over 50 kV/m (potentially over 100 kV/m), several times a ferrite cavity, which keeps the RCS RF system to a reasonable size (p. 50-51).

## Key numbers

| Quantity | Value | Units | Context | Page |
|---|---|---|---|---|
| RCS extraction energy | 3 | GeV | | 39, 49 |
| RCS injection energy | 400 | MeV | H⁻ from linac | 39 |
| RCS repetition rate | 25 | Hz | magnets oscillate sinusoidally at 25 Hz | 39, 49 |
| RCS beam intensity | 8.3 × 10¹³ | protons per pulse | | 49 |
| RCS average beam current | 333 | µA | | 39, 49 |
| RCS beam power | 1.0 | MW | | 49 |
| RCS circumference | 348.333 | m | | 49 |
| RCS magnetic rigidity | 3.18 to 12.76 | T m | 400 MeV to 3 GeV | 49 |
| RCS lattice | (3-cell FODO × 2 module arc + 3-cell straight) × 3 | - | three-fold symmetry, 27 cells | 49 |
| RCS typical tune | (6.68, 6.27) | - | (horizontal, vertical) | 49 |
| RCS momentum compaction factor | 0.012 | - | no transition below 3 GeV | 49 |
| RCS transition γ | 9.17 | - | | 49 |
| RCS bending magnets | 24 | - | | 49, 50 |
| RCS dipole field | 0.27 to 1.1 | T | injection to extraction | 49 |
| RCS bending gap height | 210 | mm | | 48, 50 |
| RCS bending good field region | 240 | mm | | 50 |
| RCS quadrupoles | 60 magnets, 7 families | - | 7 families of power supplies | 49, 50 |
| RCS max quadrupole gradient | 4.6 | T/m | | 49 |
| RCS quad bore diameter | 290, 330 (410 at inj/ext) | mm | | 50 |
| RCS sextupoles | 18 magnets, 3 families, bore 290, 330 mm | - | | 50 |
| RCS harmonic number | 2 | - | | 50 |
| RCS RF frequency | 1.36 to 1.86 | MHz | see Caveats | 50 |
| RCS RF voltage | 467 | kV | | 50 |
| RCS RF voltage per cavity | 42 (14 per gap) | kV | | 50 |
| RCS number of RF cavities | 11 (+1) | - | | 50 |
| RCS average circulating current | 9 to 12.4 | A | | 50 |
| RCS painting emittance at injection | 216 | π mm mrad | neutron (1 MW) cycle | 48, 50 |
| RCS collimator acceptance | 324 | π mm mrad | | 48, 50 |
| RCS physical aperture | 486 | π mm mrad | | 48, 50 |
| RCS emittance at extraction | 81 | π mm mrad | | 50 |
| RCS bunching factor / Laslett tune shift | 0.41 / 0.16 (with 2nd harmonic); 0.27 / 0.24 (without) | - | 1 MW | 50 |
| MA-loaded cavity field gradient | > 50 (potentially > 100) | kV/m | several times ferrite cavities | 50 |
| MR extraction energy | 50 | GeV | 30 or 40 GeV at most in Phase I | 34, 39, 52 |
| MR intensity | 3.3 × 10¹⁴ | ppp | | 52 |
| MR repetition | 0.3 | Hz | cycle 3.64 s in Fig. 1.3 | 39, 40, 52 |
| MR average current, power | 15 µA, 0.75 MW | | | 52 |
| MR circumference | 1567.5 | m | | 52 |
| MR rigidity | 12.8 to 170 | T m | | 52 |
| MR momentum compaction factor | -0.001 | - | imaginary $\gamma_T$ | 52 |
| MR bending magnets | 96, 5.85 m each, 0.143 to 1.9 T | | | 52 |
| MR quadrupoles | 216 in 11 families, max 18 T/m | | | 52 |
| MR harmonic number, RF | 9; 1.67 to 1.72 MHz; 280 kV; 6 cavities | | | 52 |
| Linac peak current | 50 | mA | | 39, 44 |
| Linac pulse length, rate | 500 µs, 50 Hz (25 Hz to RCS) | | | 39, 43, 44 |
| Chopping rate | 56 | % | | 39, 44 |
| Linac momentum spread requirement for RCS injection | Δp/p = ±0.1 (100 %) | % | | 45 |
| Linac 99 % normalized emittance | 3 to 5 | π mm mrad | | 46 |

## Content

### Front matter (p. 1-32)

- Cover (p. 1): "JAERI-Tech 2003-044", "KEK Report 2002-13", "JP0350116", title "Accelerator Technical Design Report for High-intensity Proton Accelerator Facility Project, J-PARC", "March 2003", "High-intensity Proton Accelerator Project Team", Japan Atomic Energy Research Institute. Copyright page (p. 2): © Japan Atomic Energy Research Institute, 2003.
- Abstract (p. 3, printed "i"): the complex comprises a 400 MeV room-temperature linac (600 MeV superconducting linac), a 3 GeV RCS and a 50 GeV synchrotron (MR). The 400 MeV beam is injected to the RCS and accelerated to 3 GeV; the 1 MW beam goes to the Materials Life Science Experimental Facility (pulsed spallation neutron source and muon source). Part of the beam goes to the MR, which provides 0.75 MW to the Nuclear and Fundamental Particle Experimental Facility or the Neutrino Production Target. The 600 MeV beam from the superconducting linac is used for the Nuclear Waste Transmutation Experiment. The report is based on the work of the Accelerator Group of the Project Team set up under the JAERI-KEK agreement. Received January 31, 2003. Keywords: Accelerator, Proton, Linac, Synchrotron, Neutron Source, Neutrino, Nuclear Physics, Particle Physics, Muon Science, Superconductivity.
- Japanese abstract (p. 4, printed "ii"): same content; address 〒319-1195 茨城県那珂郡東海村白方白根2-4.
- English table of contents (p. 5-13, printed "iii" to "xi"): transcribed in full below.
- Japanese table of contents (p. 15-24): not transcribed (duplicate).
- List of authors (p. 25-31, printed "xxiii" to "xxix"). In the scan, the page printed "xxviii" (PDF 30: Sections 8.4 to 9 and the editorial board) comes before "xxix" (PDF 31: the continuation of 4.2 RCS through 8.3), although the text of "xxvii" (PDF 29) continues on "xxix". Authors of the sections most relevant to ring lattice design:
  - Preface, 1 Overview: Yoshishige YAMAZAKI (p. 25).
  - 2.2.1 Introduction, 2.2.2 Beam Optics Design (RCS): Fumiaki NODA and Kenta SHIGAKI; 2.2.2.5 Fringe field effects and dynamic aperture: Alexander MOLODOJENTSEV (p. 25).
  - 2.2.3.1 Injection: Fumiaki NODA and Izumi SAKAI; 2.2.3.2 Beam Collimation: Kazami YAMAMOTO, Yoshiro IRIE, and Fumiaki NODA; 2.2.3.3 Extraction: Kenta SHIGAKI and Fumiaki NODA (p. 25).
  - 2.2.4 RF Acceleration: Masanobu YAMAMOTO, Eizi EZURA, Yoshinori HASHIMOTO, Chihiro OHMORI, Alexander SCHNASE, Akira TAKAGI, Fumihiko TAMURA, Tomonori UESUGI, and Masahito YOSHII (p. 25).
  - 2.2.5 Emittance Blow-up and Halo-formation: Ken TAKAYAMA, Toshikazu ADACHI, Susumu IGARASHI, Shinji MACHIDA, Fumiaki NODA, Kenta SHIGAKI, Yoshito SHIMOSAKI, Masashi SHIRAKATA, and Norio TANI (p. 25).
  - 2.3.1 MR Introduction: Yoshiharu MORI; 2.3.2 MR Beam Optics Design: Shinji MACHIDA, Alexander MOLODOJENTSEV, Yoshihiro ISHI, Shinji SHIBUYA, and Yoshiharu MORI (p. 26).
  - 3.2.1.1 Design of RCS Magnets: Norio TANI; 3.2.1.2 Resonant Network System: Fengqing ZHANG, Yasuhiro WATANABE, Shoichiro KOSEKI, Toshikazu ADACHI; 3.2.1.3 Eddy Current Effect: Norio TANI (p. 28).
  - 3.2.3 Vacuum System (RCS): Yoshio SAITO, Michikazu KINSHO, Daiji NISHIZAWA, Tomio KUBO, Takeshi TOYAMA, and Hiroshi TSUTSUI (p. 28).
  - 3.4 RF Acceleration System: Tomonori UESUGI, Yoshinori HASHIMOTO, Chihiro OHMORI, Masanobu YAMAMOTO, Akira TAKAGI, Yoshiharu MORI, Alexander SCHNASE, Masahito YOSHII, Eizi EZURA, and Fumihiko TAMURA (p. 29).
  - 4.2 RCS tunnel/layout: Hiromitsu SUZUKI, Kazami YAMAMOTO, Naoki HAYASHI, Kenta SHIGAKI, Jun-ichi KISHIRO, Michikazu KINSHO, Taihei SHIMADA, Fengqing ZHANG, Yasuhiro WATANABE, Norio TANI, Kenichiro KANAZAWA, Fumihiko TAMURA, Masanobu YAMAMOTO, Yoshiro IRIE, Daiji NISHIZAWA, and Fumiaki NODA (p. 29, 31).
  - Editorial Board (p. 30): Yoshishige YAMAZAKI (Editor in Chief); Kazuo HASEGAWA, Masanori IKEGAMI, Yosiro IRIE, Takao KATO, Hitoshi KOBAYASHI, Shinji MACHIDA, Yoshiharu MORI, Fumiaki NODA, Hiromitsu SUZUKI, Masahito TOMIZAWA, and Hiroshi YOSHIKAWA. Editorial Staff: Noriko KANAZAWA.

### Table of contents (English, p. 5-13)

Transcribed from the page images; the text layer had OCR errors that are corrected here. "PDF p." = printed page + 32 (offset checked at PDF 55 = printed 23, PDF 118 = printed 86, PDF 428 = printed 396, PDF 795 = printed 763). Chapter 10 entries "I." to "IX." are the sub-items of 10.3 as printed. The last listed page (763, PDF 795) is the start of "General Layout of the 50 GeV MR"; the PDF has 822 pages.

| Section | Title | Printed p. | PDF p. |
|---|---|---|---|
|  | Preface | 1 | 33 |
| 1 | Overview | 5 | 37 |
| 1.1 | Total System | 5 | 37 |
| 1.2 | Advantages and Disadvantages of the RCS versus AR | 9 | 41 |
| 1.3 | Features of the Linac Design | 11 | 43 |
| 1.4 | Features of the RCS Design | 15 | 47 |
| 1.5 | Features of the MR Design | 19 | 51 |
| 1.6 | Summary | 21 | 53 |
| 2 | Beam Dynamics Design | 23 | 55 |
| 2.1 | Linac | 23 | 55 |
| 2.1.1 | Fundamental Design | 23 | 55 |
| 2.1.2 | Ion Source, LEBT, RFQ | 32 | 64 |
| 2.1.3 | MEBT1, DTL, SDTL | 43 | 75 |
| 2.1.3.1 | MEBT1 | 43 | 75 |
| 2.1.3.1.1 | Beam-line Design | 43 | 75 |
| 2.1.3.1.2 | Chopper Design | 46 | 78 |
| 2.1.3.1.3 | Analysis on Unstable Particles | 47 | 79 |
| 2.1.3.1.4 | Buncher Design | 47 | 79 |
| 2.1.3.1.5 | Analyzer Line Design | 48 | 80 |
| 2.1.3.1.6 | Upgrade with an Anti-chopper | 48 | 80 |
| 2.1.3.1.7 | Beam Dynamics Simulation | 50 | 82 |
| 2.1.3.2 | DTL and SDTL | 51 | 83 |
| 2.1.3.2.1 | Introduction | 51 | 83 |
| 2.1.3.2.2 | Cell Geometry | 51 | 83 |
| 2.1.3.2.3 | DTL Tank Parameters | 52 | 84 |
| 2.1.3.2.4 | Focusing Design | 53 | 85 |
| 2.1.3.2.5 | Matching between the DTL and SDTL, and SDTL Tank Parameters | 56 | 88 |
| 2.1.3.2.6 | Beam Loading of a Chopped Beam | 58 | 90 |
| 2.1.3.2.7 | Beam Simulation | 58 | 90 |
| 2.1.4 | MEBT2, ACS | 60 | 92 |
| 2.1.4.1 | ACS | 60 | 92 |
| 2.1.4.2 | MEBT2 | 63 | 95 |
| 2.1.4.3 | Simulation from the DTL to the ACS | 66 | 98 |
| 2.1.5 | BT to 3-GeV Ring | 70 | 102 |
| 2.1.5.1 | Overview | 70 | 102 |
| 2.1.5.2 | Design Concept of L3BT Sections | 73 | 105 |
| 2.1.5.3 | Beam Collimation | 75 | 107 |
| 2.1.5.4 | Debuncher Design | 76 | 108 |
| 2.1.5.5 | Beam Simulation with Space Charge | 76 | 108 |
| 2.1.6 | Superconducting Linac and MEBT-3 | 79 | 111 |
| 2.1.6.1 | Design Overview of the Superconducting Linac Section | 79 | 111 |
| 2.1.6.2 | Beam Simulation of the Superconducting Linac Section | 80 | 112 |
| 2.1.6.3 | Design of the MEBT-3 (Medium Energy Beam Transport-3) | 80 | 112 |
| 2.2 | 3-GeV Rapid-Cycling Synchrotron (RCS) | 86 | 118 |
| 2.2.1 | Introduction | 86 | 118 |
| 2.2.2 | Beam Optics Design | 87 | 119 |
| 2.2.2.1 | Introduction | 87 | 119 |
| 2.2.2.2 | Tunability and Structure Resonance | 90 | 122 |
| 2.2.2.3 | Closed Orbit Distortion and Correction | 92 | 124 |
| 2.2.2.4 | Chromatic Behavior and Correction | 94 | 126 |
| 2.2.2.5 | Fringe Field Effects and Dynamic Aperture | 95 | 127 |
| 2.2.2.5.1 | Introduction | 95 | 127 |
| 2.2.2.5.2 | What is the Subject of the Investigation | 96 | 128 |
| 2.2.2.5.3 | Dynamic Aperture of the 3GeV RC-synchrotron | 99 | 131 |
| 2.2.3 | Injection, Beam Collimation and Extraction | 108 | 140 |
| 2.2.3.1 | Injection | 108 | 140 |
| 2.2.3.1.1 | Introduction | 108 | 140 |
| 2.2.3.1.2 | Parameters for Painting Injection | 108 | 140 |
| 2.2.3.1.3 | Design of the Bump Magnets System | 109 | 141 |
| 2.2.3.1.3.1 | Outline of the Injection Bump Orbit | 109 | 141 |
| 2.2.3.1.3.2 | Fixed Closed-orbit Bump Magnets at the Injection Period | 109 | 141 |
| 2.2.3.1.3.3 | Horizontal Painting Bump Magnets | 110 | 142 |
| 2.2.3.1.3.4 | Vertical Painting Magnets | 110 | 142 |
| 2.2.3.1.4 | Design of the Magnetic Field | 111 | 143 |
| 2.2.3.1.4.1 | Magnetic Stripping of H⁻ Ions | 111 | 143 |
| 2.2.3.1.4.2 | Fraction of Excited H⁰ | 112 | 144 |
| 2.2.3.1.4.3 | Trajectory of Stripped Electrons | 113 | 145 |
| 2.2.3.1.4.4 | β and Tune Modulation by Bump Orbit | 113 | 145 |
| 2.2.3.2 | Collimator System Design | 116 | 148 |
| 2.2.3.2.1 | Overview | 116 | 148 |
| 2.2.3.2.2 | Collimator System Design | 116 | 148 |
| 2.2.3.2.3 | Simulation Results | 117 | 149 |
| 2.2.3.2.4 | Conclusion | 119 | 151 |
| 2.2.3.3 | Extraction | 121 | 153 |
| 2.2.3.3.1 | Overall Design | 121 | 153 |
| 2.2.3.3.2 | Kicker Magnet Layout | 122 | 154 |
| 2.2.3.3.3 | Septum Magnet Layout | 123 | 155 |
| 2.2.4 | RF Acceleration | 124 | 156 |
| 2.2.4.1 | RF Voltage Program | 124 | 156 |
| 2.2.4.2 | Longitudinal Emittance Control | 128 | 160 |
| 2.2.4.3 | Beam Loading | 135 | 167 |
| 2.2.4.4 | Beam Loading Compensation | 138 | 170 |
| 2.2.4.5 | Transient Beam Loading | 138 | 170 |
| 2.2.5 | Emittance Blow-up and Halo-formation | 140 | 172 |
| 2.2.5.1 | Introduction | 140 | 172 |
| 2.2.5.2 | Machine Model | 140 | 172 |
| 2.2.5.3 | Computer Simulation and Code Benchmarking | 141 | 173 |
| 2.2.5.4 | Physics of Emittance Blow-up and Halo-formation | 147 | 179 |
| 2.2.5.5 | Beam Intensity and Tune | 178 | 210 |
| 2.2.5.6 | Conclusion | 181 | 213 |
| 2.2.6 | Beam Transport to Neutron and Muon Production Targets | 183 | 215 |
| 2.2.6.1 | Layout | 183 | 215 |
| 2.2.6.2 | Beam Optics | 183 | 215 |
| 2.2.6.3 | Distortion of Beam Orbit | 185 | 217 |
| 2.2.6.4 | Beam Loss | 186 | 218 |
| 2.2.7 | Beam Transport to 50-GeV MR | 193 | 225 |
| 2.3 | 50-GeV Main Ring | 200 | 232 |
| 2.3.1 | Introduction | 200 | 232 |
| 2.3.2 | Beam Optics Design | 204 | 236 |
| 2.3.2.1 | Basic Focusing Channel | 204 | 236 |
| 2.3.2.2 | Emittance and Acceptance | 206 | 238 |
| 2.3.2.3 | Tuning Knobs and its Optimization | 206 | 238 |
| 2.3.2.4 | COD Correction | 208 | 240 |
| 2.3.2.5 | Chromaticity Correction and Dynamic Aperture | 210 | 242 |
| 2.3.2.6 | Fringe Fields and Dynamic Aperture of 50GeV MR | 212 | 244 |
| 2.3.2.6.1 | Analysis of the Working Point | 212 | 244 |
| 2.3.2.6.2 | Intrinsic Sources of Magnetic Field Non-linearities / Order of Map | 214 | 246 |
| 2.3.2.6.3 | Changing of the Linear Properties of MR and 'detuning' Effects | 216 | 248 |
| 2.3.2.6.4 | Analysis of Dynamic Aperture | 218 | 250 |
| 2.3.2.6.5 | Conclusion | 222 | 254 |
| 2.3.3 | Injection, Beam Collimation | 223 | 255 |
| 2.3.4 | Fast Extraction | 228 | 260 |
| 2.3.5 | Slow Extraction | 236 | 268 |
| 2.3.5.1 | Introduction | 236 | 268 |
| 2.3.5.2 | Slow Extraction Scheme | 236 | 268 |
| 2.3.5.3 | Beam Loss Calculation at the ESS Wires | 237 | 269 |
| 2.3.5.4 | Concluding Remarks | 240 | 272 |
| 2.3.6 | RF Acceleration | 241 | 273 |
| 2.3.6.1 | RF Voltage Program | 241 | 273 |
| 2.3.6.2 | Emittance Control | 243 | 275 |
| 2.3.6.3 | Longitudinal Beam Loading | 246 | 278 |
| 2.3.6.4 | Transient Beam Loading | 247 | 279 |
| 2.3.7 | Emittance Growth, Beam Instability | 248 | 280 |
| 2.3.7.1 | Space Charge Effects | 248 | 280 |
| 2.3.8 | Electron Proton Two Stream Instability | 253 | 285 |
| 2.3.8.1 | Electron Cloud Build-up and e-p Instability | 253 | 285 |
| 2.3.8.2 | Secondary Electron Emission from Metals and Graphites | 259 | 291 |
| 2.3.8.2.1 | Sample Materials | 259 | 291 |
| 2.3.8.2.2 | Experimental Set-up and the Conditions | 259 | 291 |
| 2.3.8.2.3 | Measurement of Secondary Electron Yields and Surface Analyses | 260 | 292 |
| 2.3.8.2.4 | Summary | 265 | 297 |
| 3 | Component Design, R&D Strategy & Results, Construction Status | 266 | 298 |
| 3.1 | Linac | 266 | 298 |
| 3.1.1 | Ion Source | 266 | 298 |
| 3.1.2 | Accelerating Structure and Beam Transport | 278 | 310 |
| 3.1.2.1 | LEBT | 278 | 310 |
| 3.1.2.2 | RFQ | 281 | 313 |
| 3.1.2.3 | MEBT1 | 287 | 319 |
| 3.1.2.3.1 | Buncher | 287 | 319 |
| 3.1.2.3.2 | Chopper | 289 | 321 |
| 3.1.2.3.3 | Scraper | 292 | 324 |
| 3.1.2.3.4 | Beam Monitors | 292 | 324 |
| 3.1.2.3.5 | Magnets for the MEBT1 | 293 | 325 |
| 3.1.2.3.6 | Alignment | 297 | 329 |
| 3.1.2.3.7 | Beam Test | 297 | 329 |
| 3.1.2.4 | DTL, SDTL | 299 | 331 |
| 3.1.2.4.1 | Rf and Mechanical Features of the DTL and SDTL Tanks | 299 | 331 |
| 3.1.2.4.2 | RF Contactor | 299 | 331 |
| 3.1.2.4.3 | Vacuum and rf Properties of the Test Tank | 300 | 332 |
| 3.1.2.4.4 | Quadrupole Magnet for the DTL | 301 | 333 |
| 3.1.2.4.5 | Specification of all the Q-magnets | 306 | 338 |
| 3.1.2.4.6 | Quadrupole Doublets for the SDTL | 307 | 339 |
| 3.1.2.4.7 | Pulsed-current Power Supply | 309 | 341 |
| 3.1.2.4.8 | Breakdown Test of the Copper Electrode | 309 | 341 |
| 3.1.2.4.9 | Input-coupler for the DTL and SDTL | 310 | 342 |
| 3.1.2.4.10 | High-power Test of a Model Tank and SDTL | 311 | 343 |
| 3.1.2.4.11 | Assembling of DTs for the First Tank of the DTL | 313 | 345 |
| 3.1.2.4.12 | Field Stability in the DTL Tank During Operation | 313 | 345 |
| 3.1.2.5 | ACS | 316 | 348 |
| 3.1.2.5.1 | Cavity Fabrication | 317 | 349 |
| 3.1.2.5.2 | Cavity Design | 318 | 350 |
| 3.1.2.6 | Superconducting Linac | 322 | 354 |
| 3.1.2.6.1 | General | 322 | 354 |
| 3.1.2.6.2 | Lorentz Detuning and RF Control for Pulsed Operation | 324 | 356 |
| 3.1.2.6.3 | Cavity Design | 326 | 358 |
| 3.1.2.6.4 | Input Coupler | 326 | 358 |
| 3.1.2.6.5 | Cavity Fabrication | 327 | 359 |
| 3.1.2.6.6 | Cryomodule | 329 | 361 |
| 3.1.2.6.7 | Cryogenics | 331 | 363 |
| 3.1.2.7 | BT to RCS | 333 | 365 |
| 3.1.2.8 | Alignment | 337 | 369 |
| 3.1.3 | RF Power Source | 341 | 373 |
| 3.1.3.1 | Overview | 341 | 373 |
| 3.1.3.2 | 324-MHz Klystron | 347 | 379 |
| 3.1.3.3 | 972-MHz Klystron | 354 | 386 |
| 3.1.3.4 | Klystron Power Supply | 359 | 391 |
| 3.1.3.5 | Waveguides | 364 | 396 |
| 3.1.3.5.1 | Waveguide Layout | 364 | 396 |
| 3.1.3.5.2 | Components of the Waveguide System | 365 | 397 |
| 3.1.3.6 | RF Drive and Control System | 369 | 401 |
| 3.1.3.6.1 | RF Reference Distribution System | 369 | 401 |
| 3.1.3.6.2 | Digital Rf Feedback System | 372 | 404 |
| 3.1.3.6.3 | Test of Feedback System | 375 | 407 |
| 3.1.3.7 | Chopper Driving System | 376 | 408 |
| 3.1.4 | Vacuum System | 378 | 410 |
| 3.1.4.1 | Ion Source and LEBT, RFQ, MEBT | 378 | 410 |
| 3.1.4.2 | DTL, SDTL, Periodic-reverse Electrolytic Copper Plating | 381 | 413 |
| 3.1.4.3 | ACS | 384 | 416 |
| 3.1.5 | Beam Instrumentation | 385 | 417 |
| 3.1.5.1 | Beam Instrumentation Layout Around the LINAC | 385 | 417 |
| 3.1.5.2 | Beam Position Monitor (BPM) | 386 | 418 |
| 3.1.5.3 | Beam Current Monitor | 389 | 421 |
| 3.1.5.4 | Beam Phase Monitor | 389 | 421 |
| 3.1.5.5 | Beam Profile Monitor | 391 | 423 |
| 3.1.5.6 | Beam Loss Monitor | 392 | 424 |
| 3.1.5.7 | The Monitors under Designing | 394 | 426 |
| 3.1.5.8 | Conclusion | 394 | 426 |
| 3.2 | RCS | 396 | 428 |
| 3.2.1 | Magnets and Power Supplies | 396 | 428 |
| 3.2.1.1 | Design of RCS Magnets | 396 | 428 |
| 3.2.1.2 | Resonant Network System | 403 | 435 |
| 3.2.1.3 | Eddy Current Effect | 411 | 443 |
| 3.2.2 | Injection, Beam Collimation, Extraction | 418 | 450 |
| 3.2.2.1 | Research and Development of Long-lived Thick Carbon Stripper Foils | 418 | 450 |
| 3.2.2.2 | Kickers | 429 | 461 |
| 3.2.2.2.1 | Design Concept | 430 | 462 |
| 3.2.2.2.2 | Magnet | 431 | 463 |
| 3.2.2.2.3 | Power Supply | 432 | 464 |
| 3.2.2.2.4 | Transverse Emittance Increment | 433 | 465 |
| 3.2.2.2.5 | Possibility of Up-grade | 434 | 466 |
| 3.2.2.3 | Septum Magnets | 435 | 467 |
| 3.2.2.4 | Bump Magnets | 437 | 469 |
| 3.2.2.4.1 | Introduction | 437 | 469 |
| 3.2.2.4.2 | Closed Orbit Bump Magnets | 437 | 469 |
| 3.2.2.4.3 | Painting Bump Magnets | 437 | 469 |
| 3.2.2.4.4 | Septum Magnets | 438 | 470 |
| 3.2.2.5 | Collimator Hardware Design | 440 | 472 |
| 3.2.2.5.1 | Radiation Shield Design of Collimator | 440 | 472 |
| 3.2.2.5.2 | 3GeV RCS Beam Collimator Design | 441 | 473 |
| 3.2.2.6 | H⁰ Beam Dump System | 444 | 476 |
| 3.2.2.6.1 | Overview | 444 | 476 |
| 3.2.2.6.2 | Heating Design | 445 | 477 |
| 3.2.3 | Vacuum System | 447 | 479 |
| 3.2.3.1 | Vacuum Chamber | 447 | 479 |
| 3.2.3.2 | Alumina Ceramic Duct | 447 | 479 |
| 3.2.3.3 | RF Shield and TiN Coating | 449 | 481 |
| 3.2.3.4 | Vacuum Pumps and Components | 451 | 483 |
| 3.2.4 | Beam Instrumentation | 453 | 485 |
| 3.2.4.1 | Introduction | 453 | 485 |
| 3.2.4.2 | Current Monitor | 454 | 486 |
| 3.2.4.2.1 | Intensity Monitor | 454 | 486 |
| 3.2.4.2.2 | Bunch Monitor | 455 | 487 |
| 3.2.4.3 | Beam Loss Monitor | 455 | 487 |
| 3.2.4.3.1 | Ionization Type | 455 | 487 |
| 3.2.4.3.2 | Color Scintillator Type | 456 | 488 |
| 3.2.4.4 | Beam Position Monitor | 456 | 488 |
| 3.2.4.4.1 | Pickup Electrode | 456 | 488 |
| 3.2.4.4.2 | Signal Processing | 457 | 489 |
| 3.2.4.4.2.1 | Heterodyne Processing | 458 | 490 |
| 3.2.4.4.2.2 | Log-Amp Method | 459 | 491 |
| 3.2.4.4.2.3 | Digital Processing | 459 | 491 |
| 3.2.4.5 | Beam Profile Monitor | 460 | 492 |
| 3.2.4.5.1 | Destructive Beam Profile Monitor | 460 | 492 |
| 3.2.4.5.2 | Non-destructive Beam Profile Monitor | 461 | 493 |
| 3.2.4.6 | Tune Monitor | 461 | 493 |
| 3.2.5 | Beam Transport Components to Neutron and Muon Production Targets | 464 | 496 |
| 3.2.5.1 | Magnets | 464 | 496 |
| 3.2.5.2 | Beam Monitors | 464 | 496 |
| 3.2.5.3 | Vacuum Components | 464 | 496 |
| 3.2.5.4 | Beam Collimators | 465 | 497 |
| 3.2.5.5 | Beam Dump | 466 | 498 |
| 3.2.5.6 | Beam Line inside the Material and Life Science Facility | 467 | 499 |
| 3.2.6 | Beam Transport Components to 50-GeV Synchrotron | 486 | 518 |
| 3.2.6.1 | General | 486 | 518 |
| 3.2.6.2 | Magnets and Power Supply | 489 | 521 |
| 3.2.6.3 | Vacuum System | 490 | 522 |
| 3.2.6.4 | Monitor System | 490 | 522 |
| 3.2.6.5 | Beam Scraper | 490 | 522 |
| 3.3 | 50GeV MR | 491 | 523 |
| 3.3.1 | Magnets and Power Supplies | 491 | 523 |
| 3.3.1.1 | Magnets | 491 | 523 |
| 3.3.1.2 | Power Supplies | 500 | 532 |
| 3.3.2 | Injection, Extraction, Beam Collimation, Beam Abort, Beam Dump | 509 | 541 |
| 3.3.2.1 | Kicker | 509 | 541 |
| 3.3.2.2 | Septum | 516 | 548 |
| 3.3.2.2.1 | Types of Septum Magnet | 516 | 548 |
| 3.3.2.2.2 | Slow Extraction Septum Magnet | 516 | 548 |
| 3.3.2.2.3 | Fast Extraction Septum Magnet | 516 | 548 |
| 3.3.2.2.4 | Electrostatic Septum | 520 | 552 |
| 3.3.2.3 | Beam Halo Scraper | 524 | 556 |
| 3.3.2.4 | Beam Abort and Dump | 527 | 559 |
| 3.3.3 | Vacuum System | 529 | 561 |
| 3.3.3.1 | Standard Vacuum Chamber | 529 | 561 |
| 3.3.3.2 | Vacuum Chamber in Dipole and Quadrupole Magnets | 529 | 561 |
| 3.3.3.3 | Bellows | 531 | 563 |
| 3.3.3.4 | Surface Treatment of Vacuum Chambers | 532 | 564 |
| 3.3.4 | Beam Instrumentation | 534 | 566 |
| 3.3.4.1 | Introduction | 534 | 566 |
| 3.3.4.2 | Current Monitor | 535 | 567 |
| 3.3.4.3 | Beam Loss Monitor | 536 | 568 |
| 3.3.4.4 | Beam Position Monitor (BPM) | 537 | 569 |
| 3.3.4.5 | Beam Profile Monitor | 539 | 571 |
| 3.3.4.6 | Summary | 541 | 573 |
| 3.4 | RF Acceleration System | 543 | 575 |
| 3.4.1 | Synchrotron Cavities | 543 | 575 |
| 3.4.1.1 | Magnetic Alloy | 543 | 575 |
| 3.4.1.2 | Cut Core | 545 | 577 |
| 3.4.1.3 | Cooling | 546 | 578 |
| 3.4.1.4 | The MR Cavity | 547 | 579 |
| 3.4.1.5 | The RCS Cavity | 548 | 580 |
| 3.4.2 | RF Power Amplifier | 549 | 581 |
| 3.4.3 | Anode Power Supply | 552 | 584 |
| 3.4.4 | Radio-frequency Signal Generator | 553 | 585 |
| 3.4.5 | Beam Control | 555 | 587 |
| 3.4.5.1 | Orbit Control | 555 | 587 |
| 3.4.5.2 | Phase Control | 556 | 588 |
| 3.4.5.3 | RF Feed-forward System | 557 | 589 |
| 3.5 | Synchronization | 561 | 593 |
| 4 | Tunnel Design, Component Layout, Maintenance Scenario | 564 | 596 |
| 4.1 | Linac | 564 | 596 |
| 4.1.1 | Tunnel Design | 564 | 596 |
| 4.1.2 | Component Layout | 564 | 596 |
| 4.1.3 | Maintenance Scenario | 565 | 597 |
| 4.2 | RCS | 570 | 602 |
| 4.2.1 | Tunnel Design | 570 | 602 |
| 4.2.2 | Component Layout | 571 | 603 |
| 4.2.3 | Maintenance Scenario | 574 | 606 |
| 4.3 | MR | 575 | 607 |
| 4.3.1 | Tunnel Design | 575 | 607 |
| 4.3.2 | Component Layout | 579 | 611 |
| 4.3.3 | Maintenance Scenario | 580 | 612 |
| 5 | Control System | 582 | 614 |
| 5.1 | Introduction | 582 | 614 |
| 5.2 | EPICS | 583 | 615 |
| 5.2.1 | Basic Architecture of the Control System | 583 | 615 |
| 5.2.2 | What is EPICS | 584 | 616 |
| 5.2.3 | Usable Modules for Device Control | 584 | 616 |
| 5.3 | Network | 585 | 617 |
| 5.3.1 | Functional Requirements | 585 | 617 |
| 5.3.2 | Preliminary Design of the Control Network | 586 | 618 |
| 5.4 | Higher Level Applications and Operator Interface | 588 | 620 |
| 5.4.1 | Application Software on IOC | 588 | 620 |
| 5.4.2 | Application on Client | 588 | 620 |
| 5.4.3 | Features of Application Development Environment (ADE) | 590 | 622 |
| 5.4.4 | Basic Operational Applications | 590 | 622 |
| 5.5 | Database | 591 | 623 |
| 5.5.1 | General Requirements | 591 | 623 |
| 5.5.2 | Use of EPICS Database and DBMS in the Joint Project | 592 | 624 |
| 5.6 | Personnel Protection System | 593 | 625 |
| 6 | Timing System | 596 | 628 |
| 6.1 | Basic Design | 596 | 628 |
| 6.2 | Timing Chart of each Accelerator | 597 | 629 |
| 7 | Building, Cooling Water, Electricity, Air-conditioning | 603 | 635 |
| 7.1 | Linac | 603 | 635 |
| 7.1.1 | Building | 603 | 635 |
| 7.1.2 | Cooling Water | 604 | 636 |
| 7.1.3 | Electricity | 604 | 636 |
| 7.1.4 | Air-conditioning | 604 | 636 |
| 7.2 | RCS | 616 | 648 |
| 7.2.1 | Building | 616 | 648 |
| 7.2.2 | Utilities | 621 | 653 |
| 7.2.2.1 | Electric Power | 621 | 653 |
| 7.2.2.2 | Cooling Water | 621 | 653 |
| 7.2.2.3 | Air-conditioning System | 621 | 653 |
| 7.3 | MR | 622 | 654 |
| 7.3.1 | Carrying Buildings | 622 | 654 |
| 7.3.2 | Power Supply Building and Electric Powers | 622 | 654 |
| 7.3.3 | Machine Buildings, Cooling Water and Air-conditioning | 623 | 655 |
| 8 | Radiation Safety | 626 | 658 |
| 8.1 | Introduction | 626 | 658 |
| 8.1.1 | Design Principle | 626 | 658 |
| 8.1.2 | Evaluation of Radiation and Radioactivity | 626 | 658 |
| 8.2 | Shielding Design for the Linac | 628 | 660 |
| 8.2.1 | Beam Loss Assumption | 628 | 660 |
| 8.2.2 | Bulk Shielding Calculations | 629 | 661 |
| 8.2.3 | Activation of Air in the Tunnel | 629 | 661 |
| 8.2.4 | Activation of the Cooling Water | 631 | 663 |
| 8.3 | 3-GeV Synchrotron | 632 | 664 |
| 8.3.1 | Bulk Shield Calculations | 632 | 664 |
| 8.3.2 | Activation of Air and Cooling Water in the Tunnel | 635 | 667 |
| 8.4 | 50-GeV Synchrotron | 635 | 667 |
| 8.4.1 | Dose Evaluation on the Ground Surface and the Site Boundary | 635 | 667 |
| 8.4.2 | Shielding Wall Design of the 3-50 BT Line | 636 | 668 |
| 8.4.3 | Further Items for the Radiation Safety Design | 636 | 668 |
| 8.5 | Proton Beam Line between 3-GeV RCS and Materials and Life Science Facility | 638 | 670 |
| 8.6 | Annual Production of Radioactive Gas and Liquid and the Annual Total Exhaust | 641 | 673 |
| 8.7 | Effective Dose due to an Abnormal Incident | 641 | 673 |
| 9 | Schedule and Commissioning Strategy | 643 | 675 |
| 9.1 | Schedule | 643 | 675 |
| 9.2 | Commissioning Strategy | 644 | 676 |
| 9.2.1 | Beam Parameters for Commissioning | 644 | 676 |
| 9.2.2 | Timing System | 645 | 677 |
| 9.2.3 | Machine Protect/Others | 646 | 678 |
| 10 | PARAMETER LIST | 647 | 679 |
| 10.1 | LINAC | 647 | 679 |
| 10.1.1 | General | 647 | 679 |
| 10.1.2 | Ion Source | 650 | 682 |
| 10.1.3 | LEBT | 651 | 683 |
| 10.1.4 | RFQ | 655 | 687 |
| 10.1.5 | MEBT1 | 657 | 689 |
| 10.1.6 | DTL | 668 | 700 |
| 10.1.7 | SDTL | 673 | 705 |
| 10.1.8 | MEBT2 | 679 | 711 |
| 10.1.9 | ACS | 685 | 717 |
| 10.1.10 | L3BT | 691 | 723 |
| 10.1.11 | RF Power Source | 700 | 732 |
| 10.2 | 3 GeV Rapid-cycling Synchrotron Parameters and Specifications | 705 | 737 |
| 10.2.1 | General | 705 | 737 |
| 10.2.2 | Optics and Dynamics | 708 | 740 |
| 10.2.3 | Magnets and Power Supplies | 710 | 742 |
| 10.2.4 | Injection | 715 | 747 |
| 10.2.5 | Collimator | 718 | 750 |
| 10.2.6 | Extraction | 719 | 751 |
| 10.2.7 | RF Cavity | 723 | 755 |
| 10.2.8 | Beam Monitors | 727 | 759 |
| 10.2.9 | Vacuum System | 731 | 763 |
| 10.3 | 50 GeV MR Parameters and Specifications | 733 | 765 |
| I. | General | 734 | 766 |
| II. | Optics and Dynamics | 737 | 769 |
| III. | Magnets and Power Supplies | 739 | 771 |
| IV. | RF System | 745 | 777 |
| V. | Slow Extraction | 749 | 781 |
| VI. | Vacuum System | 751 | 783 |
| VII. | Beam Monitors | 754 | 786 |
| VIII. | Tunnel and Radiation Shield | 756 | 788 |
| IX. | General Layout of the 50 GeV MR | 763 | 795 |

### Preface (p. 33-36)

- Purpose of the TDR (p. 33): (1) make all accelerator components consistent with each other, checked by all subgroups; (2) present the report to the accelerator technical advisory committee (TAC); (3) put the design on record. The TDR is put on the web and updated during construction. The project is now called J-PARC (Japan Proton Accelerator Research Complex).
- Facility (p. 33): a 600 MeV linac, a 3 GeV RCS and a 50 GeV MR (Fig. 0.1). Half of the 400 MeV beam pulses from the linac go to the RCS; the other half are accelerated to 600 MeV in the superconducting (SC) linac. The RCS provides 1 MW at 25 Hz to the pulsed spallation neutron area. The MR provides 15 µA with a period of 3 s, slowly extracted to the fundamental and nuclear physics area or fast extracted to the neutrino production target. The 600 MeV beam goes to the ADS (accelerator-driven nuclear waste transmutation system) area. The muon-production target and the neutron-production target are in series; 10 % of the beam power is used for muon production. The nuclear physics area serves hypernuclei and kaon rare decay experiments. Neutrinos go to SuperKamiokande, 300 km away (long-baseline experiment).
- Joint project of JAERI and KEK at the JAERI/Tokai site; it evolved from the JAERI Neutron Science Project (NSP) [5, 6] and the KEK Japan Hadron Facility (JHF) [7-10], which itself evolved from the Japan Hadron Project (JHP) [11] (p. 33-34).
- Fig. 0.1 (p. 34), "Configuration of the accelerator complex": schematic (no scale) showing the 400 MeV linac (normal conducting), the 400-600 MeV linac (superconducting) feeding "R&D for Nuclear Transmutation", the 3 GeV PS (333 µA, 25 Hz) of triangular shape, the 3 GeV PS Experimental Area, the 50 GeV PS (15 µA), the 50 GeV PS Experimental Area, and "Neutrinos to SuperKamiokande".
- Schedule (p. 34): Phase I approved for construction from April 2001, to be completed by March 2007. In Phase I the linac is built only for RCS injection (400 MeV), so only a preliminary ADS experiment is possible; the 50 GeV synchrotron will run at 30 GeV or 40 GeV at most; the neutrino target area is not built in Phase I. The full power system is built for the pulsed spallation neutron source. Approval of Phase II is to be sought for the neutrino and ADS experiments.
- Organisation (p. 34-35): about 300 staff from the two institutes in the Project Team under one Project Director, in eight groups including the accelerator group. Accelerator staff: 109 including 5 postdoctoral fellows, plus 29 with other duties. Mesh structure: groups by speciality (RF, vacuum, magnet, ...; e.g. one RF group for both RCS and MR, one vacuum group for linac, RCS and MR) and by machine.
- History (p. 35): construction of the low-energy front 60 MeV linac [4] started at KEK with the JFY1998 supplementary budget for JHF. JAERI support from 2000. Half of the remaining 200 MeV linac components contracted by end of JFY2001 (four-year contracts). Major MR components (bending magnets, quadrupoles, their power supplies, some RF systems) contracted by end of JFY2001.
- Versions (p. 35-36): first TDR version presented to the A-TAC on May 21, 2002. Components already ordered were described in detail there. RCS major components were not yet contracted, and "the basic design for the RCS, including the lattice design, has been drastically changed in 2001", so some RCS components were only described conceptually in version 1. This second version was updated in January 2003 after "many significant changes and improvements", including the RCS lattice design and the injection design. The TDR is to be updated until the end of construction.

### 1 Overview

#### 1.1 Total System (p. 37-41)

Requirements (p. 37):
1. 1 MW beam at 25 Hz with a pulse length less than 1 µs for pulsed spallation neutrons. For efficient spallation neutron production the beam energy should be above several hundred MeV and below several GeV.
2. Several ten GeV beams with 0.75 MW for nuclear and particle physics, extracted both slowly and fast.

- The present (2003) beam power front is about 0.1 to 0.2 MW both for ~1 GeV and for several ten GeV machines (Fig. 1.1); the authors suggest technical reasons for this (Sec. 1.2) (p. 37).
- For requirement 2) a cascade is most suitable; the first large-scale cascade was the KEK-PS (40 MeV linac, 500 MeV booster synchrotron, 12 GeV PS). To raise the power one must raise both extraction energy (power) and injection energy (current, by easing space charge at injection). MR extraction energy chosen as 50 GeV, injection energy 3 GeV. The 50 GeV choice weighs site area, cost per scientific output, and the ratio of extraction to injection energy (p. 37).
- The RCS energy of 3 GeV is ideal for spallation neutrons, whose production efficiency starts to decrease at this energy; this was used to choose the RCS energy. The project looks like a scale-up of the KEK-PS (p. 37-38).

Fig. 1.1 (p. 38), "Beam energy, beam current, and beam power of world's proton machines". Log-log plot, horizontal axis Energy (GeV) from 0.1 to 10000, vertical axis Current (µA) from 0.01 to 10000. Symbols: square = proposed, triangle = under construction, open and filled circles = existing. Two dashed diagonal lines of constant power labelled 1 MW (upper) and 0.1 MW (lower). Two shaded regions labelled "Materials-Life Sciences" (low energy) and "Nuclear-Particle Physics" (high energy). An arrow labelled "Power" points toward higher power. Points (read from figure, approx.):

| Machine | Energy (GeV) | Current (µA) | Symbol |
|---|---|---|---|
| ESS | ~1.3 | ~3500 | proposed |
| SNS | ~1 | ~2000 | under construction |
| PSI (CW) | ~0.6 | ~1500 | existing |
| This Project 3 GeV | 3 | ~350 | under construction |
| ISIS | ~0.8 | ~200 | existing |
| TRIUMF | ~0.5 | ~200 | existing |
| IPNS | ~0.45 | ~14 | existing |
| KEK-500MeV Booster | 0.5 | ~6 | existing (open circle) |
| This Project 50 GeV | 50 | ~20 | under construction |
| AGS | ~30 | ~4.5 | existing |
| CERN-PS | ~26 | ~2 | existing |
| FNAL-MI | ~120 | ~1 | existing |
| SPS | ~400 | ~0.3 | existing |
| KEK-12GeV PS | 12 | ~0.3 | existing (open circle) |
| U70 | ~70 | ~0.25 | existing |
| Tevatron | ~1000 | ~0.1 | existing |

The 1 MW line passes near ESS/SNS, the J-PARC 3 GeV point and the J-PARC 50 GeV point; ISIS, TRIUMF, AGS, FNAL-MI, SPS, Tevatron lie near the 0.1 MW line (read from figure, approx.).

- In contrast to SNS (US) and ESS, which use a full-energy linac plus a compressor accumulator ring (AR), J-PARC produces the high-power pulsed beam with an RCS: beams injected from the linac are rapidly accelerated in the ring, which meets requirement 1) (p. 38).

Table 1.1, Main Beam Parameters (p. 39):

| Machine | Parameter | Value |
|---|---|---|
| Linac | Ions | Negative Hydrogen |
| Linac | Energy for RCS injection | 400 MeV |
| Linac | Energy for ADS | 600 MeV |
| Linac | Peak Current | 50 mA |
| Linac | Beam Pulse Length | 500 µs |
| Linac | Repetition Rate | 50 Hz |
| RCS | Extraction Beam Energy | 3 GeV |
| RCS | Repetition | 25 Hz |
| RCS | Average Beam Current | 333 µA |
| RCS | Extraction Scheme | Fast |
| MR | Extraction Beam Energy | 50 GeV |
| MR | Average Beam Current | 15 µA |
| MR | Repetition | 0.3 Hz |
| MR | Extraction Scheme | Fast, and Slow |

Operating scheme (p. 39-40):
- H⁻ beams from the negative ion source are accelerated to 400 MeV and chopped with a chopping rate of 56 %. Two buckets in the RCS wait for injection (harmonic number 2). Injection lasts 500 µs while the RCS magnets oscillate sinusoidally at 25 Hz. After acceleration to 3 GeV, beams are fast extracted most of the time to the muon and neutron targets (in series) in the Materials and Life Science Experimental Hall.
- Every three seconds the beams go to the MR instead. Two of the nine MR buckets accept the two RCS bunches at a time; this is repeated four times (Fig. 1.2). After the last two bunches, ramping starts (Fig. 1.3). At 50 GeV, beams are slowly extracted for 0.7 s to the Nuclear and Particle Physics Experimental Area, or fast extracted to the neutrino target. After extraction the fields return to injection values.

Note (not in source): four RCS pulses of 8.3 × 10¹³ protons give 3.3 × 10¹⁴ protons in the MR, matching Table 1.4. The MR circumference is 1567.5 / 348.333 = 4.5 times the RCS circumference, so with h = 2 in the RCS and h = 9 in the MR the RF frequencies at 3 GeV are equal.

Fig. 1.2 (p. 40), "Injection scheme from the RCS to the MR". Schematic: the "3 GeV Ring, 2 Buckets" sends bunches to the "50 GeV Ring, 9 Buckets" ("Injection at 3GeV"); bucket groups numbered 1 to 4 (four injections of two bunches); one empty bucket. Annotations: bucket spacing 598 nsec (1.67 MHz) at injection, with the bunch filling 50 % of it; at 50 GeV the spacing is 58x nsec (1.72 MHz; last digit not readable in the scan) with the bunch filling 10 %; injection kicker rise-time 300 nsec (gap between bunches); extraction kicker rise-time 1104 nsec across the empty bucket; "Fast Extraction at 50GeV".

Note (not in source): 1/1.67 MHz = 599 ns and 1/1.72 MHz = 581 ns, so the unreadable value is likely 581 ns.

Fig. 1.3 (p. 40), "Acceleration cycle of the MR". Energy versus time (no units on axes): flat injection porch P1 to P2, linear ramp P2 to P3, flat top P3 to P4 (slow extraction), ramp down P4 to P5. Table in the figure:

| Interval | Duration |
|---|---|
| P1 - P2 (injection) | 0.14 s |
| P2 - P3 (acceleration) | 1.9 s |
| P3 - P4 (extraction) | 0.7 s |
| P4 - P5 | 0.9 s |
| total | 3.64 s |
| (slow extraction of 50 GeV) duty factor | 0.20 |
| average current | 15 µA |

(The figure text is blurred; the values are consistent: 0.14 + 1.9 + 0.7 + 0.9 = 3.64, and 0.7/3.64 = 0.19.)

Other users (p. 41):
- Muon science: the muon target is in series in front of the neutron target, so the only requirement is the beam pulse length (100 ns), which is consistent with the scheme. Shorter bunches, sometimes requested for muons, conflict with the neutron experiment; they can be made by RF voltage manipulation, but 1 MW is very difficult to reach with shorter bunches.
- ADS: ultimately needs CW beams. A linac operated both pulsed and CW was proposed for the NSP, but it is very expensive; if the CW peak current is lower by a factor of three or more than the pulsed one, such a linac may cost more than two separate linacs. So ADS experiments are limited to pulsed beams. ADS needs beam energy above 600 MeV (spallation neutrons); the 3 GeV RCS pulse is too short for ADS, so the 600 MeV linac is needed.

#### 1.2 Advantages and Disadvantages of the RCS versus AR (p. 41-43)

Advantages of the RCS (p. 41-42):
- Lower beam current and lower injection energy for the same beam power [1]. The 3 GeV RCS current is one third of that of a 1 GeV AR. A low-energy linac is cheaper and smaller.
- With 400 MeV injection, the ratio of allowed beam loss to beam current during injection is 7.5 times higher than for the AR, for the same beam-loss power. Injection is the main source of beam loss (among injection, acceleration, extraction), so this is very important.
- Beam current is often limited by the allowed (uncontrolled) beam loss power, which sets the radioactivity of components; hands-on maintenance is usually assumed, which limits the allowed radioactivity, usually proportional to the loss power. Below 500 to 600 MeV, more loss power is allowed than at higher energy, because the radioactivity produced is lower than the estimate based on proportionality to beam power.
- Explanation offered for the common 0.1 to 0.2 MW power front: if the obtainable ratio of beam loss to beam current is set by present technology, the beam power limit is the same for all machines, since radioactivity is roughly proportional to loss power. To raise the power by an order of magnitude, one must reduce the loss-to-current ratio by an order of magnitude.
- The RCS is more immune to the e-p instability (Sec. 2.2.8): none observed in ISIS (70 MeV linac with 800 MeV RCS), while it is one of the most serious problems in LANSCE (800 MeV linac with AR).

Note (not in source): the factor 7.5 follows from a current ratio of 3 (1 GeV AR versus 3 GeV RCS at equal power) times an injection energy ratio of 1000/400 = 2.5 (equal loss power means the allowed lost current scales as 1/E_inj).

Disadvantages of the RCS (p. 42-43):
1. Lower injection energy means larger space charge effect, so large-aperture magnets are needed; big magnets and powerful power supplies; large apertures give large fringing fields.
2. A powerful RF accelerating system is needed.
3. Ceramic vacuum chambers to avoid eddy currents, with RF shields attached to prevent electromagnetic waves radiating from the beam.
4. Stranded coils are needed in some cases to overcome eddy currents in the magnet coils.
5. Precise field tracking is needed for each family of magnets.

None is fatal, but the system becomes very complicated. Which scheme is better for MW beams is still controversial; a more powerful source could combine an RCS with a high-energy linac in future, so the powerful RCS should be developed (p. 43).

#### 1.3 Features of the Linac Design (p. 43-47)

Layout (p. 43): volume-production H⁻ ion source; 50 keV LEBT; 3 MeV, 324 MHz RFQ; 50 MeV, 324 MHz DTL; 200 MeV, 324 MHz separated DTL (SDTL); 400 MeV, 972 MHz high-energy linac (ACS) [5-7]. Operated at 50 Hz; the 400 MeV beam goes to the RCS at 25 Hz, and in the other half of the pulses is accelerated to 600 MeV for the ADS.

Fig. 1.4 (p. 43), "Accelerating scheme of the linac" (block diagram with lengths and energies):

| Element | Length | Output energy | Frequency |
|---|---|---|---|
| Ion source | - | 50 keV | - |
| RFQ | 3.1 m | 3 MeV | 324 MHz |
| MEBT1 | 3.0 m | - | - |
| DTL | 27.1 m | 50.1 MeV | 324 MHz |
| SDTL | 91.2 m | 190.8 MeV | 324 MHz |
| MEBT2 | 15.9 m | - | - |
| ACS | 108.3 m | 400 MeV | 972 MHz |
| L3BT branch | - | "To 3-GeV RCS" | - |
| SCC | 58 m | 600 MeV | 972 MHz |

Total 249 m from RFQ to end of ACS; ~340 m to the end of the SCC ("To ADS"). RF power figures printed under the diagram: 5.7 MW, 23.6 MW, 43.8 MW, 10 MW; by their position they sit under DTL, SDTL, ACS and SCC respectively (identification is mine; the figure does not say whether RFQ power is included).

Table 1.2, Main parameters of the 600 MeV linac (p. 44-45):

| Group | Parameter | Value |
|---|---|---|
| General | Energy | 600 MeV |
| General | Repetition | 50 Hz |
| General | Beam Pulse Length | 500 µs |
| General | Chopping Rate | 56 % |
| General | RFQ, DTL, SDTL Frequency | 324 MHz |
| General | ACS, SCC Frequency | 972 MHz |
| General | Peak Current | 50 mA |
| General | Linac Average Current | 1.25 mA |
| General | Average Current after chopping | 700 µA |
| General | Total Length | 249 m (up to 400 MeV); 340 m (up to 600 MeV) |
| H⁻ Ion Source | Type | Volume-Production Type |
| H⁻ Ion Source | Peak Current | 55 mA |
| H⁻ Ion Source | Normalized Emittance (90 %) | 0.67 π mm mrad |
| H⁻ Ion Source | Extraction Energy | 50 kV |
| RFQ | Energy | 3 MeV |
| RFQ | Frequency | 324 MHz |
| DTL | Energy | 50 MeV |
| DTL | Frequency | 324 MHz |
| DTL | Focusing Quadrupole Magnet | Electromagnet |
| DTL | Total Length | 27 m |
| DTL | Number of Tanks | 3 |
| SDTL | Energy | 191 MeV |
| SDTL | Frequency | 324 MHz |
| SDTL | Total Length | 91 m |
| SDTL | Number of Tanks | 32 |
| SDTL | Number of Klystrons | 16 |
| ACS | Energy | 400 MeV |
| ACS | Frequency | 972 MHz |
| ACS | Total Length | 108 m |
| ACS | Number of Tanks | 46 |
| ACS | Number of Klystrons | 23 |
| SCC | Energy | 600 MeV |
| SCC | Frequency | 972 MHz |
| SCC | Number of cells in one tank | 9 |
| SCC | Number of tanks per cryomodule | 2 |
| SCC | Total number of cryomodules | 11 |
| SCC | Total Length of cryomodules | 58 m |

Note (not in source): 50 mA × 500 µs × 50 Hz = 1.25 mA; × 0.56 = 0.70 mA, as in the table. Half of 700 µA (25 Hz to the RCS) is 350 µA, compared with 333 µA RCS average current.

Design choices (p. 45-47):
- Frequency: higher frequency is preferred (lower bunch current and shorter focusing period against space charge; higher discharge limit, shunt impedance, smaller RF components and klystrons; better cost). On the other hand, electromagnet quadrupoles in the drift tubes are preferred to keep a flexible knob (equipartitioning and constant phase advance, avoiding dangerous parametric resonance), which needs large drift tubes and hence lower frequency. The smallest-possible electromagnet quadrupoles were developed (coils made by electroforming and wire cutting), allowing 324 MHz for the DTL from 3 MeV; a large power-feeding system is needed for these electromagnets (p. 45).
- RFQ energy at high frequency is limited (2 to 2.5 MeV for ~400 MHz), since a four-vane RFQ cannot exceed four times the free-space wavelength. Solved by the π-mode stabilizing loop (PISL), also used at SNS, which removes the deflecting field effect (p. 45).
- The longitudinal transition (200 MeV, SDTL to ACS) is separated from the transverse transition (50 MeV, DTL to SDTL), giving more flexibility to avoid mismatch and halo at transitions (p. 45).
- As RCS injector, the most stringent requirement is the beam momentum accuracy Δp/p = ±0.1 % (100 %), requiring 1 % amplitude and 1° phase control. The 99 % normalized emittance should be 3 to 5 π mm mrad, requiring 0.05 to 0.1 mm quadrupole alignment (p. 45-46).
- Axial symmetry is important; one reason for the Annular-Ring Coupled Structure (ACS) [8], which is also easy to manufacture and mechanically stable (p. 46).
- MEBT: matches RFQ to DTL longitudinally and transversely, and is where the beam is chopped for the phases that the ring RF separatrix cannot accept. The chopping field must rise and fall between two bunches, otherwise partly deflected beam is accelerated and lost at high energy. An RF chopper was developed. Scrapers cannot take the full chopped beam, so the beam is partly chopped before the RFQ by decelerating it below the RFQ energy acceptance (p. 46).
- Ion sources (p. 46): cesium-free (pure volume production) preferred to protect the RFQ discharge limit, but limited to 33 mA peak so far. A cesium-seeded source as backup reached 70 mA (above requirement) with an 8 mmφ aperture after an arc power supply upgrade; emittance small enough; lifetime is one half of the required value.
- SC versus NC linac for 200 to 400 MeV (p. 46-47): SC gives higher gradient (thanks to electropolishing [9]), shorter linac, larger longitudinal acceptance or stronger longitudinal focusing. But RCS injection needs phase and amplitude accuracy of 0.1° and 0.1 % to 1° and 1 % per cell and tank (depending on the kind of error), much more severe than for ADS; Δp/p deviation should be around 0.1 %. Dynamic Lorentz detuning under pulsed operation must be compensated; a SC cavity power test with the required pulse mode showed periodic detuning, with the static detuning in agreement with simulation within a few percent [10]. One cavity per klystron compensates detuning well, but only two cavities per klystron is cost-competitive with NC from 200 to 400 MeV, which depends on how similar the two cavities' detunings are. Higher gradient also enlarges random kicks and synchrotron oscillation in Δp/p. Decision: NC linac up to 400 MeV.
- Commissioning of the 3 MeV RFQ and MEBT started March 2001; RFQ transmission agreed with design (p. 47).

#### 1.4 Features of the RCS Design (p. 47-51)

Lattice choices (p. 47-48):
- Three-fold symmetry with three long straight sections: one for the long RF acceleration section, one for injection and collimation, one for extraction. The injection/collimation and extraction straights will be highly radioactive; the RF section is kept apart from them because RF components need maintenance more often.
- The circumference is limited by two factors: the neutron beam pulse length of less than 1 µs, and the MR circumference. The MR circumference is about the maximum that keeps the MR within the campus (Fig. 1.5). A larger RCS circumference would reduce the number of RCS-to-MR transfers and so the MR beam current.
- With the circumference thus limited, three-fold symmetry is needed to keep one long straight long enough for RF. Three-fold and four-fold symmetries were compared; three-fold was chosen partly for this reason and partly because it matches the landform better.
- Straight sections are dispersion-free to avoid synchrobetatron coupling.
- The transition energy is chosen far above the operating energy.

Aperture and space charge (p. 48):
- The space-charge limit is raised by making the beam emittance as large as possible with the bending-magnet gap fixed; "perhaps, this is most cost-effective method". Bending gap set to 210 mm; beta function at the bends made as small as possible. Result: physical aperture 486 π mm mrad.
- Collimator acceptance = 2/3 of the physical aperture (324 π mm mrad), to restrict loss to the collimator.
- Painting emittance = 2/3 of the collimator acceptance (216 π mm mrad). So emittance growth up to 1.5 times after injection is allowed.

Fig. 1.5 (p. 49), "Plan view of the facility": site map (compass arrow N points to the left of the page) with the Pacific Ocean along the top edge; the linac along the bottom-left; the triangular 3 GeV synchrotron next to NUCEF and Nuclear Transmutation; the 50 GeV synchrotron filling the site up to the coastline, with Materials and Life Science Experiments inside its ring, Nuclear and Particle Physics Experiments at its far end (top right), and Neutrino Beams to Super Kamiokande going inland (down). JRR-3, JRR-4 and HENDEL are labelled near the linac. No scale printed.

Table 1.3, Main parameters of the 3-GeV synchrotron (p. 49-50):

| Parameter | Value |
|---|---|
| Energy | 3 GeV |
| Beam Intensity | 8.3 × 10¹³ ppp |
| Repetition | 25 Hz |
| Average Beam Current | 333 µA |
| Beam Power | 1.0 MW |
| Circumference | 348.333 m |
| Magnetic Rigidity | 3.18 ~ 12.76 T m |
| Lattice Cell Structure | (3-Cell FODO × 2 module arc + 3-Cell Straight) × 3 |
| Typical Tune | (6.68, 6.27) |
| Momentum Compaction Factor | 0.012 (no transition below 3 GeV) |
| Transition γ | 9.17 |
| Total Number of Cells | 27 |
| The Number of Bending Magnets | 24 |
| Magnetic Field | 0.27 ~ 1.1 T |
| The Number of Quadrupoles | 60 |
| Maximum Field Gradient | 4.6 T/m |
| Harmonic Number | 2 |
| RF Frequency | 1.36 ~ 1.86 MHz |
| Average Circulating Beam Current | 9 ~ 12.4 A |
| RF Voltage | 467 kV |
| RF Voltage per Cavity | 42 kV (14 kV/gap) |
| The Number of RF Cavities | 11 (+1) |
| Painting Emittance at Injection | 216 π mm mrad |
| Collimator Acceptance | 324 π mm mrad |
| Physical Aperture | 486 π mm mrad |
| Beam Emittance at Extraction | 81 π mm mrad |
| Bunching Factor with 2nd harmonic | 0.41 |
| Incoherent Tune Shift | 0.16 |
| Bunching Factor without 2nd harmonic | 0.27 |
| Incoherent Tune Shift | 0.24 |
| Bending: The Number of Magnets | 24 |
| Bending: Gap Height | 210 mm |
| Bending: Good Field Region | 240 mm |
| Quadrupole: The Number of Magnets | 60 |
| Quadrupole: The Number of Families | 7 |
| Quadrupole: Bore Diameter | 290, 330 mm |
| Quadrupole: Bore Diameter at Inj/Ext | 410 mm |
| Sextupole: The Number of Magnets | 18 |
| Sextupole: The Number of Families | 3 |
| Sextupole: Bore Diameter | 290, 330 mm |

Notation: the source uses "momentum compaction factor" $\alpha$ (positive, 0.012, for the RCS; negative for the MR) and "transition γ" ($\gamma_t$, real 9.17 for the RCS; "imaginary $\gamma_T$" for the MR). Emittances are unnormalized unless stated, in π mm mrad.

Note (not in source): checks on Table 1.3.
- $1/\gamma_t^2 = 1/9.17^2 = 0.0119$, consistent with $\alpha$ = 0.012. At 3 GeV kinetic energy, $\gamma = 1 + 3/0.93827 = 4.20$, so $\gamma_t$ is 2.2 times the top-energy $\gamma$.
- Rigidity: $p$ = 0.954 GeV/c at 400 MeV and 3.825 GeV/c at 3 GeV; $B\rho = 3.3356\,p$[GeV/c] gives 3.18 and 12.76 T m, as printed.
- 24 bends give 15° (0.2618 rad) per bend. With 1.1 T at 12.76 T m, $\rho$ = 11.6 m and the bend length would be about 3.04 m (the table does not give the bend length). The field ratio 1.1/0.27 = 4.07 matches the rigidity ratio 4.01 within rounding.
- 3 cells × 2 modules + 3 straight cells = 9 cells per superperiod, × 3 = 27 cells, as printed; 24 bends over 18 arc cells.
- Pole-tip field of a 330 mm bore quadrupole at 4.6 T/m: 4.6 × 0.165 = 0.76 T.
- 8.3 × 10¹³ × 1.602 × 10⁻¹⁹ C × 25 Hz = 332 µA; × 3 GeV = 1.0 MW.
- Emittance chain: 216 × 1.5 = 324; adiabatic damping by $(\beta\gamma)_{400\,\mathrm{MeV}}/(\beta\gamma)_{3\,\mathrm{GeV}}$ = 1.017/4.076 = 0.2495 gives 324 → 81 π mm mrad, the extraction emittance in the table.
- 11 cavities × 42 kV = 462 kV, against 467 kV printed. 42 kV at 14 kV/gap means 3 gaps per cavity.
- RF frequency check: with h = 2 and C = 348.333 m, the RF frequency would be $2\beta c/C$ = 1.23 MHz at 400 MeV ($\beta$ = 0.713) and 1.67 MHz at 3 GeV ($\beta$ = 0.971). The printed 1.36 to 1.86 MHz (and 9 to 12.4 A circulating current, which the same scaling gives as 8.2 to 11.1 A) correspond to a circumference of about 313 m. The frequency ratio 1.86/1.36 = 1.37 does match the velocity ratio 0.971/0.713 = 1.36. These two table entries look carried over from the pre-2001 RCS design; use the RF chapter (2.2.4, 3.4) for the current values.

Space charge (p. 50):
- The space charge effect is measured by the incoherent Laslett tune shift (spread). At 1 MW it is 0.24 with a bunching factor 0.27, and drops to 0.16 if the bunching factor is improved to 0.41 by adding a second harmonic to the RF. A tune shift of 0.16 looks reasonable for keeping the emittance growth within 1.5 times (to be checked by the simulations of Sec. 2.2.5).

Magnet families (p. 50):
- Seven families of quadrupole power supplies. As noted in Sec. 1.2, each family must track precisely; tracking this many families is a technical challenge.

RF (p. 50-51):
- "One of the most difficult problems inherent to the high-energy RCS" was solved by cavities loaded with magnetic alloy (MA) [11], e.g. FINEMET. Field gradient over 50 kV/m (potentially over 100 kV/m), several times that of ferrite-loaded cavities, so the RF system has a reasonable size even for a high-energy RCS. Further power and beam tests of MA-loaded cavities continue after several successful experiments.

Transition and MR matching (p. 51):
- As an injector, the RCS must match its beam longitudinally to the MR. Therefore the transition gamma should be much higher than 3 GeV, "although the ring circumference becomes longer than the low transition gamma lattice". The beam should also be elongated (longitudinally) to avoid fast blow-up just after injection.

#### 1.5 Features of the MR Design (p. 51-53)

- The main feature of the MR lattice is the imaginary transition gamma, realized by the missing bend method, in which the beta modulation is relatively small. The missing-bend structure generates negative dispersion at the bending magnets, giving an imaginary transition gamma. As in the RCS, the straight sections are dispersion-free to avoid synchro-betatron coupling (p. 51).
- Injection emittance chosen as 54 π mm mrad, which corresponds to a Laslett tune shift of -0.14 with bunching factor 0.27 and form factor 1.7; magnet sizes are reasonable with this choice (p. 51).
- Assumption behind it: the painting emittance at 400 MeV injection to the RCS (MR cycle) is 144 π mm mrad, grows by 1.5 and is adiabatically damped to 54 π mm mrad. Since the RCS collimator acceptance is 324 π mm mrad, the extracted RCS beam can extend beyond 54; beam between 54 and 324 π mm mrad will be lost at the collimator in the RCS-to-MR transport. If emittance growth is larger than estimated, the loss at this collimator limits the beam current (p. 51).
- The MR-cycle painting emittance is 1.5 times smaller than for the neutron cycle, so the painting emittance must change from cycle to cycle. The RCS Laslett tune shift on the MR cycle is larger (-0.22) than on the neutron cycle (-0.16) (p. 53).
- Slow extraction is the most difficult issue for this kind of machine: only 1 % beam loss is allowed during slow extraction. An electrostatic septum (80 µmφ tungsten wires with rhenium) is being developed; 230 kV has been applied to the electrodes, above the needed 170 kV. Simulations meet the requirement, but more margin is needed (p. 53).
- MR RF also uses MA-loaded cavities with the Q value optimized for the MR; adjusting Q by cutting the MA core (developed for this project) is an advantage of MA cavities (p. 53).

Table 1.4, Main parameters of the 50 GeV synchrotron (p. 52):

| Parameter | Value |
|---|---|
| Energy | 50 GeV |
| Beam Intensity | 3.3 × 10¹⁴ ppp |
| Repetition | 0.3 Hz |
| Average Beam Current | 15 µA |
| Beam Power | 0.75 MW |
| Circumference | 1567.5 m |
| Magnetic Rigidity | 12.8 ~ 170 T m |
| Lattice Cell Structure | Arc (3-Cell DOFO × 8 module) + Insertion (2-matching cell + 3-Straight Cell + 2-matching cell) |
| Typical Horizontal Tune | 22.3 |
| Typical Vertical Tune | 17.3-22.3 |
| Momentum Compaction Factor | -0.001 (imaginary $\gamma_T$) |
| Number of Bending Magnets | 96 (5.85 m) |
| Magnetic Field | 0.143 ~ 1.9 T |
| Total Number of Quadrupoles | 216 (0.86, 1.26, 1.46, 1.56, 1.66, 1.76, 1.86 m) |
| Number of Quadrupole Family | 11 |
| Maximum Field Gradient | 18 T/m |
| Harmonic Number | 9 |
| RF Frequency | 1.67 ~ 1.72 MHz |
| Beam Current (fundamental) | 19 ~ 25 A |
| RF Voltage | 280 kV |
| RF Voltage per Cavity | 47 kV (16 kV/gap) |
| Number of RF Cavities | 6 |
| Beam Emittance at Injection | 54 π mm mrad |
| Beam Emittance at Extraction (30 GeV) | 10 π mm mrad |
| Beam Emittance at Extraction (50 GeV) | 6.1 π mm mrad |

(The table prints "Extractin" for "Extraction".)

Note (not in source): $\alpha$ = -0.001 gives $\gamma_t = i/\sqrt{0.001} = 31.6\,i$. With 96 bends of 5.85 m, $\rho$ = 170/1.9 = 89.5 m, bend angle 0.0654 rad, and 96 × 0.0654 = 6.28 rad = 2π, consistent. RF check: $9\beta c/C$ = 1.672 MHz at 3 GeV and 1.721 MHz at 50 GeV, as printed.

Table 1.5, Emittance and acceptance (π mm mrad) in the MR cycle (p. 52):

| Location | Unnormalized emittance | Normalized emittance | Collimator aperture | Physical aperture |
|---|---|---|---|---|
| RCS injection | 144 | 146 | 324 | 486 |
| RCS extraction | 54 | 220 | | |
| BT from RCS to MR | 54 | 220 | 54 | 120 |
| MR injection | 54 | 220 | 54~81 | 81 |
| MR extraction (30 GeV) | 10 | 330 | | 81 |
| MR extraction (50 GeV) | 6.1 | 330 | | 81 |

Note (not in source): normalized = unnormalized × $\beta\gamma$; $\beta\gamma$ = 1.017 at 400 MeV and 4.076 at 3 GeV, giving 146 and 220. The normalized emittance grows from 220 to 330 in the MR in this table.

#### 1.6 Summary (p. 53)

The scheme is unique: the RCS is chosen for the MW pulsed spallation source, and the MR attempts MW-class operation at the several-ten-GeV scale. With SNS and/or ESS, this would help future several or ten MW accelerators. "There is no other way than challenging", but the design is careful and conservative where it can be. The following chapters give the quantitative design.

## Design recipes and rules

From Chapter 1 of the J-PARC TDR:
1. Aperture hierarchy for a high-intensity RCS (p. 48): fix the dipole gap (210 mm at J-PARC), minimize beta at the dipoles to maximize the physical acceptance (486 π mm mrad), set the collimator acceptance to 2/3 of the physical aperture (324), and the painted injection emittance to 2/3 of the collimator acceptance (216). This allows 1.5 times emittance growth after injection. The source calls a large emittance at fixed gap probably the most cost-effective way to raise the space-charge limit.
2. Space-charge criterion (p. 50, 51): incoherent Laslett tune shift of about 0.16 at 1 MW (with bunching factor 0.41 from a second harmonic RF) judged acceptable for keeping growth within 1.5 times; MR injection emittance chosen so that the Laslett shift is -0.14 (bunching factor 0.27, form factor 1.7). On the MR cycle the RCS runs at -0.22.
3. Superperiodicity and straights (p. 47-48): three long straights for RF, injection plus collimation, extraction; keep RF away from the radioactive injection/collimation and extraction straights. With a circumference limited by external constraints, three-fold symmetry keeps one long RF straight; it also fitted the site better than four-fold.
4. Dispersion-free straights in both rings to avoid synchrobetatron coupling (p. 48, 51).
5. Avoid transition: RCS $\gamma_t$ far above top energy (9.17 vs $\gamma$ = 4.2 at 3 GeV), accepting a longer circumference than a low-$\gamma_t$ lattice, for longitudinal matching to the MR (p. 48, 51). MR: imaginary $\gamma_t$ by missing bends (negative dispersion at the dipoles), with small beta modulation (p. 51).
6. Circumference constraints (p. 48): extracted pulse length (< 1 µs for neutrons) and an integer-friendly ratio to the downstream ring (MR = 4.5 × RCS, with h = 2 and h = 9 giving equal RF frequency at transfer).
7. RCS engineering consequences to budget for (p. 42-43): large-aperture magnets with large fringe fields, strong RF, ceramic vacuum chambers with RF shields, stranded coils, precise tracking of every magnet family (7 quadrupole families at J-PARC, p. 50).
8. RF real estate (p. 50): magnetic-alloy cavities give over 50 kV/m, several times ferrite cavities; 467 kV for 3 GeV at 25 Hz from 11 (+1) cavities of 42 kV in one long straight.

## Relevance to the Booster replacement design

Requirements from master_prompt.txt:

1. Circumference 474.2 m: J-PARC RCS is 348.333 m (p. 49); the RCS circumference was set by the neutron pulse length and by the MR ratio (p. 48). Not directly transferable, but the reasoning (circumference versus number of long straights versus symmetry) applies.
2. Dipole field below 1.4 T, conventional magnets: J-PARC RCS dipoles run 0.27 to 1.1 T at 25 Hz with 210 mm gap and 240 mm good field region; quadrupoles up to 4.6 T/m with 290 to 410 mm bores (p. 49-50). Shows that a 25 Hz RCS with 1.1 T peak is a working design point. Eddy-current issues: ceramic chambers, stranded coils (p. 42-43).
3. Stable Twiss solution: tunes (6.68, 6.27) for a 27-cell, three-fold FODO RCS (p. 49). Details in Chapter 2.2.2 (not in this part).
4. Component spacing: no information in Chapter 1.
5. 0.8 to 8 GeV: J-PARC RCS covers 0.4 to 3 GeV (rigidity 3.18 to 12.76 T m, ratio 4.0) (p. 49). The Booster replacement needs 0.8 to 8 GeV (Note, not in source: $B\rho$ ≈ 4.88 to 29.65 T m, ratio about 6.1), a wider dynamic range. Energies differ.
6. No transition crossing: the RCS uses a high real $\gamma_t$ (9.17, $\alpha$ = 0.012) above its top $\gamma$ of 4.2 (p. 49, 51); the MR uses an imaginary $\gamma_t$ ($\alpha$ = -0.001) by the missing-bend method with small beta modulation and dispersion-free straights (p. 51-52). For 8 GeV ($\gamma$ = 9.53, Note not in source), the RCS approach would need $\gamma_t$ well above 9.5; the MR missing-bend approach is the direct precedent for an imaginary-$\gamma_t$ lattice. The source notes that a high-$\gamma_t$ lattice makes the circumference longer than a low-$\gamma_t$ one (p. 51).
7. RF real estate for 20 Hz or more: J-PARC RCS at 25 Hz uses 467 kV from 11 (+1) MA cavities, 42 kV each (14 kV/gap), in one long straight of a three-fold lattice; MA cavities give over 50 kV/m (p. 48, 50). Note (not in source): 467 kV at 50 kV/m implies on the order of 9 m or more of cavity length; the actual length is in Sec. 3.4.1.5.
8. Injection straight of at least 8 m: J-PARC dedicates one of three long straights to injection and collimation (p. 47), with injection painting (216 π mm mrad) and large-bore (410 mm) quadrupoles at injection/extraction (p. 50). Straight length is not given in Chapter 1.
9. Tunnel width: no information in Chapter 1 (see Chapter 4.2 for the RCS tunnel).
10. Minimize peak beta: the source minimizes beta at the bending magnets to maximize acceptance for a fixed gap (p. 48).

Does not apply: the linac (Sec. 1.3), the MR slow extraction (p. 53), and most of the Preface. The Fermilab Booster replacement has a different energy range (0.8 to 8 GeV vs 0.4 to 3 GeV) and circumference (474.2 m vs 348.333 m).

## Caveats

- The RCS RF frequency (1.36 to 1.86 MHz) and average circulating current (9 to 12.4 A) in Table 1.3 (p. 50) are inconsistent with h = 2 and C = 348.333 m; they correspond to a circumference of about 313 m (see the Note in Sec. 1.4). The Preface says the RCS lattice was drastically changed in 2001 (p. 35); these entries are probably left from the earlier design. Check Chapter 2.2.4 and Chapter 10.2.
- Fig. 1.1 values are read from a log-log plot (approx.). Fig. 1.2 has one partly unreadable number ("58x nsec", likely 581). Fig. 1.3 text is blurred; values read as 0.14, 1.9, 0.7, 0.9, 3.64 s, duty factor 0.20, 15 µA, and they are self-consistent.
- Fig. 1.4: the assignment of the four RF power figures (5.7, 23.6, 43.8, 10 MW) to DTL, SDTL, ACS and SCC is based on their position on the drawing.
- Table 1.1 gives MR repetition 0.3 Hz, Fig. 1.3 gives a 3.64 s cycle (0.27 Hz), the Preface says "a period of 3 s".
- List of authors: pages xxviii and xxix are in swapped content order in the scan (p. 30, 31).
- The text layer of this PDF is poor; all numbers here were taken from the page images.

## References cited in the source

Preface (p. 36):
- [1] "The Joint Project for High-Intensity Proton Accelerators", KEK Report 99-4, JHF-99-3 and JAERI-Tech 99-056 (1999).
- [2] Y. Yamazaki et al., "Accelerator Complex for the Joint Project of KEK/JHF and JAERI/NSP", Proc. 1999 Part. Accel. Conf., THDL1 (1999).
- [3] Y. Yamazaki et al., "High Intensity Proton Accelerators for the JAERI/KEK Joint Project", Proc. 2000 European Accel. Conf., THOAF201 (2000).
- [7] JHF Project Office, "Proposal for Japan Hadron Facility", KEK Report 97-3 (JHF-97-1).
- [8] JHF Project Office, "JHF Accelerator Design Study Report", KEK Report 97-16 (JHF-97-10).
- [9] Y. Mori, Proc. 1997 Part. Accel. Conf., 920 (1997).

Chapter 1 (p. 54):
- [1] Y. Yamazaki, Proc. 1996 Linac Conf., 592 (1996).
- [2] "The Joint Project for High-Intensity Proton Accelerators", KEK Report 99-4, JHF-99-3 and JAERI-Tech 99-056 (1999).
- [3] Y. Yamazaki et al., "Accelerator Complex for the Joint Project of KEK/JHF and JAERI/NSP", Proc. 1999 Part. Accele. Conf., THDL1 (1999).
- [4] Y. Yamazaki et al., "High Intensity Proton Accelerators for the JAERI/KEK Joint Project", Proc. 2000 European Accele. Conf., THOAF201 (2000).
- [11] C. Ohmori et al., "High Field Gradient Cavity for JAERI-KEK Joint Project", Proc. 8th European Part. Accel. Conf., 257 (2002).
