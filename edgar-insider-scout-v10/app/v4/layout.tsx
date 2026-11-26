import '../globals.css';
import '../v4.css';
import { Inter, Outfit } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });

export const metadata = {
  title: 'EDGAR Insider Scout V4 | Forensic Intelligence',
  description: 'Premium Forensic Intelligence Dashboard for SEC Filings',
};

import CommandBarV4 from '@/components/v4/CommandBar';
import MobileNavV4 from '@/components/v4/MobileNav';

export default function V4Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${inter.variable} ${outfit.variable} bg-[#0a0c10] text-white selection:bg-cyan-500/30 min-h-screen`}>
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full" />
      </div>
      
      <main className="relative z-10 min-h-screen pb-32 md:pb-12">
        {children}
      </main>

      <CommandBarV4 />
      <MobileNavV4 />
    </div>
  );
}
