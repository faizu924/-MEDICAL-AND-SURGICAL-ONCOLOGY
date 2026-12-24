import React from 'react';

interface KpiCardProps {
  title: string;
  value: string | number;
  subtext?: string;
  subtextTone?: 'positive' | 'danger' | 'neutral';
  icon: React.ReactNode;
  iconBgClass: string;
}

export const KpiCard: React.FC<KpiCardProps> = ({
  title,
  value,
  subtext,
  subtextTone = 'positive',
  icon,
  iconBgClass,
}) => {
  const toneClass =
    subtextTone === 'danger'
      ? 'text-rose-600'
      : subtextTone === 'neutral'
      ? 'text-slate-500'
      : 'text-emerald-600';

  return (
    <div className="card-glass flex items-center gap-3.5 rounded-2xl px-4 py-3.5 transition-all hover:shadow-md">
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${iconBgClass}`}
      >
        {icon}
      </div>
      <div className="min-w-0">
        <p className="truncate text-xs font-medium text-slate-500">{title}</p>
        <p className="mt-0.5 text-2xl font-bold tracking-tight text-slate-900">{value}</p>
        {subtext && (
          <p className={`mt-0.5 truncate text-[11px] font-medium ${toneClass}`}>{subtext}</p>
        )}
      </div>
    </div>
  );
};
