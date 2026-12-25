import type { Year } from "@/data/sales";

export function YearPicker({
  years,
  selectedYear,
  onChange,
}: {
  years: Year[];
  selectedYear: Year;
  onChange: (year: Year) => void;
}) {
  return (
    <div className="inline-flex rounded-xl border border-line bg-white p-1" aria-label="Choose a sales year">
      {years.map((year) => {
        const selected = year === selectedYear;
        return (
          <button
            key={year}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(year)}
            className={`rounded-[9px] px-3.5 py-2 text-sm font-semibold transition-colors ${selected ? "bg-forest text-white shadow-sm" : "text-muted hover:bg-canvas hover:text-ink"}`}
          >
            {year}
          </button>
        );
      })}
    </div>
  );
}
