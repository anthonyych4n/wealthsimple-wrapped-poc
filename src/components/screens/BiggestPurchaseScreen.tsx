import { motion } from 'framer-motion';
import { Calendar, TrendingUp } from 'lucide-react';
import { Screen, ScreenContent } from '../Screen';
import { Card } from '../Card';
import type { UserData } from '../../types';

interface BiggestPurchaseScreenProps {
  userData: UserData;
  isActive: boolean;
  onNext: () => void;
}

export function BiggestPurchaseScreen({ userData, isActive, onNext }: BiggestPurchaseScreenProps) {
  const { biggestPurchase } = userData;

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
            Your biggest bet
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="mb-8"
          >
            <div className="text-4xl font-bold text-ws-white mb-2">
              {biggestPurchase.name}
            </div>
            <div className="text-2xl font-semibold text-ws-fog">
              ({biggestPurchase.ticker})
            </div>
          </motion.div>

          <Card delay={0.6} className="text-left mb-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-ws-white/10 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-ws-white" />
              </div>
              <div>
                <p className="text-sm text-ws-fog">Purchase Date</p>
                <p className="text-lg font-semibold text-ws-white">{biggestPurchase.date}</p>
              </div>
            </div>

            <div className="text-center py-4 border-t border-b border-ws-sand/30">
              <p className="text-sm text-ws-fog mb-1">Amount Invested</p>
              <p className="text-3xl font-bold text-ws-white tabular-nums">
                ${biggestPurchase.amount.toLocaleString()}
              </p>
            </div>

            <div className="flex items-center gap-3 mt-4">
              <div className="w-10 h-10 rounded-full bg-ws-success/20 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-ws-success" />
              </div>
              <div>
                <p className="text-sm text-ws-fog">Current Value</p>
                <p className="text-lg font-semibold text-ws-success">
                  ${biggestPurchase.currentValue.toLocaleString()} (+{biggestPurchase.gainPercent}%)
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </ScreenContent>
    </Screen>
  );
}
