import { MotionConfig } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import MarqueeBand from './components/MarqueeBand';
import ScrollProgress from './components/ui/ScrollProgress';
import AmbientBackground from './components/ui/AmbientBackground';

function App() {
  const { t } = useTranslation();

  return (
    // Foydalanuvchi tizimida "harakatni kamaytirish" yoqilgan bo'lsa, animatsiyalar o'chadi
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">{t('meta.skip')}</a>
      <AmbientBackground />
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero />
        <MarqueeBand />
        <About />
        <Services />
        <Skills />
        <Experience />
        <Projects />
        <Certificates />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </MotionConfig>
  );
}

export default App;
