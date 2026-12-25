import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { MonthSale } from "@/data/sales";

export type ChartType = "bar" | "line" | "pie";

const formatAxis = (value: number) => `$${Math.round(value / 1000)}k`;
const formatMoney = (value: number) => new Intl.NumberFormat("en-US", {
  style: "currency", currency: "USD", maximumFractionDigits: 0,
}).format(value);

const tooltipStyle = {
  border: "1px solid #e8ece8",
  borderRadius: 12,
  boxShadow: "0 12px 30px rgba(27, 53, 40, 0.1)",
  fontSize: 12,
};

const pieColors = ["#176b50", "#3a8e6c", "#68ae87", "#9bca9b", "#cee99b", "#e6f3bd", "#5b8c77", "#89ab9a", "#b2c8ba", "#c7d8ce", "#d8e4dc", "#e8efe9"];

function SalesTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-line bg-white px-3.5 py-3 shadow-card">
      <p className="text-xs text-muted">{label}</p>
      <p className="mt-1 text-sm font-semibold text-ink">{formatMoney(payload[0].value)}</p>
    </div>
  );
}

export function SalesChartCard({ year, data, chartType }: { year: number; data: MonthSale[]; chartType: ChartType }) {
  const isPie = chartType === "pie";
  return (
    <section className="rounded-[22px] border border-line bg-white p-5 shadow-card sm:p-7" aria-labelledby="sales-chart-heading">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 id="sales-chart-heading" className="text-lg font-semibold tracking-[-0.03em] text-ink">Monthly sales</h2>
          <p className="mt-1 text-sm text-muted">{isPie ? "Share of annual sales by month" : `Revenue trend across ${year}`}</p>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-[#f1f6f2] px-3 py-1.5 text-xs font-semibold text-forest">
          <span className="size-1.5 rounded-full bg-forest" />
          {year} revenue
        </div>
      </div>

      <div className="mt-6 h-[300px] w-full sm:h-[340px]" role="img" aria-label={`${chartType} chart of monthly sales for ${year}`}>
        <ResponsiveContainer width="100%" height="100%">
          {isPie ? (
            <PieChart>
              <Pie data={data} dataKey="sales" nameKey="month" innerRadius="48%" outerRadius="78%" paddingAngle={2} stroke="none">
                {data.map((entry, index) => <Cell key={entry.month} fill={pieColors[index % pieColors.length]} />)}
              </Pie>
              <Tooltip formatter={(value) => formatMoney(Number(value))} contentStyle={tooltipStyle} />
            </PieChart>
          ) : chartType === "bar" ? (
            <BarChart data={data} margin={{ top: 6, right: 4, left: -14, bottom: 0 }}>
              <CartesianGrid vertical={false} strokeDasharray="3 5" className="chart-grid" />
              <XAxis dataKey="shortMonth" axisLine={false} tickLine={false} tick={{ fill: "#7d8982", fontSize: 11 }} dy={12} />
              <YAxis axisLine={false} tickLine={false} tickFormatter={formatAxis} tick={{ fill: "#9aa49d", fontSize: 11 }} />
              <Tooltip content={<SalesTooltip />} cursor={{ fill: "#f2f6f2" }} />
              <Bar dataKey="sales" fill="#176b50" radius={[6, 6, 2, 2]} maxBarSize={34} />
            </BarChart>
          ) : (
            <LineChart data={data} margin={{ top: 8, right: 6, left: -14, bottom: 0 }}>
              <CartesianGrid vertical={false} strokeDasharray="3 5" className="chart-grid" />
              <XAxis dataKey="shortMonth" axisLine={false} tickLine={false} tick={{ fill: "#7d8982", fontSize: 11 }} dy={12} />
              <YAxis axisLine={false} tickLine={false} tickFormatter={formatAxis} tick={{ fill: "#9aa49d", fontSize: 11 }} />
              <Tooltip content={<SalesTooltip />} />
              <Line type="monotone" dataKey="sales" stroke="#176b50" strokeWidth={3} dot={{ r: 3.5, fill: "#176b50", strokeWidth: 2, stroke: "#fff" }} activeDot={{ r: 6 }} />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>

      {isPie && (
        <div className="mt-2 grid grid-cols-3 gap-x-3 gap-y-2 border-t border-line pt-4 sm:grid-cols-6">
          {data.map((entry, index) => (
            <div key={entry.month} className="flex items-center gap-1.5 text-xs text-muted">
              <span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: pieColors[index % pieColors.length] }} />
              {entry.shortMonth}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
