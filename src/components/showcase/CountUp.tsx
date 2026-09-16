import {
  useInView,
  useMotionValue,
  useSpring,
} from 'motion/react';
import {
  useCallback,
  useEffect,
  useRef,
} from 'react';

interface CountUpProps {
  to?: number;
  from?: number;
  direction?: 'up' | 'down';
  delay?: number;
  duration?: number;
  className?: string;
  startWhen?: boolean;
  separator?: string;
  onStart?: () => void;
  onEnd?: () => void;
}

export default function CountUp({
  to = 100,
  from = 0,
  direction = 'up',
  delay = 0,
  duration = 2,
  className = '',
  startWhen = true,
  separator = '',
  onStart,
  onEnd,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);

  const motionValue = useMotionValue(
    direction === 'down' ? to : from
  );

  const safeDuration = Math.max(duration, 0.1);

  const damping = 20 + 40 * (1 / safeDuration);
  const stiffness = 100 * (1 / safeDuration);

  const springValue = useSpring(motionValue, {
    damping,
    stiffness,
  });

  const isInView = useInView(ref, {
    once: true,
    margin: '0px',
  });

  const getDecimalPlaces = (num: number): number => {
    if (!Number.isFinite(num)) {
      return 0;
    }

    const str = String(num);

    if (!str.includes('.')) {
      return 0;
    }

    const decimals = str.split('.')[1];

    return decimals && parseInt(decimals, 10) !== 0
      ? decimals.length
      : 0;
  };

  const maxDecimals = Math.max(
    getDecimalPlaces(from),
    getDecimalPlaces(to)
  );

  const formatValue = useCallback(
    (latest: number) => {
      const safeValue = Number.isFinite(latest)
        ? latest
        : 0;

      const hasDecimals = maxDecimals > 0;

      const options: Intl.NumberFormatOptions = {
        useGrouping: Boolean(separator),
        minimumFractionDigits: hasDecimals
          ? maxDecimals
          : 0,
        maximumFractionDigits: hasDecimals
          ? maxDecimals
          : 0,
      };

      const formattedNumber = Intl.NumberFormat(
        'en-US',
        options
      ).format(safeValue);

      return separator
        ? formattedNumber.replace(/,/g, separator)
        : formattedNumber;
    },
    [maxDecimals, separator]
  );

  useEffect(() => {
    if (!ref.current) return;

    ref.current.textContent = formatValue(
      direction === 'down' ? to : from
    );
  }, [
    from,
    to,
    direction,
    formatValue,
  ]);

  useEffect(() => {
    if (!isInView || !startWhen) {
      return;
    }

    onStart?.();

    const timeoutId = setTimeout(() => {
      motionValue.set(
        direction === 'down'
          ? from
          : to
      );
    }, delay * 1000);

    const durationTimeoutId = setTimeout(() => {
      onEnd?.();
    }, (delay + safeDuration) * 1000);

    return () => {
      clearTimeout(timeoutId);
      clearTimeout(durationTimeoutId);
    };
  }, [
    isInView,
    startWhen,
    motionValue,
    direction,
    from,
    to,
    delay,
    safeDuration,
    onStart,
    onEnd,
  ]);

  useEffect(() => {
    const unsubscribe = springValue.on(
      'change',
      (latest: number) => {
        if (ref.current) {
          ref.current.textContent = formatValue(latest);
        }
      }
    );

    return () => unsubscribe();
  }, [
    springValue,
    formatValue,
  ]);

  return (
    <span
      ref={ref}
      className={className}
    />
  );
}
