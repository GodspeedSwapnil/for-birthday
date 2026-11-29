import { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Lock, RotateCcw, Sparkles } from 'lucide-react';
import { THINGS_CARDS, COMPLETION_MESSAGE } from '../data/thingsData';
import '../styles/things.css';

function shuffleFirstN(cards) {
  // Cards 1-7 get shuffled. Card 8 (isSpecial) is always last.
  const regular = cards.filter((c) => !c.isSpecial);
  const special = cards.filter((c) => c.isSpecial);

  for (let i = regular.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [regular[i], regular[j]] = [regular[j], regular[i]];
  }

  return [...regular, ...special];
}

export default function ThingsApp() {
  const [sessionKey, setSessionKey] = useState(0);
  const [revealedIds, setRevealedIds] = useState(new Set());

  const orderedCards = useMemo(
    () => shuffleFirstN([...THINGS_CARDS]),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [sessionKey]
  );

  const precedingCardIds = useMemo(
    () => orderedCards.filter((card) => !card.isSpecial).map((card) => card.id),
    [orderedCards]
  );
  const specialCardId = orderedCards.find((card) => card.isSpecial)?.id;
  const totalCards = orderedCards.length;
  const revealedCount = revealedIds.size;
  const allPrecedingCardsRevealed =
    precedingCardIds.length === 7 &&
    precedingCardIds.every((cardId) => revealedIds.has(cardId));
  const allRevealed =
    allPrecedingCardsRevealed &&
    specialCardId !== undefined &&
    revealedIds.has(specialCardId);

  const handleReveal = useCallback(
    (cardId) => {
      setRevealedIds((prev) => {
        if (
          prev.has(cardId) ||
          (cardId === specialCardId &&
            !precedingCardIds.every((precedingCardId) =>
              prev.has(precedingCardId)
            ))
        ) {
          return prev;
        }

        const next = new Set(prev);
        next.add(cardId);
        return next;
      });
    },
    [precedingCardIds, specialCardId]
  );

  const handleReset = useCallback(() => {
    setRevealedIds(new Set());
    setSessionKey((k) => k + 1);
  }, []);

  return (
    <div className="things-shell">
      {/* Header */}
      <div className="things-header">
        <div className="things-heading-group">
          <h2 className="things-title">Aapki Tareefein</h2>
          <p className="things-subtitle">
            8 handwritten notes. Click to reveal each one.
          </p>
        </div>

        <div className="things-header-right">
          <span className="things-progress-pill">
            <Sparkles size={12} />
            {String(revealedCount).padStart(2, '0')} / {String(totalCards).padStart(2, '0')} discovered
          </span>
          <button
            type="button"
            className="things-reset-btn"
            onClick={handleReset}
            title="Shuffle and reset all cards"
          >
            <RotateCcw size={12} />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Card Grid */}
      <div className="things-grid">
        <AnimatePresence mode="popLayout">
          {orderedCards.map((card, index) => {
            const isRevealed = revealedIds.has(card.id);
            const isSpecial = card.isSpecial;
            const isLocked = isSpecial && !allPrecedingCardsRevealed;
            const tilt = isSpecial ? 0 : [1.2, -1.5, 0.8, -1.1, 1.4, -0.7, 1.0][index % 7];

            return (
              <motion.button
                key={`${sessionKey}-${card.id}`}
                type="button"
                className={`things-card${isSpecial ? ' is-special' : ''}${isRevealed ? ' is-revealed' : ''}${isLocked ? ' is-locked' : ''}`}
                disabled={isLocked}
                style={{ rotate: isRevealed ? 0 : tilt }}
                onClick={() => handleReveal(card.id)}
                whileHover={isRevealed || isLocked ? {} : { scale: 1.03, rotate: 0 }}
                whileTap={isRevealed || isLocked ? {} : { scale: 0.97 }}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  type: 'spring',
                  damping: 22,
                  stiffness: 280,
                  delay: index * 0.04,
                }}
                aria-label={
                  isRevealed
                    ? `Card ${card.label}: ${card.text.slice(0, 40)}…`
                    : isLocked
                      ? 'Final card locked. Reveal the other seven cards first.'
                      : `Reveal card ${card.label}`
                }
              >
                <span className="things-card-tape" aria-hidden="true" />
                <span className="things-card-sticker" aria-hidden="true">
                  {card.sticker}
                </span>

                <AnimatePresence mode="wait">
                  {isRevealed ? (
                    <motion.div
                      key="revealed"
                      initial={{ opacity: 0, rotateY: 90 }}
                      animate={{ opacity: 1, rotateY: 0 }}
                      transition={{
                        duration: isSpecial ? 0.5 : 0.35,
                        ease: 'easeOut',
                      }}
                      style={{ width: '100%' }}
                    >
                      <div className="things-revealed-label">
                        <Heart size={10} fill="currentColor" />
                        <span>
                          {isSpecial ? card.specialTitle : `Card ${card.label}`}
                        </span>
                      </div>
                      <p className="things-revealed-text">{card.text}</p>
                      {isSpecial && (
                        <Heart
                          size={18}
                          className="things-special-heart"
                          fill="currentColor"
                          aria-hidden="true"
                        />
                      )}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="hidden"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.15 }}
                    >
                      <div className="things-card-number">{card.label}</div>
                      <div className={`things-card-hint${isLocked ? ' is-locked' : ''}`}>
                        {isLocked && <Lock size={11} aria-hidden="true" />}
                        <span>
                          {isSpecial
                            ? isLocked
                              ? 'A little something saved for last…'
                              : '✦ tap to open ✦'
                            : 'tap to reveal'}
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Completion Message */}
      <AnimatePresence>
        {allRevealed && (
          <motion.div
            className="things-completion"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ type: 'spring', damping: 20, stiffness: 240, delay: 0.2 }}
          >
            <div className="things-completion-icon">
              <Heart size={20} fill="currentColor" />
            </div>
            <p className="things-completion-text">{COMPLETION_MESSAGE}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
