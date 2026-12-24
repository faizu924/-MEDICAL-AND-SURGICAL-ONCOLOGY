import React, { useState } from 'react';
import {
  ArrowLeft,
  User,
  Stethoscope,
  Calendar,
  BarChart2,
  Heart,
  FlaskConical,
  ClipboardCheck,
  Pill,
  Camera,
  AlertCircle,
  Send,
  MessageCircle,
  Plus,
  Mic,
} from 'lucide-react';
import type { OncologyPatient } from '../types/oncology';
import {
  ConsultationFormModal,
  HigherAlertsModal,
  LaboratoryModal,
  PrescriptionModal,
  RadiologyModal,
  VisitSummaryModal,
  VitalsModal,
} from '../components/OmrModals';

interface PatientOmrViewProps {
  patientName: string;
  patients: OncologyPatient[];
  backLabel: string;
  onBack: () => void;
}

export const PatientOmrView: React.FC<PatientOmrViewProps> = ({
  patientName,
  patients,
  backLabel,
  onBack,
}) => {
  const patient =
    patients.find((p) => p.name.toLowerCase().includes(patientName.toLowerCase())) ||
    patients[0];

  const [alerts, setAlerts] = useState([
    {
      id: 'al-1',
      title: 'Neutropenia / ANC Watch',
      detail: 'Monitor CBC & ANC prior to next chemotherapy cycle. Advise fever precautions.',
    },
  ]);
  const [newAlertText, setNewAlertText] = useState('');
  const [showAlertInput, setShowAlertInput] = useState(false);

  const [activeModal, setActiveModal] = useState<
    'vitals' | 'lab' | 'rx' | 'visit' | 'alerts' | 'consult' | 'radiology' | null
  >(null);

  const [messages, setMessages] = useState<string[]>([
    'Pre-chemo CBC and LFT cleared for Cycle 3.',
  ]);
  const [msgInput, setMsgInput] = useState('');

  const handleAddAlert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAlertText.trim()) return;
    setAlerts((prev) => [
      { id: `al-${Date.now()}`, title: 'Clinical Oncology Alert', detail: newAlertText.trim() },
      ...prev,
    ]);
    setNewAlertText('');
    setShowAlertInput(false);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgInput.trim()) return;
    setMessages((prev) => [...prev, msgInput.trim()]);
    setMsgInput('');
  };

  return (
    <div className="space-y-4">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-xs transition hover:bg-slate-50 hover:text-slate-900"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>{backLabel}</span>
      </button>

      {/* Patient Header Banner */}
      <div className="rounded-2xl border border-slate-200/80 bg-white px-5 py-4 shadow-xs">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-lg font-bold text-slate-700">
            {patient.initials}
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900">{patient.name}</h1>
            <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
              <span>{patient.age} yrs · {patient.gender}</span>
              <span>
                UHID <strong className="text-slate-800">{patient.uhid}</strong>
              </span>
              <span>
                Diagnosis <strong className="text-slate-800">{patient.cancerType} ({patient.stage})</strong>
              </span>
              <span>
                Blood group <strong className="text-slate-800">O positive</strong>
              </span>
              <span className="font-semibold text-slate-700">{patient.mobile}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main 3-Column OMR Grid — equal height columns to eliminate empty white space */}
      <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12">
        {/* LEFT COLUMN (3 cols) */}
        <div className="flex flex-col gap-4 lg:col-span-3">
          {/* VITALS - TODAY */}
          <div
            onClick={() => setActiveModal('vitals')}
            className="cursor-pointer rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs transition hover:border-teal-300 hover:shadow-md"
          >
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xs font-bold tracking-wider text-slate-700 uppercase">
                Vitals – Today
              </h2>
              <span className="text-[11px] font-medium text-slate-400">24 Dec</span>
            </div>
            <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50/90 p-3 text-xs">
              <div>
                <div className="text-[11px] text-slate-500">Blood pressure</div>
                <div className="mt-0.5 text-base font-bold text-slate-900">122/80</div>
                <div className="text-[10px] text-slate-400">mmHg</div>
              </div>
              <div>
                <div className="text-[11px] text-slate-500">Pulse</div>
                <div className="mt-0.5 text-base font-bold text-slate-900">
                  78 <span className="text-xs font-normal text-slate-500">bpm</span>
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-500">Weight</div>
                <div className="mt-0.5 text-sm font-bold text-slate-900">
                  68 <span className="text-xs font-normal text-slate-500">kg</span>
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-500">Temperature</div>
                <div className="mt-0.5 text-sm font-bold text-slate-900">98.6 °F</div>
              </div>
              <div>
                <div className="text-[11px] text-slate-500">BMI</div>
                <div className="mt-0.5 text-sm font-bold text-slate-900">23.4</div>
              </div>
              <div>
                <div className="text-[11px] text-slate-500">SpO2</div>
                <div className="mt-0.5 text-sm font-bold text-slate-900">
                  99 <span className="text-xs font-normal text-slate-500">%</span>
                </div>
              </div>
            </div>
          </div>

          {/* LABORATORY */}
          <div
            onClick={() => setActiveModal('lab')}
            className="cursor-pointer rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs transition hover:border-sky-300 hover:shadow-md"
          >
            <h2 className="mb-3 text-xs font-bold tracking-wider text-slate-700 uppercase">
              Laboratory
            </h2>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                <div>
                  <div className="font-bold text-slate-900">CBC &amp; ANC Panel</div>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-slate-500">
                    ANC 2.4 × 10⁹/L, Hb 11.8 g/dL, Platelets 210 × 10⁹/L — cleared for therapy.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                <div>
                  <div className="font-bold text-slate-900">LFT / RFT &amp; Tumor Markers</div>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-slate-500">
                    Hepatic and renal function within normal limits; marker trend improving.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* PRESCRIPTION (flex-1 to extend evenly) */}
          <div
            onClick={() => setActiveModal('rx')}
            className="flex-1 cursor-pointer rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs transition hover:border-sky-300 hover:shadow-md"
          >
            <h2 className="mb-3 text-xs font-bold tracking-wider text-slate-700 uppercase">
              Prescription
            </h2>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <Pill className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                <div>
                  <div className="font-bold text-slate-900">Ondansetron 8 mg</div>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    Pre-infusion &amp; PRN antiemetic prophylaxis.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Pill className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                <div>
                  <div className="font-bold text-slate-900">Dexamethasone 8 mg</div>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    IV/Oral steroid pre-medication on Day 1–3.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Pill className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" />
                <div>
                  <div className="font-bold text-slate-900">Pegfilgrastim 6 mg SC</div>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    Day 2 post-chemo neutrophil support.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CENTER COLUMN (6 cols) */}
        <div className="flex flex-col gap-4 lg:col-span-6">
          {/* TODAY CONSULTATION FORM */}
          <div
            onClick={() => setActiveModal('consult')}
            className="cursor-pointer rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs transition hover:border-sky-300 hover:shadow-md"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xs font-bold tracking-wider text-slate-700 uppercase">
                Today Consultation Form
              </h2>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveModal('consult');
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-sky-500 px-3.5 py-1 text-[11px] font-semibold text-white shadow-2xs transition hover:bg-sky-600"
              >
                <Mic className="h-3.5 w-3.5" />
                <span>Today&apos;s Consultation</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs sm:grid-cols-4">
              <div className="flex items-start gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-50 text-sky-600">
                  <User className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-[11px] text-slate-400">Patient</div>
                  <div className="font-bold text-slate-900">{patient.name}</div>
                  <div className="text-[10px] text-slate-400">UHID: {patient.uhid}</div>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <Stethoscope className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-[11px] text-slate-400">Doctor</div>
                  <div className="font-bold text-slate-900">{patient.doctor}</div>
                  <div className="text-[10px] text-slate-400">MD, DM (Oncology)</div>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-purple-50 text-purple-600">
                  <Calendar className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-[11px] text-slate-400">Appointments</div>
                  <div className="font-bold text-slate-900">10:00 AM</div>
                  <div className="text-[10px] text-slate-400">OPD / Day Care</div>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-600">
                  <BarChart2 className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-[11px] text-slate-400">Consultation Type</div>
                  <div className="font-bold text-slate-900">{patient.consultationType}</div>
                  <div className="text-[10px] text-slate-400">{patient.cancerType}</div>
                </div>
              </div>
            </div>
          </div>

          {/* CONSULTATION TIMELINE */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
            <h2 className="text-xs font-bold tracking-wider text-slate-700 uppercase">
              Consultation Timeline
            </h2>
            <p className="mb-3 text-[11px] text-slate-400">Your consultation visiting history</p>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-6">
              {[
                {
                  date: '21 Jul 2026',
                  title: 'Initial Consultation',
                  sub: 'Oncology workup',
                  status: 'Completed',
                  border: 'border-teal-300',
                  pill: 'bg-teal-50 text-teal-700',
                  iconBg: 'bg-teal-600',
                  Icon: User,
                },
                {
                  date: '05 Aug 2026',
                  title: 'Biopsy & Staging',
                  sub: 'Pathology review',
                  status: 'Completed',
                  border: 'border-rose-300',
                  pill: 'bg-rose-50 text-rose-700',
                  iconBg: 'bg-rose-500',
                  Icon: Heart,
                },
                {
                  date: '18 Aug 2026',
                  title: 'Lab & PET-CT',
                  sub: 'Baseline staging',
                  status: 'Completed',
                  border: 'border-purple-300',
                  pill: 'bg-purple-50 text-purple-700',
                  iconBg: 'bg-purple-600',
                  Icon: FlaskConical,
                },
                {
                  date: '25 Aug 2026',
                  title: 'Tumor Board',
                  sub: 'Protocol finalized',
                  status: 'Reviewed',
                  border: 'border-amber-300',
                  pill: 'bg-amber-50 text-amber-700',
                  iconBg: 'bg-amber-500',
                  Icon: ClipboardCheck,
                },
                {
                  date: '30 Aug 2026',
                  title: 'Treatment Plan',
                  sub: 'Chemo / Surgery',
                  status: 'Active',
                  border: 'border-sky-300',
                  pill: 'bg-sky-50 text-sky-700',
                  iconBg: 'bg-sky-500',
                  Icon: Pill,
                },
                {
                  date: patient.nextVisit,
                  title: 'Next Appointment',
                  sub: 'Cycle review',
                  status: 'Upcoming',
                  border: 'border-emerald-300',
                  pill: 'bg-emerald-50 text-emerald-700',
                  iconBg: 'bg-emerald-600',
                  Icon: Camera,
                },
              ].map((step) => {
                const StepIcon = step.Icon;
                return (
                  <div key={step.title} className="flex flex-col items-center">
                    <div
                      className={`flex w-full flex-col items-center rounded-xl border ${step.border} bg-white p-2 text-center`}
                    >
                      <span className="text-[10px] font-medium text-sky-600">{step.date}</span>
                      <span className="mt-1 line-clamp-2 text-[11px] font-bold leading-tight text-slate-900">
                        {step.title}
                      </span>
                      <span className="mt-0.5 text-[10px] text-slate-400">{step.sub}</span>
                      <span
                        className={`mt-1.5 rounded-full px-2 py-0.5 text-[9.5px] font-semibold ${step.pill}`}
                      >
                        {step.status}
                      </span>
                    </div>
                    <div
                      className={`mt-2 flex h-7 w-7 items-center justify-center rounded-full text-white shadow-xs ${step.iconBg}`}
                    >
                      <StepIcon className="h-3.5 w-3.5" />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Summary Pills */}
            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-5">
              {[
                { val: '06', label: 'Total Visit', bg: 'bg-slate-50' },
                { val: '04', label: 'Doctor Consultation', bg: 'bg-slate-50' },
                { val: '01', label: 'Lab Tests', bg: 'bg-slate-50' },
                { val: '01', label: 'Report Reviewed', bg: 'bg-slate-50' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className={`flex items-center gap-2 rounded-xl border border-slate-100 ${stat.bg} px-2.5 py-2`}
                >
                  <span className="text-sm font-extrabold text-slate-900">{stat.val}</span>
                  <span className="text-[10px] leading-tight text-slate-500">{stat.label}</span>
                </div>
              ))}
              <div className="flex items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50/70 px-2.5 py-2 text-[10px] leading-tight font-medium text-emerald-800">
                <Heart className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                <span>With you at every step of care</span>
              </div>
            </div>
          </div>

          {/* BOTTOM ROW: NEXT APPOINTMENT + MESSENGER (flex-1 to extend to bottom) */}
          <div className="grid flex-1 grid-cols-1 gap-4 md:grid-cols-2">
            {/* NEXT APPOINTMENT */}
            <div className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
              <h2 className="mb-3 text-xs font-bold tracking-wider text-slate-700 uppercase">
                Next Appointment
              </h2>
              <div className="flex flex-1 flex-col items-center justify-center rounded-xl bg-slate-50/90 p-5 text-center">
                <div className="text-lg font-extrabold text-slate-900">{patient.nextVisit}</div>
                <div className="mt-1 text-xs text-slate-500">
                  Follow-up · 10:00 AM · Oncology Wing
                </div>
                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-semibold text-emerald-800">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                  CBC &amp; Oncology Review
                </span>
              </div>
            </div>

            {/* MESSENGER */}
            <div className="flex flex-col rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs">
              <h2 className="mb-3 text-xs font-bold tracking-wider text-slate-700 uppercase">
                Messenger
              </h2>
              <div className="flex flex-1 flex-col justify-between rounded-xl bg-slate-50/90 p-3">
                <div className="space-y-2 overflow-y-auto">
                  <MessageCircle className="h-4 w-4 text-slate-400" />
                  {messages.map((m, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg bg-white px-3 py-2 text-xs text-slate-700 shadow-2xs"
                    >
                      {m}
                    </div>
                  ))}
                </div>
                <form onSubmit={handleSendMessage} className="mt-3 flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Add clinical note or message..."
                    value={msgInput}
                    onChange={(e) => setMsgInput(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-sky-400"
                  />
                  <button
                    type="submit"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-200 text-slate-700 transition hover:bg-sky-600 hover:text-white"
                    aria-label="Send message"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (3 cols) — Extended boxes to cover any empty white space */}
        <div className="flex flex-col gap-4 lg:col-span-3">
          {/* HIGHER ALERTS */}
          <div
            onClick={() => setActiveModal('alerts')}
            className="cursor-pointer rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs transition hover:border-rose-200 hover:shadow-md"
          >
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xs font-bold tracking-wider text-slate-700 uppercase">
                Higher Alerts
              </h2>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowAlertInput((prev) => !prev);
                }}
                className="inline-flex items-center gap-1 rounded-full bg-sky-500 px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-sky-600"
              >
                <Plus className="h-3 w-3" />
                Add Alert
              </button>
            </div>

            {showAlertInput && (
              <form
                onSubmit={handleAddAlert}
                onClick={(e) => e.stopPropagation()}
                className="mb-3 flex gap-1.5"
              >
                <input
                  type="text"
                  placeholder="Enter alert..."
                  value={newAlertText}
                  onChange={(e) => setNewAlertText(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-sky-400"
                />
                <button
                  type="submit"
                  className="rounded-lg bg-sky-600 px-2.5 py-1.5 text-xs font-semibold text-white"
                >
                  Add
                </button>
              </form>
            )}

            <div className="space-y-2.5">
              {alerts.map((a) => (
                <div
                  key={a.id}
                  className="rounded-xl border border-amber-200 bg-amber-50/80 p-3 text-xs"
                >
                  <div className="flex items-center gap-1.5 font-bold text-slate-900">
                    <AlertCircle className="h-3.5 w-3.5 text-amber-600" />
                    {a.title}
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-600">{a.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* VISIT SUMMARY (extended flex-1) */}
          <div
            onClick={() => setActiveModal('visit')}
            className="flex flex-1 cursor-pointer flex-col rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs transition hover:border-sky-300 hover:shadow-md"
          >
            <h2 className="mb-3 text-xs font-bold tracking-wider text-slate-700 uppercase">
              Visit Summary
            </h2>
            <div className="flex flex-1 flex-col justify-between rounded-xl bg-slate-50/90 p-3.5 text-xs text-slate-600">
              <p className="leading-relaxed">
                Patient reviewed for <strong>{patient.cancerType}</strong> ({patient.stage}) under{' '}
                <strong>{patient.consultationType}</strong>. Current status:{' '}
                <strong>{patient.status}</strong>. Tolerating ongoing protocol well with stable
                vitals and adequate performance status (ECOG 1).
              </p>
              <div className="mt-3 border-t border-slate-200/80 pt-2.5 text-[11px] text-slate-500">
                Attending: <strong className="text-slate-700">{patient.doctor}</strong>
              </div>
            </div>
          </div>

          {/* RADIOLOGY (extended flex-1 to align with bottom of left & center columns) */}
          <div
            onClick={() => setActiveModal('radiology')}
            className="flex flex-1 cursor-pointer flex-col rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs transition hover:border-sky-300 hover:shadow-md"
          >
            <h2 className="mb-3 text-xs font-bold tracking-wider text-slate-700 uppercase">
              Radiology
            </h2>
            <div className="flex flex-1 flex-col justify-between space-y-3 text-xs">
              <div className="rounded-xl bg-slate-50/90 p-3.5">
                <div className="font-bold text-slate-900">Impression (CT / PET-CT)</div>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                  Interval reduction in primary lesion size following systemic therapy. No new
                  distant visceral or skeletal metastasis identified.
                </p>
              </div>
              <div className="rounded-xl bg-slate-50/90 p-3.5">
                <div className="font-bold text-slate-900">Ultrasound / Follow-up Scan</div>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-600">
                  Regional nodal status stable; repeat surveillance imaging scheduled prior to next
                  restaging cycle.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive OMR Detail Modals */}
      {activeModal === 'vitals' && (
        <VitalsModal patient={patient} onClose={() => setActiveModal(null)} />
      )}
      {activeModal === 'lab' && (
        <LaboratoryModal patient={patient} onClose={() => setActiveModal(null)} />
      )}
      {activeModal === 'rx' && (
        <PrescriptionModal patient={patient} onClose={() => setActiveModal(null)} />
      )}
      {activeModal === 'visit' && (
        <VisitSummaryModal patient={patient} onClose={() => setActiveModal(null)} />
      )}
      {activeModal === 'alerts' && (
        <HigherAlertsModal
          patient={patient}
          alerts={alerts}
          onDismiss={(id) => setAlerts((prev) => prev.filter((a) => a.id !== id))}
          onAddAlert={(title, detail) =>
            setAlerts((prev) => [{ id: `al-${Date.now()}`, title, detail }, ...prev])
          }
          onClose={() => setActiveModal(null)}
        />
      )}
      {activeModal === 'consult' && (
        <ConsultationFormModal
          patient={patient}
          onSaved={() => {}}
          onClose={() => setActiveModal(null)}
        />
      )}
      {activeModal === 'radiology' && (
        <RadiologyModal patient={patient} onClose={() => setActiveModal(null)} />
      )}
    </div>
  );
};
