import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SuiteArchitecture } from './components/SuiteArchitecture';
import { ProjectShowcase } from './components/ProjectShowcase';
import { BatmanLab } from './components/BatmanLab';
import { FocusAndStack } from './components/FocusAndStack';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="bg-terminal-grid min-h-screen text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <SuiteArchitecture />
        <ProjectShowcase />
        <BatmanLab />
        <FocusAndStack />
      </main>
      <Footer />
    </div>
  );
}
