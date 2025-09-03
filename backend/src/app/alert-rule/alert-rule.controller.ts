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
import { AlertRuleService } from './alert-rule.service';
import { AlertRule } from './alert-rule.entity';

@Controller('alert-rules')
export class AlertRuleController {
  constructor(private readonly service: AlertRuleService) {}

  @Get()
  async findAll(
    @Query('deviceId') deviceId?: string,
    @Query('active') active?: string,
    @Query('dataType') dataType?: string,
  ): Promise<AlertRule[]> {
    return this.service.findAll({
      deviceId,
      active: active !== undefined ? active === 'true' : undefined,
      dataType,
    });
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<AlertRule | null> {
    return this.service.findOne(id);
  }

  @Post()
  async create(@Body() data: Partial<AlertRule>): Promise<AlertRule> {
    return this.service.create(data);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() data: Partial<AlertRule>): Promise<AlertRule> {
    return this.service.update(id, data);
  }

  @Delete(':id')
  async remove(@Param('id') id: string): Promise<void> {
    return this.service.remove(id);
  }
}
