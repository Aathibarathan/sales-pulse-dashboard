"use client";

import { useMemo, useState } from "react";
import { ArrowDownRight, ArrowUpRight, BarChart3, CircleDollarSign, Download, Leaf, ShoppingBag } from "lucide-react";
import { Eyebrow } from "@/components/atoms/eyebrow";
import { MetricCard } from "@/components/molecules/metric-card";
import { ThresholdFilter } from "@/components/molecules/threshold-filter";
import { YearPicker } from "@/components/molecules/year-picker";
import { SalesChartCard, type ChartType } from "@/components/organisms/sales-chart-card";
import { getTotalSales, getYearGrowth, salesByYear, years, type Year } from "@/data/sales";

const money = (value: number) => new Intl.NumberFormat("en-US", {
  style: "currency", currency: "USD", maximumFractionDigits: 0,
}).format(value);

const chartChoices: Array<{ type: ChartType; label: string }> = [
  { type: "bar", label: "Bar" },
  { type: "line", label: "Line" },
  { type: "pie", label: "Pie" },
];

export function SalesDashboard() {
  const [selectedYear, setSelectedYear] = useState<Year>(2024);
  const [chartType, setChartType] = useState<ChartType>("bar");
  const [threshold, setThreshold] = useState(0);
  const allMonths = salesByYear[selectedYear];
  const filteredMonths = useMemo(() => allMonths.filter((month) => month.sales >= threshold), [allMonths, threshold]);
  const total = getTotalSales(selectedYear);
  const growth = selectedYear === 2022 ? 0 : getYearGrowth(selectedYear);
  const average = Math.round(total / 12);
  const bestMonth = [...allMonths].sort((a, b) => b.sales - a.sales)[0];
  const previousTotal = selectedYear > 2022 ? getTotalSales((selectedYear - 1) as Year) : null;

  return (
    <main className="min-h-screen bg-canvas">
      <div className="mx-auto flex min-h-screen max-w-[1440px]">
        <aside className="hidden w-[236px] shrink-0 flex-col border-r border-line bg-white px-5 py-7 lg:flex">
          <a href="/dashboard" className="flex items-center gap-3" aria-label="Sales Pulse dashboard home">
            <span className="grid size-10 place-items-center rounded-[14px] bg-forest text-lime"><BarChart3 size={20} strokeWidth={2.4} /></span>
            <span className="text-[17px] font-bold tracking-[-0.04em] text-ink">sales<span className="text-forest">pulse</span></span>
          </a>

          <div className="mt-12">
            <Eyebrow>Workspace</Eyebrow>
            <nav className="mt-3 space-y-1" aria-label="Main navigation">
              <a href="/dashboard" aria-current="page" className="flex items-center gap-3 rounded-xl bg-[#edf5ef] px-3.5 py-3 text-sm font-semibold text-forest">
                <BarChart3 size={17} /> Overview
              </a>
              <span className="flex cursor-not-allowed items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium text-muted/65" title="This demo focuses on the overview page">
                <ShoppingBag size={17} /> Products
              </span>
            </nav>
          </div>

          <div className="mt-auto rounded-2xl bg-[#f2f6e7] p-4">
            <span className="grid size-9 place-items-center rounded-xl bg-white text-forest"><Leaf size={17} /></span>
            <p className="mt-4 text-sm font-semibold text-ink">Small steps, clear growth.</p>
            <p className="mt-1 text-xs leading-5 text-muted">A calm view of your yearly sales performance.</p>
          </div>
          <p className="mt-5 text-[11px] text-muted">Sales Pulse · Demo dashboard</p>
        </aside>

        <div className="min-w-0 flex-1 px-4 py-5 sm:px-7 sm:py-7 lg:px-10 lg:py-9">
          <header className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 lg:hidden">
              <span className="grid size-9 place-items-center rounded-xl bg-forest text-lime"><BarChart3 size={18} /></span>
              <span className="font-bold tracking-[-0.04em] text-ink">sales<span className="text-forest">pulse</span></span>
            </div>
            <div className="hidden lg:block">
              <Eyebrow>Performance overview</Eyebrow>
              <p className="mt-1 text-sm text-muted">Track sales, spot trends, plan ahead.</p>
            </div>
            <div className="ml-auto flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold text-ink">Demo workspace</p>
                <p className="text-xs text-muted">Sample data</p>
              </div>
              <div className="grid size-10 place-items-center rounded-full bg-[#dcebdc] text-sm font-bold text-forest">SP</div>
            </div>
          </header>

          <section className="fade-up mt-8 sm:mt-10" aria-labelledby="page-heading">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <Eyebrow>Sales report / Yearly view</Eyebrow>
                <h1 id="page-heading" className="mt-2 text-[2.15rem] font-semibold tracking-[-0.06em] text-ink sm:text-[2.8rem]">Good morning<span className="text-forest">.</span></h1>
                <p className="mt-2 max-w-xl text-sm leading-6 text-muted">Here&apos;s how your business performed. Pick a year to explore the details.</p>
              </div>
              <YearPicker years={years} selectedYear={selectedYear} onChange={setSelectedYear} />
            </div>
          </section>

          <section className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4" aria-label={`${selectedYear} sales summary`}>
            <MetricCard label="Total sales" value={money(total)} helper={`Across all 12 months in ${selectedYear}`} icon={CircleDollarSign} accent="green" />
            <MetricCard label="Average per month" value={money(average)} helper="Monthly revenue average" icon={BarChart3} />
            <MetricCard label="Best month" value={bestMonth.month} helper={`${money(bestMonth.sales)} in sales`} icon={ShoppingBag} accent="lime" />
            <MetricCard label="Year over year" value={selectedYear === 2022 ? "Baseline" : `+${growth.toFixed(1)}%`} helper={selectedYear === 2022 ? "First year in this view" : `Compared with ${selectedYear - 1}`} icon={growth >= 0 ? ArrowUpRight : ArrowDownRight} />
          </section>

          <section className="mt-7" aria-label="Sales chart controls">
            <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <Eyebrow>Explore your numbers</Eyebrow>
                <p className="mt-1 text-sm text-muted">Change the chart or set a minimum monthly sales amount.</p>
              </div>
              <div className="flex flex-wrap items-end gap-2">
                <ThresholdFilter value={threshold} onChange={setThreshold} />
                <button
                  type="button"
                  onClick={() => setThreshold(0)}
                  className="h-[52px] rounded-xl border border-line bg-white px-3.5 text-sm font-semibold text-muted transition hover:border-forest/30 hover:text-forest"
                >
                  Reset
                </button>
              </div>
            </div>

            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-muted" aria-live="polite">
                Showing <span className="font-semibold text-ink">{filteredMonths.length}</span> of 12 months
                {threshold > 0 ? ` above ${money(threshold)}` : ""}
              </p>
              <div className="inline-flex rounded-xl border border-line bg-white p-1" aria-label="Chart type">
                {chartChoices.map(({ type, label }) => (
                  <button
                    key={type}
                    type="button"
                    aria-pressed={chartType === type}
                    onClick={() => setChartType(type)}
                    className={`rounded-[9px] px-3 py-2 text-xs font-semibold transition ${chartType === type ? "bg-[#edf5ef] text-forest" : "text-muted hover:text-ink"}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {filteredMonths.length ? (
              <SalesChartCard year={selectedYear} data={filteredMonths} chartType={chartType} />
            ) : (
              <div className="grid min-h-[360px] place-items-center rounded-[22px] border border-dashed border-[#ccd8ce] bg-white p-8 text-center">
                <div>
                  <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-[#f1f6f2] text-forest"><Download size={20} /></span>
                  <h2 className="mt-4 font-semibold text-ink">No months meet this threshold</h2>
                  <p className="mt-1 text-sm text-muted">Lower the minimum amount to bring the sales back into view.</p>
                </div>
              </div>
            )}
          </section>

          <section className="mt-5 rounded-[22px] border border-line bg-white p-5 shadow-card sm:p-6" aria-labelledby="monthly-summary-heading">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 id="monthly-summary-heading" className="text-base font-semibold tracking-[-0.02em] text-ink">Monthly breakdown</h2>
                <p className="mt-1 text-sm text-muted">A quick look at every month in {selectedYear}.</p>
              </div>
              {previousTotal && <span className="rounded-full bg-[#f2f6e7] px-3 py-1.5 text-xs font-semibold text-forest">vs. {selectedYear - 1}: +{growth.toFixed(1)}%</span>}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6">
              {allMonths.map((month) => {
                const active = month.sales >= threshold;
                return (
                  <div key={month.month} className={`rounded-xl border px-3.5 py-3 transition-colors ${active ? "border-line bg-[#fbfcfb]" : "border-line/60 bg-canvas/70 opacity-45"}`}>
                    <p className="text-xs text-muted">{month.month}</p>
                    <p className="mt-1.5 text-sm font-semibold tracking-[-0.02em] text-ink">{money(month.sales)}</p>
                  </div>
                );
              })}
            </div>
          </section>

          <footer className="mt-7 flex flex-col gap-1 border-t border-line pb-2 pt-4 text-xs leading-5 text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>Mock sales figures for a dashboard demo. Not actual company performance.</p>
            <a className="font-medium text-forest underline decoration-forest/30 underline-offset-4 hover:decoration-forest" href="https://www.kaggle.com/datasets/beatafaron/fmcg-daily-sales-data-to-2022-2024" target="_blank" rel="noreferrer">Dataset inspiration: Kaggle FMCG sales 2022–2024</a>
          </footer>
        </div>
      </div>
    </main>
  );
}
