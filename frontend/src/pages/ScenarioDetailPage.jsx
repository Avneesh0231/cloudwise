import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../api";
import RecommendationCard from "../components/RecommendationCard";
import CostComparisonTable from "../components/CostComparisonTable";
import ElasticityChart from "../components/ElasticityChart";

const savedKey = "cloudwise-scenarios";

export default function ScenarioDetailPage() {
  const { id } = useParams();
  const [scenario, setScenario] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    const local = JSON.parse(localStorage.getItem(savedKey) || "[]").find((item) => item.id === id);
    if (local) {
      setScenario(local);
      return;
    }
    api(`/api/scenarios/${id}`)
      .then((data) => active && setScenario(data))
      .catch((e) => active && setError(e.message));
    return () => { active = false; };
  }, [id]);

  if (error) return <main className="page"><div className="panel error">{error}</div></main>;
  if (!scenario) return <main className="page">Loading scenario…</main>;
  const estimate = scenario.estimate || {};
  return (
    <main className="page">
      <Link className="back" to="/">← Back to planner</Link>
      <div className="page-title"><div><span className="eyebrow">Saved scenario</span><h1>{scenario.name || "Scenario"}</h1></div></div>
      <RecommendationCard recommendations={estimate.recommendations} />
      <CostComparisonTable costs={estimate.costBreakdown || estimate.costs} />
      <ElasticityChart elasticity={estimate.elasticitySimulation || estimate.elasticity} />
    </main>
  );
}
