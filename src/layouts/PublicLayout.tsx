import { Outlet } from 'react-router-dom';
import { Activity } from 'lucide-react';

export function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-slate-50 via-blue-50/40 to-emerald-50/30">
      <header className="border-b border-slate-200/80 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-600 text-white shadow-sm">
              <Activity className="h-5 w-5" />
            </div>
            <div>
              <span className="text-lg font-bold text-slate-900">MedCore</span>
              <span className="ml-1.5 hidden text-xs font-medium text-slate-500 sm:inline">
                Healthcare & Diagnostics
              </span>
            </div>
          </div>
        </div>
      </header>
      <main className="flex flex-1 items-center justify-center p-4 sm:p-6">
        <Outlet />
      </main>
    </div>
  );
}

