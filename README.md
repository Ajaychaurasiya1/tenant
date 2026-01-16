Multi-Tenant Sales Dashboard (Frontend)
Overview

This project is a frontend-only multi-tenant sales dashboard built to demonstrate application structure, modularity, role-based access control (RBAC), and frontend optimization awareness.

The application represents a SaaS product used by multiple organizations (tenants).
Each tenant has users with defined roles (Admin, Agent).

Feature completeness is intentionally limited to focus on frontend fundamentals and scalability.

Tech Stack

React 18

Vite

React Router

Context API

Plain CSS (functional UI focus)

Tenancy Model
Tenants

Organization A (orgA)

Organization B (orgB)

Rules

A user belongs to one tenant at a time

Switching tenants updates all visible data

Data is tenant-specific and isolated

Tenant state is managed using a dedicated TenantContext.

Roles & Permissions
Roles

Admin

Agent

Access Rules
Feature	Admin	Agent
View Leads	✅	✅
Edit Lead Status	✅	❌
View Call Logs	✅	✅
Access Settings	✅	❌

Role-based access is enforced at the UI level using conditional rendering.

Authentication is mocked via AuthContext.

Core Functional Modules
1. Leads Module

Displays leads with:

Name

Phone

Status

Filter leads by status

Data is tenant-specific

Admin can edit lead status

Agent has read-only access

2. Call Logs Module

Displays:

Lead name

Date/time

Duration

Outcome

Data is tenant-specific

View-only for all roles

3. Settings Module

Accessible only to Admin

Demonstrates role-based route-level access

Application Structure
src/
├── main.jsx              # App bootstrap
├── App.jsx               # Routing configuration
├── index.css             # Global styles
│
├── context/              # Global state
│   ├── AuthContext.jsx   # Mock authentication & roles
│   └── TenantContext.jsx # Tenant switching & isolation
│
├── data/
│   └── mockData.js       # Tenant-specific mock data
│
├── components/           # Reusable UI components
│   ├── Navbar.jsx
│   ├── TenantSwitcher.jsx
│   ├── RoleBadge.jsx
│   └── Loading.jsx
│
├── pages/                # Feature modules
│   ├── Leads.jsx
│   ├── CallLogs.jsx
│   └── Settings.jsx

Why this structure?

Separation of concerns

Context split to minimize re-renders

Pages act as feature modules

Components are reusable across tenants

Scales easily for additional tenants or roles

Frontend Optimization Awareness
Implemented

Context split (AuthContext, TenantContext) to reduce unnecessary re-renders

Tenant-specific data selectors

Conditional rendering for RBAC

Minimal global state

Not Implemented (But Planned)

Lazy loading / code splitting

Can be added using React.lazy and Suspense for routes

State management libraries

Redux Toolkit or Zustand if app scales

List virtualization

For large datasets (e.g., react-window)

How to Run Locally
npm install
npm run dev

Author

Ajay Chaurasiya
