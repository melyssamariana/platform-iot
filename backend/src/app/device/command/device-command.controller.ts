import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { DeviceCommandService } from '../command/device-command.service';
import { DeviceCommand } from '../command/device-command.entity';

@Controller('device-commands')
export class DeviceCommandController {
  constructor(private readonly commandService: DeviceCommandService) {}

  @Get()
  findAll(): Promise<DeviceCommand[]> {
    return this.commandService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<DeviceCommand | null> {
    return this.commandService.findOne(id);
  }

  @Post()
  create(@Body() command: Partial<DeviceCommand>): Promise<DeviceCommand> {
    return this.commandService.create(command);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() update: Partial<DeviceCommand>): Promise<DeviceCommand> {
    const updated = await this.commandService.update(id, update);
    if (!updated) {
      throw new Error('DeviceCommand not found');
    }
    return updated;
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.commandService.remove(id);
  }
}
