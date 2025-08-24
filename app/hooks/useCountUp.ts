"use client";

import { useEffect, useRef, useState } from 'react';

interface UseCountUpOptions {
  end: number;
  duration?: number; // in milliseconds
  start?: number;
  delay?: number; // in milliseconds
  threshold?: number; // IntersectionObserver threshold
}

const useCountUp = ({ end, duration = 2000, start = 0, delay = 0, threshold = 0.5 }: UseCountUpOptions) => {
  const [count, setCount] = useState(start);
  const ref = useRef<HTMLDivElement>(null);
  const animationFrame = useRef<number | null>(null);
  const startTime = useRef<number | null>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          startTime.current = null;
          
          const animate = (currentTime: DOMHighResTimeStamp) => {
            if (!startTime.current) startTime.current = currentTime;
            const progress = (currentTime - startTime.current) / duration;
            const currentCount = Math.min(progress, 1) * (end - start) + start;
            setCount(Math.floor(currentCount));

            if (progress < 1) {
              animationFrame.current = requestAnimationFrame(animate);
            } else {
              setCount(end);
              hasAnimated.current = true;
            }
          };

          const startAnimation = () => {
            animationFrame.current = requestAnimationFrame(animate);
          };

          if (delay > 0) {
            const timeoutId = setTimeout(startAnimation, delay);
            return () => clearTimeout(timeoutId);
          } else {
            startAnimation();
          }
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
      }
    };
  }, [end, duration, start, delay, threshold]);

  return { count, ref };
};

export default useCountUp;
