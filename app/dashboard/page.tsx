import Link from 'next/link';
import { Flame, Clock, Target, TrendingUp, Brain, MessageSquare, CreditCard, FileText, BarChart3, Sparkles, Calendar, Award } from 'lucide-react';

const quickActions = [
  { icon: MessageSquare, title: 'Ask AI Tutor', desc: 'Get instant help with any topic', color: 'from-[#4F46E5] to-[#3B82F6]', href: '/ai-tutor' },
  { icon: CreditCard, title: 'Flashcards', desc: 'Generate AI flashcards on any topic', color: 'from-[#10B981] to-[#059669]', href: '/flashcards' },
  { icon: FileText, title: 'Create Quiz', desc: 'Test your knowledge with AI quizzes', color: 'from-[#F59E0B] to-[#D97706]', href: '/quiz' },
  { icon: BarChart3, title: 'Analytics', desc: 'Track your learning progress', color: 'from-[#8B5CF6] to-[#7C3AED]', href: '/analytics' },
];

const stats = [
  { icon: Flame, label: 'Study Streak', value: '7 Days', color: '#F59E0B' },
  { icon: Clock, label: 'Hours This Week', value: '25.1', color: '#4F46E5' },
  { icon: Target, label: 'Weekly Goal', value: '83%', color: '#10B981' },
  { icon: TrendingUp, label: 'Avg. Quiz Score', value: '87%', color: '#8B5CF6' },
];

export default function Dashboard() {
  return (
    <div className="space-y-8 py-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-extrabold mb-1">Welcome back 👋</h1>
        <p className="text-white/40 text-lg">Here's your learning overview</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <div key={i} className="card-hover">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${s.color}22` }}>
                <s.icon className="w-5 h-5" style={{ color: s.color }} />
              </div>
            </div>
            <div className="text-2xl font-extrabold mb-0.5">{s.value}</div>
            <div className="text-xs text-white/40">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((a, i) => (
            <Link key={i} href={a.href}>
              <div className="card-hover cursor-pointer group h-full">
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${a.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <a.icon className="w-5 h-5 text-white" />
                </div>
                <div className="font-bold mb-1">{a.title}</div>
                <div className="text-sm text-white/40">{a.desc}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* CTA Banner */}
      <div className="rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6"
        style={{ background: 'linear-gradient(135deg, rgba(79,70,229,0.2), rgba(139,92,246,0.15))', border: '1px solid rgba(79,70,229,0.3)' }}>
        <div>
          <h3 className="text-2xl font-bold mb-1">Ready to keep learning?</h3>
          <p className="text-white/50">Keep your streak going and hit your goals!</p>
        </div>
        <Link href="/ai-tutor">
          <button className="btn-gradient flex items-center gap-2 whitespace-nowrap px-6 py-3 text-base">
            <Brain className="w-5 h-5" />
            Ask AI Tutor
          </button>
        </Link>
      </div>
    </div>
  );
}
