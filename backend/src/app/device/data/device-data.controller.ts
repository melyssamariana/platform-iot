import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { DeviceDataService } from './device-data.service';
import { DeviceData } from '../data/device-data.entity';

@Controller('device-data')
export class DeviceDataController {
  constructor(private readonly dataService: DeviceDataService) {}

  @Get()
  findAll(): Promise<DeviceData[]> {
    return this.dataService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<DeviceData | null> {
    return this.dataService.findOne(id);
  }

  @Post()
  create(@Body() data: Partial<DeviceData>): Promise<DeviceData> {
    return this.dataService.create(data);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() update: Partial<DeviceData>): Promise<DeviceData | null> {
    return this.dataService.update(id, update);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.dataService.remove(id);
  }
}
