import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { User } from '../user/user.entity';
import { DeviceData } from './data/device-data.entity';
import { DeviceCommand } from './command/device-command.entity';

@Entity()
export class Device {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  name!: string;

  @Column({ unique: true })
  serialNumber!: string;

  @Column({ nullable: true })
  type?: string;

  @Column({ nullable: true })
  model?: string;

  @Column({ nullable: true })
  firmwareVersion?: string;

  @Column({ nullable: true })
  location?: string;

  @Column({ default: true })
  isActive!: boolean;

  @Column({ default: 'offline' })
  status!: 'online' | 'offline' | 'error' | 'maintenance';

  @Column({ nullable: true })
  lastCommunication?: Date;

  @Column({ type: 'jsonb', nullable: true })
  config?: Record<string, any>; // configurações customizadas

  @Column({ type: 'jsonb', nullable: true })
  sensors?: string[]; // lista de sensores presentes

  @ManyToOne(() => User, user => user.devices)
  user!: User;

  @OneToMany(() => DeviceData, (data: DeviceData) => data.device)
  data!: DeviceData[];

  @OneToMany(() => DeviceCommand, (command: DeviceCommand) => command.device)
  commands!: DeviceCommand[];

  @Column({ default: 60 })
  dataFrequency!: number; // em segundos

  @Column({ nullable: true })
  alertThresholds?: string; // JSON string com limites
}
