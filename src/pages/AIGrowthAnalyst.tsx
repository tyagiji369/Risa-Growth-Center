import { useMemo, useState } from "react";
import { getCampaigns } from "../data/campaignStorage";

export default function AIGrowthAnalyst() {
  const campaigns = useMemo(() => getCampaigns(), []);

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const totals = campaigns.reduce(
    (acc, campaign) => ({
      reach: acc.reach + campaign.reach,
      registrations: acc.registrations + campaign.registrations,
      attendees: acc.attendees + campaign.admittedAttendees,
      spend: acc.spend + campaign.spend,
    }),
    {
      reach: 0,
      registrations: 0,
      attendees: 0,
      spend: 0,
    }
  );

  const registrationRate = totals.reach
    ? (totals.registrations / totals.reach) * 100
    : 0;

  const attendanceRate = totals.registrations
    ? (totals.attendees / totals.registrations) * 100
    : 0;

  async function askAI(e: React.FormEvent) {
    e.preventDefault();

    if (!question.trim()) return;

    setLoading(true);
    setAnswer("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question,
          campaigns,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error);
      }

      setAnswer(data.answer);
    } catch (error) {
      console.error(error);
      setAnswer(
        "Unable to connect to the AI Analyst. Please check the Groq configuration."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="ai-analyst-page">
      <div className="page-heading">
        <div>
          <h2>AI Growth Analyst</h2>
          <p>
            Ask questions about your campaign data and get AI-powered
            growth recommendations.
          </p>
        </div>

        <span className="status status-strong">
          AI Analyst
        </span>
      </div>

      <div className="stats">
        <div className="card">
          <h4>Total Campaigns</h4>
          <h2>{campaigns.length}</h2>
        </div>

        <div className="card">
          <h4>Registration Rate</h4>
          <h2>{registrationRate.toFixed(2)}%</h2>
        </div>

        <div className="card">
          <h4>Attendance Rate</h4>
          <h2>{attendanceRate.toFixed(2)}%</h2>
        </div>

        <div className="card">
          <h4>Total Spend</h4>
          <h2>₹{totals.spend.toLocaleString("en-IN")}</h2>
        </div>
      </div>

      <div className="card">
        <h3>Ask the AI Growth Analyst</h3>

        <form className="task-form" onSubmit={askAI}>
          <input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask: Which campaign should we scale?"
          />

          <button type="submit" disabled={loading}>
            {loading ? "Analyzing..." : "Ask AI"}
          </button>
        </form>

        {answer && (
          <div className="growth-bets" style={{ marginTop: "20px" }}>
            <h4>AI Analysis</h4>

            <p
              style={{
                whiteSpace: "pre-wrap",
                lineHeight: 1.7,
                marginTop: "10px",
              }}
            >
              {answer}
            </p>
          </div>
        )}
      </div>

      <div className="card">
        <h3>Try asking</h3>

        <div className="task-form">
          <button
            type="button"
            onClick={() =>
              setQuestion("Which campaign should we scale and why?")
            }
          >
            Which campaign should we scale?
          </button>

          <button
            type="button"
            onClick={() =>
              setQuestion("How can we improve attendance?")
            }
          >
            Improve attendance
          </button>

          <button
            type="button"
            onClick={() =>
              setQuestion("Which campaign has the best efficiency?")
            }
          >
            Best efficiency
          </button>
        </div>
      </div>
    </div>
  );
}