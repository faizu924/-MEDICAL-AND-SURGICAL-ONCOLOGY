import React, { useEffect, useState } from 'react';
import {
  LayoutGrid,
  CalendarDays,
  Users,
  ClipboardCheck,
  Syringe,
  Scissors,
  BarChart3,
  Bell,
  LogOut,
} from 'lucide-react';
import type { NavTab } from '../types/oncology';

interface NavbarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onNotify?: (message: string) => void;
}

const NAV_ITEMS: { id: NavTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
  { id: 'appointments', label: 'Appointments', icon: CalendarDays },
  { id: 'patients', label: 'Patients', icon: Users },
  { id: 'treatment', label: 'Treatment', icon: ClipboardCheck },
  { id: 'chemotherapy', label: 'Chemotherapy', icon: Syringe },
  { id: 'surgeries', label: 'Surgeries', icon: Scissors },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
];

export const Navbar: React.FC<NavbarProps> = ({ activeTab, onSelectTab, onNotify }) => {
  const [showAlerts, setShowAlerts] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedDate = now.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  const formattedTime = now.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const renderNavLinks = () => (
    <nav className="flex items-center gap-1 overflow-x-auto py-0.5">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onSelectTab(item.id)}
            className={`flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-[13.5px] font-medium transition-all ${
              isActive
                ? 'bg-cyan-50 text-teal-700 ring-1 ring-cyan-200/80 shadow-xs font-semibold'
                : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
            }`}
          >
            <Icon
              className={`h-4 w-4 ${isActive ? 'text-teal-600' : 'text-slate-500'}`}
            />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );

  return (
    <>
      <header className="relative z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
          {/* Brand Logo */}
          <button
            onClick={() => onSelectTab('dashboard')}
            className="flex items-center text-left transition-opacity hover:opacity-90"
          >
            <img
              src="/bloomlife-logo.png"
              alt="BloomLife Hospital"
              className="h-10 w-auto object-contain"
            />
          </button>

          {/* Navigation Links (at top when not scrolled) */}
          {!isScrolled && renderNavLinks()}

          {/* Right User Controls */}
          <div className="relative flex shrink-0 items-center gap-2.5">
            <div className="hidden flex-col items-end pr-1 text-right leading-tight sm:flex">
              <span className="text-xs font-bold text-slate-800">{formattedTime}</span>
              <span className="text-[11px] font-medium text-slate-500">{formattedDate}</span>
            </div>

            <div
              title="Dr. Smith — Senior Oncologist"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white shadow-xs"
            >
              DS
            </div>

            <button
              onClick={() => setShowAlerts((prev) => !prev)}
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute top-1.5 right-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
            </button>

            <button
              onClick={() => onNotify?.('Session locked for Dr. Smith (Demo Mode).')}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50"
              aria-label="Sign out"
              title="Sign out"
            >
              <LogOut className="h-4 w-4" />
            </button>

            {showAlerts && (
              <div className="absolute top-12 right-0 z-50 w-80 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xl">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Oncology Alerts (3)
                  </span>
                  <button
                    onClick={() => setShowAlerts(false)}
                    className="text-xs font-medium text-teal-600 hover:underline"
                  >
                    Close
                  </button>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="rounded-xl bg-rose-50 p-2.5 text-rose-900">
                    <p className="font-semibold">2 Pending Follow-ups Overdue</p>
                    <p className="mt-0.5 text-rose-700">Review patient surveillance schedule.</p>
                  </div>
                  <div className="rounded-xl bg-amber-50 p-2.5 text-amber-900">
                    <p className="font-semibold">Neutropenia Alert — Mr. Vinoth K</p>
                    <p className="mt-0.5 text-amber-700">Moderate adverse event logged 21 Dec.</p>
                  </div>
                  <div className="rounded-xl bg-sky-50 p-2.5 text-sky-900">
                    <p className="font-semibold">OT-01 Active — Mr. Arun Kumar</p>
                    <p className="mt-0.5 text-sky-700">Modified Radical Mastectomy at 09:00 AM.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Floating Bottom Navigation Box when scrolled down */}
      {isScrolled && (
        <div className="fixed bottom-4 left-1/2 z-40 max-w-[95vw] -translate-x-1/2 rounded-2xl border border-slate-200/90 bg-white/95 px-2.5 py-1.5 shadow-xl backdrop-blur-md">
          {renderNavLinks()}
        </div>
      )}
    </>
  );
};
