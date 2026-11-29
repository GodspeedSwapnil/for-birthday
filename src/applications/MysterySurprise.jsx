import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  LockKeyhole,
  Play,
  RotateCcw,
  Terminal,
} from 'lucide-react';

const LOADING_MESSAGES = [
  'Initialising birthday archives...',
  'Analysing questionable life choices...',
  'Recovering classified footage...',
  'Preparing evidence...',
];
const LOADING_DURATION_MS = 4000;
const MESSAGE_INTERVAL_MS = LOADING_DURATION_MS / LOADING_MESSAGES.length;

export default function MysterySurprise({ onBack }) {
  const [phase, setPhase] = useState('loading');
  const [messageIndex, setMessageIndex] = useState(0);
  const [needsManualPlay, setNeedsManualPlay] = useState(false);
  const [playbackError, setPlaybackError] = useState(false);
  const [hasVideoStarted, setHasVideoStarted] = useState(false);
  const [hasVideoEnded, setHasVideoEnded] = useState(false);
  const videoRef = useRef(null);
  const hasVideoStartedRef = useRef(false);
  const autoplayAttemptedRef = useRef(false);
  const manualPlayTimerRef = useRef(null);

  useEffect(
    () => () => clearTimeout(manualPlayTimerRef.current),
    []
  );

  useEffect(() => {
    if (phase !== 'loading') return undefined;

    const messageTimer = setInterval(() => {
      setMessageIndex((index) =>
        Math.min(index + 1, LOADING_MESSAGES.length - 1)
      );
    }, MESSAGE_INTERVAL_MS);
    const loadingTimer = setTimeout(() => {
      clearInterval(messageTimer);
      setPhase('blackout');
    }, LOADING_DURATION_MS);

    return () => {
      clearInterval(messageTimer);
      clearTimeout(loadingTimer);
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== 'blackout') return undefined;

    const transitionTimer = setTimeout(() => setPhase('revealed'), 350);
    return () => clearTimeout(transitionTimer);
  }, [phase]);

  const handlePlaybackError = useCallback((error) => {
    if (error?.name === 'NotAllowedError') {
      setNeedsManualPlay(true);
      return;
    }

    if (error?.name !== 'AbortError') {
      setPlaybackError(true);
    }
  }, []);

  const attemptAutoplay = useCallback(
    (video) => {
      if (autoplayAttemptedRef.current) return;
      autoplayAttemptedRef.current = true;
      manualPlayTimerRef.current = setTimeout(() => {
        if (!hasVideoStartedRef.current) setNeedsManualPlay(true);
      }, 800);

      video
        .play()
        .then(() => {
          clearTimeout(manualPlayTimerRef.current);
          hasVideoStartedRef.current = true;
          setHasVideoStarted(true);
          setNeedsManualPlay(false);
          setPlaybackError(false);
        })
        .catch((error) => {
          clearTimeout(manualPlayTimerRef.current);
          handlePlaybackError(error);
        });
    },
    [handlePlaybackError]
  );

  const playVideo = async (restart = false) => {
    const video = videoRef.current;
    if (!video) return;

    if (restart) {
      video.currentTime = 0;
      setHasVideoEnded(false);
    }

    try {
      await video.play();
      hasVideoStartedRef.current = true;
      setHasVideoStarted(true);
      setNeedsManualPlay(false);
      setPlaybackError(false);
    } catch (error) {
      handlePlaybackError(error);
    }
  };

  return (
    <div className="mystery-surprise">
      <AnimatePresence mode="wait" initial={false}>
        {phase === 'blackout' ? (
          <motion.div
            key="archive-blackout"
            className="archive-blackout"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            aria-label="Brief transition"
          />
        ) : phase === 'loading' ? (
          <motion.section
            key="archive-loading"
            className="archive-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            <div className="archive-topbar">
              <span className="archive-code">
                <LockKeyhole size={12} />
                CLASSIFIED // BH-23
              </span>
              <button
                type="button"
                className="archive-return-btn"
                onClick={onBack}
              >
                <ArrowLeft size={13} />
                <span>Arcade</span>
              </button>
            </div>

            <div className="archive-intro">
              <div className="archive-system-label">
                <Terminal size={14} />
                <span>ARCHIVE ACCESS // LEVEL 23</span>
              </div>
              <h2>
                23 years of evolution.
                <br />
                This is what we have achieved.
              </h2>
              <p>One birthday. Many questionable decisions. One final file.</p>
            </div>

            <div className="archive-loading-panel">
              <div className="archive-loading-heading">
                <span>RECOVERY SEQUENCE</span>
                <span>PLEASE STAND BY</span>
              </div>
              <div
                className="archive-progress-track"
                role="progressbar"
                aria-label="Archive recovery progress"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={messageIndex * 25}
              >
                <span className="archive-progress-fill" />
              </div>
              <div className="archive-status-line" aria-live="polite">
                <span className="archive-status-light" />
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={LOADING_MESSAGES[messageIndex]}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.14 }}
                  >
                    {LOADING_MESSAGES[messageIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <div className="archive-footnote">
              <span>ARCHIVE: BHOOMI_23</span>
              <span>STATUS: RESTRICTED</span>
            </div>
          </motion.section>
        ) : (
          <motion.section
            key="archive-revealed"
            className="archive-screen archive-revealed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <div className="archive-topbar">
              <span className="archive-code">
                <CheckCircle2 size={12} />
                FOOTAGE RECOVERED
              </span>
              <button
                type="button"
                className="archive-return-btn"
                onClick={onBack}
              >
                <ArrowLeft size={13} />
                <span>Arcade</span>
              </button>
            </div>

            <h2 className="archive-recovered-title">
              THE BANANA INCIDENT — FOOTAGE RECOVERED
            </h2>

            <div className="archive-video-frame">
              <video
                ref={videoRef}
                className="archive-video"
                src="/assets/videos/operation-banana.mp4"
                controls
                playsInline
                preload="metadata"
                onLoadedMetadata={(event) =>
                  attemptAutoplay(event.currentTarget)
                }
                onPlay={() => {
                  hasVideoStartedRef.current = true;
                  clearTimeout(manualPlayTimerRef.current);
                  setHasVideoStarted(true);
                  setNeedsManualPlay(false);
                  setPlaybackError(false);
                }}
                onEnded={() => setHasVideoEnded(true)}
                onError={() => setPlaybackError(true)}
              />
            </div>

            <div className="archive-video-actions">
              {needsManualPlay && !hasVideoStarted && (
                <button
                  type="button"
                  className="archive-action-btn archive-play-btn"
                  onClick={() => playVideo()}
                >
                  <Play size={14} fill="currentColor" />
                  <span>Play Video</span>
                </button>
              )}
              {hasVideoStarted && (
                <button
                  type="button"
                  className="archive-action-btn archive-replay-btn"
                  onClick={() => playVideo(true)}
                >
                  <RotateCcw size={13} />
                  <span>Replay footage</span>
                </button>
              )}
            </div>

            {playbackError && (
              <p className="archive-playback-error" role="status">
                The footage could not start. Try the video controls or Replay
                footage.
              </p>
            )}

            {hasVideoEnded && (
              <motion.div
                className="archive-postscript"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                role="status"
              >
                Humanity peaked here. Happy 23rd, Bhoomi.
              </motion.div>
            )}
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
