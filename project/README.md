# Project - Tasks Management

**Hosting URL:** [Visit the App](https://forsyth-barr-bbf64.web.app)

---

## Technologies Stack

- **NX.js** — Monorepo management, dependencies management/caching, build scripts
- **React.js** — Core library
- **React Query** — Data fetching/mutation and caching
- **React Router DOM** — Routing
- **CSS Modules** — Styling
- **Animate.css** — CSS animations
- **Joi** — Validation
- **Luxon** — Date/time utilities
- **Zustand** — Global state management
- **Vite** — Build tool for React
- **Vitest** — Unit testing
- **Playwright** — E2e testing
- **Storybook** — UI components visualization
- **Firebase/Firestore** — API and deployment

---

## Project Structure

### Applications
- `apps/tasks-web-app`
- `apps/tasks-web-app-e2e`

### Libraries
- `libs/ui` — Custom React UI library
- `libs/form-api` — Light React forms state management library

---

## Architecture Patterns

1. **Monorepo with Shared Libraries**
  - Enables sharing of the UI library and Form API across projects/apps within the monorepo.

2. **Clean Front-End Architecture**
  - **UI Layer**: React components
  - **State/Domain Layer**: API and React Query
  - **Services Layer**: API, models, providers, utilities

3. **MVVM (Model–View–ViewModel) in Front-End**
  - Separates UI logic (View) from state/logic (ViewModel) and data (Model).

4. **Component-Driven Architecture**
  - Uses Design System and Atomic Design principles to break the UI into reusable, composable components.

⚠️ Why I don’t need microfrontends for this app

- Microfrontends are valuable when many independent teams work on large, domain-separated apps. 
- With NX we already achieve modularity and reuse through shared libraries, while keeping deployments and testing simple. 
This makes the app faster, easier to maintain, 
and still future-proof if it ever grows.
---

## Pre-requisites

- **Node.js** — Latest LTS version
- **NX.js** — Latest LTS version

---

## Initialization

1. Install NX globally:
   ```bash
   npm install -g nx

2. Navigate to the project directory and install dependencies
   ```bash
   cd project && npm install

## Available Scripts
### UI Library (@project/ui)
1. Run Storybook
   ``` bash
   nx run @project/ui:storybook

2. Build the UI Library
   ``` bash
   nx run @project/ui:ui-build

### Form API Library (@project/form-api)
1. Build the Form API Library
   ``` bash
   nx run @project/form-api:form-api-build

2. Build the Form API Library
   ``` bash
   nx run @project/form-api:form-api-build

### Tasks Web App (@project/tasks-web-app)
1. Start Development Server
   ``` bash
   nx run @project/tasks-web-app:start

2. Build the Application
   ``` bash
   nx run @project/tasks-web-app:build

3. Build and Start Preview Server
   ``` bash
   nx run @project/tasks-web-app:build-preview

4. Deploy to Firebase Hosting
   ``` bash
   nx run @project/tasks-web-app:deploy
   
