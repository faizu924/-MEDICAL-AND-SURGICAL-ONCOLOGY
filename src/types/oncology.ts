export type NavTab =
  | 'dashboard'
  | 'appointments'
  | 'patients'
  | 'treatment'
  | 'chemotherapy'
  | 'surgeries'
  | 'reports';

export interface DashboardAppointment {
  id: string;
  time: string;
  type: 'Follow-up' | 'Chemo' | 'Consultation' | 'Surgery' | 'Procedure';
  initials: string;
  avatarBg: string;
  avatarText: string;
  name: string;
  uhid: string;
  cancerType: string;
  status: 'Completed' | 'In Progress' | 'Pending';
}

export interface AppointmentCardItem {
  id: string;
  priority?: 'High' | 'Medium' | 'Low';
  time: string;
  initials: string;
  avatarBg: string;
  avatarText: string;
  name: string;
  uhid: string;
  cancerType: string;
  status: 'Completed' | 'In Progress' | 'Scheduled' | 'Waiting' | 'Pending' | 'Rescheduled' | 'Not Came';
  doctor: string;
  department: 'Medical Oncology' | 'Surgical Oncology';
  category: 'Consultation' | 'Chemotherapy' | 'Surgery' | 'Procedure' | 'Follow-up' | 'Reschedule';
  date: string; // e.g., '2026-12-14'
}

export interface OncologyPatient {
  id: string;
  initials: string;
  avatarBg: string;
  avatarText: string;
  name: string;
  uhid: string;
  age: number;
  gender: 'Male' | 'Female';
  mobile: string;
  cancerType: string;
  stage: string;
  consultationType: 'Medical Oncology' | 'Chemotherapy' | 'Surgical Oncology' | 'Follow-up';
  doctor: string;
  nextVisit: string;
  status: 'Active' | 'On Treatment' | 'Pre-Op' | 'Follow-up' | 'Post-Op' | 'Admitted (IPD)';
}

export interface TreatmentPlan {
  id: string;
  uhid: string;
  initials: string;
  avatarBg: string;
  avatarText: string;
  patientName: string;
  cancerType: string;
  treatmentType: 'Chemotherapy' | 'Targeted Therapy' | 'Radiotherapy' | 'Immunotherapy' | 'Surgery + Adjuvant';
  currentCycle: string;
  nextSession: string;
  status: 'Ongoing' | 'Scheduled' | 'In Progress' | 'Post-Surgery';
  doctor: string;
}

export interface ChemoScheduleCard {
  id: string;
  time: string;
  cycleLabel: string;
  initials: string;
  avatarBg: string;
  avatarText: string;
  patientName: string;
  uhid: string;
  cancerType: string;
  chair: string;
  regimen: string;
  status: 'In Progress' | 'Started' | 'Waiting' | 'Scheduled' | 'Completed';
}

export interface ChemoPatientRow {
  id: string;
  uhid: string;
  initials: string;
  avatarBg: string;
  avatarText: string;
  patientName: string;
  age: number;
  gender: 'M' | 'F';
  cancerType: string;
  stage: string;
  regimen: string;
  shortRegimen: string;
  intent: string;
  cycle: string;
  nextSession: string;
  status: 'In Progress' | 'Scheduled' | 'Ongoing' | 'Completed';
  doctor: string;
}

export interface ChemoMedication {
  id: number;
  medication: string;
  type: 'Chemo' | 'Supportive';
  dose: string;
  route: string;
  schedule: string;
  status: 'Administered' | 'Given' | 'Scheduled';
}

export interface AdverseEventItem {
  id: string;
  date: string;
  patientName: string;
  event: string;
  severity: 'Mild' | 'Moderate' | 'Severe';
}

export interface UpcomingSurgery {
  id: string;
  dateLabel: string;
  time: string;
  initials: string;
  avatarBg: string;
  avatarText: string;
  patientName: string;
  uhid: string;
  procedure: string;
  surgeon: string;
  ot: string;
  status: 'Scheduled' | 'Confirmed' | 'Pre-op' | 'In Progress';
  timeframe: 'Today' | 'This Week' | 'All';
}

export interface RecentSurgery {
  id: string;
  date: string;
  initials: string;
  avatarBg: string;
  avatarText: string;
  patientName: string;
  procedure: string;
  surgeon: string;
  outcome: 'Successful' | 'Under Observation';
  status: 'Discharged' | 'In Recovery' | 'Follow-up';
}

export interface OncologyReport {
  id: string;
  date: string;
  uhid: string;
  initials: string;
  avatarBg: string;
  avatarText: string;
  patientName: string;
  reportType: string;
  category: 'Lab' | 'Imaging' | 'Surgery' | 'Chemotherapy' | 'Investigation' | 'Discharge';
  department: 'Medical Oncology' | 'Surgical Oncology' | 'Chemotherapy Unit' | 'Investigations & Lab' | 'Imaging (Radiology)';
  status: 'Finalized' | 'Reviewed' | 'Pending' | 'Revised';
  summary?: string;
}
