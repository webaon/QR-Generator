# Enterprise QR SaaS Platform (Monorepo Starter)

Production-grade, multi-tenant QR management and marketing platform blueprint built with Turborepo, Next.js, Fastify services, Prisma, Redis/BullMQ, and Stripe.

## Monorepo Apps
- `apps/web`: customer dashboard + QR studio (Next.js 16 + React 19)
- `apps/admin`: internal admin console
- `apps/api`: core API service (Fastify)
- `apps/redirect`: ultra-low-latency edge redirect runtime
- `apps/worker`: async jobs (analytics aggregation, webhooks, billing sync)

## Shared Packages
- `packages/db`: Prisma schema + data access layer
- `packages/auth`: Better Auth/Auth.js adapters
- `packages/analytics`: analytics ingestion + aggregation contracts
- `packages/qr-engine`: QR generation + style presets
- `packages/ui`: shadcn/ui-based reusable component library
- `packages/shared`: cross-service constants/utilities
- `packages/config`: env parsing, lint/ts configs
- `packages/types`: API and domain types

## Quick Start
1. Copy `.env.example` to `.env`.
2. `docker compose up -d` (Postgres + Redis + Mailhog).
3. `pnpm install`
4. `pnpm db:push`
5. `pnpm dev`

## Architecture Docs
See `docs/architecture.md` for complete enterprise blueprint, flows, APIs, deployment, security, and scaling design.
