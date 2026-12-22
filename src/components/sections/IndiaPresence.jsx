import { Link } from 'react-router-dom';
import { companyData } from '../../data/companyData';

export default function IndiaPresence() {
  return (
    <section className="container-custom py-8">
      <div className="rounded-3xl bg-[#240046] px-6 py-7 sm:px-9">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-heading text-2xl font-bold text-white">Pan-India Presence</h2>
          <Link to="/locations" className="text-sm font-semibold text-[#F3E2B8] underline underline-offset-4">
            View operating locations and head office
          </Link>
        </div>
        <ul className="mt-5 flex flex-wrap gap-3">
          {companyData.operatingLocations.map(({ city, isHQ }) => (
            <li key={city} className="rounded-full border border-white/30 px-4 py-2 text-sm text-white">
              {city}{isHQ && <span className="text-[#E5C158]"> · Head office</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
