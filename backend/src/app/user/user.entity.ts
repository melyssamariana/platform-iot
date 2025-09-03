import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Device } from '../device/device.entity';
import { Role } from './role.entity';

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  password!: string;

  @Column({ default: true })
  isActive!: boolean;

  @Column({ nullable: true })
  name!: string;

  @OneToMany(() => Device, device => device.user)
  devices!: Device[];

  @Column({ type: 'enum', enum: Role, default: Role.USER })
  role!: Role;
}
