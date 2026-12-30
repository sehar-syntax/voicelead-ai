import { AudioLines, ChevronDown, Loader2, Moon, PhoneIncoming, Sun } from 'lucide-react';
import type { Business } from '../types';

interface HeaderProps {
  businesses: Business[];
  activeId: string;
  onSelect: (id: string) => void;
  light: boolean;
  onToggleTheme: () => void;
  simulating: boolean;
  onSimulate: () => void;
}

export default function Header({ businesses, activeId, onSelect, light, onToggleTheme, simulating, onSimulate }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6">
        <div className="mr-auto flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-xl bg-indigo-500 text-white">
            <AudioLines className="size-5" aria-hidden />
          </span>
          <div>
            <p className="text-base font-bold tracking-tight">VoiceLead AI</p>
            <p className="flex items-center gap-1.5 text-xs text-good">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              AI Receptionist Active • 24/7
            </p>
          </div>
        </div>

        <button
          type="button"
          className="btn-ghost order-2 size-10 lg:order-3"
          onClick={onToggleTheme}
          aria-label={light ? 'Switch to dark theme' : 'Switch to light theme'}
        >
          {light ? <Moon className="size-4" /> : <Sun className="size-4" />}
        </button>

        <label className="relative order-3 w-full sm:flex-1 lg:order-1 lg:w-72 lg:flex-none">
          <span className="sr-only">Business workspace</span>
          <select
            value={activeId}
            onChange={(e) => onSelect(e.target.value)}
            className="w-full appearance-none rounded-lg border border-line bg-panel py-2 pl-3 pr-9 text-sm font-medium"
          >
            {businesses.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name} ({b.city})
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
        </label>

        <button
          type="button"
          className="btn-primary order-4 w-full sm:w-auto lg:order-2"
          onClick={onSimulate}
          disabled={simulating}
        >
          {simulating ? <Loader2 className="size-4 animate-spin" /> : <PhoneIncoming className="size-4" />}
          {simulating ? 'Call in progress' : 'Simulate Incoming Call'}
        </button>
      </div>
    </header>
  );
}
