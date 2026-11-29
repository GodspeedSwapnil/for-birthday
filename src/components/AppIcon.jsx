import {
  Camera,
  Volume2,
  Sparkles,
  FileText,
  Gamepad2,
  Mail,
  HardDrive,
  Monitor,
  Heart,
  Folder,
  Terminal,
  Bell,
  Sun,
  Smile,
  Layers,
} from 'lucide-react';

export function AppIcon({ iconType, ...props }) {
  switch (iconType) {
    case 'camera':
      return <Camera {...props} />;
    case 'audio':
      return <Volume2 {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'document':
      return <FileText {...props} />;
    case 'gamepad':
      return <Gamepad2 {...props} />;
    case 'mail':
      return <Mail {...props} />;
    case 'heart':
      return <Heart {...props} />;
    case 'monitor':
      return <Monitor {...props} />;
    case 'folder':
      return <Folder {...props} />;
    case 'terminal':
      return <Terminal {...props} />;
    case 'bell':
      return <Bell {...props} />;
    case 'sun':
      return <Sun {...props} />;
    case 'smile':
      return <Smile {...props} />;
    case 'layers':
      return <Layers {...props} />;
    default:
      return <HardDrive {...props} />;
  }
}
