import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-8 px-4 bg-gradient-to-t from-[#0F172A] to-[#1E293B] border-t border-[#22D3EE]/20">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-[#94A3B8] flex items-center gap-2">
            <span>© 2026 Prakash. Built with</span>
            <Heart className="w-4 h-4 text-[#EC4899] fill-[#EC4899]" />
            <span>and Laravel expertise</span>
          </div>

          <div className="text-[#94A3B8] text-sm">
            <span className="text-[#22D3EE]">&lt;/&gt;</span> Crafted with React + Tailwind CSS
          </div>
        </div>

        <div className="mt-6 text-center text-[#94A3B8] text-sm">
          <p>Clean Code • Scalable Architecture • Performance Optimization</p>
        </div>
      </div>
    </footer>
  );
}
