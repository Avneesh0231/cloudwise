export default function HowWeDecidePage() {
  const rules = [
    ["Operating-system control", "If OS-level control is required, CloudWise recommends IaaS."],
    ["Standardized software", "If the workload uses standardized, off-the-shelf software, SaaS is preferred."],
    ["Managed runtime", "When no server upkeep or infrastructure management is desired, PaaS is preferred."],
    ["Platform/developer preference", "A platform or developer/service preference mentioning PaaS selects PaaS."],
    ["Custom workload default", "Without OS-level requirements, standardized software, or a managed-runtime preference, custom web workloads default to PaaS."],
    ["On-campus + cloud burst", "On-campus data combined with hybrid/burst/cloud requirements recommends Hybrid deployment."],
    ["On-campus or sensitive data", "On-campus constraints, or sensitive/regulated/confidential/restricted data, recommend Private deployment."],
    ["Public deployment", "If there is no on-campus or sensitive-data restriction, Public deployment is allowed."],
  ];

  return (
    <main className="page narrow">
      <span className="eyebrow">Transparency</span>
      <h1>How we decide</h1>
      <p className="lede">Recommendation rules are evaluated in the order below. Deployment rules are checked after the service-model decision.</p>
      <div className="rule-list">
        {rules.map(([title, rule], i) => (
          <article className="panel rule" key={title}><b>{i + 1}</b><div><h3>{title}</h3><p>{rule}</p></div></article>
        ))}
      </div>
    </main>
  );
}
