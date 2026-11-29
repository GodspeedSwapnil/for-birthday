import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import BootScreen from './components/BootScreen';
import Desktop from './components/Desktop';

export default function App() {
  const [isBooted, setIsBooted] = useState(false);

  return (
    <AnimatePresence mode="wait">
      {!isBooted ? (
        <BootScreen key="bootscreen" onEnter={() => setIsBooted(true)} />
      ) : (
        <Desktop key="desktop" onRestartBoot={() => setIsBooted(false)} />
      )}
    </AnimatePresence>
  );
}
