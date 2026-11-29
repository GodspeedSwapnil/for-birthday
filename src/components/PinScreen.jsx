import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Eye, EyeOff, Heart, LockKeyhole, Sparkles } from 'lucide-react';
import '../styles/pin-screen.css';

const BIRTHDAY_PIN = '0112';
const ACCESS_GRANTED_DELAY_MS = 850;

export default function PinScreen({ onSuccess }) {
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [hasAccess, setHasAccess] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!hasAccess) return undefined;

    const timer = setTimeout(
      onSuccess,
      prefersReducedMotion ? 350 : ACCESS_GRANTED_DELAY_MS
    );
    return () => clearTimeout(timer);
  }, [hasAccess, onSuccess, prefersReducedMotion]);

  const handlePinChange = (event) => {
    const digits = event.target.value.replace(/\D/g, '').slice(0, 4);
    setPin(digits);
    if (feedback) setFeedback('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (pin.length !== 4 || hasAccess) return;

    if (pin === BIRTHDAY_PIN) {
      setFeedback('');
      setHasAccess(true);
      return;
    }

    setFeedback("Hmmmm, that's not it. Try again, birthday girl. ♡");
    setPin('');
  };

  const transition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.24, ease: 'easeOut' };

  return (
    <motion.main
      className="pin-screen"
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.02 }}
      transition={transition}
    >
      <div className="pin-screen-scanlines" aria-hidden="true" />
      <section className="pin-window" aria-labelledby="pin-heading">
        <div className="pin-titlebar">
          <div className="pin-titlebar-label">
            <LockKeyhole size={13} aria-hidden="true" />
            <span>BHOOMIOS 23.0 // ACCESS CHECK</span>
          </div>
          <span className="pin-titlebar-lights" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        </div>

        <div className="pin-card">
          <div className="pin-card-badge" aria-hidden="true">
            <Sparkles size={14} />
            <span>ONE TINY LITTLE CHECK</span>
            <Heart size={13} fill="currentColor" />
          </div>

          <h1 id="pin-heading">A little something for you...</h1>
          <p className="pin-subtitle">
            But first, a tiny security check. Hehe.
          </p>

          <AnimatePresence mode="wait" initial={false}>
            {hasAccess ? (
              <motion.div
                key="pin-access-granted"
                className="pin-success"
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                transition={transition}
                role="status"
                aria-live="polite"
              >
                <Heart size={23} fill="currentColor" aria-hidden="true" />
                <span>Access granted! Welcome home, Bhoomi. ♡</span>
              </motion.div>
            ) : (
              <motion.form
                key="pin-entry-form"
                className="pin-form"
                onSubmit={handleSubmit}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                transition={transition}
              >
                <label className="pin-label" htmlFor="birthday-pin">
                  ENTER YOUR 4-DIGIT BIRTHDAY PIN
                </label>

                <div className="pin-input-wrap">
                  <input
                    id="birthday-pin"
                    className="pin-input"
                    type={showPin ? 'text' : 'password'}
                    inputMode="numeric"
                    pattern="[0-9]{4}"
                    maxLength={4}
                    autoComplete="one-time-code"
                    aria-label="Enter your 4-digit birthday PIN"
                    aria-describedby={feedback ? 'pin-feedback' : undefined}
                    value={pin}
                    onChange={handlePinChange}
                    disabled={hasAccess}
                  />
                  <button
                    type="button"
                    className="pin-visibility-btn"
                    onClick={() => setShowPin((visible) => !visible)}
                    aria-label={showPin ? 'Hide PIN' : 'Show PIN'}
                    aria-pressed={showPin}
                  >
                    {showPin ? (
                      <EyeOff size={17} aria-hidden="true" />
                    ) : (
                      <Eye size={17} aria-hidden="true" />
                    )}
                  </button>
                </div>

                <p
                  id="pin-feedback"
                  className="pin-feedback"
                  role={feedback ? 'alert' : undefined}
                  aria-live="polite"
                >
                  {feedback}
                </p>

                <button
                  type="submit"
                  className="pin-submit-btn"
                  disabled={pin.length !== 4 || hasAccess}
                >
                  <span>ENTER BHOOMIOS →</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          {!hasAccess && (
            <p className="pin-footer">
              Hint: Hint dekhna pad rha yrrr-Birth date daalo. ♡
            </p>
          )}
        </div>
      </section>
    </motion.main>
  );
}
