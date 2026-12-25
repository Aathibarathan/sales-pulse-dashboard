import { SlidersHorizontal } from "lucide-react";

export function ThresholdFilter({ value, onChange }: { value: number; onChange: (value: number) => void }) {
  return (
    <label className="flex min-w-0 items-center gap-3 rounded-xl border border-line bg-white px-3.5 py-2.5 focus-within:border-forest/50">
      <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#eef3ef] text-forest">
        <SlidersHorizontal size={15} aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-muted">Minimum sales</span>
        <span className="mt-0.5 flex items-center gap-1 text-sm font-semibold text-ink">
          <span aria-hidden="true">$</span>
          <input
            aria-label="Minimum monthly sales threshold in dollars"
            className="w-full border-0 bg-transparent p-0 text-sm font-semibold text-ink outline-none placeholder:text-muted/60 focus:outline-none"
            type="number"
            min="0"
            step="10000"
            value={value || ""}
            placeholder="0"
            onChange={(event) => onChange(Math.max(0, Number(event.target.value) || 0))}
          />
        </span>
      </span>
    </label>
  );
}
