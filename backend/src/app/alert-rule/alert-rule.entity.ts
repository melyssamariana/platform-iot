import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Device } from '../device/device.entity';

export type AlertRuleCondition = '>' | '<' | '=' | '>=' | '<=';
export type AlertRuleAction = 'email' | 'visual' | 'webhook';

@Entity()
export class AlertRule {
  @PrimaryGeneratedColumn('uuid')
  id?: string;

  @ManyToOne(() => Device, { nullable: true })
  device?: Device;

  @Column({ nullable: true })
  groupId?: string;

  @Column()
  dataType!: string; // Ex: temperatura, umidade

  @Column({ type: 'enum', enum: ['>', '<', '=', '>=', '<='] })
  condition!: AlertRuleCondition;

  @Column('float')
  value!: number;

  @Column({ type: 'enum', enum: ['email', 'visual', 'webhook'] })
  action!: AlertRuleAction;

  @Column({ default: true })
  active: boolean = true;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @CreateDateColumn()
  createdAt?: Date;

  @UpdateDateColumn()
  updatedAt?: Date;
}
