import { useCallback, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import BootScreen from './components/BootScreen';
import Desktop from './components/Desktop';
import PinScreen from './components/PinScreen';

export default function App() {
  const [hasPassedPin, setHasPassedPin] = useState(false);
  const [isBooted, setIsBooted] = useState(false);
  const handlePinSuccess = useCallback(() => setHasPassedPin(true), []);

  return (
    <AnimatePresence mode="wait">
      {!hasPassedPin ? (
        <PinScreen key="pin-screen" onSuccess={handlePinSuccess} />
      ) : !isBooted ? (
        <BootScreen key="bootscreen" onEnter={() => setIsBooted(true)} />
      ) : (
        <Desktop key="desktop" onRestartBoot={() => setIsBooted(false)} />
      )}
    </AnimatePresence>
  );
}
