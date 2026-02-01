import { motion } from 'framer-motion';
import { Screen, ScreenContent } from '../Screen';
import type { UserData } from '../../types';

interface WelcomeScreenProps {
  userData: UserData;
  isActive: boolean;
  onNext: () => void;
}

export function WelcomeScreen({ userData, isActive, onNext }: WelcomeScreenProps) {
  return (
    <Screen isActive={isActive} onClick={onNext} background="gradient">
      <ScreenContent>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex flex-col items-center text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="w-20 h-20 mb-8 rounded-2xl bg-ws-sand flex items-center justify-center shadow-lg"
          >
            <span className="text-4xl font-extrabold text-ws-dune">W</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="text-headline font-bold mb-4"
          >
            Your {userData.year} in Investing
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="text-subtext text-ws-fog"
          >
            {userData.name}'s Wealthsimple Wrapped
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.5 }}
            className="mt-12 text-sm text-ws-fog"
          >
            Tap anywhere to continue
          </motion.div>
        </motion.div>
      </ScreenContent>
    </Screen>
  );
}
