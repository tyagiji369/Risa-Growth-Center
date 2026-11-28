
# RISA Growth Center

### Attendee Growth Command Center

A data-driven growth management dashboard designed to help RISA plan, monitor, and optimize attendee acquisition for its Delhi event.

## Project Overview

RISA Growth Center brings campaign performance, team execution, growth experiments, and analytical recommendations into one workspace.

The application helps the growth team move from identifying an opportunity to taking measurable action.

## Key Features

### 1. Overview Dashboard
- Combined campaign reach, registrations, admitted attendees, and spend.
- Live totals calculated from saved campaign records.
- Growth planning and performance visibility.

### 2. Campaign Management
- Create, edit, view, and delete campaigns.
- Track budgets, spend, reach, registrations, and admitted attendees.
- Search, filter, and sort campaign records.
- Calculate registration rate, attendance rate, cost per registration, cost per attendee, and budget utilization.
- Save campaign changes in browser local storage.

### 3. Task Management
- Create and assign growth team tasks.
- Set due dates and priorities.
- Track To Do, In Progress, and Completed tasks.
- Persist task updates locally.

### 4. Experiments Management
- Create growth experiment hypotheses.
- Define channels and success metrics.
- Track target and actual results.
- Update experiment status and review outcomes.

### 5. AI Growth Analyst
- Analyze saved campaign records.
- Review registration and attendance rates.
- Understand campaign spend and budget utilization.
- Generate campaign-level recommendations.
- Mark insights as reviewed.

> The current analyst uses transparent, rule-based calculations. It does not call an external AI model.

## Growth Strategy

The initial planning model includes five growth channels:

| Growth Channel | Target Attendees | Planned Budget |
|---|---:|---:|
| Student Referrals | 350 | ₹55,000 |
| College Partnerships | 300 | ₹45,000 |
| Campus Ambassadors | 250 | ₹50,000 |
| Organic Search | 250 | ₹25,000 |
| Paid Retargeting | 180 | ₹75,000 |
| **Total** | **1,330** | **₹2,50,000** |

These are planning assumptions for the application demo, not verified campaign outcomes.

## Technology Stack

- React
- TypeScript
- Vite
- CSS
- Browser Local Storage

## Getting Started

### Prerequisites
- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Open the project directory:

```bash
cd risa-growth-center
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL shown in your terminal.

## Data Storage

The current prototype uses browser local storage for campaign, task, and experiment records.

Data is stored in the browser and is not yet synchronized across different users or devices.

## Future Improvements

- Connect a persistent backend database.
- Add role-based team access.
- Integrate an external AI model for conversational analysis.
- Add campaign performance charts and exportable reports.
- Add experiment outcome comparisons and approval workflows.

## Project Purpose

To create a unified growth command center that connects data, experimentation, team execution, and actionable recommendations to improve attendee acquisition.
