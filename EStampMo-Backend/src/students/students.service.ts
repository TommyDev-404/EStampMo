
import { Injectable, NotFoundException } from '@nestjs/common';
import { prisma } from '../lib/prisma';
import { GetStudentsDto } from './dto/get-student.dto';


const STAMP_COLUMNS = [
  "morning_in",
  "morning_out",
  "afternoon_in",
  "afternoon_out",
] as const;


@Injectable()
export class StudentsService {
  async getStudents(filters: GetStudentsDto) {
    const { search, courseId, sectionId, yearLevel } = filters;

    const sectionFilter = {
      ...(courseId && {
        courses: {
          is: {
            id: Number(courseId),
          },
        },
      }),
      ...(sectionId && {
        id: Number(sectionId),
      }),
      ...(yearLevel && {
        year_level: Number(yearLevel),
      }),
    };

    const students = await prisma.students.findMany({
      where: {
        ...(search && {
          OR: [
            {
              id: {
                contains: search,
                mode: 'insensitive',
              },
            },
            {
              first_name: {
                contains: search,
                mode: 'insensitive',
              },
            },
            {
              last_name: {
                contains: search,
                mode: 'insensitive',
              },
            },
          ],
        }),
        ...((courseId || sectionId || yearLevel) && {
          sections: {
            is: sectionFilter,
          },
        }),
      },
      select: {
        id: true,
        first_name: true,
        last_name: true,
        sections: {
          select: {
            id: true,
            name: true,
            year_level: true,
            courses: {
              select: {
                code: true,
              },
            },
            flag_ceremony_assignments: {
              select: {
                frequency: true
              }
            }
          },
        },
      },
      orderBy: {
        last_name: 'asc',
      },
    });

    const studentIds = students.map((student) => student.id);

    if (studentIds.length === 0) {
      return [];
    }

    const [fines, payments] = await Promise.all([
      prisma.student_fines.groupBy({
        by: ['student_id'],
        where: {
          student_id: {
            in: studentIds,
          },
        },
        _sum: {
          amount: true,
        },
      }),

      prisma.payments.groupBy({
        by: ['student_id'],
        where: {
          student_id: {
            in: studentIds,
          },
          status: 'PAID',
        },
        _sum: {
          amount: true,
        },
      }),
    ]);

    const finesMap = new Map(
      fines.map((fine) => [
        fine.student_id,
        Number(fine._sum.amount ?? 0),
      ]),
    );

    const paymentsMap = new Map(
      payments.map((payment) => [
        payment.student_id,
        Number(payment._sum.amount ?? 0),
      ]),
    );

    return students.map((student) => {
      const totalFines = finesMap.get(student.id) ?? 0;
      const totalPaid = paymentsMap.get(student.id) ?? 0;

      const outstandingBalance = Math.max(
        0,
        totalFines - totalPaid,
      );

      const fineStatus: 'Paid' | 'Unpaid' =
        outstandingBalance === 0 ? 'Paid' : 'Unpaid';

      return {
        id: student.id,
        name: `${student.first_name} ${student.last_name}`,
        studentId: student.id,
        program: student.sections.courses.code,
        year: String(student.sections.year_level),
        section: student.sections.name,
        flagSchedule: student.sections.flag_ceremony_assignments[0].frequency,
        totalFines,
        fineStatus,
      };
    });
  }
   
  private getManilaDate() {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Manila",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(new Date());

    const get = (type: string) =>
      parts.find((part) => part.type === type)?.value ?? "";

    return {
      year: Number(get("year")),
      month: Number(get("month")),
      day: Number(get("day")),
    };
  }

  private getDateRange(year: number, month: number) {
    return {
      start: new Date(Date.UTC(year, month - 1, 1)),
      end: new Date(Date.UTC(year, month, 1)),
    };
  }

  private countDaysInclusive(start: Date, end: Date) {
    const startDay = Date.UTC(
      start.getUTCFullYear(),
      start.getUTCMonth(),
      start.getUTCDate(),
    );

    const endDay = Date.UTC(
      end.getUTCFullYear(),
      end.getUTCMonth(),
      end.getUTCDate(),
    );

    return Math.max(
      0,
      Math.floor((endDay - startDay) / 86_400_000) + 1,
    );
  }

  private countEventSlots(
    record: {
      morning_in: Date | null;
      morning_out: Date | null;
      afternoon_in: Date | null;
      afternoon_out: Date | null;
    },
  ) {
    return STAMP_COLUMNS.reduce(
      (total, column) => total + (record[column] ? 1 : 0),
      0,
    );
  }

