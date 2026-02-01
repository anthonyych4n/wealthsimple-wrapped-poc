import { motion } from 'framer-motion';
import { CheckCircle2, Target, TrendingUp, Wallet, Calendar } from 'lucide-react';
import { Screen, ScreenContent } from '../Screen';
import type { UserData } from '../../types';

interface MilestonesScreenProps {
  userData: UserData;
  isActive: boolean;
  onNext: () => void;
}

const milestoneIcons = [Target, Wallet, TrendingUp, Calendar];

export function MilestonesScreen({ userData, isActive, onNext }: MilestonesScreenProps) {
  const { milestones, year } = userData;

  return (
    <Screen isActive={isActive} onClick={onNext} background="dark">
      <ScreenContent centered={false} className="py-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-eyebrow uppercase tracking-wider text-ws-fog mb-2 text-center"
          >
            {year} Milestones
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-headline text-center mb-8"
          >
            Achievements Unlocked
          </motion.h2>

          <div className="space-y-4">
            {milestones.map((milestone, index) => {
              const IconComponent = milestoneIcons[index % milestoneIcons.length];
              return (
                <motion.div
                  key={milestone}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.15, duration: 0.4 }}
                  className="flex items-center gap-4 p-4 rounded-card bg-ws-graphite"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.7 + index * 0.15, type: 'spring', stiffness: 150 }}
                    className="flex-shrink-0 w-12 h-12 rounded-full bg-ws-success/20 flex items-center justify-center"
                  >
                    <CheckCircle2 className="w-6 h-6 text-ws-success" />
                  </motion.div>
                  <div className="flex-1">
                    <p className="text-ws-white font-medium">{milestone}</p>
                  </div>
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-ws-white/10 flex items-center justify-center">
                    <IconComponent className="w-5 h-5 text-ws-white" />
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="text-center mt-8"
          >
            <p className="text-ws-fog text-sm">
              {milestones.length} milestones achieved this year!
            </p>
          </motion.div>
        </motion.div>
      </ScreenContent>
    </Screen>
  );
}
