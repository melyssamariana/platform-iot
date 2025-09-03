import { Controller, Get, Post, Body, Query, Param, Patch, Delete } from '@nestjs/common';
import { EventLogService } from './event-log.service';
import { EventLog } from './event-log.entity';

@Controller('logs')
export class EventLogController {
  constructor(private readonly service: EventLogService) {}

  @Post()
  async create(@Body() body: Partial<EventLog> | Partial<EventLog>[]): Promise<EventLog | EventLog[]> {
    if (Array.isArray(body)) return this.service.createMany(body);
    return this.service.create(body);
  }

  @Get()
  async findAll(@Query() query: any): Promise<EventLog[]> {
    return this.service.findAll(query);
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<EventLog | null> {
    return this.service.findOne(id);
  }

  @Patch(':id/acknowledge')
  async acknowledge(@Param('id') id: string, @Body('acknowledged') acknowledged: boolean): Promise<EventLog | null> {
    return this.service.acknowledge(id, acknowledged);
  }

  @Delete(':id')
  async delete(@Param('id') id: string): Promise<void> {
    return this.service.delete(id);
  }

  @Get('unacknowledged/count')
  async unacknowledgedCount(): Promise<{ count: number }> {
    const count = await this.service.unacknowledgedCount();
    return { count };
  }
}
