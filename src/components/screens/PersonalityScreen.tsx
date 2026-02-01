import { motion } from 'framer-motion';
import { Award, TrendingUp, Shield, Zap } from 'lucide-react';
import { Screen, ScreenContent } from '../Screen';
import type { UserData } from '../../types';

interface PersonalityScreenProps {
  userData: UserData;
  isActive: boolean;
  onNext: () => void;
}

const personalityIcons: Record<string, typeof Award> = {
  'The Steady Accumulator': TrendingUp,
  'The Risk Taker': Zap,
  'The Conservative': Shield,
  'default': Award,
};

export function PersonalityScreen({ userData, isActive, onNext }: PersonalityScreenProps) {
  const { personality } = userData;
  const IconComponent = personalityIcons[personality.type] || personalityIcons.default;

  return (
    <Screen isActive={isActive} onClick={onNext} background="gradient">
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
            className="text-eyebrow uppercase tracking-wider text-ws-fog mb-8"
          >
            Your investing archetype
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.4, duration: 0.6, type: 'spring', stiffness: 150 }}
            className="relative inline-block mb-8"
          >
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-ws-copper to-ws-sand flex items-center justify-center shadow-lg">
              <div className="w-28 h-28 rounded-full bg-ws-graphite flex items-center justify-center">
                <IconComponent className="w-12 h-12 text-ws-white" />
              </div>
            </div>
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute inset-0 rounded-full bg-gradient-to-br from-ws-copper/30 to-ws-sand/30 blur-xl -z-10"
            />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-3xl font-bold text-ws-white mb-4"
          >
            {personality.type}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-body text-ws-fog max-w-xs mx-auto leading-relaxed"
          >
            {personality.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-8 flex justify-center gap-2"
          >
            {['Tech', 'Growth', 'Long-term'].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs rounded-full bg-ws-copper/20 text-ws-copper border border-ws-copper/30"
              >
                {tag}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </ScreenContent>
    </Screen>
  );
}
