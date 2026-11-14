import { Module } from '@nestjs/common';
import { SsgOfficersService } from './ssg-officers.service';
import { SsgOfficersController } from './ssg-officers.controller';

@Module({
  controllers: [SsgOfficersController],
  providers: [SsgOfficersService],
})
export class SsgOfficersModule {}
