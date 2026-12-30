import { Bot, Copy, Pause, Play, User } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { copyText } from '../lib/clipboard';
import { formatDuration, formatMoney } from '../lib/format';
import type { CallRecord } from '../types';

const BARS = 56;
const TICK_MS = 100;
const SPEEDS = [1, 2, 4];

interface InspectorProps {
  call: CallRecord;
  business: string;
  onToast: (message: string) => void;
}

/** Mount with key={call.id} so playback resets when the selection changes. */
export default function Inspector({ call, business, onToast }: InspectorProps) {
  const [position, setPosition] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const scroller = useRef<HTMLOListElement>(null);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setPosition((p) => Math.min(call.duration, p + (TICK_MS / 1000) * speed));
    }, TICK_MS);
    return () => window.clearInterval(timer);
  }, [playing, speed, call.duration]);

  useEffect(() => {
    if (position >= call.duration) setPlaying(false);
  }, [position, call.duration]);

  const heights = useMemo(() => {
    const seed = [...call.id].reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
    return Array.from({ length: BARS }, (_, i) => 20 + Math.abs(Math.sin(i * 0.9 + seed) * Math.cos(i * 0.37 + seed)) * 80);
  }, [call.id]);

  const activeLine = call.transcript.reduce((active, line, i) => (line.at <= position ? i : active), 0);

  // Scroll only the transcript panel, never the whole page.
  useEffect(() => {
    const list = scroller.current;
    const item = list?.children[activeLine] as HTMLElement | undefined;
    if (!list || !item || !playing) return;
    list.scrollTo({ top: item.offsetTop - list.offsetTop - 40, behavior: 'smooth' });
  }, [activeLine, playing]);

  const togglePlay = () => {
    if (!playing && position >= call.duration) setPosition(0);
    setPlaying(!playing);
  };

  const crm = [
    { label: 'Caller Intent', value: call.intent },
    { label: 'Estimated Deal Value', value: formatMoney(call.dealValue) },
    { label: 'Urgency Level', value: call.urgency },
    { label: 'Booked Calendar Slot', value: call.slot ?? 'Not booked' },
  ];

  const copyCrm = async () => {
    const payload = {
      business,
      caller: { name: call.name, phone: call.phone },
      callDurationSeconds: call.duration,
      sentiment: call.sentiment,
      leadScore: call.score,
      intent: call.intent,
      estimatedDealValueUsd: call.dealValue,
      urgency: call.urgency,
      bookedSlot: call.slot,
    };
    const ok = await copyText(JSON.stringify(payload, null, 2));
    onToast(ok ? 'CRM JSON copied to clipboard' : 'Copy failed. Please try again.');
  };

  return (
    <section className="card flex min-w-0 flex-col" aria-label="Call transcript and CRM extraction">
      <div className="border-b border-line p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-sm font-semibold">{call.name}</h2>
          <p className="text-xs tabular-nums text-muted">{call.phone} • Simulated playback</p>
        </div>
        <div className="mt-3 flex items-center gap-3">
          <button type="button" onClick={togglePlay} className="btn-primary size-10 shrink-0 !rounded-full !p-0" aria-label={playing ? 'Pause' : 'Play'}>
            {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
          </button>
          <div className="relative flex h-10 min-w-0 flex-1 items-center gap-px rounded focus-within:ring-2 focus-within:ring-indigo-500">
            {heights.map((h, i) => (
              <span
                key={i}
                className={`flex-1 rounded-full ${i / BARS < position / call.duration ? 'bg-indigo-400' : 'bg-slate-500/30'}`}
                style={{ height: `${h}%` }}
              />
            ))}
            <input
              type="range"
              min={0}
              max={call.duration}
              step={1}
              value={Math.floor(position)}
              onChange={(e) => setPosition(Number(e.target.value))}
              aria-label="Seek through call"
              aria-valuetext={formatDuration(position)}
              className="absolute inset-0 w-full opacity-0"
            />
          </div>
          <button
            type="button"
            className="btn-ghost shrink-0 tabular-nums"
            onClick={() => setSpeed(SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length])}
            aria-label={`Playback speed ${speed}x`}
          >
            {speed}x
          </button>
        </div>
        <p className="mt-2 text-right text-xs tabular-nums text-muted">
          {formatDuration(position)} / {formatDuration(call.duration)}
        </p>
      </div>

      <ol ref={scroller} className="max-h-80 space-y-3 overflow-y-auto p-4">
        {call.transcript.map((line, i) => {
          const agent = line.speaker === 'agent';
          const active = i === activeLine && position > 0;
          return (
            <li key={line.at} className={`flex gap-2 ${agent ? '' : 'flex-row-reverse'}`}>
              <span className={`grid size-7 shrink-0 place-items-center rounded-full ${agent ? 'bg-indigo-500/20 text-accent' : 'bg-emerald-500/20 text-good'}`}>
                {agent ? <Bot className="size-3.5" /> : <User className="size-3.5" />}
              </span>
              <button
                type="button"
                onClick={() => setPosition(line.at)}
                className={`max-w-[82%] rounded-2xl border px-3 py-2 text-left text-sm ${agent ? 'bg-soft' : 'bg-emerald-500/10'} ${
                  active ? 'border-indigo-500' : 'border-line'
                }`}
              >
                <span className="mb-0.5 block text-[11px] tabular-nums text-muted">
                  {agent ? 'Ava (AI Agent)' : 'Caller'} • {formatDuration(line.at)}
                </span>
                {line.text}
              </button>
            </li>
          );
        })}
      </ol>

      <div className="mt-auto border-t border-line p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-semibold">CRM Extraction</h3>
          <button type="button" className="btn-ghost" onClick={copyCrm}>
            <Copy className="size-3.5" /> Copy CRM JSON
          </button>
        </div>
        <dl className="mt-3 grid gap-2 sm:grid-cols-2">
          {crm.map((field) => (
            <div key={field.label} className="rounded-xl border border-line bg-panel p-3">
              <dt className="text-[11px] uppercase tracking-wide text-muted">{field.label}</dt>
              <dd className="mt-1 text-sm font-medium tabular-nums">{field.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
