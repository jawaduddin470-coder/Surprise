import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import confetti from 'canvas-confetti';
import { BackgroundAtmosphere } from './components/BackgroundAtmosphere';
import { Navbar, type RouteView } from './components/Navbar';
import { AudioDock } from './components/AudioDock';
import { CursorEffects } from './components/CursorEffects';
import { WelcomeCurtain } from './components/WelcomeCurtain';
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
  const [showWelcome, setShowWelcome] = useState(true);

  const handleBegin = useCallback(() => {
    setShowWelcome(false);
    // Notify AudioDock synchronously inside the user's click/tap gesture
    window.dispatchEvent(new CustomEvent('hyder:begin-audio'));
  }, []);

  // Lush continuous celebratory confetti across ALL pages (Intro, Adnan, Ayan)
  useEffect(() => {
    if (motionPaused) return;
    const colors = [
      '#f59e0b',
      '#fde68a',
      '#fb7185',
      '#f43f5e',
      '#38bdf8',
      '#818cf8',
      '#c084fc',
      '#ffffff',
    ];

    // Full-screen opening celebration volley on load
    confetti({
      particleCount: 95,
      spread: 110,
      startVelocity: 46,
      gravity: 0.7,
      scalar: 1.08,
      ticks: 300,
      origin: { x: 0.25, y: 0.5 },
      colors,
    });
    confetti({
      particleCount: 95,
      spread: 110,
      startVelocity: 46,
      gravity: 0.7,
      scalar: 1.08,
      ticks: 300,
      origin: { x: 0.75, y: 0.5 },
      colors,
    });

    // High-density angled side cannons every 1.4s
    const cannons = window.setInterval(() => {
      confetti({
        particleCount: 38,
        angle: 58,
        spread: 76,
        startVelocity: 48,
        gravity: 0.66,
        drift: 0.3,
        scalar: 1.05,
        ticks: 290,
        origin: { x: 0, y: 0.62 },
        colors,
      });
      confetti({
        particleCount: 38,
        angle: 122,
        spread: 76,
        startVelocity: 48,
        gravity: 0.66,
        drift: -0.3,
        scalar: 1.05,
        ticks: 290,
        origin: { x: 1, y: 0.62 },
        colors,
      });
    }, 1400);

    // Rich continuous full-width overhead confetti rain every 380ms
    const drizzle = window.setInterval(() => {
      confetti({
        particleCount: 16,
        angle: 90,
        spread: 165,
        startVelocity: 16,
        gravity: 0.42,
        drift: (Math.random() - 0.5) * 0.9,
        scalar: 0.95 + Math.random() * 0.3,
        ticks: 340,
        origin: { x: Math.random(), y: -0.06 },
        colors,
      });
    }, 380);

    return () => {
      window.clearInterval(cannons);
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

        {/* Single-tap welcome disclaimer curtain for guaranteed instant sound */}
        <WelcomeCurtain visible={showWelcome} onBegin={handleBegin} />
      </div>
    </MotionConfig>
  );
}

export default App;
