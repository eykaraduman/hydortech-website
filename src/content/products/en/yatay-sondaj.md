---
name: "Yatay Sondaj"
tagline: "Structural analysis, checks and PDF calculation report for steel casing pipes jacked under roads and railways"
summary: "Analysis of the steel casing pipe installed by horizontal boring: compression-only soil springs and nonlinear analysis following the DSİ HY-01 R02 (2023) guideline, Terzaghi earth load, highway and railway traffic, and stress, deflection, buckling, jacking and isolator checks."
status: yayinda
platforms: [Windows]
facts:
  - { label: "Version", value: "3.0.0" }
  - { label: "Platform", value: "Windows 10 and 11 (64-bit)" }
  - { label: "Interface language", value: "Turkish" }
  - { label: "Report output", value: "PDF; Excel for the earlier method" }
  - { label: "Method", value: "DSİ HY-01 R02 (2023); method of the earlier SAP2000 add-in" }
  - { label: "SAP2000", value: "Not required; .$2k export, direct solution with v15" }
  - { label: "License", value: "30-day free trial; license tied to the computer" }
features:
  - DSİ HY-01 R02 (2023) method
  - Compression-only radial soil springs, nonlinear analysis
  - Terzaghi vertical earth load, H30-S24 and Cooper E80 traffic
  - Optional groundwater and flotation check
  - Stress, deflection, AWWA M11 buckling, jacking and isolator checks
  - PDF calculation report, export to SAP2000
trialUrl: "/en/software/yatay-sondaj/trial/"
resources:
  - { label: "User guide (Turkish)", href: "/yazilim/yatay-sondaj/kilavuz/" }
  - { label: "Release notes", href: "/en/software/yatay-sondaj/release-notes/" }
cover: ../../../assets/products/yatay-sondaj/ana-pencere.png
coverAlt: "Main window of Yatay Sondaj: inputs on the left, check cards and the deformed shape of the pipe on the right"
screenshots:
  - src: ../../../assets/products/yatay-sondaj/kesit-tesirleri.png
    caption: "Check cards and internal forces: bending moment diagram on the ring, drawn on the tension side."
  - src: ../../../assets/products/yatay-sondaj/sekil-degistirme.png
    caption: "Deformed shape: the magnified shape of the pipe under load, with the original shape."
  - src: ../../../assets/products/yatay-sondaj/yukler.png
    caption: "Loads: loosened soil width, vertical and lateral earth loads, traffic, pipe weight, base reaction and subgrade modulus, each with its formula."
  - src: ../../../assets/products/yatay-sondaj/gerilmeler.png
    caption: "Stresses: internal forces at the output stations of every member, stresses on both faces and the check against the allowable stress."
  - src: ../../../assets/products/yatay-sondaj/deplasmanlar.png
    caption: "Displacements: horizontal and vertical displacement and rotation of every node."
  - src: ../../../assets/products/yatay-sondaj/pdf-rapor.png
    caption: "PDF report: the calculation report previewed in the application, refreshed as the inputs change."
order: 6
---

## What it does

A steel casing pipe jacked under a road or railway is analyzed as a ring under soil and traffic loads. The software handles the whole calculation: it computes the loads, analyzes the ring on soil springs, performs the checks and prepares the calculation report. The calculation updates automatically as the inputs change.

## Methods

**DSİ HY-01 R02 (2023).** New projects start with the method of DSİ's guideline for horizontal boring projects:

- The pipe is modeled as a ring surrounded by soil, without rigid supports. The soil is represented by compression-only radial springs; springs that would go into tension drop out.
- All loads are solved together in a single nonlinear static case.
- The vertical earth load follows Terzaghi's arching theory. When the cover depth is less than the loosened soil width (shallow tunnel), the full overburden is applied.
- Soil springs can be distributed along members or lumped at the nodes.

**Earlier method.** The method of the earlier SAP2000 v15 add-in is also included: a ring on fixed supports, Marston earth load and linear analysis. It is kept to reproduce older projects.

## Loads

- **Traffic:** highway (H30-S24), railway (Cooper E80) or a user-defined load.
- **Groundwater (optional):** soil below the water table is taken as submerged, water pressure acts on the pipe, and a flotation check is performed. This option goes beyond the assumptions of the guideline and is clearly marked as such.
- Surface surcharge, pipe weight and base reaction.

## Checks

Each check is shown on a card with its value, limit and status:

- Section stress (σ = N/A ∓ M/W) against the allowable stress
- Deflection: maximum displacement against the allowable deformation
- Axial stress from the jacking force, and combined stress
- Buckling per AWWA M11
- Fit of the inner pipe with isolators inside the casing
- Flotation, when groundwater is present
- For information: Euler buckling and punching shear at the thrust wall

## Report

The PDF calculation report covers the inputs, load calculation, model, force diagrams, checks, and sketches of the thrust wall and isolators. It is previewed in the application. For the earlier method, the Excel template of the earlier add-in can also be filled in.

## Working with SAP2000

The software runs without SAP2000. The analysis model can be saved as a SAP2000 text file (.\$2k), which opens in SAP2000 v15 and later. If SAP2000 v15 is installed, the software builds and runs the model directly and leaves SAP2000 open.

The results of both methods have been verified against SAP2000 v15 solutions.

## Trial and license

The software runs with all features for 30 days on the computer where it is first installed. For a license, send us the machine code shown in the software; the license is tied to that computer.

[Request a trial](/en/software/yatay-sondaj/trial/). For licensing and pricing, [contact us](/en/contact/).
