const number = (value) => Number(value || 0);

export default function ElasticityChart({ elasticity }) {
  if (!elasticity) return null;
  const points = elasticity.neededVsActive || elasticity.hourly || [];
  const values = points.flatMap((p) => [number(p.needed), number(p.active)]);
  const max = Math.max(...values, 1);
  const width = 720;
  const height = 240;
  const pad = 24;
  const x = (i) => pad + (i * (width - pad * 2)) / Math.max(points.length - 1, 1);
  const y = (v) => height - pad - (v / max) * (height - pad * 2);
  const line = (key) => points.map((p, i) => `${i ? "L" : "M"} ${x(i)} ${y(number(p[key]))}`).join(" ");
  const fixedPeak = number(elasticity.fixedPeakInstances);
  const fixedY = y(fixedPeak);

  return (
    <section className="panel">
      <span className="eyebrow">Elasticity simulation</span>
      <h2>Needed vs fixed peak capacity</h2>
      <svg className="chart" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Needed and active instance capacity by hour">
        <line x1={pad} y1={height - pad} x2={width - pad} y2={height - pad} />
        <path d={line("needed")} className="needed" />
        <line x1={pad} y1={fixedY} x2={width - pad} y2={fixedY} className="fixed" />
      </svg>
      <div className="legend"><span><i className="needed-dot" />Needed capacity</span><span><i className="fixed-dot" />Fixed peak ({fixedPeak} instances)</span></div>
      <div className="metrics">
        <div><small>SLA breach hours</small><strong>{number(elasticity.slaBreachHours ?? elasticity.slaBreaches)}</strong></div>
        <div><small>Waste / over-provisioning</small><strong>{number(elasticity.overProvisioningPercent ?? elasticity.overProvisioning).toFixed(1)}%</strong></div>
        <div><small>Estimated savings</small><strong>${number(elasticity.savingsVsFixedPeak).toLocaleString(undefined, { maximumFractionDigits: 0 })}</strong></div>
      </div>
    </section>
  );
}
