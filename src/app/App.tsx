import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import CodePhilosophy from './components/CodePhilosophy';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0F172A] dark">
      <style>{`
        html {
          scroll-behavior: smooth;
        }

        ::-webkit-scrollbar {
          width: 10px;
        }

        ::-webkit-scrollbar-track {
          background: #0F172A;
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #22D3EE, #8B5CF6);
          border-radius: 5px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #06B6D4, #6366F1);
        }

        * {
          font-family: 'Inter', system-ui, -apple-system, sans-serif;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }

        .delay-700 {
          animation-delay: 700ms;
        }
      `}</style>

      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <CodePhilosophy />
      <Contact />
      <Footer />
    </div>
  );
}