import { img } from '../data/imageLibrary';
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  HeartHandshake, 
  Sparkles, 
  ClipboardCheck,
  ShieldCheck, 
  ArrowRight, 
  MapPin, 
  CheckCircle2, 
  Briefcase, 
  GraduationCap,
  Globe2,
  Building2,
  Heart,
  Mail
} from 'lucide-react';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import ContactNumbers from '../components/common/ContactNumbers';
import { companyData } from '../data/companyData';

export default function Social() {
  // Our inclusion commitment areas (not third-party certifications)
  const accreditations = [
    { name: 'Equal Opportunity Employment', category: 'Fair Hiring' },
    { name: 'Inclusion of Persons with Disabilities', category: 'RPwD Act, 2016' },
    { name: 'Safe Workplaces for Women', category: 'POSH Act, 2013' },
    { name: 'Fair Wages and Benefits', category: 'Statutory Compliance' },
    { name: 'Skill Development', category: 'Training' },
    { name: 'Ethical Recruitment', category: 'No Forced Labour' }
  ];

  return (
    <div className="w-full flex flex-col flex-1 bg-transparent text-slate-900 font-sans overflow-hidden">
      <Breadcrumbs
        items={[
          { label: 'ESG', link: '/esg' },
          { label: 'Social' }
        ]}
      />

      {/* SECTION 1: HERO BANNER (Reference Image 1) */}
      <section className="py-1.5 sm:py-2.5 container-custom">
        <div className="relative rounded-2xl sm:rounded-[24px] lg:rounded-[28px] overflow-hidden min-h-[220px] sm:min-h-[250px] lg:min-h-[280px] flex items-center p-3 sm:p-5 shadow-lg">
          {/* Background Image: Smiling Colleague in nature framing camera */}
          <div className="absolute inset-0 z-0">
            <img
              loading="lazy"
              decoding="async"
              src={img.socialCommunity}
              alt="Social ESG - Empowering colleagues and communities"
              className="w-full h-full object-cover object-center transform scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/15 to-transparent" />
          </div>

          {/* Floating White Card on the Left */}
          <div className="relative z-10 bg-white/95 backdrop-blur-md rounded-xl sm:rounded-2xl p-4 sm:p-5 max-w-lg shadow-xl border border-white/60 space-y-2 sm:space-y-2.5">
            <div className="flex items-center space-x-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-brand-orange">
                View India Sites
              </span>
              <Link to="/contact" className="text-xs font-bold text-slate-700 hover:text-brand-orange transition-colors">
                NEXAAGEN Careers →
              </Link>
            </div>

            <h1 className="text-xl sm:text-2xl lg:text-3xl font-heading font-extrabold text-brand-navy tracking-tight leading-tight">
              Social (ESG)
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
              With {companyData.colleagueCount} colleagues, our teams support local employment, workplace inclusion and community projects across India.
            </p>

            <div className="pt-1 flex flex-wrap gap-2.5">
              <a
                href="#talent-pool"
                className="inline-flex items-center px-4 sm:px-5 py-2 rounded-full font-heading font-bold text-xs uppercase tracking-wider text-[#240046] bg-gradient-to-r from-[#E5C158] to-[#C59B27] hover:shadow-lg hover:shadow-amber-500/25 transition-all duration-300 group"
              >
                <span>Widest Talent Pool</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#community-outreach"
                className="inline-flex items-center px-6 py-3 rounded-full font-heading font-bold text-xs uppercase tracking-wider text-slate-700 bg-slate-100 hover:bg-slate-200 transition-all duration-300"
              >
                <span>Community Impact</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: RECRUIT FROM THE WIDEST POSSIBLE TALENT POOL (Reference Image 2) */}
      <section id="talent-pool" className="py-4 sm:py-6 container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Description */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-xl sm:text-2xl lg:text-[28px] xl:text-[34px] font-heading font-bold text-brand-navy tracking-tight leading-snug">
              <span className="block sm:inline sm:whitespace-nowrap">Recruit from the widest possible talent pool</span>{' '}
              <br className="hidden sm:inline" />
              <span className="block sm:inline sm:whitespace-nowrap">and create opportunities</span>
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              We seek out, develop and up skill our future colleagues from underrepresented groups. Our recruitment teams ensure our recruitment process is inclusive, and we participate in programmes, including local unemployment projects, NGO and government initiatives that support people into work.
            </p>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Our recruitment teams aim to make jobs accessible to people facing barriers to employment. We focus on practical skills, suitable placements and support during onboarding.
            </p>
          </div>

          {/* Right Column: Corporate Colleagues Photo */}
          <div className="lg:col-span-5">
            <div className="relative rounded-[28px] sm:rounded-[36px] overflow-hidden shadow-2xl aspect-[4/3] lg:aspect-[5/4] border border-slate-100 group">
              <img
                loading="lazy"
                decoding="async"
                src={img.socialLeaders}
                alt="NEXAAGEN facilities leaders reviewing documents together"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/95 backdrop-blur-md shadow-lg border border-white/80">
                <span className="text-xs font-bold text-slate-800">
                  Inclusive recruitment and training across India
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: PROVIDING ACCESS TO VALUABLE AND SUSTAINABLE CAREERS (Reference Image 3) */}
      <section className="py-4 sm:py-6 container-custom bg-transparent rounded-3xl my-3 sm:">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Colleagues Photo */}
          <div className="lg:col-span-5">
            <div className="relative rounded-[28px] sm:rounded-[36px] overflow-hidden shadow-2xl aspect-[4/3] lg:aspect-[5/4] border border-slate-100 group">
              <img
                loading="lazy"
                decoding="async"
                src={img.socialSitePlans}
                alt="A facilities team discusses site plans in an accessible workplace"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
            </div>
          </div>

          {/* Right Column: Careers & NEXAAGEN Academy */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-xl sm:text-2xl lg:text-[28px] xl:text-[34px] font-heading font-bold text-brand-navy tracking-tight leading-snug">
              <span className="block sm:inline sm:whitespace-nowrap">Providing access to valuable</span>{' '}
              <br className="hidden sm:inline" />
              <span className="block sm:inline sm:whitespace-nowrap">and sustainable careers</span>
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Across our core services encompassing cleaning, catering, pest control, hard services, security, facilities management, and business functional roles like finance, HR, operations, legal, IT and marketing, we offer opportunities for professional growth and advancement.
            </p>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              We provide sustainable career paths, training, and development for recruits joining our pan-India facilities services organisation. All colleagues have access to the correct information and proper training and development. Our online training capability (NEXAAGEN Academy) is available to all colleagues who join NEXAAGEN.
            </p>

            <div className="pt-2">
              <Link
                to="/apprenticeships-funded-learning"
                className="inline-flex items-center px-7 py-3.5 rounded-full font-heading font-bold text-xs uppercase tracking-wider text-[#240046] bg-gradient-to-r from-[#E5C158] to-[#C59B27] hover:shadow-lg hover:shadow-amber-500/25 transition-all duration-300 group"
              >
                <span>Explore NEXAAGEN Academy & Apprenticeships</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: FOSTERING DIVERSITY, EQUITY AND INCLUSION (Reference Image 4) */}
      <section className="py-4 sm:py-6 container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: DE&I Principle */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-brand-navy tracking-tight leading-tight">
              Fostering diversity, equity and inclusion (DE&I)
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              In our pan-India facilities services business, diversity and inclusion are fundamental principles. Our commitment is to provide equal opportunities for all, regardless of cultural, religious, linguistic, or community backgrounds. Embracing this diversity is not just a matter of ethics; it's a strategic advantage.
            </p>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              We want every colleague to have a voice in how work is organised. Accessible training and fair opportunities for advancement help people contribute across our sites.
            </p>

            <div className="pt-2">
              <Link
                to="/diversity-equality-and-inclusion"
                className="inline-flex items-center px-7 py-3.5 rounded-full font-heading font-bold text-xs uppercase tracking-wider text-[#240046] bg-gradient-to-r from-[#E5C158] to-[#C59B27] hover:shadow-lg hover:shadow-amber-500/25 transition-all duration-300 group"
              >
                <span>Read Full DE&I Framework</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Right Column: Photo of 3 colleagues in atrium */}
          <div className="lg:col-span-5">
            <div className="relative rounded-[28px] sm:rounded-[36px] overflow-hidden shadow-2xl aspect-[4/3] lg:aspect-[5/4] border border-slate-100 group">
              <img
                loading="lazy"
                decoding="async"
                src={img.socialWorkforce}
                alt="NEXAAGEN Colleagues representing multicultural workforce"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: OUR INCLUSION COMMITMENTS */}
      <section className="py-4 sm:py-6 container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: 6 Partner Badges Grid */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-4">
            {accreditations.map((item, idx) => (
              <div 
                key={idx}
                className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-sm flex flex-col justify-between space-y-2 hover:border-slate-300 transition-colors"
              >
                <div className="w-8 h-8 rounded-xl bg-amber-100 text-brand-orange flex items-center justify-center font-bold text-xs">
                  <ClipboardCheck className="w-4 h-4" />
                </div>
                <div className="font-heading font-bold text-xs sm:text-sm text-slate-900 leading-snug">
                  {item.name}
                </div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-600">
                  {item.category}
                </span>
              </div>
            ))}
          </div>

          {/* Right Column: Accreditation Description */}
          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-brand-navy tracking-tight leading-tight">
              Our inclusion commitments
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              We follow Indian labour and workplace laws, and we hold ourselves to clear principles on fair hiring, safe workplaces and equal opportunity across every site we serve in India.
            </p>

            <div className="pt-2">
              <Link
                to="/diversity-equality-and-inclusion"
                className="inline-flex items-center space-x-2 text-sm font-bold text-brand-orange hover:text-brand-orange group"
              >
                <span>Read our DE&I framework</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: POSITIVE IMPACT THROUGH COMMUNITY OUTREACH (Reference Image 6) */}
      <section id="community-outreach" className="py-4 sm:py-6 container-custom bg-transparent rounded-3xl my-3 sm:">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Community Planting Photo */}
          <div className="lg:col-span-5">
            <div className="relative rounded-[28px] sm:rounded-[36px] overflow-hidden shadow-2xl aspect-[4/3] lg:aspect-[5/4] border border-slate-100 group">
              <img
                loading="lazy"
                decoding="async"
                src={img.planting}
                alt="NEXAAGEN Colleagues in community gardening outreach initiative"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
            </div>
          </div>

          {/* Right Column: Outreach Description */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-brand-navy tracking-tight leading-tight">
              Positive impact and lasting change through community outreach programmes
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Positively impacting communities is an integral part and defining characteristic of our organisation. Our pan-India teams actively engage in community programs, volunteer individually, and support charitable initiatives and foundation work.
            </p>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              We aim to reach and enhance communities, driven not just by contractual commitments but primarily by our core commitment to doing the right thing in the right way. This ethos is deeply ingrained in our company’s identity and is a true reflection of the values held by our people.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 7: STANDING STRONG TOGETHER AGAINST MODERN SLAVERY (Reference Image 7) */}
      <section className="py-4 sm:py-6 container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Modern Slavery Commitment */}
          <div className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-brand-navy tracking-tight leading-tight">
              Standing strong together against modern slavery
            </h2>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              We oppose forced labour, bonded labour and human trafficking in every state where we operate. Workers must be free to accept employment, keep their identity documents and raise concerns without retaliation.
            </p>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
              Our priorities are to check recruitment practices, review supplier risks and follow up on reported concerns. We expect suppliers to address issues and document corrective action.
            </p>

            <div className="pt-2">
              <Link
                to="/modern-slavery-act"
                className="inline-flex items-center px-7 py-3.5 rounded-full font-heading font-bold text-xs uppercase tracking-wider text-[#240046] bg-gradient-to-r from-[#E5C158] to-[#C59B27] hover:shadow-lg hover:shadow-amber-500/25 transition-all duration-300 group"
              >
                <span>Read our modern slavery statement</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Right Column: Colleague in Market Hall Photo */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative rounded-[28px] sm:rounded-[36px] overflow-hidden shadow-2xl aspect-[4/5] max-h-[440px] w-full max-w-[360px] sm:max-w-[380px] border border-slate-100 group">
              <img
                loading="lazy"
                decoding="async"
                src={img.socialEthicalLabour}
                alt="NEXAAGEN Colleague championing ethical labour practices"
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: PAN-INDIA CAREERS CONTACT BANNER */}
      <section className="py-3 sm:py-5 container-custom">
        <div className="relative rounded-3xl overflow-hidden bg-[#240046] text-white p-6 sm:p-10 lg:p-12 text-center shadow-2xl">
          {/* Subtle Dot Grid Pattern */}
          <div 
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage: 'radial-gradient(#60A5FA 1.2px, transparent 1.2px)',
              backgroundSize: '20px 20px'
            }}
          />

          <div className="relative z-10 max-w-3xl mx-auto space-y-5">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-white tracking-tight leading-tight">
              Contact our Pan-India careers team
            </h2>

            <p className="text-slate-300 text-sm sm:text-base lg:text-lg font-normal max-w-2xl mx-auto leading-relaxed">
              Looking for a role with NEXAAGEN? Our Hyderabad head office handles career enquiries for all our operating locations across India.
            </p>

            {/* Career contact details */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-x-8 gap-y-2 text-sm text-[#F3E2B8]">
              <ContactNumbers
                className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5"
                linkClassName="font-semibold text-white hover:text-[#E5C158] transition-colors"
                iconClassName="w-4 h-4 text-[#E5C158]"
                labelClassName="text-slate-300"
              />
              <a
                href={`mailto:${companyData.headquarters.careersEmail}`}
                className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#E5C158] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#E5C158]" />
                <span>{companyData.headquarters.careersEmail}</span>
              </a>
            </div>

            {/* Indian operating locations */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              {companyData.operatingLocations.map(({ city, isHQ }) => (
                <span
                  key={city}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-slate-100"
                >
                  <MapPin className="w-3 h-3 text-[#E5C158]" />
                  {city}{isHQ && ' (Head office)'}
                </span>
              ))}
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/careers"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full font-heading font-bold text-sm text-[#240046] bg-gradient-to-r from-[#E5C158] to-[#C59B27] hover:shadow-lg hover:shadow-amber-500/30 hover:scale-105 transition-all duration-300"
              >
                <span>View Career Opportunities</span>
              </Link>
              <Link
                to="/about/india-office-locations"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full font-heading font-bold text-sm text-white border border-white/30 bg-white/10 hover:bg-white/20 transition-all duration-300"
              >
                <span>View India Locations</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

