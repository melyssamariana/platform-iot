import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Automation } from './automation.entity';

export type TriggerCondition = '>' | '<' | '=' | '>=' | '<=' | 'contains';

@Entity()
export class AutomationTrigger {
  @PrimaryGeneratedColumn('uuid')
  id?: string;

  @ManyToOne(() => Automation, automation => automation.triggers)
  automation?: Automation;

  @Column()
  type!: string; // Ex: movimento, temperatura

  @Column({ type: 'enum', enum: ['>', '<', '=', '>=', '<=', 'contains'] })
  condition!: TriggerCondition;

  @Column()
  value!: string;

  @Column({ nullable: true })
  deviceId?: string;

  @Column({ type: 'json', nullable: true })
  extraConditions?: any; // hora, dia, etc
}
