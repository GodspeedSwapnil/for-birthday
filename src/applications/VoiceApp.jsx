import { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, AlertCircle, Sparkles } from 'lucide-react';
import '../styles/voice.css';

const AUDIO_SRC = '/assets/audio/bhoomi-singing.mp3';

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return '00:00';
  }
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function VoiceApp() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'metadata';
    audio.src = AUDIO_SRC;
    audioRef.current = audio;

    const handleLoadedMetadata = () => {
      setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
      setIsLoading(false);
      setHasError(false);
    };

    const handleCanPlay = () => {
      setIsLoading(false);
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime || 0);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    const handlePause = () => {
      setIsPlaying(false);
    };

    const handlePlay = () => {
      setIsPlaying(true);
    };

    const handleError = () => {
      setIsLoading(false);
      setIsPlaying(false);
      setHasError(true);
      setErrorMsg(
        'Recording not found at /assets/audio/bhoomi-singing.mp3 or failed to load.'
      );
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('error', handleError);

    return () => {
      audio.pause();
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('error', handleError);
      audio.removeAttribute('src');
      audio.load();
      audioRef.current = null;
    };
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio || hasError) return;

    if (isPlaying) {
      audio.pause();
      return;
    }

    try {
      setIsLoading(true);
      await audio.play();
      setIsLoading(false);
    } catch {
      setIsLoading(false);
      setIsPlaying(false);
      setHasError(true);
      setErrorMsg(
        'Unable to play this audio file. Please check /assets/audio/bhoomi-singing.mp3.'
      );
    }
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (!audio || hasError || !duration) return;
    const nextTime = Number(e.target.value);
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const statusLabel = hasError
    ? 'Tape Missing'
    : isLoading
      ? 'Loading Tape...'
      : isPlaying
        ? 'Playing'
        : 'Ready';

  return (
    <div className="voice-shell">
      {/* Retro Cassette Artwork */}
      <div className="cassette-deck">
        <div className="cassette-label">
          <div className="cassette-label-top">
            <span className="cassette-side-badge">SIDE A</span>
            <span className="cassette-meta-tag">BHOOMIOS • 23.0 MIN</span>
          </div>

          <div className="cassette-track-info">
            <h2 className="cassette-track-title">
              Sounds of me for a reason ♡
            </h2>
            <p className="cassette-track-subtitle">
              A recording worth keeping.
            </p>
          </div>

          <div className="cassette-window" aria-hidden="true">
            <div className={`cassette-reel ${isPlaying ? 'is-spinning' : ''}`}>
              <span className="cassette-reel-spoke" />
              <span className="cassette-reel-spoke spoke-2" />
              <span className="cassette-reel-spoke spoke-3" />
              <span className="cassette-reel-hub" />
            </div>

            {/* Animated Equalizer */}
            <div className="cassette-bridge">
              {[0, 1, 2, 3, 4].map((bar) => (
                <span
                  key={bar}
                  className={`eq-bar ${isPlaying ? 'is-active' : ''}`}
                />
              ))}
            </div>

            <div className={`cassette-reel ${isPlaying ? 'is-spinning' : ''}`}>
              <span className="cassette-reel-spoke" />
              <span className="cassette-reel-spoke spoke-2" />
              <span className="cassette-reel-spoke spoke-3" />
              <span className="cassette-reel-hub" />
            </div>
          </div>
        </div>

        <div className="cassette-bottom-ridge" aria-hidden="true">
          <span className="cassette-screw" />
          <span className="cassette-screw-label">HIGH BIAS • CHROME 23</span>
          <span className="cassette-screw" />
        </div>
      </div>

      {/* Controls */}
      <div className="voice-controls-panel">
        <div className="voice-seek-row">
          <span className="voice-time">{formatTime(currentTime)}</span>
          <input
            type="range"
            className="voice-range"
            min={0}
            max={duration || 0}
            step="0.1"
            value={Math.min(currentTime, duration || 0)}
            onChange={handleSeek}
            disabled={hasError || !duration}
            aria-label="Audio progress"
          />
          <span className="voice-time">{formatTime(duration)}</span>
        </div>

        <div className="voice-buttons-row">
          <button
            type="button"
            className="voice-play-btn"
            onClick={togglePlay}
            disabled={hasError}
          >
            {isPlaying ? <Pause size={15} /> : <Play size={15} />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>

          <div className={`voice-status-pill ${hasError ? 'is-error' : ''}`}>
            <Volume2 size={13} />
            <span>{statusLabel}</span>
          </div>
        </div>
      </div>

      {hasError && (
        <div className="voice-error-banner" role="alert">
          <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Personal Note */}
      <div className="voice-message-note">
        <Sparkles size={13} />
        <span>Aise hi mujhe gaana sunate rehna. </span>
      </div>
    </div>
  );
}
