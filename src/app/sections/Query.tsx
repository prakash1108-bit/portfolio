import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROFILE, WEB3FORMS_KEY } from '../data/content';
import { field, morph } from '../field/fieldState';
import { prefersReduced } from '../field/useFieldSection';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
 * 007 / QUERY
 *
 * The ending, framed as the thing the whole site has been about: send a query.
 *
 * The Web3Forms integration is carried over untouched — same endpoint, same
 * access key, same submitting/success/error states. What changed is the
 * presentation: hairline-underlined fields with real visible labels (the old
 * placeholder-only floating labels were an accessibility weakness), and the
 * field converging then dispersing on submit.
 */

export default function Query() {
  const ref = useRef<HTMLElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          reduced: '(prefers-reduced-motion: reduce)',
          full: '(prefers-reduced-motion: no-preference)',
        },
        (ctx) => {
          const { reduced } = ctx.conditions as { reduced: boolean; full: boolean };

          if (reduced) {
            const st = ScrollTrigger.create({
              trigger: ref.current,
              start: 'top 70%',
              onEnter: () => morph('pipeline', 'converge', 1),
            });
            return () => st.kill();
          }

          const st = ScrollTrigger.create({
            trigger: ref.current,
            start: 'top bottom',
            end: 'center center',
            scrub: 0.6,
            onUpdate: (self) => {
              // Everything remaining collapses into one dense mass.
              morph('pipeline', 'converge', self.progress);
              field.gateOn = 0;
              field.reject = 0;
              field.opacity = 1;
              field.heat = self.progress * 0.6;
              field.camZ = 15 - self.progress * 4;
            },
          });
          return () => st.kill();
        },
      );
      return () => mm.revert();
    },
    { scope: ref },
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError('Could not copy. The address is written above.');
    }
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const form = e.currentTarget;
    try {
      const body = JSON.stringify(Object.fromEntries(new FormData(form).entries()));
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body,
      });
      const result = await res.json();

      if (result.success) {
        setSent(true);
        form.reset();
        // The mass blows outward and the confirmation resolves from it.
        if (!prefersReduced()) {
          gsap
            .timeline()
            .to(field, { disperse: 1, duration: 1.1, ease: 'power2.out' })
            .to(field, { disperse: 0, duration: 1.6, ease: 'power2.inOut' }, '+=0.2');
        }
      } else {
        setError(result.message || 'Something went wrong. Please try again.');
        if (!prefersReduced()) {
          gsap.fromTo(field, { heat: 1 }, { heat: 0.3, duration: 0.9, ease: 'power2.out' });
        }
      }
    } catch {
      setError('Failed to send. Please check your connection, or email directly.');
    } finally {
      setSubmitting(false);
    }
  };

  const fieldCls =
    'w-full border-b border-rule-strong bg-transparent py-3 text-text outline-none transition-colors focus:border-heat';

  return (
    <section
      id="contact"
      ref={ref}
      aria-labelledby="contact-label"
      className="register relative z-10"
    >
      <div className="shell">
        <header className="mb-12 flex items-baseline gap-4 border-b border-rule pb-4">
          <span className="t-section-no text-heat">006</span>
          <h2 id="contact-label" className="t-label text-text-2">
            Contact
          </h2>
          <span className="t-readout ml-auto hidden text-text-3 sm:inline">QUERY</span>
        </header>

        <p className="t-hero mb-6 max-w-4xl">Let&rsquo;s build <em style={{ fontStyle: 'italic', color: 'var(--color-heat)' }}>something great.</em></p>
        <p className="sec-lead">Open to freelance projects — web apps, APIs, dashboards and AI/RAG features, part-time alongside my full-time role. Send a query; I reply within a day or two.</p>

        <div className="grid-annot">
          {/* Margin: direct channels */}
          <div className="col-span-12 mb-12 xl:col-span-3 xl:mb-0">
            <p className="t-label mb-4 text-text-3">Direct</p>
            <p className="t-body mb-2 break-all text-text">{PROFILE.email}</p>
            <button type="button" onClick={copyEmail} className="t-readout mb-8 text-heat">
              {copied ? 'Copied' : 'Copy address'}
            </button>
            <span aria-live="polite" className="sr-only">
              {copied ? 'Email address copied to clipboard' : ''}
            </span>

            <ul className="flex flex-col gap-3 border-t border-rule pt-5">
              <li>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="t-readout text-text-2 hover:text-heat"
                >
                  GitHub ↗
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="t-readout text-text-2 hover:text-heat"
                >
                  LinkedIn ↗
                </a>
              </li>
            </ul>

            <p className="t-readout mt-8 text-text-3">
              {PROFILE.location}
              <br />
              Open to freelance projects: backend, full-stack and retrieval work.
            </p>
          </div>

          {/* Form */}
          <div className="col-span-12 xl:col-span-9 xl:pl-8">
            {sent ? (
              <div role="status" className="border-l border-heat pl-6">
                <p className="t-statement mb-4">Received.</p>
                <p className="t-body max-w-lg">
                  Your message is through. I&rsquo;ll reply to the address you gave, usually
                  within a day or two.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="flex max-w-2xl flex-col gap-10">
                <input type="hidden" name="access_key" value={WEB3FORMS_KEY} />
                <input
                  type="checkbox"
                  name="botcheck"
                  className="hidden"
                  style={{ display: 'none' }}
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div>
                  <label htmlFor="q-name" className="t-label mb-2 block text-text-3">
                    Name
                  </label>
                  <input id="q-name" name="name" type="text" required className={fieldCls} />
                </div>

                <div>
                  <label htmlFor="q-email" className="t-label mb-2 block text-text-3">
                    Email
                  </label>
                  <input
                    id="q-email"
                    name="email"
                    type="email"
                    required
                    className={fieldCls}
                  />
                </div>

                <div>
                  <label htmlFor="q-message" className="t-label mb-2 block text-text-3">
                    Message
                  </label>
                  <textarea
                    id="q-message"
                    name="message"
                    rows={4}
                    required
                    className={`${fieldCls} resize-none`}
                  />
                  <p id="q-help" className="t-readout mt-2 text-text-3">
                    What are you building, and where does it hurt?
                  </p>
                </div>

                {error && (
                  <p role="alert" className="t-readout text-error">
                    {error}
                  </p>
                )}

                <div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="t-label inline-flex items-center gap-3 rounded-full border border-heat px-8 py-4 text-heat transition-colors hover:bg-heat hover:text-void disabled:opacity-50"
                    style={{ transitionDuration: 'var(--dur-micro)' }}
                  >
                    {submitting ? 'Sending' : 'Send'}
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
