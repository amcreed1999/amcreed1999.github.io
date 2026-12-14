import TearCoupon from "./TearCoupon";
import { impactMetrics } from "@/lib/portfolio-data";

export default function ImpactRail() {
  return (
    <section
      id="impact"
      className="impact-section"
      aria-labelledby="impact-title"
    >
      <div className="impact-content">
        <div className="impact-stage-inner section-shell">
          <div className="section-intro impact-intro">
            <p className="eyebrow">Production outcomes</p>
            <h2 id="impact-title">Invoice throughput, time saved and payments.</h2>
            <p>
              Results from FreightCyber, ToothNotes and Club Fundraiser.
            </p>
          </div>

          <div className="impact-stub-rail" aria-label="Impact evidence stubs">
            {impactMetrics.map((metric, index) => {
              const stubId = `AC/IMP.0${index + 1}`;
              return (
                <div key={metric.label} className="impact-stub-slot" data-impact-stub>
                  <TearCoupon stubId={stubId} tone="paper" label="OUTCOME">
                    <span className="impact-index">0{index + 1}</span>
                    <strong className="impact-value">{metric.value}</strong>
                    <h3>{metric.label}</h3>
                    <p>{metric.context}</p>
                  </TearCoupon>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
