import { motion } from 'framer-motion';
import { Rocket, Share2, RotateCcw } from 'lucide-react';
import { Screen, ScreenContent, ScreenFooter } from '../Screen';
import type { UserData } from '../../types';

interface LookingAheadScreenProps {
  userData: UserData;
  isActive: boolean;
  onNext: () => void;
  onRestart: () => void;
}

export function LookingAheadScreen({ userData, isActive, onNext, onRestart }: LookingAheadScreenProps) {
  return (
    <Screen isActive={isActive} onClick={onNext} background="gold">
      <ScreenContent>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center w-full"
        >
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mb-8"
          >
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="inline-block"
            >
              <div className="w-24 h-24 rounded-full bg-ws-white/10 flex items-center justify-center">
                <Rocket className="w-12 h-12 text-ws-white" />
              </div>
            </motion.div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-headline font-bold mb-4"
          >
            Ready for {userData.year + 1}?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-subtext text-ws-fog mb-12"
          >
            Keep building your wealth
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="space-y-4"
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                onNext();
              }}
              className="btn-primary w-full flex items-center justify-center gap-3"
            >
              <Share2 className="w-5 h-5" />
              Share My Wrapped
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onRestart();
              }}
              className="btn-secondary w-full flex items-center justify-center gap-3"
            >
              <RotateCcw className="w-5 h-5" />
              Start Over
            </button>
          </motion.div>
        </motion.div>
      </ScreenContent>

      <ScreenFooter>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="text-center text-xs text-ws-fog"
        >
          Wealthsimple Wrapped {userData.year}
        </motion.p>
      </ScreenFooter>
    </Screen>
  );
}
