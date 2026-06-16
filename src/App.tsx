import { useEffect } from 'react';
import Hero from './sections/Hero';
import About from './sections/About';
import Projects from './sections/Projects';
import Contact from './sections/Contact';

function App() {
  // Update document title
  useEffect(() => {
    document.title = 'YI FI — 音乐制作人';
  }, []);

  return (
    <main className="relative bg-noir text-text-primary">
      <Hero />
      <About />
      <Projects />
      <Contact />
    </main>
  );
}

export default App;
