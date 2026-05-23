import { cn, formatPercent } from "@/lib/utils";

type ProgressBarProps = {
  value: number;
  className?: string;
  colorClass?: string;
  label?: string;
};

export function ProgressBar({
  value,
  className,
  colorClass = "bg-ink",
  label
}: ProgressBarProps) {
  const width = value <= 0 ? 0 : Math.max(6, value);

  return (
    <div className={cn("space-y-2", className)}>
      {label ? <div className="flex items-center justify-between text-sm text-slate-600"><span>{label}</span><span>{formatPercent(value)}</span></div> : null}
      <div className="h-3 rounded-full bg-slate-100">
        <div
          className={cn("h-3 rounded-full transition-all", colorClass)}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}
