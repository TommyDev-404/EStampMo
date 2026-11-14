import {
  Injectable,
  Logger,
  OnApplicationBootstrap,
} from "@nestjs/common";
import { Cron, CronExpression } from "@nestjs/schedule";
import { FinesService } from "./fines.service";

@Injectable()
export class FinesScheduler implements OnApplicationBootstrap {
  private readonly logger = new Logger(FinesScheduler.name);
  private isRunning = false;

  constructor(private readonly finesService: FinesService) {}

  async onApplicationBootstrap() {
    await this.handleFineAssessment();
  }

  @Cron(CronExpression.EVERY_MINUTE, {
    timeZone: "Asia/Manila",
  })
  async handleFineAssessment() {
    if (this.isRunning) {
      this.logger.warn("Fine assessment is already running. Skipping...");
      return;
    }

    this.isRunning = true;
    this.logger.log("Starting automatic fine assessment...");

    try {
      try {
        const eventResult = await this.finesService.assessCompletedEvents();

        this.logger.log(
          `Event assessment completed: ${eventResult.finesCreated} fine records created.`,
        );
      } catch (error) {
        this.logger.error(
          "Event fine assessment failed.",
          error instanceof Error ? error.stack : String(error),
        );
      }

      try {
        const ceremonyResult = await this.finesService.assessCompletedFlagCeremonies();

        this.logger.log(
          `Flag ceremony assessment completed: ${ceremonyResult.finesCreated} fine records created.`,
        );
      } catch (error) {
        this.logger.error(
          "Flag ceremony fine assessment failed.",
          error instanceof Error ? error.stack : String(error),
        );
      }
    } finally {
      this.isRunning = false;
    }
  }
}