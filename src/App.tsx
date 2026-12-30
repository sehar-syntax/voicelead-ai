import { Check } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import CallList from './components/CallList';
import Footer from './components/Footer';
import Header from './components/Header';
import Inspector from './components/Inspector';
import KpiCards from './components/KpiCards';
import LiveCall, { SIMULATION_MS } from './components/LiveCall';
import PromptTester from './components/PromptTester';
import RoiCalculator from './components/RoiCalculator';
import { BUSINESSES } from './data/businesses';
import type { Business, CallRecord } from './types';

interface Simulation {
  businessId: string;
  lead: CallRecord;
  startedAt: number;
}

const addLead = (business: Business, lead: CallRecord): Business => ({
  ...business,
  stats: {
    ...business.stats,
    calls: business.stats.calls + 1,
    hotLeads: business.stats.hotLeads + 1,
    booked: business.stats.booked + 1,
  },
  calls: [lead, ...business.calls],
});

export default function App() {
  const [businesses, setBusinesses] = useState(BUSINESSES);
  const [activeId, setActiveId] = useState(BUSINESSES[0].id);
  const [selected, setSelected] = useState<Record<string, string>>({});
  const [light, setLight] = useState(false);
  const [toast, setToast] = useState<{ message: string } | null>(null);
  const [simulation, setSimulation] = useState<Simulation | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [simulationCount, setSimulationCount] = useState(0);

  const business = businesses.find((b) => b.id === activeId) ?? businesses[0];
  const call = business.calls.find((c) => c.id === selected[business.id]) ?? business.calls[0];

  const showToast = useCallback((message: string) => setToast({ message }), []);

  useEffect(() => {
    document.documentElement.classList.toggle('light', light);
  }, [light]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    if (!simulation) return;
    const { businessId, lead, startedAt } = simulation;

    const ticker = window.setInterval(() => setElapsed(Date.now() - startedAt), 50);
    const finish = window.setTimeout(() => {
      setBusinesses((list) => list.map((b) => (b.id === businessId ? addLead(b, lead) : b)));
      setSelected((map) => ({ ...map, [businessId]: lead.id }));
      setSimulation(null);
      const name = BUSINESSES.find((b) => b.id === businessId)?.name;
      showToast(`New hot lead for ${name}: ${lead.name}`);
    }, SIMULATION_MS);

    return () => {
      window.clearInterval(ticker);
      window.clearTimeout(finish);
    };
  }, [simulation, showToast]);

  const simulate = () => {
    if (simulation) return;
    const template = business.queue[simulationCount % business.queue.length];
    const lead = { ...template, id: `${template.id}-${simulationCount}`, isNew: true };
    setSimulationCount((n) => n + 1);
    setElapsed(0);
    setSimulation({ businessId: business.id, lead, startedAt: Date.now() });
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        businesses={businesses}
        activeId={business.id}
        onSelect={setActiveId}
        light={light}
        onToggleTheme={() => setLight((v) => !v)}
        simulating={simulation !== null}
        onSimulate={simulate}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 space-y-4 px-4 py-6 sm:px-6">
        <div>
          <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">{business.name}</h1>
          <p className="text-sm text-muted">{business.city} • Inbound call and lead qualification overview • Demo data</p>
        </div>

        <KpiCards stats={business.stats} />

        <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <CallList
            calls={business.calls}
            selectedId={call.id}
            onSelect={(id) => setSelected((map) => ({ ...map, [business.id]: id }))}
          />
          <Inspector key={call.id} call={call} business={business.name} onToast={showToast} />
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <RoiCalculator onToast={showToast} />
          <PromptTester />
        </div>
      </main>

      <Footer />

      {simulation && (
        <LiveCall
          lead={simulation.lead}
          business={businesses.find((b) => b.id === simulation.businessId)?.name ?? ''}
          elapsed={elapsed}
        />
      )}

      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-4 top-20 z-50 flex justify-center">
        {toast && (
          <p className="flex items-center gap-2 rounded-full border border-line bg-panel px-4 py-2 text-sm font-medium shadow-xl">
            <Check className="size-4 text-good" /> {toast.message}
          </p>
        )}
      </div>
    </div>
  );
}
