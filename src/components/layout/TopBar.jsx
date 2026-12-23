import React from 'react';
import { Mail } from 'lucide-react';
import { companyData } from '../../data/companyData';
import ContactNumbers from '../common/ContactNumbers';

const iconWrap =
  'flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#D4AF37]/15 ring-1 ring-[#D4AF37]/35';
const divider = <span aria-hidden="true" className="h-4 w-px bg-gradient-to-b from-transparent via-[#D4AF37]/50 to-transparent" />;

export default function TopBar({ visible = true }) {
  if (!visible) return null;

  return (
    <div className="relative hidden md:block bg-gradient-to-r from-[#14002A] via-[#2A0650] to-[#14002A] text-[12.5px] text-[#E9DDF3]">
      <div className="container-custom flex items-center justify-center xl:justify-between gap-6 py-2">
        <div className="hidden xl:flex min-w-0 items-center gap-2.5 font-medium tracking-[0.01em] text-[#F5E7C6]">
          <span className="relative flex h-2 w-2 flex-shrink-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D4AF37] opacity-40" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D4AF37]" />
          </span>
          <span className="truncate">24/7/365 Audit-Ready Integrated Facility Management · India</span>
        </div>

        <div className="flex flex-shrink-0 items-center gap-5">
          {/* Call / WhatsApp + Landline */}
          <ContactNumbers
            className="flex items-center gap-x-5 [&>span+span]:border-l [&>span+span]:border-[#D4AF37]/30 [&>span+span]:pl-5"
            groupClassName="gap-x-2"
            linkClassName="font-semibold text-[#FDF8EC] hover:text-[#F3E2B8] transition-colors"
            iconClassName="w-3.5 h-3.5 text-[#E5C158]"
            iconWrapClassName={iconWrap}
            labelClassName="hidden xl:inline text-[#CDBBDD]"
          />

          {divider}

          {/* Email */}
          <a
            href={`mailto:${companyData.headquarters.email}`}
            className="group flex items-center gap-2 transition-colors"
          >
            <span className={iconWrap} aria-hidden="true">
              <Mail className="w-3.5 h-3.5 text-[#E5C158]" />
            </span>
            <span className="font-semibold text-[#FDF8EC] group-hover:text-[#F3E2B8] transition-colors">
              {companyData.headquarters.email}
            </span>
          </a>
        </div>
      </div>
      <div aria-hidden="true" className="h-px bg-gradient-to-r from-transparent via-[#D4AF37]/45 to-transparent" />
    </div>
  );
}
