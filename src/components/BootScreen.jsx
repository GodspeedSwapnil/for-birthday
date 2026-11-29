import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Terminal, ArrowRight, Heart } from 'lucide-react';
import '../styles/bootscreen.css';

const STARTUP_MESSAGES = [
  'Allocating birthday RAM & confetti buffers...',
  'Compiling 23 years of peak excellence...',
  'Checking cake temperature and candle count... [OK]',
  'Synchronizing smile detectors with Bhoomi-standard...',
  'BhoomiOS Kernel initialized. Ready for celebration!'
];

export default function BootScreen({ onEnter }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        const increment = Math.floor(Math.random() * 8) + 4;
        const next = Math.min(prev + increment, 100);
        return next;
      });
    }, 120);

    return () => clearInterval(timer);
  }, []);

  const messageIndex = Math.min(
    Math.floor((progress / 100) * STARTUP_MESSAGES.length),
    STARTUP_MESSAGES.length - 1
  );

  const isReady = progress >= 100;

  return (
    <motion.div
      className="boot-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
    >
      <div className="boot-scanlines" />

      <motion.div
        className="boot-card"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        <div className="boot-header-badge">
          <Sparkles size={14} />
          <span>INITIALIZING SYSTEM 23.0</span>
          <Heart size={14} fill="#8e2b43" color="#8e2b43" />
        </div>

        <h1 className="boot-title">BhoomiOS 23.0</h1>
        <div className="boot-subtitle">Birthday Edition</div>

        <div className="boot-terminal-box">
          <div className="boot-log-line">
            <Terminal size={14} className="boot-log-bullet" />
            <span>{STARTUP_MESSAGES[messageIndex]}</span>
          </div>
        </div>

        <div className="boot-progress-section">
          <div className="boot-progress-meta">
            <span>STARTUP_SEQUENCE.SYS</span>
            <span>{progress}%</span>
          </div>
          <div className="boot-progress-track">
            <div
              className="boot-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <button
          className="boot-enter-btn"
          disabled={!isReady}
          onClick={onEnter}
          type="button"
        >
          <span>{isReady ? 'Enter BhoomiOS' : 'Loading BhoomiOS...'}</span>
          <ArrowRight size={18} />
        </button>

        <div className="boot-footer-note">
          Build 23.0.0-PROD • Licensed to Bhoomi exclusively
        </div>
      </motion.div>
    </motion.div>
  );
}
