# k6 Performance Testing

Small, TypeScript-based k6 setup for running load tests and business flows.

## Prerequisites

- Node.js
- k6 (v1.4+)
- npm

## Setup

Install dependencies:

```bash
npm install
```

Create your local environment file:

```bash
cp .env.example .env.local
```

Edit `.env.local` with the correct values.
Then test at least the login flow to make sure you are authenticated:

```bash
npm run flow src/flows/OAUTH/login.flow.ts
```

## Project structure (important parts)

```text
src/
  flows/        # What you run (entry points)
  services/     # API clients (requests, models, config). Split when necessary.
  utilities/    # Shared helpers (env, auth, http, retry)
```

**Flows orchestrate services.**  
Services never call flows.

## Running a flow

Use the npm script. It loads `.env.local` automatically.

```bash
npm run flow src/flows/public/jsonplaceholder/list-posts.flow.ts
```

Examples:

```bash
npm run flow src/flows/public/jsonplaceholder/list-get-create.flow.ts
```

## Writing flows

- Flows live in `src/flows/**`
- File names end in `.flow.ts`
- No `sleep()` in pure load tests
- `sleep()` only when intentionally modeling user behavior
- `group()` is optional and used only for multi-step flows

## Writing services

- Services live in `src/services/**`
- No k6 scenario logic
- No sleeps
- No groups
- Only request logic and types

## Notes

- Environment variables are required for most flows
- All relative imports include `.ts` extensions for k6 compatibility
