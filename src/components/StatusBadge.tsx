import React from 'react';

const STATUS_STYLES: Record<string, string> = {
  Completed: 'bg-sky-100 text-sky-700',
  Administered: 'bg-emerald-100 text-emerald-700',
  Given: 'bg-emerald-100 text-emerald-700',
  'In Progress': 'bg-emerald-100 text-emerald-700',
  Ongoing: 'bg-emerald-100 text-emerald-700',
  Active: 'bg-emerald-100 text-emerald-700',
  Confirmed: 'bg-emerald-100 text-emerald-700',
  Discharged: 'bg-emerald-100 text-emerald-700',
  Finalized: 'bg-emerald-100 text-emerald-700',
  Scheduled: 'bg-sky-100 text-sky-700',
  Started: 'bg-sky-100 text-sky-700',
  Reviewed: 'bg-sky-100 text-sky-700',
  'In Recovery': 'bg-sky-100 text-sky-700',
  'On Treatment': 'bg-sky-100 text-sky-700',
  Pending: 'bg-amber-100 text-amber-700',
  Waiting: 'bg-amber-100 text-amber-700',
  'Pre-op': 'bg-amber-100 text-amber-700',
  'Pre-Op': 'bg-amber-100 text-amber-700',
  'Follow-up': 'bg-amber-100 text-amber-700',
  'Post-Op': 'bg-rose-100 text-rose-700',
  'Post-Surgery': 'bg-purple-100 text-purple-700',
  'Medical Oncology': 'bg-indigo-100 text-indigo-700',
  'Surgical Oncology': 'bg-amber-100 text-amber-800',
  Chemotherapy: 'bg-cyan-100 text-cyan-700',
  Chemo: 'bg-emerald-100 text-emerald-700',
  Supportive: 'bg-sky-100 text-sky-700',
  Consultation: 'bg-sky-100 text-sky-700',
  Mild: 'bg-emerald-100 text-emerald-700',
  Moderate: 'bg-amber-100 text-amber-700',
  Severe: 'bg-rose-100 text-rose-700',
  High: 'bg-rose-500 text-white',
  Medium: 'bg-amber-400 text-slate-900',
  Low: 'bg-emerald-500 text-white',
};

interface StatusBadgeProps {
  label: string;
  size?: 'xs' | 'sm';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ label, size = 'sm' }) => {
  const style = STATUS_STYLES[label] || 'bg-slate-100 text-slate-700';
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full font-semibold whitespace-nowrap ${
        size === 'xs' ? 'px-2 py-0.5 text-[10.5px]' : 'px-2.5 py-0.5 text-xs'
      } ${style}`}
    >
      {label}
    </span>
  );
};
