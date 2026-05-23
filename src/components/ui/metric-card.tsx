type MetricCardProps = {
  label: string;
  value: string;
  hint: string;
  accentClass: string;
};

export function MetricCard({ label, value, hint, accentClass }: MetricCardProps) {
  return (
    <div className="rounded-[28px] border border-white/70 bg-white/90 p-5 shadow-soft">
      <div className={`mb-4 h-2 w-16 rounded-full ${accentClass}`} />
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-2 text-3xl font-bold text-ink">{value}</p>
      <p className="mt-2 text-sm text-slate-500">{hint}</p>
    </div>
  );
}
