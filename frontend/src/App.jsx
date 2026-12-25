import { useState } from "react";
import { Link, NavLink, Route, Routes } from "react-router-dom";
import { api } from "./api";
import WorkloadForm from "./components/WorkloadForm";
import RecommendationCard from "./components/RecommendationCard";
import CostComparisonTable from "./components/CostComparisonTable";
import ElasticityChart from "./components/ElasticityChart";
import HowWeDecidePage from "./pages/HowWeDecidePage";
import ScenarioDetailPage from "./pages/ScenarioDetailPage";
import ScenarioCompare from "./pages/ScenarioCompare";

const savedKey = "cloudwise-scenarios";

function Planner() {
  const [estimate, setEstimate] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const runEstimate = async (workload) => {
    setBusy(true);
    setError("");
    try {
      setEstimate(await api("/api/estimate", { method: "POST", body: JSON.stringify(workload) }));
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  const saveScenario = async (workload) => {
    setBusy(true);
    setError("");
    try {
      const result = await api("/api/scenarios", { method: "POST", body: JSON.stringify(workload) });
      const estimateResult = await api("/api/estimate", { method: "POST", body: JSON.stringify(workload) });
      setEstimate(estimateResult);
      const saved = JSON.parse(localStorage.getItem(savedKey) || "[]");
      saved.unshift({ id: result.id, ...workload, estimate: estimateResult, savedAt: new Date().toISOString() });
      localStorage.setItem(savedKey, JSON.stringify(saved.slice(0, 20)));
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="page">
      <div className="hero">
        <span className="eyebrow">Architecture sizing</span>
        <h1>Find the right cloud model for your workload.</h1>
        <p>Model traffic, constraints, capacity, and monthly cost in one place.</p>
      </div>
      {error && <div className="panel error">{error}</div>}
      <WorkloadForm onEstimate={runEstimate} onSave={saveScenario} busy={busy} />
      {estimate && (
        <div className="results">
          <RecommendationCard recommendations={estimate.recommendations} />
          <CostComparisonTable costs={estimate.costBreakdown || estimate.costs} />
          <ElasticityChart elasticity={estimate.elasticitySimulation || estimate.elasticity} />
        </div>
      )}
    </main>
  );
}

export default function App() {
  return (
    <>
      <header className="topbar">
        <Link className="brand" to="/">Cloud<span>Wise</span></Link>
        <nav>
          <NavLink to="/">Planner</NavLink>
          <NavLink to="/compare">Compare</NavLink>
          <NavLink to="/how-we-decide">How we decide</NavLink>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Planner />} />
        <Route path="/how-we-decide" element={<HowWeDecidePage />} />
        <Route path="/scenario/:id" element={<ScenarioDetailPage />} />
        <Route path="/compare" element={<ScenarioCompare />} />
      </Routes>
    </>
  );
}
