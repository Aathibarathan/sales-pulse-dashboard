# Sales Pulse Dashboard

An interactive sales dashboard built as a small Next.js 15 and TypeScript project. It lets you compare mock monthly sales across 2022, 2023, and 2024, set a minimum sales threshold, and switch between bar, line, and pie charts.

## What is in the project

- **Next.js 15 App Router** with a `/dashboard` page and a root redirect.
- **TypeScript** for chart data, reusable props, and UI state.
- **Tailwind CSS** plus a small global stylesheet for responsive layout and visual details.
- **Atomic component structure** split into atoms, molecules, and organisms.
- **Recharts** charts with tooltips and year selection.
- **Interactive controls** for year, chart type, and minimum monthly sales.
- **Monthly breakdown** and summary metrics for annual sales, monthly average, best month, and year-over-year growth.

## Data note

The numbers shown in the app are synthetic mock values created for this demo; they are not copied or calculated from a Kaggle CSV. The dataset used as inspiration is [FMCG Daily Sales Data (2022–2024) on Kaggle](https://www.kaggle.com/datasets/beatafaron/fmcg-daily-sales-data-to-2022-2024). Replace `data/sales.ts` with an API or your own licensed dataset to show sourced figures.

## Requirements

- Node.js 20.9 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The root page redirects to `/dashboard`.

## Production build

```bash
npm run build
npm run start
```

## Project structure

```text
app/
  dashboard/page.tsx       Dashboard route
  globals.css              Tailwind layers and global styles
  layout.tsx               App layout and metadata
  page.tsx                 Redirect to the dashboard
components/
  atoms/                   Small, reusable UI pieces
  molecules/               Controls and metric cards
  organisms/               Dashboard and chart sections
data/
  sales.ts                 Typed monthly mock sales data
```

## Updating the dashboard

- Change the monthly values in `data/sales.ts`.
- To connect a real data source, fetch and validate it in a Next.js route or server component, then pass normalized monthly totals to the chart.
- The threshold is a minimum monthly sales value in USD. Months below it remain in the breakdown and are dimmed, while the chart displays only matching months.
