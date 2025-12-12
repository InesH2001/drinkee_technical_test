import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { EventsService } from './events.service';

@ApiTags('events')
@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Get()
  @ApiOperation({ summary: 'Récupérer tous les événements' })
  @ApiResponse({ status: 200, description: 'Liste des événements' })
  getAllEvents() {
    return this.eventsService.getAllEvents();
  }

  @Get('stats/summary')
  @ApiOperation({ summary: 'Récupérer les statistiques' })
  @ApiResponse({ status: 200, description: 'Statistiques globales' })
  getStatsSummary() {
    return this.eventsService.getStatsSummary();
  }
}
