
import { useState } from "react";

type Experiment = {
  id: number;
  name: string;
  hypothesis: string;
  channel: string;
  metric: string;
  target: number;
  actual: number;
  status: "Running" | "Successful" | "Needs Improvement" | "Stopped";
};

const initialExperiments: Experiment[] = [
  {
    id: 1,
    name: "Student Referral Incentive",
    hypothesis: "Peer recommendations will improve attendee acquisition.",
    channel: "Student Referrals",
    metric: "Cost per attendee (₹)",
    target: 90,
    actual: 82,
    status: "Successful",
  },
  {
    id: 2,
    name: "SEO Landing Page Test",
    hypothesis: "College-focused landing pages will improve registration rate.",
    channel: "Organic Search",
    metric: "Registration rate (%)",
    target: 0.6,
    actual: 0.45,
    status: "Running",
  },
  {
    id: 3,
    name: "Campus Ambassador Pilot",
    hypothesis: "Student representatives will increase campus registrations.",
    channel: "Campus Ambassadors",
    metric: "Registrations per ambassador",
    target: 15,
    actual: 11,
    status: "Needs Improvement",
  },
];

export default function Experiments() {
  const [experiments, setExperiments] = useState<Experiment[]>(() => {
    const saved = localStorage.getItem("risa-growth-experiments");
    return saved ? JSON.parse(saved) : initialExperiments;
  });

  const [name, setName] = useState("");
  const [hypothesis, setHypothesis] = useState("");
  const [channel, setChannel] = useState("Student Referrals");
  const [metric, setMetric] = useState("Cost per attendee (₹)");
  const [target, setTarget] = useState("90");

  function save(updated: Experiment[]) {
    setExperiments(updated);
    localStorage.setItem("risa-growth-experiments", JSON.stringify(updated));
  }

  function addExperiment(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !hypothesis.trim()) return;

    save([
      ...experiments,
      {
        id: Date.now(),
        name: name.trim(),
        hypothesis: hypothesis.trim(),
        channel,
        metric,
        target: Number(target),
        actual: 0,
        status: "Running",
      },
    ]);

    setName("");
    setHypothesis("");
    setTarget("90");
  }

  function updateStatus(id: number, status: Experiment["status"]) {
    save(experiments.map(item =>
      item.id === id ? { ...item, status } : item
    ));
  }

  function updateActual(id: number, actual: number) {
    save(experiments.map(item =>
      item.id === id ? { ...item, actual } : item
    ));
  }

  function remove(id: number) {
    save(experiments.filter(item => item.id !== id));
  }

  const running = experiments.filter(e => e.status === "Running").length;
  const successful = experiments.filter(e => e.status === "Successful").length;
  const needsWork = experiments.filter(e => e.status === "Needs Improvement").length;

  return (
    <div className="experiments-page">
      <div className="page-heading">
        <div>
          <h2>Growth Experiments</h2>
          <p>Test hypotheses, measure results and identify scalable growth bets.</p>
        </div>
      </div>

      <div className="stats">
        <div className="card"><h4>Total Experiments</h4><h2>{experiments.length}</h2></div>
        <div className="card"><h4>Running</h4><h2>{running}</h2></div>
        <div className="card"><h4>Successful</h4><h2>{successful}</h2></div>
        <div className="card"><h4>Needs Improvement</h4><h2>{needsWork}</h2></div>
      </div>

      <div className="card">
        <h3>Create Experiment</h3>
        <form onSubmit={addExperiment} className="task-form">
          <input placeholder="Experiment name" value={name} onChange={e => setName(e.target.value)} required />
          <input placeholder="Hypothesis" value={hypothesis} onChange={e => setHypothesis(e.target.value)} required />
          <select value={channel} onChange={e => setChannel(e.target.value)}>
            <option>Student Referrals</option>
            <option>College Partnerships</option>
            <option>Campus Ambassadors</option>
            <option>Organic Search</option>
            <option>Paid Retargeting</option>
          </select>
          <select value={metric} onChange={e => setMetric(e.target.value)}>
            <option>Cost per attendee (₹)</option>
            <option>Registration rate (%)</option>
            <option>Registrations per ambassador</option>
          </select>
          <input type="number" min="0" step="0.01" value={target} onChange={e => setTarget(e.target.value)} required />
          <button type="submit">+ Create Experiment</button>
        </form>
      </div>

      <div className="card">
        <h3>Experiment Tracker</h3>
        {experiments.map(item => (
          <div className="task-item" key={item.id}>
            <div>
              <h4>{item.name}</h4>
              <p>{item.hypothesis}</p>
              <small>{item.channel} · {item.metric} · Target: {item.target}</small>
              <p>
                Actual result:
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={item.actual}
                  onChange={e => updateActual(item.id, Number(e.target.value))}
                />
              </p>
            </div>

            <select
              value={item.status}
              onChange={e => updateStatus(item.id, e.target.value as Experiment["status"])}
            >
              <option>Running</option>
              <option>Successful</option>
              <option>Needs Improvement</option>
              <option>Stopped</option>
            </select>

            <button type="button" onClick={() => remove(item.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
