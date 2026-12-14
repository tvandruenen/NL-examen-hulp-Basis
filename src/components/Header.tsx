import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import type { ViewState } from '../types/app';

interface HeaderProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
  onStartRecommended: () => void;
}

export function Header({
  currentView,
  onNavigate,
  onStartRecommended,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: Array<{ label: string; view: ViewState; active: boolean }> = [
    {
      label: 'Startscherm',
      view: { type: 'home' },
      active: currentView.type === 'home',
    },
    {
      label: 'Oefenplan',
      view: { type: 'studyplan' },
      active: currentView.type === 'studyplan',
    },
    {
      label: 'Starttest',
      view: { type: 'starttest' },
      active: currentView.type === 'starttest',
    },
    {
      label: 'Oefentoets',
      view: { type: 'examentraining' },
      active: currentView.type === 'examentraining',
    },
  ];

  const handleNavClick = (view: ViewState) => {
    setMobileMenuOpen(false);
    onNavigate(view);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick({ type: 'home' })}
          className="text-left text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-blue-700 transition-colors cursor-pointer"
        >
          TaalSterk
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Hoofdnavigatie"
          className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600"
        >
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavClick(item.view)}
              className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                item.active
                  ? 'text-blue-700'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              aria-current={item.active ? 'page' : undefined}
            >
              {item.label}
              {item.active && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-blue-700"
                />
              )}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 Primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onStartRecommended();
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[42px]"
          >
            Start met oefenen
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 min-h-[44px] min-w-[44px] cursor-pointer"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Menu sluiten' : 'Menu openen'}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          <nav aria-label="Mobiele navigatie" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item.view)}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-base font-semibold min-h-[44px] cursor-pointer ${
                  item.active
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span>{item.label}</span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onStartRecommended();
              }}
              className="mt-2 flex w-full items-center justify-center rounded-lg bg-blue-700 px-4 py-3 text-base font-semibold text-white hover:bg-blue-800 min-h-[44px] cursor-pointer"
            >
              Start met oefenen
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
