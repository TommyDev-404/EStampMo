import { Injectable, BadRequestException } from '@nestjs/common';
import { prisma } from '../lib/prisma';
import { SyncStampingRecord } from './types/stamping-record.types';

@Injectable()
export class SyncService {
  private formatTime(value: Date): string {
    return value.toISOString().slice(11, 19);
  }

  private formatDate(value: Date): string {
    return value.toISOString().slice(0, 10);
  }

  async getEvents(academicPeriodId: number) {
    const events = await prisma.events.findMany({
      where: {
        academic_period_id: academicPeriodId
      },
      select: {
        id: true,
        academic_period_id: true,
        name: true,
        start_date: true,
        end_date: true,
        start_time: true,
        end_time: true,
      },
    });

    return {
      events: events.map((event) => ({
        ...event,
        start_date: this.formatDate(event.start_date),
        end_date: this.formatDate(event.end_date),
        start_time: this.formatTime(event.start_time),
        end_time: this.formatTime(event.end_time),
      })),
      synced_at: new Date().toISOString(),
    };
  }

  async getStudents() {
    const [students, faceEmbeddings] = await Promise.all([
      prisma.students.findMany({
        select: {
          id: true,
          first_name: true,
          last_name: true,
          face_embeddings: {
            select: {
              id: true,
            },
          },
          sections: {
            select: {
              name: true,
              year_level: true,
              courses: {
                select: {
                  code: true,
                  departments: {
                    select: {
                      name: true
                    }
                  }
                },
              },
            
            },
          },
          updated_at: true
        },
      }),

      prisma.face_embeddings.findMany({
        select: {
          id: true,
          embedding: true,
        },
      }),
    ]);

    return {
      students: students.map((student) => ({
        student_id: student.id,
        face_id: student.face_embeddings[0]
          ? Number(student.face_embeddings[0].id)
          : null,
        full_name: `${student.first_name} ${student.last_name}`,
        year: Number(student.sections?.year_level) ?? null,
        section: student.sections?.name ?? null,
        course: student.sections?.courses?.code ?? null,
        department: student.sections.courses.departments.name ?? null,
        updated_at: student.updated_at
      })),
      face_embeddings: faceEmbeddings,
      synced_at: new Date().toISOString(),
    };
  }

  async getFlagCeremony(academicPeriodId: number) {
    const now = new Date();

    const flagCeremonies = await prisma.flag_ceremony_dates.findMany({
      where: {
        ceremony_date: {
          gte: now
        },
        academic_period_id: academicPeriodId
      },
      select: {
        id: true,
        academic_period_id: true,
        ceremony_date: true
      }
    })

    return {
      flag_ceremony: flagCeremonies,
      synced_at: new Date().toISOString(),
    };
  }

  async syncStampingRecords(records: SyncStampingRecord[]) {
    if (!Array.isArray(records)) {
      throw new BadRequestException(
        "Stamping records must be an array.",
      );
    }

    const syncedRecords = await prisma.$transaction(async (tx) => {
      const results: {
        student_id: string;
        stamping_type: "EVENT" | "FLAG_CEREMONY";
        event_id?: number;
        ceremony_date_id?: number;
        stamp_date: string;
      }[] = [];

      const toTime = (value: string | null): Date | null => {
        if (value === null) {
          return null;
        }

        const timestamp = new Date(value);

        if (Number.isNaN(timestamp.getTime())) {
          throw new BadRequestException(
            "Invalid stamping timestamp.",
          );
        }

        const parts = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Manila",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hourCycle: "h23",
        }).formatToParts(timestamp);

        const getPart = (type: string) =>
          parts.find((part) => part.type === type)?.value ?? "00";

        const hours = Number(getPart("hour"));
        const minutes = Number(getPart("minute"));
        const seconds = Number(getPart("second"));

        return new Date(
          Date.UTC(1970, 0, 1, hours, minutes, seconds),
        );
      };

      for (const record of records) {
        if (
          !record.student_id ||
          !/^\d{4}-\d{2}-\d{2}$/.test(record.stamp_date)
        ) {
          throw new BadRequestException(
            "Invalid stamping record.",
          );
        }

        const stampDate = new Date(
          `${record.stamp_date}T00:00:00.000Z`,
        );

        if (
          stampDate.toISOString().slice(0, 10) !== record.stamp_date
        ) {
          throw new BadRequestException(
            "Invalid stamping date.",
          );
        }

        const morningIn = toTime(record.morning_in);
        const morningOut = toTime(record.morning_out);
        const afternoonIn = toTime(record.afternoon_in);
        const afternoonOut = toTime(record.afternoon_out);

        const updateData = {
          ...(morningIn !== null && { morning_in: morningIn }),
          ...(morningOut !== null && { morning_out: morningOut }),
          ...(afternoonIn !== null && { afternoon_in: afternoonIn }),
          ...(afternoonOut !== null && { afternoon_out: afternoonOut }),
        };

        if (record.stamping_type === "EVENT") {
          if (!Number.isInteger(record.event_id)) {
            throw new BadRequestException(
              "Invalid event ID.",
            );
          }

          await tx.stamping_records.upsert({
            where: {
              student_id_event_id_stamp_date: {
                student_id: record.student_id,
                event_id: record.event_id,
                stamp_date: stampDate,
              },
            },
            create: {
              student_id: record.student_id,
              stamping_type: "EVENT",
              event_id: record.event_id,
              stamp_date: stampDate,
              morning_in: morningIn,
              morning_out: morningOut,
              afternoon_in: afternoonIn,
              afternoon_out: afternoonOut,
            },
            update: updateData,
          });

          results.push({
            student_id: record.student_id,
            stamping_type: "EVENT",
            event_id: record.event_id,
            stamp_date: record.stamp_date,
          });
        } else {
          if (
            !Number.isInteger(record.ceremony_date_id)
          ) {
            throw new BadRequestException(
              "Invalid ceremony date ID.",
            );
          }

          await tx.stamping_records.upsert({
            where: {
              student_id_ceremony_date_id: {
                student_id: record.student_id,
                ceremony_date_id: record.ceremony_date_id,
              },
            },
            create: {
              student_id: record.student_id,
              stamping_type: "FLAG_CEREMONY",
              ceremony_date_id: record.ceremony_date_id,
              stamp_date: stampDate,
              morning_in: morningIn,
              morning_out: morningOut,
              afternoon_in: afternoonIn,
              afternoon_out: afternoonOut,
            },
            update: updateData,
          });

          results.push({
            student_id: record.student_id,
            stamping_type: "FLAG_CEREMONY",
            ceremony_date_id: record.ceremony_date_id,
            stamp_date: record.stamp_date,
          });
        }
      }

      return results;
    });

    return {
      success: true,
      message: "Stamping records synced successfully.",
      synced_count: syncedRecords.length,
      synced_records: syncedRecords,
      synced_at: new Date().toISOString(),
    };
  }

}