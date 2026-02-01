import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect } from 'react';
import { Screen, ScreenContent } from '../Screen';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import type { UserData } from '../../types';

interface YearOverviewScreenProps {
  userData: UserData;
  isActive: boolean;
  onNext: () => void;
}

const chartData = [
  { value: 0 },
  { value: 2000 },
  { value: 3500 },
  { value: 5000 },
  { value: 4200 },
  { value: 6800 },
  { value: 8000 },
  { value: 7500 },
  { value: 9200 },
  { value: 10500 },
  { value: 11000 },
  { value: 12450 },
];

function AnimatedNumber({ value, duration = 1 }: { value: number; duration?: number }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) =>
    Math.round(latest).toLocaleString()
  );

  useEffect(() => {
    const controls = animate(count, value, { duration, ease: 'easeOut' });
    return controls.stop;
  }, [count, value, duration]);

  return <motion.span>{rounded}</motion.span>;
}

export function YearOverviewScreen({ userData, isActive, onNext }: YearOverviewScreenProps) {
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
            This year, you invested
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="text-big-number font-extrabold text-ws-white tabular-nums mb-4"
          >
            $<AnimatedNumber value={userData.totalInvested} duration={1.5} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-subtext text-ws-fog mb-8"
          >
            Across {userData.totalTrades} trades
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="h-32 w-full mt-8"
          >
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#FFFFFF"
                  strokeWidth={3}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </motion.div>
      </ScreenContent>
    </Screen>
  );
}
