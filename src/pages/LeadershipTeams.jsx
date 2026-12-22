import { companyData } from '../data/companyData';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import PageHero from '../components/layout/PageHero';
import workplace from '../assets/sectors/sector-commercial.jpg';

export default function LeadershipTeams() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'About Us', link: '/about' }, { label: 'Leadership' }]} />
      <PageHero
        badge={companyData.profileDate}
        title="NEXAAGEN Leadership"
        description="Meet the team behind our facility management services across India."
        image={workplace}
        imageAlt="Commercial workplace"
      />
      <section className="container-custom py-10" aria-label="Leadership team">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {companyData.leadership.map(({ name, title }) => (
            <li key={name} className="rounded-2xl border border-slate-200 bg-white px-4 py-8 text-center shadow-sm">
              <span aria-hidden="true" className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#3B0764] font-heading text-2xl font-bold text-[#F3E2B8] ring-2 ring-[#D4AF37] ring-offset-4">
                {name.split(' ').map(part => part[0]).join('')}
              </span>
              <h2 className="font-heading text-xl font-bold text-[#240046]">{name}</h2>
              <p className="mt-1 text-sm text-slate-600">{title}</p>
            </li>
          ))}
        </ul>
        <div className="mt-10 rounded-2xl bg-[#FDF8EC] p-6 sm:p-8">
          <h2 className="font-heading text-2xl font-bold text-[#3B0764]">How our teams manage facilities across India</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-slate-700">
            Our facility managers work with clients to plan cleaning schedules, preventive maintenance and safety checks. Engineering teams help site managers resolve equipment issues and plan repairs around the needs of each facility.
          </p>
        </div>
      </section>
    </>
  );
}
