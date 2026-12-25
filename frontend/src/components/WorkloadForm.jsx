import { useState } from "react";

const zeroCurve = Array(24).fill(0);

const presets = {
  "College ERP": {
    users: 2500,
    trafficCurve: [20, 18, 16, 15, 14, 18, 30, 65, 110, 150, 170, 180, 165, 175, 190, 185, 160, 120, 90, 70, 55, 45, 35, 25],
    storageGb: 500,
    transferGb: 120,
    needsOsControl: false,
    onCampusOnly: true,
  },
  "Food Delivery": {
    users: 8000,
    trafficCurve: [35, 30, 28, 25, 30, 45, 80, 140, 210, 260, 300, 380, 430, 410, 390, 420, 500, 620, 700, 650, 520, 350, 180, 80],
    storageGb: 800,
    transferGb: 900,
    needsOsControl: false,
    onCampusOnly: false,
  },
};

export default function WorkloadForm({ onEstimate, onSave, busy }) {
  const [name, setName] = useState("My workload");
  const [users, setUsers] = useState(100);
  const [trafficCurve, setTrafficCurve] = useState(zeroCurve);
  const [storageGb, setStorageGb] = useState(100);
  const [transferGb, setTransferGb] = useState(50);
  const [needsOsControl, setNeedsOsControl] = useState(false);
  const [onCampusOnly, setOnCampusOnly] = useState(false);
  const [preset, setPreset] = useState("");

  const applyPreset = (key) => {
    setPreset(key);
    const value = presets[key];
    setUsers(value.users);
    setTrafficCurve([...value.trafficCurve]);
    setStorageGb(value.storageGb);
    setTransferGb(value.transferGb);
    setNeedsOsControl(value.needsOsControl);
    setOnCampusOnly(value.onCampusOnly);
  };

  const workload = () => ({
    name: name.trim() || preset || "Scenario",
    preset,
    users: Number(users),
    trafficCurve: trafficCurve.map(Number),
    storageGb: Number(storageGb),
    transferGb: Number(transferGb),
    needsOsControl,
    onCampusOnly,
  });

  const submit = (event) => {
    event.preventDefault();
    onEstimate(workload());
  };

  return (
    <form className="panel workload-form" onSubmit={submit}>
      <div className="section-heading">
        <div>
          <span className="eyebrow">Workload profile</span>
          <h2>Describe your demand</h2>
        </div>
        <div className="preset-actions">
          {Object.keys(presets).map((key) => (
            <button type="button" className={preset === key ? "button secondary active" : "button secondary"} key={key} onClick={() => applyPreset(key)}>
              {key}
            </button>
          ))}
        </div>
      </div>

      <div className="form-grid">
        <label>Scenario name<input value={name} onChange={(e) => setName(e.target.value)} /></label>
        <label>Users<input type="number" min="0" value={users} onChange={(e) => setUsers(e.target.value)} /></label>
        <label>Storage (GB)<input type="number" min="0" value={storageGb} onChange={(e) => setStorageGb(e.target.value)} /></label>
        <label>Transfer (GB)<input type="number" min="0" value={transferGb} onChange={(e) => setTransferGb(e.target.value)} /></label>
      </div>

      <fieldset className="traffic">
        <legend>Hourly traffic (RPS)</legend>
        <div className="traffic-grid">
          {trafficCurve.map((value, hour) => (
            <label key={hour}><span>{String(hour).padStart(2, "0")}:00</span><input type="number" min="0" value={value} onChange={(e) => setTrafficCurve((curve) => curve.map((v, i) => i === hour ? Number(e.target.value) : v))} /></label>
          ))}
        </div>
      </fieldset>

      <div className="toggles">
        <label className="toggle"><input type="checkbox" checked={needsOsControl} onChange={(e) => setNeedsOsControl(e.target.checked)} /><span /><div><b>OS control</b><small>Requires operating-system-level control</small></div></label>
        <label className="toggle"><input type="checkbox" checked={onCampusOnly} onChange={(e) => setOnCampusOnly(e.target.checked)} /><span /><div><b>On-campus only</b><small>Keep deployment constrained to campus</small></div></label>
      </div>

      <div className="form-actions">
        <button className="button primary" type="submit" disabled={busy}>{busy ? "Estimating…" : "Get recommendation"}</button>
        {onSave && <button className="button" type="button" disabled={busy} onClick={() => onSave(workload())}>Estimate & save</button>}
      </div>
    </form>
  );
}
