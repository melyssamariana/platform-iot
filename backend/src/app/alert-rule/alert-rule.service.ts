import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindOptionsWhere } from 'typeorm';
import { AlertRule } from './alert-rule.entity';

@Injectable()
export class AlertRuleService {
  constructor(
    @InjectRepository(AlertRule)
    private readonly alertRuleRepo: Repository<AlertRule>,
  ) {}

  async create(data: Partial<AlertRule>): Promise<AlertRule> {
    const rule = this.alertRuleRepo.create(data);
    return this.alertRuleRepo.save(rule);
  }

  async findAll(filters?: {
    deviceId?: string;
    active?: boolean;
    dataType?: string;
  }): Promise<AlertRule[]> {
    const where: FindOptionsWhere<AlertRule> = {};
    if (filters?.deviceId) where.device = { id: filters.deviceId } as any;
    if (filters?.active !== undefined) where.active = filters.active;
    if (filters?.dataType) where.dataType = filters.dataType;
    return this.alertRuleRepo.find({ where, relations: ['device'] });
  }

  async findOne(id: string): Promise<AlertRule | null> {
    return this.alertRuleRepo.findOne({ where: { id }, relations: ['device'] });
  }

  async update(id: string, data: Partial<AlertRule>): Promise<AlertRule> {
    await this.alertRuleRepo.update(id, data);
    return this.findOne(id) as Promise<AlertRule>;
  }

  async remove(id: string): Promise<void> {
    await this.alertRuleRepo.delete(id);
  }
}
