import { Module } from '@nestjs/common';
import { HealthController } from './health.controller.js';
import { RoomsController } from './rooms.controller.js';

@Module({
  controllers: [HealthController, RoomsController],
})
export class AppModule {}
