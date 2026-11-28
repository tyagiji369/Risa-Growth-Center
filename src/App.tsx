import AIGrowthAnalyst from "./pages/AIGrowthAnalyst";
import Experiments from "./pages/Experiments";
import Tasks from "./pages/Tasks";
import { getCampaigns } from "./data/campaignStorage";
import { useState } from "react";
import Campaigns from "./pages/Campaigns";

function App() {
  const [activePage, setActivePage] = useState("Overview");

  const navigation = [
    "Overview",
    "Campaigns",
    "Tasks",
    "Experiments",
    "AI Growth Analyst",
  ];

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">R</div>

          <div>
            <h1>RISA</h1>
            <p>Growth Center</p>
          </div>
        </div>

        <nav>
          {navigation.map((item) => (
            <button
              key={item}
              className={`nav-item ${
                activePage === item ? "active" : ""
              }`}
              onClick={() => setActivePage(item)}
            >
              <span>
                {item === "Overview" && "▦"}
                {item === "Campaigns" && "◈"}
                {item === "Tasks" && "✓"}
                {item === "Experiments" && "◌"}
                {item === "AI Growth Analyst" && "✦"}
              </span>

              {item}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <p>Growth APM Challenge</p>
          <strong>Attendee Growth</strong>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <p className="eyebrow">RISA LABS • GROWTH CENTER</p>

            <h2>{activePage}</h2>

            <p className="subtitle">
              Delhi attendee growth command center
            </p>
          </div>

          <div className="profile">
            <div className="avatar">AT</div>

            <div>
              <strong>Akshit Tyagi</strong>
              <span>IIT Kharagpur</span>
            </div>
          </div>
        </header>

        <section className="content">
         {activePage === "Overview" && <Overview />}

{activePage === "Campaigns" && <Campaigns />}
{activePage === "Tasks" && <Tasks />}
{activePage === "Experiments" && <Experiments />}
{activePage === "AI Growth Analyst" && <AIGrowthAnalyst />}

{activePage !== "Overview" &&
  activePage !== "Campaigns" &&
  activePage !== "Tasks" &&
  activePage !== "Experiments" && 
  activePage !== "AI Growth Analyst" &&(
    <div className="coming-soon">
      <div className="coming-icon">✦</div>

      <h3>{activePage}</h3>

      <p>
        This module will be built next. We are developing
        the Growth Center step by step.
      </p>
    </div>
  )}
        </section>
      </main>
    </div>
  );
}

function Overview() {
    const campaigns = getCampaigns();

  const totalCampaignReach = campaigns.reduce(
    (sum, c) => sum + c.reach, 0
  );

  const totalCampaignRegistrations = campaigns.reduce(
    (sum, c) => sum + c.registrations, 0
  );

  const totalCampaignAttendees = campaigns.reduce(
    (sum, c) => sum + c.admittedAttendees, 0
  );

  const totalCampaignSpend = campaigns.reduce(
    (sum, c) => sum + c.spend, 0
  );

  const totalCampaignBudget = campaigns.reduce(
    (sum, c) => sum + c.budget, 0
  );
  return (
    <>
      <div className="card growth-bets">
  <div className="card-header">
    <div>
      <h4>Live Campaign Performance</h4>
      <p>Calculated from saved campaign records</p>
    </div>
    <span className="status status-strong">Updated from campaigns</span>
  </div>

  <div className="stats">
    <Stat
      label="Campaign Reach"
      value={totalCampaignReach.toLocaleString("en-IN")}
      note="Combined campaign reach"
    />

    <Stat
      label="Registrations"
      value={totalCampaignRegistrations.toLocaleString("en-IN")}
      note="Combined registrations"
    />

    <Stat
      label="Admitted Attendees"
      value={totalCampaignAttendees.toLocaleString("en-IN")}
      note="Combined attendees"
    />

    <Stat
      label="Campaign Spend"
      value={`₹${(totalCampaignSpend / 1000).toFixed(1)}K`}
      note={`Of ₹${(totalCampaignBudget / 1000).toFixed(1)}K allocated`}
    />
  </div>
</div>
<div className="page-heading">
        <div>
          <h3>Attendee Growth Overview</h3>

          <p>
            Monitor the growth funnel, campaign performance and
            Delhi targets from one place.
          </p>
        </div>

        <div className="date-pill">
          Planning view · Delhi
        </div>
      </div>

      <div className="stats">
        <Stat
          label="Reach Target"
          value="750K"
          note="Delhi base plan"
        />

        <Stat
          label="Registrations"
          value="3,375"
          note="Base target"
        />

        <Stat
          label="Attendees"
          value="2,430"
          note="Base target"
        />

        <Stat
          label="Attendance Rate"
          value="72%"
          note="Target assumption"
        />
      </div>

      <div className="grid">
        <div className="card funnel-card">
          <div className="card-header">
            <div>
              <h4>Growth Funnel</h4>
              <p>Delhi base-plan target</p>
            </div>
          </div>

          <div className="funnel">
            <div className="funnel-row reach">
              <span>Reach</span>
              <strong>750,000</strong>
            </div>

            <div className="funnel-arrow">↓</div>

            <div className="funnel-row registrations">
              <span>Registrations</span>
              <strong>3,375</strong>
            </div>

            <div className="funnel-arrow">↓</div>

            <div className="funnel-row attendees">
              <span>Admitted Attendees</span>
              <strong>2,430</strong>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h4>Planning Benchmark</h4>
              <p>Historical reference vs Delhi plan</p>
            </div>
          </div>

          <div className="benchmark">
            <div className="benchmark-row">
              <span>Historical reach</span>
              <strong>668.7K</strong>
            </div>

            <div className="benchmark-row">
              <span>Historical registrations</span>
              <strong>2,840</strong>
            </div>

            <div className="benchmark-row">
              <span>Historical attendees</span>
              <strong>2,090</strong>
            </div>

            <div className="benchmark-row">
              <span>Historical spend</span>
              <strong>₹274K</strong>
            </div>
          </div>
        </div>
      </div>

      <div className="card growth-bets">
        <div className="card-header">
          <div>
            <h4>Growth Bets</h4>
            <p>
              Priority channels for the Delhi attendee-growth
              strategy
            </p>
          </div>
        </div>

        <div className="bets">
          <Bet
            number="01"
            title="Student Referrals"
            budget="₹55K"
            attendees="+350"
          />

          <Bet
            number="02"
            title="College Partnerships"
            budget="₹45K"
            attendees="+300"
          />

          <Bet
            number="03"
            title="Campus Ambassadors"
            budget="₹50K"
            attendees="+250"
          />

          <Bet
            number="04"
            title="Organic Search"
            budget="₹25K"
            attendees="+250"
          />

          <Bet
            number="05"
            title="Paid Retargeting"
            budget="₹75K"
            attendees="+180"
          />
        </div>
      </div>
    </>
  );
}

function Stat({
  label,
  value,
  note,
}: {
  label: string;
  value: string;
  note: string;
}) {
  return (
    <div className="stat">
      <p>{label}</p>

      <strong>{value}</strong>

      <span>{note}</span>
    </div>
  );
}

function Bet({
  number,
  title,
  budget,
  attendees,
}: {
  number: string;
  title: string;
  budget: string;
  attendees: string;
}) {
  return (
    <div className="bet">
      <div className="bet-number">{number}</div>

      <div className="bet-main">
        <strong>{title}</strong>
        <span>Planning assumption</span>
      </div>

      <div className="bet-value">
        <span>Budget</span>
        <strong>{budget}</strong>
      </div>

      <div className="bet-value">
        <span>Attendee contribution</span>
        <strong>{attendees}</strong>
      </div>
    </div>
  );
}

export default App;