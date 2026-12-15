import { lazy, Suspense, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { useLenis } from './hooks/useLenis';
import { prefersReducedMotion } from './hooks/useReducedMotion';
import Loader from './components/layout/Loader';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Members from './components/sections/Members';
import Progress from './components/sections/Progress';
import Contact from './components/sections/Contact';
const Gallery = lazy(() => import('./components/sections/Gallery')); // code-split: galeri + lightbox
const seen = () => { try { return !!sessionStorage.getItem('kkn'); } catch { return false; } };
export default function App() {
  useLenis();
  const [ready, setReady] = useState(() => seen() || prefersReducedMotion());
  const done = () => { try { sessionStorage.setItem('kkn', '1'); } catch {} setReady(true); };
  return (<>
    <AnimatePresence>{!ready && <Loader onDone={done} />}</AnimatePresence>
    <Navbar />
    <main><Hero ready={ready} /><About /><Members /><Progress />
      <Suspense fallback={<section id="galeri" />}><Gallery /></Suspense><Contact /></main>
    <Footer />
  </>);
}
