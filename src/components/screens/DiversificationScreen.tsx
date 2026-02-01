import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Screen, ScreenContent } from '../Screen';
import { Card } from '../Card';
import type { UserData } from '../../types';

interface DiversificationScreenProps {
  userData: UserData;
  isActive: boolean;
  onNext: () => void;
}

const COLORS = ['#FFFFFF', '#C8704A', '#2DB87B', '#E8E0D4', '#8A8785', '#E05D50'];

export function DiversificationScreen({ userData, isActive, onNext }: DiversificationScreenProps) {
  const { diversification } = userData;

  const geographyData = [
    { name: 'US', value: diversification.usPercent },
    { name: 'Canadian', value: diversification.canadianPercent },
  ];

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
            Your portfolio diversity
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="relative w-40 h-40 mx-auto mb-6"
          >
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={geographyData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {geographyData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-3xl font-bold text-ws-white">{diversification.score}</div>
                <div className="text-xs text-ws-fog">/10</div>
              </div>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-subtext text-ws-white mb-6"
          >
            Diversity Score
          </motion.p>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <Card delay={0.8} className="text-center py-4">
              <p className="text-2xl font-bold text-ws-white">{diversification.totalStocks}</p>
              <p className="text-xs text-ws-fog">Stocks</p>
            </Card>
            <Card delay={0.9} className="text-center py-4">
              <p className="text-2xl font-bold text-ws-copper">{diversification.totalSectors}</p>
              <p className="text-xs text-ws-fog">Sectors</p>
            </Card>
          </div>

          <Card delay={1} className="py-4">
            <div className="flex justify-between items-center mb-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-ws-white" />
                <span className="text-sm text-ws-fog">US Markets</span>
              </div>
              <span className="text-sm font-semibold text-ws-white">{diversification.usPercent}%</span>
            </div>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-ws-copper" />
                <span className="text-sm text-ws-fog">Canadian Markets</span>
              </div>
              <span className="text-sm font-semibold text-ws-white">{diversification.canadianPercent}%</span>
            </div>
          </Card>
        </motion.div>
      </ScreenContent>
    </Screen>
  );
}
