import { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Navbar } from './components/Navbar';
import {
  AddBookingModal,
  AddPatientModal,
  NewChemoCycleModal,
  NewTreatmentPlanModal,
  PatientDetailModal,
  ReportPreviewModal,
  ScheduleSurgeryModal,
} from './components/Modals';
import {
  APPOINTMENT_LIST,
  CHEMO_PATIENTS_LIST,
  PATIENTS_LIST,
  REPORTS_LIST,
  TREATMENT_PLANS,
  UPCOMING_SURGERIES_LIST,
} from './data/mockData';
import type {
  AppointmentCardItem,
  ChemoPatientRow,
  NavTab,
  OncologyPatient,
  OncologyReport,
  TreatmentPlan,
  UpcomingSurgery,
} from './types/oncology';
import { DashboardView } from './views/DashboardView';
import { AppointmentsView } from './views/AppointmentsView';
import { PatientsView } from './views/PatientsView';
import { TreatmentView } from './views/TreatmentView';
import { ChemotherapyView } from './views/ChemotherapyView';
import { SurgeriesView } from './views/SurgeriesView';
import { ReportsView } from './views/ReportsView';
import { PatientOmrView } from './views/PatientOmrView';

const VALID_TABS: NavTab[] = [
  'dashboard',
  'appointments',
  'patients',
  'treatment',
  'chemotherapy',
  'surgeries',
  'reports',
];

function parseRoute(pathname: string): { tab: NavTab; omrPatient: string | null } {
  const clean = pathname.replace(/^\/+|\/+$/g, '');
  if (!clean || clean === 'dashboard') {
    return { tab: 'dashboard', omrPatient: null };
  }
  const parts = clean.split('/');
  if (parts[0] === 'omr' && parts[1]) {
    return { tab: 'appointments', omrPatient: decodeURIComponent(parts[1]) };
  }
  if (VALID_TABS.includes(parts[0] as NavTab)) {
    return { tab: parts[0] as NavTab, omrPatient: null };
  }
  return { tab: 'dashboard', omrPatient: null };
}

