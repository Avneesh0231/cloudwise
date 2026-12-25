export default function RecommendationCard({ recommendations }) {
  if (!recommendations) return null;
  return (
    <section className="panel recommendation">
      <span className="eyebrow">CloudWise recommendation</span>
      <div className="recommendation-values">
        <div><small>Service model</small><strong>{recommendations.serviceModel}</strong></div>
        <div><small>Deployment model</small><strong>{recommendations.deploymentModel}</strong></div>
      </div>
      <ul>{(recommendations.reasons || []).map((reason, i) => <li key={i}>{reason}</li>)}</ul>
    </section>
  );
}
