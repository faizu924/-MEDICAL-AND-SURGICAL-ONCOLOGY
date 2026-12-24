import React, { useMemo, useState } from 'react';
import {
  ClipboardList,
  Syringe,
  Radiation,
  Scissors,
  Crosshair,
  ShieldCheck,
  Search,
  Eye,
  Plus,
  ArrowRight,
  Calendar,
  BarChart2,
  Play,
  CheckCircle2,
  CalendarClock,
} from 'lucide-react';
import { KpiCard } from '../components/KpiCard';
import { StatusBadge } from '../components/StatusBadge';
import {
  CANCER_TYPES,
  DOCTORS,
  UPCOMING_TREATMENT_SESSIONS,
} from '../data/mockData';
import type { TreatmentPlan } from '../types/oncology';

interface TreatmentViewProps {
  plans: TreatmentPlan[];
  onOpenNewPlan: () => void;
  onViewPatient: (name: string) => void;
}

export const TreatmentView: React.FC<TreatmentViewProps> = ({
  plans,
  onOpenNewPlan,
  onViewPatient,
}) => {
  const [search, setSearch] = useState('');
  const [cancerFilter, setCancerFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [doctorFilter, setDoctorFilter] = useState('All');
  const [page, setPage] = useState(1);
  const [hoveredSlice, setHoveredSlice] = useState<'Chemotherapy' | 'Radiotherapy' | 'Surgical Treatment' | null>(null);

  const chemoCount = plans.filter((p) => p.treatmentType === 'Chemotherapy').length;
  const radioCount = plans.filter((p) => p.treatmentType === 'Radiotherapy').length;
  const surgCount = plans.filter((p) => p.treatmentType === 'Surgery + Adjuvant').length;
  const targetedCount = plans.filter((p) => p.treatmentType === 'Targeted Therapy').length;
  const immunoCount = plans.filter((p) => p.treatmentType === 'Immunotherapy').length;
  const donutTotal = Math.max(1, chemoCount + radioCount + surgCount);

  const donutData = {
    Chemotherapy: {
      count: chemoCount,
      pct: `${Math.round((chemoCount / donutTotal) * 100)}%`,
      color: 'text-sky-700',
    },
    Radiotherapy: {
      count: radioCount,
      pct: `${Math.round((radioCount / donutTotal) * 100)}%`,
      color: 'text-green-700',
    },
    'Surgical Treatment': {
      count: surgCount,
      pct: `${Math.round((surgCount / donutTotal) * 100)}%`,
      color: 'text-amber-700',
    },
  };

  const filtered = useMemo(() => {
    return plans.filter((plan) => {
      if (
        search &&
        !plan.uhid.toLowerCase().includes(search.toLowerCase()) &&
        !plan.patientName.toLowerCase().includes(search.toLowerCase()) &&
        !plan.cancerType.toLowerCase().includes(search.toLowerCase())
      ) {
        return false;
      }
      if (cancerFilter !== 'All' && plan.cancerType !== cancerFilter) return false;
      if (typeFilter !== 'All' && plan.treatmentType !== typeFilter) return false;
      if (statusFilter !== 'All' && plan.status !== statusFilter) return false;
      if (doctorFilter !== 'All' && plan.doctor !== doctorFilter) return false;
      return true;
    });
  }, [search, cancerFilter, typeFilter, statusFilter, doctorFilter]);

  const handleClear = () => {
    setSearch('');
    setCancerFilter('All');
    setTypeFilter('All');
    setStatusFilter('All');
    setDoctorFilter('All');
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-baseline gap-3">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Treatment Management
          </h1>
          <span className="text-slate-300">|</span>
          <span className="text-sm font-medium text-slate-600">
            Medical &amp; Surgical Oncology
          </span>
        </div>

        <button
          onClick={onOpenNewPlan}
          className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-teal-100/90 px-4 py-2.5 text-xs font-semibold text-teal-900 shadow-2xs transition hover:bg-teal-200/80"
        >
          <Plus className="h-4 w-4" />
          New Treatment Plan
        </button>
      </div>

      {/* 6 KPI Cards */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <KpiCard
          title="Active Treatment Plans"
          value={plans.length}
          subtext="Active oncology protocols"
          icon={<ClipboardList className="h-5 w-5 text-emerald-600" />}
          iconBgClass="bg-emerald-100/80"
        />
        <KpiCard
          title="Chemotherapy"
          value={chemoCount}
          icon={<Syringe className="h-5 w-5 text-sky-600" />}
          iconBgClass="bg-sky-100/80"
        />
        <KpiCard
          title="Radiotherapy"
          value={radioCount}
          icon={<Radiation className="h-5 w-5 text-purple-600" />}
          iconBgClass="bg-purple-100/80"
        />
        <KpiCard
          title="Surgical Treatment"
          value={surgCount}
          icon={<Scissors className="h-5 w-5 text-cyan-600" />}
          iconBgClass="bg-cyan-100/80"
        />
        <KpiCard
          title="Targeted Therapy"
          value={targetedCount}
          icon={<Crosshair className="h-5 w-5 text-rose-600" />}
          iconBgClass="bg-rose-100/80"
        />
        <KpiCard
          title="Immunotherapy"
          value={immunoCount}
          icon={<ShieldCheck className="h-5 w-5 text-emerald-600" />}
          iconBgClass="bg-emerald-100/80"
        />
      </div>

      {/* Main Content Split */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
        {/* Left: Treatment Plans Table */}
        <div className="card-glass flex flex-col justify-between rounded-2xl p-4 xl:col-span-8">
          <div className="space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <ClipboardList className="h-5 w-5 text-teal-600" />
                <h2 className="text-base font-bold text-slate-900">
                  Treatment Plans (Oncology Patients)
                </h2>
              </div>
              <div className="relative w-full sm:w-72">
                <Search className="absolute top-2.5 left-3 h-3.5 w-3.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search by UHID, Patient Name or Cancer Type"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white py-2 pr-3 pl-8 text-xs outline-none focus:border-teal-400"
                />
              </div>
            </div>

            {/* Filter Row */}
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={cancerFilter}
                onChange={(e) => setCancerFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700 outline-none"
              >
                <option value="All">All Cancer Types</option>
                {CANCER_TYPES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700 outline-none"
              >
                <option value="All">All Treatment Types</option>
                <option value="Chemotherapy">Chemotherapy</option>
                <option value="Targeted Therapy">Targeted Therapy</option>
                <option value="Radiotherapy">Radiotherapy</option>
                <option value="Immunotherapy">Immunotherapy</option>
                <option value="Surgery + Adjuvant">Surgery + Adjuvant</option>
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700 outline-none"
              >
                <option value="All">All Status</option>
                <option value="Ongoing">Ongoing</option>
                <option value="Scheduled">Scheduled</option>
                <option value="In Progress">In Progress</option>
                <option value="Post-Surgery">Post-Surgery</option>
              </select>
              <select
                value={doctorFilter}
                onChange={(e) => setDoctorFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700 outline-none"
              >
                <option value="All">All Doctors</option>
                {DOCTORS.slice(0, 3).map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              <button
                onClick={handleClear}
                className="ml-auto rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Clear
              </button>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-sky-50/70 text-slate-600">
                  <tr>
                    <th className="px-3 py-2.5 font-semibold">UHID</th>
                    <th className="px-3 py-2.5 font-semibold">Patient Name</th>
                    <th className="px-3 py-2.5 font-semibold">Cancer Type</th>
                    <th className="px-3 py-2.5 font-semibold">Treatment Type</th>
                    <th className="px-3 py-2.5 font-semibold">Current Cycle</th>
                    <th className="px-3 py-2.5 font-semibold">Next Session</th>
                    <th className="px-3 py-2.5 font-semibold">Status</th>
                    <th className="px-3 py-2.5 text-right font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.map((row) => (
                    <tr key={row.id} className="hover:bg-sky-50/40">
                      <td className="px-3 py-3 font-medium text-slate-600">{row.uhid}</td>
                      <td className="px-3 py-3">
                        <button
                          onClick={() => onViewPatient(row.patientName)}
                          className="group flex items-center gap-2 text-left"
                        >
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${row.avatarBg} ${row.avatarText}`}
                          >
                            {row.initials}
                          </span>
                          <span className="font-bold text-slate-900 group-hover:text-teal-700 group-hover:underline">
                            {row.patientName}
                          </span>
                        </button>
                      </td>
                      <td className="px-3 py-3 text-slate-700">{row.cancerType}</td>
                      <td className="px-3 py-3 font-medium text-slate-800">{row.treatmentType}</td>
                      <td className="px-3 py-3 text-slate-700">{row.currentCycle}</td>
                      <td className="px-3 py-3 text-slate-600">{row.nextSession}</td>
                      <td className="px-3 py-3">
                        <StatusBadge label={row.status} size="xs" />
                      </td>
                      <td className="px-3 py-3 text-right">
                        <button
                          onClick={() => onViewPatient(row.patientName)}
                          className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-teal-50 hover:text-teal-700"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {(() => {
            const perPage = 10;
            const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
            const safePage = Math.min(page, totalPages);
            const pageNums = Array.from({ length: totalPages }, (_, i) => i + 1);
            return (
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
                <span>
                  Showing {filtered.length === 0 ? 0 : (safePage - 1) * perPage + 1}–
                  {Math.min(safePage * perPage, filtered.length)} of {filtered.length} treatment
                  plans
                </span>
                <div className="flex items-center gap-1">
                  {pageNums.map((n) => (
                    <button
                      key={n}
                      onClick={() => setPage(n)}
                      className={`flex h-7 w-7 items-center justify-center rounded-lg font-semibold ${
                        safePage === n
                          ? 'border border-teal-200 bg-teal-100/90 text-teal-900'
                          : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            );
          })()}
        </div>

        {/* Right Column */}
        <div className="space-y-4 xl:col-span-4">
          {/* Treatment Summary Donut */}
          <div className="card-glass rounded-2xl p-4">
            <div className="mb-3 flex items-center gap-2">
              <ClipboardList className="h-4 w-4 text-teal-600" />
              <h3 className="text-base font-bold text-slate-900">Treatment Summary</h3>
            </div>

            <div className="relative flex items-center justify-between gap-4">
              <div className="relative flex h-32 w-32 shrink-0 items-center justify-center">
                <svg viewBox="0 0 36 36" className="h-32 w-32 -rotate-90">
                  {/* Track */}
                  <circle
                    cx="18"
                    cy="18"
                    r="14"
                    fill="none"
                    stroke="#e2e8f0"
                    strokeWidth="4.5"
                  />
                  {/* Chemotherapy 72% */}
                  <circle
                    cx="18"
                    cy="18"
                    r="14"
                    fill="none"
                    stroke="#0284c7"
                    strokeWidth={hoveredSlice === 'Chemotherapy' ? '5.6' : '4.5'}
                    strokeDasharray="63.3 88"
                    strokeDashoffset="0"
                    className="cursor-pointer transition-all"
                    onMouseEnter={() => setHoveredSlice('Chemotherapy')}
                    onMouseLeave={() => setHoveredSlice(null)}
                  />
                  {/* Radiotherapy 18% */}
                  <circle
                    cx="18"
                    cy="18"
                    r="14"
                    fill="none"
                    stroke="#16a34a"
                    strokeWidth={hoveredSlice === 'Radiotherapy' ? '5.6' : '4.5'}
                    strokeDasharray="15.8 88"
                    strokeDashoffset="-63.3"
                    className="cursor-pointer transition-all"
                    onMouseEnter={() => setHoveredSlice('Radiotherapy')}
                    onMouseLeave={() => setHoveredSlice(null)}
                  />
                  {/* Surgical Treatment 10% */}
                  <circle
                    cx="18"
                    cy="18"
                    r="14"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth={hoveredSlice === 'Surgical Treatment' ? '5.6' : '4.5'}
                    strokeDasharray="8.8 88"
                    strokeDashoffset="-79.1"
                    className="cursor-pointer transition-all"
                    onMouseEnter={() => setHoveredSlice('Surgical Treatment')}
                    onMouseLeave={() => setHoveredSlice(null)}
                  />
                </svg>
                <div className="pointer-events-none absolute text-center">
                  <div className="text-xl font-extrabold text-slate-900">
                    {hoveredSlice ? donutData[hoveredSlice].count : donutTotal}
                  </div>
                  <div className="text-[10.5px] font-semibold text-slate-500">
                    {hoveredSlice ? donutData[hoveredSlice].pct : 'Patients'}
                  </div>
                </div>
              </div>

              <div className="flex-1 space-y-2 text-xs">
                {(
                  [
                    { label: 'Chemotherapy' as const, dot: 'bg-sky-600' },
                    { label: 'Radiotherapy' as const, dot: 'bg-green-600' },
                    { label: 'Surgical Treatment' as const, dot: 'bg-amber-500' },
                  ] as const
                ).map((seg) => (
                  <div
                    key={seg.label}
                    onMouseEnter={() => setHoveredSlice(seg.label)}
                    onMouseLeave={() => setHoveredSlice(null)}
                    className={`flex cursor-pointer items-center justify-between rounded-lg px-2 py-1 transition ${
                      hoveredSlice === seg.label ? 'bg-slate-100/90' : ''
                    }`}
                  >
                    <span className="flex items-center gap-2 font-medium text-slate-700">
                      <span className={`h-2.5 w-2.5 rounded-full ${seg.dot}`} />
                      {seg.label}
                    </span>
                    <span className="font-bold text-slate-900">
                      {donutData[seg.label].pct}{' '}
                      <span className="text-[10.5px] font-normal text-slate-500">
                        ({donutData[seg.label].count})
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Treatment Pipeline */}
          <div className="card-glass rounded-2xl p-4">
            <div className="mb-3 flex items-center gap-2">
              <BarChart2 className="h-4 w-4 text-teal-600" />
              <h3 className="text-base font-bold text-slate-900">Treatment Pipeline</h3>
            </div>
            <div className="flex items-center justify-between gap-1">
              {[
                {
                  label: 'Planned',
                  val: plans.filter((p) => p.status === 'Scheduled').length,
                  icon: ClipboardList,
                  color: 'text-emerald-600',
                },
                {
                  label: 'In Progress',
                  val: plans.filter((p) => p.status === 'In Progress' || p.status === 'Ongoing')
                    .length,
                  icon: Play,
                  color: 'text-emerald-600',
                },
                {
                  label: 'Completed',
                  val: plans.filter((p) => p.status === 'Post-Surgery').length,
                  icon: CheckCircle2,
                  color: 'text-emerald-600',
                },
                {
                  label: 'Total',
                  val: plans.length,
                  icon: CalendarClock,
                  color: 'text-purple-600',
                },
              ].map((step, i) => {
                const Icon = step.icon;
                return (
                  <React.Fragment key={step.label}>
                    <div className="flex-1 rounded-xl border border-slate-200/80 bg-white px-2 py-2.5 text-center">
                      <Icon className={`mx-auto h-4 w-4 ${step.color}`} />
                      <div className="mt-1 text-base font-bold text-slate-900">{step.val}</div>
                      <div className="text-[10px] font-medium text-slate-500">{step.label}</div>
                    </div>
                    {i < 3 && <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* Upcoming Treatment Sessions */}
          <div className="card-glass rounded-2xl p-4">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-teal-600" />
                <h3 className="text-base font-bold text-slate-900">
                  Upcoming Treatment Sessions
                </h3>
              </div>
              <button className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50">
                View All
              </button>
            </div>

            <table className="w-full text-left text-[11.5px]">
              <thead>
                <tr className="border-b border-slate-200/80 text-slate-500">
                  <th className="py-2 pr-2 font-semibold">Date &amp; Time</th>
                  <th className="py-2 pr-2 font-semibold">Patient Name</th>
                  <th className="py-2 pr-2 font-semibold">Treatment</th>
                  <th className="py-2 font-semibold">Cycle / Session</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {UPCOMING_TREATMENT_SESSIONS.map((s) => (
                  <tr key={s.patientName} className="hover:bg-slate-50/60">
                    <td className="py-2.5 pr-2 text-slate-600">{s.dateTime}</td>
                    <td className="py-2.5 pr-2">
                      <button
                        onClick={() => onViewPatient(s.patientName)}
                        className="font-bold text-slate-900 hover:text-teal-700 hover:underline"
                      >
                        {s.patientName}
                      </button>
                    </td>
                    <td className="py-2.5 pr-2 text-slate-700">{s.treatment}</td>
                    <td className="py-2.5 font-medium text-slate-700">{s.cycle}</td>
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
