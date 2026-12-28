import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Intelligence } from './components/Intelligence';
import { Architecture } from './components/Architecture';
import { Vision } from './components/Vision';
import { Founder } from './components/Founder';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg)] text-[var(--color-ink)]">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Intelligence />
        <Architecture />
        <Vision />
        <Founder />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
