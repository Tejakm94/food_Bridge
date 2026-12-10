# FoodBridge

FoodBridge is a food-rescue coordination platform connecting surplus-food donors (restaurants, hotels, caterers, convention halls and individuals) with verified receiving organisations (orphanages, ashramas, NGOs and old-age homes).

## Product goals

- Donors publish food availability, quantity, category, preparation time, safe-consumption deadline, pickup location and photos.
- Receivers publish meal requirements, beneficiary count, dietary preferences, time window and location.
- A transactional allocation engine matches available food to outstanding, verified receiver demand without over-allocating requests or donations.
- Administrators verify organisations, monitor deliveries, investigate exceptions and review audit history.
- Delivery tracking is restricted to authorised operations/admin users in the first release. No public location visibility.

## Repository layout

```text
frontend/       React + TypeScript application
backend/        FastAPI application, domain services and tests
database/       Alembic migrations and seed tooling
infra/          Docker Compose and Google Cloud deployment assets
.github/        CI workflows
```

## Local development

Requirements: Docker Engine / Docker Desktop and Docker Compose plugin.

1. Copy `.env.example` to `.env` and set strong local-only secrets.
2. Start the stack: `docker compose up --build`.
3. API health: `http://localhost:8000/health/live`
4. API documentation (local development only): `http://localhost:8000/docs`
5. Frontend: `http://localhost:5173`

The development stack uses PostgreSQL. It does not use browser-local storage for application records.

## Security baseline

- No credentials, API keys, production data or private service-account files belong in Git.
- Passwords are hashed with Argon2; bearer tokens are short-lived and signed with a secret supplied through environment configuration.
- Role checks are enforced by the API, not merely by hiding frontend navigation.
- Admin actions are audited.
- Uploads are type- and size-validated; production object storage must be private.
- Allocation is performed transactionally to prevent concurrent overbooking.
- Delivery-location access is restricted and should be retained only as long as operationally necessary.

## Production deployment target

Google Cloud Run for frontend/API services, Cloud SQL for PostgreSQL, private Cloud Storage buckets for uploads, Secret Manager for secrets, Cloud Logging/Monitoring for observability, and Google Maps Platform for mapping. Production deployment must be configured and security-reviewed separately; this repository does not contain deploy credentials.

## Project status

Initial production-oriented scaffold. Before real-world use, complete the remaining integrations, run migrations, configure managed secrets and identity, test role separation and concurrent allocation, conduct security/privacy review, and validate applicable food-safety and local operating procedures.