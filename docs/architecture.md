# Enterprise QR Platform Architecture

## 1) System Topology

```txt
Client Apps (Web/Admin/Mobile SDK)
  -> API Gateway (apps/api)
      -> PostgreSQL (Neon)
      -> Redis (Upstash)
      -> Object Storage (R2/S3)
      -> Stripe / Resend / Webhooks
      -> Queue (BullMQ)
  -> Redirect Edge Service (apps/redirect)
      -> Redis cache
      -> Postgres fallback
      -> Async event stream -> queue
Worker (apps/worker)
  -> analytics rollups, webhook retries, billing metering, exports
```

## 2) Multi-tenant model
- Tenant root: `Organization`.
- Isolation key on all tenant-bound records: `organizationId`.
- Workspace segmentation for teams/campaigns.
- RBAC with role templates + custom permissions.
- Ownership transfer and invite workflow.

## 3) QR lifecycle
1. User creates QR payload (URL/WIFI/VCARD/etc).
2. QR engine creates SVG + PNG derivatives and saves assets.
3. For dynamic QRs, short slug is mapped to destination rules.
4. Edge redirect resolves slug via Redis cache, applies rules (geo/device/schedule/A-B), redirects.
5. Scan event queued for async aggregation.

## 4) Analytics architecture
- Ingestion path: redirect service -> Redis stream/BullMQ queue.
- Dedup key for unique scans: hash(IP / UA / day / QR).
- Worker writes raw `QRScan` and increments rollups (hour/day, by geo/device/referrer/utm).
- Realtime widgets read from Redis counters + recent windows; historical charts from rollups.

## 5) Billing
- Stripe products: Free/Pro/Business/Enterprise.
- Entitlements cached in Redis and persisted in Postgres.
- Usage meters: QR count, API calls, scans, team seats.
- Webhooks update subscription state, trial, dunning, cancellation.

## 6) Security controls
- API key hashing and one-time reveal.
- Per-org + per-IP rate limiting in Redis.
- CSP, CSRF, secure cookies, strict CORS, signed upload URLs.
- Audit logs for all sensitive actions.
- PII minimization + retention policies.

## 7) Deployment
- `apps/web` + `apps/admin` on Vercel.
- `apps/api` + `apps/worker` on Fly/Railway/Render.
- `apps/redirect` on edge runtime close to users.
- Neon Postgres, Upstash Redis, R2/S3 storage.

## 8) CI/CD
- GitHub Actions for lint/typecheck/test/build.
- Prisma migrations gated in deploy workflow.
- Optional canary environment with smoke tests.
