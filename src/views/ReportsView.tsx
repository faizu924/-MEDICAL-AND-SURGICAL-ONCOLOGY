import React, { useMemo, useState } from 'react';
import {
  FileText,
  FlaskConical,
  Image as ImageIcon,
  Scissors,
  Syringe,
  FolderOpen,
  Search,
  Eye,
  Download,
  Plus,
  CheckCircle2,
  Clock,
  Hourglass,
  XCircle,
  Calendar,
} from 'lucide-react';
import { KpiCard } from '../components/KpiCard';
import { StatusBadge } from '../components/StatusBadge';
import type { OncologyReport } from '../types/oncology';

interface ReportsViewProps {
  reports: OncologyReport[];
  onGenerateReport: (reportType: string, department: OncologyReport['department']) => void;
  onPreviewReport: (report: OncologyReport) => void;
  onViewPatient: (name: string) => void;
  onNotify: (msg: string) => void;
}

const REPORT_CATEGORIES: {
  id: OncologyReport['category'];
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}[] = [
  { id: 'Lab', label: 'Lab', icon: FlaskConical, color: 'text-emerald-600 bg-emerald-50' },
  { id: 'Imaging', label: 'Imaging', icon: ImageIcon, color: 'text-sky-600 bg-sky-50' },
  { id: 'Surgery', label: 'Surgery', icon: Scissors, color: 'text-cyan-600 bg-cyan-50' },
  { id: 'Chemotherapy', label: 'Chemotherapy', icon: Syringe, color: 'text-emerald-600 bg-emerald-50' },
  { id: 'Investigation', label: 'Investigation', icon: FileText, color: 'text-indigo-600 bg-indigo-50' },
  { id: 'Discharge', label: 'Discharge', icon: Calendar, color: 'text-purple-600 bg-purple-50' },
];

