import type { ReactNode } from 'react';

interface MetricCardProps {
  title: string;
  value: string;
  subtitle?: string;
  trend?: string;
  accent?: string;
  icon?: ReactNode;
}

export function MetricCard({ title, value, subtitle, trend, accent = '#f4c430', icon }: MetricCardProps) {
  return (
    <div className="stat-card">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-slate-400">{title}</p>
          <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
          {subtitle ? <p className="mt-1 text-sm text-slate-500">{subtitle}</p> : null}
        </div>
        <div className="rounded-2xl p-2" style={{ background: `${accent}18`, color: accent }}>
          {icon}
        </div>
      </div>
      {trend ? <p className="mt-4 text-sm text-emerald-400">{trend}</p> : null}
    </div>
  );
}
