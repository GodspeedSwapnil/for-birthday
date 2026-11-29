import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function Lightbox({
  photos,
  currentIndex,
  onClose,
  onPrev,
  onNext,
}) {
  const photo = photos[currentIndex];
  const hasMultiple = photos.length > 1;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && hasMultiple) {
        onPrev();
      } else if (e.key === 'ArrowRight' && hasMultiple) {
        onNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onPrev, onNext, hasMultiple]);

  if (!photo) return null;

  return createPortal(
    <motion.div
      className="lightbox-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
    >
      <motion.div
        className="lightbox-dialog"
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 10 }}
        transition={{ type: 'spring', damping: 24, stiffness: 320 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="lightbox-topbar">
          <span className="lightbox-counter">
            {currentIndex + 1} / {photos.length}
          </span>
          <button
            type="button"
            className="lightbox-close-btn"
            onClick={onClose}
            aria-label="Close image viewer"
          >
            <X size={16} strokeWidth={2.5} />
          </button>
        </div>

        <div className="lightbox-stage">
          <button
            type="button"
            className="lightbox-nav-btn"
            onClick={onPrev}
            disabled={!hasMultiple}
            aria-label="Previous photo"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="lightbox-image-wrap">
            <img
              key={photo.id}
              src={photo.src}
              alt={photo.caption || `Photo ${currentIndex + 1}`}
              className="lightbox-image"
            />
          </div>

          <button
            type="button"
            className="lightbox-nav-btn"
            onClick={onNext}
            disabled={!hasMultiple}
            aria-label="Next photo"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="lightbox-caption-bar">
          <span className="lightbox-caption-text">
            {photo.caption || `#${String(currentIndex + 1).padStart(2, '0')}`}
          </span>
        </div>

        {hasMultiple && (
          <div className="lightbox-mobile-nav">
            <button
              type="button"
              className="lightbox-nav-btn"
              onClick={onPrev}
              aria-label="Previous photo"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              className="lightbox-nav-btn"
              onClick={onNext}
              aria-label="Next photo"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>,
    document.body
  );
}
