# 多账号模型套餐用量仪表盘 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a local React dashboard and stateless Node proxy for querying multiple Cookie-authenticated usage accounts.

**Architecture:** Vite serves a React/TypeScript SPA. An Express process exposes two proxy routes, injects a request-scoped Cookie header, and forwards dashboard/analytics calls. The browser stores account metadata only in localStorage.

**Tech Stack:** React, TypeScript, Vite, Express, Recharts, Vitest.

---

### Task 1: Scaffold application and proxy

**Files:**
- Create: `package.json`, `vite.config.ts`, `index.html`, `src/main.tsx`
- Create: `server/index.mjs`
- Create: `.gitignore`, `README.md`

- [ ] Add scripts for `dev`, `server`, `build`, and `test`.
- [ ] Configure Vite proxy for `/api` to `http://localhost:8787`.
- [ ] Implement Express health route and two POST proxy routes; accept `{cookie,start,end,type,page}` and never log headers.
- [ ] Add mock mode when `MOCK_DATA=1` for deterministic UI development.

### Task 2: Add typed API client and local account state

**Files:**
- Create: `src/types.ts`, `src/lib/storage.ts`, `src/lib/api.ts`, `src/lib/format.ts`
- Create: `src/data/mock.ts`

- [ ] Define account, dashboard, analytics row/page and UI state types.
- [ ] Implement localStorage load/save/clear with defensive parsing.
- [ ] Implement API client methods for dashboard and paged analytics.
- [ ] Add tolerant field extraction and formatting helpers.

### Task 3: Implement dashboard UI

**Files:**
- Create: `src/App.tsx`, `src/styles.css`
- Create: `src/components/Sidebar.tsx`, `src/components/Overview.tsx`, `src/components/AccountCard.tsx`, `src/components/TrendPanel.tsx`, `src/components/AccountDialog.tsx`

- [ ] Build responsive shell with sidebar, top bar, summary cards, account grid, trend chart and detail table.
- [ ] Implement account CRUD dialog, cookie masking, visibility toggle and clear-local action.
- [ ] Implement refresh-all, per-account refresh, date range controls, chart tooltips, pagination/load-more and isolated errors.
- [ ] Support mock mode with seeded accounts and realistic trend values.

### Task 4: Verify

**Files:**
- Create: `src/lib/api.test.ts`, `src/lib/storage.test.ts`

- [ ] Test storage round trip and malformed data fallback.
- [ ] Test API payload and tolerant analytics normalization using mock responses.
- [ ] Run `npm test -- --run` and `npm run build`.
- [ ] Run local proxy and browser-check desktop and narrow viewport; fix overflow or unreadable chart labels.
