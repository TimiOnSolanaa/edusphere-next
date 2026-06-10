'use client';
import { useState } from 'react';
import { Sparkles, CheckCircle, XCircle, Trophy } from 'lucide-react';
import { askAI } from '@/lib/utils';

interface Question { question: string; options: string[]; correct: number; explanation: string; userAnswer?: number; }

const SYSTEM = `You are an expert educator. Return ONLY a valid JSON array of questions.
Each: {"question":"...","options":["A","B","C","D"],"correct":0,"explanation":"brief explanation"}
where "correct" is the 0-based index. No markdown, no fences, no explanation outside JSON.`;

export default function QuizPage() {
  const [phase, setPhase] = useState<'setup'|'quiz'|'results'>('setup');
  const [topic, setTopic] = useState('');
  const [count, setCount] = useState(5);
  const [diff, setDiff] = useState('medium');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [current, setCurrent] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const generate = async () => {
    if (!topic.trim()) return;
    setLoading(true); setError('');
    try {
      const raw = await askAI([{ role: 'user', content: `Create a ${diff} difficulty quiz with exactly ${count} questions about: ${topic}` }], SYSTEM);
      const parsed = JSON.parse(raw.replace(/```json|```/g, '').trim());
      setQuestions(parsed.map((q: Question) => ({ ...q, userAnswer: undefined })));
      setCurrent(0); setPhase('quiz');
    } catch { setError('Could not generate quiz. Please try again.'); }
    setLoading(false);
  };

  if (phase === 'setup') return (
    <div className="py-8 max-w-xl">
      <h1 className="text-3xl font-extrabold mb-1">Quiz Generator</h1>
      <p className="text-white/40 mb-8">AI creates a custom quiz on any topic in seconds</p>
      <div className="card space-y-5">
        <div>
          <label className="block text-sm font-semibold text-white/60 mb-2 uppercase tracking-wider">Topic</label>
          <input value={topic} onChange={e => setTopic(e.target.value)} onKeyDown={e => e.key === 'Enter' && generate()}
            placeholder="e.g. World War II, Calculus, Cell Biology…" className="input" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-white/60 mb-2 uppercase tracking-wider">Questions: {count}</label>
          <input type="range" min={3} max={15} value={count} onChange={e => setCount(Number(e.target.value))} className="w-full accent-primary" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-white/60 mb-3 uppercase tracking-wider">Difficulty</label>
          <div className="flex gap-2">
            {['easy','medium','hard'].map(d => (
              <button key={d} onClick={() => setDiff(d)}
                className={`flex-1 py-2.5 rounded-xl border-2 text-sm font-semibold capitalize transition-all ${
                  diff === d ? 'border-primary bg-primary/20 text-primary' : 'border-white/[0.08] text-white/50 hover:border-white/20'}`}>
                {d}
              </button>
            ))}
          </div>
        </div>
        {error && <p className="text-red-400 text-sm">{error}</p>}
        <button onClick={generate} disabled={!topic.trim() || loading} className="btn-gradient w-full py-3 flex items-center justify-center gap-2">
          <Sparkles className="w-4 h-4" />
          {loading ? 'Generating…' : 'Generate Quiz'}
        </button>
      </div>
    </div>
  );

  if (phase === 'results') {
    const score = questions.filter((q,i) => q.userAnswer === q.correct).length;
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="py-8 max-w-2xl mx-auto space-y-6">
        <div className="rounded-2xl p-10 text-center" style={{ background: 'linear-gradient(135deg, #4F46E5, #3B82F6)' }}>
          <Trophy className="w-14 h-14 mx-auto mb-4 text-white/80" />
          <div className="text-6xl font-extrabold mb-2">{pct}%</div>
          <div className="text-lg font-semibold text-white/80">{pct>=80?'Excellent! 🎉':pct>=60?'Good job! 👍':'Keep studying! 📚'}</div>
          <div className="text-white/60 mt-1">{score} of {questions.length} correct</div>
        </div>

        <div className="space-y-3">
          {questions.map((q, i) => {
            const ok = q.userAnswer === q.correct;
            return (
              <div key={i} className="card" style={{ borderColor: ok ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)' }}>
                <div className="flex gap-3 mb-3">
                  {ok ? <CheckCircle className="w-5 h-5 text-[#10B981] flex-shrink-0 mt-0.5" /> : <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />}
                  <div className="font-semibold text-sm">{q.question}</div>
                </div>
                <div className="pl-8 space-y-1 text-sm text-white/60">
                  <div>Correct: <span className="text-[#10B981] font-semibold">{q.options[q.correct]}</span></div>
                  {!ok && <div>Your answer: <span className="text-red-400 font-semibold">{q.options[q.userAnswer!] ?? '—'}</span></div>}
                  {q.explanation && <div className="mt-2 italic text-white/40">{q.explanation}</div>}
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex gap-3">
          <button onClick={() => setPhase('setup')} className="btn-outline flex-1 py-3">New Quiz</button>
          <button onClick={() => { setQuestions(qs => qs.map(q => ({...q,userAnswer:undefined}))); setCurrent(0); setPhase('quiz'); }} className="btn-gradient flex-1 py-3">Retry</button>
        </div>
      </div>
    );
  }

  const q = questions[current];
  const answered = q?.userAnswer !== undefined;
  const progress = ((current) / questions.length) * 100;

  return (
    <div className="py-8 max-w-2xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold">Question {current+1} <span className="text-white/30 font-normal">/ {questions.length}</span></h1>
        <button onClick={() => setPhase('setup')} className="btn-outline text-sm py-1.5 px-3">← New quiz</button>
      </div>

      <div className="h-1.5 bg-white/[0.07] rounded-full overflow-hidden">
        <div className="h-full bg-primary rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
      </div>

      <div className="card">
        <h2 className="text-xl font-bold mb-6 leading-snug">{q?.question}</h2>
        <div className="space-y-3">
          {q?.options.map((opt, i) => {
            let cls = 'border-white/[0.08] text-white/70 hover:border-white/20';
            if (answered) {
              if (i === q.correct) cls = 'border-[#10B981]/50 bg-[#10B981]/10 text-[#10B981]';
              else if (i === q.userAnswer) cls = 'border-red-500/50 bg-red-500/10 text-red-400';
            } else if (q.userAnswer === i) cls = 'border-primary bg-primary/20 text-primary';
            return (
              <button key={i} onClick={() => !answered && setQuestions(qs => qs.map((item,idx) => idx===current ? {...item,userAnswer:i} : item))}
                className={`w-full px-4 py-3.5 rounded-xl border-2 text-left text-sm font-medium transition-all ${cls}`}>
                <span className="font-bold mr-3">{['A','B','C','D'][i]}.</span>{opt}
                {answered && i === q.correct && ' ✓'}
              </button>
            );
          })}
        </div>
        {answered && q?.explanation && (
          <div className="mt-4 p-4 rounded-xl bg-primary/10 border border-primary/20 text-sm text-primary/80">
            💡 {q.explanation}
          </div>
        )}
      </div>

      <button onClick={() => { if (current < questions.length-1) setCurrent(c=>c+1); else setPhase('results'); }}
        disabled={!answered} className="btn-gradient w-full py-3.5 text-base font-bold">
        {current === questions.length-1 ? 'Finish Quiz →' : 'Next Question →'}
      </button>
    </div>
  );
}
