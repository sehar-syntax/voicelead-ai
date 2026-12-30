import { CalendarCheck, DollarSign, Flame, PhoneCall } from 'lucide-react';
import { formatMoney, formatNumber } from '../lib/format';
import type { Stats } from '../types';

export default function KpiCards({ stats }: { stats: Stats }) {
  const conversion = ((stats.hotLeads / stats.calls) * 100).toFixed(1);
  const cards = [
    { label: 'Total AI Calls Handled', value: formatNumber(stats.calls), note: `+${stats.callsTrend}% vs last week`, icon: PhoneCall, tone: 'text-accent' },
    { label: 'Qualified Hot Leads', value: formatNumber(stats.hotLeads), note: `${conversion}% conversion`, icon: Flame, tone: 'text-warn' },
    { label: 'Appointments Auto-Booked', value: formatNumber(stats.booked), note: 'Zero human hold time', icon: CalendarCheck, tone: 'text-good' },
    { label: 'Estimated Pipeline Revenue', value: formatMoney(stats.booked * stats.avgTicket), note: `Based on ${formatMoney(stats.avgTicket)} avg ticket`, icon: DollarSign, tone: 'text-good' },
  ];

  return (
    <section aria-label="Key metrics" className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-4">
      {cards.map(({ label, value, note, icon: Icon, tone }) => (
        <article key={label} className="card p-4">
          <div className="flex items-start justify-between gap-2">
            <h2 className="text-xs font-medium text-muted">{label}</h2>
            <Icon className={`size-4 shrink-0 ${tone}`} aria-hidden />
          </div>
          <p className="mt-2 text-2xl font-semibold tabular-nums tracking-tight sm:text-3xl">{value}</p>
          <p className={`mt-1 text-xs tabular-nums ${tone}`}>{note}</p>
        </article>
      ))}
    </section>
  );
}
