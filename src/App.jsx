import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import PropertySection from './components/PropertySection';
import ProjectsSection from './components/ProjectsSection';
import Footer from './components/Footer';

function App() {
  return (
    <main className="w-full min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <PropertySection />
      <ProjectsSection />
      <Footer />
    </main>
  );
}

export default App;
