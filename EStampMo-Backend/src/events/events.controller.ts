import { Body, Controller, Get, Put, Post, Query, ParseIntPipe, Param, Delete } from '@nestjs/common';
import { EventsService, UpdateEventDto } from './events.service';
import { CreateEventDto } from './dto/create-event.dto';
import { GetEventsQueryDto } from './dto/get-event-status.dto';

@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) { }
  
  @Get("get-all")
  getAll(@Query() query: GetEventsQueryDto) {
    return this.eventsService.getAll(query.status, query.search);
  }
  
  @Post('create')
  createEvent(@Body() createEventDto: CreateEventDto) {
    return this.eventsService.create(createEventDto);
  }

  @Put(":id")
  update(
    @Param("id", ParseIntPipe) id: number,
    @Body() updateEventDto: UpdateEventDto,
  ) {
    return this.eventsService.update(id, updateEventDto);
  }

  @Delete(":id")
  delete(@Param("id", ParseIntPipe) id: number) {
    return this.eventsService.delete(id);
  }
}
