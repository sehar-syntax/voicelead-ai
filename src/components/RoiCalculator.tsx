import { Calculator, Copy } from 'lucide-react';
import { useState } from 'react';
import { copyText } from '../lib/clipboard';
import { formatMoney, formatNumber } from '../lib/format';

// Planning assumptions. Adjust these to match your own offer and client data.
const RECOVERY_RATE = 0.25;
const MONTHLY_SERVICE_FEE = 497;
const WEEKS_PER_MONTH = 52 / 12;

interface SliderProps {
  id: string;
  label: string;
  display: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (value: number) => void;
}

function Slider({ id, label, display, min, max, step, value, onChange }: SliderProps) {
  return (
    <div>
      <div className="flex justify-between gap-2 text-sm">
        <label htmlFor={id} className="font-medium">
          {label}
        </label>
        <output htmlFor={id} className="font-semibold tabular-nums text-accent">
          {display}
        </output>
      </div>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="mt-3 w-full" />
      <div className="flex justify-between text-xs tabular-nums text-muted">
        <span>{formatNumber(min)}</span>
        <span>{formatNumber(max)}</span>
      </div>
    </div>
  );
}

export default function RoiCalculator({ onToast }: { onToast: (message: string) => void }) {
  const [missed, setMissed] = useState(40);
  const [value, setValue] = useState(850);

  const monthly = missed * WEEKS_PER_MONTH * RECOVERY_RATE * value;
  const annual = monthly * 12;
  const multiplier = annual / (MONTHLY_SERVICE_FEE * 12);
  const assumptions = `Assumes ${RECOVERY_RATE * 100}% of missed callers become paying clients and a ${formatMoney(MONTHLY_SERVICE_FEE)}/month service fee.`;

  const copyProposal = async () => {
    const summary = [
      'VoiceLead AI: Missed-Call Revenue Estimate',
      `Missed calls per week: ${missed}`,
      `Average client value: ${formatMoney(value)}`,
      `Estimated monthly recovered revenue: ${formatMoney(monthly)}`,
      `Estimated annual recovered revenue: ${formatMoney(annual)}`,
      `Annual ROI multiplier: ${multiplier.toFixed(1)}x`,
      assumptions,
      'This is an estimate, not a guarantee of results.',
    ].join('\n');
    const ok = await copyText(summary);
    onToast(ok ? 'Proposal summary copied' : 'Copy failed. Please try again.');
  };

  return (
    <section className="card p-4 sm:p-5" aria-label="Missed-call revenue calculator">
      <h2 className="flex items-center gap-2 text-sm font-semibold">
        <Calculator className="size-4 text-accent" /> Missed-Call Revenue Calculator
      </h2>
      <div className="mt-5 space-y-6">
        <Slider id="missed" label="Missed Calls Per Week" display={formatNumber(missed)} min={10} max={200} step={1} value={missed} onChange={setMissed} />
        <Slider id="value" label="Average Client Value ($)" display={formatMoney(value)} min={100} max={5000} step={50} value={value} onChange={setValue} />
      </div>
      <div className="mt-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs text-muted">Monthly Recovered Revenue</p>
            <p className="text-3xl font-semibold tabular-nums text-good">{formatMoney(monthly)}</p>
          </div>
          <div>
            <p className="text-xs text-muted">Annual ROI Multiplier</p>
            <p className="text-2xl font-semibold tabular-nums">{multiplier.toFixed(1)}x</p>
          </div>
        </div>
        <p className="mt-3 text-xs text-muted">{assumptions}</p>
      </div>
      <button type="button" className="btn-primary mt-4 w-full" onClick={copyProposal}>
        <Copy className="size-4" /> Copy Proposal Summary
      </button>
    </section>
  );
}
