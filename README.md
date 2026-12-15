# Safema — Industrial Safety & Employee Engagement

> **La sécurité devient une culture.** — Together, let's make safety a culture.

![Status](https://img.shields.io/badge/status-demonstration-087E8B) ![React](https://img.shields.io/badge/React-TypeScript-102B46) ![Interface](https://img.shields.io/badge/interface-French-087E8B)

Safema is a digital workplace safety platform designed to help industrial organizations build a proactive prevention culture. It connects employees and Health, Safety & Environment (HSE) managers through interactive training, hazard reporting, safety competitions, QR-enabled signage and awareness campaigns.

Developed in the context of the Sotherma safety innovation challenge, the concept is designed to be adaptable to other industrial organizations.

## The problem

Traditional safety communication can be passive, difficult to remember and disconnected from everyday operations. Employees need accessible instructions, opportunities to practice safe decisions and a straightforward way to report risks. HSE teams need visibility into participation and corrective actions.

Safema brings these activities together in one platform, making prevention a shared responsibility rather than a purely administrative obligation.

## Features and user journey

### 1. Landing page

The public landing page introduces the platform, its prevention objectives and its main capabilities. Visitors can explore the solution or access the interactive demonstration.

![Safema landing page](docs/screenshots/landing.webp)

### 2. Role-based demonstration access

Two experiences are available:

- **Employee:** training, QR scanning, safety reports, competitions and notifications.
- **HSE manager:** incident review, corrective actions, zone and QR management, campaigns and performance indicators.

The current demonstration allows users to select fictional profiles without credentials. This is a simulated role switch, not production authentication.

![Demo access](docs/screenshots/access.webp)

### 3. Employee dashboard

A personalized dashboard centralizes safety points, departmental ranking, training progress, submitted reports, daily safety advice and weekly challenges. Quick actions provide access to hazard reporting and QR scanning.

![Employee dashboard](docs/screenshots/dashboard.webp)

### 4. Safety Learning — interactive awareness

Short learning modules, quizzes and realistic scenarios help employees develop practical safety reflexes. The demonstration includes eight activities covering topics such as slips and water leaks, personal protective equipment (PPE), electrical risks, chemicals, machinery, fire evacuation, manual handling and workplace organization (5S).

Employees can track completion, revisit validated activities and earn points for eligible learning achievements. Training material requires HSE approval before operational use.

![Safety Learning](docs/screenshots/learning.webp)

### 5. Safety Report — participatory prevention

Employees can report hazards, incidents, near misses and improvement opportunities, and follow their progress. The reporting form captures the type, severity, location, department, title, description and optional photograph.

![Safety reports](docs/screenshots/reports.webp)

![Report form](docs/screenshots/report-form.webp)

![Illustrative report attachment](docs/screenshots/report-photo.webp)

A confidential reporting channel is also presented in the interface. Sensitive reports should be reviewed by authorized HSE personnel, with appropriate privacy protections and fair review procedures in production.

The intended workflow is:

```mermaid
flowchart LR
    A[Employee identifies risk] --> B[Submit report]
    B --> C[HSE review]
    C --> D[Assign corrective action]
    D --> E[Track resolution]
    E --> F[Close and notify]
```

Safema does not replace emergency alarms or established emergency response procedures.

### 6. Safety League — collective competition

Departments participate in a monthly challenge that recognizes preventive engagement. To account for different department sizes, the displayed ranking uses:

**Normalized score = Total departmental points / Eligible departmental headcount**

For example, 607 points across 14 eligible employees produces 43.4 points per employee. The interface displays rankings, participation and month-over-month progress. The proposed collective reward is extended leave for the winning department, subject to HR approval and operational needs.

![Safety League](docs/screenshots/league.webp)

### 7. Safety Ambassador — individual competition

A complementary monthly challenge recognizes individual engagement through a podium, personal ranking and rewards. The three displayed distinctions are Champion Safema, Leader de la sécurité and Héros de la prévention. The demo displays a proposed first-place reward of 1,500 MAD.

![Safety Ambassador](docs/screenshots/ambassador.webp)

Competition design should reward verified preventive actions, not low incident counts or the suppression of legitimate reports. Rewards remain subject to organizational approval.

### 8. Smart Safety Signage — zone-specific instructions

Employees can browse industrial zones and consult their safety instructions and required PPE. Department filters and cross-department warnings make relevant precautions easier to find.

Example zones include bottling lines, storage, maintenance workshops, cleaning areas, loading areas, electrical rooms and administrative offices.

![Safety instructions by zone](docs/screenshots/zones.webp)

### 9. QR code scanning

The QR-enabled signage concept connects physical workplaces to digital safety information. Employees scan a zone's QR code to access its instructions, required PPE and relevant precautions. A cross-department warning can prompt additional awareness when visiting an unfamiliar area.

```mermaid
flowchart LR
    A[Physical zone signage] --> B[Scan QR code]
    B --> C[Identify zone]
    C --> D[Display safety instructions]
    D --> E[Acknowledge precautions]
    D --> F[Report a hazard]
```

QR scanning is an information and awareness mechanism, not authorization to enter restricted areas. Printed codes must be linked to valid zone records.

### 10. Safety awareness campaigns

The campaign concept allows HSE teams to organize thematic awareness initiatives, communicate preventive messages and encourage participation through learning activities and challenges. Examples include PPE awareness, electrical safety and slip prevention.

Campaign effectiveness can be evaluated through participation, activity completion and feedback rather than assuming that exposure alone changes behavior.

### 11. HSE management and analytics

The HSE experience is designed to centralize incident review, corrective-action assignment and follow-up, QR signage management, campaigns and performance indicators.

| Indicator | Purpose |
|---|---|
| Participation rate | Measure employee involvement |
| Training completion rate | Track learning engagement |
| Submitted and reviewed reports | Monitor reporting activity |
| Corrective-action closure rate | Track resolution progress |
| Average resolution time | Evaluate responsiveness |

## Technology stack

The project design uses the following frontend stack (confirm exact dependencies against the repository's `package.json`):

| Technology | Role |
|---|---|
| React + TypeScript | User interface and typed application logic |
| Vite | Development and build tooling |
| Tailwind CSS | Responsive styling |
| React Router | Navigation |
| Zustand | Application state |
| Lucide | Interface icons |
| Recharts | Analytics visualizations |
| Framer Motion | Interface animations |
| html5-qrcode / qrcode.react | Proposed QR scanning and generation libraries |
| LocalStorage | Demonstration data persistence |

## Getting started

For a standard Vite-based project, run the following commands from the application repository root after installing Node.js and npm:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create and preview a production build, if the corresponding scripts are present:

```bash
npm run build
npm run preview
```

The README package contains documentation and screenshots, not the application source code. Copy `README.md` and the `docs/screenshots/` directory into your application repository to preserve image links.

## Demonstration scope and production roadmap

The current interface explicitly identifies itself as a local-data demonstration. Changes are stored in the browser; real authentication, server-side authorization and multi-device synchronization are not established by the screenshots.

Before operational deployment, priorities include secure authentication and role-based access, a persistent shared database, confidential-report access controls and audit trails, HSE validation of safety content, functional QR signage verification, and pilot testing with real users. Supabase Auth and row-level security are potential implementation options, not confirmed deployed services.

The supplied screenshots show the employee experience through zone instructions; QR scanning, campaigns and detailed HSE screens are described from the project concept and role-access interface, not independently verified through live testing. Some screenshots also show missing image thumbnails from the demonstration build.

---

**Safema — Sensibiliser. Engager. Prévenir.**
