import React, { useMemo, useState } from 'react';
import {
  Syringe,
  Calendar,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  FlaskConical,
  Search,
  Eye,
  Plus,
  ArrowLeft,
  Pencil,
  CalendarDays,
  Pill,
  Activity,
  Users,
  FileText,
  Layers,
  ClipboardList,
  Check,
} from 'lucide-react';
import { KpiCard } from '../components/KpiCard';
import { StatusBadge } from '../components/StatusBadge';
import {
  CANCER_TYPES,
  CYCLE_3_MEDICATIONS,
  DOCTORS,
  RECENT_ADVERSE_EVENTS,
  TODAY_CHEMO_SCHEDULE,
} from '../data/mockData';
import type { ChemoPatientRow } from '../types/oncology';

interface ChemotherapyViewProps {
  chemoPatients: ChemoPatientRow[];
  onOpenNewCycle: () => void;
  onViewPatient: (name: string) => void;
  onNotify: (msg: string) => void;
}

type CycleDetailTab = 'Cycle Overview' | 'Medications' | 'Vitals & Labs' | 'Adverse Events' | 'Documents';

export const ChemotherapyView: React.FC<ChemotherapyViewProps> = ({
  chemoPatients,
  onOpenNewCycle,
  onViewPatient,
  onNotify,
}) => {
  const [selectedPatient, setSelectedPatient] = useState<ChemoPatientRow | null>(null);
  const [detailTab, setDetailTab] = useState<CycleDetailTab>('Medications');
  const [search, setSearch] = useState('');
  const [cancerFilter, setCancerFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [doctorFilter, setDoctorFilter] = useState('All');

  // Interactive pre/post medication checkboxes in Chemo Cycle Details
  const [preMeds, setPreMeds] = useState([
    { id: 'pre-1', label: 'Ondansetron – 8 mg IV', checked: true },
    { id: 'pre-2', label: 'Dexamethasone – 8 mg IV', checked: true },
    { id: 'pre-3', label: 'Hydration – 500 mL NS', checked: true },
  ]);
  const [postMeds, setPostMeds] = useState([
    { id: 'post-1', label: 'Antiemetic (as needed)', checked: false },
    { id: 'post-2', label: 'Pain management (if required)', checked: false },
    { id: 'post-3', label: 'G-CSF (Pegfilgrastim) – Day 2', checked: false },
  ]);

  const filteredPatients = useMemo(() => {
    return chemoPatients.filter((row) => {
      if (
        search &&
        !row.uhid.toLowerCase().includes(search.toLowerCase()) &&
        !row.patientName.toLowerCase().includes(search.toLowerCase()) &&
        !row.cancerType.toLowerCase().includes(search.toLowerCase())
      ) {
        return false;
      }
      if (cancerFilter !== 'All' && row.cancerType !== cancerFilter) return false;
      if (statusFilter !== 'All' && row.status !== statusFilter) return false;
      if (doctorFilter !== 'All' && row.doctor !== doctorFilter) return false;
      return true;
    });
  }, [chemoPatients, search, cancerFilter, statusFilter, doctorFilter]);

  // Sub-view: Image 6 — Chemo Cycle Details
  if (selectedPatient) {
    return (
      <div className="space-y-5">
        {/* Back Header */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setSelectedPatient(null)}
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Chemo Cycle Details
          </h1>
          <span className="text-slate-300">|</span>
          <span className="text-sm font-medium text-slate-600">
            Chemotherapy &gt; {detailTab}
          </span>
        </div>

        {/* Patient Banner */}
        <div className="card-glass flex flex-wrap items-center justify-between gap-4 rounded-2xl px-5 py-4">
          <div className="flex items-center gap-3.5">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-full text-base font-bold ${selectedPatient.avatarBg} ${selectedPatient.avatarText}`}
            >
              {selectedPatient.initials}
            </div>
            <div>
              <button
                onClick={() => onViewPatient(selectedPatient.patientName)}
                className="text-base font-bold text-slate-900 hover:text-teal-700 hover:underline"
              >
                {selectedPatient.patientName}
              </button>
              <div className="text-xs font-medium text-slate-500">
                {selectedPatient.gender === 'M' ? '♂' : '♀'} {selectedPatient.age} Years (
                {selectedPatient.gender})
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-xs sm:grid-cols-5">
            <div>
              <div className="text-slate-500">UHID</div>
              <div className="font-bold text-slate-900">{selectedPatient.uhid}</div>
            </div>
            <div>
              <div className="text-slate-500">Cancer Type</div>
              <div className="font-bold text-slate-900">{selectedPatient.cancerType}</div>
            </div>
            <div>
              <div className="text-slate-500">Stage</div>
              <div className="font-bold text-slate-900">{selectedPatient.stage}</div>
            </div>
            <div>
              <div className="text-slate-500">Treatment</div>
              <div className="font-bold text-slate-900">{selectedPatient.regimen}</div>
            </div>
            <div>
              <div className="text-slate-500">Current Cycle</div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900">{selectedPatient.cycle}</span>
                <StatusBadge label={selectedPatient.status} size="xs" />
              </div>
            </div>
          </div>

          <button
            onClick={() => onNotify(`Editing chemo plan for ${selectedPatient.patientName}.`)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <Pencil className="h-3.5 w-3.5" />
            Edit Plan
          </button>
        </div>

        {/* Sub-navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'Cycle Overview', icon: CalendarDays },
              { id: 'Medications', icon: Pill },
              { id: 'Vitals & Labs', icon: Activity },
              { id: 'Adverse Events', icon: Users },
              { id: 'Documents', icon: FileText },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            const active = detailTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setDetailTab(t.id)}
                className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? 'border border-teal-200 bg-teal-100/90 text-teal-900 shadow-2xs'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {t.id}
              </button>
            );
          })}
        </div>

        {detailTab === 'Medications' && (
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
            {/* Left 8 cols: Medication Plan + Pre/Post Checklist */}
            <div className="space-y-4 xl:col-span-8">
              <div className="card-glass rounded-2xl p-4">
                <div className="mb-3 flex items-center gap-2">
                  <Pill className="h-4 w-4 text-teal-600" />
                  <h2 className="text-base font-bold text-slate-900">
                    Cycle {selectedPatient.cycle.split('/')[0].trim()} – Medication Plan
                  </h2>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-sky-50/80 text-slate-600">
                      <tr>
                        <th className="px-3 py-2.5 font-semibold">#</th>
                        <th className="px-3 py-2.5 font-semibold">Medication</th>
                        <th className="px-3 py-2.5 font-semibold">Type</th>
                        <th className="px-3 py-2.5 font-semibold">Dose</th>
                        <th className="px-3 py-2.5 font-semibold">Route</th>
                        <th className="px-3 py-2.5 font-semibold">Schedule</th>
                        <th className="px-3 py-2.5 font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {CYCLE_3_MEDICATIONS.map((med) => (
                        <tr key={med.id} className="hover:bg-sky-50/40">
                          <td className="px-3 py-3 text-slate-500">{med.id}</td>
                          <td className="px-3 py-3 font-bold text-slate-900">{med.medication}</td>
                          <td className="px-3 py-3">
                            <StatusBadge label={med.type} size="xs" />
                          </td>
                          <td className="px-3 py-3 font-medium text-slate-700">{med.dose}</td>
                          <td className="px-3 py-3 text-slate-600">{med.route}</td>
                          <td className="px-3 py-3 text-slate-600">{med.schedule}</td>
                          <td className="px-3 py-3">
                            <StatusBadge label={med.status} size="xs" />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {/* Pre-medication */}
                <div className="rounded-2xl border border-emerald-200/80 bg-emerald-50/60 p-4">
                  <div className="mb-3 flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-emerald-700" />
                    <h3 className="text-sm font-bold text-slate-900">
                      Pre-medication (Before Infusion)
                    </h3>
                  </div>
                  <div className="space-y-2.5">
                    {preMeds.map((item) => (
                      <label
                        key={item.id}
                        className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-slate-800"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setPreMeds((prev) =>
                              prev.map((m) =>
                                m.id === item.id ? { ...m, checked: !m.checked } : m
                              )
                            )
                          }
                          className={`flex h-4 w-4 items-center justify-center rounded border ${
                            item.checked
                              ? 'border-emerald-600 bg-emerald-600 text-white'
                              : 'border-slate-300 bg-white'
                          }`}
                        >
                          {item.checked && <Check className="h-3 w-3" />}
                        </button>
                        <span>{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Post-medication */}
                <div className="rounded-2xl border border-sky-200/80 bg-sky-50/60 p-4">
                  <div className="mb-3 flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-sky-700" />
                    <h3 className="text-sm font-bold text-slate-900">
                      Post-medication (After Infusion)
                    </h3>
                  </div>
                  <div className="space-y-2.5">
                    {postMeds.map((item) => (
                      <label
                        key={item.id}
                        className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-slate-800"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setPostMeds((prev) =>
                              prev.map((m) =>
                                m.id === item.id ? { ...m, checked: !m.checked } : m
                              )
                            )
                          }
                          className={`flex h-4 w-4 items-center justify-center rounded border ${
                            item.checked
                              ? 'border-sky-600 bg-sky-600 text-white'
                              : 'border-slate-300 bg-white'
                          }`}
                        >
                          {item.checked && <Check className="h-3 w-3" />}
                        </button>
                        <span>{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right 4 cols: Regimen Details + Medication Notes */}
            <div className="space-y-4 xl:col-span-4">
              <div className="card-glass rounded-2xl p-4">
                <div className="mb-3 flex items-center gap-2">
                  <Layers className="h-4 w-4 text-teal-600" />
                  <h3 className="text-base font-bold text-slate-900">
                    Regimen Details – {selectedPatient.regimen.split(' ')[0]}
                  </h3>
                </div>

                <div className="divide-y divide-slate-100 text-xs">
                  <div className="flex justify-between py-2.5">
                    <span className="text-slate-500">Cycle Frequency</span>
                    <span className="font-semibold text-slate-900">Every 21 days</span>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <span className="text-slate-500">Total Cycles</span>
                    <span className="font-semibold text-slate-900">
                      {selectedPatient.cycle.split('/')[1]?.trim() || '6'}
                    </span>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <span className="text-slate-500">This Cycle (No.)</span>
                    <span className="font-semibold text-slate-900">
                      Cycle {selectedPatient.cycle.split('/')[0]?.trim()}
                    </span>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <span className="text-slate-500">Regimen</span>
                    <span className="text-right font-semibold text-slate-900">
                      {selectedPatient.shortRegimen}
                    </span>
                  </div>
                  <div className="flex justify-between py-2.5">
                    <span className="text-slate-500">Intent</span>
                    <span className="font-semibold text-slate-900">{selectedPatient.intent}</span>
                  </div>
                </div>
              </div>

              <div className="card-glass rounded-2xl p-4">
                <div className="mb-3 flex items-center gap-2">
                  <ClipboardList className="h-4 w-4 text-teal-600" />
                  <h3 className="text-base font-bold text-slate-900">Medication Notes</h3>
                </div>
                <ul className="space-y-2.5 text-xs text-slate-700">
                  {[
                    'Verify weight / BSA before each cycle.',
                    'Check CBC, LFT, RFT prior to infusion.',
                    'Ensure antiemetic prophylaxis.',
                    'Monitor for infusion reactions.',
                    'Advise patient on home medications and side effects.',
                  ].map((note) => (
                    <li key={note} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {detailTab === 'Cycle Overview' && (
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
            <div className="space-y-4 xl:col-span-8">
              <div className="card-glass rounded-2xl p-4">
                <h3 className="mb-3 text-base font-bold text-slate-900">
                  Cycle Schedule &amp; Progress (6 Cycles)
                </h3>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                  {[
                    { c: 'Cycle 1', date: '12 Nov 2026', status: 'Completed' },
                    { c: 'Cycle 2', date: '03 Dec 2026', status: 'Completed' },
                    { c: 'Cycle 3', date: '24 Dec 2026', status: 'In Progress' },
                    { c: 'Cycle 4', date: '14 Jan 2027', status: 'Scheduled' },
                    { c: 'Cycle 5', date: '04 Feb 2027', status: 'Scheduled' },
                    { c: 'Cycle 6', date: '25 Feb 2027', status: 'Scheduled' },
                  ].map((item) => (
                    <div
                      key={item.c}
                      className={`rounded-xl border p-3 text-center ${
                        item.status === 'In Progress'
                          ? 'border-teal-200 bg-teal-50/70'
                          : 'border-slate-200/80 bg-white'
                      }`}
                    >
                      <div className="text-xs font-bold text-slate-900">{item.c}</div>
                      <div className="mt-1 text-[11px] text-slate-500">{item.date}</div>
                      <div className="mt-2">
                        <StatusBadge label={item.status} size="xs" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card-glass rounded-2xl p-4">
                <h3 className="mb-3 text-base font-bold text-slate-900">
                  Current Infusion Session Summary
                </h3>
                <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
                  <div className="rounded-xl bg-slate-50 p-3">
                    <div className="text-slate-500">Day Care Chair</div>
                    <div className="mt-0.5 font-bold text-slate-900">Chair C-01</div>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3">
                    <div className="text-slate-500">Patient BSA</div>
                    <div className="mt-0.5 font-bold text-slate-900">1.72 m²</div>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3">
                    <div className="text-slate-500">Infusion Duration</div>
                    <div className="mt-0.5 font-bold text-slate-900">3 hrs 15 mins</div>
                  </div>
                  <div className="rounded-xl bg-slate-50 p-3">
                    <div className="text-slate-500">Oncology Nurse</div>
                    <div className="mt-0.5 font-bold text-slate-900">Sr. Anitha R.</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="card-glass rounded-2xl p-4 xl:col-span-4">
              <h3 className="mb-3 text-base font-bold text-slate-900">Clinical Assessment</h3>
              <ul className="space-y-2.5 text-xs text-slate-700">
                <li className="rounded-xl bg-emerald-50/70 p-3">
                  <span className="font-bold text-emerald-900">Performance Status:</span> ECOG 1 —
                  ambulatory and tolerating therapy well.
                </li>
                <li className="rounded-xl bg-sky-50/70 p-3">
                  <span className="font-bold text-sky-900">Lab Clearance:</span> ANC 2.4 × 10⁹/L,
                  platelets 210 × 10⁹/L; full dose approved.
                </li>
                <li className="rounded-xl bg-slate-50 p-3">
                  <span className="font-bold text-slate-900">Next Step:</span> Day 2 Pegfilgrastim
                  6 mg SC injection scheduled.
                </li>
              </ul>
            </div>
          </div>
        )}

        {detailTab === 'Vitals & Labs' && (
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
            <div className="card-glass rounded-2xl p-4 xl:col-span-4">
              <h3 className="mb-3 text-base font-bold text-slate-900">Pre-Infusion Vitals</h3>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl bg-slate-50 p-3">
                  <div className="text-slate-500">Blood Pressure</div>
                  <div className="mt-0.5 text-base font-bold text-slate-900">122/78 mmHg</div>
                </div>
                <div className="rounded-xl bg-slate-50 p-3">
                  <div className="text-slate-500">Heart Rate</div>
                  <div className="mt-0.5 text-base font-bold text-slate-900">76 bpm</div>
                </div>
                <div className="rounded-xl bg-slate-50 p-3">
                  <div className="text-slate-500">Temperature</div>
                  <div className="mt-0.5 text-base font-bold text-slate-900">98.4 °F</div>
                </div>
                <div className="rounded-xl bg-slate-50 p-3">
                  <div className="text-slate-500">SpO2</div>
                  <div className="mt-0.5 text-base font-bold text-emerald-700">99%</div>
                </div>
              </div>
            </div>

            <div className="card-glass rounded-2xl p-4 xl:col-span-8">
              <h3 className="mb-3 text-base font-bold text-slate-900">
                Pre-Chemo Laboratory Panel
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-sky-50/70 text-slate-600">
                    <tr>
                      <th className="px-3 py-2 font-semibold">Parameter</th>
                      <th className="px-3 py-2 font-semibold">Result</th>
                      <th className="px-3 py-2 font-semibold">Reference Range</th>
                      <th className="px-3 py-2 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {[
                      { name: 'ANC (Neutrophils)', val: '2.4 × 10⁹/L', ref: '1.5 – 8.0 × 10⁹/L', st: 'Cleared' },
                      { name: 'Hemoglobin', val: '11.8 g/dL', ref: '12.0 – 16.0 g/dL', st: 'Acceptable' },
                      { name: 'Platelet Count', val: '210 × 10⁹/L', ref: '150 – 450 × 10⁹/L', st: 'Cleared' },
                      { name: 'Serum Creatinine', val: '0.84 mg/dL', ref: '0.6 – 1.2 mg/dL', st: 'Cleared' },
                      { name: 'Total Bilirubin', val: '0.7 mg/dL', ref: '0.2 – 1.2 mg/dL', st: 'Cleared' },
                    ].map((lab) => (
                      <tr key={lab.name}>
                        <td className="px-3 py-2.5 font-bold text-slate-900">{lab.name}</td>
                        <td className="px-3 py-2.5 font-semibold text-slate-800">{lab.val}</td>
                        <td className="px-3 py-2.5 text-slate-500">{lab.ref}</td>
                        <td className="px-3 py-2.5">
                          <StatusBadge label="Completed" size="xs" />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {detailTab === 'Adverse Events' && (
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
            <div className="card-glass rounded-2xl p-4 xl:col-span-8">
              <h3 className="mb-3 text-base font-bold text-slate-900">
                Patient Adverse Event Log (CTCAE v5.0)
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-sky-50/70 text-slate-600">
                    <tr>
                      <th className="px-3 py-2 font-semibold">Cycle</th>
                      <th className="px-3 py-2 font-semibold">Date</th>
                      <th className="px-3 py-2 font-semibold">Symptom / Event</th>
                      <th className="px-3 py-2 font-semibold">Severity</th>
                      <th className="px-3 py-2 font-semibold">Management</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr>
                      <td className="px-3 py-2.5 font-semibold text-slate-700">Cycle 2</td>
                      <td className="px-3 py-2.5 text-slate-600">05 Dec 2026</td>
                      <td className="px-3 py-2.5 font-bold text-slate-900">Mild Nausea</td>
                      <td className="px-3 py-2.5">
                        <StatusBadge label="Mild" size="xs" />
                      </td>
                      <td className="px-3 py-2.5 text-slate-600">
                        Oral Ondansetron 8 mg PRN; resolved in 24 hrs.
                      </td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2.5 font-semibold text-slate-700">Cycle 1</td>
                      <td className="px-3 py-2.5 text-slate-600">15 Nov 2026</td>
                      <td className="px-3 py-2.5 font-bold text-slate-900">Fatigue (Grade 1)</td>
                      <td className="px-3 py-2.5">
                        <StatusBadge label="Mild" size="xs" />
                      </td>
                      <td className="px-3 py-2.5 text-slate-600">
                        Hydration &amp; nutritional counseling advised.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="card-glass rounded-2xl p-4 xl:col-span-4">
              <h3 className="mb-3 text-base font-bold text-slate-900">Toxicity Summary</h3>
              <div className="grid grid-cols-2 gap-2.5 text-center text-xs">
                <div className="rounded-xl bg-emerald-50/80 p-3">
                  <div className="text-lg font-extrabold text-emerald-700">2</div>
                  <div className="text-slate-600">Grade 1 (Mild)</div>
                </div>
                <div className="rounded-xl bg-amber-50/80 p-3">
                  <div className="text-lg font-extrabold text-amber-700">0</div>
                  <div className="text-slate-600">Grade 2 (Moderate)</div>
                </div>
                <div className="rounded-xl bg-rose-50/80 p-3">
                  <div className="text-lg font-extrabold text-rose-700">0</div>
                  <div className="text-slate-600">Grade 3/4 (Severe)</div>
                </div>
                <div className="rounded-xl bg-sky-50/80 p-3">
                  <div className="text-lg font-extrabold text-sky-700">100%</div>
                  <div className="text-slate-600">Dose Intensity</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {detailTab === 'Documents' && (
          <div className="card-glass rounded-2xl p-4">
            <h3 className="mb-3 text-base font-bold text-slate-900">
              Clinical Documents &amp; Consents
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: 'Chemotherapy Informed Consent',
                  meta: 'Signed 10 Nov 2026 · PDF (420 KB)',
                },
                {
                  title: 'BSA & Dose Calculation Sheet',
                  meta: 'Verified 24 Dec 2026 · PDF (185 KB)',
                },
                {
                  title: 'Pre-Cycle 3 Lab Clearance',
                  meta: 'CBC / LFT / RFT · PDF (310 KB)',
                },
                {
                  title: 'Home Care & Side-Effect Guide',
                  meta: 'Patient Handout · PDF (260 KB)',
                },
              ].map((doc) => (
                <div
                  key={doc.title}
                  className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-3.5"
                >
                  <div>
                    <FileText className="h-5 w-5 text-teal-600" />
                    <div className="mt-2 text-xs font-bold text-slate-900">{doc.title}</div>
                    <div className="mt-1 text-[11px] text-slate-500">{doc.meta}</div>
                  </div>
                  <button
                    onClick={() => onNotify(`Opening ${doc.title}...`)}
                    className="mt-3 rounded-lg bg-slate-100 px-3 py-1.5 text-[11px] font-semibold text-slate-700 hover:bg-teal-50 hover:text-teal-700"
                  >
                    View Document
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Main View: Image 5 — Chemotherapy Management
  return (
    <div className="space-y-3.5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-baseline gap-3">
          <h1 className="text-xl font-bold tracking-tight text-slate-900">
            Chemotherapy Management
          </h1>
          <span className="text-slate-300">|</span>
          <span className="text-xs font-medium text-slate-600">
            Medical &amp; Surgical Oncology
          </span>
        </div>

        <button
          onClick={onOpenNewCycle}
          className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-teal-100/90 px-3.5 py-2 text-xs font-semibold text-teal-900 shadow-2xs transition hover:bg-teal-200/80"
        >
          <Plus className="h-4 w-4" />
          New Chemo Cycle
        </button>
      </div>

      {/* 6 KPI Cards */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <KpiCard
          title="Active Chemo Patients"
          value={chemoPatients.length}
          subtext="Active chemotherapy protocols"
          icon={<Syringe className="h-5 w-5 text-emerald-600" />}
          iconBgClass="bg-emerald-100/80"
        />
        <KpiCard
          title="Today's Chemo Sessions"
          value={TODAY_CHEMO_SCHEDULE.length}
          subtext="Chair schedule today"
          icon={<Calendar className="h-5 w-5 text-sky-600" />}
          iconBgClass="bg-sky-100/80"
        />
        <KpiCard
          title="Ongoing Cycles"
          value={
            chemoPatients.filter((c) => c.status === 'Ongoing' || c.status === 'In Progress')
              .length
          }
          icon={<RefreshCw className="h-5 w-5 text-purple-600" />}
          iconBgClass="bg-purple-100/80"
        />
        <KpiCard
          title="Scheduled Cycles"
          value={chemoPatients.filter((c) => c.status === 'Scheduled').length}
          icon={<CheckCircle2 className="h-5 w-5 text-emerald-600" />}
          iconBgClass="bg-emerald-100/80"
        />
        <KpiCard
          title="Completed Cycles"
          value={chemoPatients.filter((c) => c.status === 'Completed').length}
          icon={<AlertTriangle className="h-5 w-5 text-rose-600" />}
          iconBgClass="bg-rose-100/80"
        />
        <KpiCard
          title="Adverse Events"
          value={RECENT_ADVERSE_EVENTS.length}
          icon={<FlaskConical className="h-5 w-5 text-sky-600" />}
          iconBgClass="bg-sky-100/80"
        />
      </div>

      {/* Main Grid — equal height columns */}
      <div className="grid grid-cols-1 items-stretch gap-3.5 xl:grid-cols-12">
        {/* Left 8 cols */}
        <div className="flex flex-col gap-3.5 xl:col-span-8">
          {/* Today's Chemotherapy Schedule */}
          <div className="card-glass rounded-2xl p-3.5">
            <div className="mb-2.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Syringe className="h-4 w-4 text-teal-600" />
                <h2 className="text-base font-bold text-slate-900">
                  Today&apos;s Chemotherapy Schedule
                </h2>
              </div>
              <button
                onClick={() => setSelectedPatient(chemoPatients[0])}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                View All
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {TODAY_CHEMO_SCHEDULE.map((card) => (
                <button
                  key={card.id}
                  onClick={() => {
                    const match =
                      chemoPatients.find((p) => p.uhid === card.uhid) ||
                      chemoPatients[0];
                    setSelectedPatient(match);
                  }}
                  className="flex flex-col items-center rounded-xl border border-slate-200/80 bg-white p-3 text-center transition hover:border-teal-300 hover:shadow-sm"
                >
                  <div className="flex w-full items-center justify-between text-[10px]">
                    <span className="font-bold text-slate-700">{card.time}</span>
                    <span className="rounded-full bg-sky-100 px-2 py-0.5 font-semibold text-sky-700">
                      {card.cycleLabel}
                    </span>
                  </div>
                  <div
                    className={`my-2.5 flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold ${card.avatarBg} ${card.avatarText}`}
                  >
                    {card.initials}
                  </div>
                  <p
                    onClick={(e) => {
                      e.stopPropagation();
                      onViewPatient(card.patientName);
                    }}
                    className="line-clamp-1 text-xs font-bold text-slate-900 hover:text-teal-700 hover:underline"
                  >
                    {card.patientName}
                  </p>
                  <p className="text-[11px] text-slate-500">{card.cancerType}</p>
                  <p className="mt-1 text-[11px] font-medium text-slate-600">{card.chair}</p>
                  <div className="mt-2">
                    <StatusBadge label={card.status} size="xs" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Chemotherapy Patients Table (flex-1 to match right column) */}
          <div className="card-glass flex flex-1 flex-col rounded-2xl p-3.5">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <ClipboardList className="h-4 w-4 text-teal-600" />
                <h2 className="text-base font-bold text-slate-900">
                  Chemotherapy Patients ({chemoPatients.length})
                </h2>
              </div>
              <div className="relative w-full sm:w-64">
                <Search className="absolute top-2.5 left-3 h-3.5 w-3.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search by UHID, Name or Cancer Type"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white py-2 pr-3 pl-8 text-xs outline-none focus:border-teal-400"
                />
              </div>
            </div>

            <div className="mb-3 flex flex-wrap items-center gap-2">
              <select
                value={cancerFilter}
                onChange={(e) => setCancerFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700 outline-none"
              >
                <option value="All">All Cancer Types</option>
                {CANCER_TYPES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              <select className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700 outline-none">
                <option>All Cycles</option>
                <option>Cycle 1</option>
                <option>Cycle 2</option>
                <option>Cycle 3</option>
                <option>Cycle 4+</option>
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700 outline-none"
              >
                <option value="All">All Status</option>
                <option value="In Progress">In Progress</option>
                <option value="Scheduled">Scheduled</option>
                <option value="Ongoing">Ongoing</option>
              </select>
              <select
                value={doctorFilter}
                onChange={(e) => setDoctorFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs text-slate-700 outline-none"
              >
                <option value="All">All Doctors</option>
                {DOCTORS.slice(0, 3).map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
              <button
                onClick={() => {
                  setSearch('');
                  setCancerFilter('All');
                  setStatusFilter('All');
                  setDoctorFilter('All');
                }}
                className="ml-auto rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Clear
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-sky-50/70 text-slate-600">
                  <tr>
                    <th className="px-3 py-2.5 font-semibold">UHID</th>
                    <th className="px-3 py-2.5 font-semibold">Patient Name</th>
                    <th className="px-3 py-2.5 font-semibold">Cancer Type</th>
                    <th className="px-3 py-2.5 font-semibold">Regimen / Protocol</th>
                    <th className="px-3 py-2.5 font-semibold">Cycle</th>
                    <th className="px-3 py-2.5 font-semibold">Next Session</th>
                    <th className="px-3 py-2.5 font-semibold">Status</th>
                    <th className="px-3 py-2.5 text-right font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredPatients.map((row) => (
                    <tr
                      key={row.id}
                      onClick={() => setSelectedPatient(row)}
                      className="cursor-pointer hover:bg-sky-50/50"
                    >
                      <td className="px-3 py-3 font-medium text-slate-600">{row.uhid}</td>
                      <td className="px-3 py-3">
                        <div className="flex items-center gap-2">
                          <span
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${row.avatarBg} ${row.avatarText}`}
                          >
                            {row.initials}
                          </span>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onViewPatient(row.patientName);
                            }}
                            className="font-bold text-slate-900 hover:text-teal-700 hover:underline"
                          >
                            {row.patientName}
                          </button>
                        </div>
                      </td>
                      <td className="px-3 py-3 text-slate-700">{row.cancerType}</td>
                      <td className="px-3 py-3 font-medium text-slate-800">{row.regimen}</td>
                      <td className="px-3 py-3 text-slate-700">{row.cycle}</td>
                      <td className="px-3 py-3 text-slate-600">{row.nextSession}</td>
                      <td className="px-3 py-3">
                        <StatusBadge label={row.status} size="xs" />
                      </td>
                      <td className="px-3 py-3 text-right">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedPatient(row);
                          }}
                          className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-600 hover:bg-teal-50 hover:text-teal-700"
                          title="Open Chemo Cycle Details"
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
        </div>

        {/* Right 4 cols */}
        <div className="flex flex-col gap-3.5 xl:col-span-4">
          {/* Cycle Status */}
          <div className="card-glass rounded-2xl p-3.5">
            <div className="mb-3 flex items-center gap-2">
              <Calendar className="h-4 w-4 text-teal-600" />
              <h3 className="text-base font-bold text-slate-900">Cycle Status</h3>
            </div>
            <div className="grid grid-cols-4 gap-2 text-center">
              {[
                {
                  val: chemoPatients.filter(
                    (c) => c.status === 'Ongoing' || c.status === 'In Progress'
                  ).length,
                  label: 'Ongoing',
                  color: 'text-emerald-600',
                },
                {
                  val: TODAY_CHEMO_SCHEDULE.length,
                  label: 'Scheduled Today',
                  color: 'text-purple-600',
                },
                {
                  val: chemoPatients.filter((c) => c.status === 'Completed').length,
                  label: 'Completed',
                  color: 'text-emerald-600',
                },
                {
                  val: chemoPatients.filter((c) => c.status === 'Scheduled').length,
                  label: 'Upcoming',
                  color: 'text-sky-600',
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-slate-200/80 bg-white px-2 py-2.5"
                >
                  <div className={`text-lg font-extrabold ${item.color}`}>{item.val}</div>
                  <div className="text-[10.5px] font-medium text-slate-500">{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Treatment Types (Active Patients) */}
          <div className="card-glass rounded-2xl p-4">
            <div className="mb-3 flex items-center gap-2">
              <Pill className="h-4 w-4 text-teal-600" />
              <h3 className="text-base font-bold text-slate-900">
                Treatment Types (Active Patients)
              </h3>
            </div>
            <div className="divide-y divide-slate-100 text-xs">
              {[
                {
                  label: 'Neoadjuvant Therapy',
                  count: chemoPatients.filter((c) => c.intent === 'Neoadjuvant').length,
                  dot: 'bg-emerald-500',
                },
                {
                  label: 'Adjuvant Therapy',
                  count: chemoPatients.filter((c) => c.intent === 'Adjuvant').length,
                  dot: 'bg-amber-500',
                },
                {
                  label: 'Palliative Therapy',
                  count: chemoPatients.filter((c) => c.intent === 'Palliative').length,
                  dot: 'bg-pink-500',
                },
                {
                  label: 'Total Active Regimens',
                  count: chemoPatients.length,
                  dot: 'bg-purple-500',
                },
              ].map((t) => (
                <div key={t.label} className="flex items-center justify-between py-2.5">
                  <span className="flex items-center gap-2.5 font-medium text-slate-700">
                    <span className={`h-2.5 w-2.5 rounded-full ${t.dot}`} />
                    {t.label}
                  </span>
                  <span className="font-bold text-slate-900">{t.count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Adverse Events (flex-1 to align with left column) */}
          <div className="card-glass flex flex-1 flex-col rounded-2xl p-3.5">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-rose-500" />
                <h3 className="text-base font-bold text-slate-900">Recent Adverse Events</h3>
              </div>
              <button className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50">
                View All
              </button>
            </div>
            <table className="w-full text-left text-[11.5px]">
              <thead>
                <tr className="border-b border-slate-200/80 text-slate-500">
                  <th className="py-2 pr-2 font-semibold">Date</th>
                  <th className="py-2 pr-2 font-semibold">Patient Name</th>
                  <th className="py-2 pr-2 font-semibold">Event</th>
                  <th className="py-2 font-semibold">Severity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {RECENT_ADVERSE_EVENTS.map((ev) => (
                  <tr key={ev.id}>
                    <td className="py-2.5 pr-2 text-slate-600">{ev.date}</td>
                    <td className="py-2.5 pr-2">
                      <button
                        onClick={() => onViewPatient(ev.patientName)}
                        className="font-bold text-slate-900 hover:text-teal-700 hover:underline"
                      >
                        {ev.patientName}
                      </button>
                    </td>
                    <td className="py-2.5 pr-2 text-slate-700">{ev.event}</td>
                    <td className="py-2.5">
                      <StatusBadge label={ev.severity} size="xs" />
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
