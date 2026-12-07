# GitHub-RoundUp

Your year on GitHub, rounded up into an interactive 10-card story and 5-card VS Friend face-off.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a GitHub Personal Access Token (no special scopes needed for public data) and add it to `.env`:
   ```env
   GITHUB_TOKEN=ghp_your_token_here
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

### Optional Analytics

PostHog analytics is disabled unless a project key is configured. Add these variables to `.env` locally and to your hosting provider in production:

```env
NEXT_PUBLIC_POSTHOG_KEY=phc_your_project_api_key
NEXT_PUBLIC_POSTHOG_HOST=https://us.i.posthog.com
NEXT_PUBLIC_SITE_URL=https://git-roundup.vercel.app
```

Use `https://eu.i.posthog.com` for an EU Cloud project. Events are sent through the app's `/ingest` proxy, and the app remains fully functional when the key is unset. `NEXT_PUBLIC_SITE_URL` should match the public deployment URL used for canonical links and search-engine metadata.

## Scripts

- `npm run dev` — Start the Next.js development server via `nodemon` (restarts on config/env changes while keeping Fast Refresh for app code)
- `npm run dev:next` — Start `next dev` directly without `nodemon`
- `npm run build` — Build for production
- `npm run start` — Start the production server
- `npx tsc --noEmit` — Run TypeScript typechecking

## Rate Limits & Production Hosting

The server reads `process.env.GITHUB_TOKEN` (`lib/github.ts`) and queries GitHub's GraphQL API (`https://api.github.com/graphql`):

- **Hourly Quota**: A standard GitHub Personal Access Token allows **5,000 GraphQL points per hour** (resets hourly; exceeding it returns `403`/`429`).
- **Cost per Lookup**:
  - **Single Wrap (`/u/[username]`)**: `1` profile/calendar query + up to `6` commit-history queries (top 6 active repos) = **up to 7 GraphQL requests** (~7–10 points) per uncached user.
  - **VS Friend (`/vs/[userA]/[userB]`)**: Runs both lookups in parallel = **up to 14 GraphQL requests** if neither user is cached.
- **Effective Capacity**: Results are cached for **6 hours** (`MAX_ENTRIES = 500` in `lib/cache.ts`) with in-flight request deduplication:
  - Roughly **500–700 unique uncached wraps/hour** (or **250–350 unique uncached VS battles/hour**).
  - Shared/repeat visits within 6 hours make **0 GitHub API calls**.
- **Serverless Note**: `lib/cache.ts` stores data in a process-local `Map`. Single-server deployments (VPS, Railway, Render, Fly.io) share this cache across all visitors, whereas multi-instance serverless platforms (like Vercel) do not share memory across cold instances—swap `lib/cache.ts` for **Upstash Redis / Vercel KV** if scaling on serverless.

## Notes

- **Public data only**: Fetches public contribution calendar stats and samples up to 100 default-branch commits from each of the user's top 6 repositories via GitHub's GraphQL API (`lib/github.ts`). Commit-hour stats are reported in UTC.
- **Caching**: `lib/cache.ts` uses a bounded in-memory TTL cache (6 hours, max 500 entries). For multi-instance or serverless deployments, swap it for Redis / Upstash / Vercel KV.
- **Story Music**: Add 5 royalty-free NCS tracks at `public/music/music-1.mp3` through `public/music/music-5.mp3` (defaults to `Music 1` and cycles `Music 1` → `Music 5` → `No Music`).

