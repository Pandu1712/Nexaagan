import React from 'react';
import { Mail } from 'lucide-react';
import { companyData } from '../../data/companyData';
import ContactNumbers from '../common/ContactNumbers';

export default function TopBar({ visible = true }) {
  if (!visible) return null;

  return (
    <div className="bg-gradient-to-r from-[#14002A] via-[#240046] to-[#14002A] text-[#F3EAF3] text-xs py-1.5 border-b border-white/5 transition-all hidden md:block">
      <div className="container-custom flex items-center justify-between gap-4">
        <div className="flex items-center space-x-2 text-[11px] font-medium text-[#F5E7C6]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] inline-block" />
          <span>24/7/365 Audit-Ready Integrated Facility Management · India</span>
        </div>

        <div className="flex items-center space-x-6 flex-shrink-0">
          {/* Call / WhatsApp + Landline */}
          <ContactNumbers
            className="flex items-center gap-x-5 text-[#F3EAF3]"
            linkClassName="font-semibold text-[#FDF8EC] hover:text-[#F3E2B8] transition-colors"
            iconClassName="w-3.5 h-3.5 text-[#D4AF37]"
            labelClassName="text-[#F3EAF3]"
          />

          {/* Email */}
          <a
            href={`mailto:${companyData.headquarters.email}`}
            className="flex items-center text-[#F3EAF3] hover:text-[#F3E2B8] transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-[#D4AF37] mr-1.5" />
            <span className="font-semibold text-[#FDF8EC]">{companyData.headquarters.email}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
