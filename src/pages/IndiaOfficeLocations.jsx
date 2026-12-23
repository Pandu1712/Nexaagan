import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Search } from 'lucide-react';
import { companyData } from '../data/companyData';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import PageHero from '../components/layout/PageHero';
import ContactNumbers from '../components/common/ContactNumbers';
import { img } from '../data/imageLibrary';

const { operatingLocations, headquarters } = companyData;

export default function IndiaOfficeLocations() {
  const [search, setSearch] = useState('');
  const query = search.trim().toLowerCase().replace(/[\s-]+/g, '');
  const matches = operatingLocations.filter(({ city, state, alias, region }) =>
    [city, state, alias, region, 'Pan-India'].some(value =>
      value && value.toLowerCase().replace(/[\s-]+/g, '').includes(query)
    )
  );

  return (
    <>
      <Breadcrumbs items={[{ label: 'About Us', link: '/about' }, { label: 'Pan-India Presence' }]} />
      <PageHero
        title="Pan-India Presence"
        badge={`${operatingLocations.length} operating cities`}
        description="Our teams deliver facility management services across India. Our Hyderabad head office coordinates enquiries for all operating locations."
        image={img.indiaSkyline}
        imageAlt="City skyline with residential and commercial buildings in India"
      />
      <section className="container-custom py-9">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-heading text-2xl font-bold text-[#240046]">Operating locations</h2>
            <p aria-live="polite" className="text-sm text-slate-600">Showing {matches.length} of {operatingLocations.length} cities</p>
          </div>
          <label className="relative w-full sm:w-80">
            <Search className="absolute left-4 top-3 h-5 w-5 text-slate-500" aria-hidden="true" />
            <input type="search" value={search} onChange={event => setSearch(event.target.value)}
              aria-label="Search by city, region or state" placeholder="City, region or state"
              className="w-full rounded-full border border-slate-300 py-2.5 pl-12 pr-4" />
          </label>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {matches.map(({ city, state, region, isHQ }) => (
            <li key={city} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <MapPin className="mb-3 h-5 w-5 text-[#805D12]" aria-hidden="true" />
              <p className="text-xs font-semibold text-[#805D12]">{region}</p>
              <h3 className="font-heading text-xl font-bold text-[#3B0764]">{city}</h3>
              <p className="mt-1 text-sm text-slate-600">{state}{isHQ && ' · Head office'}</p>
            </li>
          ))}
        </ul>
        {!matches.length && <p>No matching city found. <button className="underline" onClick={() => setSearch('')}>Show all locations</button></p>}
        <div className="mt-8 grid gap-6 rounded-3xl bg-[#240046] p-7 text-white md:grid-cols-2">
          <div>
            <h2 className="font-heading text-2xl font-bold">Hyderabad head office</h2>
            <p className="my-3 max-w-md">{headquarters.city}, {headquarters.country}</p>
          </div>
          <div className="flex flex-col items-start gap-3">
            <h3 className="text-lg font-bold">Enquiries for all cities</h3>
            <ContactNumbers
              className="flex flex-col gap-y-2"
              linkClassName="hover:text-[#F3E2B8] transition-colors"
              iconClassName="w-4 h-4 text-[#F3E2B8]"
              labelClassName="text-white/70"
            />
            <a href={`mailto:${headquarters.email}`}>{headquarters.email}</a>
            <div className="flex flex-wrap gap-5 text-[#F3E2B8]">
              <Link className="underline" to="/contact">Request services</Link>
              <Link className="underline" to="/career-location">Career enquiries</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
