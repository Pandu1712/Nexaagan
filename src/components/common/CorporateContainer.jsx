import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BUTTONS, SURFACES, TYPOGRAPHY } from '../../styles/designSystem';

/**
 * Reusable responsive enterprise container (max-width 1680px).
 */
export function Container({ children, className = '' }) {
  return <div className={`container-custom ${className}`}>{children}</div>;
}

/**
 * Reusable full-width section wrapper with consistent corporate spacing and background variants.
 */
export function SectionContainer({
  children,
  bg = 'white',
  compact = false,
  className = '',
  id,
  ariaLabel,
}) {
  const bgMap = {
    white: 'bg-white text-slate-800',
    muted: 'bg-[#F4F7FB] text-slate-800',
    slate: 'bg-slate-50 text-slate-800',
    navy: 'bg-[#0A224E] text-white',
  };

  const spacingClass = compact ? 'py-6 sm:py-10' : 'py-10 sm:py-14 lg:py-16';

  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={`w-full overflow-hidden ${spacingClass} ${bgMap[bg] || bgMap.white} ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}

/**
 * Reusable corporate section header with optional eyebrow pill, title, and subtitle.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  dark = false,
  className = '',
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={`space-y-2.5 max-w-3xl ${className}`}
    >
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full ${TYPOGRAPHY.eyebrow} ${
            dark
              ? 'bg-white/10 text-white border border-white/20'
              : 'bg-[#F4F7FB] text-[#0A224E] border border-[#0A224E]/15'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`${TYPOGRAPHY.h2} ${
          dark ? 'text-white' : 'text-[#0A224E]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`${TYPOGRAPHY.lead} ${
            dark ? 'text-slate-200' : 'text-slate-600'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

/**
 * Reusable corporate card with consistent shadow, border-radius, and hover lift.
 */
export function CorporateCard({
  children,
  variant = 'default',
  className = '',
  hover = true,
}) {
  const variantClass =
    variant === 'soft'
      ? SURFACES.cardSoft
      : variant === 'dark'
      ? SURFACES.cardDark
      : SURFACES.card;

  return (
    <motion.div
      whileHover={hover ? { y: -4 } : undefined}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className={`${variantClass} p-6 sm:p-7 ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Reusable corporate button supporting internal routes, anchor links, and button clicks.
 */
export function CorporateButton({
  children,
  variant = 'primary',
  to,
  href,
  onClick,
  type = 'button',
  className = '',
}) {
  const variantClass = BUTTONS[variant] || BUTTONS.primary;
  const classes = `${variantClass} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
