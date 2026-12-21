import { impactMetrics } from "@/lib/portfolio-data";

export default function ImpactRail() {
  return (
    <section id="impact" aria-label="Engineering outcomes">
      <dl className="hero-metrics">
        {impactMetrics.map(({ label, value }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
