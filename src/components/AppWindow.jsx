import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { X, Minus, Square, Copy } from 'lucide-react';
import { AppIcon } from './AppIcon';
import GalleryApp from '../applications/GalleryApp';
import VoiceApp from '../applications/VoiceApp';
import ThingsApp from '../applications/ThingsApp';
import FunApp from '../applications/FunApp';
import ReadmeApp from '../applications/ReadmeApp';
import LetterApp from '../applications/LetterApp';
import PlaceholderApp from '../applications/PlaceholderApp';

export default function AppWindow({
  app,
  isActive,
  onFocus,
  onClose,
  zIndex,
  dragConstraintsRef,
}) {
  const [isMaximized, setIsMaximized] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const windowRef = useRef(null);

  const toggleMaximize = (e) => {
    e.stopPropagation();
    setIsMaximized(!isMaximized);
  };

  const closeWindow = (e) => {
    e.stopPropagation();
    setIsClosing(true);
    onClose();
  };

  return (
    <motion.div
      ref={windowRef}
      className={`os-window ${isActive ? 'active' : 'inactive'} ${isMaximized ? 'is-maximized' : ''}`}
      style={{
        zIndex,
        left: isMaximized ? undefined : `${app.defaultX}px`,
        top: isMaximized ? undefined : `${app.defaultY}px`,
        width: isMaximized ? undefined : `${app.defaultWidth}px`,
        height: isMaximized ? undefined : `${app.defaultHeight}px`,
      }}
      initial={{ opacity: 0, scale: 0.92, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 12, transition: { duration: 0.18 } }}
      transition={{ type: 'spring', damping: 25, stiffness: 350 }}
      onMouseDown={onFocus}
      onTouchStart={onFocus}
      drag={!isMaximized}
      dragConstraints={dragConstraintsRef}
      dragElastic={0.05}
      dragMomentum={false}
    >
      {/* Retro Title Bar */}
      <div className="os-titlebar" onDoubleClick={toggleMaximize}>
        <div className="os-titlebar-left">
          <span className="os-titlebar-icon">
            <AppIcon iconType={app.iconType} size={15} />
          </span>
          <span className="os-titlebar-text">{app.name}</span>
        </div>

        <div className="os-titlebar-controls" onMouseDown={(e) => e.stopPropagation()}>
          <button
            type="button"
            className="window-btn"
            title="Minimize"
            onClick={closeWindow}
          >
            <Minus size={11} strokeWidth={2.5} />
          </button>
          <button
            type="button"
            className="window-btn"
            title={isMaximized ? 'Restore' : 'Maximize'}
            onClick={toggleMaximize}
          >
            {isMaximized ? <Copy size={10} strokeWidth={2.5} /> : <Square size={10} strokeWidth={2.5} />}
          </button>
          <button
            type="button"
            className="window-btn window-btn-close"
            title="Close"
            onClick={closeWindow}
          >
            <X size={12} strokeWidth={2.5} />
          </button>
        </div>
      </div>

      {/* Window Content */}
      <div className="os-window-content">
        {app.id === 'gallery' ? (
          <GalleryApp />
        ) : app.id === 'voice' ? (
          <VoiceApp />
        ) : app.id === 'twenty-three-things' ? (
          <ThingsApp />
        ) : app.id === 'fun' ? (
          <FunApp />
        ) : app.id === 'readme' ? (
          <ReadmeApp />
        ) : app.id === 'letter' ? (
          <LetterApp isClosing={isClosing} />
        ) : (
          <PlaceholderApp app={app} />
        )}
      </div>

      {/* Window Status Bar */}
      <div className="os-window-statusbar">
        <div className="os-statusbar-item">
          <span>● Ready</span>
        </div>
        <div className="os-statusbar-item">
          <span>BhoomiOS v23.0 • PID: {23000 + (app.defaultWidth || 0)}</span>
        </div>
      </div>
    </motion.div>
  );
}
