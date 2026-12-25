const money = (value) => `$${Number(value || 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}`;

export default function CostComparisonTable({ costs }) {
  if (!costs) return null;
  const rows = [
    ["On-demand IaaS", costs.onDemandIaas],
    ["Reserved IaaS", costs.reservedIaas],
    ["PaaS", costs.paas],
    ["SaaS", costs.saas],
    ["On-prem", costs.onPrem],
  ].filter(([, cost]) => cost);

  return (
    <section className="panel">
      <span className="eyebrow">Cost comparison</span>
      <h2>Monthly estimate</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Option</th><th>Compute</th><th>Storage</th><th>Transfer</th><th>Total</th></tr></thead>
          <tbody>{rows.map(([name, cost]) => (
            <tr key={name}><td>{name}</td><td>{money(cost.compute)}</td><td>{money(cost.storage)}</td><td>{money(cost.transfer)}</td><td><b>{money(cost.total)}</b></td></tr>
          ))}</tbody>
        </table>
      </div>
    </section>
  );
}
