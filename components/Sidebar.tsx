'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Brain, Home, MessageSquare, BookOpen, CreditCard, Calendar, Library, BarChart3, Crown, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const nav = [
  { name: 'Dashboard', href: '/dashboard', icon: Home },
  { name: 'AI Tutor', href: '/ai-tutor', icon: MessageSquare },
  { name: 'Flashcards', href: '/flashcards', icon: CreditCard },
  { name: 'Quiz', href: '/quiz', icon: BookOpen },
  { name: 'Planner', href: '/planner', icon: Calendar },
  { name: 'Library', href: '/library', icon: Library },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'Premium', href: '/premium', icon: Crown },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const NavItems = () => (
    <>
      {nav.map((item) => {
        const active = pathname === item.href;
        return (
          <Link key={item.name} href={item.href} onClick={() => setOpen(false)}
            className={cn(
              'flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all',
              active
                ? 'bg-primary text-white shadow-lg shadow-primary/25'
                : 'text-white/50 hover:text-white hover:bg-white/[0.05]'
            )}>
            <item.icon className="w-4.5 h-4.5 w-[18px] h-[18px]" />
            {item.name}
            {item.name === 'Premium' && <Crown className="w-3.5 h-3.5 ml-auto text-amber-400" />}
          </Link>
        );
      })}
    </>
  );

  return (
    <>
      {/* Desktop */}
      <aside className="hidden lg:flex fixed inset-y-0 left-0 w-64 flex-col border-r border-white/[0.07] bg-[#0d0d11] px-5 py-6 z-30">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-[#3B82F6] flex items-center justify-center">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg gradient-text">EduSphere</span>
        </div>
        <nav className="flex-1 flex flex-col gap-1"><NavItems /></nav>
        <div className="pt-4 border-t border-white/[0.07] flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-[#3B82F6] flex items-center justify-center text-white text-xs font-bold">JS</div>
          <div>
            <div className="text-sm font-semibold">John Student</div>
            <div className="text-xs text-white/40">Free Plan</div>
          </div>
        </div>
      </aside>

      {/* Mobile header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-14 border-b border-white/[0.07] bg-[#0d0d11] flex items-center px-4 z-30">
        <button onClick={() => setOpen(true)} className="p-1.5 rounded-lg hover:bg-white/[0.05]">
          <Menu className="w-5 h-5" />
        </button>
        <span className="ml-3 font-bold gradient-text">EduSphere</span>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-72 bg-[#0d0d11] border-r border-white/[0.07] px-5 py-6 flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-[#3B82F6] flex items-center justify-center">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-lg gradient-text">EduSphere</span>
              </div>
              <button onClick={() => setOpen(false)} className="p-1.5 rounded-lg hover:bg-white/[0.05]">
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex flex-col gap-1"><NavItems /></nav>
          </div>
        </div>
      )}
    </>
  );
}
