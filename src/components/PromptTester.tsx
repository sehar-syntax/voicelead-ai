import { Sparkles } from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import { generateScript } from '../lib/script';

const EXAMPLES = ['Real Estate Agency in Dubai', 'Law Firm in New York'];
const CHARS_PER_TICK = 4;

export default function PromptTester() {
  const [niche, setNiche] = useState('');
  // A new object on every submit restarts the stream, even for the same niche.
  const [script, setScript] = useState<{ text: string } | null>(null);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!script) return;
    setShown(0);
    const timer = window.setInterval(() => {
      setShown((n) => {
        if (n + CHARS_PER_TICK >= script.text.length) window.clearInterval(timer);
        return Math.min(script.text.length, n + CHARS_PER_TICK);
      });
    }, 20);
    return () => window.clearInterval(timer);
  }, [script]);

  const streaming = script !== null && shown < script.text.length;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!niche.trim()) return;
    setShown(0);
    setScript({ text: generateScript(niche) });
  };

  return (
    <section className="card flex flex-col p-4 sm:p-5" aria-label="AI receptionist prompt tester">
      <h2 className="flex items-center gap-2 text-sm font-semibold">
        <Sparkles className="size-4 text-accent" /> AI Receptionist Prompt Tester
      </h2>
      <form onSubmit={submit} className="mt-4 space-y-3">
        <label className="block">
          <span className="sr-only">Business niche</span>
          <input
            value={niche}
            onChange={(e) => setNiche(e.target.value)}
            maxLength={80}
            placeholder="e.g. Real Estate Agency in Dubai"
            className="w-full rounded-lg border border-line bg-panel px-3 py-2.5 text-sm placeholder:text-muted"
          />
        </label>
        <div className="flex flex-wrap gap-2">
          {EXAMPLES.map((example) => (
            <button key={example} type="button" className="btn-ghost" onClick={() => setNiche(example)}>
              {example}
            </button>
          ))}
        </div>
        <button type="submit" className="btn-primary w-full" disabled={!niche.trim()}>
          Generate AI Greeting & Qualification Flow
        </button>
      </form>
      <div className="mt-4 min-h-56 flex-1 whitespace-pre-wrap rounded-xl border border-line bg-panel p-4 text-sm leading-relaxed" aria-busy={streaming}>
        {script ? (
          <>
            {script.text.slice(0, shown)}
            {streaming && <span className="ml-0.5 inline-block h-4 w-1.5 animate-pulse bg-indigo-400 align-middle" />}
          </>
        ) : (
          <span className="text-muted">Your 3-step receptionist script will appear here.</span>
        )}
      </div>
    </section>
  );
}
