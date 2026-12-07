# GitHub-RoundUp

Your year on GitHub, rounded up into an interactive 9-card story.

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

## Scripts

- `npm run dev` — Start the Next.js development server via `nodemon` (restarts on config/env changes while keeping Fast Refresh for app code)
- `npm run dev:next` — Start `next dev` directly without `nodemon`
- `npm run build` — Build for production
- `npm run start` — Start the production server
- `npx tsc --noEmit` — Run TypeScript typechecking

## Notes

- **Public data only**: Fetches public contribution calendar stats and samples up to 100 default-branch commits from each of the user's top 6 repositories via GitHub's GraphQL API (`lib/github.ts`). Commit-hour stats are reported in UTC.
- **Caching**: `lib/cache.ts` uses a bounded in-memory TTL cache (6 hours, max 500 entries). For multi-instance or serverless deployments, swap it for Redis / Upstash / Vercel KV.
- **Story Music**: Add 5 royalty-free NCS tracks at `public/music/music-1.mp3` through `public/music/music-5.mp3` (defaults to `Music 1` and cycles `Music 1` → `Music 5` → `No Music`).

