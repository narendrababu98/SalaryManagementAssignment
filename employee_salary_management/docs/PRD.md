# Product Requirements Document (PRD)
## Project: ACME Global Salary Management Software

### 1. Objective & Business Value
ACME organization currently manages salary profiles for 10,000 employees across multiple global jurisdictions using fragmented, error-prone Excel spreadsheets. This process is tedious, lacks auditability, and slows down strategic workforce decisions. 

The goal of this software is to transition the HR team into a unified, high-performance, web-based platform that allows them to seamlessly monitor total organizational payroll spending, search for localized team members, and update compensation structures dynamically.

### 2. User Persona
* **Primary Persona:** HR Manager (ACME Org)
* **Core Needs:** * Needs instant, high-level visibility over global payroll metrics to answer leadership queries.
  * Needs a rapid, responsive datagrid that does not experience latency when handling 10,000 records.
  * Needs a intuitive workflow to change employee base compensation and allowances.

### 3. Features & Scope (MVP)
* **Analytical KPI Ribbons:** Instant calculations for Total Global Headcount, Estimated Payroll Burn, and Operating Jurisdiction footprints.
* **Server-Side Paginated Datagrid:** A clean, multi-column list component capped at 15 items per page to prevent client DOM freezing.
* **Granular Filtering & Text Search:** Multi-tiered lookups across employee names, distinct operating departments, and global countries.
* **Compensation Editing Workspace:** An interactive modal workflow supporting direct state adjustments of Base Salaries and Allowances.

### 4. Out of Scope & Explicit Trade-offs
* **Authentication & RBAC:** Excluded for the MVP step to maximize implementation focus on core scaling data pipelines. *Reasoning: Can be effectively handled via mock headers during platform scale evaluations.*
* **Historical Audit Logs:** Rather than a separate dimensional table logging micro-adjustments over time, current data mutations update fields directly. *Reasoning: Minimizes SQLite writing transactions to maximize indexing bandwidth.*
* **Live FX Rate Api Synchronization:** Currency conversions reference static seeding multipliers inside the codebase rather than hitting external endpoints. *Reasoning: Guarantees container runtime stability without risking third-party request limits during live review evaluations.*