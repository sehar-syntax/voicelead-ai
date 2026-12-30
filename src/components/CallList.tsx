import { Clock } from 'lucide-react';
import { formatDuration, scoreTier } from '../lib/format';
import type { CallRecord, Sentiment } from '../types';

const SENTIMENT_STYLE: Record<Sentiment, string> = {
  Positive: 'text-good bg-emerald-500/10',
  Urgent: 'text-bad bg-rose-500/10',
  Inquiry: 'text-accent bg-indigo-500/10',
};

const TIER_STYLE = {
  Hot: 'text-good border-emerald-500/40',
  Warm: 'text-warn border-amber-500/40',
  Low: 'text-muted border-line',
} as const;

interface CallListProps {
  calls: CallRecord[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export default function CallList({ calls, selectedId, onSelect }: CallListProps) {
  return (
    <section className="card flex flex-col overflow-hidden" aria-label="Recent AI calls">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <h2 className="text-sm font-semibold">Recent AI Calls</h2>
        <span className="text-xs tabular-nums text-muted">{calls.length} records</span>
      </div>
      <ul className="max-h-[420px] overflow-y-auto lg:max-h-[860px]">
        {calls.map((call) => {
          const tier = scoreTier(call.score);
          const selected = call.id === selectedId;
          return (
            <li key={call.id} className="border-b border-line last:border-0">
              <button
                type="button"
                onClick={() => onSelect(call.id)}
                aria-pressed={selected}
                className={`w-full border-l-2 px-4 py-3 text-left transition-colors ${
                  selected ? 'border-l-indigo-500 bg-indigo-500/10' : 'border-l-transparent hover:bg-soft'
                }`}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="truncate text-sm font-semibold">
                    {call.name}
                    {call.isNew && (
                      <span className="ml-2 rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-bold text-good">NEW</span>
                    )}
                  </span>
                  <span className={`shrink-0 rounded-full border px-2 py-0.5 text-xs font-medium tabular-nums ${TIER_STYLE[tier]}`}>
                    {call.score}/100 {tier}
                  </span>
                </span>
                <span className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                  <span className="tabular-nums">{call.phone}</span>
                  <span className="flex items-center gap-1 tabular-nums">
                    <Clock className="size-3" aria-hidden />
                    {formatDuration(call.duration)}
                  </span>
                  <span className={`rounded-md px-1.5 py-0.5 font-medium ${SENTIMENT_STYLE[call.sentiment]}`}>{call.sentiment}</span>
                  <span className="ml-auto">{call.receivedAt}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
