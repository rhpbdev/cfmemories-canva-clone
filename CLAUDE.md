# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

> The import above is the single most important rule: **Next.js here is 16.2.7 and React is 19.2.4** — newer than most training data. Before writing routing/rendering/config code, read the relevant guide under `node_modules/next/dist/docs/` (App Router guides live in `01-app/`).

## Commands

```bash
npm run dev     # Dev server at http://localhost:3000
npm run build   # Production build
npm run start   # Serve the production build
npm run lint    # ESLint (flat config, eslint-config-next)
```

There is **no test runner configured** — no test script, no Jest/Vitest. (`msw` appears in `allowScripts` but no tests exist yet.) Don't invent a `npm test` command.

## Stack

- **Next.js 16 App Router** + **React 19** + TypeScript (strict).
- **Tailwind CSS v4** — there is **no `tailwind.config.js`**. Config lives in `src/app/globals.css` via `@tailwindcss/postcss` (see `postcss.config.mjs`). `components.json`'s `tailwind.config` is intentionally empty.
- **shadcn/ui** (style `radix-sera`, base color `taupe`) — primitives in `src/components/ui/`, built on `radix-ui` + `lucide-react` icons. Add components with the `shadcn` CLI; don't hand-write primitives.
- **Fabric.js 7.x** (`fabric`) — the canvas engine. **Note 7.x API differences**, e.g. `canvas.on(...)` returns a disposer function (used directly in cleanup) rather than requiring `canvas.off(...)`.
- **react-colorful** for color pickers.
- Path alias: `@/*` → `src/*`.

## Architecture

This is a Canva-style design editor built around a single Fabric.js canvas. App Router routes are thin (`src/app/`): `/` is a near-empty home page; **`/editor/[projectId]` renders `<Editor />`** — that component is the whole app. All real logic lives under **`src/features/editor/`** (feature-folder convention).

### The core flow

1. **`components/editor.tsx`** (`"use client"`) is the orchestrator. It owns `activeTool` state, creates the Fabric `Canvas` from a `<canvas ref>` inside a `useEffect`, calls `init()` from `useEditor`, and lays out Navbar / Sidebar / tool sidebars / Toolbar / canvas container.

2. **`hooks/use-editor.ts`** is the heart of the system:
   - Holds canvas state (`canvas`, `container`, `selectedObjects`) and default styling state (`fillColor`, `strokeColor`, `strokeWidth`).
   - `init()` builds the **"workspace"**: a `Rect` with `name: "clip"` set as the canvas `clipPath`. This white rectangle is the printable page; new objects are centered on it.
   - **`buildEditor()`** returns a memoized **`Editor` object** exposing every canvas operation (`addCircle`, `addRectangle`, `changeFillColor`, `getActiveFillColor`, …). This object is the API the entire UI consumes via an `editor` prop.

3. **`types.ts`** defines the contract: the `ActiveTool` union, the **`Editor` interface** (keep it in sync with `buildEditor`'s return), shape default constants (`CIRCLE_OPTIONS`, etc.), and `selectionDependentTools`. It also **augments the Fabric module** to add a custom `name` property and registers it via `FabricObject.customProperties = ["name"]` so `name` survives serialization. The `name` convention is load-bearing — the workspace is found by `name === "clip"` throughout.

### UI conventions

- **`editor` is `Editor | undefined`** until the canvas mounts. Every consumer must null-check (`editor?.method()`).
- **Icon rail vs. tool sidebars**: `components/sidebar/sidebar.tsx` is the left icon rail. Each tool panel (`shape-sidebar`, `fill-color-sidebar`, `stroke-color-sidebar`, …) is **always mounted** and toggles via a `cn(... activeTool === 'x' ? 'visible' : 'hidden')` class — not conditional rendering.
- **`onChangeActiveTool`** (in `editor.tsx`) toggles back to `"select"` when the active tool is clicked again, and resets to `"select"` when selection clears for `selectionDependentTools`.

### Canvas sub-hooks (wired up inside `useEditor`)

- **`use-auto-resize.ts`** — `ResizeObserver` on the container; recomputes zoom to fit the workspace with ~15% padding and rebuilds the `viewportTransform`.
- **`use-canvas-events.ts`** — subscribes to Fabric `selection:*` events to sync `selectedObjects`; also draws a custom hover outline in an `after:render` handler.
- **Snapping/guideline hooks are WIP and inconsistent** — `use-aligning-guidelines.ts`, `use-snapping.ts`, `use-fabric-snapping.ts` are competing experiments (`useFabricSnapping` is commented out in `use-editor.ts`). `use-aligning-guidelines.ts` in particular has a prop-signature mismatch with its caller, violates rules-of-hooks, and disposes itself — **treat these as unfinished and verify before relying on them.**

### Active development notes

The codebase is mid-build: `console.log` calls, commented-out alternatives, and `// TODO` placeholders (templates modal, drawing mode) are present throughout. Many `ActiveTool` values (`text`, `images`, `draw`, `ai`, `filter`, …) are declared but not yet implemented.
