import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Device } from '../device/device.entity';

export type EventLogType = 'battery_low' | 'device_disconnected' | 'threshold_exceeded' | 'custom';
export type EventLogSeverity = 'info' | 'warning' | 'error' | 'critical';

@Entity()
export class EventLog {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => Device, { nullable: true })
  device!: Device;

  @CreateDateColumn()
  timestamp!: Date;

  @Column({ type: 'varchar' })
  type!: EventLogType;

  @Column({ type: 'varchar' })
  severity!: EventLogSeverity;

  @Column({ type: 'text' })
  message!: string;

  @Column({ type: 'jsonb', nullable: true })
  data?: Record<string, any>;

  @Column({ type: 'boolean', default: false })
  acknowledged!: boolean;
}
