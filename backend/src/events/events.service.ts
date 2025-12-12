import { Injectable } from '@nestjs/common';
import { EVENTS, Event } from '../data/events.data';

@Injectable()
export class EventsService {
  getAllEvents(): Event[] {
    return EVENTS;
  }

  getStatsSummary() {
    const totalLiters = EVENTS.reduce((sum, event) => sum + event.liters, 0);
    const totalRevenue = EVENTS.reduce(
      (sum, event) => sum + event.revenue_eur,
      0,
    );
    const venues = [...new Set(EVENTS.map((event) => event.venue))];

    return {
      total_liters: totalLiters,
      total_ca: totalRevenue,
      distinct_venues: venues,
    };
  }
}
