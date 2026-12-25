import { useMemo, useState } from "react";
import RecommendationCard from "../components/RecommendationCard";
import CostComparisonTable from "../components/CostComparisonTable";

const savedKey = "cloudwise-scenarios";

export default function ScenarioCompare() {
  const scenarios = useMemo(() => JSON.parse(localStorage.getItem(savedKey) || "[]"), []);
  const [leftId, setLeftId] = useState(scenarios[0]?.id || "");
  const [rightId, setRightId] = useState(scenarios[1]?.id || "");
  const left = scenarios.find((s) => s.id === leftId);
  const right = scenarios.find((s) => s.id === rightId);

  return (
    <main className="page">
      <span className="eyebrow">Saved scenarios</span>
      <h1>Compare scenarios</h1>
      {scenarios.length < 2 ? (
        <div className="panel">Save at least two scenarios to compare them.</div>
      ) : (
        <>
          <div className="compare-selectors">
            <label>Scenario A<select value={leftId} onChange={(e) => setLeftId(e.target.value)}>{scenarios.map((s) => <option value={s.id} key={s.id}>{s.name}</option>)}</select></label>
            <label>Scenario B<select value={rightId} onChange={(e) => setRightId(e.target.value)}>{scenarios.map((s) => <option value={s.id} key={s.id}>{s.name}</option>)}</select></label>
          </div>
          <div className="compare-grid">
            {[left, right].map((scenario, i) => scenario ? (
              <div key={scenario.id}>
                <h2>{scenario.name}</h2>
                <RecommendationCard recommendations={scenario.estimate?.recommendations} />
                <CostComparisonTable costs={scenario.estimate?.costBreakdown || scenario.estimate?.costs} />
              </div>
            ) : <div key={i} />)}
          </div>
        </>
      )}
    </main>
  );
}