  async getDashboardSummary(studentId: string) {
    const student = await prisma.students.findUnique({
      where: { id: studentId },
      select: {
        id: true,
        section_id: true,
      },
    });

    if (!student) {
      throw new NotFoundException("Student not found.");
    }

    const { year, month, day } = this.getManilaDate();
    const today = new Date(Date.UTC(year, month - 1, day));
    const monthlyRange = this.getDateRange(year, month);

    const academicPeriod = await prisma.academic_periods.findFirst({
      where: {
        start_date: { lte: today },
        end_date: { gte: today },
      },
      orderBy: {
        start_date: "desc",
      },
      select: {
        id: true,
      },
    });

    const [allStampRecords, monthlyStampRecords] = await Promise.all([
      prisma.stamping_records.findMany({
        where: {
          student_id: studentId,
        },
        select: {
          stamping_type: true,
          morning_in: true,
          morning_out: true,
          afternoon_in: true,
          afternoon_out: true,
        },
      }),

      prisma.stamping_records.findMany({
        where: {
          student_id: studentId,
          stamp_date: {
            gte: monthlyRange.start,
            lt: monthlyRange.end,
          },
        },
        select: {
          stamping_type: true,
          morning_in: true,
          morning_out: true,
          afternoon_in: true,
          afternoon_out: true,
        },
      }),
    ]);

    const totalStamps = allStampRecords.reduce((total, record) => {
      if (record.stamping_type === "FLAG_CEREMONY") {
        return total + 1;
      }

      return total + this.countEventSlots(record);
    }, 0);

    const monthlyStamps = monthlyStampRecords.reduce((total, record) => {
      if (record.stamping_type === "FLAG_CEREMONY") {
        return total + 1;
      }

      return total + this.countEventSlots(record);
    }, 0);

    let flagCompleted = 0;
    let flagTotal = 0;
    let eventCompleted = 0;
    let eventTotal = 0;

    let missedFlagCeremonies = 0;
    let eventMissedSlots = 0;

    const expectedFines: {
      student_id: string;
      source_type: "EVENT" | "FLAG_CEREMONY";
      event_id: number | null;
      ceremony_date_id: number | null;
      fine_date: Date;
      amount: number;
    }[] = [];

    const eventFeeBreakdown = {
      morningIn: { scheduled: 0, completed: 0, missed: 0, amount: 0 },
      morningOut: { scheduled: 0, completed: 0, missed: 0, amount: 0 },
      afternoonIn: { scheduled: 0, completed: 0, missed: 0, amount: 0 },
      afternoonOut: { scheduled: 0, completed: 0, missed: 0, amount: 0 },
    };

    if (academicPeriod) {
      const [flagAssignment, ceremonyDates, events] = await Promise.all([
        prisma.flag_ceremony_assignments.findFirst({
          where: {
            academic_period_id: academicPeriod.id,
            section_id: student.section_id,
          },
          select: {
            id: true,
            frequency: true,
          },
        }),

        prisma.flag_ceremony_dates.findMany({
          where: {
            academic_period_id: academicPeriod.id,
          },
          select: {
            id: true,
            ceremony_date: true,
          },
          orderBy: {
            ceremony_date: "asc",
          },
        }),

        prisma.events.findMany({
          where: {
            academic_period_id: academicPeriod.id,
          },
          select: {
            id: true,
            start_date: true,
            end_date: true,
            morning_in: true,
            morning_out: true,
            afternoon_in: true,
            afternoon_out: true,
          },
        }),
      ]);

      // -----------------------------------------
      // FLAG CEREMONY FINE CALCULATION
      // -----------------------------------------

      if (flagAssignment && ceremonyDates.length > 0) {
        const completedCeremonyRecords =
          await prisma.stamping_records.findMany({
            where: {
              student_id: studentId,
              stamping_type: "FLAG_CEREMONY",
              ceremony_date_id: {
                in: ceremonyDates.map((date) => date.id),
              },
            },
            select: {
              ceremony_date_id: true,
            },
          });

        const completedCeremonyIds = new Set(
          completedCeremonyRecords.map(
            (record) => record.ceremony_date_id,
          ),
        );

        const pastCeremonyDates = ceremonyDates.filter((date) => {
          return new Date(date.ceremony_date) < today;
        });

        if (flagAssignment.frequency === "WEEKLY") {
          flagTotal = pastCeremonyDates.length;

          for (const date of pastCeremonyDates) {
            if (completedCeremonyIds.has(date.id)) {
              flagCompleted++;
              continue;
            }

            missedFlagCeremonies++;

            expectedFines.push({
              student_id: studentId,
              source_type: "FLAG_CEREMONY",
              event_id: null,
              ceremony_date_id: date.id,
              fine_date: date.ceremony_date,
              amount: 30,
            });
          }
        }

        if (flagAssignment.frequency === "MONTHLY") {
          const previousMonths = new Map<
            string,
            (typeof ceremonyDates)[number][]
          >();

          for (const date of pastCeremonyDates) {
            const ceremonyDate = new Date(date.ceremony_date);

            const monthKey = `${ceremonyDate.getUTCFullYear()}-${ceremonyDate.getUTCMonth()}`;

            const existingDates = previousMonths.get(monthKey) ?? [];

            existingDates.push(date);
            previousMonths.set(monthKey, existingDates);
          }

          for (const dates of previousMonths.values()) {
            const attendedThisMonth = dates.some((date) =>
              completedCeremonyIds.has(date.id),
            );

            flagTotal++;

            if (attendedThisMonth) {
              flagCompleted++;
              continue;
            }

            missedFlagCeremonies++;

            // Use the last ceremony date of the month as the
            // canonical date for the monthly fine.
            const canonicalDate = dates[dates.length - 1];

            expectedFines.push({
              student_id: studentId,
              source_type: "FLAG_CEREMONY",
              event_id: null,
              ceremony_date_id: canonicalDate.id,
              fine_date: canonicalDate.ceremony_date,
              amount: 30,
            });
          }
        }
      }

      // -----------------------------------------
      // EVENT FINE CALCULATION
      // -----------------------------------------

      const eventIds = events.map((event) => event.id);

      const eventRecords =
        eventIds.length > 0
          ? await prisma.stamping_records.findMany({
              where: {
                student_id: studentId,
                stamping_type: "EVENT",
                event_id: {
                  in: eventIds,
                },
              },
              select: {
                event_id: true,
                stamp_date: true,
                morning_in: true,
                morning_out: true,
                afternoon_in: true,
                afternoon_out: true,
              },
            })
          : [];

      eventCompleted = eventRecords.reduce(
        (total, record) => total + this.countEventSlots(record),
        0,
      );

      eventTotal = events.reduce((total, event) => {
        const scheduledSlots = STAMP_COLUMNS.reduce(
          (count, column) => count + (event[column] ? 1 : 0),
          0,
        );
      
        const start = new Date(event.start_date);
        const end = new Date(event.end_date);
      
        // Exclude today and future dates.
        const lastEligibleDate = new Date(today);
        lastEligibleDate.setUTCDate(lastEligibleDate.getUTCDate() - 1);
      
        const effectiveEnd = end < lastEligibleDate ? end : lastEligibleDate;
      
        if (start > effectiveEnd) {
          return total;
        }
      
        const eventDays = this.countDaysInclusive(start, effectiveEnd);
      
        return total + scheduledSlots * eventDays;
      }, 0);

      const eventRecordMap = new Map<string, (typeof eventRecords)[number]>();

      for (const record of eventRecords) {
        const dateKey = record.stamp_date.toISOString().slice(0, 10);
        eventRecordMap.set(`${record.event_id}-${dateKey}`, record);
      }

      const getEventSlotBreakdown = (
        column:
          | "morning_in"
          | "morning_out"
          | "afternoon_in"
          | "afternoon_out",
      ) => {
        let scheduled = 0;
        let completed = 0;

        for (const event of events) {
          if (!event[column]) continue;

          const start = new Date(event.start_date);
          const end = new Date(event.end_date);

          for (
            let current = new Date(start);
            current <= end;
            current.setUTCDate(current.getUTCDate() + 1)
          ) {
            // Do not charge for future dates or today's
            // event sessions before the day has ended.
            if (current >= today) continue;

            scheduled++;

            const dateKey = current.toISOString().slice(0, 10);
            const record = eventRecordMap.get(
              `${event.id}-${dateKey}`,
            );

            if (record?.[column]) {
              completed++;
            }
          }
        }

        const missed = Math.max(0, scheduled - completed);

        return {
          scheduled,
          completed,
          missed,
          amount: missed * 20,
        };
      };

      eventFeeBreakdown.morningIn =
        getEventSlotBreakdown("morning_in");

      eventFeeBreakdown.morningOut =
        getEventSlotBreakdown("morning_out");

      eventFeeBreakdown.afternoonIn =
        getEventSlotBreakdown("afternoon_in");

      eventFeeBreakdown.afternoonOut =
        getEventSlotBreakdown("afternoon_out");

      // Create one fine per event date, combining missed sessions.
      for (const event of events) {
        const start = new Date(event.start_date);
        const end = new Date(event.end_date);

        for (
          let current = new Date(start);
          current <= end;
          current.setUTCDate(current.getUTCDate() + 1)
        ) {
          if (current >= today) continue;

          const fineDate = new Date(current);
          const dateKey = fineDate.toISOString().slice(0, 10);

          const record = eventRecordMap.get(
            `${event.id}-${dateKey}`,
          );

          let missedSlots = 0;

          for (const column of STAMP_COLUMNS) {
            if (!event[column]) continue;

            if (!record?.[column]) {
              missedSlots++;
            }
          }

          if (missedSlots === 0) continue;

          eventMissedSlots += missedSlots;

          expectedFines.push({
            student_id: studentId,
            source_type: "EVENT",
            event_id: event.id,
            ceremony_date_id: null,
            fine_date: fineDate,
            amount: missedSlots * 20,
          });
        }
      }
    }

    // -----------------------------------------
    // SYNCHRONIZE STUDENT FINES
    // -----------------------------------------

    if (academicPeriod) {
      const [periodEvents, periodCeremonies] = await Promise.all([
        prisma.events.findMany({
          where: {
            academic_period_id: academicPeriod.id,
          },
          select: {
            id: true,
          },
        }),

        prisma.flag_ceremony_dates.findMany({
          where: {
            academic_period_id: academicPeriod.id,
          },
          select: {
            id: true,
          },
        }),
      ]);

      const eventIds = periodEvents.map((event) => event.id);
      const ceremonyDateIds = periodCeremonies.map((date) => date.id);

      await prisma.$transaction(async (tx) => {
        // Reconcile only generated fines belonging to this
        // academic period. Fines from other periods remain.
        const periodFineFilters = [];

        if (eventIds.length > 0) {
          periodFineFilters.push({
            event_id: {
              in: eventIds,
            },
          });
        }

        if (ceremonyDateIds.length > 0) {
          periodFineFilters.push({
            ceremony_date_id: {
              in: ceremonyDateIds,
            },
          });
        }

        if (periodFineFilters.length > 0) {
          await tx.student_fines.deleteMany({
            where: {
              student_id: studentId,
              OR: periodFineFilters,
            },
          });
        }

        if (expectedFines.length > 0) {
          await tx.student_fines.createMany({
            data: expectedFines,
            skipDuplicates: true,
          });
        }
      });
    }

    // -----------------------------------------
    // READ ACTUAL FEES FROM STUDENT_FIN​ES
    // -----------------------------------------

    const fineRecords = await prisma.student_fines.findMany({
      where: {
        student_id: studentId,
      },
      select: {
        source_type: true,
        amount: true,
      },
    });

    const flagFines = fineRecords.filter(
      (fine) => fine.source_type === "FLAG_CEREMONY",
    );

    const eventFines = fineRecords.filter(
      (fine) => fine.source_type === "EVENT",
    );

    const flagCeremonyFee = flagFines.reduce(
      (total, fine) => total + Number(fine.amount),
      0,
    );

    const eventFees = eventFines.reduce(
      (total, fine) => total + Number(fine.amount),
      0,
    );

    const outstandingBalance = flagCeremonyFee + eventFees;

    const fineCount = fineRecords.length;

    const eventMissedSlotsFromFines = eventFines.reduce(
      (total, fine) => total + Number(fine.amount) / 20,
      0,
    );

    const getPercentage = (completed: number, total: number) =>
      total > 0
        ? Math.min(100, Math.round((completed / total) * 100))
        : 0;

    return {
      totalStamps,
      monthlyStamps,
      outstandingBalance,
      unpaidEvents: fineCount,

      flagStamps: {
        completed: flagCompleted,
        total: flagTotal,
        percentage: getPercentage(flagCompleted, flagTotal),
      },

      eventStamps: {
        completed: eventCompleted,
        total: eventTotal,
        percentage: getPercentage(eventCompleted, eventTotal),
      },

      feeBreakdown: {
        flagCeremony: {
          missed: flagFines.length,
          amount: flagCeremonyFee,
        },

        events: {
          totalMissed: eventMissedSlotsFromFines,
          amount: eventFees,
        },

        totalAmount: outstandingBalance,
      },
    };
  }

