import { esgMetrics } from '../../data/esgData';
import { companyData } from '../../data/companyData';

export default function ESGMetrics() {
  return (
    <section id="esg-metrics" className="container-custom scroll-mt-32 py-9">
      <h2 className="font-heading text-2xl font-bold text-[#3B0764]">How we plan to measure ESG performance</h2>
      <p className="my-4 max-w-4xl text-sm leading-relaxed text-slate-700">
        NEXAAGEN operates in {companyData.operatingLocations.length} Indian cities. Our proposed annual reporting covers operations under our control. We will identify the reporting period, sites included, estimates and gaps, and report client savings separately.
      </p>
      <p className="mb-5 rounded-xl bg-[#FDF8EC] p-4 text-sm text-[#3B0764]">
        Baseline and annual results are pending verification. These measures describe how to check future results. No independently assured figures are presented here.
      </p>
      <div className="overflow-x-auto rounded-2xl border border-slate-200">
        <table className="w-full min-w-[640px] text-left text-sm leading-relaxed text-slate-700">
          <thead className="bg-[#3B0764] text-white">
            <tr>{['Annual measure', 'Calculation', 'Records for review'].map(title => <th scope="col" key={title} className="p-4">{title}</th>)}</tr>
          </thead>
          <tbody>
            {esgMetrics.map(({ indicator, method, evidence }) => (
              <tr key={indicator} className="border-t border-slate-200 even:bg-slate-50">
                <th scope="row" className="p-4 align-top text-[#3B0764]">{indicator}</th>
                <td className="p-4 align-top">{method}</td>
                <td className="p-4 align-top">{evidence}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
