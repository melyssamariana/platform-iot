import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DeviceCommand } from './device-command.entity';

type DeviceCommandStatus = 'pending' | 'sent' | 'executed' | 'failed';

@Injectable()
export class DeviceCommandService {
  constructor(
    @InjectRepository(DeviceCommand)
    private readonly commandRepository: Repository<DeviceCommand>,
  ) {}

  async findAll(): Promise<DeviceCommand[]> {
    return this.commandRepository.find();
  }

  async findByDevice(deviceId: string): Promise<DeviceCommand[]> {
    return this.commandRepository.find({ where: { device: { id: deviceId } } });
  }

  async findByStatus(status: DeviceCommandStatus): Promise<DeviceCommand[]> {
    return this.commandRepository.find({ where: { status } });
  }

  async auditCommand(id: string, auditedBy: string, auditTimestamp: Date = new Date()): Promise<DeviceCommand | null> {
    await this.commandRepository.update(id, { auditedBy, auditTimestamp });
    return this.findOne(id);
  }

  async findOne(id: string): Promise<DeviceCommand | null> {
    return this.commandRepository.findOne({ where: { id } });
  }

  async create(command: Partial<DeviceCommand>): Promise<DeviceCommand> {
    return this.commandRepository.save(command);
  }

  async update(id: string, update: Partial<DeviceCommand>): Promise<DeviceCommand | null> {
    await this.commandRepository.update(id, update);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.commandRepository.delete(id);
  }
}
