import { img } from '../data/imageLibrary';
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  CheckCircle2, 
  Heart, 
  Leaf, 
  Users,
  FileCheck2,
  HardHat,
  Sparkles
} from 'lucide-react';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import hvacEngineersImg from '../assets/hero/hero-slide-5.jpg';
import { companyData } from '../data/companyData';

export default function QHSE() {
  return (
    <div className="w-full flex flex-col flex-1 bg-transparent text-slate-900 font-sans overflow-hidden">
      <Breadcrumbs
        items={[
          { label: 'ESG', link: '/esg' },
          { label: 'Quality, Health, Safety and Environment (QHSE)' }
        ]}
      />

      {/* SECTION: WHAT IS QHSE? */}
      <section id="what-is-qhse" className="py-6 sm:py-8 container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Photo of worker in safety gear */}
          <div className="lg:col-span-6">
            <div className="relative rounded-[28px] sm:rounded-[36px] overflow-hidden shadow-2xl aspect-[4/3] lg:aspect-[5/4] border border-slate-100">
              <img
                loading="lazy"
                decoding="async" 
                src={img.qhseAuditHero} 
                alt="NEXAAGEN QHSE Specialist Conducting Facility Safety Audit" 
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Right Column: Description */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-brand-navy tracking-tight leading-tight">
              What is QHSE?
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Quality, Health, Safety and Environment. QHSE is a framework that's used by organisations to manage, measure and evolve performance across these areas. Quality covers the services we provide, while Health concerns the health of our colleagues and everyone who comes into contact with our services. Safety refers to ensuring our colleagues are safe while working, while environment covers the environmental impact of our businesses.
            </p>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              We take a systematic approach to QHSE, adhere to relevant ISO standards, and are committed to continually evolving our approach to these four areas to ensure our actions are always with best practice.
            </p>

            {/* CTA Button */}
            <div className="pt-2">
              <a
                href="#contact-form"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full font-heading font-bold text-sm text-[#240046] bg-gradient-to-r from-[#E5C158] to-[#C59B27] hover:shadow-lg hover:shadow-amber-500/25 transition-all duration-300"
              >
                <span>View our QHSE Policy</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: SAFETY FIRST APPROACH (Screenshot 3) */}
      <section className="py-4 sm:py-6 container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Description */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-xl sm:text-2xl lg:text-[28px] xl:text-[34px] font-heading font-bold text-brand-navy tracking-tight leading-snug">
              <span className="block sm:inline sm:whitespace-nowrap">Safety first approach –</span>{' '}
              <br className="hidden sm:inline" />
              <span className="block sm:inline sm:whitespace-nowrap">the foundation for our operation</span>
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Every day, we want people to return home from work. It's a core sentiment that's reinforced every day. Through comprehensive training and embracing best practices, our teams understand the safest way to work, regardless of whether it's a new site or one they're familiar with, while we also take a very proactive approach to safety on-site, too.
            </p>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              It's essential that we protect our customers' interests, and as part of that commitment, we identify hazards quickly and report them efficiently in order to minimise any risks, ensuring best practice, productivity, resilience and outcomes.
            </p>
          </div>

          {/* Right Column: Photo of Engineer with Hard Hat and Pylon */}
          <div className="lg:col-span-5">
            <div className="relative rounded-[28px] sm:rounded-[36px] overflow-hidden shadow-2xl aspect-[4/3] lg:aspect-[5/4] border border-slate-100">
              <img
                loading="lazy"
                decoding="async" 
                src={hvacEngineersImg} 
                alt="NEXAAGEN Safety First Infrastructure Engineer" 
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: PHYSICAL AND MENTAL HEALTH AND WELLBEING (Screenshot 4) */}
      <section className="py-4 sm:py-6 container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Photo of Smiling Security Officer */}
          <div className="lg:col-span-5">
            <div className="relative rounded-[28px] sm:rounded-[36px] overflow-hidden shadow-2xl aspect-[4/3] lg:aspect-[5/4] border border-slate-100">
              <img
                loading="lazy"
                decoding="async" 
                src="/assets/library/photo-1576765608535-5f04d1e3f289.jpg" 
                alt="Physical and Mental Health and Wellbeing Specialist" 
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          {/* Right Column: Description */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-xl sm:text-2xl lg:text-[28px] xl:text-[34px] font-heading font-bold text-brand-navy tracking-tight leading-snug">
              <span className="block sm:inline sm:whitespace-nowrap">Physical and mental health and wellbeing</span>{' '}
              <br className="hidden sm:inline" />
              <span className="block sm:inline sm:whitespace-nowrap">for all of our colleagues and customers</span>
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Our {companyData.colleagueCount} colleagues across India share responsibility for identifying hazards and reporting unsafe conditions.
            </p>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              From ensuring our teams are working in healthy environments that enable them to work safely to providing avenues to better manage personal health and fitness, we're committed to helping individuals thrive, and lead healthy, happy lives both in and outside of work.
            </p>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Occupational health and safety is hugely important, too, and we work with our colleagues to ensure they have the right tools, equipment and training to do their jobs without putting themselves or others at risk.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 5: CONSISTENT APPROACH TO QUALITY (Screenshot 5) */}
      <section className="py-4 sm:py-6 container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Description */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-xl sm:text-2xl lg:text-[28px] xl:text-[34px] font-heading font-bold text-brand-navy tracking-tight leading-snug">
              <span className="block sm:inline sm:whitespace-nowrap">Our consistent approach to quality</span>{' '}
              <br className="hidden sm:inline" />
              <span className="block sm:inline sm:whitespace-nowrap">through training and development</span>
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Clients across India rely on us for housekeeping, technical maintenance, security and support services. Every site should receive the same standard of service, whatever its location, size or shift pattern.
            </p>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Quality starts with clear processes: documented site procedures, scheduled supervisor inspections, regular client feedback reviews and prompt corrective action when a standard is missed. These follow ISO 9001 quality management principles.
            </p>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Well-trained people keep those standards consistent. Our training and development covers every stage of a colleague's time with us:
            </p>

            <ul className="space-y-2.5">
              {[
                'Induction before deployment, covering site orientation, safety rules, PPE and emergency procedures',
                'Role-specific skills training for housekeeping, technical, security and front-of-house teams',
                'On-the-job coaching from experienced supervisors during the first weeks on site',
                'Regular refresher sessions and toolbox talks to keep skills and safety knowledge current',
                'Supervisor and leadership development to support career progression from within'
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                  <CheckCircle2 className="w-5 h-5 text-brand-orange flex-shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Photo of Hospitality / Service Professional */}
          <div className="lg:col-span-5">
            <div className="relative rounded-[28px] sm:rounded-[36px] overflow-hidden shadow-2xl aspect-[4/3] lg:aspect-[5/4] border border-slate-100">
              <img
                loading="lazy"
                decoding="async" 
                src="/assets/library/photo-1524178232363-1fb2b075b655.jpg" 
                alt="Professional Training and Quality Development Workshop" 
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: COMMITMENT TO THE ENVIRONMENT (Screenshot 6) */}
      <section className="py-4 sm:py-6 container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Photo of Smiling Woman in Green Nature Setting */}
          <div className="lg:col-span-5">
            <div className="relative rounded-[28px] sm:rounded-[36px] overflow-hidden shadow-2xl aspect-[4/3] lg:aspect-[5/4] border border-slate-100">
              <img
                loading="lazy"
                decoding="async" 
                src={img.qhseSolarInstall} 
                alt="NEXAAGEN Commitment to Environmental Sustainability & Solar Energy" 
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Right Column: Description */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-xl sm:text-2xl lg:text-[28px] xl:text-[34px] font-heading font-bold text-brand-navy tracking-tight leading-snug">
              <span className="block sm:inline sm:whitespace-nowrap">Our commitment to</span>{' '}
              <br className="hidden sm:inline" />
              <span className="block sm:inline sm:whitespace-nowrap">the Environment and Sustainability</span>
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              We aim to reduce the environmental impact of the services we deliver at client sites across India, and to help our clients meet their own sustainability goals.
            </p>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Sustainability is part of everyday work across our service lines:
            </p>

            <ul className="space-y-2.5">
              {[
                'Waste segregation and recycling at source, in line with local municipal requirements',
                'Water-conscious cleaning methods, correct chemical dosing and environmentally preferable products',
                'Planned maintenance of HVAC, lighting and building systems to reduce energy waste',
                'Working with clients on renewable energy, energy monitoring and other sustainability initiatives',
                'Training our teams on their environmental responsibilities on site'
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                  <Leaf className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Our environmental management follows ISO 14001 principles, and we review our approach regularly so it keeps improving.
            </p>

            {/* CTA Button */}
            <div className="pt-2">
              <Link
                to="/esg"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full font-heading font-bold text-sm text-[#240046] bg-gradient-to-r from-[#E5C158] to-[#C59B27] hover:shadow-lg hover:shadow-amber-500/25 transition-all duration-300"
              >
                <span>Our ESG Commitments</span>
              </Link>
            </div>
          </div>
        </div>
      </section>




    </div>
  );
}

