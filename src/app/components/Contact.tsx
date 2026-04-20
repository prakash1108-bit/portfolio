import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Github, Linkedin, Send, MapPin, Phone } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: <Mail className="w-5 h-5" />,
      title: 'Email',
      value: 'prakash.dev@example.com',
      link: 'mailto:prakash.dev@example.com',
    },
    {
      icon: <Phone className="w-5 h-5" />,
      title: 'Phone',
      value: '+91 98765 43210',
      link: 'tel:+919876543210',
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      title: 'Location',
      value: 'India',
      link: null,
    },
  ];

  return (
    <section id="contact" className="py-20 px-4 bg-[#0F172A] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#22D3EE]/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#8B5CF6]/30 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-[#22D3EE] to-[#8B5CF6] bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#22D3EE] to-[#8B5CF6] mx-auto mb-4"></div>
          <p className="text-[#94A3B8] max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? Feel free to reach out!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-8">
              <h3 className="text-2xl text-[#E2E8F0] mb-6">Let's work together</h3>
              <p className="text-[#94A3B8] mb-6">
                I'm always interested in hearing about new projects and opportunities. Whether you need a Laravel expert for your team or have a project in mind, let's connect!
              </p>

              <div className="space-y-4 mb-8">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-center gap-4 text-[#94A3B8]">
                    <div className="p-3 bg-gradient-to-br from-[#22D3EE]/10 to-[#8B5CF6]/10 rounded-lg border border-[#22D3EE]/20 text-[#22D3EE]">
                      {info.icon}
                    </div>
                    <div>
                      <p className="text-sm text-[#94A3B8]">{info.title}</p>
                      {info.link ? (
                        <a href={info.link} className="text-[#E2E8F0] hover:text-[#22D3EE] transition-colors">
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-[#E2E8F0]">{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-4">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-gradient-to-br from-[#1E293B] to-[#0F172A] rounded-lg border border-[#22D3EE]/20 hover:border-[#22D3EE]/50 text-[#E2E8F0] hover:text-[#22D3EE] transition-all"
                >
                  <Github size={24} />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-gradient-to-br from-[#1E293B] to-[#0F172A] rounded-lg border border-[#22D3EE]/20 hover:border-[#22D3EE]/50 text-[#E2E8F0] hover:text-[#22D3EE] transition-all"
                >
                  <Linkedin size={24} />
                </a>
                <a
                  href="mailto:prakash.dev@example.com"
                  className="p-3 bg-gradient-to-br from-[#1E293B] to-[#0F172A] rounded-lg border border-[#22D3EE]/20 hover:border-[#22D3EE]/50 text-[#E2E8F0] hover:text-[#22D3EE] transition-all"
                >
                  <Mail size={24} />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="bg-gradient-to-br from-[#1E293B] to-[#0F172A] p-8 rounded-xl border border-[#22D3EE]/20">
              {isSubmitted ? (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center py-12"
                >
                  <div className="w-20 h-20 bg-gradient-to-br from-[#22D3EE] to-[#8B5CF6] rounded-full flex items-center justify-center mb-6">
                    <Send className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl text-[#E2E8F0] mb-2">Message Sent!</h3>
                  <p className="text-[#94A3B8]">Thank you for reaching out. I'll get back to you soon!</p>
                </motion.div>
              ) : (
                <>
                  <div className="mb-6">
                    <label htmlFor="name" className="block text-[#E2E8F0] mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="w-full px-4 py-3 bg-[#0F172A]/50 border border-[#22D3EE]/20 rounded-lg text-[#E2E8F0] focus:border-[#22D3EE]/50 focus:outline-none transition-colors"
                      placeholder="Your name"
                    />
                  </div>

                  <div className="mb-6">
                    <label htmlFor="email" className="block text-[#E2E8F0] mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="w-full px-4 py-3 bg-[#0F172A]/50 border border-[#22D3EE]/20 rounded-lg text-[#E2E8F0] focus:border-[#22D3EE]/50 focus:outline-none transition-colors"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div className="mb-6">
                    <label htmlFor="message" className="block text-[#E2E8F0] mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      rows={6}
                      className="w-full px-4 py-3 bg-[#0F172A]/50 border border-[#22D3EE]/20 rounded-lg text-[#E2E8F0] focus:border-[#22D3EE]/50 focus:outline-none transition-colors resize-none"
                      placeholder="Tell me about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-[#22D3EE] to-[#8B5CF6] text-white rounded-lg hover:shadow-lg hover:shadow-[#22D3EE]/50 transition-all duration-300 flex items-center justify-center gap-2 group"
                  >
                    <span>Send Message</span>
                    <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
