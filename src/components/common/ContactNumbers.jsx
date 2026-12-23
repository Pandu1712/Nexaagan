import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { companyData } from '../../data/companyData';

const hq = companyData.headquarters;

export const telHref = (number) => `tel:${number.replace(/[^0-9+]/g, '')}`;
export const whatsappHref = (text) =>
  text ? `${hq.whatsappLink}?text=${encodeURIComponent(text)}` : hq.whatsappLink;

/**
 * Shared display of the company contact numbers:
 *  - "Call / WhatsApp" mobile number (one number, both actions)
 *  - Landline (only rendered once companyData.headquarters.landline is filled in)
 *
 * `linkClassName` styles the number links, `iconClassName` the icons,
 * `className` the wrapper (defaults to a wrapping inline row).
 */
export default function ContactNumbers({
  className = 'flex flex-wrap items-center gap-x-5 gap-y-1.5',
  linkClassName = 'font-semibold',
  iconClassName = 'w-3.5 h-3.5',
  labelClassName = 'opacity-80',
  showLabels = true,
  iconWrapClassName,
  groupClassName = 'gap-x-1.5',
}) {
  const icon = (Icon) =>
    iconWrapClassName ? (
      <span className={iconWrapClassName} aria-hidden="true"><Icon className={iconClassName} /></span>
    ) : (
      <Icon className={iconClassName} aria-hidden="true" />
    );
  return (
    <div className={className}>
      <span className={`inline-flex flex-wrap items-center gap-y-0.5 ${groupClassName}`}>
        {icon(Phone)}
        {showLabels && <span className={labelClassName}>Call / WhatsApp:</span>}
        <a href={telHref(hq.phone)} className={linkClassName} aria-label={`Call ${hq.phone}`}>
          {hq.phone}
        </a>
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          className={`${linkClassName} inline-flex items-center`}
          aria-label={`WhatsApp ${hq.whatsapp}`}
          title="Chat on WhatsApp"
        >
          <MessageCircle className={iconClassName} aria-hidden="true" />
        </a>
      </span>
      {hq.landline && (
        <span className={`inline-flex items-center ${groupClassName}`}>
          {icon(Phone)}
          {showLabels && <span className={labelClassName}>Landline:</span>}
          <a href={telHref(hq.landline)} className={linkClassName}>
            {hq.landline}
          </a>
        </span>
      )}
    </div>
  );
}
