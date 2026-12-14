# Vue Hexagonal Task Board

[![CI](https://github.com/frandigon6alves/vue-hexagonal-taskboard/actions/workflows/ci.yml/badge.svg)](https://github.com/frandigon6alves/vue-hexagonal-taskboard/actions/workflows/ci.yml)

A small Kanban-style task board built with **Vue 3, TypeScript, Pinia and Vue Router**, organised as a
**hexagonal architecture** (ports and adapters), with its own **design system**, **unit tests (Vitest)** and
**end-to-end tests (Cypress)**.

**Live demo:** https://frandigon6alves.github.io/vue-hexagonal-taskboard/

![Task board screenshot](docs/images/board.png)

## Features

- Create, rename, move and delete tasks across _To do → In progress → Done_.
- Workflow rules enforced by the domain (a task moves one column at a time).
- Title validation with accessible error messages.
- Search by title, stored in the URL (`?q=`) so a filtered board can be shared.
- Tasks persist in `localStorage`. The storage adapter ignores corrupt data.
- Lazy-loaded routes, a 404 page and per-route document titles.
- Responsive layout, keyboard and screen-reader friendly controls, light and dark themes.

## Architecture

```
src/
├── modules/tasks/
│   ├── domain/           Entity, workflow rules, errors and ports. Plain TypeScript, no Vue.
│   ├── application/      Use cases: listTasks, addTask, moveTask, renameTask, removeTask.
│   ├── infrastructure/   Adapters: LocalStorageTaskRepository, InMemoryTaskRepository, clock, ids.
│   └── ui/               Vue components and the Pinia store. They only call use cases.
├── design-system/        Design tokens + BaseButton, BaseInput, BaseSelect, BaseBadge, BaseCard.
├── app/container.ts      Composition root: the only file that wires adapters to ports.
├── router/               Vue Router with lazy-loaded routes.
└── views/                Pages that compose module components.
```

Dependencies point inwards: `ui → application → domain`, and `infrastructure → domain`.
The domain does not know Vue, Pinia or the browser, so its rules are tested in milliseconds
and the storage can be swapped (for example for a REST API adapter) without touching components.

```mermaid
flowchart LR
  UI[Vue components + Pinia store] --> APP[Use cases]
  APP --> DOM[Domain: Task, rules, ports]
  INFRA[Adapters: localStorage, in-memory, clock] -. implements .-> DOM
  ROOT[Composition root] --> APP
  ROOT --> INFRA
```

### Design decisions

- **Pinia holds UI state only.** The store keeps a reactive copy of what the use cases return and
  turns domain errors into messages. Business rules never live in the store or in components.
- **Immutable entities.** Every domain operation returns a new `Task`, which keeps Vue reactivity
  predictable and makes tests simple.
- **Explicit dependency injection.** Use cases receive their ports (`TaskRepository`, `IdGenerator`,
  `Clock`), so tests use an in-memory repository and a fixed clock.
- **Design-system first.** Components read design tokens (CSS custom properties) and the base
  components handle labels, focus rings and ARIA, so screens stay consistent and accessible.

## Vue 2 → Vue 3 migration

[`docs/vue2-to-vue3-migration.md`](docs/vue2-to-vue3-migration.md) walks through migrating a Vue 2
Options API input (`value`/`input`, `$listeners`, filters, event bus) to the Vue 3 `<script setup>`
version used here (`defineModel`, `useId`, typed props), with a checklist for larger migrations
(`@vue/compat`, Vuex → Pinia, Vue Router 4+, Vue Test Utils v2).

## Tests

| Layer          | Tool                    | What is covered                                                          |
| -------------- | ----------------------- | ------------------------------------------------------------------------ |
| Domain         | Vitest                  | Title rules, allowed and forbidden transitions, immutability             |
| Application    | Vitest                  | Use cases against an in-memory repository and a fixed clock              |
| Infrastructure | Vitest + jsdom          | localStorage adapter, corrupt and invalid data                           |
| UI             | Vitest + Vue Test Utils | Store behaviour, components, design-system accessibility                 |
| End to end     | Cypress                 | Create, validate, move, rename, delete, persistence, URL search, routing |

CI (GitHub Actions) runs oxlint, ESLint, `vue-tsc` type-checking, unit tests and Cypress on every push
and pull request. The app deploys to GitHub Pages after CI passes on `main`.

## Getting started

Requires Node.js 22.18+ or 24.12+.

```sh
npm install
npm run dev          # http://localhost:5173
npm run test:unit    # Vitest in watch mode
npm run test:e2e     # build, serve and run Cypress headless
npm run test:e2e:dev # Cypress interactive runner
npm run lint
npm run type-check
npm run build
```

## Tech stack

Vue 3 (Composition API, `<script setup>`) · TypeScript · Pinia · Vue Router · Vite · Vitest ·
Vue Test Utils · Cypress · ESLint · oxlint · Prettier · GitHub Actions · GitHub Pages
