import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import confetti from 'canvas-confetti';
import { BackgroundAtmosphere } from './components/BackgroundAtmosphere';
import { Navbar, type RouteView } from './components/Navbar';
import { AudioDock } from './components/AudioDock';
import { CursorEffects } from './components/CursorEffects';
import { HomePage } from './pages/HomePage';
import { TwinDetailPage } from './pages/TwinDetailPage';
import { ADNAN_PROFILE, AYAN_PROFILE } from './data/twins';

function viewFromHash(): RouteView {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (hash === 'adnan') return 'adnan';
  if (hash === 'ayan') return 'ayan';
  return 'home';
}

export function App() {
  const [activeView, setActiveView] = useState<RouteView>(viewFromHash);
  const [motionPaused, setMotionPaused] = useState(false);

  // Continuous celebratory confetti across ALL pages (Intro, Adnan, Ayan)
  useEffect(() => {
    if (motionPaused) return;
    const colors = ['#f59e0b', '#fde68a', '#fb7185', '#38bdf8', '#818cf8', '#ffffff'];

    const interval = window.setInterval(() => {
      confetti({
        particleCount: 16,
        angle: 60,
        spread: 55,
        startVelocity: 38,
        gravity: 0.72,
        scalar: 0.9,
        ticks: 240,
        origin: { x: 0, y: 0.55 },
        colors,
      });
      confetti({
        particleCount: 16,
        angle: 120,
        spread: 55,
        startVelocity: 38,
        gravity: 0.72,
        scalar: 0.9,
        ticks: 240,
        origin: { x: 1, y: 0.55 },
        colors,
      });
    }, 2400);

    const drizzle = window.setInterval(() => {
      confetti({
        particleCount: 6,
        angle: 90,
        spread: 140,
        startVelocity: 10,
        gravity: 0.45,
        scalar: 0.75,
        ticks: 280,
        origin: { x: Math.random(), y: -0.05 },
        colors,
      });
    }, 1100);

    return () => {
      window.clearInterval(interval);
      window.clearInterval(drizzle);
    };
  }, [motionPaused]);

  useEffect(() => {
    const onHashChange = () => setActiveView(viewFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback((view: RouteView, sectionId?: string) => {
    setActiveView(view);
    const targetHash = view === 'home' ? (sectionId ? `#${sectionId}` : '#home') : `#${view}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }

    if (sectionId) {
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const atmosphereAccent =
    activeView === 'adnan' ? 'adnan' : activeView === 'ayan' ? 'ayan' : 'dual';

  return (
    <MotionConfig reducedMotion={motionPaused ? 'always' : 'user'}>
      <div className="relative min-h-screen overflow-x-clip">
        <BackgroundAtmosphere accent={atmosphereAccent} motionPaused={motionPaused} />
        <CursorEffects motionPaused={motionPaused} />

        <Navbar
          activeView={activeView}
          onNavigate={handleNavigate}
          motionPaused={motionPaused}
          onToggleMotion={() => setMotionPaused((p) => !p)}
        />

        <main>
          <AnimatePresence mode="wait">
            {activeView === 'home' && (
              <motion.div
                key="view-home"
                initial={motionPaused ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={motionPaused ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <HomePage onNavigate={handleNavigate} motionPaused={motionPaused} />
              </motion.div>
            )}

            {activeView === 'adnan' && (
              <motion.div
                key="view-adnan"
                initial={motionPaused ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={motionPaused ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <TwinDetailPage
                  profile={ADNAN_PROFILE}
                  otherProfile={AYAN_PROFILE}
                  onNavigate={handleNavigate}
                  motionPaused={motionPaused}
                />
              </motion.div>
            )}

            {activeView === 'ayan' && (
              <motion.div
                key="view-ayan"
                initial={motionPaused ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={motionPaused ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <TwinDetailPage
                  profile={AYAN_PROFILE}
                  otherProfile={ADNAN_PROFILE}
                  onNavigate={handleNavigate}
                  motionPaused={motionPaused}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Persistent global background audio dock — stays mounted across all pages */}
        <AudioDock />
      </div>
    </MotionConfig>
  );
}

export default App;
