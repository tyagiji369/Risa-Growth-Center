import type { Campaign } from "../types";
import { initialCampaigns } from "./campaigns";

const STORAGE_KEY = "risa-growth-campaigns";

export function getCampaigns(): Campaign[] {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(initialCampaigns)
    );

    return initialCampaigns;
  }

  try {
    return JSON.parse(saved) as Campaign[];
  } catch {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(initialCampaigns)
    );

    return initialCampaigns;
  }
}

export function saveCampaigns(campaigns: Campaign[]) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(campaigns)
  );
}