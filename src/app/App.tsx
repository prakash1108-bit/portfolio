import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import BeyondCode from './components/BeyondCode';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import GradualBlur from './components/GradualBlur';

export default function App() {
  return (
    <div className="min-h-screen bg-ink dark">
      <Navigation />
      <Hero />
      <About />
      <BeyondCode />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Contact />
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
