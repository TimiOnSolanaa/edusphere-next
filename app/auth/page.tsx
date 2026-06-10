import Link from 'next/link';
import { Brain } from 'lucide-react';

export default function AuthPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ background: '#0f0f13' }}>
      <div className="w-full max-w-sm">
        <div className="flex items-center gap-3 justify-center mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#4F46E5] to-[#3B82F6] flex items-center justify-center">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold gradient-text">EduSphere</span>
        </div>
        <div className="card space-y-4">
          <h1 className="text-2xl font-extrabold text-center mb-2">Sign in</h1>
          <input type="email" placeholder="Email address" className="input" />
          <input type="password" placeholder="Password" className="input" />
          <Link href="/dashboard">
            <button className="btn-gradient w-full py-3 mt-2">Sign in</button>
          </Link>
          <p className="text-center text-sm text-white/40">
            Don't have an account? <Link href="/dashboard" className="text-primary hover:underline">Sign up free</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
