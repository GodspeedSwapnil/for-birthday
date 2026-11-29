import { useState, useRef } from 'react';
import { AnimatePresence } from 'framer-motion';
import { APPS_CONFIG } from '../data/apps';
import DesktopIcon from './DesktopIcon';
import AppWindow from './AppWindow';
import Taskbar from './Taskbar';
import Notification from './Notification';
import { Sparkles, Sun } from 'lucide-react';
import '../styles/desktop.css';
import '../styles/window.css';

export default function Desktop({ onRestartBoot }) {
  const [openApps, setOpenApps] = useState([]);
  const [activeAppId, setActiveAppId] = useState(null);
  const [showNotification, setShowNotification] = useState(true);
  const [windowZIndices, setWindowZIndices] = useState({});
  const nextZIndexRef = useRef(20);
  const workspaceRef = useRef(null);

  // Open an application window (without duplicating)
  const handleOpenApp = (app) => {
    setOpenApps((prev) => {
      const exists = prev.find((a) => a.id === app.id);
      if (exists) {
        return prev;
      }
      return [...prev, app];
    });

    handleFocusApp(app.id);
  };

  // Close an application window
  const handleCloseApp = (appId) => {
    setOpenApps((prev) => prev.filter((a) => a.id !== appId));
    if (activeAppId === appId) {
      setOpenApps((remaining) => {
        const nextActive = remaining[remaining.length - 1];
        setActiveAppId(nextActive ? nextActive.id : null);
        return remaining;
      });
    }
  };

  // Bring window to top focus
  const handleFocusApp = (appId) => {
    setActiveAppId(appId);
    nextZIndexRef.current += 1;
    const newZ = nextZIndexRef.current;
    setWindowZIndices((prevIndices) => ({
      ...prevIndices,
      [appId]: newZ,
    }));
  };

  return (
    <div className="desktop-container" ref={workspaceRef}>
      {/* Celebratory Centerpiece Wallpaper */}
      <div className="desktop-wallpaper-hero">
        <div className="wallpaper-tag">
          <Sun size={13} color="#fffdf9" />
          <span>BHOOMIOS 23.0 SPECIAL EDITION</span>
          <Sparkles size={13} color="#fae8eb" />
        </div>
        <h1 className="wallpaper-title">Happy Birthday, Bhoomi! ☀️</h1>
        <p className="wallpaper-subtitle">
          23 looks pretty wonderful on you already.
        </p>
      </div>

      {/* Birthday Notification */}
      <AnimatePresence>
        {showNotification && (
          <Notification onClose={() => setShowNotification(false)} />
        )}
      </AnimatePresence>

      {/* Desktop Workspace & Application Windows */}
      <main className="desktop-workspace">
        {/* Desktop Icons */}
        <div className="desktop-icons-area">
          {APPS_CONFIG.map((app) => (
            <DesktopIcon
              key={app.id}
              app={app}
              onOpen={handleOpenApp}
            />
          ))}
        </div>

        {/* Windows Rendering */}
        <AnimatePresence>
          {openApps.map((app) => (
            <AppWindow
              key={app.id}
              app={app}
              isActive={activeAppId === app.id}
              onFocus={() => handleFocusApp(app.id)}
              onClose={() => handleCloseApp(app.id)}
              zIndex={windowZIndices[app.id] || 20}
              dragConstraintsRef={workspaceRef}
            />
          ))}
        </AnimatePresence>
      </main>

      {/* Taskbar */}
      <Taskbar
        openApps={openApps}
        activeAppId={activeAppId}
        onFocusApp={handleFocusApp}
        onOpenApp={handleOpenApp}
        allApps={APPS_CONFIG}
        onRestartBoot={onRestartBoot}
      />
    </div>
  );
}
