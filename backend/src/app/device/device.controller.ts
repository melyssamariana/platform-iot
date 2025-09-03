import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { DeviceService } from './device.service';
import { Device } from './device.entity';

@Controller('devices')
export class DeviceController {
  constructor(private readonly deviceService: DeviceService) {}

  @Get()
  findAll(): Promise<Device[]> {
    return this.deviceService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Device | null> {
    return this.deviceService.findOne(id);
  }

  @Post()
  create(@Body() device: Partial<Device>): Promise<Device> {
    return this.deviceService.create(device);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() update: Partial<Device>): Promise<Device | null> {
    return this.deviceService.update(id, update);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.deviceService.remove(id);
  }
}
