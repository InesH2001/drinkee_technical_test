import { Event, Stats } from "@/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const api = {
  async getEvents(): Promise<Event[]> {
    const res = await fetch(`${API_URL}/events`);
    return res.json();
  },

  async getStats(): Promise<Stats> {
    const res = await fetch(`${API_URL}/events/stats/summary`);
    return res.json();
  },
};