export function App() {
  const initialRoute = parseRoute(window.location.pathname);
  const [activeTab, setActiveTab] = useState<NavTab>(initialRoute.tab);
  const [prevTab, setPrevTab] = useState<NavTab>('dashboard');
  const [appointments, setAppointments] = useState<AppointmentCardItem[]>(APPOINTMENT_LIST);
  const [patients, setPatients] = useState<OncologyPatient[]>(PATIENTS_LIST);
  const [treatmentPlans, setTreatmentPlans] = useState<TreatmentPlan[]>(TREATMENT_PLANS);
  const [chemoPatients, setChemoPatients] = useState<ChemoPatientRow[]>(CHEMO_PATIENTS_LIST);
  const [surgeries, setSurgeries] = useState<UpcomingSurgery[]>(UPCOMING_SURGERIES_LIST);
  const [reports, setReports] = useState<OncologyReport[]>(REPORTS_LIST);

  const [viewingPatientName, setViewingPatientName] = useState<string | null>(null);
  const [omrPatientName, setOmrPatientName] = useState<string | null>(initialRoute.omrPatient);
  const [showNewPlan, setShowNewPlan] = useState(false);
  const [showNewChemoCycle, setShowNewChemoCycle] = useState(false);

  useEffect(() => {
    if (window.location.pathname === '/' || window.location.pathname === '') {
      window.history.replaceState({}, '', '/dashboard');
    }
    const onPopState = () => {
      const next = parseRoute(window.location.pathname);
      setActiveTab(next.tab);
      setOmrPatientName(next.omrPatient);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);
  const [showAddBooking, setShowAddBooking] = useState(false);
  const [showAddPatient, setShowAddPatient] = useState(false);
  const [showScheduleSurgery, setShowScheduleSurgery] = useState(false);
  const [previewReport, setPreviewReport] = useState<OncologyReport | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 3200);
  };

  const handleGenerateReport = (
    reportType: string,
    department: OncologyReport['department']
  ) => {
    const categoryMap: Record<string, OncologyReport['category']> = {
      'Lab Report': 'Lab',
      'Imaging (CT)': 'Imaging',
      'Surgery Report': 'Surgery',
      'Chemotherapy Report': 'Chemotherapy',
      'Investigation Report': 'Investigation',
      'Discharge Summary': 'Discharge',
    };
    const newReport: OncologyReport = {
      id: `rep-${Date.now()}`,
      date: '24 Dec 2026',
      uhid: '123456-000001',
      initials: 'A',
      avatarBg: 'bg-teal-100',
      avatarText: 'text-teal-700',
      patientName: 'Mr. Arun Kumar',
      reportType,
      category: categoryMap[reportType] || 'Investigation',
      department,
      status: 'Finalized',
      summary: `Generated ${reportType} for ${department} (01 Dec 2026 – 31 Dec 2026).`,
    };
    setReports((prev) => [newReport, ...prev]);
    notify(`${reportType} generated for ${department}.`);
  };

  const handleSelectTab = (tab: NavTab) => {
    setOmrPatientName(null);
    if (tab !== activeTab) {
      setPrevTab(activeTab);
      setActiveTab(tab);
    }
    const targetPath = `/${tab}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
  };

  const handleOpenOmr = (name: string) => {
    setOmrPatientName(name);
    window.history.pushState({}, '', `/omr/${encodeURIComponent(name)}`);
  };

  const handleBackFromOmr = () => {
    setOmrPatientName(null);
    window.history.pushState({}, '', `/${activeTab}`);
  };

  return (
    <div className="min-h-screen">
      <Navbar activeTab={activeTab} onSelectTab={handleSelectTab} onNotify={notify} />

      <main className="mx-auto max-w-[1440px] px-4 pt-5 pb-24 sm:px-6">
        {!omrPatientName && activeTab !== 'dashboard' && (
          <div className="mb-3 flex items-center gap-2">
            <button
              onClick={() => handleSelectTab(prevTab)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs transition hover:bg-slate-50 hover:text-slate-900"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back</span>
            </button>
          </div>
        )}
        {omrPatientName ? (
          <PatientOmrView
            patientName={omrPatientName}
            patients={patients}
            backLabel={
              activeTab.charAt(0).toUpperCase() + activeTab.slice(1)
            }
            onBack={handleBackFromOmr}
          />
        ) : (
          <>
            {activeTab === 'dashboard' && (
              <DashboardView
                patients={patients}
                appointments={appointments}
                chemoPatients={chemoPatients}
                surgeries={surgeries}
                treatmentPlans={treatmentPlans}
                onNavigate={handleSelectTab}
                onViewPatient={handleOpenOmr}
              />
            )}
            {activeTab === 'appointments' && (
              <AppointmentsView
                appointments={appointments}
                patients={patients}
                onOpenAddBooking={() => setShowAddBooking(true)}
                onViewPatient={handleOpenOmr}
                onOpenPatientDetails={(name) => setViewingPatientName(name)}
                onUpdateAppointmentStatus={(id, status) => {
                  setAppointments((prev) =>
                    prev.map((item) => (item.id === id ? { ...item, status } : item))
                  );
                  notify(`Appointment status updated to ${status}.`);
                }}
              />
            )}
            {activeTab === 'patients' && (
              <PatientsView
                patients={patients}
                onOpenAddPatient={() => setShowAddPatient(true)}
                onViewPatient={handleOpenOmr}
              />
            )}
            {activeTab === 'treatment' && (
              <TreatmentView
                plans={treatmentPlans}
                onOpenNewPlan={() => setShowNewPlan(true)}
                onViewPatient={handleOpenOmr}
              />
            )}
            {activeTab === 'chemotherapy' && (
              <ChemotherapyView
                chemoPatients={chemoPatients}
                onOpenNewCycle={() => setShowNewChemoCycle(true)}
                onViewPatient={handleOpenOmr}
                onNotify={notify}
              />
            )}
            {activeTab === 'surgeries' && (
              <SurgeriesView
                surgeries={surgeries}
                onOpenScheduleSurgery={() => setShowScheduleSurgery(true)}
                onViewPatient={handleOpenOmr}
              />
            )}
            {activeTab === 'reports' && (
              <ReportsView
                reports={reports}
                onGenerateReport={handleGenerateReport}
                onPreviewReport={(rep) => setPreviewReport(rep)}
                onViewPatient={handleOpenOmr}
                onNotify={notify}
              />
            )}
          </>
        )}
      </main>

      {/* Modals */}
      {viewingPatientName && (
        <PatientDetailModal
          patientName={viewingPatientName}
          patients={patients}
          onClose={() => setViewingPatientName(null)}
        />
      )}
      {showAddBooking && (
        <AddBookingModal
          onAdd={(appt) => {
            setAppointments((prev) => [appt, ...prev]);
            notify(`Booked ${appt.name} with ${appt.doctor} at ${appt.time}.`);
          }}
          onClose={() => setShowAddBooking(false)}
        />
      )}
      {showAddPatient && (
        <AddPatientModal
          onAdd={(p) => {
            setPatients((prev) => [p, ...prev]);
            notify(`Added ${p.name} (${p.uhid}) to Oncology registry.`);
          }}
          onClose={() => setShowAddPatient(false)}
        />
      )}
      {showNewPlan && (
        <NewTreatmentPlanModal
          onAdd={(plan) => {
            setTreatmentPlans((prev) => [plan, ...prev]);
            notify(`Created ${plan.treatmentType} plan for ${plan.patientName}.`);
          }}
          onClose={() => setShowNewPlan(false)}
        />
      )}
      {showNewChemoCycle && (
        <NewChemoCycleModal
          onAdd={(row) => {
            setChemoPatients((prev) => [row, ...prev]);
            notify(`Scheduled ${row.regimen} for ${row.patientName}.`);
          }}
          onClose={() => setShowNewChemoCycle(false)}
        />
      )}
      {showScheduleSurgery && (
        <ScheduleSurgeryModal
          onAdd={(s) => {
            setSurgeries((prev) => [s, ...prev]);
            notify(`Scheduled ${s.procedure} for ${s.patientName} in ${s.ot}.`);
          }}
          onClose={() => setShowScheduleSurgery(false)}
        />
      )}
      {previewReport && (
        <ReportPreviewModal
          report={previewReport}
          onClose={() => setPreviewReport(null)}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed right-5 bottom-5 z-50 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
