import React, { useState } from 'react';
import { X, FileText, UserPlus, Scissors, CalendarPlus, ClipboardPlus, Syringe } from 'lucide-react';
import { CANCER_TYPES, DOCTORS } from '../data/mockData';
import type {
  AppointmentCardItem,
  ChemoPatientRow,
  OncologyPatient,
  OncologyReport,
  TreatmentPlan,
  UpcomingSurgery,
} from '../types/oncology';
import { StatusBadge } from './StatusBadge';

interface ModalBackdropProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

const ModalBackdrop: React.FC<ModalBackdropProps> = ({ title, onClose, children }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs">
    <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white shadow-2xl">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5">
        <h3 className="text-base font-bold text-slate-900">{title}</h3>
        <button
          onClick={onClose}
          className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
      <div className="p-5">{children}</div>
    </div>
  </div>
);

export const PatientDetailModal: React.FC<{
  patientName: string;
  patients: OncologyPatient[];
  onClose: () => void;
}> = ({ patientName, patients, onClose }) => {
  const match =
    patients.find((p) => p.name.toLowerCase().includes(patientName.toLowerCase())) ||
    patients[0];

  return (
    <ModalBackdrop title="Oncology Patient Summary" onClose={onClose}>
      <div className="space-y-4">
        <div className="flex items-center gap-3.5">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold ${match.avatarBg} ${match.avatarText}`}
          >
            {match.initials}
          </div>
          <div>
            <div className="text-base font-bold text-slate-900">{match.name}</div>
            <div className="text-xs text-slate-500">
              UHID: {match.uhid} · {match.age} Y / {match.gender} · {match.mobile}
            </div>
          </div>
          <div className="ml-auto">
            <StatusBadge label={match.status} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3.5 text-xs">
          <div>
            <div className="text-slate-500">Diagnosis / Cancer Type</div>
            <div className="font-bold text-slate-900">{match.cancerType}</div>
          </div>
          <div>
            <div className="text-slate-500">Clinical Stage</div>
            <div className="font-bold text-slate-900">{match.stage}</div>
          </div>
          <div>
            <div className="text-slate-500">Department / Consultation</div>
            <div className="font-bold text-slate-900">{match.consultationType}</div>
          </div>
          <div>
            <div className="text-slate-500">Treating Oncologist</div>
            <div className="font-bold text-slate-900">{match.doctor}</div>
          </div>
          <div>
            <div className="text-slate-500">Next Scheduled Visit</div>
            <div className="font-bold text-teal-700">{match.nextVisit}</div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="rounded-xl bg-teal-600 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-700"
          >
            Close
          </button>
        </div>
      </div>
    </ModalBackdrop>
  );
};

export const AddPatientModal: React.FC<{
  onAdd: (patient: OncologyPatient) => void;
  onClose: () => void;
}> = ({ onAdd, onClose }) => {
  const [name, setName] = useState('');
  const [age, setAge] = useState('52');
  const [gender, setGender] = useState<'Male' | 'Female'>('Female');
  const [cancerType, setCancerType] = useState(CANCER_TYPES[0]);
  const [consultationType, setConsultationType] =
    useState<OncologyPatient['consultationType']>('Medical Oncology');
  const [doctor, setDoctor] = useState(DOCTORS[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const parts = name.trim().split(' ');
    const initials = parts
      .slice(0, 2)
      .map((s) => s[0]?.toUpperCase() || '')
      .join('');
    onAdd({
      id: `pat-${Date.now()}`,
      initials: initials || 'NP',
      avatarBg: 'bg-teal-100',
      avatarText: 'text-teal-700',
      name: name.trim(),
      uhid: `123456-${String(Math.floor(100000 + Math.random() * 899999))}`,
      age: Number(age) || 50,
      gender,
      mobile: '+91 98400 11223',
      cancerType,
      stage: 'Stage II',
      consultationType,
      doctor,
      nextVisit: '28 Dec 2026',
      status: 'Active',
    });
    onClose();
  };

  return (
    <ModalBackdrop title="Register New Oncology Patient" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-3 text-xs">
        <div>
          <label className="mb-1 block font-semibold text-slate-700">Patient Full Name</label>
          <input
            required
            type="text"
            placeholder="e.g. Mrs. Kavitha S."
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-teal-400"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block font-semibold text-slate-700">Age</label>
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-teal-400"
            />
          </div>
          <div>
            <label className="mb-1 block font-semibold text-slate-700">Gender</label>
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value as 'Male' | 'Female')}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-teal-400"
            >
              <option value="Female">Female</option>
              <option value="Male">Male</option>
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block font-semibold text-slate-700">Cancer Type</label>
            <select
              value={cancerType}
              onChange={(e) => setCancerType(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-teal-400"
            >
              {CANCER_TYPES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block font-semibold text-slate-700">Department</label>
            <select
              value={consultationType}
              onChange={(e) =>
                setConsultationType(e.target.value as OncologyPatient['consultationType'])
              }
              className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-teal-400"
            >
              <option value="Medical Oncology">Medical Oncology</option>
              <option value="Chemotherapy">Chemotherapy</option>
              <option value="Surgical Oncology">Surgical Oncology</option>
            </select>
          </div>
        </div>
        <div>
          <label className="mb-1 block font-semibold text-slate-700">Treating Doctor</label>
          <select
            value={doctor}
            onChange={(e) => setDoctor(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-teal-400"
          >
            {DOCTORS.slice(0, 3).map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-600 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 font-semibold text-white hover:bg-teal-700"
          >
            <UserPlus className="h-3.5 w-3.5" />
            Save Patient
          </button>
        </div>
      </form>
    </ModalBackdrop>
  );
};

export const ScheduleSurgeryModal: React.FC<{
  onAdd: (surgery: UpcomingSurgery) => void;
  onClose: () => void;
}> = ({ onAdd, onClose }) => {
  const [patientName, setPatientName] = useState('');
  const [procedure, setProcedure] = useState('Modified Radical Mastectomy');
  const [surgeon, setSurgeon] = useState('Dr. Smith');
  const [ot, setOt] = useState('OT - 03');
  const [time, setTime] = useState('03:30 PM');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim()) return;
    onAdd({
      id: `us-${Date.now()}`,
      dateLabel: '24 Dec 2026',
      time,
      initials: patientName.trim()[0]?.toUpperCase() || 'P',
      avatarBg: 'bg-teal-100',
      avatarText: 'text-teal-700',
      patientName: patientName.trim(),
      uhid: `123456-${String(Math.floor(100000 + Math.random() * 899999))}`,
      procedure,
      surgeon,
      ot,
      status: 'Scheduled',
      timeframe: 'Today',
    });
    onClose();
  };

  return (
    <ModalBackdrop title="Schedule Oncology Surgery" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-3 text-xs">
        <div>
          <label className="mb-1 block font-semibold text-slate-700">Patient Name</label>
          <input
            required
            type="text"
            placeholder="e.g. Mrs. Harini Ramesh"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-teal-400"
          />
        </div>
        <div>
          <label className="mb-1 block font-semibold text-slate-700">Surgery / Procedure</label>
          <input
            required
            type="text"
            value={procedure}
            onChange={(e) => setProcedure(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-teal-400"
          />
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="mb-1 block font-semibold text-slate-700">Surgeon</label>
            <select
              value={surgeon}
              onChange={(e) => setSurgeon(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none"
            >
              <option>Dr. Smith</option>
              <option>Dr. Meera</option>
              <option>Dr. Karthik</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block font-semibold text-slate-700">OT Room</label>
            <select
              value={ot}
              onChange={(e) => setOt(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none"
            >
              <option>OT - 01</option>
              <option>OT - 02</option>
              <option>OT - 03</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block font-semibold text-slate-700">Time</label>
            <input
              type="text"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none"
            />
          </div>
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-600 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 font-semibold text-white hover:bg-teal-700"
          >
            <Scissors className="h-3.5 w-3.5" />
            Confirm Schedule
          </button>
        </div>
      </form>
    </ModalBackdrop>
  );
};

export const ReportPreviewModal: React.FC<{
  report: OncologyReport;
  onClose: () => void;
}> = ({ report, onClose }) => (
  <ModalBackdrop title={`${report.reportType} — ${report.patientName}`} onClose={onClose}>
    <div className="space-y-4 text-xs">
      <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3">
        <div>
          <div className="font-bold text-slate-900">{report.patientName}</div>
          <div className="text-slate-500">
            UHID: {report.uhid} · {report.department} · {report.date}
          </div>
        </div>
        <StatusBadge label={report.status} />
      </div>
      <div className="rounded-xl border border-slate-200 p-4">
        <div className="mb-1.5 flex items-center gap-1.5 font-bold text-slate-800">
          <FileText className="h-4 w-4 text-teal-600" />
          Clinical Summary
        </div>
        <p className="leading-relaxed text-slate-600">
          {report.summary ||
            'Report verified and signed by the Medical & Surgical Oncology clinical team.'}
        </p>
      </div>
      <div className="flex justify-end">
        <button
          onClick={onClose}
          className="rounded-xl bg-teal-600 px-4 py-2 font-semibold text-white hover:bg-teal-700"
        >
          Close
        </button>
      </div>
    </div>
  </ModalBackdrop>
);

export const AddBookingModal: React.FC<{
  onAdd: (appt: AppointmentCardItem) => void;
  onClose: () => void;
}> = ({ onAdd, onClose }) => {
  const [name, setName] = useState('');
  const [uhid, setUhid] = useState('123456-000399');
  const [time, setTime] = useState('10:30 AM');
  const [department, setDepartment] = useState<'Medical Oncology' | 'Surgical Oncology'>('Medical Oncology');
  const [doctor, setDoctor] = useState('Dr. Meenakshi R.');
  const [cancerType, setCancerType] = useState(CANCER_TYPES[0]);
  const [priority, setPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onAdd({
      id: `app-${Date.now()}`,
      priority,
      time,
      initials: name.trim()[0]?.toUpperCase() || 'P',
      avatarBg: 'bg-slate-100',
      avatarText: 'text-slate-700',
      name: name.trim(),
      uhid,
      cancerType,
      status: 'Completed',
      doctor,
      department,
      category: 'Consultation',
      date: '2026-12-24',
    });
    onClose();
  };

  return (
    <ModalBackdrop title="Add Oncology Appointment Booking" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-3 text-xs">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block font-semibold text-slate-700">Patient Name</label>
            <input
              required
              type="text"
              placeholder="e.g. Mrs. Kavitha S."
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-teal-400"
            />
          </div>
          <div>
            <label className="mb-1 block font-semibold text-slate-700">UHID</label>
            <input
              required
              type="text"
              value={uhid}
              onChange={(e) => setUhid(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-teal-400"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block font-semibold text-slate-700">Department</label>
            <select
              value={department}
              onChange={(e) => {
                const dept = e.target.value as 'Medical Oncology' | 'Surgical Oncology';
                setDepartment(dept);
                setDoctor(dept === 'Medical Oncology' ? 'Dr. Meenakshi R.' : 'Dr. Vasanth K.');
              }}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none"
            >
              <option value="Medical Oncology">Medical Oncology</option>
              <option value="Surgical Oncology">Surgical Oncology</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block font-semibold text-slate-700">Doctor</label>
            <select
              value={doctor}
              onChange={(e) => setDoctor(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none"
            >
              <option value="Dr. Meenakshi R.">Dr. Meenakshi R.</option>
              <option value="Dr. Vasanth K.">Dr. Vasanth K.</option>
            </select>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="mb-1 block font-semibold text-slate-700">Time Slot</label>
            <input
              type="text"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block font-semibold text-slate-700">Priority</label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as 'High' | 'Medium' | 'Low')}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none"
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block font-semibold text-slate-700">Cancer Type</label>
            <select
              value={cancerType}
              onChange={(e) => setCancerType(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none"
            >
              {CANCER_TYPES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-600 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 font-semibold text-white hover:bg-teal-700"
          >
            <CalendarPlus className="h-3.5 w-3.5" />
            Add Booking
          </button>
        </div>
      </form>
    </ModalBackdrop>
  );
};

export const NewTreatmentPlanModal: React.FC<{
  onAdd: (plan: TreatmentPlan) => void;
  onClose: () => void;
}> = ({ onAdd, onClose }) => {
  const [patientName, setPatientName] = useState('');
  const [cancerType, setCancerType] = useState(CANCER_TYPES[0]);
  const [treatmentType, setTreatmentType] =
    useState<TreatmentPlan['treatmentType']>('Chemotherapy');
  const [currentCycle, setCurrentCycle] = useState('Cycle 1 / 6');
  const [doctor, setDoctor] = useState(DOCTORS[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim()) return;
    onAdd({
      id: `tp-${Date.now()}`,
      uhid: `123456-${String(Math.floor(100000 + Math.random() * 899999))}`,
      initials: patientName.trim()[0]?.toUpperCase() || 'P',
      avatarBg: 'bg-teal-100',
      avatarText: 'text-teal-700',
      patientName: patientName.trim(),
      cancerType,
      treatmentType,
      currentCycle,
      nextSession: '29 Dec 2026',
      status: 'Scheduled',
      doctor,
    });
    onClose();
  };

  return (
    <ModalBackdrop title="Create New Treatment Plan" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-3 text-xs">
        <div>
          <label className="mb-1 block font-semibold text-slate-700">Patient Name</label>
          <input
            required
            type="text"
            placeholder="e.g. Mrs. Kavitha S."
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-teal-400"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block font-semibold text-slate-700">Cancer Type</label>
            <select
              value={cancerType}
              onChange={(e) => setCancerType(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none"
            >
              {CANCER_TYPES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block font-semibold text-slate-700">Treatment Type</label>
            <select
              value={treatmentType}
              onChange={(e) =>
                setTreatmentType(e.target.value as TreatmentPlan['treatmentType'])
              }
              className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none"
            >
              <option value="Chemotherapy">Chemotherapy</option>
              <option value="Targeted Therapy">Targeted Therapy</option>
              <option value="Radiotherapy">Radiotherapy</option>
              <option value="Immunotherapy">Immunotherapy</option>
              <option value="Surgery + Adjuvant">Surgery + Adjuvant</option>
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block font-semibold text-slate-700">Cycle / Session</label>
            <input
              type="text"
              value={currentCycle}
              onChange={(e) => setCurrentCycle(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block font-semibold text-slate-700">Doctor</label>
            <select
              value={doctor}
              onChange={(e) => setDoctor(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none"
            >
              {DOCTORS.slice(0, 3).map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-600 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-teal-100/90 px-4 py-2 font-semibold text-teal-900 hover:bg-teal-200/80"
          >
            <ClipboardPlus className="h-3.5 w-3.5" />
            Save Plan
          </button>
        </div>
      </form>
    </ModalBackdrop>
  );
};

export const NewChemoCycleModal: React.FC<{
  onAdd: (row: ChemoPatientRow) => void;
  onClose: () => void;
}> = ({ onAdd, onClose }) => {
  const [patientName, setPatientName] = useState('');
  const [cancerType, setCancerType] = useState(CANCER_TYPES[0]);
  const [regimen, setRegimen] = useState('AC-T (Doxorubicin + Cyclophosphamide)');
  const [cycle, setCycle] = useState('1 / 6');
  const [doctor, setDoctor] = useState(DOCTORS[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim()) return;
    onAdd({
      id: `cp-${Date.now()}`,
      uhid: `123456-${String(Math.floor(100000 + Math.random() * 899999))}`,
      initials: patientName.trim()[0]?.toUpperCase() || 'P',
      avatarBg: 'bg-teal-100',
      avatarText: 'text-teal-700',
      patientName: patientName.trim(),
      age: 54,
      gender: 'F',
      cancerType,
      stage: 'Stage II',
      regimen,
      shortRegimen: regimen,
      intent: 'Adjuvant',
      cycle,
      nextSession: '29 Dec 2026',
      status: 'Scheduled',
      doctor,
    });
    onClose();
  };

  return (
    <ModalBackdrop title="Schedule New Chemotherapy Cycle" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-3 text-xs">
        <div>
          <label className="mb-1 block font-semibold text-slate-700">Patient Name</label>
          <input
            required
            type="text"
            placeholder="e.g. Mrs. Meena R."
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-teal-400"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block font-semibold text-slate-700">Cancer Type</label>
            <select
              value={cancerType}
              onChange={(e) => setCancerType(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none"
            >
              {CANCER_TYPES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block font-semibold text-slate-700">Cycle</label>
            <input
              type="text"
              value={cycle}
              onChange={(e) => setCycle(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none"
            />
          </div>
        </div>
        <div>
          <label className="mb-1 block font-semibold text-slate-700">Regimen / Protocol</label>
          <input
            type="text"
            value={regimen}
            onChange={(e) => setRegimen(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block font-semibold text-slate-700">Oncologist</label>
          <select
            value={doctor}
            onChange={(e) => setDoctor(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none"
          >
            {DOCTORS.slice(0, 3).map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-4 py-2 font-semibold text-slate-600 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-teal-100/90 px-4 py-2 font-semibold text-teal-900 hover:bg-teal-200/80"
          >
            <Syringe className="h-3.5 w-3.5" />
            Schedule Cycle
          </button>
        </div>
      </form>
    </ModalBackdrop>
  );
};
