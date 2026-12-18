# Contributing to PropertySphere Platform

## Branching Strategy
- `main` — Production-ready branch (protected via PR reviews)
- `develop` — Integration branch for upcoming features
- `feat/<feature-name>` — New features (e.g., `feat/property-map-view`)
- `fix/<bug-name>` — Bug fixes (e.g., `fix/lease-date-validation`)

## Commit Convention
We follow Conventional Commits:
- `feat(scope): add new feature`
- `fix(scope): resolve a bug`
- `docs(scope): update documentation`
- `test(scope): add or update tests`
- `chore(scope): tooling, CI, or dependency updates`

## Pull Request Workflow
1. Create a feature branch from `main`.
2. Commit your changes with clear, descriptive messages.
3. Run tests locally (`npm test` in `backend/`, `pytest` in `analytics/` and `geo_search_service/`).
4. Push your branch and open a Pull Request using the PR template.