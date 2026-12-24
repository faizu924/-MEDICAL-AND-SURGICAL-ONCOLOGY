import React, { useMemo, useState } from 'react';
import {
  BedDouble,
  Calendar,
  Scissors,
  CheckCircle2,
  AlertTriangle,
  Plus,
  HeartPulse,
  ClipboardList,
  Clock,
  FileText,
} from 'lucide-react';
import { KpiCard } from '../components/KpiCard';
import { StatusBadge } from '../components/StatusBadge';
import { RECENT_SURGERIES_LIST, UPCOMING_SURGERIES_LIST } from '../data/mockData';
import type { UpcomingSurgery } from '../types/oncology';

interface SurgeriesViewProps {
  surgeries: UpcomingSurgery[];
  onOpenScheduleSurgery: () => void;
  onViewPatient: (name: string) => void;
}

export const SurgeriesView: React.FC<SurgeriesViewProps> = ({
  surgeries,
  onOpenScheduleSurgery,
  onViewPatient,
}) => {
  const [timeframe, setTimeframe] = useState<'Today' | 'This Week' | 'All'>('Today');
  const [bottomTab, setBottomTab] = useState<'Recent Surgeries' | 'Post-Op Patients' | 'Surgery Reports'>('Recent Surgeries');

  const filteredUpcoming = useMemo(() => {
    if (timeframe === 'All') return surgeries;
    if (timeframe === 'This Week') return surgeries;
    return surgeries.filter((s) => s.timeframe === 'Today');
  }, [surgeries, timeframe]);

  const allSurgeries = surgeries.length ? surgeries : UPCOMING_SURGERIES_LIST;

  return (
    <div className="space-y-3.5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-baseline gap-3">
          <h1 className="text-xl font-bold tracking-tight text-slate-900">
            Surgical Management
          </h1>
          <span className="text-slate-300">|</span>
          <span className="text-xs font-medium text-slate-600">
            Medical &amp; Surgical Oncology
          </span>
        </div>

        <button
          onClick={onOpenScheduleSurgery}
          className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-teal-100/90 px-3.5 py-2 text-xs font-semibold text-teal-900 shadow-2xs transition hover:bg-teal-200/80"
        >
          <Plus className="h-4 w-4" />
          Schedule Surgery
        </button>
      </div>

      {/* 6 KPI Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <KpiCard
          title="Total Surgeries"
          value={allSurgeries.length + RECENT_SURGERIES_LIST.length}
          subtext="Upcoming & completed"
          icon={<BedDouble className="h-5 w-5 text-emerald-600" />}
          iconBgClass="bg-emerald-100/80"
        />
        <KpiCard
          title="Scheduled"
          value={
            allSurgeries.filter((s) => s.status === 'Scheduled' || s.status === 'Confirmed').length
          }
          icon={<Calendar className="h-5 w-5 text-purple-600" />}
          iconBgClass="bg-purple-100/80"
        />
        <KpiCard
          title="Pre-Op / In Progress"
          value={
            allSurgeries.filter((s) => s.status === 'Pre-op' || s.status === 'In Progress').length
          }
          icon={<Scissors className="h-5 w-5 text-teal-600" />}
          iconBgClass="bg-teal-100/80"
        />
        <KpiCard
          title="Completed"
          value={RECENT_SURGERIES_LIST.length}
          icon={<CheckCircle2 className="h-5 w-5 text-emerald-600" />}
          iconBgClass="bg-emerald-100/80"
        />
        <KpiCard
          title="Post-Op Care"
          value={RECENT_SURGERIES_LIST.filter((r) => r.status === 'In Recovery').length}
          icon={<BedDouble className="h-5 w-5 text-purple-600" />}
          iconBgClass="bg-purple-100/80"
        />
        <KpiCard
          title="Follow-up Due"
          value={RECENT_SURGERIES_LIST.filter((r) => r.status === 'Follow-up').length}
          icon={<AlertTriangle className="h-5 w-5 text-rose-600" />}
          iconBgClass="bg-rose-100/80"
        />
      </div>

      {/* Main Content Grid — equal height columns */}
      <div className="grid grid-cols-1 items-stretch gap-3.5 xl:grid-cols-12">
        {/* Left 8 cols */}
        <div className="flex flex-col gap-3.5 xl:col-span-8">
          {/* Surgery Schedule (Upcoming) */}
          <div className="card-glass rounded-2xl p-3.5">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-teal-600" />
                <h2 className="text-base font-bold text-slate-900">
                  Surgery Schedule (Upcoming)
                </h2>
              </div>
              <div className="flex items-center gap-1.5">
                {(
                  [
                    {
                      id: 'Today',
                      label: `Today (${allSurgeries.filter((s) => s.timeframe === 'Today').length})`,
                    },
                    {
                      id: 'This Week',
                      label: `This Week (${allSurgeries.length})`,
                    },
                    { id: 'All', label: `All (${allSurgeries.length})` },
                  ] as const
                ).map((pill) => (
                  <button
                    key={pill.id}
                    onClick={() => setTimeframe(pill.id)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                      timeframe === pill.id
                        ? 'border border-teal-200 bg-teal-100/90 text-teal-900'
                        : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-sky-50/70 text-slate-600">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Time</th>
                    <th className="px-3 py-2 font-semibold">Patient Name</th>
                    <th className="px-3 py-2 font-semibold">UHID</th>
                    <th className="px-3 py-2 font-semibold">Surgery / Procedure</th>
                    <th className="px-3 py-2 font-semibold">Surgeon</th>
                    <th className="px-3 py-2 font-semibold">OT</th>
                    <th className="px-3 py-2 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredUpcoming.map((s) => (
                    <tr
                      key={s.id}
                      onClick={() => onViewPatient(s.patientName)}
                      className="cursor-pointer hover:bg-sky-50/40"
                    >
                      <td className="px-3 py-2 font-medium text-slate-600">{s.time}</td>
                      <td className="px-3 py-2">
                        <div className="flex items-center gap-2">
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${s.avatarBg} ${s.avatarText}`}
                          >
                            {s.initials}
                          </span>
                          <span className="font-bold text-slate-900 hover:text-teal-700 hover:underline">{s.patientName}</span>
                        </div>
                      </td>
                      <td className="px-3 py-2 text-slate-600">{s.uhid}</td>
                      <td className="px-3 py-2 font-medium text-slate-800">{s.procedure}</td>
                      <td className="px-3 py-2 text-slate-700">{s.surgeon}</td>
                      <td className="px-3 py-2 font-semibold text-slate-700">{s.ot}</td>
                      <td className="px-3 py-2">
                        <StatusBadge label={s.status} size="xs" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bottom Left: Recent Surgeries / Post-Op / Reports (flex-1 to match right column height) */}
          <div className="card-glass flex flex-1 flex-col rounded-2xl p-3.5">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    { id: 'Recent Surgeries', icon: Clock },
                    { id: 'Post-Op Patients', icon: BedDouble },
                    { id: 'Surgery Reports', icon: FileText },
                  ] as const
                ).map((t) => {
                  const Icon = t.icon;
                  const active = bottomTab === t.id;
                  return (
                    <button
                      key={t.id}
                      onClick={() => setBottomTab(t.id)}
                      className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                        active
                          ? 'border border-teal-200 bg-teal-100/90 text-teal-900'
                          : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {t.id}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => setBottomTab('Recent Surgeries')}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                View All
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-sky-50/70 text-slate-600">
                  <tr>
                    <th className="px-3 py-2 font-semibold">Date</th>
                    <th className="px-3 py-2 font-semibold">Patient Name</th>
                    <th className="px-3 py-2 font-semibold">Procedure</th>
                    <th className="px-3 py-2 font-semibold">Surgeon</th>
                    <th className="px-3 py-2 font-semibold">Outcome</th>
                    <th className="px-3 py-2 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {RECENT_SURGERIES_LIST.filter((r) =>
                    bottomTab === 'Post-Op Patients' ? r.status !== 'Discharged' : true
                  ).map((r) => (
                    <tr
                      key={r.id}
                      onClick={() => onViewPatient(r.patientName)}
                      className="cursor-pointer hover:bg-sky-50/40"
                    >
                      <td className="px-3 py-2 text-slate-600">{r.date}</td>
                      <td className="px-3 py-2">
                        <div className="flex items-center gap-2">
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${r.avatarBg} ${r.avatarText}`}
                          >
                            {r.initials}
                          </span>
                          <span className="font-bold text-slate-900 hover:text-teal-700 hover:underline">{r.patientName}</span>
                        </div>
                      </td>
                      <td className="px-3 py-2 font-medium text-slate-800">{r.procedure}</td>
                      <td className="px-3 py-2 text-slate-700">{r.surgeon}</td>
                      <td className="px-3 py-2">
                        <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {r.outcome}
                        </span>
                      </td>
                      <td className="px-3 py-2">
                        <StatusBadge label={r.status} size="xs" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right 4 cols */}
        <div className="flex flex-col gap-3.5 xl:col-span-4">
          {/* OT Status */}
          <div className="card-glass rounded-2xl p-3.5">
            <div className="mb-2.5 flex items-center gap-2">
              <BedDouble className="h-4 w-4 text-teal-600" />
              <h3 className="text-sm font-bold text-slate-900">OT Status</h3>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <button
                onClick={() => onViewPatient('Mr. Arun Kumar')}
                className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-2 transition hover:border-emerald-300"
              >
                <div className="flex items-center justify-center gap-1 text-xs font-bold text-slate-900">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  OT - 01
                </div>
                <div className="mt-0.5 text-xs font-semibold text-emerald-700">In Use</div>
                <div className="mt-0.5 truncate text-[10.5px] text-slate-500">Mr. Arun Kumar</div>
              </button>
              <button
                onClick={() => onViewPatient('Mrs. Priya Kumar')}
                className="rounded-xl border border-sky-200 bg-sky-50/60 p-2 transition hover:border-sky-300"
              >
                <div className="flex items-center justify-center gap-1 text-xs font-bold text-slate-900">
                  <span className="h-2 w-2 rounded-full bg-sky-500" />
                  OT - 02
                </div>
                <div className="mt-0.5 text-xs font-semibold text-sky-700">Scheduled</div>
                <div className="mt-0.5 text-[10.5px] text-slate-500">11:30 AM</div>
              </button>
              <button
                onClick={onOpenScheduleSurgery}
                className="rounded-xl border border-slate-200 bg-slate-50/80 p-2 transition hover:border-teal-300"
              >
                <div className="flex items-center justify-center gap-1 text-xs font-bold text-slate-900">
                  <span className="h-2 w-2 rounded-full bg-slate-400" />
                  OT - 03
                </div>
                <div className="mt-0.5 text-xs font-semibold text-slate-700">Available</div>
                <div className="mt-0.5 text-[10.5px] text-slate-500">Schedule</div>
              </button>
            </div>
          </div>

          {/* Surgery Summary (This Month) */}
          <div className="card-glass rounded-2xl p-3.5">
            <div className="mb-2 flex items-center gap-2">
              <ClipboardList className="h-4 w-4 text-teal-600" />
              <h3 className="text-sm font-bold text-slate-900">Surgery Summary (This Month)</h3>
            </div>
            <div className="divide-y divide-slate-100 text-xs">
              {[
                { label: 'Major Surgeries', val: 36, icon: Scissors, color: 'text-sky-600' },
                { label: 'Minor Procedures', val: 28, icon: Scissors, color: 'text-teal-600' },
                { label: 'Oncology Surgeries', val: 42, icon: BedDouble, color: 'text-indigo-600' },
                { label: 'Completed', val: 82, icon: CheckCircle2, color: 'text-emerald-600' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center justify-between py-2">
                    <span className="flex items-center gap-2 font-medium text-slate-700">
                      <Icon className={`h-4 w-4 ${item.color}`} />
                      {item.label}
                    </span>
                    <span className="font-bold text-slate-900">{item.val}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Post-Operative Monitoring (flex-1 to align with left column) */}
          <div className="card-glass flex flex-1 flex-col rounded-2xl p-3.5">
            <div className="mb-2 flex items-center gap-2">
              <HeartPulse className="h-4 w-4 text-teal-600" />
              <h3 className="text-sm font-bold text-slate-900">Post-Operative Monitoring</h3>
            </div>
            <div className="flex flex-1 flex-col justify-between divide-y divide-slate-100 text-xs">
              {[
                { label: 'Patients in Recovery', val: 6 },
                { label: 'ICU Monitoring', val: 2 },
                { label: 'Ward Care', val: 12 },
                { label: 'Follow-up Due', val: 18 },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between py-2">
                  <span className="font-medium text-slate-700">{item.label}</span>
                  <span className="font-bold text-slate-900">{item.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
