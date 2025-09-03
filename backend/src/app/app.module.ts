import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { Device } from './device/device.entity';
import { DeviceCommand } from './device/command/device-command.entity';
import { User } from './user/user.entity';
import { DeviceData } from './device/data/device-data.entity';
import { Automation } from './automation/automation.entity';
import { AutomationTrigger } from './automation/automation-trigger.entity';
import { AutomationAction } from './automation/automation-action.entity';
import { AutomationService } from './automation/automation.service';
import { AutomationController } from './automation/automation.controller';
import { DeviceDataService } from './device/data/device-data.service';
import { DeviceDataController } from './device/data/device-data.controller';
import { DeviceController } from './device/device.controller';
import { DeviceService } from './device/device.service';
import { UserController } from './user/user.controller';
import { UserService } from './user/user.service';
import { DeviceCommandService } from './device/command/device-command.service';
import { DeviceCommandController } from './device/command/device-command.controller';
import { AlertRule } from './alert-rule/alert-rule.entity';
import { AlertRuleService } from './alert-rule/alert-rule.service';
import { AlertRuleController } from './alert-rule/alert-rule.controller';
import { EventLogController } from './event-log/event-log.controller';
import { EventLogService } from './event-log/event-log.service';
import { EventLog } from './event-log/event-log.entity';


@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'smartair-user.coqfqdmu41ep.us-east-2.rds.amazonaws.com',
      port: 5432,
      username: 'smartairuser',
      password: '7cLjSM0AfIHAVCe',
      database: 'platform-iot',
      entities: [Device, DeviceCommand, User, DeviceData, AlertRule, Automation, AutomationTrigger, AutomationAction, EventLog],
      synchronize: true,
    }),
    TypeOrmModule.forFeature([Device, DeviceCommand, User, DeviceData, AlertRule, Automation, AutomationTrigger, AutomationAction, EventLog]),
  ],
  controllers: [AppController, DeviceDataController, DeviceController, UserController, DeviceCommandController, AlertRuleController, AutomationController, EventLogController],
  providers: [AppService, DeviceDataService, DeviceService, UserService, DeviceCommandService, AlertRuleService, AutomationService, EventLogService],
})
export class AppModule {}
