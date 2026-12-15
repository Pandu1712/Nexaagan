import React from 'react';

/**
 * AnimatedCounter
 * Smoothly counts numbers from 0 up to their target value whenever scrolled
 * into the viewport (both scrolling down and scrolling back up), while keeping
 * prefixes, commas, decimals, and suffixes intact (e.g., "100+", "3 Million",
 * "1,000+", "Class 8").
 */
export default function AnimatedCounter({ value, duration = 1800, className = '' }) {
  const str = String(value ?? '');
  const match = str.match(/^([^\d]*)([\d,]+(?:\.\d+)?)(.*)$/);

  const parsed = React.useMemo(() => {
    if (!match) return null;
    const prefix = match[1] || '';
    const rawNumStr = match[2] || '';
    const suffix = match[3] || '';
    const hasCommas = rawNumStr.includes(',');
    const cleanNumStr = rawNumStr.replace(/,/g, '');
    const targetNum = parseFloat(cleanNumStr);
    if (isNaN(targetNum)) return null;
    const decimalPlaces = cleanNumStr.includes('.')
      ? cleanNumStr.split('.')[1].length
      : 0;
    return { prefix, suffix, hasCommas, targetNum, decimalPlaces };
  }, [str]);

  const formatValue = React.useCallback(
    (num) => {
      if (!parsed) return str;
      const fixed = num.toFixed(parsed.decimalPlaces);
      if (parsed.hasCommas) {
        const parts = fixed.split('.');
        parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        return `${parsed.prefix}${parts.join('.')}${parsed.suffix}`;
      }
      return `${parsed.prefix}${fixed}${parsed.suffix}`;
    },
    [parsed, str]
  );

  const [displayValue, setDisplayValue] = React.useState(() =>
    parsed ? formatValue(0) : str
  );
  const ref = React.useRef(null);

  React.useEffect(() => {
    if (!parsed) {
      setDisplayValue(str);
      return;
    }

    const { targetNum, decimalPlaces } = parsed;
    if (targetNum === 0) {
      setDisplayValue(formatValue(0));
      return;
    }

    // Respect reduced-motion preferences: show the final figure immediately
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setDisplayValue(formatValue(targetNum));
      return;
    }

    let animationFrameId = null;

    const startAnimation = () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }

      const startTime = performance.now();
      const isSmallInteger = decimalPlaces === 0 && targetNum > 0 && targetNum <= 20;
      const effectiveDuration = targetNum === 1 ? 650 : duration;

      const step = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / effectiveDuration, 1);

        let currentNum;
        if (progress >= 1) {
          currentNum = targetNum;
        } else if (isSmallInteger) {
          // Evenly step small integers (e.g. 0 -> 1 -> 2 -> 3, Class 0 -> Class 8)
          // so each increment is clearly visible instead of finishing in < 0.4s.
          currentNum = Math.floor(targetNum * progress);
        } else {
          // Ease-out quadratic keeps the middle-to-end ticks clearly visible
          const easeOutQuad = 1 - Math.pow(1 - progress, 2);
          currentNum = targetNum * easeOutQuad;
        }

        setDisplayValue(formatValue(currentNum));

        if (progress < 1) {
          animationFrameId = requestAnimationFrame(step);
        } else {
          setDisplayValue(formatValue(targetNum));
        }
      };

      animationFrameId = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            startAnimation();
          } else {
            if (animationFrameId) {
              cancelAnimationFrame(animationFrameId);
            }
            setDisplayValue(formatValue(0));
          }
        });
      },
      { threshold: 0.2 }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      if (currentRef) {
        observer.unobserve(currentRef);
      }
      observer.disconnect();
    };
  }, [parsed, str, duration, formatValue]);

  return (
    <span ref={ref} className={`inline-block tabular-nums ${className}`}>
      {displayValue}
    </span>
  );
}