  private formatCeremonyDate(date: Date) {
    return date.toISOString().slice(0, 10);
  }

  
  async getUpcomingFlagCeremony(studentId: string) {
    const today = new Date();
    const todayString = this.formatCeremonyDate(today);
    const currentMonth = todayString.slice(0, 7);
  
    const student = await prisma.students.findUnique({
      where: { id: studentId },
      select: { section_id: true },
    });
  
    if (!student?.section_id) return null;
  
    const academicPeriod = await prisma.academic_periods.findFirst({
      orderBy: { start_date: "desc" },
      select: { id: true },
    });
  
    if (!academicPeriod) return null;
  
    const assignment = await prisma.flag_ceremony_assignments.findFirst({
      where: {
        academic_period_id: academicPeriod.id,
        section_id: student.section_id,
      },
      select: {
        frequency: true,
      },
    });
  
    if (!assignment) return null;
  
    const ceremonies = await prisma.flag_ceremony_dates.findMany({
      where: {
        academic_period_id: academicPeriod.id,
      },
      orderBy: {
        ceremony_date: "asc",
      },
      select: {
        id: true,
        ceremony_date: true,
      },
    });
  
    if (!ceremonies.length) return null;
  
    let selectedCeremony: (typeof ceremonies)[number] | undefined;
  
    if (assignment.frequency === "WEEKLY") {
      selectedCeremony = ceremonies.find(
        (ceremony) =>
          this.formatCeremonyDate(ceremony.ceremony_date) > todayString,
      );
    } else if (assignment.frequency === "MONTHLY") {
      const nextMonth = new Date(`${currentMonth}-01T00:00:00.000Z`);
      nextMonth.setUTCMonth(nextMonth.getUTCMonth() + 1);
  
      const nextMonthString = nextMonth.toISOString().slice(0, 7);
  
      selectedCeremony = ceremonies.find(
        (ceremony) =>
          this.formatCeremonyDate(ceremony.ceremony_date).slice(0, 7) ===
          nextMonthString,
      );
    }
  
    if (!selectedCeremony) {
      return {
        date: null,
        daysUntil: null,
        startTime: "07:00",
        endTime: "08:00",
        frequency: assignment.frequency,
      };
    }
  
    const ceremonyDate = this.formatCeremonyDate(
      selectedCeremony.ceremony_date,
    );
  
    const targetDate = new Date(`${ceremonyDate}T00:00:00.000Z`);
    const todayUTC = new Date(`${todayString}T00:00:00.000Z`);
  
    const daysUntil = Math.round(
      (targetDate.getTime() - todayUTC.getTime()) / 86_400_000,
    );
  
    return {
      date: ceremonyDate,
      daysUntil,
      startTime: "07:00",
      endTime: "08:00",
      frequency: assignment.frequency,
    };
  }
  
