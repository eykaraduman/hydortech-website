---
name: "Kutu Menfez Statik"
tagline: "Structural analysis of reinforced concrete box culverts, moving load analysis, AASHTO LRFD and TS500 design, PDF calculation report"
summary: "Reinforced concrete box culverts with one to four cells in a single application: frame analysis on soil springs, moving load analysis with AASHTO trucks, the seismic case, reinforcement selection, shear and crack checks. The model can be exported to SAP2000, but the software does not require it."
status: beta
platforms: [Windows]
facts:
  - { label: "Version", value: "2.0.0" }
  - { label: "Platform", value: "Windows 10 and 11 (64-bit)" }
  - { label: "Interface language", value: "Turkish" }
  - { label: "Report output", value: "PDF" }
  - { label: "Codes", value: "AASHTO LRFD, TS500" }
  - { label: "SAP2000", value: "Not required; .$2k export, direct solution with v15" }
  - { label: "License", value: "1-week free trial; license tied to the computer" }
features:
  - Box culverts with 1–4 cells, top and bottom haunches
  - 2D frame analysis on soil springs
  - AASHTO H20-S16 and H30-S24 moving load analysis
  - Seismic case (Mononobe-Okabe)
  - AASHTO LRFD and TS500 reinforcement, shear and crack checks
  - PDF calculation report, export to SAP2000
trialUrl: "/en/software/kutu-menfez/trial/"
resources:
  - { label: "User guide (Turkish)", href: "/yazilim/kutu-menfez/kilavuz/" }
  - { label: "Calculation basis (PDF, Turkish)", href: "/belgeler/kutu-menfez-hesap-esaslari.pdf" }
  - { label: "Release notes", href: "/en/software/kutu-menfez/release-notes/" }
cover: ../../../assets/products/kutu-menfez/ana-pencere.png
coverAlt: "Main window of Kutu Menfez Statik: inputs on the left, summary cards and the moment envelope of a three-cell culvert on the right"
screenshots:
  - src: ../../../assets/products/kutu-menfez/kesit-tesirleri.png
    caption: "Internal forces: bending moment for the AASHTO strength envelope; maximum values in blue, minimum in red. The cards above summarize reinforcement, moving load and earth load."
  - src: ../../../assets/products/kutu-menfez/donati.png
    caption: "Reinforcement: design moment, required and minimum steel, selected bar size and spacing, and crack control for every face of every member."
  - src: ../../../assets/products/kutu-menfez/kesme.png
    caption: "Shear: critical section in each member, shear resistance, Vu/Vr ratio and the AASHTO provision used."
  - src: ../../../assets/products/kutu-menfez/yukler.png
    caption: "Loads: earth load, lateral earth pressure, moving load and seismic loads with their values and formulas."
  - src: ../../../assets/products/kutu-menfez/pdf-rapor.png
    caption: "PDF report: the calculation report previewed in the application, refreshed as the inputs change."
order: 8
---

## What it does

Box culvert design usually moves between a frame model in one program, a separate moving load analysis and reinforced concrete design in a spreadsheet. When a dimension changes, the model is rebuilt and the results are carried over again.

Kutu Menfez Statik does the whole job in one application. Once the geometry, fill and loads are entered, it computes the loads, analyzes the culvert on soil springs, runs the moving load, selects the reinforcement and prepares the calculation report. Any change to the inputs triggers a new calculation; there is no "Calculate" button.

## Workflow

1. **Geometry.** Number of cells (1–4), clear cell dimensions, top slab, bottom slab and wall thicknesses, top and bottom haunches.
2. **Fill and soil.** Fill height, friction angle, unit weight and the subgrade modulus of the springs under the bottom slab. Options for arching and active earth pressure.
3. **Loads.** AASHTO truck (H20-S16 or H30-S24), roadway and lane width, wearing surface and water inside the cells. The dynamic load allowance and the distribution of wheel loads through the fill are computed by the software.
4. **Earthquake.** An optional seismic case: inertia of the structure and the fill, the Mononobe-Okabe pressure increment, and three ways for the soil to resist the seismic force.
5. **Results.** Force diagrams, reinforcement and shear tables and load values on separate tabs. Cards at the top summarize whether the AASHTO and TS500 designs are satisfied.
6. **Report and export.** Save the PDF calculation report; export the model to SAP2000 if needed.

## Analysis

The culvert is analyzed as a two-dimensional frame with nodes on the member axes. Haunched segments are variable-section members. The bottom slab rests on vertical soil springs.

- **Loads:** self-weight, vertical earth load (with the soil-structure interaction factor), maximum and minimum lateral earth pressure, live load surcharge, wearing surface and water inside the cells.
- **Moving load:** influence lines, in the same way as the SAP2000 Moving Load solution. The truck travels across the top slab in both directions.
- **Combinations:** AASHTO STRENGTH and SERVICE combinations and TS500 strength and service combinations, with their envelopes. In the seismic case, AASHTO Extreme Event I and the TS500 seismic combinations join the strength envelopes.

The loads, formulas, combinations and design rules are documented with figures, code references and a worked example in the [calculation basis](/belgeler/kutu-menfez-hesap-esaslari.pdf) document (PDF, 22 pages, in Turkish).

## Reinforced concrete design

Design is carried out for a 1 m wide strip, separately for each face of each member. Bars are selected from Ø12–Ø25 at 100–250 mm spacing.

- **AASHTO LRFD:** flexural resistance, minimum reinforcement, shrinkage and temperature steel, bar spacing for crack control, and the shear provision for box culvert slabs.
- **TS500:** top and bottom slabs as one-way slabs, side and interior walls as reinforced concrete walls; minimum and distribution reinforcement, shear and crack width checks.

If shear resistance is insufficient, the software says so clearly. Since stirrups are not used in culvert slabs and walls, the remedy is a thicker section.

## Report

The PDF calculation report has nine sections: inputs, loads, analysis model, moving load analysis, load combinations, internal forces, AASHTO LRFD design, TS500 design, and conclusions and assumptions. It is previewed in the application and refreshed as the inputs change. Project, contractor, designer and checker are printed on the first page.

## Working with SAP2000

The software runs without SAP2000. If you want to see the results in SAP2000 as well:

- **Text model (.\$2k):** members, soil springs, load patterns, moving load definitions, seismic cases and combinations match the calculation in the software. The file imports into SAP2000 v15 and later, and SAP2000 gives the same results.
- **Solve in SAP2000 v15:** if SAP2000 v15 is installed, the software builds the model, runs it and saves it as an .sdb file.

The results have been verified against SAP2000 v15 solutions.

## Trial and license

After installation the software runs with all features for one week. For a license, send us the machine code shown in the software; the license is tied to that computer.

[Request a trial](/en/software/kutu-menfez/trial/). For licensing and pricing, [contact us](/en/contact/).
