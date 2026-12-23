import IndiaPresence from '../components/sections/IndiaPresence';
import React from 'react';
import { Phone, Mail, MapPin, Clock, Building2, MessageCircle, ClipboardList, ArrowRight } from 'lucide-react';
import { companyData } from '../data/companyData';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import PageHero from '../components/layout/PageHero';
import SectionTitle from '../components/common/SectionTitle';
import { telHref, whatsappHref } from '../components/common/ContactNumbers';
import SocialLinks from '../components/common/SocialLinks';
import { img } from '../data/imageLibrary';

export default function ContactUs() {
  const hq = companyData.headquarters;
  const waHref = whatsappHref('Hello NEXAAGEN Team, I would like to discuss a workforce requirement.');
  const channels = [
    {
      icon: MapPin,
      label: 'Head office',
      value: hq.fullAddress,
      note: 'Open in Google Maps for directions.',
      href: hq.mapsUrl,
      external: true,
    },
    ...(hq.landline
      ? [{
          icon: Phone,
          label: 'Landline',
          value: hq.landline,
          note: 'Reach our head office during business hours.',
          href: telHref(hq.landline),
        }]
      : []),
    {
      icon: Mail,
      label: 'Email',
      value: hq.email,
      note: 'For tenders, proposals and documents.',
      href: `mailto:${hq.email}`,
    },
    {
      icon: ClipboardList,
      label: 'Workforce request',
      value: 'Share your staffing need',
      note: 'Roles, headcount, shifts and site location.',
      href: '/#contact-form',
    },
  ];

  return (
    <div className="w-full flex flex-col flex-1">
      <Breadcrumbs items={[{ label: 'Contact Us' }]} />

      {/* Enterprise Hero with Photography & Floating Card */}
      <PageHero
        badge="India Operations Desk"
        badgeLinkText="Rapid 2-hr response"
        badgeLinkUrl="#contact-form"
        title="Connect With Our Enterprise Advisory Team"
        description="Whether you are preparing a multi-site facility management tender, requesting emergency engineering support, or seeking Net Zero consulting, our team in India is ready to assist."
        image={img.contactReception}
        imageAlt="NEXAAGEN Enterprise Reception and India Client Service Hub"
        stats={[
          { value: "< 2 Hrs", label: "Response SLA" },
          { value: "24/7/365", label: "Operations Desk" },
          { value: "Hyderabad", label: "Headquarters" }
        ]}
        primaryCta={{
          text: "Start Inquiry",
          url: "#contact-form",
          isAnchor: true
        }}
        secondaryCta={{
          text: "View head office",
          url: "#hubs",
          isAnchor: true
        }}
      />

      <IndiaPresence />

      {/* Headquarters + direct contact channels */}
      <section id="hubs" className="section-padding bg-transparent scroll-mt-28">
        <div className="container-custom">
          <SectionTitle
            badge="India Headquarters"
            title="Talk to Our Team"
            subtitle="Call, WhatsApp or email our Hyderabad headquarters, or share your workforce requirement and we will get back to you."
            align="left"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* HQ card */}
            <div className="lg:col-span-5 relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#3B0764] via-[#2B0548] to-[#1A0033] text-white p-6 sm:p-8 shadow-xl flex flex-col justify-between gap-6">
              <div aria-hidden="true" className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#D4AF37]/20 blur-3xl" />
              <div className="relative space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#F3E2B8] to-[#C59B27] text-[#240046] flex items-center justify-center">
                  <Building2 className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#E5C158]">Registered Headquarters</span>
                  <h3 className="mt-1 text-xl sm:text-2xl font-heading font-bold text-white">Hyderabad, India</h3>
                </div>
                <a href={hq.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2.5 text-sm text-white/90 hover:text-[#F3E2B8] transition-colors">
                  <MapPin className="w-4 h-4 text-[#E5C158] flex-shrink-0 mt-0.5" />
                  <span>{hq.fullAddress}</span>
                </a>
                <p className="flex items-center gap-2.5 text-sm text-white/80">
                  <Clock className="w-4 h-4 text-[#E5C158] flex-shrink-0" />
                  <span>Operations desk: 24 hours, 7 days a week</span>
                </p>
              </div>
              <div className="relative space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#E5C158]">Follow us</span>
                <SocialLinks />
              </div>
            </div>

            {/* Contact channels */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Call + WhatsApp share one number, shown together */}
              <div className="card-fx rounded-3xl bg-white border border-slate-200/80 p-6 shadow-card-subtle hover:-translate-y-1 flex flex-col gap-4">
                <span className="w-11 h-11 rounded-xl bg-[#F3EAF3] text-[#3B0764] flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </span>
                <span>
                  <span className="block text-[11px] font-bold uppercase tracking-widest text-brand-orange">Call / WhatsApp</span>
                  <span className="mt-1 block text-base font-bold text-[#3B0764] break-words">{hq.phone}</span>
                  <span className="mt-1 block text-xs text-slate-500">Call our operations desk or message us your requirement.</span>
                </span>
                <span className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1">
                  <a href={telHref(hq.phone)} className="inline-flex items-center gap-1 text-xs font-bold text-[#3B0764] hover:text-brand-orange transition-colors">
                    <Phone className="w-3.5 h-3.5" />
                    Call now
                  </a>
                  <a href={waHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-bold text-[#3B0764] hover:text-brand-orange transition-colors">
                    <MessageCircle className="w-3.5 h-3.5" />
                    WhatsApp
                  </a>
                </span>
              </div>

              {channels.map(({ icon: Icon, label, value, href, note, external }) => (
                <a
                  key={label}
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group card-fx rounded-3xl bg-white border border-slate-200/80 p-6 shadow-card-subtle hover:-translate-y-1 flex flex-col gap-4"
                >
                  <span className="w-11 h-11 rounded-xl bg-[#F3EAF3] text-[#3B0764] flex items-center justify-center transition-colors group-hover:bg-[#3B0764] group-hover:text-[#F3E2B8]">
                    <Icon className="w-5 h-5" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-bold uppercase tracking-widest text-brand-orange">{label}</span>
                    <span className="mt-1 block text-base font-bold text-[#3B0764] break-words">{value}</span>
                    <span className="mt-1 block text-xs text-slate-500">{note}</span>
                  </span>
                  <span className="mt-auto inline-flex items-center gap-1 text-xs font-bold text-[#3B0764] group-hover:text-brand-orange transition-colors">
                    {label === 'Workforce request' ? 'Open the form' : label === 'Head office' ? 'Get directions' : 'Contact now'}
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

