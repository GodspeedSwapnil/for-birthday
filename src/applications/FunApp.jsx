import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gamepad2, Sun, HelpCircle, Gift, Play, Lock } from 'lucide-react';
import CatchSunshineGame from './CatchSunshineGame';
import MysterySurprise from './MysterySurprise';
import QuizApp from './QuizApp';
import '../styles/fun.css';

const ARCADE_GAMES = [
  {
    id: 'catch',
    title: 'Catch the Sunshine',
    description:
      'A 30-second dash to catch falling suns and stars while dodging rainclouds.',
    status: 'ready',
    icon: Sun,
  },
  {
    id: 'quiz',
    title: 'Bhoomi Quiz',
    description:
      'A personalised birthday personality quiz with very scientific results.',
    status: 'ready',
    icon: HelpCircle,
  },
  {
    id: 'surprise',
    title: 'Mystery Surprise',
    description:
      'Access a classified birthday archive containing questionable footage.',
    status: 'ready',
    icon: Gift,
  },
];

export default function FunApp() {
  const [activeGame, setActiveGame] = useState('home');

  return (
    <div className="fun-shell">
      <AnimatePresence mode="wait">
        {activeGame === 'home' ? (
          <motion.div
            key="arcade-home"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
          >
            <div className="arcade-header">
              <div>
                <div className="arcade-badge">
                  <Gamepad2 size={12} />
                  <span>BHOOMI&apos;S ARCADE • 23.0</span>
                </div>
                <h2 className="arcade-title">Birthday Arcade</h2>
                <p className="arcade-subtitle">
                  Pick a cartridge to play. High scores get bragging rights.
                </p>
              </div>
            </div>

            <div className="arcade-grid">
              {ARCADE_GAMES.map((game) => {
                const Icon = game.icon;
                const isReady = game.status === 'ready';

                return (
                  <motion.div
                    key={game.id}
                    className={`arcade-card ${isReady ? 'is-playable' : 'is-locked'}`}
                    whileHover={isReady ? { y: -3 } : undefined}
                    transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                    onClick={isReady ? () => setActiveGame(game.id) : undefined}
                    role={isReady ? 'button' : undefined}
                    tabIndex={isReady ? 0 : undefined}
                    onKeyDown={
                      isReady
                        ? (e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setActiveGame(game.id);
                            }
                          }
                        : undefined
                    }
                  >
                    <div>
                      <div className="arcade-card-top">
                        <div className="arcade-card-icon">
                          <Icon size={20} />
                        </div>
                        <span
                          className={`arcade-status-pill ${
                            isReady ? 'ready' : 'soon'
                          }`}
                        >
                          {isReady ? 'READY' : 'COMING SOON'}
                        </span>
                      </div>

                      <h3 className="arcade-card-title" style={{ marginTop: 12 }}>
                        {game.title}
                      </h3>
                      <p className="arcade-card-desc">{game.description}</p>
                    </div>

                    {isReady ? (
                      <div className="arcade-play-cta">
                        <Play size={12} />
                        <span>Insert Coin & Play</span>
                      </div>
                    ) : (
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 5,
                          fontFamily: 'var(--font-mono)',
                          fontSize: 11,
                          color: 'var(--text-muted)',
                        }}
                      >
                        <Lock size={11} />
                        <span>Unlocking in next stage</span>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        ) : activeGame === 'catch' ? (
          <motion.div
            key="catch-sunshine"
            style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.18 }}
          >
            <CatchSunshineGame onBack={() => setActiveGame('home')} />
          </motion.div>
        ) : activeGame === 'quiz' ? (
          <motion.div
            key="bhoomi-quiz"
            style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.18 }}
          >
            <QuizApp onBack={() => setActiveGame('home')} />
          </motion.div>
        ) : (
          <motion.div
            key="mystery-surprise"
            style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.18 }}
          >
            <MysterySurprise onBack={() => setActiveGame('home')} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
