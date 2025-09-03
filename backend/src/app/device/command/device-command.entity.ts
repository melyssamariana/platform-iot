import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Device } from '../device.entity';
import { User } from '../../user/user.entity';

@Entity()
export class DeviceCommand {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => Device, device => device.commands)
  device!: Device;

  @ManyToOne(() => User)
  user!: User;

  @Column()
  command!: string;

  @Column({ nullable: true })
  parameters?: string; // JSON string

  @CreateDateColumn()
  timestamp!: Date;

  @Column({ default: 'pending' })
  status!: 'pending' | 'sent' | 'executed' | 'failed';

  @Column({ nullable: true })
  result?: string; // resultado do comando (JSON ou texto)

  @Column({ nullable: true })
  error?: string; // mensagem de erro, se houver

  @Column({ nullable: true })
  auditedBy?: string; // usuário/admin que auditou

  @Column({ nullable: true })
  auditTimestamp?: Date;
}
