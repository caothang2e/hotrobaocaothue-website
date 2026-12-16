XML eTax → HTKK regression checks

Install Playwright locally, then run `node tests/xml-etax-htkk.cjs`.
Set EDGE_PATH to an installed Chromium/Edge executable if Playwright browser binaries are unavailable.
Optional BASELINE_HTML points to the previous deployed HTML for output-by-output regression comparison. Optional REAL_XML points to a local 03/TNDN 2021 XML 2.5.1 declaration; it is never uploaded or copied into this repository.

The fixture contains synthetic identity and financial data. Checks cover PC browser conversion, all source appendices, 20% tax rate, result/report downloads, stale-download reset, corruption rejection and the six existing built-in profiles.
The new branch is limited to 03/TNDN TT80 XML 2.5.1, annual 2021, official L00, empty exemption details and an independently confirmed 20% C7/C9 relationship, as in the supplied v29. Other legacy layouts fail closed.
These checks verify XML structure and source-data preservation; they do not substitute for an import test in the desktop HTKK application or XSD validation.
