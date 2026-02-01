import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect } from 'react';
import { Screen, ScreenContent } from '../Screen';
import type { UserData } from '../../types';

interface PortfolioValueScreenProps {
  userData: UserData;
  isActive: boolean;
  onNext: () => void;
}

function AnimatedNumber({ value, duration = 1, prefix = '' }: { value: number; duration?: number; prefix?: string }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) =>
    prefix + Math.round(latest).toLocaleString()
  );

  useEffect(() => {
    const controls = animate(count, value, { duration, ease: 'easeOut' });
    return controls.stop;
  }, [count, value, duration]);

  return <motion.span>{rounded}</motion.span>;
}

function CircularProgress({ percentage }: { percentage: number }) {
  const radius = 80;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="relative w-48 h-48 mx-auto mb-8">
      <svg className="w-full h-full transform -rotate-90">
        <circle
          cx="96"
          cy="96"
          r={radius}
          stroke="currentColor"
          strokeWidth="8"
          fill="none"
          className="text-ws-graphite"
        />
        <motion.circle
          cx="96"
          cy="96"
          r={radius}
          stroke="currentColor"
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
          className="text-ws-success"
          initial={{ strokeDasharray: circumference, strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: circumference - (percentage / 100) * circumference }}
          transition={{ duration: 1.5, ease: 'easeOut', delay: 0.5 }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-3xl font-bold text-ws-success"
        >
          +{percentage}%
        </motion.span>
      </div>
    </div>
  );
}

export function PortfolioValueScreen({ userData, isActive, onNext }: PortfolioValueScreenProps) {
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
            className="text-eyebrow uppercase tracking-wider text-ws-fog mb-4"
          >
            Your portfolio grew to
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="text-big-number font-extrabold text-ws-white tabular-nums mb-2"
          >
            $<AnimatedNumber value={userData.portfolioValue} duration={1.5} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-subtext text-ws-success mb-8"
          >
            That's a gain of ${userData.portfolioGain.toLocaleString()} (+{userData.portfolioGainPercent}%)
          </motion.p>

          <CircularProgress percentage={userData.portfolioGainPercent} />
        </motion.div>
      </ScreenContent>
    </Screen>
  );
}
