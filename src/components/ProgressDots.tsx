import { motion } from 'framer-motion';

interface ProgressDotsProps {
  total: number;
  current: number;
  onDotClick?: (index: number) => void;
}

export function ProgressDots({ total, current, onDotClick }: ProgressDotsProps) {
  return (
    <div className="absolute top-14 left-0 right-0 z-20 flex justify-center gap-1 px-4">
      {Array.from({ length: total }).map((_, index) => (
        <button
          key={index}
          onClick={(e) => {
            e.stopPropagation();
            onDotClick?.(index);
          }}
          className="relative h-1 flex-1 max-w-[40px] rounded-full overflow-hidden bg-ws-fog/30"
          aria-label={`Go to screen ${index + 1}`}
        >
          {index < current && (
            <div className="absolute inset-0 bg-ws-white rounded-full" />
          )}
          {index === current && (
            <motion.div
              className="absolute inset-0 bg-ws-white rounded-full"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 3, ease: 'linear' }}
              style={{ transformOrigin: 'left' }}
            />
          )}
        </button>
      ))}
    </div>
  );
}
