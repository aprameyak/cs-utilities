# CSUtilities

A single-page reference site for computer science students: LeetCode problems tagged by company, CS university rankings, tech company rankings, and sample internship, new grad, and hackathon listings. Live at https://csutilities.aprameyakannan.com.

## Features

- DSA practice: LeetCode problems with difficulty, topics, and the companies known to ask them, filterable by name, topic, difficulty, and company.
- University rankings: 50 CS programs across the US, UK, Canada, Germany, and Switzerland, with rank, prestige score, and a country filter.
- Company rankings: 50 tech companies with prestige score, industry, and location.
- Jobs and Hackathons tabs with search and filters over example listings.
- Support tab linking to email, GitHub Issues, and GitHub Discussions.

All data is static and ships with the app. The problem set is small (20 problems in `src/data/mockData.ts`), and the job and hackathon listings are hardcoded examples inside their components, not a live feed.

## Tech stack

- Next.js 16 (App Router), React 18, TypeScript
- Tailwind CSS 3, shadcn/ui components on Radix UI
- TanStack Query, Vercel Analytics

## Getting started

Requires Node 20 (the version CI uses). No environment variables are needed to run the site.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Checks:

```bash
npm run lint
npm run type-check
npm run build
```

There is no test suite.

### Development checks

Use Node 20 to match CI and run `npm ci` at the repository root. Run `npm test` for utility tests, `npm run lint` for ESLint, `npm run type-check` for TypeScript, and `npm run build` for a production build.

If installs fail after switching Node versions, confirm `node --version` and rerun `npm ci`. For build failures, check the first error and your local environment settings before changing dependencies.

### Optional admin and database work

The public site reads its bundled data and runs without a database. The admin
commands forward to a separate `CSUtilitiesAdmin` checkout. Put that checkout
next to this one and follow its setup instructions to install dependencies
and configure a local PostgreSQL database before using these commands.

Run the following from the CSUtilities repository root:

| Command | What it runs in `../CSUtilitiesAdmin` |
| --- | --- |
| `npm run dev:admin` | Start the admin development server |
| `npm run build:admin` | Build the admin app |
| `npm run db:generate` | Generate the Prisma Client |
| `npm run db:migrate` | Run the admin project's database migration command |
| `npm run db:seed` | Run the admin project's seed command |
| `npm run db:studio` | Open Prisma Studio |

`npm run dev:all` starts the public site and the admin development servers
together. This repository keeps a [Prisma schema](prisma/schema.prisma) and an
[example seed script](prisma/seed.ts) for the admin data model. The seed script
shows how sample practice problems, universities, and companies are written
with Prisma. The `db:seed` wrapper runs the sibling checkout's script.

## How it works

- `app/page.tsx` is the whole UI: a tab switcher (`src/components/Navigation.tsx`) that renders one component per tab from `src/components/` (`DSAPractice`, `UniversityRankings`, `CompanyRankings`, `Jobs`, `Hackathons`, `Support`).
- `src/data/mockData.ts` holds the problems, universities, and companies. The ranking components import it directly; `DSAPractice` fetches `/api/problems` (via `src/api/problems.ts`), which serves the same data.
- `app/api/` has route handlers for problems, universities, and companies backed by `mockData.ts`. The `internships` and `hackathons` routes currently return empty arrays.
- `prisma/schema.prisma` and `prisma/seed.ts` describe a PostgreSQL schema intended for the separate admin project. This app does not connect to a database.
- `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts`, `app/opengraph-image.tsx`, and `src/lib/metadata.ts` handle SEO metadata.

## Contributing Data

Problems, universities, and companies all live as plain arrays in `src/data/mockData.ts`, typed against the interfaces in `src/types/index.ts`. To add a problem:

```ts
{
  id: 1,              // the real LeetCode problem number, to avoid collisions
  name: "Two Sum",
  difficulty: "Easy", // "Easy" | "Medium" | "Hard"
  companies: ["Google", "Amazon"],
  url: "https://leetcode.com/problems/two-sum/",
  topics: ["Array", "Hash Table"]
}
```

Universities and companies follow the same pattern against `University` and `Company` in `src/types/index.ts` — add an object to `mockUniversities` or `mockCompanies` with a unique `id`. Job and hackathon listings are hardcoded inside `src/components/Jobs.tsx` and `src/components/Hackathons.tsx` rather than in `mockData.ts`.

## Contributing

Issues and pull requests are welcome!

1. Make sure you are using **Node 20** (matching CI).
2. Fork the repository, create a feature branch, and install dependencies with `npm install`.
3. Make your changes and run the verification checks before opening a PR (CI runs the same checks):

```bash
npm run lint
npm run type-check
npm run build
```

The project was started from a Lovable (gpt-engineer-app) scaffold, which accounts for the two bot commits in the history.

## License

MIT, see [LICENSE](LICENSE).
