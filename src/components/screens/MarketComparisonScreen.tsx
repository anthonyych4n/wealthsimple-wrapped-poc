import { motion } from 'framer-motion';
import { Screen, ScreenContent } from '../Screen';
import type { UserData } from '../../types';

interface MarketComparisonScreenProps {
  userData: UserData;
  isActive: boolean;
  onNext: () => void;
}

interface ComparisonBarProps {
  label: string;
  value: number;
  maxValue: number;
  color: string;
  delay: number;
}

function ComparisonBar({ label, value, maxValue, color, delay }: ComparisonBarProps) {
  const percentage = (value / maxValue) * 100;

  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm text-ws-fog">{label}</span>
        <span className={`text-lg font-bold ${color}`}>+{value}%</span>
      </div>
      <div className="h-3 bg-ws-graphite rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: 'easeOut', delay }}
          className={`h-full rounded-full ${color === 'text-ws-white' ? 'bg-ws-white' : 'bg-ws-fog'}`}
        />
      </div>
    </div>
  );
}

export function MarketComparisonScreen({ userData, isActive, onNext }: MarketComparisonScreenProps) {
  const userReturn = userData.portfolioGainPercent;
  const sp500Return = userData.sp500Return;
  const maxValue = Math.max(userReturn, sp500Return) * 1.1;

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
            {userData.marketBeat > 0 ? 'You beat the market' : 'Market comparison'}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="text-big-number font-extrabold text-ws-white tabular-nums mb-2"
          >
            +{userData.marketBeat}%
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-subtext text-ws-fog mb-12"
          >
            S&P 500 returned {sp500Return}% this year
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="w-full px-4"
          >
            <ComparisonBar
              label="Your Return"
              value={userReturn}
              maxValue={maxValue}
              color="text-ws-white"
              delay={1}
            />
            <ComparisonBar
              label="S&P 500"
              value={sp500Return}
              maxValue={maxValue}
              color="text-ws-fog"
              delay={1.2}
            />
          </motion.div>
        </motion.div>
      </ScreenContent>
    </Screen>
  );
}
