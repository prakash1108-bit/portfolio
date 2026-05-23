import { Heart, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative py-12 px-6 overflow-hidden bg-[#05010A]">
      {/* Top border glow */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#7B2EFF]/40 to-transparent"></div>
      
      {/* Subtle radial glow */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#7B2EFF]/[0.03] rounded-t-full blur-[80px]"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[#7B2EFF]/10">
          <div className="flex items-center gap-1 text-[#F5F3FF] font-mono text-sm tracking-wide">
            <span className="text-[#7B2EFF]">&lt;</span>
            <span className="font-semibold tracking-[0.05em]">Prakash</span>
            <span className="text-[#7B2EFF]">/&gt;</span>
          </div>

          <div className="flex items-center gap-6">
            <a href="#about" className="text-sm font-mono tracking-wider text-[#A59BB5] hover:text-[#C084FC] transition-colors">ABOUT</a>
            <a href="#skills" className="text-sm font-mono tracking-wider text-[#A59BB5] hover:text-[#C084FC] transition-colors">SKILLS</a>
            <a href="#projects" className="text-sm font-mono tracking-wider text-[#A59BB5] hover:text-[#C084FC] transition-colors">PROJECTS</a>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8">
          <div className="text-[#A59BB5] flex items-center gap-2 text-sm">
            <span>© 2026 Prakash. Built with</span>
            <Heart className="w-4 h-4 text-[#B026FF] fill-[#B026FF] animate-pulse" />
            <span>and Laravel expertise</span>
          </div>

          <div className="flex items-center gap-2 text-[#A59BB5] text-sm">
            <Sparkles className="w-4 h-4 text-[#7B2EFF]" />
            <span>Crafted with React + Tailwind CSS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
