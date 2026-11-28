import type { Campaign } from "../types";

export const initialCampaigns: Campaign[] = [
  {
    id: "camp-001",
    name: "Student Referral Drive",
    channel: "Student Referrals",
    owner: "Growth Team",
    startDate: "2026-11-01",
    endDate: "2026-12-15",
    budget: 55000,
    spend: 21000,
    reach: 85000,
    registrations: 620,
    admittedAttendees: 445,
    targetAttendees: 350,
    status: "Strong",
    notes:
      "Referral-led acquisition among students and peer networks."
  },

  {
    id: "camp-002",
    name: "Delhi College Partnership",
    channel: "College Partnerships",
    owner: "Partnerships Team",
    startDate: "2026-11-05",
    endDate: "2027-01-15",
    budget: 45000,
    spend: 16000,
    reach: 70000,
    registrations: 410,
    admittedAttendees: 285,
    targetAttendees: 300,
    status: "On Track",
    notes:
      "Partnership outreach across selected Delhi colleges."
  },

  {
    id: "camp-003",
    name: "Campus Ambassador Program",
    channel: "Campus Ambassadors",
    owner: "Community Team",
    startDate: "2026-11-10",
    endDate: "2027-01-20",
    budget: 50000,
    spend: 18000,
    reach: 95000,
    registrations: 360,
    admittedAttendees: 240,
    targetAttendees: 250,
    status: "Watch",
    notes:
      "Student ambassador acquisition and campus activation."
  },

  {
    id: "camp-004",
    name: "Delhi Organic Growth",
    channel: "Organic Search",
    owner: "Growth Team",
    startDate: "2026-11-01",
    endDate: "2027-02-01",
    budget: 25000,
    spend: 9000,
    reach: 120000,
    registrations: 720,
    admittedAttendees: 515,
    targetAttendees: 250,
    status: "Strong",
    notes:
      "SEO and content-led attendee acquisition."
  },

  {
    id: "camp-005",
    name: "Paid Retargeting",
    channel: "Paid Retargeting",
    owner: "Performance Team",
    startDate: "2026-11-15",
    endDate: "2027-01-10",
    budget: 75000,
    spend: 32000,
    reach: 145000,
    registrations: 580,
    admittedAttendees: 390,
    targetAttendees: 180,
    status: "On Track",
    notes:
      "Retargeting users who previously interacted with RISA campaigns."
  }
];