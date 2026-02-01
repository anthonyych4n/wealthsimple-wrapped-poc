import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, ResponsiveContainer } from 'recharts';
import { Screen, ScreenContent } from '../Screen';
import { Card } from '../Card';
import type { UserData } from '../../types';

interface TradingActivityScreenProps {
  userData: UserData;
  isActive: boolean;
  onNext: () => void;
}

const monthlyData = [
  { month: 'J', trades: 3 },
  { month: 'F', trades: 5 },
  { month: 'M', trades: 12 },
  { month: 'A', trades: 4 },
  { month: 'M', trades: 6 },
  { month: 'J', trades: 3 },
  { month: 'J', trades: 2 },
  { month: 'A', trades: 4 },
  { month: 'S', trades: 3 },
  { month: 'O', trades: 2 },
  { month: 'N', trades: 2 },
  { month: 'D', trades: 1 },
];

export function TradingActivityScreen({ userData, isActive, onNext }: TradingActivityScreenProps) {
  const { tradingActivity } = userData;
  const checkFrequency = Math.round((365 * 24) / tradingActivity.portfolioChecks * 10) / 10;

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
            Trading Activity
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="text-center mb-6"
          >
            <span className="text-5xl font-extrabold text-ws-white tabular-nums">
              {tradingActivity.totalTrades}
            </span>
            <span className="text-2xl font-bold text-ws-white ml-2">trades</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="h-28 w-full mb-6"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#8A8785', fontSize: 10 }}
                />
                <Bar
                  dataKey="trades"
                  fill="#FFFFFF"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          <div className="space-y-3">
            <Card delay={0.8} className="flex justify-between items-center py-4">
              <span className="text-ws-fog">Busiest Month</span>
              <span className="text-ws-white font-semibold">
                {tradingActivity.busiestMonth} ({tradingActivity.tradesInBusiestMonth} trades)
              </span>
            </Card>

            <Card delay={0.9} className="flex justify-between items-center py-4">
              <span className="text-ws-fog">Favorite Day</span>
              <span className="text-ws-white font-semibold">{tradingActivity.favoriteDay}</span>
            </Card>

            <Card delay={1} className="flex justify-between items-center py-4">
              <span className="text-ws-fog">Portfolio Checks</span>
              <span className="text-ws-white font-semibold tabular-nums">
                {tradingActivity.portfolioChecks.toLocaleString()} times
              </span>
            </Card>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="text-center text-sm text-ws-fog mt-4"
            >
              That's checking every {checkFrequency} hours!
            </motion.p>
          </div>
        </motion.div>
      </ScreenContent>
    </Screen>
  );
}
