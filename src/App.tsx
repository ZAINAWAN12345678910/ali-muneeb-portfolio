import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { BackgroundEffects } from './components/BackgroundEffects';
import { ContactSection } from './components/ContactSection';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { ExpertiseSection } from './components/ExpertiseSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsExplorer } from './components/SkillsExplorer';
import { ToolsSection } from './components/ToolsSection';

export function App() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 520);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip text-slate-100">
      <BackgroundEffects />
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <ExpertiseSection />
        <SkillsExplorer />
        <ToolsSection />
        <ExperienceTimeline />
        <ProjectsSection />
        <InteractiveTerminal />
        <ContactSection />
      </main>

      <Footer />

      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className="fixed right-5 bottom-5 z-40 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-slate-700 bg-slate-900/90 text-cyan-300 shadow-xl backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-white focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:outline-none"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

export default App;
