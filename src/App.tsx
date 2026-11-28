import HeroSection from './sections/HeroSection';
import AchievementsSection from './sections/AchievementsSection';
import InternshipsSection from './sections/InternshipsSection';
import AboutSection from './sections/AboutSection';
import ServicesSection from './sections/ServicesSection';
import ProjectsSection from './sections/ProjectsSection';
import LeadershipSection from './sections/LeadershipSection';
import ContactSection from './sections/ContactSection';

export default function App() {
  return (
    <main style={{ background: '#0C0C0C', overflowX: 'clip' }}>
      <HeroSection />
      <AchievementsSection />
      <AboutSection />
      <InternshipsSection />
      <ServicesSection />
      <ProjectsSection />
      <LeadershipSection />
      <ContactSection />
    </main>
  );
}
