import { useState, useCallback, useEffect, useRef } from 'react';
import { SCREEN_COUNT } from '../data/mockData';

interface UseScreenTransitionOptions {
  autoAdvance?: boolean;
  autoAdvanceDelay?: number;
  onScreenChange?: (index: number) => void;
}

export function useScreenTransition(options: UseScreenTransitionOptions = {}) {
  const { 
    autoAdvance = false, 
    autoAdvanceDelay = 3000,
    onScreenChange 
  } = options;
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoAdvancing, setIsAutoAdvancing] = useState(autoAdvance);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => {
      const next = Math.min(prev + 1, SCREEN_COUNT - 1);
      onScreenChange?.(next);
      return next;
    });
  }, [onScreenChange]);

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prev) => {
      const next = Math.max(prev - 1, 0);
      onScreenChange?.(next);
      return next;
    });
  }, [onScreenChange]);

  const goTo = useCallback((index: number) => {
    const clampedIndex = Math.max(0, Math.min(index, SCREEN_COUNT - 1));
    setCurrentIndex(clampedIndex);
    onScreenChange?.(clampedIndex);
  }, [onScreenChange]);

  const restart = useCallback(() => {
    setCurrentIndex(0);
    onScreenChange?.(0);
  }, [onScreenChange]);

  const toggleAutoAdvance = useCallback(() => {
    setIsAutoAdvancing((prev) => !prev);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      switch (event.key) {
        case 'ArrowRight':
        case ' ':
        case 'Enter':
          event.preventDefault();
          goToNext();
          break;
        case 'ArrowLeft':
          event.preventDefault();
          goToPrevious();
          break;
        case 'Home':
          event.preventDefault();
          restart();
          break;
        case 'End':
          event.preventDefault();
          goTo(SCREEN_COUNT - 1);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNext, goToPrevious, restart, goTo]);

  useEffect(() => {
    if (!isAutoAdvancing) return;
    if (currentIndex >= SCREEN_COUNT - 1) {
      setIsAutoAdvancing(false);
      return;
    }

    const timer = setTimeout(() => {
      goToNext();
    }, autoAdvanceDelay);

    return () => clearTimeout(timer);
  }, [isAutoAdvancing, currentIndex, autoAdvanceDelay, goToNext]);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  }, []);

  const handleTouchEnd = useCallback((e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;

    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    
    const deltaX = touchEndX - touchStartX.current;
    const deltaY = touchEndY - touchStartY.current;

    const minSwipeDistance = 50;

    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > minSwipeDistance) {
      if (deltaX < 0) {
        goToNext();
      } else {
        goToPrevious();
      }
    }

    touchStartX.current = null;
    touchStartY.current = null;
  }, [goToNext, goToPrevious]);

  return {
    currentIndex,
    totalScreens: SCREEN_COUNT,
    isAutoAdvancing,
    goToNext,
    goToPrevious,
    goTo,
    restart,
    toggleAutoAdvance,
    handleTouchStart,
    handleTouchEnd,
    isFirstScreen: currentIndex === 0,
    isLastScreen: currentIndex === SCREEN_COUNT - 1,
  };
}
