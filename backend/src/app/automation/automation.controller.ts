import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Query,
} from '@nestjs/common';
import { AutomationService } from './automation.service';
import { Automation } from './automation.entity';

@Controller('automations')
export class AutomationController {
  constructor(private readonly service: AutomationService) {}

  @Get()
  async findAll(
    @Query('active') active?: string,
    @Query('triggerType') triggerType?: string,
    @Query('actionType') actionType?: string,
    @Query('deviceId') deviceId?: string,
  ): Promise<Automation[]> {
    return this.service.findAll({
      active: active !== undefined ? active === 'true' : undefined,
      triggerType,
      actionType,
      deviceId,
    });
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Automation | null> {
    return this.service.findOne(id);
  }

  @Post()
  async create(@Body() data: Partial<Automation>): Promise<Automation> {
    return this.service.create(data);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() data: Partial<Automation>): Promise<Automation> {
    return this.service.update(id, data);
  }

  @Delete(':id')
  async remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }

  @Post(':id/duplicate')
  async duplicate(@Param('id') id: string): Promise<Automation | null> {
    return this.service.duplicate(id);
  }
}
