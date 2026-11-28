export type CampaignStatus =
  | "Strong"
  | "On Track"
  | "Watch"
  | "Underperforming"
  | "Completed"
  | "Archived";

export interface Campaign {
  id: string;
  name: string;
  channel: string;
  owner: string;
  startDate: string;
  endDate: string;

  budget: number;
  spend: number;

  reach: number;
  registrations: number;
  admittedAttendees: number;

  targetAttendees: number;

  status: CampaignStatus;
  notes: string;
}