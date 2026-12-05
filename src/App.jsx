import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MissionBriefing from './components/MissionBriefing';
import AboutSection from './components/AboutSection';
import EducationSection from './components/EducationSection';
import TechStack from './components/TechStack';
import CertificationsSection from './components/CertificationsSection';
import ProjectsSection from './components/ProjectsSection';
import ServicesSection from './components/ServicesSection';
import ContactSection from './components/ContactSection';
import CaseStudyModal from './components/CaseStudyModal';
import ResumeModal from './components/ResumeModal';
import ScrollRocket from './components/ScrollRocket';
import ScrollProgressBar from './components/ScrollProgressBar';
import RevealOnScroll from './components/RevealOnScroll';
import LaunchSplash from './components/LaunchSplash';
import Footer from './components/Footer';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [launchOpen, setLaunchOpen] = useState(true);

  const triggerLaunch = () => setLaunchOpen(true);

  return (
    <div
      className={`relative min-h-screen overflow-x-hidden transition-colors duration-200 print:bg-white print:text-slate-900 ${
        isDark ? 'dark bg-[#060b16] text-slate-100' : 'light bg-slate-100 text-slate-900'
      }`}
    >
      {/* Background hex grid & electric sky-blue top atmospheric glow */}
      <div className="bg-hex-grid pointer-events-none fixed inset-0 -z-20 print:hidden" aria-hidden="true" />
      <div
        className={`pointer-events-none fixed -top-36 left-1/2 -z-10 h-[520px] w-[760px] -translate-x-1/2 rounded-full blur-[140px] print:hidden ${
          isDark ? 'bg-sky-500/20' : 'bg-sky-400/18'
        }`}
        aria-hidden="true"
      />

      <Navbar
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onOpenResume={() => setResumeOpen(true)}
        onLaunch={triggerLaunch}
      />
      <ScrollProgressBar />

      <main className={resumeOpen ? 'print:hidden' : ''}>
        <Hero isDark={isDark} />
        <RevealOnScroll>
          <MissionBriefing
            isDark={isDark}
            onLaunch={triggerLaunch}
            onOpenResume={() => setResumeOpen(true)}
          />
        </RevealOnScroll>
        <RevealOnScroll>
          <AboutSection isDark={isDark} onOpenResume={() => setResumeOpen(true)} />
        </RevealOnScroll>
        <RevealOnScroll>
          <EducationSection isDark={isDark} />
        </RevealOnScroll>
        <RevealOnScroll>
          <TechStack isDark={isDark} />
        </RevealOnScroll>
        <RevealOnScroll>
          <CertificationsSection isDark={isDark} />
        </RevealOnScroll>
        <RevealOnScroll>
          <ProjectsSection isDark={isDark} onSelectProject={setSelectedProject} />
        </RevealOnScroll>
        <RevealOnScroll>
          <ServicesSection isDark={isDark} />
        </RevealOnScroll>
        <RevealOnScroll>
          <ContactSection isDark={isDark} />
        </RevealOnScroll>
      </main>

      <Footer
        isDark={isDark}
        onOpenResume={() => setResumeOpen(true)}
        onLaunch={triggerLaunch}
      />

      <CaseStudyModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
      <ScrollRocket isDark={isDark} onLaunch={triggerLaunch} />
      <LaunchSplash isOpen={launchOpen} onComplete={() => setLaunchOpen(false)} />
    </div>
  );
}
