import { useState } from 'react';
import { AppIcon } from './AppIcon';

export default function DesktopIcon({ app, onOpen }) {
  const [isSelected, setIsSelected] = useState(false);

  const handleClick = (e) => {
    e.stopPropagation();
    setIsSelected(true);
    // Directly open on click for intuitive web/touch usability
    onOpen(app);
  };

  return (
    <button
      type="button"
      className={`desktop-icon-btn ${isSelected ? 'selected' : ''}`}
      onClick={handleClick}
      onBlur={() => setIsSelected(false)}
      title={app.description}
    >
      <div className="desktop-icon-box">
        <AppIcon iconType={app.iconType} size={24} strokeWidth={2} />
      </div>
      <span className="desktop-icon-label">{app.name}</span>
    </button>
  );
}
