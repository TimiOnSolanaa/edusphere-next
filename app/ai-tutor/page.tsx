'use client';
import { useState, useRef, useEffect } from 'react';
import { Send, Brain, BookOpen, Lightbulb, FileQuestion, Video, Sparkles, Save, Download, Share2 } from 'lucide-react';
import { askAI } from '@/lib/utils';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const SYSTEM = `You are EduSphere AI, a friendly and knowledgeable educational assistant. 
Help students understand topics clearly with structured explanations, examples, and encouragement.
Use numbered lists and clear headings when helpful. Never use markdown asterisks for bold — use plain text instead.`;

const SUGGESTED = [
  { icon: BookOpen, title: 'Explain a concept', prompt: 'Explain photosynthesis in simple terms', color: 'text-primary' },
  { icon: Lightbulb, title: 'Revision plan', prompt: 'Create a 2-week revision plan for a biology exam', color: 'text-[#10B981]' },
  { icon: FileQuestion, title: 'Practice questions', prompt: 'Give me 5 practice questions on Newton\'s Laws', color: 'text-[#F59E0B]' },
  { icon: Video, title: 'Summarise chapter', prompt: 'Summarise the key ideas in cellular respiration', color: 'text-[#8B5CF6]' },
];

export default function AITutorPage() {
  const [messages, setMessages] = useState<Message[]>([{
    id: '1', role: 'assistant',
    content: "Hello! I'm your AI study assistant. I can explain any topic, create revision plans, generate practice questions, and more. What would you like to learn today?",
    timestamp: new Date(),
  }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const send = async (text?: string) => {
    const msg = text || input.trim();
    if (!msg || loading) return;
    setInput('');

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: msg, timestamp: new Date() };
    setMessages(p => [...p, userMsg]);
    setLoading(true);

    try {
      const history = [...messages, userMsg].map(m => ({ role: m.role, content: m.content }));
      const reply = await askAI(history, SYSTEM);
      setMessages(p => [...p, { id: (Date.now()+1).toString(), role: 'assistant', content: reply, timestamp: new Date() }]);
    } catch {
      setMessages(p => [...p, { id: (Date.now()+1).toString(), role: 'assistant', content: 'Something went wrong. Please try again.', timestamp: new Date() }]);
    }
    setLoading(false);
  };

  const isWelcome = messages.length === 1;

  return (
    <div className="py-8 h-[calc(100vh-2rem)] flex flex-col gap-4">
      <div>
        <h1 className="text-3xl font-extrabold mb-1">AI Tutor</h1>
        <p className="text-white/40">Ask anything — powered by Llama 3.3 70B</p>
      </div>

      <div className="flex-1 flex flex-col rounded-2xl border border-white/[0.07] bg-[#16161e] overflow-hidden min-h-0">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {messages.map((m) => (
            <div key={m.id} className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : ''}`}>
              {m.role === 'assistant' && (
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-[#3B82F6] flex items-center justify-center flex-shrink-0">
                  <Brain className="w-4.5 h-4.5 w-[18px] h-[18px] text-white" />
                </div>
              )}
              <div className={`max-w-[78%] ${m.role === 'user' ? 'order-first' : ''}`}>
                {m.role === 'assistant' && (
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold">EduSphere AI</span>
                      <span className="text-xs text-white/30">{m.timestamp.toLocaleTimeString()}</span>
                    </div>
                    <div className="flex gap-1">
                      {[Save, Download, Share2].map((Icon, i) => (
                        <button key={i} className="w-7 h-7 rounded-lg hover:bg-white/[0.05] flex items-center justify-center transition-colors">
                          <Icon className="w-3.5 h-3.5 text-white/30" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                <div className={`rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                  m.role === 'user'
                    ? 'bg-primary text-white rounded-tr-sm'
                    : 'bg-white/[0.05] text-white/85 rounded-tl-sm'
                }`}>
                  {m.content}
                </div>
                {m.role === 'assistant' && messages.indexOf(m) > 0 && (
                  <div className="flex gap-2 mt-2">
                    {['Create Flashcards', 'Generate Quiz', 'Explain More'].map(label => (
                      <button key={label} onClick={() => send(label + ' about this topic')}
                        className="text-xs px-3 py-1.5 rounded-lg border border-white/[0.08] text-white/50 hover:text-white hover:border-white/20 transition-all">
                        {label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              {m.role === 'user' && (
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#10B981] to-[#059669] flex items-center justify-center flex-shrink-0 text-white text-xs font-bold">
                  JS
                </div>
              )}
            </div>
          ))}

          {isWelcome && (
            <div className="grid grid-cols-2 gap-3 mt-4">
              {SUGGESTED.map((s, i) => (
                <button key={i} onClick={() => send(s.prompt)}
                  className="card-hover text-left group p-4">
                  <s.icon className={`w-5 h-5 ${s.color} mb-2`} />
                  <div className="text-sm font-semibold mb-0.5">{s.title}</div>
                  <div className="text-xs text-white/40">{s.prompt}</div>
                </button>
              ))}
            </div>
          )}

          {loading && (
            <div className="flex gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-[#3B82F6] flex items-center justify-center flex-shrink-0">
                <Brain className="w-[18px] h-[18px] text-white" />
              </div>
              <div className="bg-white/[0.05] rounded-2xl rounded-tl-sm px-4 py-3 flex gap-1.5 items-center">
                {[0,150,300].map(d => (
                  <div key={d} className="w-2 h-2 rounded-full bg-white/30 animate-bounce" style={{ animationDelay: `${d}ms` }} />
                ))}
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="border-t border-white/[0.07] p-4 flex gap-3">
          <textarea value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }}
            placeholder="Ask me anything… (Enter to send)"
            rows={1} className="input flex-1 min-h-[44px] max-h-[150px] resize-none py-2.5" />
          <button onClick={() => send()} disabled={!input.trim() || loading} className="btn-gradient px-5 flex items-center gap-2">
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
