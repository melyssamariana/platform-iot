import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Device } from './device.entity';

@Injectable()
export class DeviceService {
  constructor(
    @InjectRepository(Device)
    private readonly deviceRepository: Repository<Device>,
  ) {}

  async findAll(): Promise<any[]> {
    const devices = await this.deviceRepository.find({ relations: ["data"] });
    // Retorna apenas o último dado (lastData) e sua data de envio (timestamp)
    return devices.map(device => {
      const { data, ...rest } = device;
      const lastDataObj = Array.isArray(data) && data.length > 0
        ? data.reduce((a, b) => (new Date(a.timestamp) > new Date(b.timestamp) ? a : b))
        : null;
      return {
        ...rest,
        lastData: lastDataObj ? lastDataObj.data : null,
        lastDataTimestamp: lastDataObj ? lastDataObj.timestamp : null
      };
    });
  }

  async findOne(id: string): Promise<Device | null> {
    return this.deviceRepository.findOne({ where: { id } });
  }

  async create(device: Partial<Device>): Promise<Device> {
    return this.deviceRepository.save(device);
  }

  async update(id: string, update: Partial<Device>): Promise<Device | null> {
    await this.deviceRepository.update(id, update);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.deviceRepository.delete(id);
  }
}
