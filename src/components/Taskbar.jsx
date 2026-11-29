import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, Clock, Power } from 'lucide-react';
import { AppIcon } from './AppIcon';

export default function Taskbar({
  openApps,
  activeAppId,
  onFocusApp,
  onOpenApp,
  allApps,
  onRestartBoot,
}) {
  const [timeStr, setTimeStr] = useState('');
  const [isStartMenuOpen, setIsStartMenuOpen] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const toggleStartMenu = (e) => {
    e.stopPropagation();
    setIsStartMenuOpen((prev) => !prev);
  };

  return (
    <>
      {/* Start Menu Popup */}
      <AnimatePresence>
        {isStartMenuOpen && (
          <motion.div
            className="start-menu"
            initial={{ opacity: 0, y: 15, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="start-menu-sidebar">
              <Sparkles size={18} />
              <div>
                <div className="start-menu-brand-title">BhoomiOS 23.0</div>
                <div className="start-menu-brand-sub">Birthday Edition</div>
              </div>
            </div>

            <div className="start-menu-list">
              {allApps.map((app) => (
                <button
                  key={app.id}
                  type="button"
                  className="start-menu-item"
                  onClick={() => {
                    onOpenApp(app);
                    setIsStartMenuOpen(false);
                  }}
                >
                  <AppIcon iconType={app.iconType} size={16} />
                  <span>{app.name}</span>
                </button>
              ))}

              <div className="start-menu-divider" />

              <button
                type="button"
                className="start-menu-item"
                onClick={() => {
                  setIsStartMenuOpen(false);
                  onRestartBoot();
                }}
              >
                <Power size={16} />
                <span>Restart BhoomiOS</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Taskbar Bar */}
      <footer className="taskbar" onClick={() => setIsStartMenuOpen(false)}>
        <div className="taskbar-left">
          <button
            type="button"
            className={`start-button ${isStartMenuOpen ? 'menu-open' : ''}`}
            onClick={toggleStartMenu}
          >
            <Sparkles size={16} />
            <span>BhoomiOS</span>
          </button>

          {/* Open Applications Indicators */}
          <div className="taskbar-apps">
            {openApps.map((app) => {
              const isActive = app.id === activeAppId;
              return (
                <button
                  key={app.id}
                  type="button"
                  className={`taskbar-app-item ${isActive ? 'active' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onFocusApp(app.id);
                  }}
                  title={app.name}
                >
                  <AppIcon iconType={app.iconType} size={14} />
                  <span>{app.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer Text */}
        <div className="taskbar-footer-text">
          <span>Made with</span>
          <Heart size={13} className="taskbar-footer-heart" fill="#8e2b43" />
          <span>and questionable amounts of code.</span>
        </div>

        {/* Digital Clock & Tray */}
        <div className="taskbar-right">
          <div className="taskbar-clock-tray">
            <Clock size={13} />
            <span>{timeStr || '12:00:00 PM'}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
