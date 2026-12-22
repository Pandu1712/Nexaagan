import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import PageHero from '../components/layout/PageHero';
import { companyData } from '../data/companyData';
import careersHero from '../assets/sectors/commercial-receptionist.jpg';

const roles = [
  ['Housekeeping and hygiene', 'Keep workplaces and patient areas clean, follow hygiene procedures and restock supplies.'],
  ['Engineering and maintenance', 'Inspect equipment, carry out preventive maintenance and respond to electrical or mechanical faults.'],
  ['Front office and administration', 'Welcome visitors, manage service requests and coordinate workplace support.'],
  ['Facility supervision', 'Plan shifts, check service quality and coordinate site teams with client representatives.'],
];

export default function Careers({ locationFirst = false }) {
  const [role, setRole] = useState(roles[0][0]);
  const [city, setCity] = useState('');
  const email = companyData.headquarters.careersEmail;
  const title = locationFirst ? 'Career Location' : 'Careers at NEXAAGEN';
  const preference = city.trim() || 'Anywhere in India';
  const subject = encodeURIComponent(`Career enquiry - ${role} - ${preference}`);
  const body = encodeURIComponent(`Hello NEXAAGEN,

Are there any openings in ${role}?
Preferred location: ${preference}
Name:
Experience or training:
Availability:
`);

  const locations = (
    <section key="locations" id="locations" className="scroll-mt-32 rounded-3xl bg-[#240046] p-6 text-white sm:p-9 grid gap-8 lg:grid-cols-2">
      <div>
        <MapPin aria-hidden="true" className="mb-4 text-[#E5C158]" />
        <h2 className="font-heading text-2xl font-bold">Where would you like to work?</h2>
        <p className="mt-3 leading-relaxed text-white/90">
          Our head office is in Hyderabad, Telangana. We support client sites across India in healthcare, pharmaceuticals, manufacturing and commercial facilities.
        </p>
        <p className="mt-3 text-white/90">
          Openings depend on the site and shift. Choose an operating city or enter your preferred city and state, or leave the location blank if you can work anywhere in India.
        </p>
        <Link to="/india-office-locations" className="mt-5 inline-block text-[#F3E2B8] underline">View operating locations and head office</Link>
      </div>
      <div className="space-y-4">
        <label className="block text-sm font-semibold">
          Area of interest
          <select value={role} onChange={event => setRole(event.target.value)} className="mt-2 block w-full rounded-lg p-3 text-slate-900">
            {roles.map(([name]) => <option key={name}>{name}</option>)}
          </select>
        </label>
        <label className="block text-sm font-semibold">
          Preferred city and state (optional)
          <input list="operating-cities" value={city} maxLength={90} onChange={event => setCity(event.target.value)} placeholder="Anywhere in India" className="mt-2 block w-full rounded-lg p-3 text-slate-900" />
          <datalist id="operating-cities">
            {companyData.operatingLocations.map(({ city }) => <option key={city} value={city} />)}
          </datalist>
        </label>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Operating cities">
          {companyData.operatingLocations.map(({ city: name }) => (
            <button key={name} type="button" onClick={() => setCity(name)} aria-pressed={city === name}
              className="rounded-full border border-white/40 px-3 py-1 text-sm hover:border-[#E5C158] aria-pressed:bg-[#E5C158] aria-pressed:text-[#240046]">
              {name}
            </button>
          ))}
        </div>
        <a href={`mailto:${email}?subject=${subject}&body=${body}`} className="inline-flex items-center gap-2 rounded-full bg-[#E5C158] px-5 py-3 font-bold text-[#240046] hover:bg-[#F3E2B8]">
          Email a career enquiry <ArrowRight aria-hidden="true" size={18} />
        </a>
        <p className="text-sm text-white/90">Your email app will open a draft. Add your details and attach your CV before sending it to {email}.</p>
      </div>
    </section>
  );

  const opportunities = (
    <section key="roles" id="roles" className="scroll-mt-32">
      <h2 className="font-heading text-2xl font-bold text-[#240046]">Explore career opportunities</h2>
      <p className="mt-2 text-slate-600">Choose a field to ask about current vacancies. If you are starting your career, include relevant training or coursework in your enquiry.</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {roles.map(([name, description]) => (
          <article key={name} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="font-heading text-lg font-bold text-[#3B0764]">{name}</h3>
            <p className="my-3 text-slate-600">{description}</p>
            <a href="#locations" onClick={() => setRole(name)} className="inline-flex items-center gap-2 font-semibold text-[#3B0764] hover:underline" aria-label={`Enquire about ${name}`}>
              Enquire about this role <ArrowRight aria-hidden="true" size={16} />
            </a>
          </article>
        ))}
      </div>
    </section>
  );

  return (
    <>
      <Breadcrumbs items={locationFirst ? [{ label: 'Careers', link: '/careers' }, { label: title }] : [{ label: 'Careers' }]} />
      <PageHero
        badge="Pan-India careers"
        title={title}
        description="Help hospitals, factories and offices run smoothly with NEXAAGEN’s facility management teams."
        image={careersHero}
        imageAlt="Front office professional at a reception desk"
        primaryCta={{ text: 'Explore roles', url: '#roles', isAnchor: true }}
        secondaryCta={{ text: 'Choose a location', url: '#locations', isAnchor: true }}
      />
      <div className="container-custom space-y-10 py-10">
        {locationFirst ? [locations, opportunities] : [opportunities, locations]}
        <div className="flex flex-wrap gap-6 font-semibold text-[#3B0764] underline">
          <Link to="/people-into-work">People into Work</Link>
          <Link to="/apprenticeships-funded-learning">Apprenticeships and funded learning</Link>
        </div>
      </div>
    </>
  );
}
