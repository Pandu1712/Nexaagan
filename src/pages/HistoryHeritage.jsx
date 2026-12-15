import { img } from '../data/imageLibrary';
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  History as HistoryIcon,
  Sparkles,
  Award,
  CheckCircle2,
  ArrowRight,
  Building2,
  Users,
  Globe2,
  ShieldCheck,
  Calendar,
  X
} from 'lucide-react';
import Breadcrumbs from '../components/layout/Breadcrumbs';

export default function HistoryHeritage() {


  return (
    <div className="w-full flex flex-col flex-1 bg-transparent text-slate-900 font-sans overflow-hidden">
      {/* Breadcrumbs */}
      <Breadcrumbs
        items={[
          { label: 'About Us', link: '/about' },
          { label: 'History and Heritage' }
        ]}
      />

      {/* ========================================================================= */}
      {/* SECTION 1: HERO - HISTORY AND HERITAGE                                  */}
      {/* ========================================================================= */}
      <section className="pt-3 pb-2 sm:pt-4 sm:pb-3 container-custom">
        <div className="relative rounded-[28px] sm:rounded-[32px] bg-[#3B0764] text-white overflow-hidden shadow-2xl flex flex-col lg:flex-row items-center lg:min-h-[320px] lg:max-h-[360px]">
          {/* Left Hero Card */}
          <div className="p-5 sm:p-7 lg:p-8 lg:w-3/5 z-10">
            <div className="bg-white rounded-3xl p-5 sm:p-6 text-slate-900 shadow-xl max-w-lg space-y-3">
              <div className="flex items-center space-x-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold text-[#240046] bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37]">
                  Join Our Mission
                </span>
                <Link
                  to="/careers"
                  className="text-xs font-bold text-slate-600 hover:text-brand-orange inline-flex items-center gap-1 transition-colors"
                >
                  <span>Careers</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold text-brand-navy tracking-tight leading-tight">
                History and heritage
              </h1>

              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-normal">
                Beginning as a modest one-person cleaning operation in 1900, we've expanded globally, now encompassing a diverse team of over 150 colleagues in facilities management worldwide.
              </p>
            </div>
          </div>

          {/* Right Heritage Graphic / Visual */}
          <div className="lg:w-2/5 w-full relative aspect-[16/9] lg:aspect-auto self-stretch overflow-hidden">
            <img
              src={img.drafting}
              alt="NEXAAGEN Historic Craftsmanship and Heritage"
              className="w-full h-full object-cover object-center brightness-95"
            />
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#3B0764] via-transparent to-transparent pointer-events-none" />
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 3: HUMBLE BEGINNINGS IN 1900 (Premium Royal Purple & Gold)        */}
      {/* ========================================================================= */}
      <section className="py-5 sm:py-8 container-custom">
        <div className="relative bg-[#3B0764] text-[#FDF8EC] rounded-[32px] sm:rounded-[40px] p-6 sm:p-10 lg:p-12 shadow-2xl overflow-hidden space-y-8">
          {/* Subtle Ambient Gold Glows & Dot Texture */}
          <div
            className="absolute inset-0 pointer-events-none opacity-15"
            style={{
              backgroundImage: 'radial-gradient(#D4AF37 1.1px, transparent 1.1px)',
              backgroundSize: '24px 24px',
            }}
          />
          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#D4AF37]/15 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#F5E7C6]/10 blur-3xl pointer-events-none" />

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="relative z-10 text-center space-y-2.5 max-w-3xl mx-auto"
          >
            <span className="inline-flex items-center px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] text-[#240046]">
              Est. 1900 · Founding Heritage
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-[#FDF8EC] tracking-tight leading-tight">
              Humble beginnings in 1900
            </h2>
            <p className="text-sm sm:text-base text-[#F3EAF3] leading-relaxed font-normal">
              Our storied history began in 1900 through the drive and vision of one person, a ladder, mop and bucket.
            </p>
          </motion.div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column: Heritage Founder Portrait Card */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="lg:col-span-5 flex justify-center lg:justify-start"
            >
              <div className="card-fx relative rounded-[28px] sm:rounded-[32px] overflow-hidden shadow-2xl aspect-[4/5] max-h-[450px] w-full max-w-[380px] bg-[#240046] group">
                <img
                  src={img.technicalDrawings}
                  alt="Engineer reviewing technical drawings at a desk"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 sepia-[0.25]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#240046]/90 via-[#240046]/20 to-transparent pointer-events-none" />

                {/* Floating Metallic Gold Heritage Badge */}
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-[#240046]/90 backdrop-blur-md p-3.5 flex items-center justify-between gap-3 shadow-lg">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#D4AF37] block">
                      Founding Era
                    </span>
                    <p className="text-xs sm:text-sm font-heading font-bold text-[#FDF8EC]">
                      One Ladder, Mop &amp; Vision
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-heading font-extrabold bg-gradient-to-r from-[#F3E2B8] to-[#D4AF37] text-[#240046] flex-shrink-0">
                    1900
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Right Column: 3 Interactive Narrative Chapter Cards */}
            <div className="lg:col-span-7 space-y-4">
              {[
                {
                  num: '01',
                  title: 'Founding Vision & Principles',
                  text: 'The history of NEXAAGEN is a remarkable tale of vision, expansion, and adaptation. Founded at the dawn of the 20th century, the company began as a humble window cleaning service, started with just one part-time employee, a ladder, a pail, and a pushcart.',
                },
                {
                  num: '02',
                  title: 'One person and a vision',
                  text: 'A vision of a customer-focused business set the stage for over a century of extraordinary growth and evolution. A founder ahead of their time likely never imagined that this small venture would transform into the global business it is today. Today, NEXAAGEN is a testament to that vision, with a team of over 150 serving over 25 customers.',
                },
                {
                  num: '03',
                  title: 'Reputation built on consistency',
                  text: 'In the early 20th century, marketing was far less formalised than today. The founding approach relied heavily on word-of-mouth and building a solid reputation locally. Customer-centric service remains a core principle of the company to this day.',
                },
              ].map((chapter, idx) => (
                <motion.div
                  key={chapter.num}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.1, ease: 'easeOut' }}
                  whileHover={{ x: 6 }}
                  className="card-fx relative rounded-2xl bg-[#240046]/85 hover:bg-[#2B0452] p-5 sm:p-6 group shadow-lg"
                >
                  <span className="absolute top-0 left-0 bottom-0 w-1 bg-gradient-to-b from-[#F3E2B8] to-[#D4AF37] rounded-l-2xl" />
                  <div className="flex items-start gap-4">
                    <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#F3E2B8] to-[#D4AF37] text-[#240046] font-mono font-extrabold text-xs flex items-center justify-center flex-shrink-0 shadow-sm group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                      {chapter.num}
                    </span>
                    <div className="space-y-1.5">
                      <h3 className="text-base sm:text-lg font-heading font-bold text-[#F3E2B8] tracking-tight">
                        {chapter.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#F3EAF3] leading-relaxed font-normal">
                        {chapter.text}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 4: EVOLUTION & REBRANDING (Screenshot 4)                          */}
      {/* ========================================================================= */}
      <section className="py-3 sm:py-5 container-custom">
        <div className="bg-[#FAF8F5] rounded-[32px] sm:rounded-[40px] p-5 sm:p-7 lg:p-8 border border-slate-100/80 shadow-sm space-y-6">
          <div className="text-center space-y-2 max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-brand-navy tracking-tight leading-tight">
              Expanding horizons & building resilience
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              As the business moved towards its major expansion phases, frontline colleagues were already demonstrating the courage and care that defines us.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Heritage Van Driver Colleague */}
            <div className="lg:col-span-5 flex justify-center lg:justify-start">
              <div className="relative rounded-[24px] sm:rounded-[32px] overflow-hidden shadow-xl aspect-[4/5] max-h-[440px] w-full max-w-[360px] sm:max-w-[380px] border border-slate-100 bg-white group">
                <img
                  src={img.electricianPanel}
                  alt="Service technician working on an electrical panel"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>

            {/* Right Column: 3 Narrative Blocks */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2 pl-4 border-l-2 border-emerald-600">
                <h3 className="text-base sm:text-lg font-heading font-bold text-slate-900">
                  Frontline everyday heroes
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  Our archives recount numerous instances of frontline colleagues demonstrating selfless bravery — stopping their service vans to help citizens in danger, saving lives, and protecting client assets ahead of emergency services. We salute that enduring spirit of service.
                </p>
              </div>

              <div className="space-y-2 pl-4 border-l-2 border-transparent">
                <h3 className="text-base sm:text-lg font-heading font-bold text-slate-900">
                  Modern enterprise consolidation
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  Adapting to evolving customer needs, the firm expanded into office cleaning, property maintenance, security, and specialized technical operations, establishing regional operational hubs across commercial corridors.
                </p>
              </div>

              <div className="space-y-2 pl-4 border-l-2 border-transparent">
                <h3 className="text-base sm:text-lg font-heading font-bold text-slate-900">
                  Organic growth and market reach
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  Through entrepreneurial vigor and disciplined organic growth, the business broadened its market reach, capturing enterprise contracts across banking, industrial manufacturing, and major transport terminals.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 5: 1960S INNOVATION & SCIENTIFIC METHODS (Screenshot 5)           */}
      {/* ========================================================================= */}
      <section className="py-3 sm:py-5 container-custom">
        <div className="bg-[#FAF8F5] rounded-[32px] sm:rounded-[40px] p-5 sm:p-7 lg:p-8 border border-slate-100/80 shadow-sm space-y-6">
          <div className="text-center space-y-1.5 max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-brand-navy tracking-tight leading-tight">
              Pioneering scientific facility methods
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              NEXAAGEN pioneered innovative and scientific methods of cleaning – including dust-removing door mat chemicals and microscopic filtration.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Vintage Street / Headquarters Archival Photo */}
            <div className="lg:col-span-5">
              <div className="relative rounded-[24px] sm:rounded-[32px] overflow-hidden shadow-xl h-[260px] sm:h-[300px] lg:h-[340px] w-full border border-slate-100 bg-white group">
                <img
                  src={img.towers}
                  alt="City office towers"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>

            {/* Right Column: 3 Narrative Blocks */}
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-1.5 pl-4 border-l-2 border-emerald-600">
                <h3 className="text-base sm:text-lg font-heading font-bold text-slate-900">
                  Culture of camaraderie and optimism
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  Archival records celebrate a vibrant workplace culture, where teamwork, good humor, and mutual care created an environment where colleagues took immense pride in their craftsmanship and site leadership.
                </p>
              </div>

              <div className="space-y-1.5 pl-4 border-l-2 border-transparent">
                <h3 className="text-base sm:text-lg font-heading font-bold text-slate-900">
                  Sharing innovations with customers
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  As NEXAAGEN continued to grow and capture market share, the business continuously shared innovations in hygiene chemistry and automated equipment directly with customers to optimize operational expenditure.
                </p>
              </div>

              <div className="space-y-1.5 pl-4 border-l-2 border-transparent">
                <h3 className="text-base sm:text-lg font-heading font-bold text-slate-900">
                  Heading out of economic shifts with strength
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  Under a unified leadership structure, the team navigated complex economic cycles, standing firm in unity and proving that resilient operations are built on reliable partnerships.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 6: OVER 100 YEARS OF INNOVATION (Screenshot 6)                    */}
      {/* ========================================================================= */}
      <section className="py-3 sm:py-5 container-custom">
        <div className="bg-[#FAF8F5] rounded-[32px] sm:rounded-[40px] p-5 sm:p-7 lg:p-8 border border-slate-100/80 shadow-sm space-y-6">
          <div className="text-center space-y-1.5 max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-brand-navy tracking-tight leading-tight">
              Over 100 years of innovation
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              NEXAAGEN's approach to innovative and scientific methods of service delivery has redefined standards for generations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Vintage Newsletter & Supervisor Portraits */}
            <div className="lg:col-span-5 flex justify-center lg:justify-start">
              <div className="relative rounded-[24px] sm:rounded-[32px] overflow-hidden shadow-xl aspect-[4/5] max-h-[440px] w-full max-w-[360px] sm:max-w-[380px] border border-slate-100 bg-white group">
                <img
                  src={img.oneToOne}
                  alt="Two colleagues in discussion"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>

            {/* Right Column: 3 Narrative Blocks */}
            <div className="lg:col-span-7 space-y-5">
              <div className="space-y-1.5 pl-4 border-l-2 border-emerald-600">
                <h3 className="text-base sm:text-lg font-heading font-bold text-slate-900">
                  Service is a science
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  Company archives document dedicated supervisors with 10+ years of tenure declaring that facility service is a science. Meticulously calibrated chemical dilution, ergonomic tools, and contamination prevention protocols were far ahead of their time.
                </p>
              </div>

              <div className="space-y-1.5 pl-4 border-l-2 border-transparent">
                <h3 className="text-base sm:text-lg font-heading font-bold text-slate-900">
                  Dust and moisture capture systems
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  Early technical campaigns engineered barrier mats and electrostatic dust attractors that protected delicate commercial interiors, reducing deep maintenance cycles and preserving building flooring.
                </p>
              </div>

              <div className="space-y-1.5 pl-4 border-l-2 border-transparent">
                <h3 className="text-base sm:text-lg font-heading font-bold text-slate-900">
                  Recognition of our early stars
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  Company newsletters have consistently celebrated frontline excellence, heroic community deeds, and long-service milestones. That tradition lives on directly today in the <Link to="/our-colleagues" className="font-semibold text-slate-900 underline decoration-amber-400 hover:text-brand-orange">NEXAAGEN TRUE Stars</Link> programme.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>


    </div>
  );
}

