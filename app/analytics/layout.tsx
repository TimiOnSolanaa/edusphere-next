import Sidebar from '@/components/Sidebar';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen" style={{ background: '#0f0f13' }}>
      <Sidebar />
      <main className="lg:pl-64 pt-0 lg:pt-0">
        <div className="pt-14 lg:pt-0 px-4 py-6 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