export const ReportsView: React.FC<ReportsViewProps> = ({
  reports,
  onGenerateReport,
  onPreviewReport,
  onViewPatient,
  onNotify,
}) => {
  const [selectedReportType, setSelectedReportType] = useState('Lab Report');
  const [selectedDepartment, setSelectedDepartment] = useState<string>('All Departments');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return reports.filter((r) => {
      if (
        searchQuery &&
        !r.patientName.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !r.uhid.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false;
      }
      if (activeCategory !== 'All' && r.category !== activeCategory) return false;
      return true;
    });
  }, [reports, searchQuery, activeCategory]);

  const handleGenerate = () => {
    const dept: OncologyReport['department'] =
      selectedDepartment === 'All Departments'
        ? 'Medical Oncology'
        : (selectedDepartment as OncologyReport['department']);
    onGenerateReport(selectedReportType, dept);
  };

  return (
    <div className="space-y-3.5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-baseline gap-3">
          <h1 className="text-xl font-bold tracking-tight text-slate-900">
            Reports Management
          </h1>
          <span className="text-slate-300">|</span>
          <span className="text-xs font-medium text-slate-600">
            Medical &amp; Surgical Oncology
          </span>
        </div>

        <button
          onClick={handleGenerate}
          className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-teal-100/90 px-3.5 py-2 text-xs font-semibold text-teal-900 shadow-2xs transition hover:bg-teal-200/80"
        >
          <Plus className="h-4 w-4" />
          Generate Report
        </button>
      </div>

      {/* 6 KPI Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <KpiCard
          title="Total Reports"
          value={reports.length}
          subtext="Verified oncology reports"
          icon={<FileText className="h-5 w-5 text-emerald-600" />}
          iconBgClass="bg-emerald-100/80"
        />
        <KpiCard
          title="Investigation Reports"
          value={reports.filter((r) => r.category === 'Investigation').length}
          icon={<FileText className="h-5 w-5 text-sky-600" />}
          iconBgClass="bg-sky-100/80"
        />
        <KpiCard
          title="Lab Reports"
          value={reports.filter((r) => r.category === 'Lab').length}
          icon={<FlaskConical className="h-5 w-5 text-purple-600" />}
          iconBgClass="bg-purple-100/80"
        />
        <KpiCard
          title="Imaging Reports"
          value={reports.filter((r) => r.category === 'Imaging').length}
          icon={<ImageIcon className="h-5 w-5 text-emerald-600" />}
          iconBgClass="bg-emerald-100/80"
        />
        <KpiCard
          title="Surgery Reports"
          value={reports.filter((r) => r.category === 'Surgery').length}
          icon={<Scissors className="h-5 w-5 text-purple-600" />}
          iconBgClass="bg-purple-100/80"
        />
        <KpiCard
          title="Chemo Reports"
          value={reports.filter((r) => r.category === 'Chemotherapy').length}
          icon={<Syringe className="h-5 w-5 text-emerald-600" />}
          iconBgClass="bg-emerald-100/80"
        />
      </div>

      {/* Main Content Split — equal height columns */}
      <div className="grid grid-cols-1 items-stretch gap-3.5 xl:grid-cols-12">
        {/* Left 8 cols */}
        <div className="flex flex-col gap-3.5 xl:col-span-8">
          {/* Generate Report Bar */}
          <div className="card-glass rounded-2xl p-3.5">
            <div className="mb-3 flex items-center gap-2">
              <FileText className="h-4 w-4 text-teal-600" />
              <h2 className="text-base font-bold text-slate-900">Generate Report</h2>
            </div>

            <div className="grid grid-cols-1 items-end gap-3 sm:grid-cols-12">
              <div className="sm:col-span-4">
                <label className="mb-1 block text-[11px] font-semibold text-slate-600">
                  Report Type
                </label>
                <select
                  value={selectedReportType}
                  onChange={(e) => setSelectedReportType(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 outline-none focus:border-teal-400"
                >
                  <option>Lab Report</option>
                  <option>Imaging (CT)</option>
                  <option>Surgery Report</option>
                  <option>Chemotherapy Report</option>
                  <option>Investigation Report</option>
                  <option>Discharge Summary</option>
                </select>
              </div>
              <div className="sm:col-span-3">
                <label className="mb-1 block text-[11px] font-semibold text-slate-600">
                  Department
                </label>
                <select
                  value={selectedDepartment}
                  onChange={(e) => setSelectedDepartment(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 outline-none focus:border-teal-400"
                >
                  <option>All Departments</option>
                  <option>Medical Oncology</option>
                  <option>Surgical Oncology</option>
                  <option>Chemotherapy Unit</option>
                </select>
              </div>
              <div className="sm:col-span-3">
                <label className="mb-1 block text-[11px] font-semibold text-slate-600">
                  Date Range
                </label>
                <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700">
                  <Calendar className="h-3.5 w-3.5 text-slate-400" />
                  <span>01 Dec 2026 – 31 Dec 2026</span>
                </div>
              </div>
              <div className="sm:col-span-2">
                <button
                  onClick={handleGenerate}
                  className="w-full rounded-xl border border-teal-200 bg-teal-100/90 px-4 py-2 text-xs font-semibold text-teal-900 transition hover:bg-teal-200/80"
                >
                  Generate
                </button>
              </div>
            </div>
          </div>

          {/* Recent Reports Table (flex-1 to match right column) */}
          <div className="card-glass flex flex-1 flex-col justify-between rounded-2xl p-3.5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-teal-600" />
                <h2 className="text-base font-bold text-slate-900">Recent Reports</h2>
                {activeCategory !== 'All' && (
                  <button
                    onClick={() => setActiveCategory('All')}
                    className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-700"
                  >
                    {activeCategory} ×
                  </button>
                )}
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="absolute top-2.5 left-3 h-3.5 w-3.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search by Patient Name or UHID"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white py-2 pr-3 pl-8 text-xs outline-none focus:border-teal-400"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-sky-50/70 text-slate-600">
                  <tr>
                    <th className="px-3 py-2.5 font-semibold">Date</th>
                    <th className="px-3 py-2.5 font-semibold">UHID</th>
                    <th className="px-3 py-2.5 font-semibold">Patient Name</th>
                    <th className="px-3 py-2.5 font-semibold">Report Type</th>
                    <th className="px-3 py-2.5 font-semibold">Department</th>
                    <th className="px-3 py-2.5 font-semibold">Status</th>
                    <th className="px-3 py-2.5 text-right font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.map((rep) => (
                    <tr key={rep.id} className="hover:bg-sky-50/40">
                      <td className="px-3 py-3 text-slate-600">{rep.date}</td>
                      <td className="px-3 py-3 font-medium text-slate-600">{rep.uhid}</td>
                      <td className="px-3 py-3">
                        <button
                          onClick={() => onViewPatient(rep.patientName)}
                          className="group flex items-center gap-2 text-left"
                        >
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${rep.avatarBg} ${rep.avatarText}`}
                          >
                            {rep.initials}
                          </span>
                          <span className="font-bold text-slate-900 group-hover:text-teal-700 group-hover:underline">
                            {rep.patientName}
                          </span>
                        </button>
                      </td>
                      <td className="px-3 py-3 font-medium text-slate-800">{rep.reportType}</td>
                      <td className="px-3 py-3 text-slate-700">{rep.department}</td>
                      <td className="px-3 py-3">
                        <StatusBadge label={rep.status} size="xs" />
                      </td>
                      <td className="px-3 py-3 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            onClick={() => onPreviewReport(rep)}
                            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-teal-50 hover:text-teal-700"
                            title="Preview report"
                          >
                            <Eye className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              const blob = new Blob(
                                [
                                  `BloomLife Hospital — ${rep.reportType}\nPatient: ${rep.patientName} (${rep.uhid})\nDepartment: ${rep.department}\nDate: ${rep.date}\nStatus: ${rep.status}\n\nSummary:\n${rep.summary || 'Verified clinical report.'}`,
                                ],
                                { type: 'text/plain;charset=utf-8' }
                              );
                              const url = URL.createObjectURL(blob);
                              const a = document.createElement('a');
                              a.href = url;
                              a.download = `${rep.uhid}-${rep.reportType.replace(/\s+/g, '_')}.txt`;
                              a.click();
                              URL.revokeObjectURL(url);
                              onNotify(`Downloaded ${rep.reportType} for ${rep.patientName}.`);
                            }}
                            className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-sky-50 hover:text-sky-700"
                            title="Download Report"
                          >
                            <Download className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
                    {Math.min(safePage * perPage, filtered.length)} of {filtered.length} reports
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
        </div>

        {/* Right 4 cols */}
        <div className="flex flex-col gap-3.5 xl:col-span-4">
          {/* Report Categories */}
          <div className="card-glass rounded-2xl p-3.5">
            <div className="mb-3 flex items-center gap-2">
              <FolderOpen className="h-4 w-4 text-teal-600" />
              <h3 className="text-base font-bold text-slate-900">Report Categories</h3>
            </div>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6 xl:grid-cols-3">
              {REPORT_CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(active ? 'All' : cat.id)}
                    className={`flex flex-col items-center justify-center rounded-xl border p-2.5 text-center transition ${
                      active
                        ? 'border-teal-500 bg-teal-50/70'
                        : 'border-slate-200/80 bg-white hover:border-teal-200'
                    }`}
                  >
                    <div className={`rounded-lg p-2 ${cat.color}`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="mt-1.5 text-[11px] font-semibold text-slate-700">
                      {cat.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Department-wise Reports */}
          <div className="card-glass rounded-2xl p-3.5">
            <div className="mb-3 flex items-center gap-2">
              <FileText className="h-4 w-4 text-teal-600" />
              <h3 className="text-base font-bold text-slate-900">Department-wise Reports</h3>
            </div>
            <div className="divide-y divide-slate-100 text-xs">
              {[
                {
                  label: 'Medical Oncology',
                  count: reports.filter((r) => r.department === 'Medical Oncology').length,
                },
                {
                  label: 'Surgical Oncology',
                  count: reports.filter((r) => r.department === 'Surgical Oncology').length,
                },
                {
                  label: 'Chemotherapy Unit',
                  count: reports.filter((r) => r.department === 'Chemotherapy Unit').length,
                },
                {
                  label: 'Investigations & Lab',
                  count: reports.filter((r) => r.department === 'Investigations & Lab').length,
                },
                {
                  label: 'Imaging (Radiology)',
                  count: reports.filter((r) => r.department === 'Imaging (Radiology)').length,
                },
              ].map((d) => (
                <div key={d.label} className="flex items-center justify-between py-2.5">
                  <span className="font-medium text-slate-700">{d.label}</span>
                  <span className="font-bold text-slate-900">{d.count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Report Status (This Month) (flex-1 to align with left column) */}
          <div className="card-glass flex flex-1 flex-col justify-between rounded-2xl p-3.5">
            <div className="mb-3 flex items-center gap-2">
              <Clock className="h-4 w-4 text-teal-600" />
              <h3 className="text-base font-bold text-slate-900">Report Status (This Month)</h3>
            </div>
            <div className="grid grid-cols-4 gap-2 text-center">
              {[
                {
                  label: 'Finalized',
                  val: reports.filter((r) => r.status === 'Finalized').length,
                  icon: CheckCircle2,
                  bg: 'bg-emerald-50 text-emerald-700',
                },
                {
                  label: 'Reviewed',
                  val: reports.filter((r) => r.status === 'Reviewed').length,
                  icon: Clock,
                  bg: 'bg-sky-50 text-sky-700',
                },
                {
                  label: 'Pending',
                  val: reports.filter((r) => r.status === 'Pending').length,
                  icon: Hourglass,
                  bg: 'bg-amber-50 text-amber-700',
                },
                {
                  label: 'Revised',
                  val: reports.filter((r) => r.status === 'Revised').length,
                  icon: XCircle,
                  bg: 'bg-rose-50 text-rose-700',
                },
              ].map((st) => {
                const Icon = st.icon;
                return (
                  <div key={st.label} className={`rounded-xl p-2.5 ${st.bg}`}>
                    <Icon className="mx-auto h-4 w-4" />
                    <div className="mt-1 text-[11px] font-semibold">{st.label}</div>
                    <div className="text-sm font-extrabold text-slate-900">{st.val}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
