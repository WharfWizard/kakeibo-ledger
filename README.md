# Kakeibo Ledger

A free, local-first household budgeting ledger based on the Japanese **Kakeibo**
method (家計簿, "household financial ledger"), created by Hani Motoko in 1904.

Part of the **Academy of Life Planning / Total Wealth Plans** ecosystem —
built to the AoLP standard: **tools for free, access for all.**

- No log-on
- No card details
- No account, no backend, no database
- Your data lives only in your own browser, and you can export or delete it any time

---

## How it works, and why it's built this way

Kakeibo's core discipline is that nothing is automated — you write down what you
have, what you'd like to save, and what you spend, by hand, in four categories
(Needs, Wants, Culture, Unexpected), then close the month with a written
reflection. The friction is the point: sorting a purchase into a category is
what makes you think about it.

Because there's no log-on, there's nowhere secure to put a shared database —
anyone with the link could see anyone else's numbers. So this app doesn't use
one. Everything is stored in `localStorage`, in the person's own browser
(see `lib/storage.ts`). Export to JSON or CSV is the backup mechanism, not a
server.

If cross-device sync is ever added, it should stay:
- **Opt-in and off by default**
- **In its own module**, separate from `lib/storage.ts`
- Something the free, no-log-on core never depends on

---

## Project structure

```
app/
  layout.tsx        Fonts, metadata, root HTML shell
  page.tsx           Renders the client app
  globals.css        Tailwind + base styles
components/
  KakeiboApp.tsx      Owns state, syncs localStorage, switches views
  Spine.tsx           Ledger-book tab navigation
  SetupView.tsx        Month, income, bills, savings intention
  LedgerView.tsx        Category tabs + entry form + entry list
  SummaryView.tsx       Category bars + savings status
  ReflectView.tsx        Closing questions + archive/new month
lib/
  types.ts             Shared TypeScript types
  categories.ts         The four Kakeibo categories + colours
  storage.ts             localStorage load/save (the only persistence)
  export.ts               JSON/CSV export (+ JSON import helper)
```

## Design tokens

Colour, type, and layout choices live in `tailwind.config.ts` and
`app/layout.tsx` (fonts). The look is a bound ledger book: ivory paper,
hairline rules, a dark vertical spine for navigation, tabular monospace
figures for money (IBM Plex Mono), and Fraunces for headings.

---

## Local development

Requires Node.js 18.18+ (Next.js 14 requirement).

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build

```bash
npm run build
npm run start
```

The app builds as fully static pages — there is no server-side rendering that
depends on request data, and no environment variables are required.

---

## Deploy to Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Leave all settings at their Next.js defaults — no environment variables,
   no database, no build configuration needed.
4. Deploy.

That's it. Every deploy is free on Vercel's Hobby tier for a project like this,
because there's no backend to run and no database to provision — which is
also exactly what keeps "free, always" true rather than aspirational.

---

## License

This is not financial advice. It's a tool to help you see your own numbers
clearly. Adapt it freely for the AoLP ecosystem.
