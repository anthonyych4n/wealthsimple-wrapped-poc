import { motion, AnimatePresence } from 'framer-motion';
import type { ReactNode } from 'react';

interface ScreenProps {
  children: ReactNode;
  isActive: boolean;
  onClick?: () => void;
  className?: string;
  background?: 'dark' | 'gradient' | 'gold' | 'warm';
}

const backgroundClasses = {
  dark: 'bg-ws-dune',
  gradient: 'bg-gradient-to-b from-ws-graphite to-ws-dune',
  gold: 'bg-gradient-to-b from-ws-sand/15 to-ws-dune',
  warm: 'bg-gradient-to-b from-ws-copper/15 to-ws-dune',
};

export function Screen({
  children,
  isActive,
  onClick,
  className = '',
  background = 'dark'
}: ScreenProps) {
  return (
    <AnimatePresence mode="wait">
      {isActive && (
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          onClick={onClick}
          className={`
            absolute inset-0
            ${backgroundClasses[background]}
            text-ws-white
            flex flex-col
            pt-16 pb-8 px-6
            cursor-pointer
            overflow-y-auto
            no-scrollbar
            ${className}
          `}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface ScreenContentProps {
  children: ReactNode;
  centered?: boolean;
  className?: string;
}

export function ScreenContent({
  children,
  centered = true,
  className = ''
}: ScreenContentProps) {
  return (
    <div className={`
      flex-1 flex flex-col
      ${centered ? 'items-center justify-center' : ''}
      ${className}
    `}>
      {children}
    </div>
  );
}

interface ScreenFooterProps {
  children: ReactNode;
  className?: string;
}

export function ScreenFooter({ children, className = '' }: ScreenFooterProps) {
  return (
    <div className={`mt-auto pt-4 ${className}`}>
      {children}
    </div>
  );
}
