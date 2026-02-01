import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
  onClick?: () => void;
  delay?: number;
}

export function Card({
  children,
  className = '',
  interactive = false,
  onClick,
  delay = 0
}: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        ease: 'easeOut',
        delay
      }}
      whileHover={interactive ? { scale: 1.01, boxShadow: '0 8px 32px rgba(50, 48, 47, 0.2)' } : undefined}
      whileTap={interactive ? { scale: 0.98 } : undefined}
      onClick={onClick}
      className={`
        bg-ws-graphite rounded-card p-6 shadow-card
        ${interactive ? 'cursor-pointer transition-shadow duration-200 hover:shadow-card-hover' : ''}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}

interface CardHeaderProps {
  children: ReactNode;
  className?: string;
}

export function CardHeader({ children, className = '' }: CardHeaderProps) {
  return (
    <div className={`mb-4 ${className}`}>
      {children}
    </div>
  );
}

interface CardBodyProps {
  children: ReactNode;
  className?: string;
}

export function CardBody({ children, className = '' }: CardBodyProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}

interface CardFooterProps {
  children: ReactNode;
  className?: string;
}

export function CardFooter({ children, className = '' }: CardFooterProps) {
  return (
    <div className={`mt-4 pt-4 border-t border-ws-sand/30 ${className}`}>
      {children}
    </div>
  );
}

interface StatCardProps {
  label: string;
  value: string | number;
  subtext?: string;
  valueColor?: 'default' | 'success' | 'copper';
  className?: string;
  delay?: number;
}

export function StatCard({
  label,
  value,
  subtext,
  valueColor = 'default',
  className = '',
  delay = 0
}: StatCardProps) {
  const colorClasses = {
    default: 'text-ws-white',
    success: 'text-ws-success',
    copper: 'text-gradient-copper',
  };

  return (
    <Card className={className} delay={delay}>
      <p className="text-eyebrow uppercase text-ws-fog tracking-wider mb-2">
        {label}
      </p>
      <p className={`text-3xl font-bold tabular-nums ${colorClasses[valueColor]}`}>
        {value}
      </p>
      {subtext && (
        <p className="text-sm text-ws-fog mt-1">
          {subtext}
        </p>
      )}
    </Card>
  );
}
