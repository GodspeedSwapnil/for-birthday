import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, RotateCcw, Ruler } from 'lucide-react';
import '../styles/height.css';

export default function HeightApp({ onBack }) {
  const [isIncreased, setIsIncreased] = useState(false);

  const increaseHeight = () => {
    if (!isIncreased) setIsIncreased(true);
  };

  return (
    <div className="height-app">
      <header className="height-header">
        <button
          type="button"
          className="height-arcade-btn"
          onClick={onBack}
          aria-label="Back to arcade"
        >
          <ArrowLeft size={13} />
          <span>Arcade</span>
        </button>
        <div className="height-system-name">
          <Ruler size={14} />
          <span>HEIGHT.exe // SIMULATOR</span>
        </div>
      </header>

      <section className="height-console">
        <div className="height-console-title">
          <h2>Height Enhancement System v1.0</h2>
          <span className="height-console-light" aria-label="System ready" />
        </div>

        <div
          className={`height-figure-stage${isIncreased ? ' is-increased' : ''}`}
        >
          <motion.span
            className="height-girl"
            role="img"
            aria-label="Full-body girl standing"
            animate={{ scaleY: isIncreased ? 1.5 : 1 }}
            transition={{ type: 'spring', stiffness: 160, damping: 10, mass: 0.8 }}
          >
            🧍🏻‍♀️
          </motion.span>
          <AnimatePresence>
            {isIncreased && (
              <motion.div
                className="height-speech"
                initial={{ opacity: 0, scale: 0.82, y: 7 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                role="status"
              >
                YAYYYYY! I&apos;M TALL!! 😭✨
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="height-status-row" aria-live="polite">
          <span>Current height: {isIncreased ? 'tall' : 'smol'}</span>
          <span>{isIncreased ? '100%' : '0%'}</span>
        </div>
        <div
          className="height-progress-track"
          role="progressbar"
          aria-label="Height increase progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={isIncreased ? 100 : 0}
        >
          <motion.span
            animate={{ width: isIncreased ? '100%' : '0%' }}
            transition={{ type: 'spring', stiffness: 110, damping: 20 }}
          />
        </div>

        <button
          type="button"
          className="height-action-btn"
          onClick={increaseHeight}
          aria-pressed={isIncreased}
        >
          {isIncreased ? "That's enough, madam." : '⬆ INCREASE HEIGHT'}
        </button>

        <AnimatePresence>
          {isIncreased && (
            <motion.p
              className="height-result-message"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 5 }}
              transition={{ duration: 0.2 }}
            >
              Height increased successfully. You are now tall(Happppy Happyyy).
            </motion.p>
          )}
        </AnimatePresence>

        <p className="height-disclaimer">No side effects. Probably.</p>

        {isIncreased && (
          <button
            type="button"
            className="height-reset-btn"
            onClick={() => setIsIncreased(false)}
          >
            <RotateCcw size={12} />
            <span>Reset / retry</span>
          </button>
        )}
      </section>
    </div>
  );
}
