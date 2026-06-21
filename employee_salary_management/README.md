# ACME Salary Management Console (Frontend Client)

This is the web-based user interface for the ACME Employee Salary Management system. Built specifically for HR Managers, this console provides an administrative dashboard to manage compensation configurations and analyze organizational spend patterns across 10,000 global employee records without client-side degradation.

## 💻 Technical Foundations
- **Framework:** ReactJS (Functional Components with Hooks)
- **Styling Architecture:** Bootstrap (`react-bootstrap`)
- **Icon Assets:** Lucide React

## ⚡ Key Frontend Engineering Patterns
- **Server-Side Data-Grid Virtual Pagination:** To prevent browser rendering lag and DOM freezing, the `EmployeeTable` component strictly renders up to 15 items per page. Filtering states (`search`, `country`, `department`) are tracked in root states and forwarded as query streams to the backend API.
- **Reference Stability Hooks:** Network requests are optimized inside an asynchronous `useCallback` wrapper (`fetchDashboardData`), mitigating redundant lifecycle execution and unwanted interface refetches.
- **Encapsulated Interface Management:** UI structures are completely component-driven, isolating complex display layers (`AnalyticsDashboard`, `EmployeeTable`, `UpdateSalaryModal`) away from core state orchestration.

## 🛠️ Available Assembly Scripts

In this specific directory, you can execute:

### `npm install`
Installs all client-side dependencies required for production layout styles and icons.

### `npm start`
Launches the local frontend client application runner.
Open [http://localhost:3000](http://localhost:3000) to inspect the management dashboard inside your web browser.

### `npm run build`
Compiles the application production build into the standalone `build/` folder. It minifies Javascript layers, optimizes image pipelines, and hashes build bundles to guarantee optimal caching speeds for high operational data tables.

## 📁 Architectural Module Layout
```text
employee_salary_management/src/
├── components/
│   ├── AnalyticsDashboard.js   # Renders top high-level administrative KPI metrics
│   ├── EmployeeTable.js        # Core data table grid including pagination selectors
│   └── UpdateSalaryModal.js   # Pure React controlled modal workflow for mutations
├── api.js                      # Central fetch optimization utility layer 
├── App.js                      # Root state controller & component filter matrix hub
└── index.js                    # Entry bundle initializing global Bootstrap themes




