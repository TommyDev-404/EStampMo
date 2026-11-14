import { Module } from '@nestjs/common';
import { FlagCeremonyService } from './flag-ceremony.service';
import { FlagCeremonyController } from './flag-ceremony.controller';

@Module({
  controllers: [FlagCeremonyController],
  providers: [FlagCeremonyService],
})
export class FlagCeremonyModule {}
