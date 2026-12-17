<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

# CaterPro — Frontend Development Rules

CaterPro is a catering service management platform (roles: Admin, Catering Manager, Customer).

## 1. Responsibility boundary (STRICT)

- Frontend only. Never create or modify backend files, Express/MongoDB code, Better Auth server config, JWT verification, payment gateway logic, or database schemas. The owner develops the backend manually.
- Work strictly on frontend files under `src/`. Inspect existing code before changing it. Do not modify unrelated files. Preserve working code.
- Work one task at a time. Wait for approval before starting another task. Report changed files briefly. Minimize token usage.

## 2. Stack (preserve — do not reinstall or replace)

- Next.js 16.5.2 (App Router), React 19.3.1, TypeScript `strict`, Tailwind CSS 4 (CSS-first config in `src/app/globals.css`; no `tailwind.config.*` exists).
- shadcn/ui **base-nova** style (`components.json`), `@base-ui/react` primitives, `lucide-react`, `cn` + `cva`.
- React Compiler and Turbopack are enabled in `next.config.ts`. Path alias `@/*` → `src/*`.
- Next.js 16 differs from older knowledge: consult `node_modules/next/dist/docs/` before writing code; request middleware is `proxy.ts` (not `middleware.ts`); root layout uses generated `LayoutProps<"/">`.
- New dependencies: minimal approved set only (`better-auth` client, `react-hook-form`, `zod`, `swr`). Ask before installing anything else. **Never install Stripe or any payment gateway package.**

## 3. Authentication (frontend only — Better Auth React client)

- Install and configure **only** the frontend Better Auth client (`createAuthClient`). Never create or modify backend authentication/server configuration or auth route handlers.
- Backend base URL will be provided later — read it from `process.env.NEXT_PUBLIC_API_URL` (or an auth-specific env var). **Do not assume API endpoints or authentication behavior before the API contract is provided.**
- Support `signUp`, `signIn`, `signOut`, and `getSession`.
- Handle authentication loading and error states, live session state, and role-based UI (session-aware navbar with profile image + dropdown, role-based dashboard navigation, protected page handling, secure logout UI).
- No mock authentication and no localStorage-based fake sessions.
- Roles: `admin`, `manager`, `customer`. Wrong role → `/unauthorized`.
- Implementation must stay compatible with the existing Next.js 16, React 19, and TypeScript setup.

## 4. API integration & data rules

- All API logic lives in `src/lib/api/` with types in `src/types/` — never inside UI components. Follow the agreed API contract (owner provides); define TypeScript interfaces for every request/response.
- Base URL from `process.env.NEXT_PUBLIC_API_URL`. Never hardcode URLs or commit secrets.
- **No mock or fabricated data ever** — no fake testimonials, packages, bookings, reviews, statistics, or transactions. Always render loading, empty, and error states until APIs are ready.
- `/packages` search, category/price filters, sorting, and pagination must use backend query parameters, not client-side filtering.
- Backend is the source of truth for prices: total = backend-calculated price per person × guest count. Never trust frontend calculations as final amounts.
- Frontend must never mark a payment as Paid; only display verified backend results.

## 5. Brand identity (use consistently)

| Color | Hex | Usage |
|---|---|---|
| Light Green | `#A8CFA5` | soft backgrounds/sections |
| Sage Green | `#A8BFA3` | brand elements, navigation |
| Forest Green | `#52745B` | brand elements, navigation |
| Bright Orange | `#E9823B` | primary CTAs, important actions |
| Terracotta | `#D97852` | secondary accents, highlights |
| Warm Cream | `#FAF7F0` | soft backgrounds/sections |
| Charcoal | `#29352D` | primary text |
| White | `#FFFFFF` | cards, clean surfaces |

Design rules: professional typography and spacing; consistent buttons/cards/forms/layouts; responsive mobile/tablet/desktop; subtle animations only; avoid excessive gradients, clutter, and ugly scrollbars; maintain accessible text contrast. The owner supplies real photography — do not generate or invent replacement business photos. Inspiration (uiverse.io, ThemeForest, etc.) is allowed; never copy designs directly.

## 6. Routes

- Public: `/`, `/packages`, `/packages/[id]`, `/about`, `/contact`, `/login`, `/register`, `/booking/[packageId]`, `/unauthorized`, not-found.
- Dashboards: `/dashboard/customer`, `/dashboard/manager`, `/dashboard/admin` (plus their sub-pages: overview, packages, bookings/details, events, payments/transactions, profile, categories, managers, customers).
- Navbar: logo, Home/Packages/About/Contact, auth state, responsive mobile nav. Footer: brand, quick links, service links, contact, social, newsletter UI, copyright.

## 7. Feature rules

- **Bookings:** customer submits event date, location, guest count, special requirements; managers accept/reject; accepted → Confirmed; cancellation only for Pending; no advance/partial payment; no price negotiation.
- **Payment (TBD later):** build the payment history UI with real API integration structure — show transaction status, amount, date, and payment method from backend data. Add a **Pay Now** button only for eligible completed bookings; keep it ready for future payment integration, but implement **no fake payment flow and no placeholder success**. No mock transactions or fake payment data. Wait for the API contract and backend payment requirements before implementing any payment actions. Payment remains gated on event Completed; statuses Pending/Paid/Failed/Refunded; frontend never marks Paid.
- **Reviews:** only after completed services.
- **AI assistant:** chatbot UI only (event type, guests, budget, preferences, package/menu recommendations, booking/payment FAQs); all responses come from backend APIs — never invent prices or availability.
- **Optional (after mandatory):** PDF summaries, email notification UI, wishlist, manager event calendar.

## 8. Code quality

- TypeScript throughout; clean, readable, reusable code; avoid unnecessary abstractions and large files.
- Form validation where appropriate; toast notifications only where useful; confirmation dialogs for destructive actions.
- Before reporting a task done: run `npm run lint` and `npm run build` and fix all errors.

## 9. Folder Structure Guidelines

- Use the previously approved CaterPro frontend folder tree as the architectural reference.
- First inspect the existing project structure.
- Create only missing folders and necessary files.
- Do not recreate, overwrite, or duplicate existing files.
- Adapt the proposed structure to existing Next.js conventions where necessary.
- Keep all application code inside `src/`.
- Root-level configuration files may remain at the project root.
- Organize routes, components, hooks, API utilities, types, providers, and validations logically.
- Avoid unnecessary empty folders, placeholder files, and over-engineering.
- Do not create or modify backend files.