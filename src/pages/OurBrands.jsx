import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import BrandLogo from '../components/common/BrandLogo';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import { companyData } from '../data/companyData';
import { servicesData } from '../data/servicesData';
import operations from '../assets/industry/commercial.webp';

const regions = ['South India', 'West & North India', 'East India'];

export default function OurBrands() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'About Us', link: '/about' }, { label: 'Our Brands' }]} />
      <div className="container-custom pb-12">
        <section className="grid items-center overflow-hidden rounded-3xl bg-[#240046] text-white lg:grid-cols-2">
          <div className="space-y-5 p-6 sm:p-10">
            <BrandLogo />
            <h1 className="font-heading text-3xl font-bold sm:text-4xl">Our Brands</h1>
            <h2 className="text-lg font-semibold text-[#F3E2B8]">NEXAAGEN India</h2>
            <p className="leading-relaxed">{companyData.legalName} provides facility management services across India. Our Hyderabad head office coordinates enquiries for all operating cities.</p>
            <Link to="/services" className="inline-flex items-center gap-2 rounded-full bg-[#E5C158] px-5 py-3 font-bold text-[#240046]">
              Explore our services <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <img loading="lazy" decoding="async" src={operations} alt="A facility manager and technician reviewing a site inspection" className="h-full max-h-[510px] w-full object-cover" />
        </section>

        <section className="py-10">
          <h2 className="font-heading text-2xl font-bold text-[#3B0764]">Pan-India operations</h2>
          <p className="mt-2 text-slate-600">NEXAAGEN&apos;s {companyData.colleagueCount} colleagues serve {companyData.operatingLocations.length} cities under the same brand. Contact us to confirm the services available at your site.</p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {regions.map(region => (
              <div key={region} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="font-heading text-lg font-bold text-[#3B0764]">{region}</h3>
                <ul className="mt-3 space-y-3">
                  {companyData.operatingLocations.filter(site => site.region === region).map(({ city, state, isHQ }) => (
                    <li key={city} className="flex items-start gap-2 text-sm text-slate-700">
                      <MapPin aria-hidden="true" size={17} className="shrink-0 text-[#825E12]" />
                      <span><strong>{city}</strong>{state !== city && ', ' + state}{isHQ && ' (Head office)'}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <Link to="/locations" className="mt-5 inline-flex items-center gap-2 font-semibold text-[#3B0764] underline">View head office and contact details <ArrowRight size={16} /></Link>
        </section>

        <section className="rounded-3xl bg-[#FDF8EC] p-6 sm:p-8">
          <h2 className="font-heading text-2xl font-bold text-[#3B0764]">Services for our priority sectors</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {servicesData.filter(service => ['pharmaceutical-facility-management', 'hospital-facility-management', 'hotel-facility-management'].includes(service.id)).map(service => (
              <Link key={service.id} to={'/services/' + service.id} className="overflow-hidden rounded-2xl bg-white shadow-sm hover:shadow-lg">
                <img src={service.heroImage} alt={service.imageAlt} loading="lazy" className="aspect-[16/10] w-full object-cover" />
                <h3 className="p-4 font-bold text-[#240046]">{service.title}</h3>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
