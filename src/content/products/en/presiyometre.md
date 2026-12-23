---
name: "Presiyometre"
tagline: "Ménard pressuremeter test evaluation, bearing capacity, settlement and reporting in one application"
summary: "The complete pressuremeter workflow, from field readings to the final report: calibration corrections, the corrected test curve, EM and PL values, bearing capacity and settlement of shallow foundations, correlations, and PDF or Word reports."
status: beta
platforms: [Windows, macOS, Linux]
facts:
  - { label: "Version", value: "0.9.0" }
  - { label: "Platforms", value: "Windows, macOS, Linux" }
  - { label: "Interface language", value: "Turkish" }
  - { label: "Report output", value: "PDF, Word (DOCX)" }
  - { label: "Standards", value: "TS EN ISO 22476-4, ASTM D4719-20" }
  - { label: "License", value: "1-week free trial; perpetual or term license" }
features:
  - Volume and pressure calibration
  - Corrected test curve, P0, Pf, PL and EM
  - Test sheet import (PDF, Excel, Word, scanned images)
  - Bearing capacity and settlement by the Ménard method
  - Empirical correlations with their sources
  - PDF and Word reports, test logs
trialUrl: "/en/software/presiyometre/trial/"
resources:
  - { label: "User guide (Turkish)", href: "/yazilim/presiyometre/kilavuz/" }
  - { label: "Release notes", href: "/en/software/presiyometre/release-notes/" }
cover: ../../../assets/products/presiyometre/ana-pencere.png
coverAlt: "Main window of Presiyometre: sidebar menu and the bearing capacity screen"
screenshots:
  - src: ../../../assets/products/presiyometre/deney-egrisi.png
    caption: "Test form and corrected pressuremeter curve: raw data, corrected curve, linear section and limit pressure."
  - src: ../../../assets/products/presiyometre/kalibrasyon.png
    caption: "Volume correction and pressure calibration tables with their charts."
  - src: ../../../assets/products/presiyometre/tasima-gucu-yatay.png
    caption: "Bearing capacity: depth bands, equivalent net limit pressure, and PL* and EM depth profiles."
  - src: ../../../assets/products/presiyometre/oturma-yatay.png
    caption: "Settlement: depth slices, harmonic moduli, shape factors and rheological factor."
  - src: ../../../assets/products/presiyometre/korelasyonlar.png
    caption: "Correlations: soil parameters derived from PL* and EM, each with its source."
  - src: ../../../assets/products/presiyometre/ozet.png
    caption: "Summary: results for every borehole and foundation depth in a single table."
  - src: ../../../assets/products/presiyometre/ornekler.png
    caption: "Examples: sample projects plus worked examples taken from textbooks and the literature."
order: 10
---

## What it does

Pressuremeter test evaluation often runs across a chain of linked spreadsheets: calibration in one file, the test curve in another, bearing capacity and settlement in a third. Every change has to be carried through by hand.

Presiyometre brings this work into a single application. A project holds several boreholes, each with several foundation depths. Every change recalculates all boreholes, and the results and the report stay in step.

## Workflow

1. **Data entry.** Project details, boreholes, foundation dimensions, groundwater and soil layers.
2. **Calibration.** Volume and pressure (membrane) calibration of the probe, entered by hand or imported from a file.
3. **Test curve.** Test forms are typed in, pasted from Excel or imported from test sheets. The software applies hydrostatic, membrane and volume corrections and derives P0, Pf, PL and EM from the corrected curve.
4. **Bearing capacity and settlement.** Allowable bearing capacity, settlement and service pressure by the Ménard method for every foundation depth of every borehole.
5. **Summary and checks.** Results for all boreholes side by side. A warnings panel lists invalid inputs and calibration or test issues across the project; clicking a warning opens the relevant screen.
6. **Report.** Preview the report, then save it as PDF or Word.

## Importing test sheets

Test sheets filled in on site or in the office are added directly to boreholes as tests. The software reads PDF, Excel, Word, CSV and image files; scanned sheets are read with OCR.

Each sheet's own PL and EM values are shown next to the software's results. Inconsistent columns, decreasing volume readings and calculation errors on the sheet are flagged before import.

## Methods and sources

- Tests are evaluated according to **TS EN ISO 22476-4** and **ASTM D4719-20**.
- Bearing capacity follows the **Ménard method**, with the k factor read from the Ménard or Baguelin charts using the equivalent embedment (he). The NF P94-261 method is also available.
- Settlement follows the Ménard method, with rheological and shape factors read from the reference tables.
- The **Correlations** screen estimates undrained shear strength, friction angle, deformation moduli, subgrade reaction, CPT and SPT values from empirical relationships, each with its original publication and the textbook page it was taken from.

Every formula, table and chart used in the calculations is documented with its source in the built-in help and printed in the report appendix, so anyone reviewing the work can see where each result comes from.

## Reports

The results report covers the introduction, test results, bearing capacity, settlement, a results summary, depth profile charts and test logs, with formulas, charts and correlations in the appendix. The on-screen preview is the PDF that will be saved. Report headings on test logs are bilingual (Turkish and English).

Your organization's name and logo are set once and printed on report pages, test sheets and logs. In the template-based report, the report text lives in an editable template file while numbers, tables and figures come from the project, so the report can follow your organization's own format.

## Everyday convenience

- Paste directly from Excel or Word into any table
- Undo the last 100 steps
- Automatic recovery file every minute in case of a power cut
- Light and dark themes; screens that adapt to narrow windows
- **F1** opens the help for the current screen
- Worked examples from textbooks and the literature to compare the software's results with the source

## Trial and licensing

The software runs with all features for one week after first launch. After the trial it becomes read-only: projects open and results are visible, but saving and report export are disabled. Licenses are tied to the computer and are available as perpetual or term licenses.

[Request a trial](/en/software/presiyometre/trial/). For licensing and pricing, [contact us](/en/contact/).
