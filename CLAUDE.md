# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `bun run dev` - Start Vite dev server with hot module reloading
- `bun run build` - TypeScript compilation + Vite production build
- `bun run lint` - ESLint code quality checks
- `bun run preview` - Preview production build
- `bun run check` - Auto-fix formatting/lint and run type checks (run after code changes)

## After Code Changes

Run `bun run check` after making code changes to auto-fix formatting, lint issues, and verify type safety.

## Architecture

This is an interactive 2D canvas/viewport application built with React, TypeScript, and Vite. It renders an SVG canvas with pan functionality using pointer events.

### Tech Stack

- React 19 with TypeScript (strict mode)
- Vite for builds
- Tailwind CSS for styling
- Immer + use-immer for immutable state management
- tiny-invariant for runtime assertions

### State Management

The app uses `useImmer` for immutable state updates. State is defined in `state.ts`:

- `viewport`: Window dimensions (Vec2)
- `camera`: Camera position for panning (Vec2)
- `drag`: Active pointer drag tracking (pointerId + previous position)

### Vec2 Class

`vec2.ts` provides an immutable 2D vector class used throughout for coordinates and transformations. All operations return new instances.

### Viewport Transform

The camera system works by translating the SVG group: `viewport/2 - camera`. Dragging updates the camera position by subtracting pointer delta, creating an inverted pan effect (drag left = content moves right).
