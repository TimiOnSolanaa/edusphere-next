import Link from 'next/link';
import { Brain, Zap, Target, BookOpen, MessageSquare, BarChart3, ArrowRight, Sparkles } from 'lucide-react';

export default function Home() {
  const features = [
    { icon: MessageSquare, title: 'AI Tutor', desc: 'Get instant answers and explanations on any subject, 24/7.', color: 'from-[#4F46E5] to-[#3B82F6]' },
    { icon: BookOpen, title: 'Smart Flashcards', desc: 'AI generates custom flashcards from any topic in seconds.', color: 'from-[#10B981] to-[#059669]' },
    { icon: Target, title: 'Adaptive Quizzes', desc: 'Quizzes that adapt to your knowledge gaps automatically.', color: 'from-[#F59E0B] to-[#D97706]' },
    { icon: BarChart3, title: 'Progress Analytics', desc: 'Track your learning journey with detailed insights.', color: 'from-[#8B5CF6] to-[#7C3AED]' },
  ];

  return (
    <div className="min-h-screen" style={{ background: '#0f0f13' }}>
      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-white/[0.06]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#4F46E5] to-[#3B82F6] flex items-center justify-center">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-bold gradient-text">EduSphere</span>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/auth" className="btn-outline text-sm">Sign in</Link>
          <Link href="/dashboard" className="btn-gradient text-sm">Get Started</Link>
        </div>
      </nav>

      {/* Hero */}
      <div className="max-w-5xl mx-auto px-8 pt-24 pb-20 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-8">
          <Sparkles className="w-3.5 h-3.5" />
          Powered by Llama 3.3 70B
        </div>
        <h1 className="text-6xl font-extrabold leading-tight mb-6">
          Study smarter with{' '}
          <span className="gradient-text">AI-powered</span>
          <br />learning tools
        </h1>
        <p className="text-xl text-white/50 mb-10 max-w-2xl mx-auto leading-relaxed">
          Get instant explanations, generate flashcards, take adaptive quizzes, and track your progress — all in one place.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link href="/dashboard" className="btn-gradient flex items-center gap-2 text-base px-8 py-3">
            Start learning free
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link href="/ai-tutor" className="btn-outline flex items-center gap-2 text-base px-8 py-3">
            Try AI Tutor
          </Link>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-5xl mx-auto px-8 pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <div key={i} className="card-hover group">
              <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <f.icon className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-bold mb-2">{f.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="max-w-3xl mx-auto px-8 pb-24 text-center">
        <div className="card glow" style={{ background: 'linear-gradient(135deg, rgba(79,70,229,0.15), rgba(139,92,246,0.1))', borderColor: 'rgba(79,70,229,0.3)' }}>
          <Zap className="w-10 h-10 text-primary mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-3">Ready to level up your studies?</h2>
          <p className="text-white/50 mb-6">Join thousands of students studying smarter, not harder.</p>
          <Link href="/dashboard" className="btn-gradient inline-flex items-center gap-2 text-base px-8 py-3">
            Get started for free <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
