import { AppIcon } from '../components/AppIcon';
import { Hammer, Sparkles } from 'lucide-react';

export default function PlaceholderApp({ app }) {
  return (
    <div className="placeholder-view">
      <div className="placeholder-badge">
        <Hammer size={12} />
        <span>MODULE UNDER DEVELOPMENT</span>
      </div>

      <div className="placeholder-icon-wrap">
        <AppIcon iconType={app.iconType} size={36} strokeWidth={1.8} />
      </div>

      <h2 className="placeholder-title">{app.name}</h2>
      <div className="placeholder-tagline">{app.tagline}</div>

      <p className="placeholder-desc">{app.description}</p>

      <div className="placeholder-loader-box">
        <div className="placeholder-loader-header">
          <span>{app.status}</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <Sparkles size={11} color="#8e2b43" />
            <span>23.0%</span>
          </span>
        </div>
        <div className="placeholder-progress-bar">
          <div className="placeholder-progress-anim" />
        </div>
        <div className="placeholder-note">
          Status: Compiling heartfelt components for Bhoomi...
        </div>
      </div>
    </div>
  );
}
