import React, { useMemo, useState } from 'react';
import {
  Users,
  Calendar,
  Syringe,
  Scissors,
  CalendarCheck,
  BedDouble,
  Search,
  Plus,
  Eye,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { KpiCard } from '../components/KpiCard';
import { StatusBadge } from '../components/StatusBadge';
import { CANCER_TYPES, DOCTORS } from '../data/mockData';
import type { OncologyPatient } from '../types/oncology';

interface PatientsViewProps {
  patients: OncologyPatient[];
  onOpenAddPatient: () => void;
  onViewPatient: (name: string) => void;
}

const SUB_TABS = [
  'All Patients',
  'Active Patients',
  'Chemotherapy',
  'Surgery',
  'Follow-up',
  'Admitted (IPD)',
] as const;

export const PatientsView: React.FC<PatientsViewProps> = ({
  patients,
  onOpenAddPatient,
  onViewPatient,
}) => {
  const [uhid, setUhid] = useState('');
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [cancerFilter, setCancerFilter] = useState('All');
  const [consultFilter, setConsultFilter] = useState('All');
  const [doctorFilter, setDoctorFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [activeSubTab, setActiveSubTab] = useState<string>('All Patients');
  const [perPage, setPerPage] = useState(10);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return patients.filter((p) => {
      if (uhid && !p.uhid.toLowerCase().includes(uhid.toLowerCase())) return false;
      if (name && !p.name.toLowerCase().includes(name.toLowerCase())) return false;
      if (mobile && !p.mobile.includes(mobile)) return false;
      if (cancerFilter !== 'All' && p.cancerType !== cancerFilter) return false;
      if (consultFilter !== 'All' && p.consultationType !== consultFilter) return false;
      if (doctorFilter !== 'All' && p.doctor !== doctorFilter) return false;
      if (statusFilter !== 'All' && p.status !== statusFilter) return false;

      if (activeSubTab === 'Active Patients' && p.status !== 'Active') return false;
      if (activeSubTab === 'Chemotherapy' && p.consultationType !== 'Chemotherapy') return false;
      if (activeSubTab === 'Surgery' && p.consultationType !== 'Surgical Oncology') return false;
      if (activeSubTab === 'Follow-up' && p.status !== 'Follow-up') return false;
      if (activeSubTab === 'Admitted (IPD)' && p.status !== 'Admitted (IPD)') return false;
      return true;
    });
  }, [
    patients,
    uhid,
    name,
    mobile,
    cancerFilter,
    consultFilter,
    doctorFilter,
    statusFilter,
    activeSubTab,
  ]);

  const handleReset = () => {
    setUhid('');
    setName('');
    setMobile('');
    setCancerFilter('All');
    setConsultFilter('All');
    setDoctorFilter('All');
    setStatusFilter('All');
    setActiveSubTab('All Patients');
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-baseline gap-3">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Patient Management
          </h1>
          <span className="text-slate-300">|</span>
          <span className="text-sm font-medium text-slate-600">
            Medical &amp; Surgical Oncology
          </span>
        </div>

        <button
          onClick={onOpenAddPatient}
          className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-teal-100/90 px-4 py-2.5 text-xs font-semibold text-teal-900 shadow-2xs transition hover:bg-teal-200/80"
        >
          <Plus className="h-4 w-4" />
          Add New Patient
        </button>
      </div>

      {/* 6 KPI Cards */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <KpiCard
          title="Total Patients"
          value={patients.length}
          icon={<Users className="h-5 w-5 text-emerald-600" />}
          iconBgClass="bg-emerald-100/80"
        />
        <KpiCard
          title="Active Patients"
          value={patients.filter((p) => p.status === 'Active').length}
          icon={<Calendar className="h-5 w-5 text-sky-600" />}
          iconBgClass="bg-sky-100/80"
        />
        <KpiCard
          title="On Chemotherapy"
          value={patients.filter((p) => p.consultationType === 'Chemotherapy').length}
          icon={<Syringe className="h-5 w-5 text-purple-600" />}
          iconBgClass="bg-purple-100/80"
        />
        <KpiCard
          title="Pre / Post Surgery"
          value={patients.filter((p) => p.status === 'Pre-Op' || p.status === 'Post-Op').length}
          icon={<Scissors className="h-5 w-5 text-amber-600" />}
          iconBgClass="bg-amber-100/80"
        />
        <KpiCard
          title="Follow-up Patients"
          value={patients.filter((p) => p.status === 'Follow-up').length}
          icon={<CalendarCheck className="h-5 w-5 text-emerald-600" />}
          iconBgClass="bg-emerald-100/80"
        />
        <KpiCard
          title="Admitted (IPD)"
          value={patients.filter((p) => p.status === 'Admitted (IPD)').length}
          icon={<BedDouble className="h-5 w-5 text-rose-600" />}
          iconBgClass="bg-rose-100/80"
        />
      </div>

      {/* Search Patients Card */}
      <div className="card-glass space-y-3 rounded-2xl p-4">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
          <Search className="h-4 w-4 text-teal-600" />
          <span>Search Patients</span>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          <input
            type="text"
            placeholder="UHID"
            value={uhid}
            onChange={(e) => setUhid(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs outline-none focus:border-teal-400 focus:bg-white"
          />
          <input
            type="text"
            placeholder="Patient name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs outline-none focus:border-teal-400 focus:bg-white"
          />
          <input
            type="text"
            placeholder="Mobile number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs outline-none focus:border-teal-400 focus:bg-white"
          />
          <select
            value={cancerFilter}
            onChange={(e) => setCancerFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 outline-none focus:border-teal-400"
          >
            <option value="All">Diagnosis / Cancer Type</option>
            {CANCER_TYPES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <div className="flex gap-2">
            <button
              onClick={handleReset}
              className="flex-1 rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
            >
              Reset
            </button>
            <button
              onClick={() => {}}
              className="flex-1 rounded-xl border border-sky-200 bg-sky-100 px-3 py-2 text-xs font-semibold text-sky-900 transition hover:bg-sky-200/80"
            >
              Search
            </button>
          </div>

          <select
            value={consultFilter}
            onChange={(e) => setConsultFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 outline-none focus:border-teal-400"
          >
            <option value="All">Consultation Type</option>
            <option value="Medical Oncology">Medical Oncology</option>
            <option value="Chemotherapy">Chemotherapy</option>
            <option value="Surgical Oncology">Surgical Oncology</option>
            <option value="Follow-up">Follow-up</option>
          </select>
          <select
            value={doctorFilter}
            onChange={(e) => setDoctorFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 outline-none focus:border-teal-400"
          >
            <option value="All">Doctor</option>
            {DOCTORS.slice(0, 3).map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 outline-none focus:border-teal-400"
          >
            <option value="All">Treatment Status</option>
            <option value="Active">Active</option>
            <option value="On Treatment">On Treatment</option>
            <option value="Pre-Op">Pre-Op</option>
            <option value="Post-Op">Post-Op</option>
            <option value="Follow-up">Follow-up</option>
          </select>
          <select className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 outline-none">
            <option>Patient Status</option>
            <option>Outpatient (OPD)</option>
            <option>Inpatient (IPD)</option>
          </select>
        </div>
      </div>

      {/* Patient Directory Table */}
      <div className="card-glass overflow-hidden rounded-2xl">
        {/* Sub-tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 px-5 pt-3">
          <div className="flex flex-wrap items-center gap-5">
            {SUB_TABS.map((tab) => {
              const active = activeSubTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveSubTab(tab)}
                  className={`border-b-2 pb-2.5 text-xs font-semibold transition ${
                    active
                      ? 'border-teal-600 text-teal-700'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 pb-2 text-xs text-slate-500">
            <span>
              Showing {filtered.length === 0 ? 0 : (page - 1) * perPage + 1}–
              {Math.min(page * perPage, filtered.length)} of {filtered.length} patients
            </span>
            <select
              value={perPage}
              onChange={(e) => {
                setPerPage(Number(e.target.value));
                setPage(1);
              }}
              className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-700"
            >
              <option value={10}>10 per page</option>
              <option value={25}>25 per page</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-sky-50/60 text-slate-600">
              <tr>
                <th className="px-5 py-3 font-semibold">Patient</th>
                <th className="px-3 py-3 font-semibold">UHID</th>
                <th className="px-3 py-3 font-semibold">Age / Gender</th>
                <th className="px-3 py-3 font-semibold">Diagnosis / Cancer Type</th>
                <th className="px-3 py-3 font-semibold">Consultation Type</th>
                <th className="px-3 py-3 font-semibold">Treating Doctor</th>
                <th className="px-3 py-3 font-semibold">Next Visit</th>
                <th className="px-3 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 text-right font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white/70">
              {filtered.slice((page - 1) * perPage, page * perPage).map((p) => (
                <tr key={p.id} className="transition hover:bg-sky-50/40">
                  <td className="px-5 py-3">
                    <button
                      onClick={() => onViewPatient(p.name)}
                      className="flex items-center gap-2.5 text-left group"
                    >
                      <div
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${p.avatarBg} ${p.avatarText}`}
                      >
                        {p.initials}
                      </div>
                      <span className="font-bold text-slate-900 group-hover:text-teal-700 group-hover:underline">
                        {p.name}
                      </span>
                    </button>
                  </td>
                  <td className="px-3 py-3 font-medium text-slate-600">{p.uhid}</td>
                  <td className="px-3 py-3 text-slate-600">
                    {p.age} Y / {p.gender}
                  </td>
                  <td className="px-3 py-3 font-medium text-slate-800">{p.cancerType}</td>
                  <td className="px-3 py-3">
                    <StatusBadge label={p.consultationType} size="xs" />
                  </td>
                  <td className="px-3 py-3 text-slate-700">{p.doctor}</td>
                  <td className="px-3 py-3 text-slate-600">{p.nextVisit}</td>
                  <td className="px-3 py-3">
                    <StatusBadge label={p.status} size="xs" />
                  </td>
                  <td className="px-5 py-3 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        onClick={() => onViewPatient(p.name)}
                        className="rounded-lg p-1.5 text-slate-500 transition hover:bg-teal-50 hover:text-teal-700"
                        title="View patient profile"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => onViewPatient(p.name)}
                        className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                      >
                        <MoreVertical className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {(() => {
          const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
          const safePage = Math.min(page, totalPages);
          const pageNums = Array.from({ length: totalPages }, (_, i) => i + 1);
          return (
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-3 text-xs text-slate-500">
              <span>
                Showing {filtered.length === 0 ? 0 : (safePage - 1) * perPage + 1} to{' '}
                {Math.min(safePage * perPage, filtered.length)} of {filtered.length} patients
              </span>
              <div className="flex items-center gap-1">
                <button
                  disabled={safePage <= 1}
                  onClick={() => setPage(Math.max(1, safePage - 1))}
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                </button>
                {pageNums.map((num) => (
                  <button
                    key={num}
                    onClick={() => setPage(num)}
                    className={`flex h-7 w-7 items-center justify-center rounded-lg font-semibold ${
                      safePage === num
                        ? 'border border-teal-200 bg-teal-100/90 text-teal-900'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {num}
                  </button>
                ))}
                <button
                  disabled={safePage >= totalPages}
                  onClick={() => setPage(Math.min(totalPages, safePage + 1))}
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40"
                >
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
};
