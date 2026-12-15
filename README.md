# Loresmith (frontend)

Loresmith is a worldbuilding app for writers. Each world holds characters, locations, factions, events, connections between them, and writer-only notes and secrets. Every world uses one of three themes: **dark fantasy**, **romance** or **literary-historical**. The theme changes the look and also the wording (a "Codex" in one world is a "Register" in another).

Built with Vite, React 19, TypeScript, Tailwind CSS v4, React Router 7, Zustand, Dexie (IndexedDB), TipTap and React Flow.

## Running it

```sh
npm install
cp .env.example .env   # then set VITE_API_URL if your backend isn't on the default
npm run dev            # http://localhost:5173
```

Other scripts:

| Command           | What it does                         |
| ----------------- | ------------------------------------ |
| `npm run build`   | Type-check (`tsc -b`) and build      |
| `npm run lint`    | ESLint                               |
| `npm run preview` | Serve the production build locally   |

### Auth needs the backend

World data lives in the browser (IndexedDB, via Dexie). Sign-up and log-in go to the separate backend in `../backend`, so start it before you open the app (`npm run dev` there). The frontend reads the backend URL from `VITE_API_URL` and falls back to `http://localhost:5000/api`. Without the backend you can't get past the login page.

## Folder layout

```
src/
  main.tsx, App.tsx       entry point, routes, world shell and sidebar nav
  api/                    calls to the auth backend
  auth/                   auth context, provider and useAuth
  pages/                  one component per route
  components/             shared UI: list layout, editor shell, dialogs, nav
    character-sections/   character editor/view sections, shared Field
    location-sections/    location editor sections and per-theme field configs
    editor/               TipTap rich-text editor, viewer and [[wiki links]]
    ui/                   auth form input
  shared/hooks/           useWorldEntities, useCurrentWorldId, useEntityDraft, ...
  db/                     Dexie database and data access functions
  store/                  Zustand world store
  theme/                  theme tokens, vocabulary, class slots, ThemeProvider
  types/                  entity types
  data/                   static data (genres)
  utils/                  small helpers
```

### Theming

Components get the active theme from `useTheme()`:

- `theme.colors`, `theme.fonts` and `theme.shape` are applied as CSS variables, so Tailwind classes like `bg-bg-surface` or `text-accent-primary` follow the theme automatically.
- `theme.vocabulary` holds all per-theme wording. Use it instead of hard-coding labels.
- `theme.classes` holds the few class strings where themes differ in structure, not just colour. Use a slot instead of checking `theme.id` inline.
