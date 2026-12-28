import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileText,
  Plus,
  Stethoscope,
  X,
  XCircle,
} from 'lucide-react';
import type { AppointmentCardItem, OncologyPatient } from '../types/oncology';

interface AppointmentsViewProps {
  appointments: AppointmentCardItem[];
  patients: OncologyPatient[];
  onOpenAddBooking: () => void;
  onViewPatient: (name: string) => void;
  onOpenPatientDetails: (name: string) => void;
  onUpdateAppointmentStatus: (id: string, status: AppointmentCardItem['status']) => void;
}

// Multi-color ring styles matching the reference calendar
const CALENDAR_RING_STYLES: Record<number, React.CSSProperties> = {
  2: { border: '2px solid #22d3ee' },
  3: { border: '2px solid #b91c1c' },
  5: { border: '2px solid #16a34a' },
  7: { border: '2px solid #16a34a' },
  8: { border: '2px solid #16a34a' },
  9: { border: '2px solid #16a34a' },
  11: { border: '2px solid #16a34a' },
  12: { border: '2px solid #16a34a' },
  14: {
    background: 'conic-gradient(#16a34a 0deg 90deg, #f59e0b 90deg 180deg, #22d3ee 180deg 360deg)',
    padding: '2px',
  },
  17: {
    background: 'conic-gradient(#22d3ee 0deg 140deg, #b91c1c 140deg 360deg)',
    padding: '2px',
  },
  19: { border: '2px solid #22d3ee' },
  20: { border: '2px solid #22d3ee' },
  22: { border: '2px solid #22d3ee' },
  23: {
    background: 'conic-gradient(#f59e0b 0deg 90deg, #22d3ee 90deg 180deg, #b91c1c 180deg 360deg)',
    padding: '2px',
  },
  24: { border: '2px solid #b91c1c' },
  25: {
    background: 'conic-gradient(#f59e0b 0deg 120deg, #22d3ee 120deg 360deg)',
    padding: '2px',
  },
  26: {
    background: 'conic-gradient(#22d3ee 0deg 220deg, #16a34a 220deg 360deg)',
    padding: '2px',
  },
  29: {
    background: 'conic-gradient(#22d3ee 0deg 120deg, #b91c1c 120deg 360deg)',
    padding: '2px',
  },
  30: { border: '2px solid #b91c1c' },
};

const DAY_BREAKDOWN: Record<
  number,
  { consultation?: number; surgery?: number; chemotherapy?: number; followUp?: number }
> = {
  2: { consultation: 5 },
  3: { surgery: 3 },
  5: { followUp: 4 },
  7: { followUp: 6 },
  8: { followUp: 3 },
  9: { followUp: 5 },
  11: { followUp: 4 },
  12: { followUp: 7 },
  14: { consultation: 6, chemotherapy: 3, followUp: 2 },
  17: { consultation: 4, surgery: 3 },
  19: { consultation: 5 },
  20: { consultation: 4 },
  22: { consultation: 6 },
  23: { consultation: 4, surgery: 2, chemotherapy: 3 },
  24: { surgery: 4 },
  25: { consultation: 5, chemotherapy: 3 },
  26: { consultation: 4, followUp: 3 },
  29: { consultation: 3, surgery: 2 },
  30: { surgery: 3 },
};

const SUB_TABS = [
  { id: 'All appointments', label: 'All appointments' },
  { id: 'Out patients', label: 'Out patients' },
  { id: 'In patients', label: 'In patients' },
  { id: 'Emergency', label: 'Emergency', hasDot: true },
  { id: 'Reschedule', label: 'Reschedule' },
] as const;

const STATUS_PILL_CLASSES: Record<AppointmentCardItem['status'], string> = {
  Completed: 'bg-slate-100 text-slate-700',
  'In Progress': 'bg-emerald-50 text-emerald-700',
  Scheduled: 'bg-sky-50 text-sky-700',
  Waiting: 'bg-amber-50 text-amber-700',
  Pending: 'bg-orange-50 text-orange-700',
  Rescheduled: 'bg-rose-50 text-rose-700',
  'Not Came': 'bg-rose-50 text-rose-700',
};