  private formatDay(date: Date) {
    return new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      timeZone: "Asia/Manila",
    }).format(date);
  }

  private formatTime(time: Date | null) {
    if (!time) return null;

    const hours = time.getUTCHours();
    const minutes = time.getUTCMinutes();
    const period = hours >= 12 ? "PM" : "AM";
    const formattedHour = hours % 12 || 12;

    return `${formattedHour}:${String(minutes).padStart(2, "0")} ${period}`;
  }
  
  async getFlagRaisingRecords(studentId: string) {
    const student = await prisma.students.findUnique({
      where: { id: studentId },
      select: {
        id: true,
        section_id: true,
      },
    });
  
    if (!student) {
      throw new NotFoundException("Student not found");
    }
  
    const { year, month, day } = this.getManilaDate();
    const today = new Date(Date.UTC(year, month - 1, day));
    const currentMonthKey = `${year}-${String(month).padStart(2, "0")}`;
  
    const assignments = await prisma.flag_ceremony_assignments.findMany({
      where: {
        section_id: student.section_id,
      },
      select: {
        academic_period_id: true,
        frequency: true,
      },
    });
  
    if (!assignments.length) {
      return {
        overall: {
          completed: 0,
          total: 0,
          missed: 0,
          progress: 0,
          totalFine: 0,
        },
        byMonth: [],
        records: [],
      };
    }
  
    const frequencyMap = new Map(
      assignments.map((assignment) => [
        assignment.academic_period_id,
        assignment.frequency,
      ]),
    );
  
    const academicPeriodIds = assignments.map(
      (assignment) => assignment.academic_period_id,
    );
  
    const allCeremonyDates = await prisma.flag_ceremony_dates.findMany({
      where: {
        academic_period_id: {
          in: academicPeriodIds,
        },
      },
      orderBy: {
        ceremony_date: "asc",
      },
    });
  
    if (!allCeremonyDates.length) {
      return {
        overall: {
          completed: 0,
          total: 0,
          missed: 0,
          progress: 0,
          totalFine: 0,
        },
        byMonth: [],
        records: [],
      };
    }
  
    const ceremonyDateIds = allCeremonyDates.map(
      (ceremony) => ceremony.id,
    );
  
    const stampingRecords = await prisma.stamping_records.findMany({
      where: {
        student_id: studentId,
        stamping_type: "FLAG_CEREMONY",
        ceremony_date_id: {
          in: ceremonyDateIds,
        },
      },
      select: {
        ceremony_date_id: true,
        morning_in: true,
      },
    });
  
    const stampingMap = new Map(
      stampingRecords.map((record) => [
        record.ceremony_date_id,
        record,
      ]),
    );
  
    const ceremonyDates = allCeremonyDates.filter(
      (ceremony) => ceremony.ceremony_date <= today,
    );
  
    const monthlySummaryGroups = new Map<
      string,
      typeof allCeremonyDates
    >();
  
    const monthlyRecordGroups = new Map<
      string,
      typeof ceremonyDates
    >();
  
    const monthlySummaryMap = new Map<
      string,
      {
        month: number;
        year: number;
        completed: number;
        total: number;
        missed: number;
        missedDates: number;
        monthlyMissed: number;
      }
    >();
  
    // Build monthly summaries.
    for (const ceremony of allCeremonyDates) {
      const frequency = frequencyMap.get(
        ceremony.academic_period_id,
      );
  
      const date = ceremony.ceremony_date;
      const monthNumber = date.getUTCMonth() + 1;
      const yearNumber = date.getUTCFullYear();
  
      const monthKey = `${yearNumber}-${String(monthNumber).padStart(2, "0")}`;
  
      const attendance = stampingMap.get(ceremony.id);
      const attended = Boolean(attendance?.morning_in);
  
      const summary = monthlySummaryMap.get(monthKey) ?? {
        month: monthNumber,
        year: yearNumber,
        completed: 0,
        total: 0,
        missed: 0,
        missedDates: 0,
        monthlyMissed: 0,
      };
  
      if (frequency === "WEEKLY") {
        summary.total += 1;
  
        if (attended) {
          summary.completed += 1;
        } else if (date < today) {
          summary.missedDates += 1;
          summary.missed += 1;
        }
      }
  
      if (frequency === "MONTHLY") {
        const academicMonthKey = [
          ceremony.academic_period_id,
          yearNumber,
          date.getUTCMonth(),
        ].join("-");
  
        const group =
          monthlySummaryGroups.get(academicMonthKey) ?? [];
  
        group.push(ceremony);
        monthlySummaryGroups.set(academicMonthKey, group);
      }
  
      monthlySummaryMap.set(monthKey, summary);
    }
  
    // Evaluate monthly requirements.
    for (const [academicMonthKey, ceremonies] of monthlySummaryGroups) {
      const referenceDate = ceremonies[0].ceremony_date;
  
      const monthKey = `${referenceDate.getUTCFullYear()}-${String(
        referenceDate.getUTCMonth() + 1,
      ).padStart(2, "0")}`;
  
      const summary = monthlySummaryMap.get(monthKey);
  
      if (!summary) continue;
  
      summary.total += 1;
  
      const attended = ceremonies.some((ceremony) =>
        Boolean(stampingMap.get(ceremony.id)?.morning_in),
      );
  
      if (attended) {
        summary.completed += 1;
      } else if (monthKey < currentMonthKey) {
        summary.monthlyMissed += 1;
        summary.missed += 1;
      }
    }
  
    // Build weekly records.
    const weeklyRecords = [];
  
    for (const ceremony of ceremonyDates) {
      const frequency = frequencyMap.get(
        ceremony.academic_period_id,
      );
  
      if (frequency !== "WEEKLY") continue;
  
      const attendance = stampingMap.get(ceremony.id);
      const attended = Boolean(attendance?.morning_in);
  
      weeklyRecords.push({
        id: String(ceremony.id),
        eventName: "Flag Raising Ceremony",
        frequency: "WEEKLY",
        date: ceremony.ceremony_date,
        dayLabel: this.formatDay(ceremony.ceremony_date),
        status: attended ? "complete" : "absent",
        fee:
          !attended && ceremony.ceremony_date < today
            ? 30
            : 0,
        sessions: {
          morningIn: attendance?.morning_in
            ? this.formatTime(attendance.morning_in)
            : null,
        },
      });
    }
  
    // Group monthly ceremony records by academic period and month.
    for (const ceremony of ceremonyDates) {
      const frequency = frequencyMap.get(
        ceremony.academic_period_id,
      );
  
      if (frequency !== "MONTHLY") continue;
  
      const date = ceremony.ceremony_date;
  
      const academicMonthKey = [
        ceremony.academic_period_id,
        date.getUTCFullYear(),
        date.getUTCMonth(),
      ].join("-");
  
      const group =
        monthlyRecordGroups.get(academicMonthKey) ?? [];
  
      group.push(ceremony);
      monthlyRecordGroups.set(academicMonthKey, group);
    }
  
    // Build one monthly record per monthly requirement.
    const monthlyRecords = Array.from(
      monthlyRecordGroups.entries(),
    ).map(([monthKey, recordCeremonies]) => {
      const allCeremonies =
        monthlySummaryGroups.get(monthKey) ?? [];
  
      const attendedCeremony = allCeremonies.find((ceremony) =>
        Boolean(stampingMap.get(ceremony.id)?.morning_in),
      );
  
      const latestCeremony =
        recordCeremonies[recordCeremonies.length - 1];
  
      const referenceDate = latestCeremony.ceremony_date;
  
      const monthKeyValue = `${referenceDate.getUTCFullYear()}-${String(
        referenceDate.getUTCMonth() + 1,
      ).padStart(2, "0")}`;
  
      const monthlyFine =
        !attendedCeremony && monthKeyValue < currentMonthKey
          ? 30
          : 0;
  
      const attendance = attendedCeremony
        ? stampingMap.get(attendedCeremony.id)
        : null;
  
      return {
        id: `monthly-${monthKey}`,
        eventName: "Flag Raising Ceremony",
        frequency: "MONTHLY",
        month: referenceDate.getUTCMonth() + 1,
        year: referenceDate.getUTCFullYear(),
        date: attendedCeremony?.ceremony_date ?? null,
        dayLabel: attendedCeremony
          ? this.formatDay(attendedCeremony.ceremony_date)
          : null,
        status: attendedCeremony ? "complete" : "absent",
        fee: monthlyFine,
        sessions: {
          morningIn: attendance?.morning_in
            ? this.formatTime(attendance.morning_in)
            : null,
        },
      };
    });
  
    // Combine and sort records.
    const records = [...weeklyRecords, ...monthlyRecords].sort(
      (a, b) => {
        const dateA = a.date?.getTime() ?? 0;
        const dateB = b.date?.getTime() ?? 0;
  
        return dateB - dateA;
      },
    );
  
    // Build monthly summaries.
    const byMonth = Array.from(monthlySummaryMap.values())
      .map((item) => ({
        month: item.month,
        year: item.year,
        completed: item.completed,
        total: item.total,
        missed: item.missed,
      }))
      .sort(
        (a, b) => b.year - a.year || b.month - a.month,
      );
  
    // Calculate overall attendance and missed requirements.
    const overall = byMonth.reduce(
      (acc, item) => {
        acc.completed += item.completed;
        acc.total += item.total;
        acc.missed += item.missed;
  
        return acc;
      },
      {
        completed: 0,
        total: 0,
        missed: 0,
      },
    );
  
    return {
      overall: {
        completed: overall.completed,
        total: overall.total,
        missed: overall.missed,
        progress:
          overall.total > 0
            ? Math.round(
                (overall.completed / overall.total) * 100,
              )
            : 0,
        totalFine: overall.missed * 30,
      },
      byMonth,
      records,
    };
  }
  
  async getStudentEventRecords(studentId: string) {
    const student = await prisma.students.findUnique({
      where: { id: studentId },
      select: {
        id: true,
      },
    });

    if (!student) {
      throw new NotFoundException("Student not found");
    }

    const FINE_PER_MISSED_STAMP = 20;
    const STAMPS_PER_DAY = 4;
    const TIMEZONE = "Asia/Manila";

    const getDateKey = (date: Date) =>
      date.toISOString().slice(0, 10);

    const today = new Date().toLocaleDateString("en-CA", {
      timeZone: TIMEZONE,
    });

    const formatDate = (date: Date) =>
      new Intl.DateTimeFormat("en-US", {
        timeZone: TIMEZONE,
        month: "long",
        day: "numeric",
        year: "numeric",
      }).format(date);

    const formatTime = (time: Date | null) => {
      if (!time) return null;

      return new Intl.DateTimeFormat("en-US", {
        timeZone: TIMEZONE,
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }).format(time);
    };

    // Get all events that have already started.
    const events = await prisma.events.findMany({
      where: {
        start_date: {
          lte: new Date(`${today}T23:59:59.999+08:00`),
        },
      },
      include: {
        stamping_records: {
          where: {
            student_id: studentId,
          },
          orderBy: {
            stamp_date: "asc",
          },
        },
      },
      orderBy: {
        start_date: "desc",
      },
    });

    const records = events.map((event) => {
      const startDate = new Date(event.start_date);
      const endDate = new Date(event.end_date);

      // Generate all scheduled dates, including upcoming dates.
      const scheduledDays: string[] = [];

      const currentDate = new Date(
        `${getDateKey(startDate)}T00:00:00.000Z`,
      );

      const lastDate = new Date(
        `${getDateKey(endDate)}T00:00:00.000Z`,
      );

      while (currentDate <= lastDate) {
        scheduledDays.push(getDateKey(currentDate));
        currentDate.setUTCDate(currentDate.getUTCDate() + 1);
      }

      const totalDays = scheduledDays.length;

      // Map student attendance by date.
      const attendanceMap = new Map(
        event.stamping_records.map((record) => [
          getDateKey(new Date(record.stamp_date)),
          record,
        ]),
      );

      // Return every scheduled date.
      const attendance = scheduledDays.map((dateKey) => {
        const record = attendanceMap.get(dateKey);
        const isUpcoming = dateKey > today;

        const sessions = {
          morningIn: isUpcoming
            ? null
            : formatTime(record?.morning_in ?? null),
          morningOut: isUpcoming
            ? null
            : formatTime(record?.morning_out ?? null),
          afternoonIn: isUpcoming
            ? null
            : formatTime(record?.afternoon_in ?? null),
          afternoonOut: isUpcoming
            ? null
            : formatTime(record?.afternoon_out ?? null),
        };

        const stampsCompleted = Object.values(sessions).filter(
          (value) => value !== null,
        ).length;

        const status = isUpcoming
          ? "upcoming"
          : stampsCompleted === STAMPS_PER_DAY
            ? "complete"
            : stampsCompleted > 0
              ? "partial"
              : "absent";

        return {
          date: dateKey,
          dayLabel: formatDate(
            new Date(`${dateKey}T12:00:00.000Z`),
          ),
          status,
          stampsCompleted,
          stampsRequired: STAMPS_PER_DAY,
          sessions,
        };
      });

      // Only count dates that have already arrived.
      const elapsedAttendance = attendance.filter(
        (record) => record.status !== "upcoming",
      );

      const elapsedDays = elapsedAttendance.length;

      const totalStampsRequired =
        elapsedDays * STAMPS_PER_DAY;

      const totalStampsCompleted = elapsedAttendance.reduce(
        (total, record) => total + record.stampsCompleted,
        0,
      );

      // Only calculate fines after the event has ended.
      const isEventCompleted = getDateKey(endDate) < today;

      const missedStamps = Math.max(
        0,
        totalStampsRequired - totalStampsCompleted,
      );

      const eventFine = isEventCompleted
        ? missedStamps * FINE_PER_MISSED_STAMP
        : 0;

      const status = isEventCompleted
        ? totalStampsCompleted === totalStampsRequired
          ? "complete"
          : totalStampsCompleted === 0
            ? "absent"
            : "partial"
        : "ongoing";

      return {
        id: event.id,
        name: event.name,
        date: `${formatDate(startDate)} - ${formatDate(endDate)}`,
        totalDays,
        elapsedDays,
        totalStampsRequired,
        totalStampsCompleted,
        missedStamps: isEventCompleted ? missedStamps : 0,
        eventFine,
        status,
        attendance,
      };
    });

    // Overall summary.
    const totalEvents = records.length;

    const totalStampsRequired = records.reduce(
      (total, event) => total + event.totalStampsRequired,
      0,
    );

    const totalStampsCompleted = records.reduce(
      (total, event) => total + event.totalStampsCompleted,
      0,
    );

    const missedStamps = records.reduce(
      (total, event) => total + event.missedStamps,
      0,
    );

    const completionRate =
      totalStampsRequired > 0
        ? Math.round(
            (totalStampsCompleted / totalStampsRequired) * 100,
          )
        : 0;

    const overallFines = records.reduce(
      (total, event) => total + event.eventFine,
      0,
    );

    return {
      summary: {
        totalEvents,
        totalStampsRequired,
        totalStampsCompleted,
        missedStamps,
        completionRate,
        overallFines,
      },
      records,
    };
  }

}
