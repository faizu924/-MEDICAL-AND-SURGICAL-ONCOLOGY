import React, { useMemo, useState } from 'react';
import {
  X,
  FlaskConical,
  Search,
  CheckCircle2,
  AlertCircle,
  Pill,
  Printer,
  ClipboardList,
  Stethoscope,
  Calendar,
  Building2,
  Heart,
  ShieldAlert,
  Plus,
  Check,
  Trash2,
  ArrowUpCircle,
  Activity,
  TrendingUp,
} from 'lucide-react';
import type { OncologyPatient } from '../types/oncology';

interface OmrModalProps {
  patient: OncologyPatient;
  onClose: () => void;
}

const Backdrop: React.FC<{ children: React.ReactNode; maxWidth?: string; onClose: () => void }> = ({
  children,
  maxWidth = 'max-w-4xl',
  onClose,
}) => (
  <div
    onClick={onClose}
    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-xs"
  >
    <div
      onClick={(e) => e.stopPropagation()}
      className={`max-h-[90vh] w-full ${maxWidth} overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl`}
    >
      {children}
    </div>
  </div>
);

/* 1. LABORATORY TEST MODAL */
export const LaboratoryModal: React.FC<OmrModalProps> = ({ patient, onClose }) => {
  const [period, setPeriod] = useState<'Previous' | 'Present'>('Present');
  const [filter, setFilter] = useState<'All' | 'Abnormal' | 'Normal'>('All');
  const [search, setSearch] = useState('');

  const params = useMemo(
    () => [
      {
        name: 'CA 15-3 / CEA',
        val: period === 'Present' ? '34.2' : '42.8',
        unit: 'U/mL',
        ref: '< 30.0',
        status: 'High' as const,
      },
      {
        name: 'Hemoglobin (Hb)',
        val: period === 'Present' ? '10.8' : '11.4',
        unit: 'g/dL',
        ref: '12.0 - 15.5',
        status: 'High' as const,
      },
      {
        name: 'ANC (Neutrophils)',
        val: period === 'Present' ? '2.4' : '2.1',
        unit: '10³/µL',
        ref: '1.5 - 8.0',
        status: 'Normal' as const,
      },
      {
        name: 'WBC Count',
        val: period === 'Present' ? '6.8' : '6.2',
        unit: '10³/µL',
        ref: '4.5 - 11.0',
        status: 'Normal' as const,
      },
      {
        name: 'Platelet Count',
        val: period === 'Present' ? '215' : '198',
        unit: '10³/µL',
        ref: '150 - 400',
        status: 'Normal' as const,
      },
      {
        name: 'ALP (Alkaline Phos.)',
        val: period === 'Present' ? '92' : '96',
        unit: 'U/L',
        ref: '44 - 147',
        status: 'Normal' as const,
      },
      {
        name: 'LDH',
        val: period === 'Present' ? '188' : '204',
        unit: 'U/L',
        ref: '125 - 243',
        status: 'Normal' as const,
      },
      {
        name: 'Serum Creatinine',
        val: '0.84',
        unit: 'mg/dL',
        ref: '0.6 - 1.2',
        status: 'Normal' as const,
      },
      {
        name: 'Total Bilirubin',
        val: '0.72',
        unit: 'mg/dL',
        ref: '0.2 - 1.2',
        status: 'Normal' as const,
      },
    ],
    [period]
  );

  const filtered = params.filter((p) => {
    if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (filter === 'Abnormal' && p.status !== 'High') return false;
    if (filter === 'Normal' && p.status !== 'Normal') return false;
    return true;
  });

  return (
    <Backdrop maxWidth="max-w-4xl" onClose={onClose}>
      <div className="p-5">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-sky-500" />
            <h2 className="text-base font-bold text-slate-900">Laboratory Test</h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Patient & Panel Banner */}
        <div className="mb-4 rounded-xl border border-slate-200/80 bg-slate-50/60 p-3.5 text-xs">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <div className="font-bold text-slate-900">{patient.name}</div>
              <div className="text-slate-500">
                UHID: {patient.uhid} | {patient.gender} | {patient.age} Years
              </div>
            </div>
            <div>
              <div className="font-bold text-slate-900">CBC, ANC &amp; Tumor Marker Panel</div>
              <div className="text-slate-500">Blood (EDTA &amp; Serum)</div>
            </div>
            <div>
              <div className="text-slate-500">Report Date</div>
              <div className="font-bold text-slate-900">24 Dec 2026, 08:50 AM</div>
            </div>
          </div>

          <div className="mt-3 flex items-center gap-2">
            <button
              onClick={() => setPeriod('Previous')}
              className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                period === 'Previous'
                  ? 'bg-sky-500 text-white'
                  : 'border border-slate-200 bg-white text-slate-600'
              }`}
            >
              Previous
            </button>
            <button
              onClick={() => setPeriod('Present')}
              className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                period === 'Present'
                  ? 'bg-sky-500 text-white'
                  : 'border border-slate-200 bg-white text-slate-600'
              }`}
            >
              Present
            </button>
          </div>
        </div>

        {/* Toolbar */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <FlaskConical className="h-4 w-4 text-sky-600" />
            <span>Test Parameters</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="absolute top-2 left-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search parameters..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="rounded-lg border border-slate-200 py-1.5 pr-3 pl-8 text-xs outline-none focus:border-sky-400"
              />
            </div>
            {(['All', 'Abnormal', 'Normal'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                  filter === f
                    ? 'bg-sky-500 text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {f}{' '}
                {f === 'All' ? '(9)' : f === 'Abnormal' ? '(2)' : '(7)'}
              </button>
            ))}
          </div>
        </div>

        {/* Parameter Cards */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {filtered.map((item) => {
            const isHigh = item.status === 'High';
            return (
              <div
                key={item.name}
                className={`rounded-xl border p-3 ${
                  isHigh
                    ? 'border-rose-200 bg-rose-50/60'
                    : 'border-slate-200/80 bg-white'
                }`}
              >
                <div className="flex items-start justify-between gap-1">
                  <span className="text-[11px] font-bold text-slate-800">{item.name}</span>
                  <span
                    className={`inline-flex items-center gap-0.5 text-[10px] font-semibold ${
                      isHigh ? 'text-rose-600' : 'text-emerald-600'
                    }`}
                  >
                    {isHigh ? (
                      <AlertCircle className="h-3 w-3" />
                    ) : (
                      <CheckCircle2 className="h-3 w-3" />
                    )}
                    {item.status}
                  </span>
                </div>
                <div
                  className={`mt-2 text-lg font-extrabold ${
                    isHigh ? 'text-rose-600' : 'text-slate-900'
                  }`}
                >
                  {item.val}
                </div>
                <div className="text-[10.5px] text-slate-500">{item.unit}</div>
                <div className="mt-1 text-[10px] text-slate-400">Ref: {item.ref}</div>
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">
          <span className="text-xs text-slate-400">Laboratory test parameters</span>
          <button
            onClick={onClose}
            className="rounded-xl bg-sky-500 px-5 py-2 text-xs font-semibold text-white hover:bg-sky-600"
          >
            Done
          </button>
        </div>
      </div>
    </Backdrop>
  );
};

/* 2. PRESCRIPTION MODAL */
export const PrescriptionModal: React.FC<OmrModalProps> = ({ patient, onClose }) => {
  const [period, setPeriod] = useState<'Previous' | 'Present'>('Present');

  const meds =
    period === 'Present'
      ? [
          {
            name: 'Ondansetron 8 mg',
            sub: 'Antiemetic prophylaxis for chemotherapy cycle.',
            dosage: '1 Tablet / IV',
            freq: '1 - 0 - 1',
            duration: '5 Days',
            inst: '30 mins pre-chemo & PRN.',
          },
          {
            name: 'Dexamethasone 8 mg',
            sub: 'Pre-infusion corticosteroid prophylaxis.',
            dosage: '1 Tablet',
            freq: '1 - 0 - 0',
            duration: '3 Days',
            inst: 'Take after food (Morning).',
          },
          {
            name: 'Pegfilgrastim 6 mg SC',
            sub: 'G-CSF neutrophil support (Day 2 post-chemo).',
            dosage: '0.6 mL Prefilled',
            freq: 'Single Dose',
            duration: 'Day 2',
            inst: 'Subcutaneous injection.',
          },
          {
            name: 'Pantoprazole 40 mg',
            sub: 'Gastric mucosal protection during steroid therapy.',
            dosage: '1 Tablet',
            freq: '1 - 0 - 0',
            duration: '14 Days',
            inst: 'Before breakfast.',
          },
        ]
      : [
          {
            name: 'Ondansetron 4 mg',
            sub: 'Cycle 2 supportive antiemetic.',
            dosage: '1 Tablet',
            freq: '1 - 0 - 1',
            duration: '3 Days',
            inst: 'Take after food.',
          },
          {
            name: 'Multivitamin + Iron',
            sub: 'Hemoglobin support during systemic therapy.',
            dosage: '1 Capsule',
            freq: '0 - 1 - 0',
            duration: '21 Days',
            inst: 'After lunch.',
          },
        ];

  return (
    <Backdrop maxWidth="max-w-4xl" onClose={onClose}>
      <div className="p-5">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
              <Pill className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">BloomLife Hospital</h2>
              <p className="text-xs font-medium text-sky-600">Oncology Prescription</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setPeriod('Previous')}
              className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                period === 'Previous'
                  ? 'bg-sky-200 text-sky-900'
                  : 'border border-slate-200 bg-white text-slate-600'
              }`}
            >
              Previous
            </button>
            <button
              onClick={() => setPeriod('Present')}
              className={`rounded-lg px-3 py-1 text-xs font-semibold ${
                period === 'Present'
                  ? 'bg-sky-200 text-sky-900'
                  : 'border border-slate-200 bg-white text-slate-600'
              }`}
            >
              Present
            </button>
            <button
              onClick={onClose}
              className="ml-2 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Info strip */}
        <div className="mb-4 grid grid-cols-2 gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 text-xs sm:grid-cols-4">
          <div>
            <div className="font-bold text-slate-900">{patient.name}</div>
            <div className="text-slate-500">UHID: {patient.uhid}</div>
          </div>
          <div>
            <div className="text-slate-500">Prescription Date</div>
            <div className="font-bold text-slate-900">24.12.2026</div>
          </div>
          <div>
            <div className="text-slate-500">Prescribed By</div>
            <div className="font-bold text-slate-900">{patient.doctor}</div>
          </div>
          <div>
            <div className="text-slate-500">Prescription ID</div>
            <div className="font-bold text-slate-900">RX-0520</div>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-hidden rounded-xl border border-slate-200">
          <table className="w-full text-left text-xs">
            <thead className="bg-sky-100/80 text-sky-900">
              <tr>
                <th className="px-3 py-2.5 font-semibold">S.No</th>
                <th className="px-3 py-2.5 font-semibold">Medicine / Supplement</th>
                <th className="px-3 py-2.5 font-semibold">Dosage</th>
                <th className="px-3 py-2.5 font-semibold">Frequency</th>
                <th className="px-3 py-2.5 font-semibold">Duration</th>
                <th className="px-3 py-2.5 font-semibold">Instructions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {meds.map((m, idx) => (
                <tr key={m.name}>
                  <td className="px-3 py-3 text-slate-500">{idx + 1}</td>
                  <td className="px-3 py-3">
                    <div className="font-bold text-slate-900">{m.name}</div>
                    <div className="text-[11px] text-slate-400">{m.sub}</div>
                  </td>
                  <td className="px-3 py-3 text-slate-700">{m.dosage}</td>
                  <td className="px-3 py-3 font-medium text-slate-800">{m.freq}</td>
                  <td className="px-3 py-3 text-slate-700">{m.duration}</td>
                  <td className="px-3 py-3 text-slate-600">{m.inst}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Advice / Notes */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs">
          <div className="mb-1.5 font-bold text-slate-800">Advice / Notes</div>
          <ul className="list-disc space-y-1 pl-4 text-slate-600">
            <li>Follow the dosage and supportive medication timing written above.</li>
            <li>Report fever &gt; 100.4°F, chills, or persistent vomiting immediately.</li>
            <li>Take medicines as instructed by {patient.doctor}.</li>
          </ul>
        </div>

        <div className="mt-4 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Close
          </button>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-600"
          >
            <Printer className="h-3.5 w-3.5" />
            Print Prescription
          </button>
        </div>
      </div>
    </Backdrop>
  );
};

/* 3. VISIT SUMMARY MODAL */
export const VisitSummaryModal: React.FC<OmrModalProps> = ({ patient, onClose }) => (
  <Backdrop maxWidth="max-w-3xl" onClose={onClose}>
    <div className="p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
            <ClipboardList className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">Visit Summary</h2>
            <p className="text-xs text-slate-500">Patient consultation overview</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mb-4 grid grid-cols-2 gap-3 rounded-xl bg-slate-50/80 p-3 text-xs sm:grid-cols-4">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-sky-600" />
          <div>
            <div className="text-slate-400">Visit Date</div>
            <div className="font-bold text-slate-900">24.12.2026</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <ClipboardList className="h-4 w-4 text-sky-600" />
          <div>
            <div className="text-slate-400">Visit Type</div>
            <div className="font-bold text-slate-900">Oncology Cycle Review</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Stethoscope className="h-4 w-4 text-sky-600" />
          <div>
            <div className="text-slate-400">Attending Doctor</div>
            <div className="font-bold text-slate-900">{patient.doctor}</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Building2 className="h-4 w-4 text-sky-600" />
          <div>
            <div className="text-slate-400">Department</div>
            <div className="font-bold text-slate-900">{patient.consultationType}</div>
          </div>
        </div>
      </div>

      <div className="mb-4 rounded-xl border border-slate-200 p-4">
        <h3 className="mb-3 text-xs font-bold text-slate-800">Visit Summary</h3>
        <div className="divide-y divide-slate-100 text-xs">
          {[
            {
              title: 'Cycle 3 Pre-Chemo Triage',
              desc: 'ANC 2.4 × 10⁹/L; vitals stable, cleared for full-dose AC-T infusion.',
              date: '24 Dec 2026',
            },
            {
              title: 'Tumor Marker & Imaging Check',
              desc: 'Interval reduction in primary lesion on CT; CA 15-3 trending downward.',
              date: '10 Dec 2026',
            },
            {
              title: 'Post-Cycle 2 Review',
              desc: 'Mild Grade 1 fatigue resolved; antiemetic prophylaxis effective.',
              date: '03 Dec 2026',
            },
          ].map((v) => (
            <div key={v.title} className="flex items-start justify-between gap-3 py-2.5">
              <div className="flex items-start gap-2.5">
                <Stethoscope className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                <div>
                  <div className="font-bold text-slate-900">{v.title}</div>
                  <div className="mt-0.5 text-slate-500">{v.desc}</div>
                </div>
              </div>
              <span className="shrink-0 text-[11px] text-slate-400">{v.date}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs">
        <div className="mb-1 flex items-center gap-1.5 font-bold text-slate-800">
          <Heart className="h-3.5 w-3.5 text-teal-600" />
          Clinical Context
        </div>
        <p className="text-slate-600">
          Primary Diagnosis: <strong>{patient.cancerType} ({patient.stage})</strong> · Vitals: BP
          122/80 mmHg, HR 78 bpm, SpO2 99%. Next scheduled review on{' '}
          <strong>{patient.nextVisit}</strong>.
        </p>
      </div>

      <div className="mt-4 flex justify-end gap-2">
        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <Printer className="h-3.5 w-3.5" />
          Print Summary
        </button>
        <button
          onClick={onClose}
          className="rounded-xl bg-sky-500 px-5 py-2 text-xs font-semibold text-white hover:bg-sky-600"
        >
          Close
        </button>
      </div>
    </div>
  </Backdrop>
);

/* 4. HIGHER ALERTS MODAL */
export const HigherAlertsModal: React.FC<
  OmrModalProps & {
    alerts: { id: string; title: string; detail: string; level?: 'Critical' | 'Warning' | 'Info' }[];
    onDismiss: (id: string) => void;
    onAddAlert: (title: string, detail: string) => void;
  }
> = ({ patient, alerts, onDismiss, onAddAlert, onClose }) => {
  const [filter, setFilter] = useState<'All' | 'Critical' | 'Warning' | 'Info'>('All');
  const [ackIds, setAckIds] = useState<string[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [newTitle, setNewTitle] = useState('');

  const enriched = useMemo(
    () => [
      ...alerts.map((a, i) => ({
        ...a,
        level: a.level || (i === 0 ? ('Critical' as const) : ('Warning' as const)),
      })),
      {
        id: 'static-warn',
        title: 'Febrile Neutropenia Precaution',
        detail: 'Escalate immediately if temperature exceeds 100.4°F between chemo cycles.',
        level: 'Warning' as const,
      },
      {
        id: 'static-info',
        title: 'Nephrotoxic Drug Avoidance',
        detail: 'Avoid NSAIDs and aminoglycosides prior to cisplatin/carboplatin dosing.',
        level: 'Info' as const,
      },
    ],
    [alerts]
  );

  const visible = enriched.filter((a) => filter === 'All' || a.level === filter);

  return (
    <Backdrop maxWidth="max-w-3xl" onClose={onClose}>
      <div className="p-5">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
              <ShieldAlert className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Higher Alerts</h2>
              <p className="text-xs text-slate-500">
                Oncology red-flag warnings, precautions &amp; active clinical escalations
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowAdd((p) => !p)}
              className="inline-flex items-center gap-1 rounded-full bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-sky-600"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Alert
            </button>
            <button
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {showAdd && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newTitle.trim()) return;
              onAddAlert('New Oncology Alert', newTitle.trim());
              setNewTitle('');
              setShowAdd(false);
            }}
            className="mb-4 flex gap-2"
          >
            <input
              type="text"
              placeholder="Enter clinical alert details..."
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-sky-400"
            />
            <button
              type="submit"
              className="rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-white"
            >
              Save
            </button>
          </form>
        )}

        <div className="mb-4 grid grid-cols-2 gap-3 rounded-xl bg-slate-50/80 p-3 text-xs sm:grid-cols-4">
          <div>
            <div className="text-slate-400">Patient</div>
            <div className="font-bold text-slate-900">{patient.name}</div>
          </div>
          <div>
            <div className="text-slate-400">Primary Diagnosis</div>
            <div className="font-bold text-slate-900">{patient.cancerType}</div>
          </div>
          <div>
            <div className="text-slate-400">Critical Flags</div>
            <div className="font-bold text-rose-600">1 Critical</div>
          </div>
          <div>
            <div className="text-slate-400">Reviewed</div>
            <div className="font-bold text-slate-900">
              {ackIds.length} / {enriched.length} Acknowledged
            </div>
          </div>
        </div>

        <div className="mb-4 flex flex-wrap gap-2">
          {(['All', 'Critical', 'Warning', 'Info'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-3.5 py-1 text-xs font-semibold ${
                filter === f
                  ? 'bg-sky-500 text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {visible.map((a) => {
            const isCrit = a.level === 'Critical';
            const isWarn = a.level === 'Warning';
            const ack = ackIds.includes(a.id);
            return (
              <div
                key={a.id}
                className={`rounded-xl border p-3.5 text-xs ${
                  isCrit
                    ? 'border-rose-200 bg-rose-50/70'
                    : isWarn
                    ? 'border-amber-200 bg-amber-50/70'
                    : 'border-teal-200 bg-teal-50/70'
                }`}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-slate-900">{a.title}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold text-white ${
                      isCrit ? 'bg-rose-600' : isWarn ? 'bg-amber-500' : 'bg-teal-600'
                    }`}
                  >
                    {a.level === 'Critical'
                      ? 'CRITICAL RED FLAG'
                      : a.level === 'Warning'
                      ? 'WARNING MONITOR'
                      : 'CLINICAL PRECAUTION'}
                  </span>
                </div>
                <p className="mt-1 text-slate-600">{a.detail}</p>
                <div className="mt-2.5 flex flex-wrap justify-end gap-2">
                  <button
                    onClick={() => setAckIds((p) => (p.includes(a.id) ? p : [...p, a.id]))}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Check className="h-3 w-3 text-emerald-600" />
                    {ack ? 'Acknowledged' : 'Acknowledge'}
                  </button>
                  {!isCrit && (
                    <button className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-rose-700 hover:bg-rose-50">
                      <ArrowUpCircle className="h-3 w-3" />
                      Escalate to Critical
                    </button>
                  )}
                  <button
                    onClick={() => onDismiss(a.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    <Trash2 className="h-3 w-3" />
                    Resolve &amp; Dismiss
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex justify-end gap-2">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <Printer className="h-3.5 w-3.5" />
            Print Alerts
          </button>
          <button
            onClick={onClose}
            className="rounded-xl bg-sky-500 px-5 py-2 text-xs font-semibold text-white hover:bg-sky-600"
          >
            Close
          </button>
        </div>
      </div>
    </Backdrop>
  );
};

/* 5. TODAY'S CONSULTATION FORM MODAL */
export const ConsultationFormModal: React.FC<
  OmrModalProps & { onSaved: () => void }
> = ({ patient, onSaved, onClose }) => {
  const [bp, setBp] = useState('122/80');
  const [weight, setWeight] = useState('68.0');
  const [pulse, setPulse] = useState('78');
  const [spo2, setSpo2] = useState('99');
  const [assessment, setAssessment] = useState('');
  const [advice, setAdvice] = useState('');
  const [nextVisit, setNextVisit] = useState(patient.nextVisit);

  const [meds, setMeds] = useState([
    { drug: 'Ondansetron', dose: '8 mg', freq: 'BD', duration: '5 Days' },
    { drug: 'Dexamethasone', dose: '8 mg', freq: 'OD', duration: '3 Days' },
  ]);

  const [labChecks, setLabChecks] = useState({
    cbc: true,
    lft: true,
    markers: false,
  });
  const [radChecks, setRadChecks] = useState({
    ct: true,
    usg: false,
    pet: false,
  });
  const [protocolChecks, setProtocolChecks] = useState({
    premeds: true,
    consent: true,
    port: false,
  });

  return (
    <Backdrop maxWidth="max-w-5xl" onClose={onClose}>
      <div className="p-5">
        <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="text-lg font-bold text-slate-900">Today&apos;s consultation form</h2>
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-slate-400">
              24 Dec 2026 · {patient.cancerType} · {patient.stage}
            </span>
            <button
              onClick={onClose}
              className="rounded-full border border-slate-200 p-1 text-slate-500 hover:bg-slate-50"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left 8 cols */}
          <div className="space-y-4 text-xs lg:col-span-8">
            <div>
              <div className="mb-1.5 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                Vitals Recorded Today
              </div>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                <input
                  value={bp}
                  onChange={(e) => setBp(e.target.value)}
                  className="rounded-xl border border-slate-200 px-3 py-2 font-medium outline-none focus:border-teal-400"
                />
                <input
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="rounded-xl border border-slate-200 px-3 py-2 font-medium outline-none focus:border-teal-400"
                />
                <input
                  value={pulse}
                  onChange={(e) => setPulse(e.target.value)}
                  className="rounded-xl border border-slate-200 px-3 py-2 font-medium outline-none focus:border-teal-400"
                />
                <input
                  value={spo2}
                  onChange={(e) => setSpo2(e.target.value)}
                  className="rounded-xl border border-slate-200 px-3 py-2 font-medium outline-none focus:border-teal-400"
                />
              </div>
            </div>

            <div>
              <div className="mb-1.5 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                Assessment / Diagnosis
              </div>
              <textarea
                rows={2}
                placeholder={`e.g. ${patient.cancerType} (${patient.stage}), tolerating Cycle 3 well. ECOG 1, ANC cleared...`}
                value={assessment}
                onChange={(e) => setAssessment(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-teal-400"
              />
            </div>

            <div>
              <div className="mb-1.5 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                Medications Prescribed Today
              </div>
              <div className="grid grid-cols-12 gap-2 pb-1 text-[10px] font-bold text-slate-400 uppercase">
                <div className="col-span-5">Drug</div>
                <div className="col-span-2">Dose</div>
                <div className="col-span-2">Frequency</div>
                <div className="col-span-3">Duration</div>
              </div>
              <div className="space-y-2">
                {meds.map((m, idx) => (
                  <div key={idx} className="grid grid-cols-12 gap-2">
                    <input
                      value={m.drug}
                      onChange={(e) =>
                        setMeds((prev) =>
                          prev.map((row, i) => (i === idx ? { ...row, drug: e.target.value } : row))
                        )
                      }
                      className="col-span-5 rounded-xl border border-slate-200 px-3 py-2 outline-none"
                    />
                    <input
                      value={m.dose}
                      onChange={(e) =>
                        setMeds((prev) =>
                          prev.map((row, i) => (i === idx ? { ...row, dose: e.target.value } : row))
                        )
                      }
                      className="col-span-2 rounded-xl border border-slate-200 px-3 py-2 outline-none"
                    />
                    <input
                      value={m.freq}
                      onChange={(e) =>
                        setMeds((prev) =>
                          prev.map((row, i) => (i === idx ? { ...row, freq: e.target.value } : row))
                        )
                      }
                      className="col-span-2 rounded-xl border border-slate-200 px-3 py-2 outline-none"
                    />
                    <input
                      value={m.duration}
                      onChange={(e) =>
                        setMeds((prev) =>
                          prev.map((row, i) =>
                            i === idx ? { ...row, duration: e.target.value } : row
                          )
                        )
                      }
                      className="col-span-3 rounded-xl border border-slate-200 px-3 py-2 outline-none"
                    />
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() =>
                  setMeds((p) => [
                    ...p,
                    { drug: 'Pantoprazole', dose: '40 mg', freq: 'OD', duration: '14 Days' },
                  ])
                }
                className="mt-2.5 rounded-lg bg-teal-50 px-3 py-1.5 font-semibold text-teal-800 hover:bg-teal-100"
              >
                + Add medication
              </button>
            </div>

            <div>
              <div className="mb-1.5 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                Advice / Notes
              </div>
              <textarea
                rows={2}
                placeholder="Neutropenic precautions, hydration, warning signs, follow-up instructions..."
                value={advice}
                onChange={(e) => setAdvice(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-teal-400"
              />
            </div>

            <div>
              <div className="mb-1.5 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                Next Visit
              </div>
              <input
                value={nextVisit}
                onChange={(e) => setNextVisit(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2 font-medium outline-none focus:border-teal-400"
              />
            </div>
          </div>

          {/* Right 4 cols */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-4">
            <div className="space-y-4 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 text-xs">
              <div>
                <div className="mb-2 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                  Laboratory
                </div>
                <div className="space-y-2">
                  {[
                    { key: 'cbc' as const, label: 'CBC & ANC Panel' },
                    { key: 'lft' as const, label: 'LFT / RFT Profile' },
                    { key: 'markers' as const, label: 'Tumor Markers' },
                  ].map((item) => (
                    <label key={item.key} className="flex cursor-pointer items-center gap-2">
                      <input
                        type="checkbox"
                        checked={labChecks[item.key]}
                        onChange={() =>
                          setLabChecks((p) => ({ ...p, [item.key]: !p[item.key] }))
                        }
                        className="h-4 w-4 accent-teal-600"
                      />
                      <span className="font-medium text-slate-700">{item.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-2 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                  Radiology
                </div>
                <div className="space-y-2">
                  {[
                    { key: 'ct' as const, label: 'CT Scan (Chest/Abd)' },
                    { key: 'usg' as const, label: 'Ultrasound' },
                    { key: 'pet' as const, label: 'PET-CT Restaging' },
                  ].map((item) => (
                    <label key={item.key} className="flex cursor-pointer items-center gap-2">
                      <input
                        type="checkbox"
                        checked={radChecks[item.key]}
                        onChange={() =>
                          setRadChecks((p) => ({ ...p, [item.key]: !p[item.key] }))
                        }
                        className="h-4 w-4 accent-teal-600"
                      />
                      <span className="font-medium text-slate-700">{item.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-2 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                  Oncology Protocol
                </div>
                <div className="space-y-2">
                  {[
                    { key: 'premeds' as const, label: 'Pre-meds Cleared' },
                    { key: 'consent' as const, label: 'Chemo / Surgery Consent' },
                    { key: 'port' as const, label: 'Chemo Port Flush' },
                  ].map((item) => (
                    <label key={item.key} className="flex cursor-pointer items-center gap-2">
                      <input
                        type="checkbox"
                        checked={protocolChecks[item.key]}
                        onChange={() =>
                          setProtocolChecks((p) => ({ ...p, [item.key]: !p[item.key] }))
                        }
                        className="h-4 w-4 accent-teal-600"
                      />
                      <span className="font-medium text-slate-700">{item.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                onClick={() => {
                  onSaved();
                  onClose();
                }}
                className="flex-1 rounded-xl bg-teal-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-teal-800"
              >
                Save to record
              </button>
              <button
                onClick={() => window.print()}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Print Rx
              </button>
            </div>
          </div>
        </div>
      </div>
    </Backdrop>
  );
};

/* 6. VITAL DETAILS MODAL (Previous / Present / Compare with Trend Graphs) */
export const VitalsModal: React.FC<OmrModalProps> = ({ patient, onClose }) => {
  const [mode, setMode] = useState<'Previous' | 'Present' | 'Compare'>('Present');
  const [hoveredPoint, setHoveredPoint] = useState<{
    label: string;
    visit: string;
    value: string;
  } | null>(null);

  const vitalsData = [
    {
      label: 'Blood Pressure',
      unit: 'mmHg',
      prev: '128/84',
      present: '122/80',
      delta: '-6/-4',
      status: 'Normal' as const,
      ref: '90/60 – 120/80',
      points: [132, 128, 122],
      color: '#0d9488',
    },
    {
      label: 'Heart Rate',
      unit: 'bpm',
      prev: '82',
      present: '78',
      delta: '-4 bpm',
      status: 'Normal' as const,
      ref: '60 – 100',
      points: [86, 82, 78],
      color: '#0284c7',
    },
    {
      label: 'Body Temperature',
      unit: '°F',
      prev: '99.1',
      present: '98.6',
      delta: '-0.5 °F',
      status: 'Normal' as const,
      ref: '97.0 – 99.0',
      points: [98.8, 99.1, 98.6],
      color: '#f59e0b',
    },
    {
      label: 'Oxygen Saturation (SpO2)',
      unit: '%',
      prev: '98',
      present: '99',
      delta: '+1%',
      status: 'Normal' as const,
      ref: '95 – 100',
      points: [97, 98, 99],
      color: '#10b981',
    },
    {
      label: 'BMI',
      unit: 'kg/m²',
      prev: '23.8',
      present: '23.4',
      delta: '-0.4',
      status: 'Normal' as const,
      ref: '18.5 – 24.9',
      points: [24.1, 23.8, 23.4],
      color: '#6366f1',
    },
  ];

  const visitDates = ['12 Nov', '03 Dec', '24 Dec'];

  const renderSparkline = (label: string, unit: string, points: number[], stroke: string) => {
    const min = Math.min(...points) - 1;
    const max = Math.max(...points) + 1;
    const range = max - min || 1;
    const coords = points
      .map((val, i) => {
        const x = 10 + i * 50;
        const y = 34 - ((val - min) / range) * 24;
        return `${x},${y.toFixed(1)}`;
      })
      .join(' ');

    return (
      <div className="relative flex items-center">
        <svg viewBox="0 0 120 42" className="h-10 w-28 overflow-visible">
          <polyline
            fill="none"
            stroke={stroke}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={coords}
          />
          {points.map((val, i) => {
            const x = 10 + i * 50;
            const y = 34 - ((val - min) / range) * 24;
            const isHovered =
              hoveredPoint?.label === label && hoveredPoint?.visit === visitDates[i];
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={isHovered ? '5' : '3.5'}
                fill={stroke}
                className="cursor-pointer transition-all"
                onMouseEnter={() =>
                  setHoveredPoint({
                    label,
                    visit: visitDates[i],
                    value: `${val} ${unit}`,
                  })
                }
                onMouseLeave={() => setHoveredPoint(null)}
              />
            );
          })}
        </svg>
        {hoveredPoint?.label === label && (
          <div className="pointer-events-none absolute -top-7 left-0 z-30 whitespace-nowrap rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[10px] font-bold text-slate-800 shadow-md">
            {hoveredPoint.visit}: {hoveredPoint.value}
          </div>
        )}
      </div>
    );
  };

  return (
    <Backdrop maxWidth="max-w-4xl" onClose={onClose}>
      <div className="p-5">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
              <Activity className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Vital Details</h2>
              <p className="text-xs text-slate-500">
                Monitor and compare vital signs across oncology visits
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Patient Bar + Mode Tabs */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 text-xs">
          <div>
            <div className="font-bold text-slate-900">{patient.name}</div>
            <div className="text-slate-500">
              UHID: {patient.uhid} · {patient.cancerType} ({patient.stage})
            </div>
          </div>

          <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1">
            {(['Previous', 'Present', 'Compare'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setMode(tab)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  mode === tab
                    ? 'bg-teal-100/90 text-teal-900'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {tab === 'Compare' && <TrendingUp className="h-3.5 w-3.5" />}
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Previous / Present View */}
        {mode !== 'Compare' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>
                {mode === 'Previous'
                  ? 'Previous Consultation: 03 Dec 2026 (Cycle 2)'
                  : 'Latest Consultation: 24 Dec 2026 (Cycle 3)'}
              </span>
              <span className="font-semibold text-emerald-700">All readings clinically stable</span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {vitalsData.map((v) => {
                const value = mode === 'Previous' ? v.prev : v.present;
                return (
                  <div
                    key={v.label}
                    className="rounded-xl border border-slate-200/80 bg-white p-3.5 shadow-2xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-600">{v.label}</span>
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10.5px] font-semibold text-emerald-700">
                        {v.status}
                      </span>
                    </div>
                    <div className="mt-2 flex items-baseline gap-1.5">
                      <span className="text-2xl font-extrabold text-slate-900">{value}</span>
                      <span className="text-xs text-slate-500">{v.unit}</span>
                    </div>
                    <div className="mt-1.5 text-[11px] text-slate-400">
                      Normal Range: {v.ref} {v.unit}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Compare View with Trend Graphs */}
        {mode === 'Compare' && (
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-left text-xs">
              <thead className="bg-sky-50/80 text-slate-600">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">Vital Sign</th>
                  <th className="px-3 py-2.5 font-semibold">Previous (03 Dec)</th>
                  <th className="px-3 py-2.5 font-semibold">Present (24 Dec)</th>
                  <th className="px-3 py-2.5 font-semibold">Change</th>
                  <th className="px-3 py-2.5 font-semibold">Trend (3 Visits)</th>
                  <th className="px-4 py-2.5 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {vitalsData.map((v) => (
                  <tr key={v.label} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3 font-bold text-slate-900">{v.label}</td>
                    <td className="px-3 py-3 text-slate-600">
                      {v.prev} {v.unit}
                    </td>
                    <td className="px-3 py-3 font-bold text-slate-900">
                      {v.present} {v.unit}
                    </td>
                    <td className="px-3 py-3 font-semibold text-teal-700">{v.delta}</td>
                    <td className="px-3 py-2">{renderSparkline(v.label, v.unit, v.points, v.color)}</td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                        {v.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-5 flex justify-end border-t border-slate-100 pt-3">
          <button
            onClick={onClose}
            className="rounded-xl border border-teal-200 bg-teal-100/90 px-5 py-2 text-xs font-semibold text-teal-900 hover:bg-teal-200/80"
          >
            Done
          </button>
        </div>
      </div>
    </Backdrop>
  );
};

/* 7. RADIOLOGY & IMAGING MODAL */
export const RadiologyModal: React.FC<OmrModalProps> = ({ patient, onClose }) => (
  <Backdrop maxWidth="max-w-3xl" onClose={onClose}>
    <div className="p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold text-slate-900">Oncology Radiology &amp; Imaging</h2>
          <p className="text-xs text-slate-500">
            {patient.name} · UHID: {patient.uhid} · {patient.cancerType} ({patient.stage})
          </p>
        </div>
        <button
          onClick={onClose}
          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="space-y-3 text-xs">
        <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-900">CECT Chest &amp; Abdomen (Restaging)</span>
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-700">
              Finalized · 20 Dec 2026
            </span>
          </div>
          <p className="mt-2 leading-relaxed text-slate-600">
            Interval reduction in primary lesion dimensions compared to baseline scan. No new
            pulmonary nodules, hepatic metastases, or skeletal lesions identified.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-900">Whole-Body PET-CT</span>
            <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-[10.5px] font-semibold text-sky-700">
              Reviewed · 10 Dec 2026
            </span>
          </div>
          <p className="mt-2 leading-relaxed text-slate-600">
            Significant decrease in FDG avidity (SUVmax reduced from 8.4 to 3.1), consistent with
            partial metabolic response to systemic therapy.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
          <div className="flex items-center justify-between">
            <span className="font-bold text-slate-900">Targeted Ultrasound</span>
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-700">
              Finalized · 03 Dec 2026
            </span>
          </div>
          <p className="mt-2 leading-relaxed text-slate-600">
            Regional nodal station shows decreased cortical thickness; no free fluid or acute
            surgical complication.
          </p>
        </div>
      </div>

      <div className="mt-5 flex justify-end gap-2 border-t border-slate-100 pt-3">
        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <Printer className="h-3.5 w-3.5" />
          Print Report
        </button>
        <button
          onClick={onClose}
          className="rounded-xl border border-teal-200 bg-teal-100/90 px-5 py-2 text-xs font-semibold text-teal-900 hover:bg-teal-200/80"
        >
          Done
        </button>
      </div>
    </div>
  </Backdrop>
);
