import { Module } from "@nestjs/common";
import { FinesService } from "./fines.service";
import { FinesScheduler } from "./fines.scheduler";

@Module({
  providers: [FinesService, FinesScheduler],
  exports: [FinesService],
})
export class FinesModule {}
