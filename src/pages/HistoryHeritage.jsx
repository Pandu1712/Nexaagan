import { indiaMetrics } from '../data/visionMetricsData';
import Breadcrumbs from '../components/layout/Breadcrumbs';
import PageHero from '../components/layout/PageHero';
import { companyData } from '../data/companyData';
import workplace from '../assets/sectors/sector-commercial.jpg';

export default function HistoryHeritage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'About Us', link: '/about' }, { label: 'History and Heritage' }]} />
      <PageHero
        badge={`Company profile · ${companyData.profileDate}`}
        title="History and heritage"
        description="NEXAAGEN India provides integrated facility management services from its head office in Hyderabad."
        image={workplace}
        imageAlt="Commercial workplace"
      />
      <section className="container-custom py-12">
        <h2 className="font-heading font-bold text-3xl text-[#3B0764]">NEXAAGEN India at a glance</h2>
        <p className="mt-2 text-sm font-semibold text-[#C59B27]">Company profile as of {companyData.profileDate}</p>
        <p className="mt-4 max-w-3xl leading-relaxed">These figures cover NEXAAGEN India only. They exclude consolidated Nexaagen Group figures.</p>
        <p className="mt-3 max-w-3xl leading-relaxed">
          Today, our work ranges from maintaining hygiene in hospitals to keeping equipment running in manufacturing plants. At each site, our teams plan daily tasks around the people who use the building and the equipment they depend on.
        </p>
        <dl className="mt-8 grid gap-6 sm:grid-cols-3 rounded-2xl bg-[#240046] p-8 text-white">
          {indiaMetrics.map(({ value, label }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd className="mt-2 text-3xl font-bold text-[#E5C158]">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-5 leading-relaxed">
          <strong>Operating locations in India</strong>
          <br />
          {companyData.operatingLocations.map(({ city }) => city).join(', ')}
        </p>
      </section>
    </>
  );
}
