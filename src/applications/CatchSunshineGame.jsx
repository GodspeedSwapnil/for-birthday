import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Sun,
  Star,
  CloudRain,
  Trophy,
  Clock,
  Play,
  RotateCcw,
} from 'lucide-react';

const ROUND_SECONDS = 30;
const CATCHER_WIDTH_PCT = 18;

function getRankMessage(score) {
  if (score >= 220) return 'Certified Solar Queen! BhoomiOS brightness is at 200%.';
  if (score >= 130) return 'Pure Golden Hour energy — 23 looks effortless on you.';
  if (score >= 60) return 'Warm & glowing! A solid stash of sunshine collected.';
  return 'A cozy start! The rainclouds tried, but you still shine.';
}

export default function CatchSunshineGame({ onBack }) {
  const [phase, setPhase] = useState('ready'); // 'ready' | 'playing' | 'ended'
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    try {
      const saved = localStorage.getItem('bhoomios_sunshine_highscore');
      return saved ? Number(saved) || 0 : 0;
    } catch {
      return 0;
    }
  });
  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS);
  const [catcherX, setCatcherX] = useState(50);
  const [items, setItems] = useState([]);
  const [popups, setPopups] = useState([]);
  const [isHit, setIsHit] = useState(false);

  const stageRef = useRef(null);
  const catcherXRef = useRef(50);
  const keysRef = useRef({ left: false, right: false });
  const scoreRef = useRef(0);
  const itemsRef = useRef([]);
  const nextIdRef = useRef(1);
  const lastSpawnRef = useRef(0);
  const hitTimeoutRef = useRef(null);

  const updateCatcher = useCallback((nextX) => {
    const clamped = Math.max(9, Math.min(91, nextX));
    catcherXRef.current = clamped;
    setCatcherX(clamped);
  }, []);

  const startRound = useCallback(() => {
    scoreRef.current = 0;
    itemsRef.current = [];
    lastSpawnRef.current = 0;
    setScore(0);
    setTimeLeft(ROUND_SECONDS);
    setItems([]);
    setPopups([]);
    setIsHit(false);
    updateCatcher(50);
    setPhase('playing');
  }, [updateCatcher]);

  // Countdown timer
  useEffect(() => {
    if (phase !== 'playing') return undefined;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setPhase('ended');
          setHighScore((prevHigh) => {
            const nextHigh = Math.max(prevHigh, scoreRef.current);
            try {
              localStorage.setItem('bhoomios_sunshine_highscore', String(nextHigh));
            } catch {
              // Ignore storage errors
            }
            return nextHigh;
          });
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [phase]);

  // Keyboard listeners
  useEffect(() => {
    if (phase !== 'playing') return undefined;

    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        keysRef.current.left = true;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        keysRef.current.right = true;
      }
    };

    const onKeyUp = (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        keysRef.current.left = false;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        keysRef.current.right = false;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      keysRef.current = { left: false, right: false };
    };
  }, [phase]);

  // Main animation & physics loop
  useEffect(() => {
    if (phase !== 'playing') return undefined;

    let frameId;
    let lastTime = performance.now();

    const triggerPopup = (x, y, text, good) => {
      const popupId = nextIdRef.current++;
      setPopups((prev) => [...prev.slice(-6), { id: popupId, x, y, text, good }]);
      setTimeout(() => {
        setPopups((prev) => prev.filter((p) => p.id !== popupId));
      }, 650);
    };

    const loop = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      // Keyboard movement
      if (keysRef.current.left && !keysRef.current.right) {
        updateCatcher(catcherXRef.current - 68 * dt);
      } else if (keysRef.current.right && !keysRef.current.left) {
        updateCatcher(catcherXRef.current + 68 * dt);
      }

      // Spawn new falling item every ~480ms
      if (now - lastSpawnRef.current > 480) {
        lastSpawnRef.current = now;
        const roll = Math.random();
        const type = roll < 0.52 ? 'sun' : roll < 0.77 ? 'star' : 'cloud';
        const speed =
          type === 'star'
            ? 46 + Math.random() * 14
            : type === 'cloud'
              ? 40 + Math.random() * 16
              : 34 + Math.random() * 14;

        itemsRef.current.push({
          id: nextIdRef.current++,
          type,
          x: 8 + Math.random() * 84,
          y: -6,
          speed,
        });
      }

      // Advance items and check collisions
      const remaining = [];
      const catchTop = 83;
      const catchBottom = 95;
      const halfCatcher = CATCHER_WIDTH_PCT / 2 + 2;

      for (const item of itemsRef.current) {
        const nextY = item.y + item.speed * dt;
        const inVerticalZone = nextY >= catchTop && nextY <= catchBottom;
        const inHorizontalZone = Math.abs(item.x - catcherXRef.current) <= halfCatcher;

        if (inVerticalZone && inHorizontalZone) {
          if (item.type === 'sun') {
            scoreRef.current += 10;
            setScore(scoreRef.current);
            triggerPopup(item.x, 80, '+10', true);
          } else if (item.type === 'star') {
            scoreRef.current += 20;
            setScore(scoreRef.current);
            triggerPopup(item.x, 80, '+20', true);
          } else {
            scoreRef.current = Math.max(0, scoreRef.current - 10);
            setScore(scoreRef.current);
            triggerPopup(item.x, 80, '-10', false);
            setIsHit(true);
            clearTimeout(hitTimeoutRef.current);
            hitTimeoutRef.current = setTimeout(() => setIsHit(false), 250);
          }
          continue;
        }

        if (nextY < 105) {
          remaining.push({ ...item, y: nextY });
        }
      }

      itemsRef.current = remaining;
      setItems(remaining);
      frameId = requestAnimationFrame(loop);
    };

    frameId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(hitTimeoutRef.current);
    };
  }, [phase, updateCatcher]);

  const handlePointerMove = (e) => {
    if (phase !== 'playing' || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    if (!rect.width) return;
    const pct = ((e.clientX - rect.left) / rect.width) * 100;
    updateCatcher(pct);
  };

  return (
    <div className="sunshine-game">
      {/* Top HUD */}
      <div className="sunshine-hud">
        <button type="button" className="sunshine-back-btn" onClick={onBack}>
          <ArrowLeft size={13} />
          <span>Arcade</span>
        </button>

        <div className="sunshine-stats">
          <span className="sunshine-stat-pill">
            <Sun size={13} color="#c97a16" />
            <span>Score: {score}</span>
          </span>
          <span className="sunshine-stat-pill">
            <Trophy size={13} color="#8e2b43" />
            <span>Best: {highScore}</span>
          </span>
          <span
            className={`sunshine-stat-pill ${
              phase === 'playing' && timeLeft <= 5 ? 'timer-urgent' : ''
            }`}
          >
            <Clock size={13} />
            <span>{timeLeft}s</span>
          </span>
        </div>
      </div>

      {/* Playfield */}
      <div
        ref={stageRef}
        className={`sunshine-stage ${isHit ? 'is-hit' : ''}`}
        onPointerDown={(e) => {
          e.stopPropagation();
          handlePointerMove(e);
        }}
        onPointerMove={handlePointerMove}
        onTouchStart={(e) => e.stopPropagation()}
      >
        {items.map((item) => (
          <div
            key={item.id}
            className={`falling-item ${item.type}`}
            style={{ left: `${item.x}%`, top: `${item.y}%` }}
          >
            {item.type === 'sun' && <Sun size={18} />}
            {item.type === 'star' && <Star size={17} fill="currentColor" />}
            {item.type === 'cloud' && <CloudRain size={17} />}
          </div>
        ))}

        {popups.map((popup) => (
          <div
            key={popup.id}
            className={`score-popup ${popup.good ? 'good' : 'bad'}`}
            style={{ left: `${popup.x}%`, top: `${popup.y}%` }}
          >
            {popup.text}
          </div>
        ))}

        <div
          className="sunshine-catcher"
          style={{ left: `${catcherX}%`, width: `${CATCHER_WIDTH_PCT}%` }}
        >
          BHOOMI
        </div>

        {/* Ready / Game Over Overlay */}
        <AnimatePresence>
          {phase !== 'playing' && (
            <motion.div
              className="sunshine-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onPointerDown={(e) => e.stopPropagation()}
            >
              {phase === 'ready' ? (
                <>
                  <h3 className="sunshine-overlay-title">Catch the Sunshine ☀️</h3>
                  <p className="sunshine-overlay-desc">
                    You have 30 seconds to catch as much sunshine as possible while
                    dodging grumpy rainclouds.
                  </p>
                  <div className="sunshine-legend">
                    <span className="sunshine-legend-item">
                      <Sun size={13} color="#c97a16" /> Sun +10
                    </span>
                    <span className="sunshine-legend-item">
                      <Star size={13} color="#8e2b43" fill="#8e2b43" /> Star +20
                    </span>
                    <span className="sunshine-legend-item">
                      <CloudRain size={13} color="#465a5e" /> Cloud -10
                    </span>
                  </div>
                  <div className="sunshine-btn-row">
                    <button
                      type="button"
                      className="sunshine-primary-btn"
                      onClick={startRound}
                    >
                      <Play size={15} />
                      <span>Start 30s Round</span>
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <h3 className="sunshine-overlay-title">Time&apos;s Up!</h3>
                  <p className="sunshine-overlay-desc">
                    Final Score: <strong>{score}</strong> pts — {getRankMessage(score)}
                  </p>
                  <div className="sunshine-btn-row">
                    <button
                      type="button"
                      className="sunshine-primary-btn"
                      onClick={startRound}
                    >
                      <RotateCcw size={14} />
                      <span>Play Again</span>
                    </button>
                    <button
                      type="button"
                      className="sunshine-back-btn"
                      onClick={onBack}
                    >
                      <ArrowLeft size={13} />
                      <span>Back to Arcade</span>
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="sunshine-footer-hint">
        Move pointer or drag to steer • ← → / A D keys supported
      </div>
    </div>
  );
}
