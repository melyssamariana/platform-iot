import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Device } from '../device.entity';

@Entity()
export class DeviceData {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => Device, device => device.data)
  device!: Device;

  @CreateDateColumn()
  timestamp!: Date;

  @Column('jsonb')
  data!: {
    temperature?: number;
    humidity?: number;
    battery?: number;
    location?: string;
    [key: string]: any;
  };
}
