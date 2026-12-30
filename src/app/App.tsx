import { Suspense, lazy } from 'react';
import IndexRail from './components/IndexRail';
import Reticle from './components/Reticle';
import Footer from './components/Footer';
import IndexSection from './sections/Index';
import Signal from './sections/Signal';
import Topology from './sections/Topology';
import Retrieval from './sections/Retrieval';
import Ledger from './sections/Ledger';
import Trajectory from './sections/Trajectory';
import Method from './sections/Method';
import Query from './sections/Query';

/*
 * The field is code-split. Nothing above the fold waits on WebGL: the hero
 * statement renders and is readable while the field module is still in flight,
 * and the ignition sequence begins when it lands. The delay is designed into
 * the opening rather than fought.
 */
const FieldCanvas = lazy(() => import('./field/FieldCanvas'));

export default function App() {
  return (
    <div className="relative min-h-screen bg-void">
      <a
        href="#main"
        className="t-label sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-heat focus:px-4 focus:py-3 focus:text-void"
      >
        Skip to content
      </a>

      <Suspense fallback={null}>
        <FieldCanvas />
      </Suspense>

      {/* Legibility scrims — one of only two places a gradient is permitted */}
      <div
        aria-hidden="true"
        className="scrim-top pointer-events-none fixed inset-x-0 top-0 z-[5] h-24"
      />
      <div
        aria-hidden="true"
        className="scrim-bottom pointer-events-none fixed inset-x-0 bottom-0 z-[5] h-32"
      />

      <Reticle />
      <IndexRail />

      <main id="main" className="relative z-10">
        <IndexSection />
        <Signal />
        <Topology />
        <Retrieval />
        <Ledger />
        <Trajectory />
        <Method />
        <Query />
      </main>

      <Footer />
    </div>
  );
}
