import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import BeyondCode from './components/BeyondCode';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import WhyMe from './components/WhyMe';
import Contact from './components/Contact';
import Footer from './components/Footer';
import GradualBlur from './components/GradualBlur';

export default function App() {
  return (
    <div className="min-h-screen bg-ink dark">
      {/* Keyboard users shouldn't have to tab the whole nav to reach the page */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10000] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-fg focus:text-ink focus:text-sm focus:font-medium"
      >
        Skip to content
      </a>

      <Navigation />

      <main id="main">
        <Hero />
        <About />
        <BeyondCode />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <WhyMe />
        <Contact />
      </main>

      <Footer />

      <GradualBlur
        target="page"
        position="bottom"
        height="6rem"
        strength={2}
        divCount={5}
        curve="bezier"
        exponential
        opacity={1}
      />
    </div>
  );
}
