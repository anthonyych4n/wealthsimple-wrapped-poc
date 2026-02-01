import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { Screen, ScreenContent } from '../Screen';
import type { UserData } from '../../types';

interface TopStockScreenProps {
  userData: UserData;
  isActive: boolean;
  onNext: () => void;
}

export function TopStockScreen({ userData, isActive, onNext }: TopStockScreenProps) {
  const { topStock } = userData;

  return (
    <Screen isActive={isActive} onClick={onNext} background="dark">
      <ScreenContent>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center w-full"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-eyebrow uppercase tracking-wider text-ws-fog mb-6"
          >
            Your MVP stock
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="relative inline-block mb-6"
          >
            <motion.div
              animate={{
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatDelay: 1,
              }}
              className="absolute -top-4 -right-4"
            >
              <Sparkles className="w-8 h-8 text-ws-copper" />
            </motion.div>
            <div className="text-6xl font-extrabold text-ws-copper">
              {topStock.ticker}
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-xl text-ws-white mb-4"
          >
            {topStock.name}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
            className="text-big-number font-extrabold text-ws-success tabular-nums mb-4"
          >
            +{topStock.gainPercent}%
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-subtext text-ws-fog"
          >
            Your best performer made you ${topStock.gainAmount.toLocaleString()}
          </motion.p>
        </motion.div>
      </ScreenContent>
    </Screen>
  );
}
