import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In, MoreThanOrEqual, LessThanOrEqual } from 'typeorm';
import { EventLog } from './event-log.entity';

@Injectable()
export class EventLogService {
  constructor(
    @InjectRepository(EventLog)
    private readonly eventLogRepo: Repository<EventLog>,
  ) {}

  async create(log: Partial<EventLog>): Promise<EventLog> {
    return this.eventLogRepo.save(log);
  }

  async createMany(logs: Partial<EventLog>[]): Promise<EventLog[]> {
    return this.eventLogRepo.save(logs);
  }

  async findAll(filters: any = {}): Promise<EventLog[]> {
    const where: any = {};
    if (filters.type) where.type = In(Array.isArray(filters.type) ? filters.type : [filters.type]);
    if (filters.severity) where.severity = In(Array.isArray(filters.severity) ? filters.severity : [filters.severity]);
    if (filters.deviceId) where.device = { id: filters.deviceId };
    if (filters.acknowledged !== undefined) where.acknowledged = filters.acknowledged;
    if (filters.startDate) where.timestamp = MoreThanOrEqual(new Date(filters.startDate));
    if (filters.endDate) where.timestamp = LessThanOrEqual(new Date(filters.endDate));
    return this.eventLogRepo.find({ where, order: { timestamp: 'DESC' }, relations: ['device'] });
  }

  async findOne(id: string): Promise<EventLog | null> {
    return this.eventLogRepo.findOne({ where: { id }, relations: ['device'] });
  }

  async acknowledge(id: string, value: boolean): Promise<EventLog | null> {
    const log = await this.findOne(id);
    if (!log) return null;
    log.acknowledged = value;
    await this.eventLogRepo.save(log);
    return log;
  }

  async delete(id: string): Promise<void> {
    await this.eventLogRepo.delete(id);
  }

  async unacknowledgedCount(): Promise<number> {
    return this.eventLogRepo.count({ where: { acknowledged: false } });
  }
}
