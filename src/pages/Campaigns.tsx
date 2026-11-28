
import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import type { Campaign, CampaignStatus } from "../types";
import { getCampaigns, saveCampaigns } from "../data/campaignStorage";
import {
  registrationRate,
  attendanceRate,
  costPerRegistration,
  costPerAttendee,
  budgetUtilization,
  targetGap,
} from "../utils/calculations";

const emptyForm = (): Omit<Campaign, "id"> => ({
  name: "",
  channel: "Student Referrals",
  owner: "",
  startDate: "",
  endDate: "",
  budget: 0,
  spend: 0,
  reach: 0,
  registrations: 0,
  admittedAttendees: 0,
  targetAttendees: 0,
  status: "On Track",
  notes: "",
});

const money = (value: number) =>
  `₹${value.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;

function Campaigns() {
  const [campaigns, setCampaigns] = useState<Campaign[]>(getCampaigns);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [channelFilter, setChannelFilter] = useState("All");
  const [sortBy, setSortBy] = useState("name");
  const [selected, setSelected] = useState<Campaign | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Campaign | null>(null);
  const [form, setForm] = useState<Omit<Campaign, "id">>(emptyForm());

  const updateCampaigns = (next: Campaign[]) => {
    setCampaigns(next);
    saveCampaigns(next);
  };

  const channels = [...new Set(campaigns.map((c) => c.channel))];

  const filtered = useMemo(() => {
    const result = campaigns.filter((c) => {
      const term = search.toLowerCase();
      const matchesSearch =
        c.name.toLowerCase().includes(term) ||
        c.channel.toLowerCase().includes(term) ||
        c.owner.toLowerCase().includes(term);

      return (
        matchesSearch &&
        (statusFilter === "All" || c.status === statusFilter) &&
        (channelFilter === "All" || c.channel === channelFilter)
      );
    });

    return result.sort((a, b) => {
      if (sortBy === "spend") return b.spend - a.spend;
      if (sortBy === "attendees") return b.admittedAttendees - a.admittedAttendees;
      if (sortBy === "budget") return b.budget - a.budget;
      return a.name.localeCompare(b.name);
    });
  }, [campaigns, search, statusFilter, channelFilter, sortBy]);

  const totalBudget = campaigns.reduce((sum, c) => sum + c.budget, 0);
  const totalSpend = campaigns.reduce((sum, c) => sum + c.spend, 0);
  const totalRegistrations = campaigns.reduce((sum, c) => sum + c.registrations, 0);
  const totalAttendees = campaigns.reduce((sum, c) => sum + c.admittedAttendees, 0);

  const openNewForm = () => {
    setEditing(null);
    setForm(emptyForm());
    setShowForm(true);
  };

  const openEditForm = (campaign: Campaign) => {
    setEditing(campaign);
    const { id, ...details } = campaign;
    setForm(details);
    setSelected(null);
    setShowForm(true);
  };

  const handleSave = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.name.trim() || !form.owner.trim()) {
      alert("Please enter a campaign name and owner.");
      return;
    }

    if (editing) {
      updateCampaigns(
        campaigns.map((c) =>
          c.id === editing.id ? { ...form, id: editing.id } : c
        )
      );
    } else {
      const newCampaign: Campaign = {
        ...form,
        id: `camp-${Date.now()}`,
      };
      updateCampaigns([...campaigns, newCampaign]);
    }

    setShowForm(false);
    setEditing(null);
    setForm(emptyForm());
  };

  const handleDelete = (campaign: Campaign) => {
    if (!window.confirm(`Delete "${campaign.name}"?`)) return;

    updateCampaigns(campaigns.filter((c) => c.id !== campaign.id));
    setSelected(null);
  };

  return (
    <div className="campaign-page">
      <div className="page-heading">
        <div>
          <h3>Campaign Management</h3>
          <p>Manage acquisition campaigns and monitor attendee growth.</p>
        </div>
        <button className="primary-button" onClick={openNewForm}>
          + New Campaign
        </button>
      </div>

      <div className="stats campaign-stats">
        <div className="stat">
          <p>Total Campaigns</p>
          <strong>{campaigns.length}</strong>
          <span>Planning records</span>
        </div>
        <div className="stat">
          <p>Total Budget</p>
          <strong>{money(totalBudget)}</strong>
          <span>Allocated budget</span>
        </div>
        <div className="stat">
          <p>Total Spend</p>
          <strong>{money(totalSpend)}</strong>
          <span>{budgetUtilization(totalSpend, totalBudget).toFixed(1)}% utilized</span>
        </div>
        <div className="stat">
          <p>Admitted Attendees</p>
          <strong>{totalAttendees.toLocaleString("en-IN")}</strong>
          <span>{totalRegistrations.toLocaleString("en-IN")} registrations</span>
        </div>
      </div>

      <div className="card campaign-toolbar">
        <div className="search-box">
          <span>⌕</span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search campaigns, channels or owners..."
          />
        </div>

        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="All">All statuses</option>
          <option>Strong</option>
          <option>On Track</option>
          <option>Watch</option>
          <option>Underperforming</option>
          <option>Completed</option>
          <option>Archived</option>
        </select>

        <select value={channelFilter} onChange={(e) => setChannelFilter(e.target.value)}>
          <option value="All">All channels</option>
          {channels.map((channel) => (
            <option key={channel}>{channel}</option>
          ))}
        </select>

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="name">Sort: Name</option>
          <option value="spend">Sort: Highest spend</option>
          <option value="attendees">Sort: Most attendees</option>
          <option value="budget">Sort: Highest budget</option>
        </select>
      </div>

      <div className="card campaign-table-card">
        <div className="card-header">
          <div>
            <h4>Campaign Performance</h4>
            <p>{filtered.length} campaigns shown · Planning/demo data</p>
          </div>
        </div>

        <div className="table-wrapper">
          <table className="campaign-table">
            <thead>
              <tr>
                <th>Campaign</th>
                <th>Status</th>
                <th>Budget</th>
                <th>Spend</th>
                <th>Registrations</th>
                <th>Attendees</th>
                <th>Reg. Rate</th>
                <th>Attendance</th>
                <th>Cost / Attendee</th>
                <th>Target Gap</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => {
                const gap = targetGap(c.targetAttendees, c.admittedAttendees);
                return (
                  <tr key={c.id}>
                    <td>
                      <div className="campaign-name">
                        <strong>{c.name}</strong>
                        <span>{c.channel} · {c.owner}</span>
                      </div>
                    </td>
                    <td>
                      <span className={`status status-${c.status.toLowerCase().replace(" ", "-")}`}>
                        {c.status}
                      </span>
                    </td>
                    <td>{money(c.budget)}</td>
                    <td>{money(c.spend)}</td>
                    <td>{c.registrations.toLocaleString("en-IN")}</td>
                    <td>{c.admittedAttendees.toLocaleString("en-IN")}</td>
                    <td>{registrationRate(c.registrations, c.reach).toFixed(2)}%</td>
                    <td>{attendanceRate(c.admittedAttendees, c.registrations).toFixed(1)}%</td>
                    <td>{money(costPerAttendee(c.spend, c.admittedAttendees))}</td>
                    <td className={gap <= 0 ? "gap-negative" : "gap-positive"}>
                      {gap > 0 ? "+" : ""}{gap.toLocaleString("en-IN")}
                    </td>
                    <td>
                      <button className="view-button" onClick={() => setSelected(c)}>
                        View
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="empty-table">
            <h4>No campaigns found</h4>
            <p>Try another search term or filter.</p>
          </div>
        )}
      </div>

      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="campaign-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <p className="eyebrow">CAMPAIGN DETAILS</p>
                <h3>{selected.name}</h3>
                <span>{selected.channel}</span>
              </div>
              <button className="close-button" onClick={() => setSelected(null)}>×</button>
            </div>

            <div className="modal-grid">
              <div><span>Owner</span><strong>{selected.owner}</strong></div>
              <div><span>Status</span><strong>{selected.status}</strong></div>
              <div><span>Start date</span><strong>{selected.startDate || "—"}</strong></div>
              <div><span>End date</span><strong>{selected.endDate || "—"}</strong></div>
              <div><span>Reach</span><strong>{selected.reach.toLocaleString("en-IN")}</strong></div>
              <div><span>Registrations</span><strong>{selected.registrations.toLocaleString("en-IN")}</strong></div>
              <div><span>Admitted attendees</span><strong>{selected.admittedAttendees.toLocaleString("en-IN")}</strong></div>
              <div><span>Target attendees</span><strong>{selected.targetAttendees.toLocaleString("en-IN")}</strong></div>
              <div><span>Registration rate</span><strong>{registrationRate(selected.registrations, selected.reach).toFixed(2)}%</strong></div>
              <div><span>Attendance rate</span><strong>{attendanceRate(selected.admittedAttendees, selected.registrations).toFixed(1)}%</strong></div>
              <div><span>Cost / registration</span><strong>{money(costPerRegistration(selected.spend, selected.registrations))}</strong></div>
              <div><span>Cost / attendee</span><strong>{money(costPerAttendee(selected.spend, selected.admittedAttendees))}</strong></div>
            </div>

            <div className="modal-note">
              <span>Notes</span>
              <p>{selected.notes || "No notes added."}</p>
            </div>

            <div className="modal-actions">
              <button className="primary-button" onClick={() => openEditForm(selected)}>Edit campaign</button>
              <button className="view-button" onClick={() => handleDelete(selected)}>Delete</button>
            </div>
          </div>
        </div>
      )}

      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="campaign-modal form-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <p className="eyebrow">CAMPAIGN WORKSPACE</p>
                <h3>{editing ? "Edit Campaign" : "Create Campaign"}</h3>
                <span>Enter campaign information below.</span>
              </div>
              <button className="close-button" onClick={() => setShowForm(false)}>×</button>
            </div>

            <form className="campaign-form" onSubmit={handleSave}>
              <label>
                Campaign name *
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </label>

              <div className="form-grid">
                <label>
                  Channel
                  <select value={form.channel} onChange={(e) => setForm({ ...form, channel: e.target.value })}>
                    {["Student Referrals", "College Partnerships", "Campus Ambassadors", "Organic Search", "Paid Retargeting", "Other"].map((v) => <option key={v}>{v}</option>)}
                  </select>
                </label>
                <label>
                  Owner *
                  <input required value={form.owner} onChange={(e) => setForm({ ...form, owner: e.target.value })} />
                </label>
                <label>
                  Start date
                  <input type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
                </label>
                <label>
                  End date
                  <input type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
                </label>
                <label>
                  Budget (₹)
                  <input type="number" min="0" value={form.budget} onChange={(e) => setForm({ ...form, budget: Number(e.target.value) })} />
                </label>
                <label>
                  Spend (₹)
                  <input type="number" min="0" value={form.spend} onChange={(e) => setForm({ ...form, spend: Number(e.target.value) })} />
                </label>
                <label>
                  Reach
                  <input type="number" min="0" value={form.reach} onChange={(e) => setForm({ ...form, reach: Number(e.target.value) })} />
                </label>
                <label>
                  Registrations
                  <input type="number" min="0" value={form.registrations} onChange={(e) => setForm({ ...form, registrations: Number(e.target.value) })} />
                </label>
                <label>
                  Admitted attendees
                  <input type="number" min="0" value={form.admittedAttendees} onChange={(e) => setForm({ ...form, admittedAttendees: Number(e.target.value) })} />
                </label>
                <label>
                  Target attendees
                  <input type="number" min="0" value={form.targetAttendees} onChange={(e) => setForm({ ...form, targetAttendees: Number(e.target.value) })} />
                </label>
                <label>
                  Status
                  <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as CampaignStatus })}>
                    {["Strong", "On Track", "Watch", "Underperforming", "Completed", "Archived"].map((v) => <option key={v}>{v}</option>)}
                  </select>
                </label>
              </div>

              <label>
                Notes
                <textarea rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
              </label>

              <div className="modal-actions">
                <button type="button" className="view-button" onClick={() => setShowForm(false)}>Cancel</button>
                <button type="submit" className="primary-button">{editing ? "Save Changes" : "Create Campaign"}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Campaigns;
