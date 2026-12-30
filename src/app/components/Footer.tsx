import { PROFILE } from '../data/content';

/*
 * A single hairline-ruled strip. The footer used to duplicate the navigation;
 * the index rail already does that job on every screen, so this is reduced to
 * an identity line and a way back to the top.
 */
export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-rule pb-16 pt-8 md:pb-8">
      <div className="shell flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
        <p className="t-label text-text-2">{PROFILE.name}</p>
        <p className="t-readout text-text-3">
          Full-Stack Developer · Laravel · React · Node · AI/RAG · {PROFILE.location}
        </p>
        <a href="#home" className="t-readout text-text-3 hover:text-heat">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
