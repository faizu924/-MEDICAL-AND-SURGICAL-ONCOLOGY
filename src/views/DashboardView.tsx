import React, { useState } from 'react';
import {
  Users,
  Calendar,
  Syringe,
  Scissors,
  BedDouble,
  ClipboardList,
  Eye,
  BarChart2,
} from 'lucide-react';
import { KpiCard } from '../components/KpiCard';
import { StatusBadge } from '../components/StatusBadge';
import {
  DASHBOARD_APPOINTMENTS,
  DASHBOARD_CHEMO_TODAY,
} from '../data/mockData';
import type {
  AppointmentCardItem,
  ChemoPatientRow,
  NavTab,
  OncologyPatient,
  TreatmentPlan,
  UpcomingSurgery,
} from '../types/oncology';

interface DashboardViewProps {
  patients: OncologyPatient[];
  appointments: AppointmentCardItem[];
  chemoPatients: ChemoPatientRow[];
  surgeries: UpcomingSurgery[];
  treatmentPlans: TreatmentPlan[];
  onNavigate: (tab: NavTab) => void;
  onViewPatient: (uhidOrName: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  patients,
  appointments,
  chemoPatients,
  surgeries,
  treatmentPlans,
  onNavigate,
  onViewPatient,
}) => {
  const [hoveredBar, setHoveredBar] = useState<string | null>(null);

  const admittedCount = patients.filter(
    (p) => p.status === 'Admitted (IPD)' || p.status === 'Pre-Op' || p.status === 'Post-Op'
  ).length;
  const followUpCount = patients.filter((p) => p.status === 'Follow-up').length;

  const treatmentStatusBars = [
    {
      label: 'Chemotherapy',
      count: treatmentPlans.filter((t) => t.treatmentType === 'Chemotherapy').length,
      color: 'bg-emerald-400',
    },
    {
      label: 'Surgery',
      count: surgeries.length,
      color: 'bg-sky-400',
    },
    {
      label: 'Radiotherapy',
      count: treatmentPlans.filter((t) => t.treatmentType === 'Radiotherapy').length,
      color: 'bg-cyan-400',
    },
    {
      label: 'Targeted / Immunotherapy',
      count: treatmentPlans.filter(
        (t) =>
          t.treatmentType === 'Targeted Therapy' || t.treatmentType === 'Immunotherapy'
      ).length,
      color: 'bg-teal-400',
    },
    {
      label: 'Surveillance / Follow-up',
      count: followUpCount,
      color: 'bg-teal-500',
    },
  ];
  const maxBar = Math.max(1, ...treatmentStatusBars.map((b) => b.count));
  const totalTreatmentCount = Math.max(
    1,
    treatmentStatusBars.reduce((sum, b) => sum + b.count, 0)
  );

  return (
    <div className="space-y-5">
      {/* Page Title */}
      <div className="flex flex-wrap items-baseline gap-3">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          Medical &amp; Surgical Oncology Dashboard
        </h1>
        <span className="text-sm font-medium text-slate-500">
          Welcome back, Dr. Smith
        </span>
      </div>

      {/* 6 KPI Cards — clickable to jump to respective department view */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <div onClick={() => onNavigate('patients')} className="cursor-pointer">
          <KpiCard
            title="Total Oncology Patients"
            value={patients.length}
            subtext="Registered in registry"
            icon={<Users className="h-5 w-5 text-emerald-600" />}
            iconBgClass="bg-emerald-100/80"
          />
        </div>
        <div onClick={() => onNavigate('appointments')} className="cursor-pointer">
          <KpiCard
            title="Today's Appointments"
            value={appointments.length}
            subtext="Medical & Surgical"
            icon={<Calendar className="h-5 w-5 text-sky-600" />}
            iconBgClass="bg-sky-100/80"
          />
        </div>
        <div onClick={() => onNavigate('chemotherapy')} className="cursor-pointer">
          <KpiCard
            title="Active Chemotherapy"
            value={chemoPatients.length}
            subtext={`${chemoPatients.filter((c) => c.status === 'In Progress' || c.status === 'Ongoing').length} ongoing cycles`}
            icon={<Syringe className="h-5 w-5 text-emerald-600" />}
            iconBgClass="bg-emerald-100/80"
          />
        </div>
        <div onClick={() => onNavigate('surgeries')} className="cursor-pointer">
          <KpiCard
            title="Scheduled Surgeries"
            value={surgeries.length}
            subtext={`${surgeries.filter((s) => s.timeframe === 'Today').length} today`}
            icon={<Scissors className="h-5 w-5 text-sky-600" />}
            iconBgClass="bg-sky-100/80"
          />
        </div>
        <div onClick={() => onNavigate('patients')} className="cursor-pointer">
          <KpiCard
            title="Admitted / Surgical"
            value={admittedCount}
            subtext="Pre-Op, Post-Op & IPD"
            icon={<BedDouble className="h-5 w-5 text-emerald-600" />}
            iconBgClass="bg-emerald-100/80"
          />
        </div>
        <div onClick={() => onNavigate('patients')} className="cursor-pointer">
          <KpiCard
            title="Pending Follow-ups"
            value={followUpCount}
            subtext="Surveillance due"
            subtextTone="danger"
            icon={<ClipboardList className="h-5 w-5 text-rose-600" />}
            iconBgClass="bg-rose-100/80"
          />
        </div>
      </div>

      {/* Middle Row: Today's Appointments + Treatment Status */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        {/* Today's Appointments */}
        <div className="card-glass rounded-2xl p-4 xl:col-span-8">
          <div className="mb-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-teal-600" />
              <h2 className="text-base font-bold text-slate-900">Today&apos;s Appointments</h2>
            </div>
            <button
              onClick={() => onNavigate('appointments')}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              View All
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {DASHBOARD_APPOINTMENTS.map((appt) => (
              <div
                key={appt.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white/90 p-3 transition hover:border-teal-200 hover:shadow-sm"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[11px] font-semibold text-slate-500">{appt.time}</span>
                  <StatusBadge label={appt.type} size="xs" />
                </div>

                <div className="my-3 flex flex-col items-center text-center">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold ${appt.avatarBg} ${appt.avatarText}`}
                  >
                    {appt.initials}
                  </div>
                  <p
                    onClick={() => onViewPatient(appt.name)}
                    className="mt-2 cursor-pointer text-sm font-bold text-slate-900 hover:text-teal-700 hover:underline"
                  >
                    {appt.name}
                  </p>
                  <p className="text-[11px] font-medium text-slate-500">{appt.uhid}</p>
                  <p className="mt-0.5 text-[11px] text-slate-600">{appt.cancerType}</p>
                </div>

                <div className="flex items-center justify-between gap-1 border-t border-slate-100 pt-2">
                  <StatusBadge label={appt.status} size="xs" />
                  <button
                    onClick={() => onViewPatient(appt.name)}
                    className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 transition hover:bg-teal-50 hover:text-teal-700"
                  >
                    <Eye className="h-3 w-3" />
                    View
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Treatment Status */}
        <div className="card-glass rounded-2xl p-4 xl:col-span-4">
          <div className="mb-4 flex items-center gap-2">
            <BarChart2 className="h-5 w-5 text-teal-600" />
            <h2 className="text-base font-bold text-slate-900">Treatment Status</h2>
          </div>

          <div className="space-y-4">
            {treatmentStatusBars.map((item) => {
              const widthPct = Math.round((item.count / maxBar) * 100);
              const sharePct = Math.round((item.count / totalTreatmentCount) * 100);
              const isHovered = hoveredBar === item.label;
              return (
                <div
                  key={item.label}
                  onMouseEnter={() => setHoveredBar(item.label)}
                  onMouseLeave={() => setHoveredBar((curr) => (curr === item.label ? null : curr))}
                  className="relative grid cursor-pointer grid-cols-12 items-center gap-3 rounded-lg px-1 py-0.5 transition hover:bg-slate-50/80"
                >
                  <span className="col-span-5 truncate text-xs font-semibold text-slate-700">
                    {item.label}
                  </span>
                  <div className="col-span-6 h-3 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${item.color} transition-all duration-300 ${
                        isHovered ? 'brightness-95 ring-2 ring-teal-200' : ''
                      }`}
                      style={{ width: `${widthPct}%` }}
                    />
                  </div>
                  <span className="col-span-1 text-right text-xs font-bold text-slate-800">
                    {item.count}
                  </span>

                  {isHovered && (
                    <div className="pointer-events-none absolute -top-9 right-4 z-30 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-800 shadow-lg">
                      {item.label}: <span className="text-teal-700">{item.count} patients</span> ({sharePct}%)
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Row: Upcoming Surgeries + Chemotherapy Schedule - Today */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Upcoming Surgeries */}
        <div className="card-glass rounded-2xl p-4">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Scissors className="h-5 w-5 text-teal-600" />
              <h2 className="text-base font-bold text-slate-900">Upcoming Surgeries</h2>
            </div>
            <button
              onClick={() => onNavigate('surgeries')}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              View All
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200/80 text-slate-500">
                  <th className="py-2.5 pr-3 font-semibold">Date &amp; Time</th>
                  <th className="py-2.5 pr-3 font-semibold">Patient</th>
                  <th className="py-2.5 pr-3 font-semibold">Procedure</th>
                  <th className="py-2.5 pr-3 font-semibold">Surgeon</th>
                  <th className="py-2.5 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {surgeries.slice(0, 3).map((surg) => (
                  <tr key={surg.id} className="hover:bg-slate-50/70">
                    <td className="py-3 pr-3 font-medium text-slate-600">
                      {surg.dateLabel}, {surg.time}
                    </td>
                    <td className="py-3 pr-3">
                      <button
                        onClick={() => onViewPatient(surg.patientName)}
                        className="font-bold text-slate-900 hover:text-teal-700 hover:underline"
                      >
                        {surg.patientName}
                      </button>{' '}
                      <span className="text-slate-500">({surg.uhid})</span>
                    </td>
                    <td className="py-3 pr-3 font-medium text-slate-700">{surg.procedure}</td>
                    <td className="py-3 pr-3 text-slate-600">{surg.surgeon}</td>
                    <td className="py-3">
                      <StatusBadge label={surg.status} size="xs" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Chemotherapy Schedule - Today */}
        <div className="card-glass rounded-2xl p-4">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Syringe className="h-5 w-5 text-teal-600" />
              <h2 className="text-base font-bold text-slate-900">
                Chemotherapy Schedule – Today
              </h2>
            </div>
            <button
              onClick={() => onNavigate('chemotherapy')}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              View All
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200/80 text-slate-500">
                  <th className="py-2.5 pr-3 font-semibold">Chair</th>
                  <th className="py-2.5 pr-3 font-semibold">Patient</th>
                  <th className="py-2.5 pr-3 font-semibold">Regimen / Cycle</th>
                  <th className="py-2.5 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {DASHBOARD_CHEMO_TODAY.map((row) => (
                  <tr key={row.chair} className="hover:bg-slate-50/70">
                    <td className="py-3 pr-3 font-bold text-slate-700">{row.chair}</td>
                    <td className="py-3 pr-3">
                      <button
                        onClick={() => onViewPatient(row.patient)}
                        className="font-bold text-slate-900 hover:text-teal-700 hover:underline"
                      >
                        {row.patient}
                      </button>{' '}
                      <span className="text-slate-500">({row.uhid})</span>
                    </td>
                    <td className="py-3 pr-3 font-medium text-slate-700">{row.regimen}</td>
                    <td className="py-3">
                      <StatusBadge label={row.status} size="xs" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
