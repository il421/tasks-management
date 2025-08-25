# Project - Tasks management
Hosting URL: https://forsyth-barr-bbf64.web.app

## Technologies stack
- `NX.js` - monorepo, dependencies managements/caching, build scripts
- `React.js` - core library 
- `React-query` - data fetching/mutation and caching
- `React-router`-dom - routing
- `CSS Modules` - styling
- `animate.css` - CSS animation
- `Joi` - validator
- `luxon` - date/time utils
- `Zustand` - global state management
- `Vite` - React build tool
- `Vitest` - unit testing
- `Storybook` - visualize UI components library
- `Firebase/Firestore` - API and deployment

## Project structure
1. apps/
- tasks-web-app
- asks-web-app-e2e

2. libs/
- UI (small custom React UI library)
- FORM-API (light pure react forms state management library)

## Architecture patterns
1. Monorepo with Shared Libraries. Allows to share UI library and Form API across new projects/apps in the monorepo.
2. Clean Front-End Architecture. 
 - UI Layer (React components), 
 - State/Domain Layer (API and React Query). 
 - Services Layer (API, models, providers, utils)
3. MVVM (Model–View–ViewModel) in Front-End. Separated UI logic (View) from state/logic (ViewModel) and data (Model).
4. Component-Driven Architecture (Design System + Atomic Design). Broke UI into reusable, composable components.

## Pre-requirements
1. Node.JS (LTE);
2. NX.JS (LTE)

## Initialization
1. `npm install -g nx`
2. `cd project & npm install`

## Available scripts
### UI library (@project/ui)
1. `nx run @project/ui:storybook` - run UI lib storybook
2. `nx run @project/ui:ui-build` - run the lib build

### FORM API library (@project/form-api)
1. `nx run @project/form-api:form-api-build` - run the lib build


### TASKS WEB APP (@project/tasks-web-app)
1. `nx run @project/tasks-web-app:start` - start dev server
2. `nx run @project/tasks-web-app:build` - run build
3. `nx run @project/tasks-web-app:build-preview` - run build and start the build server
4. `nx run @project/tasks-web-app:deply` - deploy the app to Firebase HOST

## Not completed of could be done better




