import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect } from 'react';
import { PiggyBank, Receipt, Sparkles } from 'lucide-react';
import { Screen, ScreenContent } from '../Screen';
import type { UserData } from '../../types';

interface TaxSavingsScreenProps {
  userData: UserData;
  isActive: boolean;
  onNext: () => void;
}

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

export function TaxSavingsScreen({ userData, isActive, onNext }: TaxSavingsScreenProps) {
  const { tfsaTaxSavings } = userData;

  return (
    <Screen isActive={isActive} onClick={onNext} background="warm">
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
            Tax savings with TFSA
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, type: 'spring', stiffness: 150 }}
            className="relative inline-block mb-8"
          >
            <div className="w-28 h-28 rounded-full bg-ws-success/20 flex items-center justify-center">
              <PiggyBank className="w-14 h-14 text-ws-success" />
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, type: 'spring' }}
              className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-ws-sand flex items-center justify-center"
            >
              <Sparkles className="w-5 h-5 text-ws-dune" />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
            className="text-big-number font-extrabold text-ws-success tabular-nums mb-4"
          >
            $<AnimatedNumber value={tfsaTaxSavings} duration={1.5} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-subtext text-ws-white mb-2"
          >
            Tax you didn't pay this year
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="text-body text-ws-fog mb-8"
          >
            Thanks to your Tax-Free Savings Account
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
            className="flex items-center justify-center gap-3 p-4 rounded-card bg-ws-graphite/50"
          >
            <Receipt className="w-5 h-5 text-ws-success" />
            <span className="text-sm text-ws-fog">
              That's money staying in your pocket, not the CRA's!
            </span>
          </motion.div>
        </motion.div>
      </ScreenContent>
    </Screen>
  );
}
