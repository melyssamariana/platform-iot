import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Automation } from './automation.entity';

export type ActionType = 'command' | 'notification' | 'script';

@Entity()
export class AutomationAction {
  @PrimaryGeneratedColumn('uuid')
  id?: string;

  @ManyToOne(() => Automation, automation => automation.actions)
  automation?: Automation;

  @Column({ type: 'enum', enum: ['command', 'notification', 'script'] })
  type!: ActionType;

  @Column({ type: 'json' })
  params: any; // parâmetros do comando, notificação ou script

  @Column({ nullable: true })
  deviceId?: string;
}
