# API Design (v1)

## Auth
- `POST /v1/auth/login`
- `POST /v1/auth/logout`
- `POST /v1/auth/invite/accept`

## QR
- `POST /v1/qr`
- `PATCH /v1/qr/:id`
- `GET /v1/qr/:id`
- `POST /v1/qr/bulk`
- `GET /v1/qr/:id/analytics`

## Campaigns
- `POST /v1/campaigns`
- `GET /v1/campaigns/:id`

## API Keys
- `POST /v1/api-keys`
- `DELETE /v1/api-keys/:id`

## Webhooks
- `POST /v1/webhooks`
- `PATCH /v1/webhooks/:id`
- `POST /v1/webhooks/:id/test`

## Billing
- `POST /v1/billing/checkout-session`
- `POST /v1/billing/portal-session`
- `POST /v1/billing/webhook/stripe`
