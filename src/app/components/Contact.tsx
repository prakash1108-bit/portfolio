import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Github, Linkedin, Send, MapPin } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const formDataObj = new FormData(e.currentTarget);
      const object = Object.fromEntries(formDataObj.entries());
      const json = JSON.stringify(object);

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: json
      });

      const result = await response.json();
      if (result.success) {
        setIsSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
      } else {
        setSubmitError(result.message || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      setSubmitError('Failed to send message. Please check your internet connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: <Mail className="w-5 h-5" />,
      title: 'Email',
      value: 'prakashmansuriya.pm@gmail.com',
      link: 'mailto:prakashmansuriya.pm@gmail.com',
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      title: 'Location',
      value: 'Rajkot, Gujarat, India',
      link: null,
    },
  ];

  return (
    <section id="contact" className="py-24 px-6 bg-[#05010A] relative overflow-hidden">
      {/* Subtle grid texture */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(123,46,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(123,46,255,0.15) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Radial glows */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#7B2EFF]/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#B026FF]/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#7B2EFF]/30 bg-[#0B0215]/60 backdrop-blur-sm mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7B2EFF] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#7B2EFF]" />
            </span>
            <span className="text-[#C084FC] font-mono text-xs tracking-[0.2em] uppercase">
              Let's Connect
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6 text-[#F5F3FF]">
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7B2EFF] to-[#B026FF]">Touch</span>
          </h2>
          <p className="text-[#A59BB5] max-w-2xl mx-auto text-lg">
            Have a project in mind or want to collaborate? Feel free to reach out. I'm always open to discussing new opportunities.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-start">
          {/* Contact Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-3xl font-display font-semibold text-[#F5F3FF] mb-4">Let's work together</h3>
              <p className="text-[#A59BB5] leading-relaxed mb-8">
                I'm currently available to take on new projects. Whether you need a backend built from scratch, or an entire web application shipped fast, I'd love to hear about it.
              </p>
            </div>

            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-center gap-5 group">
                  <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-xl bg-[#0B0215]/50 border border-[#7B2EFF]/20 text-[#C084FC] group-hover:bg-[#7B2EFF]/10 group-hover:border-[#7B2EFF]/40 transition-all duration-300 backdrop-blur-sm">
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-sm font-mono tracking-wide text-[#A59BB5] mb-1">{info.title}</p>
                    {info.link ? (
                      <a href={info.link} className="text-[#F5F3FF] hover:text-[#C084FC] transition-colors text-lg">
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-[#F5F3FF] text-lg">{info.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-[#7B2EFF]/10">
              <p className="text-sm font-mono tracking-wide text-[#A59BB5] mb-4">SOCIALS</p>
              <div className="flex gap-4">
                <a
                  href="https://github.com/prakash1108-bit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#0B0215]/50 border border-[#7B2EFF]/20 text-[#A59BB5] hover:text-[#F5F3FF] hover:bg-[#7B2EFF]/20 hover:border-[#7B2EFF]/50 transition-all duration-300 backdrop-blur-sm hover:-translate-y-1"
                >
                  <Github size={22} />
                </a>
                <a
                  href="https://linkedin.com/in/prakash-mansuriya-88a31b205"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#0B0215]/50 border border-[#7B2EFF]/20 text-[#A59BB5] hover:text-[#F5F3FF] hover:bg-[#7B2EFF]/20 hover:border-[#7B2EFF]/50 transition-all duration-300 backdrop-blur-sm hover:-translate-y-1"
                >
                  <Linkedin size={22} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative p-[1px] rounded-2xl overflow-hidden group">
              {/* Form border gradient */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#7B2EFF]/30 to-transparent group-hover:from-[#7B2EFF]/50 transition-colors duration-500 rounded-2xl" />
              
              <div className="relative bg-[#0B0215]/60 backdrop-blur-[28px] p-8 md:p-10 rounded-2xl">
                <form
                  action="https://api.web3forms.com/submit"
                  method="POST"
                  onSubmit={handleSubmit}
                  className="relative z-10"
                >
                  <input type="hidden" name="access_key" value="9d2ee64f-ccfe-492c-b7ed-9f4955285ea2" />
                  {isSubmitted ? (
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="h-full min-h-[400px] flex flex-col items-center justify-center text-center py-12"
                    >
                      <div className="w-20 h-20 bg-gradient-to-br from-[#7B2EFF] to-[#B026FF] rounded-full flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(123,46,255,0.4)]">
                        <Send className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-3xl font-display font-semibold text-[#F5F3FF] mb-3">Message Sent!</h3>
                      <p className="text-[#A59BB5] max-w-xs mx-auto mb-6">Thank you for reaching out. I'll get back to you as soon as possible.</p>
                      <button
                        type="button"
                        onClick={() => setIsSubmitted(false)}
                        className="text-sm font-mono text-[#C084FC] hover:text-[#F5F3FF] transition-colors border border-[#7B2EFF]/35 rounded-lg px-4 py-2 hover:bg-[#7B2EFF]/10"
                      >
                        Send another message
                      </button>
                    </motion.div>
                  ) : (
                    <>
                      {submitError && (
                        <div className="mb-6 p-4 rounded-xl border border-red-500/20 bg-red-500/10 text-red-400 text-sm font-medium">
                          {submitError}
                        </div>
                      )}

                      <div className="mb-6">
                        <label htmlFor="name" className="block text-sm font-mono tracking-wide text-[#A59BB5] mb-2">
                          NAME
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                          className="w-full px-5 py-4 bg-[#05010A]/80 border border-[#7B2EFF]/10 rounded-xl text-[#F5F3FF] focus:border-[#7B2EFF]/50 focus:ring-1 focus:ring-[#7B2EFF]/50 focus:outline-none transition-all placeholder:text-[#A59BB5]/50"
                          placeholder="John Doe"
                        />
                      </div>

                      <div className="mb-6">
                        <label htmlFor="email" className="block text-sm font-mono tracking-wide text-[#A59BB5] mb-2">
                          EMAIL
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                          className="w-full px-5 py-4 bg-[#05010A]/80 border border-[#7B2EFF]/10 rounded-xl text-[#F5F3FF] focus:border-[#7B2EFF]/50 focus:ring-1 focus:ring-[#7B2EFF]/50 focus:outline-none transition-all placeholder:text-[#A59BB5]/50"
                          placeholder="john@example.com"
                        />
                      </div>

                      <div className="mb-8">
                        <label htmlFor="message" className="block text-sm font-mono tracking-wide text-[#A59BB5] mb-2">
                          MESSAGE
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          required
                          rows={5}
                          className="w-full px-5 py-4 bg-[#05010A]/80 border border-[#7B2EFF]/10 rounded-xl text-[#F5F3FF] focus:border-[#7B2EFF]/50 focus:ring-1 focus:ring-[#7B2EFF]/50 focus:outline-none transition-all placeholder:text-[#A59BB5]/50 resize-none"
                          placeholder="Tell me about your project..."
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-4 bg-gradient-to-r from-[#7B2EFF] to-[#B026FF] text-[#F5F3FF] font-semibold rounded-xl hover:shadow-[0_8px_30px_rgba(123,46,255,0.3)] transition-all duration-300 flex items-center justify-center gap-2 group hover:-translate-y-[1px] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                      >
                        <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                        {isSubmitting ? (
                          <div className="w-5 h-5 border-2 border-[#F5F3FF]/30 border-t-[#F5F3FF] rounded-full animate-spin" />
                        ) : (
                          <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        )}
                      </button>
                    </>
                  )}
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

