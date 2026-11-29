import { useCallback, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Maximize2 } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/galleryData';
import Lightbox from '../components/Lightbox';
import '../styles/gallery.css';

function shuffleItems(items) {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [
      shuffled[swapIndex],
      shuffled[index],
    ];
  }

  return shuffled;
}

export default function GalleryApp() {
  const [items] = useState(() => shuffleItems(GALLERY_ITEMS));
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [failedItemIds, setFailedItemIds] = useState(() => new Set());

  const visibleItems = useMemo(
    () => items.filter((item) => !failedItemIds.has(item.id)),
    [items, failedItemIds]
  );
  const visiblePhotos = useMemo(
    () => visibleItems.filter((item) => item.type === 'photo'),
    [visibleItems]
  );

  const handleMediaError = useCallback((itemId) => {
    setFailedItemIds((previousIds) => new Set(previousIds).add(itemId));
  }, []);

  const handlePrev = useCallback(() => {
    if (visiblePhotos.length === 0) return;
    setSelectedIndex((previousIndex) =>
      previousIndex === 0 ? visiblePhotos.length - 1 : previousIndex - 1
    );
  }, [visiblePhotos.length]);

  const handleNext = useCallback(() => {
    if (visiblePhotos.length === 0) return;
    setSelectedIndex((previousIndex) =>
      previousIndex === visiblePhotos.length - 1 ? 0 : previousIndex + 1
    );
  }, [visiblePhotos.length]);

  const handleClose = useCallback(() => setSelectedIndex(null), []);

  return (
    <div className="gallery-shell">
      <header className="gallery-header">
        <div className="gallery-heading-group">
          <h2 className="gallery-title">Why do I look so good..hihihihihi ♡</h2>
          <p className="gallery-subtitle">
            Some moments are too lovely to leave in a camera roll.
          </p>
        </div>
      </header>

      <AnimatePresence mode="wait">
        <motion.div
          key="scrapbook"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
        >
          {visibleItems.length > 0 ? (
            <div className="gallery-grid">
              {visibleItems.map((item, index) => {
                const cardClassName = `polaroid-card polaroid-card--${item.size || 'regular'}`;
                const cardStyle = {
                  rotate: item.tilt || 0,
                  scale: item.scale || 1,
                };

                if (item.type === 'video') {
                  return (
                    <motion.article
                      key={item.id}
                      className={cardClassName}
                      style={cardStyle}
                      whileHover={{ scale: 1.03, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                    >
                      <span className="polaroid-tape" aria-hidden="true" />
                      <div className="polaroid-frame">
                        <video
                          className="polaroid-img"
                          src={item.src}
                          controls
                          preload="none"
                          playsInline
                          aria-label={`Video ${index + 1}`}
                          onError={() => handleMediaError(item.id)}
                        />
                      </div>
                      <div className="polaroid-footer">
                        <span className="polaroid-caption">{item.caption || ''}</span>
                        <span className="polaroid-index">
                          #{String(index + 1).padStart(2, '0')}
                        </span>
                      </div>
                    </motion.article>
                  );
                }

                const photoIndex = visiblePhotos.findIndex(
                  (photo) => photo.id === item.id
                );

                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    className={cardClassName}
                    style={cardStyle}
                    whileHover={{ scale: 1.03, rotate: 0 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                    onClick={() => setSelectedIndex(photoIndex)}
                    aria-label={`View photo ${photoIndex + 1}`}
                  >
                    <span className="polaroid-tape" aria-hidden="true" />
                    <div className="polaroid-frame">
                      <img
                        src={item.src}
                        alt={item.caption || `Photo ${photoIndex + 1}`}
                        className="polaroid-img"
                        loading="lazy"
                        decoding="async"
                        onError={() => handleMediaError(item.id)}
                      />
                      <span className="polaroid-zoom-hint" aria-hidden="true">
                        <Maximize2 size={12} />
                      </span>
                    </div>
                    <div className="polaroid-footer">
                      <span className="polaroid-caption">{item.caption || ''}</span>
                      <span className="polaroid-index">
                        #{String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          ) : (
            <div className="gallery-empty-state">
              <div className="gallery-empty-icon">
                <Camera size={24} />
              </div>
              <h3 className="gallery-empty-title">No photographs are available</h3>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {selectedIndex !== null && (
          <Lightbox
            photos={visiblePhotos}
            currentIndex={selectedIndex}
            onClose={handleClose}
            onPrev={handlePrev}
            onNext={handleNext}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