export const AppointmentsView: React.FC<AppointmentsViewProps> = ({
  appointments,
  patients,
  onOpenAddBooking,
  onViewPatient,
  onOpenPatientDetails,
  onUpdateAppointmentStatus,
}) => {
  const [uhidQuery, setUhidQuery] = useState('');
  const [nameQuery, setNameQuery] = useState('');
  const [year, setYear] = useState('2026');
  const [month, setMonth] = useState('December');
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [hoveredDay, setHoveredDay] = useState<number | null>(null);
  const [departmentInput, setDepartmentInput] = useState('');
  const [doctorInput, setDoctorInput] = useState('');
  const [sourceInput, setSourceInput] = useState('');

  const [activeTab, setActiveTab] = useState<string>('All appointments');
  const [departmentDropdown, setDepartmentDropdown] = useState('Medical & Surgical Oncology');
  const [timeSlotDropdown, setTimeSlotDropdown] = useState('All time slots');
  const [selectedAppointmentId, setSelectedAppointmentId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return appointments.filter((item) => {
      if (uhidQuery && !item.uhid.toLowerCase().includes(uhidQuery.toLowerCase())) return false;
      if (nameQuery && !item.name.toLowerCase().includes(nameQuery.toLowerCase())) return false;
      if (
        departmentInput &&
        !item.department.toLowerCase().includes(departmentInput.toLowerCase())
      ) {
        return false;
      }
      if (doctorInput && !item.doctor.toLowerCase().includes(doctorInput.toLowerCase())) {
        return false;
      }
      if (
        departmentDropdown !== 'Medical & Surgical Oncology' &&
        item.department !== departmentDropdown
      ) {
        return false;
      }
      if (activeTab === 'Out patients' && item.department !== 'Medical Oncology') return false;
      if (activeTab === 'In patients' && item.department !== 'Surgical Oncology') return false;
      if (activeTab === 'Emergency' && item.priority !== 'High') return false;
      if (activeTab === 'Reschedule' && item.category !== 'Reschedule') return false;

      if (selectedDay !== null) {
        const dayStr = String(selectedDay).padStart(2, '0');
        if (!item.date.endsWith(`-${dayStr}`)) return false;
      }
      if (timeSlotDropdown === '09:00 AM - 10:00 AM' && !item.time.startsWith('09:')) return false;
      if (timeSlotDropdown === '10:00 AM - 11:00 AM' && !item.time.startsWith('10:')) return false;
      return true;
    });
  }, [
    appointments,
    uhidQuery,
    nameQuery,
    departmentInput,
    doctorInput,
    departmentDropdown,
    activeTab,
    selectedDay,
    timeSlotDropdown,
  ]);

  const drMeenakshi = filtered.filter((i) => i.doctor.includes('Meenakshi'));
  const drVasanth = filtered.filter((i) => i.doctor.includes('Vasanth'));

  const renderAppointmentCard = (p: AppointmentCardItem) => {
    const isExpanded = selectedAppointmentId === p.id;
    if (!isExpanded) {
      return (
        <button
          key={p.id}
          type="button"
          onClick={() => setSelectedAppointmentId(p.id)}
          className="group relative flex flex-col items-center rounded-2xl border border-slate-200/70 bg-white px-2.5 pt-4 pb-3 text-center shadow-xs transition hover:border-sky-300 hover:shadow-md"
        >
          {p.priority === 'High' && (
            <span className="absolute -top-2.5 rounded-full bg-rose-600 px-3 py-0.5 text-[10px] font-bold text-white shadow-xs">
              High
            </span>
          )}

          <span className="text-xs font-bold text-slate-800">{p.time}</span>

          <div className="my-3.5 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-xl font-bold text-slate-600 shadow-inner">
            {p.initials}
          </div>

          <p className="line-clamp-2 min-h-[2.25rem] text-xs font-bold leading-snug text-slate-900">
            {p.name}
          </p>
          <p className="mt-1 text-[10.5px] font-medium text-slate-400">{p.uhid}</p>

          <span
            className={`mt-2.5 rounded-md px-3 py-1 text-[10.5px] font-semibold ${STATUS_PILL_CLASSES[p.status]}`}
          >
            {p.status}
          </span>
        </button>
      );
    }

    const matchedPatient = patients.find(
      (pt) => pt.name.toLowerCase() === p.name.toLowerCase() || pt.uhid === p.uhid
    );

    return (
      <div
        key={p.id}
        className="col-span-2 flex flex-col gap-4 rounded-2xl border-2 border-sky-500 bg-white p-4 text-left shadow-md sm:col-span-3 md:col-span-4 lg:col-span-4 sm:flex-row"
      >
        {/* Left Profile Column */}
        <div className="flex shrink-0 flex-col items-center justify-center border-b border-slate-100 pb-3 sm:w-36 sm:border-r sm:border-b-0 sm:pr-4 sm:pb-0">
          <div
            className={`flex h-16 w-16 items-center justify-center rounded-full text-xl font-bold shadow-inner ${p.avatarBg} ${p.avatarText}`}
          >
            {p.initials}
          </div>
          <p className="mt-2.5 text-center text-xs font-bold text-slate-900">{p.name}</p>
          <span className="mt-1.5 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-700">
            <CheckCircle2 className="h-3 w-3" />
            {p.category}
          </span>
          <button
            type="button"
            onClick={() => onOpenPatientDetails(p.name)}
            className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-sky-700 hover:text-sky-900"
          >
            <FileText className="h-3 w-3" />
            Patient Details
          </button>
        </div>

        {/* Right Details & Actions Column */}
        <div className="flex flex-1 flex-col justify-between gap-3">
          <div>
            <div className="flex items-start justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="text-sm font-bold text-slate-900">{p.name}</h4>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold ${STATUS_PILL_CLASSES[p.status]}`}
                >
                  {p.status}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAppointmentId(null)}
                aria-label="Close patient card"
                className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200 hover:text-slate-800"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-3 space-y-1.5 text-xs">
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-500">1. Name</span>
                <span className="font-semibold text-slate-900">{p.name}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-500">2. Appointment date</span>
                <span className="font-semibold text-slate-900">
                  {p.date} • {p.time}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-500">3. Age</span>
                <span className="font-semibold text-slate-900">
                  {matchedPatient
                    ? `${matchedPatient.age} Y • ${matchedPatient.gender}`
                    : p.uhid}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-500">4. Patient visit</span>
                <span className="font-semibold text-slate-900">{p.cancerType}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-slate-500">5. Status</span>
                <span className="font-semibold text-slate-900">{p.status}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => onUpdateAppointmentStatus(p.id, 'Completed')}
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-1.5 text-[11px] font-semibold text-white shadow-xs transition hover:bg-emerald-700"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Complete
            </button>
            <button
              type="button"
              onClick={() => onUpdateAppointmentStatus(p.id, 'Not Came')}
              className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3 py-1.5 text-[11px] font-semibold text-rose-700 transition hover:bg-rose-200"
            >
              <XCircle className="h-3.5 w-3.5" />
              Not Came
            </button>
            <button
              type="button"
              onClick={() => onViewPatient(p.name)}
              className="inline-flex items-center gap-1.5 rounded-full bg-sky-600 px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-xs transition hover:bg-sky-700"
            >
              <Stethoscope className="h-3.5 w-3.5" />
              Start Consultation
            </button>
          </div>
        </div>
      </div>
    );
  };

  const handleReset = () => {
    setUhidQuery('');
    setNameQuery('');
    setDepartmentInput('');
    setDoctorInput('');
    setSourceInput('');
    setSelectedDay(null);
    setActiveTab('All appointments');
    setDepartmentDropdown('Medical & Surgical Oncology');
    setTimeSlotDropdown('All time slots');
  };

  const daysInMonth = Array.from({ length: 31 }, (_, i) => i + 1);
  const trailingDays = [1, 2, 3, 4];

  return (
    <div className="space-y-4">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-[22px] font-bold tracking-tight text-slate-900">Appointments</h1>
        <button
          onClick={onOpenAddBooking}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-200/80 px-4 py-2 text-xs font-semibold text-slate-800 shadow-xs transition hover:bg-slate-300/80"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Booking
        </button>
      </div>

      {/* Top 2-Column Section: Search Details + Calendar */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left: Search Details */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs lg:col-span-6">
          <h2 className="mb-4 text-sm font-bold text-slate-900">Search Details</h2>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {/* Column 1 */}
            <div className="space-y-3">
              <input
                type="text"
                placeholder="UHID"
                value={uhidQuery}
                onChange={(e) => setUhidQuery(e.target.value)}
                className="w-full rounded-lg bg-slate-100/90 px-3.5 py-2.5 text-xs text-slate-800 placeholder:text-slate-400 outline-none focus:bg-slate-50 focus:ring-1 focus:ring-sky-300"
              />
              <input
                type="text"
                placeholder="Patient name"
                value={nameQuery}
                onChange={(e) => setNameQuery(e.target.value)}
                className="w-full rounded-lg bg-slate-100/90 px-3.5 py-2.5 text-xs text-slate-800 placeholder:text-slate-400 outline-none focus:bg-slate-50 focus:ring-1 focus:ring-sky-300"
              />
              <div className="grid grid-cols-3 gap-2">
                <select
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="rounded-lg bg-slate-100/90 px-2.5 py-2.5 text-xs font-medium text-slate-700 outline-none"
                >
                  <option>2026</option>
                  <option>2025</option>
                </select>
                <select
                  value={month}
                  onChange={(e) => setMonth(e.target.value)}
                  className="rounded-lg bg-slate-100/90 px-2.5 py-2.5 text-xs font-medium text-slate-700 outline-none"
                >
                  <option>December</option>
                  <option>March</option>
                </select>
                <select
                  value={selectedDay ?? ''}
                  onChange={(e) => setSelectedDay(e.target.value ? Number(e.target.value) : null)}
                  className="rounded-lg bg-slate-100/90 px-2.5 py-2.5 text-xs font-medium text-slate-700 outline-none"
                >
                  <option value="">Date</option>
                  {daysInMonth.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Column 2 */}
            <div className="space-y-3">
              <select
                value={departmentInput}
                onChange={(e) => setDepartmentInput(e.target.value)}
                className="w-full rounded-lg bg-slate-100/90 px-3.5 py-2.5 text-xs text-slate-700 outline-none focus:bg-slate-50 focus:ring-1 focus:ring-sky-300"
              >
                <option value="">Department</option>
                <option value="Medical Oncology">Medical Oncology</option>
                <option value="Surgical Oncology">Surgical Oncology</option>
              </select>
              <select
                value={doctorInput}
                onChange={(e) => setDoctorInput(e.target.value)}
                className="w-full rounded-lg bg-slate-100/90 px-3.5 py-2.5 text-xs text-slate-700 outline-none focus:bg-slate-50 focus:ring-1 focus:ring-sky-300"
              >
                <option value="">Doctor</option>
                <option value="Dr. Meenakshi">Dr. Meenakshi R.</option>
                <option value="Dr. Vasanth">Dr. Vasanth K.</option>
              </select>
              <select
                value={sourceInput}
                onChange={(e) => setSourceInput(e.target.value)}
                className="w-full rounded-lg bg-slate-100/90 px-3.5 py-2.5 text-xs text-slate-700 outline-none focus:bg-slate-50 focus:ring-1 focus:ring-sky-300"
              >
                <option value="">Source</option>
                <option value="OPD Walk-in">OPD Walk-in</option>
                <option value="Online Portal">Online Portal</option>
                <option value="Referral">Referral</option>
              </select>

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-1">
                <button
                  onClick={handleReset}
                  className="rounded-lg bg-rose-100/90 px-5 py-2 text-xs font-semibold text-rose-700 shadow-xs transition hover:bg-rose-200/80"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {}}
                  className="rounded-lg bg-sky-100 px-6 py-2 text-xs font-semibold text-sky-800 shadow-xs transition hover:bg-sky-200"
                >
                  Search Details
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Calendar */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs lg:col-span-6">
          <div className="mb-3 flex items-center justify-between">
            <button
              onClick={() => setMonth((m) => (m === 'December' ? 'November' : 'December'))}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:bg-slate-50"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <span className="text-sm font-semibold text-slate-900">{month}</span>
            <button
              onClick={() => setMonth((m) => (m === 'December' ? 'January' : 'December'))}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:bg-slate-50"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-y-2 text-center text-xs font-bold text-slate-800">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, idx) => (
              <div key={idx} className="py-1">
                {d}
              </div>
            ))}
          </div>

          <div className="mt-1 grid grid-cols-7 gap-y-2 text-center text-xs">
            {daysInMonth.map((day) => {
              const isSelected = selectedDay === day;
              const isHovered = hoveredDay === day;
              const ringStyle = CALENDAR_RING_STYLES[day];
              const isConic = ringStyle && 'background' in ringStyle;
              const details = DAY_BREAKDOWN[day];
              const totalCount = details
                ? (details.consultation || 0) +
                  (details.surgery || 0) +
                  (details.chemotherapy || 0) +
                  (details.followUp || 0)
                : 0;
              const showBelow = day <= 7;

              return (
                <div
                  key={day}
                  className="relative flex items-center justify-center"
                  onMouseEnter={() => setHoveredDay(day)}
                  onMouseLeave={() => setHoveredDay((curr) => (curr === day ? null : curr))}
                >
                  <button
                    onClick={() => setSelectedDay(isSelected ? null : day)}
                    style={!isSelected ? ringStyle : undefined}
                    className={`flex h-7 w-7 items-center justify-center rounded-full transition ${
                      isSelected
                        ? 'bg-sky-600 font-bold text-white ring-2 ring-sky-200'
                        : !ringStyle
                        ? 'border border-slate-200 text-slate-700 hover:bg-slate-50'
                        : 'text-slate-800 font-medium'
                    }`}
                  >
                    {isConic && !isSelected ? (
                      <span className="flex h-full w-full items-center justify-center rounded-full bg-white">
                        {day}
                      </span>
                    ) : (
                      day
                    )}
                  </button>

                  {isHovered && (
                    <div
                      className={`pointer-events-none absolute left-1/2 z-40 w-44 -translate-x-1/2 rounded-xl border border-slate-200 bg-white p-2.5 text-left shadow-xl ${
                        showBelow ? 'top-9' : 'bottom-9'
                      }`}
                    >
                      <div className="mb-1.5 flex items-center justify-between border-b border-slate-100 pb-1">
                        <span className="text-[11px] font-bold text-slate-900">
                          {day} {month} {year}
                        </span>
                        <span className="rounded-full bg-sky-50 px-1.5 py-0.5 text-[10px] font-bold text-sky-700">
                          {totalCount} total
                        </span>
                      </div>

                      {totalCount > 0 ? (
                        <div className="space-y-1 text-[11px]">
                          {details?.consultation ? (
                            <div className="flex items-center justify-between">
                              <span className="flex items-center gap-1.5 text-slate-600">
                                <span className="h-2 w-2 rounded-full bg-cyan-400" />
                                Consultation
                              </span>
                              <span className="font-bold text-slate-900">
                                {details.consultation}
                              </span>
                            </div>
                          ) : null}
                          {details?.surgery ? (
                            <div className="flex items-center justify-between">
                              <span className="flex items-center gap-1.5 text-slate-600">
                                <span className="h-2 w-2 rounded-full bg-red-700" />
                                Surgery
                              </span>
                              <span className="font-bold text-slate-900">{details.surgery}</span>
                            </div>
                          ) : null}
                          {details?.chemotherapy ? (
                            <div className="flex items-center justify-between">
                              <span className="flex items-center gap-1.5 text-slate-600">
                                <span className="h-2 w-2 rounded-full bg-amber-400" />
                                Chemotherapy
                              </span>
                              <span className="font-bold text-slate-900">
                                {details.chemotherapy}
                              </span>
                            </div>
                          ) : null}
                          {details?.followUp ? (
                            <div className="flex items-center justify-between">
                              <span className="flex items-center gap-1.5 text-slate-600">
                                <span className="h-2 w-2 rounded-full bg-green-600" />
                                Follow-up
                              </span>
                              <span className="font-bold text-slate-900">{details.followUp}</span>
                            </div>
                          ) : null}
                        </div>
                      ) : (
                        <p className="text-[10.5px] text-slate-400">No appointments scheduled</p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            {trailingDays.map((d) => (
              <div key={`next-${d}`} className="flex items-center justify-center">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 text-slate-400">
                  {d}
                </span>
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-5 text-[11px] font-medium text-slate-600">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              Consultation
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-red-700" />
              Surgery
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              Chemotherapy
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-green-600" />
              Follow-up
            </span>
          </div>
        </div>
      </div>

      {/* Tabs + Right Dropdowns */}
      <div className="rounded-t-2xl border border-b-0 border-slate-200/80 bg-white px-5 pt-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-6">
            {SUB_TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative border-b-2 pb-3 text-xs font-semibold transition ${
                    active
                      ? 'border-sky-600 text-slate-900'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {tab.label}
                  {'hasDot' in tab && tab.hasDot && (
                    <span className="absolute -top-0.5 -right-2 h-1.5 w-1.5 rounded-full bg-rose-600" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5 pb-2.5">
            <select
              value={departmentDropdown}
              onChange={(e) => setDepartmentDropdown(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 outline-none"
            >
              <option>Medical &amp; Surgical Oncology</option>
              <option>Medical Oncology</option>
              <option>Surgical Oncology</option>
            </select>
            <select
              value={timeSlotDropdown}
              onChange={(e) => setTimeSlotDropdown(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 outline-none"
            >
              <option>All time slots</option>
              <option>09:00 AM - 10:00 AM</option>
              <option>10:00 AM - 11:00 AM</option>
            </select>
          </div>
        </div>
      </div>

      {/* All Appointments Section — Separate Rows per Department */}
      <div className="-mt-4 rounded-b-2xl border border-t-0 border-slate-200/80 bg-white px-5 pt-4 pb-6 shadow-xs">
        <div className="mb-4 flex items-center gap-3">
          <h2 className="text-sm font-bold text-slate-900">All Appointments</h2>
          <span className="text-xs font-medium text-slate-500">
            {filtered.length} patients
          </span>
          <div className="h-px flex-1 bg-slate-200" />
        </div>

        {/* Department Row 1: Medical Oncology */}
        {drMeenakshi.length > 0 && (
          <div className="mb-6">
            <div className="mb-1.5 flex items-center gap-2.5 text-xs">
              <span className="font-bold text-slate-800">Medical Oncology</span>
              <span className="text-slate-500">{drMeenakshi.length} patients</span>
            </div>
            <h3 className="mb-4 text-sm font-semibold text-sky-600">Dr. Meenakshi R.</h3>
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9">
              {drMeenakshi.map(renderAppointmentCard)}
            </div>
          </div>
        )}

        {/* Department Row 2: Surgical Oncology */}
        {drVasanth.length > 0 && (
          <div>
            <div className="mb-1.5 flex items-center gap-2.5 border-t border-slate-100 pt-4 text-xs">
              <span className="font-bold text-slate-800">Surgical Oncology</span>
              <span className="text-slate-500">{drVasanth.length} patients</span>
            </div>
            <h3 className="mb-4 text-sm font-semibold text-sky-600">Dr. Vasanth K.</h3>
            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8">
              {drVasanth.map(renderAppointmentCard)}
            </div>
          </div>
        )}

        {filtered.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-200 py-10 text-center text-sm text-slate-500">
            No appointments match the selected filters.
          </div>
        )}
      </div>
    </div>
  );
};
