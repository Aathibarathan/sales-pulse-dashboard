import type { LucideIcon } from "lucide-react";

type MetricCardProps = {
  label: string;
  value: string;
  helper: string;
  icon: LucideIcon;
  accent?: "green" | "lime" | "white";
};

export function MetricCard({ label, value, helper, icon: Icon, accent = "white" }: MetricCardProps) {
  const iconClass = accent === "lime"
    ? "bg-lime text-forest-dark"
    : accent === "green"
      ? "bg-forest text-white"
      : "bg-[#eef3ef] text-forest";

  return (
    <article className="rounded-[22px] border border-line bg-white p-5 shadow-card sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-muted">{label}</p>
          <p className="mt-3 text-[1.85rem] font-semibold leading-none tracking-[-0.05em] text-ink sm:text-[2rem]">{value}</p>
        </div>
        <span className={`grid size-10 shrink-0 place-items-center rounded-2xl ${iconClass}`}>
          <Icon size={18} strokeWidth={2.1} aria-hidden="true" />
        </span>
      </div>
      <p className="mt-4 text-xs text-muted">{helper}</p>
    </article>
  );
}
