import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DeviceData } from './device-data.entity';

@Injectable()
export class DeviceDataService {
  constructor(
    @InjectRepository(DeviceData)
    private readonly dataRepository: Repository<DeviceData>,
  ) {}

  async findAll(): Promise<DeviceData[]> {
    return this.dataRepository.find({
      order: { timestamp: "DESC" },
      take: 10,
      relations: ["device"]
    });
  }

  async findOne(id: string): Promise<DeviceData | null> {
    return this.dataRepository.findOne({ where: { id } });
  }

  async create(data: Partial<DeviceData>): Promise<DeviceData> {
    return this.dataRepository.save(data);
  }

  async update(id: string, update: Partial<DeviceData>): Promise<DeviceData | null> {
    await this.dataRepository.update(id, update);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.dataRepository.delete(id);
  }
}
