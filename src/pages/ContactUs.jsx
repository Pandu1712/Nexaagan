import React from 'react';
import { Phone, Mail, MapPin, Clock, Building2, MessageCircle, ClipboardList, ArrowRight } from 'lucide-react';
import { companyData } from '../data/companyData';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import PageHero from '../components/layout/PageHero';
import SectionTitle from '../components/common/SectionTitle';
import contactHeroImg from '../assets/sectors/commercial-receptionist.jpg';

const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Shree+Nivasam+Mathrusri+Nagar+Miyapur+Hyderabad+500049';

export default function ContactUs() {
  const hq = companyData.headquarters;
  const channels = [
    {
      icon: Phone,
      label: 'Call us',
      value: hq.phone,
      note: 'Speak directly with our operations desk.',
      href: `tel:${hq.phone.replace(/[^0-9+]/g, '')}`,
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: hq.whatsapp,
      note: 'Message us with your requirement.',
      href: `${hq.whatsappLink}?text=${encodeURIComponent('Hello NEXAAGEN Team, I would like to discuss a workforce requirement.')}`,
      external: true,
    },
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
        badge="Global Operations Desk"
        badgeLinkText="Rapid 2-hr response"
        badgeLinkUrl="#contact-form"
        title="Connect With Our Enterprise Advisory Team"
        description="Whether you are preparing a multi-site facility management tender, requesting emergency engineering support, or seeking Net Zero consulting, our global team is ready to assist."
        image={contactHeroImg}
        imageAlt="NEXAAGEN Enterprise Reception and Global Client Service Hub"
        stats={[
          { value: "< 2 Hrs", label: "Response SLA" },
          { value: "24/7/365", label: "Operations Desk" },
          { value: "India", label: "Headquarters" }
        ]}
        primaryCta={{
          text: "Start Inquiry",
          url: "#contact-form",
          isAnchor: true
        }}
        secondaryCta={{
          text: "View Regional Hubs",
          url: "#hubs",
          isAnchor: true
        }}
      />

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
                <p className="flex items-start gap-2.5 text-sm text-white/80 leading-relaxed">
                  <MapPin className="w-4 h-4 mt-0.5 text-[#E5C158] flex-shrink-0" />
                  <span>{hq.address}, {hq.city}, {hq.country}</span>
                </p>
                <p className="flex items-center gap-2.5 text-sm text-white/80">
                  <Clock className="w-4 h-4 text-[#E5C158] flex-shrink-0" />
                  <span>Operations desk: 24 hours, 7 days a week</span>
                </p>
              </div>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="relative inline-flex items-center justify-center gap-2 self-start px-5 py-2.5 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 text-sm font-semibold transition-colors"
              >
                <MapPin className="w-4 h-4" />
                Open in Google Maps
              </a>
            </div>

            {/* Contact channels */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                    {label === 'Workforce request' ? 'Open the form' : 'Contact now'}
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

