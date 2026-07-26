import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Github, Linkedin, Send, MapPin, Clock } from 'lucide-react';
import SectionHeading from './SectionHeading';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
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

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: json,
      });

      const result = await response.json();
      if (result.success) {
        setIsSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
      } else {
        setSubmitError(result.message || 'Something went wrong. Please try again.');
      }
    } catch {
      setSubmitError('Failed to send message. Please check your internet connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    'w-full px-4 py-3.5 bg-ink border border-line rounded-xl text-fg focus:border-accent/60 focus:outline-none transition-colors placeholder:text-fg-dim/60';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-28 px-6 bg-ink-2 border-t border-line"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading index="09" eyebrow="Contact" headingId="contact-heading">
          I'm not looking for work. I am up for a conversation.
        </SectionHeading>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 mt-14 items-start">
          {/* Left: human copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-lg text-fg-muted leading-relaxed mb-8 max-w-md">
              I'm happily employed and not job hunting, so nothing here is a pitch. What I
              do enjoy: someone arguing with a decision on this page, a question about
              retrieval that I haven't hit yet, or a half-formed idea you want a second
              opinion on. Rough notes are fine.
            </p>

            <div className="space-y-4 mb-8">
              <a
                href="mailto:prakashmansuriya.pm@gmail.com"
                className="flex items-center gap-4 group"
              >
                <span className="flex-shrink-0 w-11 h-11 flex items-center justify-center rounded-xl border border-line text-accent group-hover:border-line-strong transition-colors">
                  <Mail className="w-5 h-5" />
                </span>
                <span>
                  <span className="block text-xs text-fg-dim font-mono">Email</span>
                  <span className="text-fg group-hover:text-accent transition-colors">
                    prakashmansuriya.pm@gmail.com
                  </span>
                </span>
              </a>
              <div className="flex items-center gap-4">
                <span className="flex-shrink-0 w-11 h-11 flex items-center justify-center rounded-xl border border-line text-accent">
                  <MapPin className="w-5 h-5" />
                </span>
                <span>
                  <span className="block text-xs text-fg-dim font-mono">Location</span>
                  <span className="text-fg">Rajkot, Gujarat, India (IST · UTC+5:30)</span>
                </span>
              </div>
            </div>

            {/* Response expectation */}
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-line bg-surface/50 text-sm text-fg-muted mb-8">
              <Clock className="w-4 h-4 text-signal" />
              I usually reply within a day — two at most.
            </div>

            <div>
              <p className="text-xs text-fg-dim font-mono uppercase tracking-widest mb-3">Elsewhere</p>
              <div className="flex gap-3">
                <a
                  href="https://github.com/prakash1108-bit"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-11 h-11 flex items-center justify-center rounded-xl border border-line text-fg-muted hover:text-fg hover:border-line-strong transition-colors"
                >
                  <Github size={20} />
                </a>
                <a
                  href="https://linkedin.com/in/prakash-mansuriya-88a31b205"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-11 h-11 flex items-center justify-center rounded-xl border border-line text-fg-muted hover:text-fg hover:border-line-strong transition-colors"
                >
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-line bg-surface/40 p-7 md:p-9"
          >
            <form action="https://api.web3forms.com/submit" method="POST" onSubmit={handleSubmit}>
              <input type="hidden" name="access_key" value="9d2ee64f-ccfe-492c-b7ed-9f4955285ea2" />
              {isSubmitted ? (
                <motion.div
                  role="status"
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="min-h-[380px] flex flex-col items-center justify-center text-center"
                >
                  <div className="w-16 h-16 rounded-full border border-signal/40 bg-signal/10 flex items-center justify-center mb-5">
                    <Send className="w-7 h-7 text-signal" />
                  </div>
                  <h3 className="font-display font-semibold text-2xl text-fg mb-2">Message sent</h3>
                  <p className="text-fg-muted max-w-xs mb-6">
                    Thanks for reaching out — I'll get back to you soon, usually within a day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="text-sm font-mono text-accent hover:text-fg transition-colors border border-line rounded-lg px-4 py-2 hover:border-line-strong"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <>
                  {submitError && (
                    <div
                      role="alert"
                      className="mb-5 p-4 rounded-xl border border-red-500/30 bg-red-500/10 text-red-300 text-sm"
                    >
                      {submitError}
                    </div>
                  )}

                  <div className="mb-5">
                    <label htmlFor="name" className="block text-xs font-mono uppercase tracking-widest text-fg-dim mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className={inputClass}
                      placeholder="Your name"
                    />
                  </div>

                  <div className="mb-5">
                    <label htmlFor="email" className="block text-xs font-mono uppercase tracking-widest text-fg-dim mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className={inputClass}
                      placeholder="you@example.com"
                    />
                  </div>

                  <div className="mb-7">
                    <label htmlFor="message" className="block text-xs font-mono uppercase tracking-widest text-fg-dim mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      rows={5}
                      className={`${inputClass} resize-none`}
                      placeholder="Tell me what you're thinking about building…"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-fg text-ink font-medium rounded-xl hover:bg-white transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span>{isSubmitting ? 'Sending…' : 'Send message'}</span>
                    {isSubmitting ? (
                      <div className="w-4 h-4 border-2 border-ink/30 border-t-ink rounded-full animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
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
