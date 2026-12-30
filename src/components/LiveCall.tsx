import { PhoneIncoming } from 'lucide-react';
import type { CallRecord } from '../types';

export const SIMULATION_MS = 4000;

interface LiveCallProps {
  lead: CallRecord;
  business: string;
  /** Milliseconds since the call started ringing. */
  elapsed: number;
}

export default function LiveCall({ lead, business, elapsed }: LiveCallProps) {
  const stage = elapsed < 1000 ? 'Ringing' : elapsed < 2200 ? 'Ava is greeting the caller' : elapsed < 3200 ? 'Qualifying the lead' : 'Booking the appointment';

  // Type the caller's first sentence between 1.2s and 3.2s.
  const sentence = lead.transcript[1]?.text ?? '';
  const typed = sentence.slice(0, Math.max(0, Math.round(((elapsed - 1200) / 2000) * sentence.length)));

  return (
    <div className="fixed inset-x-4 bottom-4 z-40 rounded-2xl border border-emerald-500/40 bg-panel p-4 shadow-2xl sm:left-auto sm:w-96">
      <div className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 animate-pulse place-items-center rounded-full bg-emerald-500/20 text-good">
          <PhoneIncoming className="size-5" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{elapsed < 1000 ? 'Incoming call' : lead.name}</p>
          <p className="truncate text-xs tabular-nums text-muted">
            {lead.phone} • {business}
          </p>
        </div>
      </div>
      <p className="mt-3 text-xs font-medium text-good" role="status">
        {stage}
      </p>
      <p className="mt-1 min-h-10 text-sm text-muted">{typed}</p>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-soft">
        <div className="h-full bg-emerald-500" style={{ width: `${Math.min(100, (elapsed / SIMULATION_MS) * 100)}%` }} />
      </div>
    </div>
  );
}
