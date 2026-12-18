# PropertySphere Platform

**Project 13:** Property Listings, Rental Lifecycle & Facility Management Platform  
**Repository:** https://github.com/Arpita-pixel904/property-sphere-platform

## Overview
PropertySphere connects property owners, brokers, prospective/active tenants, facility managers, and administrators to manage property listings, inquiries, site visits, applications, leases, rent schedules, deposits, and maintenance requests.

## Tech Stack
- **Frontend:** Next.js (App Router), TypeScript, Tailwind CSS
- **Backend:** Node.js, Express.js (ES Modules) *(upcoming in Assessment 02)*
- **Database:** PostgreSQL *(upcoming in Assessment 03)*
- **Analytics / AI Service:** Python FastAPI *(upcoming in Assessment 05–06)*

## Progress Tracker
- [x] **Assessment 01 — Property frontend** (Property search, listing details, owner portal, broker CRM, tenant portal, lease dashboard, maintenance request screens)
- [x] **Assessment 02 — Property backend APIs** (Express ES Modules REST APIs with Zod validation for properties, leases, maintenance, and inquiries)
- [x] **Assessment 03 — Property relational database** (PostgreSQL schema, seed data, foreign key constraints, and `pg` connection pool)
- [x] **Assessment 04 — Property authorisation** (JWT authentication & RBAC middleware for owner, broker, tenant, and admin roles)
- [x] **Assessment 05 — Python property analytics** (Occupancy rate, rent per sq.ft, maintenance summary, and pytest suite)
- [x] **Assessment 06 — FastAPI geospatial search** (Haversine distance nearby property search microservice and pytest tests)
- [x] **Assessment 07 — Rental lifecycle engine** (State machine transitions, prorated rent calculator, deposit settlement API, and unit tests)
- [x] **Assessment 08 — Property integrations** (Sandbox payment gateway, webhook verification, multi-channel notifications, and tests)
- [x] **Assessment 09 — Docker property stack** (Dockerfiles for frontend, backend, geo-search, and full `docker-compose.yml` with PostgreSQL)
- [x] **Assessment 10 — Git collaboration** (`CONTRIBUTING.md`, branching/commit guidelines, and `.github/pull_request_template.md`)
- [x] **Assessment 11 — Property CI/CD pipeline** (GitHub Actions workflow for backend tests, Python pytest suites, and Next.js build)
- [x] **Assessment 12 — Property workflow testing** (End-to-end API workflow tests across property, inquiry, lifecycle, lease, maintenance, and payment flows)
- [x] **Assessment 13 — Property API documentation** (OpenAPI 3.0 spec in `docs/openapi.yaml` and quick-reference endpoint table)
- [x] **Assessment 14 — Property deployment** (`render.yaml` blueprint, Next.js rewrite proxy for unified Vercel URL, and deployment guide)
- [x] **Assessment 15 — Property incident simulation** (`SEV-1`/`SEV-2`/`SEV-3` simulation endpoint, mitigation playbooks, and tests)

## Assessment 01 — Setup & Run
```bash
cd frontend
npm install
npm run dev