import { useEffect, useRef, useState } from 'react';
import { Heart } from 'lucide-react';
import '../styles/letter.css';

const OPENING = [
  'Dekho cake and gifts toh sab dete hai birthday pe, lekin meri baat alag hai na 😆✌🏻 Aur thodi techy skills bhi flex krni thi aapke aage, tho aapko pta hai hihihihi.',
  'Chalo bahut bakchodi krli, ab thoda serious ho jata hu. Ab tak toh aapko alag-alag tariko se Happy Birthday dikh gya hoga, but ek actual wish reh gyi thi naa?',
  'Toh Happpyyyy Birthdayyy Bhoomii 🫶🏻',
  'Literally samajh nahi aa raha kya bolu, toh filhaal ye aapke liye:',
];

const SHAYARI = [
  'Aapki zulfon me uljhi si ek shaam lage,',
  'Aapki hasi se har mehfil gulzaar lage.',
  'Aap gaati rho, duniya sunti rahe,',
  'Aur aap yunhi khush rho, bas dil yehi kahe.',
  '',
  'Kuch log yaad nhi rehte, aadat ban jaate hai,',
  'Aap shayad unhi me se ho... jo muskurahat ban jaate hai. ♡',
];

const CLOSING = [
  'Han ik, could be better, par skills thodi kam ho gayi hai... 😭',
  'Chalo, abhi ke liye itna hi. And always remember, the GOAT is with you.',
  'HAPPY BIRTHDAY 🎂🫶🏻',
];

const LETTER_SEGMENTS = [
  ...OPENING.map((text, index) => ({
    group: 'opening',
    text,
    speed: 40,
    pauseAfter: index === OPENING.length - 1 ? 850 : 420,
  })),
  ...SHAYARI.map((text, index) => ({
    group: 'shayari',
    text,
    type: text ? 'line' : 'break',
    speed: 60,
    pauseAfter: text
      ? index === SHAYARI.length - 1
        ? 500
        : 80
      : 350,
  })),
  ...CLOSING.map((text, index) => ({
    group: 'closing',
    text,
    speed: 40,
    pauseAfter: index === CLOSING.length - 1 ? 0 : 450,
  })),
];

const COMPLETE_PROGRESS = {
  segmentIndex: LETTER_SEGMENTS.length,
  characterCount: 0,
};

function getVisibleText(segmentIndex, characterCount, index) {
  if (index < segmentIndex) return LETTER_SEGMENTS[index].text;
  if (index > segmentIndex) return null;

  return Array.from(LETTER_SEGMENTS[index].text)
    .slice(0, characterCount)
    .join('');
}

function getCurrentCursor(segmentIndex, index) {
  return segmentIndex === index ? (
    <span className="letter-typing-cursor" aria-hidden="true" />
  ) : null;
}

export default function LetterApp({ isClosing }) {
  const [prefersReducedMotion] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [progress, setProgress] = useState(() =>
    prefersReducedMotion
      ? COMPLETE_PROGRESS
      : { segmentIndex: 0, characterCount: 0 }
  );
  const timerRef = useRef(null);
  const cancelledRef = useRef(false);
  const isComplete = progress.segmentIndex >= LETTER_SEGMENTS.length;

  useEffect(() => {
    if (prefersReducedMotion || isClosing) return undefined;

    cancelledRef.current = false;

    const typeSegment = (segmentIndex, characterCount) => {
      if (cancelledRef.current) return;

      if (segmentIndex >= LETTER_SEGMENTS.length) {
        setProgress(COMPLETE_PROGRESS);
        return;
      }

      const segment = LETTER_SEGMENTS[segmentIndex];
      const characters = Array.from(segment.text);

      if (characterCount < characters.length) {
        setProgress({ segmentIndex, characterCount: characterCount + 1 });
        timerRef.current = setTimeout(
          () => typeSegment(segmentIndex, characterCount + 1),
          segment.speed
        );
        return;
      }

      const nextSegment = () => typeSegment(segmentIndex + 1, 0);
      if (segment.pauseAfter > 0) {
        timerRef.current = setTimeout(nextSegment, segment.pauseAfter);
      } else {
        nextSegment();
      }
    };

    typeSegment(0, 0);

    return () => {
      cancelledRef.current = true;
      clearTimeout(timerRef.current);
    };
  }, [isClosing, prefersReducedMotion]);

  const skipAnimation = () => {
    cancelledRef.current = true;
    clearTimeout(timerRef.current);
    setProgress(COMPLETE_PROGRESS);
  };

  const openingEnd = OPENING.length;
  const shayariStart = openingEnd;
  const closingStart = shayariStart + SHAYARI.length;
  const hasStartedShayari =
    isComplete || progress.segmentIndex >= shayariStart;
  const hasStartedClosing =
    isComplete || progress.segmentIndex >= closingStart;

  return (
    <div className="letter-app">
      <div className="letter-menu-bar" aria-hidden="true">
        <span>File</span>
        <span>Edit</span>
        <span>Help</span>
      </div>

      <article className="letter-paper">
        <div className="letter-paper-heading">
          <span>PERSONAL NOTE.TXT</span>
          {!isComplete && !prefersReducedMotion && (
            <button
              type="button"
              className="letter-skip-btn"
              onClick={skipAnimation}
            >
              Skip animation
            </button>
          )}
        </div>

        <div className="letter-body">
          <div className="letter-type-block">
            {OPENING.map((paragraph, index) => {
              const segmentIndex = index;
              const visibleText = getVisibleText(
                progress.segmentIndex,
                progress.characterCount,
                segmentIndex
              );

              if (visibleText === null) return null;

              return (
                <p
                  className={`letter-paragraph${index === 2 ? ' letter-birthday-line' : ''}`}
                  key={paragraph}
                >
                  {visibleText}
                  {getCurrentCursor(progress.segmentIndex, segmentIndex)}
                </p>
              );
            })}
          </div>

          {hasStartedShayari && (
            <section
              className="letter-shayari"
              aria-label="Shayari"
            >
              <h2 className="letter-shayari-heading">Shayari:</h2>
              {SHAYARI.map((line, index) => {
                const segmentIndex = shayariStart + index;
                const visibleText = getVisibleText(
                  progress.segmentIndex,
                  progress.characterCount,
                  segmentIndex
                );

                if (visibleText === null) return null;

                if (!line) {
                  return (
                    <div className="letter-shayari-break" key="stanza-break">
                      {getCurrentCursor(progress.segmentIndex, segmentIndex)}
                    </div>
                  );
                }

                return (
                  <p className="letter-shayari-line" key={line}>
                    {visibleText}
                    {getCurrentCursor(progress.segmentIndex, segmentIndex)}
                  </p>
                );
              })}
            </section>
          )}

          {hasStartedClosing && (
            <div className="letter-type-block">
              {CLOSING.map((paragraph, index) => {
                const segmentIndex = closingStart + index;
                const visibleText = getVisibleText(
                  progress.segmentIndex,
                  progress.characterCount,
                  segmentIndex
                );

                if (visibleText === null) return null;

                return (
                  <p
                    className={`letter-paragraph${index === 2 ? ' letter-signoff' : ''}`}
                    key={paragraph}
                  >
                    {visibleText}
                    {getCurrentCursor(progress.segmentIndex, segmentIndex)}
                  </p>
                );
              })}
            </div>
          )}

          {isComplete && (
            <div className="letter-heart" aria-hidden="true">
              <Heart size={17} fill="currentColor" />
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
