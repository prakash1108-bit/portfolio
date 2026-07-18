import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';

export default function Education() {
  return (
    <section id="education" className="py-20 px-4 bg-[#05010A]">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-[#7B2EFF] to-[#B026FF] bg-clip-text text-transparent">
            Education
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#7B2EFF] to-[#B026FF] mx-auto"></div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-[#0B0215] to-[#140028] p-6 md:p-8 rounded-xl border border-[#7B2EFF]/20 hover:border-[#7B2EFF]/50 transition-all duration-300 flex items-start gap-5"
        >
          <div className="flex-shrink-0 p-3 rounded-lg bg-gradient-to-br from-[#7B2EFF] to-[#9F5BFF] text-white">
            <GraduationCap className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-xl text-[#F5F3FF] mb-1">Bachelor of Computer Application (IT)</h3>
            <p className="text-[#C084FC] mb-1">Harivandana College</p>
            <p className="text-[#A59BB5] text-sm">Jun 2018 - Mar 2021</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
