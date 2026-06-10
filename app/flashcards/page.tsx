'use client';
import { useState } from 'react';
import { Sparkles, ChevronLeft, ChevronRight, Check, X, RotateCw, Plus } from 'lucide-react';
import { askAI } from '@/lib/utils';

interface Flashcard { front: string; back: string; category: string; }

const SYSTEM = `You are an expert educator. Generate flashcards as a JSON array.
Each object: { "front": "question or term", "back": "answer or definition", "category": "topic" }
Return ONLY valid JSON array — no markdown, no code fences, no explanation.`;

export default function FlashcardsPage() {
  const [phase, setPhase] = useState<'setup' | 'study'>('setup');
  const [topic, setTopic] = useState('');
  const [count, setCount] = useState(8);
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [mastered, setMastered] = useState<Record<number, boolean>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const generate = async () => {
    if (!topic.trim()) return;
    setLoading(true); setError('');
    try {
      const raw = await askAI([{ role: 'user', content: `Generate exactly ${count} flashcards about: ${topic}` }], SYSTEM);
      const parsed = JSON.parse(raw.replace(/```json|```/g, '').trim());
      setCards(parsed); setIndex(0); setFlipped(false); setMastered({}); setPhase('study');
    } catch { setError('Could not generate flashcards. Please try again.'); }
    setLoading(false);
  };

  const cur = cards[index];
  const masteredCount = Object.values(mastered).filter(Boolean).length;

  if (phase === 'setup') return (
    <div className="py-8 max-w-xl">
      <h1 className="text-3xl font-extrabold mb-1">Flashcards</h1>
      <p className="text-white/40 mb-8">AI generates custom cards on any topic instantly</p>

      <div className="card space-y-5">
        <div>
          <label className="block text-sm font-semibold text-white/60 mb-2 uppercase tracking-wider">Topic</label>
          <input value={topic} onChange={e => setTopic(e.target.value)} onKeyDown={e => e.key === 'Enter' && generate()}
            placeholder="e.g. Cell Biology, French Revolution, Algebra…" className="input" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-white/60 mb-2 uppercase tracking-wider">Number of cards: {count}</label>
          <input type="range" min={4} max={20} value={count} onChange={e => setCount(Number(e.target.value))} className="w-full accent-primary" />
        </div>
        {error && <p className="text-red-400 text-sm">{error}</p>}
        <button onClick={generate} disabled={!topic.trim() || loading} className="btn-gradient w-full py-3 flex items-center justify-center gap-2">
          <Sparkles className="w-4 h-4" />
          {loading ? 'Generating…' : 'Generate Flashcards'}
        </button>
      </div>
    </div>
  );

  return (
    <div className="py-8 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-extrabold">Flashcards</h1>
          <p className="text-sm text-white/40">{topic}</p>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-[#10B981] font-semibold">✓ {masteredCount} mastered</span>
          <button onClick={() => setPhase('setup')} className="btn-outline text-sm py-1.5 px-3 flex items-center gap-1">
            <Plus className="w-3.5 h-3.5" /> New set
          </button>
        </div>
      </div>

      {/* Progress */}
      <div className="flex items-center gap-3 mb-6">
        <span className="text-sm text-white/40">{index + 1} / {cards.length}</span>
        <div className="flex-1 h-1.5 bg-white/[0.07] rounded-full overflow-hidden">
          <div className="h-full bg-primary rounded-full transition-all duration-300" style={{ width: `${((index+1)/cards.length)*100}%` }} />
        </div>
      </div>

      {/* Card */}
      <div onClick={() => setFlipped(!flipped)} className="cursor-pointer mb-5 rounded-2xl p-10 min-h-[240px] flex flex-col items-center justify-center text-center transition-all duration-300 select-none"
        style={{ background: flipped ? 'linear-gradient(135deg, #4F46E5, #3B82F6)' : '#1e1e2a', border: `1.5px solid ${flipped ? '#4F46E5' : 'rgba(255,255,255,0.07)'}` }}>
        <div className="text-xs font-bold uppercase tracking-widest mb-4 opacity-60">
          {flipped ? 'Answer' : 'Question'} · {cur?.category}
        </div>
        <div className="text-xl font-bold leading-relaxed">{flipped ? cur?.back : cur?.front}</div>
        <div className="text-xs mt-5 opacity-40">{flipped ? 'Tap to see question' : 'Tap to reveal answer'}</div>
      </div>

      {/* Controls */}
      <div className="flex gap-3 mb-4">
        <button onClick={() => { setFlipped(false); setIndex(Math.max(0, index-1)); }} disabled={index === 0}
          className="btn-outline w-12 h-12 p-0 flex items-center justify-center rounded-xl">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button onClick={() => setFlipped(!flipped)} className="btn-outline flex-1 flex items-center justify-center gap-2">
          <RotateCw className="w-4 h-4" /> Flip
        </button>
        <button onClick={() => { setFlipped(false); setIndex(Math.min(cards.length-1, index+1)); }} disabled={index === cards.length-1}
          className="btn-outline w-12 h-12 p-0 flex items-center justify-center rounded-xl">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {isFlipped && (
        <div className="flex gap-3">
          <button onClick={() => { setMastered(m => ({...m,[index]:false})); setFlipped(false); setIndex(Math.min(cards.length-1,index+1)); }}
            className="flex-1 py-3 rounded-xl border-2 border-red-500/40 text-red-400 hover:bg-red-500/10 font-semibold flex items-center justify-center gap-2 transition-all">
            <X className="w-5 h-5" /> Still Learning
          </button>
          <button onClick={() => { setMastered(m => ({...m,[index]:true})); setFlipped(false); setIndex(Math.min(cards.length-1,index+1)); }}
            className="flex-1 py-3 rounded-xl border-2 border-[#10B981]/40 text-[#10B981] hover:bg-[#10B981]/10 font-semibold flex items-center justify-center gap-2 transition-all">
            <Check className="w-5 h-5" /> Mastered
          </button>
        </div>
      )}
    </div>
  );
}
