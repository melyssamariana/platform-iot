import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindOptionsWhere } from 'typeorm';
import { Automation } from './automation.entity';
import { AutomationTrigger } from './automation-trigger.entity';
import { AutomationAction } from './automation-action.entity';

@Injectable()
export class AutomationService {
  constructor(
    @InjectRepository(Automation)
    private readonly automationRepo: Repository<Automation>,
    @InjectRepository(AutomationTrigger)
    private readonly triggerRepo: Repository<AutomationTrigger>,
    @InjectRepository(AutomationAction)
    private readonly actionRepo: Repository<AutomationAction>,
  ) {}

  async create(data: Partial<Automation>): Promise<Automation> {
    const automation = this.automationRepo.create(data);
    return this.automationRepo.save(automation);
  }

  async findAll(filters?: {
    active?: boolean;
    triggerType?: string;
    actionType?: string;
    deviceId?: string;
  }): Promise<Automation[]> {
    const where: FindOptionsWhere<Automation> = {};
    if (filters?.active !== undefined) where.active = filters.active;
    // Filtros avançados podem ser implementados com queryBuilder
    return this.automationRepo.find({
      where,
      relations: ['triggers', 'actions'],
      order: { priority: 'DESC', createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Automation | null> {
    return this.automationRepo.findOne({ where: { id }, relations: ['triggers', 'actions'] });
  }

  async update(id: string, data: Partial<Automation>): Promise<Automation> {
    await this.automationRepo.update(id, data);
    return this.findOne(id) as Promise<Automation>;
  }

  async remove(id: string): Promise<void> {
    await this.automationRepo.delete(id);
  }

  async duplicate(id: string): Promise<Automation | null> {
    const original = await this.findOne(id);
    if (!original) return null;
    const copy = this.automationRepo.create({
      ...original,
      id: undefined,
      name: original.name + ' (Cópia)',
      createdAt: undefined,
      updatedAt: undefined,
      triggers: original.triggers?.map(t => ({ ...t, id: undefined })) || [],
      actions: original.actions?.map(a => ({ ...a, id: undefined })) || [],
    });
    return this.automationRepo.save(copy);
  }
}
