import { motion } from 'framer-motion';
import { Sun, X, Bell } from 'lucide-react';

export default function Notification({ onClose }) {
  return (
    <motion.div
      className="birthday-toast"
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -15, scale: 0.95 }}
      transition={{ type: 'spring', damping: 20, stiffness: 300 }}
    >
      <div className="toast-header">
        <div className="toast-header-left">
          <Bell size={13} />
          <span>BHOOMIOS NEWSFLASH</span>
        </div>
        <button
          type="button"
          className="toast-close-btn"
          onClick={onClose}
          aria-label="Close notification"
        >
          <X size={13} />
        </button>
      </div>

      <div className="toast-body">
        <div className="toast-icon-sun">
          <Sun size={20} />
        </div>
        <div>
          <div className="toast-content-title">Atmospheric Alert ☀️</div>
          <div className="toast-content-text">
            Yoooooooooo: Bhoomi turns 23. High time you work on yourself(Jokessss😁😁).
          </div>
        </div>
      </div>
    </motion.div>
  );
}
