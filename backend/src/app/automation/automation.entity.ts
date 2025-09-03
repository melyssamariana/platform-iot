import { Entity, PrimaryGeneratedColumn, Column, ManyToMany, JoinTable, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { AutomationTrigger } from './automation-trigger.entity';
import { AutomationAction } from './automation-action.entity';

@Entity()
export class Automation {
  @PrimaryGeneratedColumn('uuid')
  id?: string;

  @Column()
  name!: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ default: true })
  active: boolean = true;

  @Column({ default: 1 })
  priority: number = 1;

  @Column({ default: 0 })
  delay: number = 0; // segundos

  @OneToMany(() => AutomationTrigger, trigger => trigger.automation, { cascade: true })
  triggers?: AutomationTrigger[];

  @OneToMany(() => AutomationAction, action => action.automation, { cascade: true })
  actions?: AutomationAction[];

  @CreateDateColumn()
  createdAt?: Date;

  @UpdateDateColumn()
  updatedAt?: Date;
}
