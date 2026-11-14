
import { Injectable, Logger } from "@nestjs/common";
import { prisma } from "../lib/prisma";

const TIMEZONE = "Asia/Manila";
const FLAG_CEREMONY_FINE = 30;
const FLAG_CEREMONY_COMPLETION_TIME = "12:00";

const EVENT_SESSIONS = [
  "morning_in",
  "morning_out",
  "afternoon_in",
  "afternoon_out",
] as const;

type EventSession = (typeof EVENT_SESSIONS)[number];

@Injectable()
export class FinesService {
	private readonly logger = new Logger(FinesService.name);

	private getManilaDateKey(date = new Date()): string {
		return new Intl.DateTimeFormat("en-CA", {
			timeZone: TIMEZONE,
			year: "numeric",
			month: "2-digit",
			day: "2-digit",
		}).format(date);
	}

	private toDateKey(date: Date): string {
		return date.toISOString().slice(0, 10);
	}

	private toDate(dateKey: string): Date {
		return new Date(`${dateKey}T00:00:00.000Z`);
	}

	private getDateRange(startDate: Date, endDate: Date): string[] {
		const dates: string[] = [];
		const current = new Date(this.toDateKey(startDate) + "T00:00:00.000Z");
		const end = new Date(this.toDateKey(endDate) + "T00:00:00.000Z");

		while (current <= end) {
			dates.push(this.toDateKey(current));
			current.setUTCDate(current.getUTCDate() + 1);
		}

		return dates;
	}

	private getManilaDateTime(dateKey: string, time: string): Date {
		const normalizedTime =
		time.length === 5 ? `${time}:00` : time;
	
		return new Date(`${dateKey}T${normalizedTime}+08:00`);
	}

	private isEventCompleted(event: {
		end_date: Date;
		end_time: Date;
	}): boolean {
		const endDate = this.toDateKey(event.end_date);
		const hours = String(event.end_time.getUTCHours()).padStart(2, "0");
		const minutes = String(event.end_time.getUTCMinutes()).padStart(2, "0");
		const seconds = String(event.end_time.getUTCSeconds()).padStart(2, "0");

		const eventEnd = this.getManilaDateTime(
			endDate,
			`${hours}:${minutes}:${seconds}`,
		);

		return new Date() >= eventEnd;
	}

	private isCeremonyCompleted(ceremonyDate: Date): boolean {
		const dateKey = this.toDateKey(ceremonyDate);
		const completionTime = this.getManilaDateTime(
			dateKey,
			FLAG_CEREMONY_COMPLETION_TIME,
		);
	
		return new Date() >= completionTime;
	}
	
	async assessCompletedFlagCeremonies() {
		const todayKey = this.getManilaDateKey();
		const today = this.toDate(todayKey);
		const currentMonthKey = todayKey.slice(0, 7);
	
		// Get all the flag schedule
		const ceremonyDates = await prisma.flag_ceremony_dates.findMany({
			where: {
				ceremony_date: {
					lte: today,
				},
			},
			orderBy: {
				ceremony_date: "asc",
			},
			select: {
				id: true,
				academic_period_id: true,
				ceremony_date: true,
				academic_periods: {
					select: {
					flag_ceremony_assignments: {
						select: {
							section_id: true,
							frequency: true,
						},
					},
					},
				},
			},
		});

		if (!ceremonyDates.length) {
			return { ceremoniesChecked: 0, finesCreated: 0 };
		}

		let finesCreated = 0;
		 
		// WEEKLY ASSESSMENT
		for (const ceremony of ceremonyDates) {
			// Check if the ceremony is completed, then execute code below: if not, exit the loop
			if (this.isCeremonyCompleted(ceremony.ceremony_date) === false) {
				break;
			}

			// Get the sections with weekly flag
			const weeklySectionIds = ceremony.academic_periods.flag_ceremony_assignments
				.filter((assignment) => assignment.frequency === "WEEKLY")
				.map((assignment) => assignment.section_id);
				
			if (weeklySectionIds.length === 0) break;
			
			// Get all the students with weekly flag
			const students = await prisma.students.findMany({
				where: {
					section_id: {
					in: weeklySectionIds,
					},
				},
				select: {
					id: true,
				},
			});
 
			if (students.length === 0) break;
			
			// Get students stamps
			const stampRecords = await prisma.stamping_records.findMany({
				where: {
					stamping_type: "FLAG_CEREMONY",
					ceremony_date_id: ceremony.id,
				},
				select: {
					student_id: true,
				},
			});

			// Safe guard that remove duplicate records just in case
			const attendedStudentIds = new Set(
				stampRecords.map((record) => record.student_id),
			);

			// Fine only students without attendance on this date.
			const fineRows = students
				.filter((student) => !attendedStudentIds.has(student.id))
				.map((student) => ({
					student_id: student.id,
					source_type: "FLAG_CEREMONY" as const,
					event_id: null,
					ceremony_date_id: ceremony.id,
					fine_date: ceremony.ceremony_date,
					amount: FLAG_CEREMONY_FINE,
				}));
			
			if (fineRows.length === 0) break;
		
			const result = await prisma.student_fines.createMany({
				data: fineRows,
				skipDuplicates: true,
			});
		
			finesCreated += result.count;
		
			this.logger.log(
				`Weekly ${this.toDateKey(ceremony.ceremony_date)}: ${result.count} fines created`,
			);
		}
		
		// MONTHLY ASSESSMENT
		const monthlyGroups: Record<string, typeof ceremonyDates> = {};

		for (const ceremony of ceremonyDates) {
			const monthKey = this.toDateKey(ceremony.ceremony_date).slice(0, 7);

			// Skip current and future months
			if (monthKey >= currentMonthKey) break;

			const groupKey = `${ceremony.academic_period_id}_${monthKey}`;

			monthlyGroups[groupKey] ??= [];
			monthlyGroups[groupKey].push(ceremony);
		}

		for (const [groupKey, ceremonies] of Object.entries(monthlyGroups)) {
			const firstCeremony = ceremonies[0];
			const lastCeremony = ceremonies[ceremonies.length - 1];

			const monthlySectionIds = firstCeremony.academic_periods.flag_ceremony_assignments
				.filter((assignment) => assignment.frequency === "MONTHLY")
				.map((assignment) => assignment.section_id);

			if (!monthlySectionIds.length) continue;

			const students = await prisma.students.findMany({
				where: {
					section_id: {
					in: monthlySectionIds,
					},
				},
				select: {
					id: true,
				},
			});

			if (!students.length) continue;

			const ceremonyIds = ceremonies.map((ceremony) => ceremony.id);

			const stampRecords = await prisma.stamping_records.findMany({
				where: {
					stamping_type: "FLAG_CEREMONY",
					ceremony_date_id: {
					in: ceremonyIds,
					},
				},
				select: {
					student_id: true,
				},
			});

			const attendedStudentIds = new Set(
				stampRecords.map((record) => record.student_id),
			);

			const fineRows = students
				.filter((student) => !attendedStudentIds.has(student.id))
				.map((student) => ({
					student_id: student.id,
					source_type: "FLAG_CEREMONY" as const,
					event_id: null,
					ceremony_date_id: lastCeremony.id,
					fine_date: lastCeremony.ceremony_date,
					amount: FLAG_CEREMONY_FINE,
				}));

			if (!fineRows.length) continue;
			
			console.log("Monthly: ", fineRows);

			const result = await prisma.student_fines.createMany({
				data: fineRows,
				skipDuplicates: true,
			});

			finesCreated += result.count;

			this.logger.log(
				`Monthly ${lastCeremony.ceremony_date.toISOString().slice(0, 7)}: ${result.count} fines created`,
			);
		}
		
		return {
			ceremoniesChecked: ceremonyDates.length,
			finesCreated,
		};
	}
	
	async assessCompletedEvents() {
		const today = this.toDate(this.getManilaDateKey());
		const FINE_PER_SESSION = 20;
	
		const events = await prisma.events.findMany({
			where: {
				end_date: {
					lte: today,
				},
			},
			select: {
				id: true,
				name: true,
				start_date: true,
				end_date: true,
				end_time: true,
				morning_in: true,
				morning_out: true,
				afternoon_in: true,
				afternoon_out: true,
			},
		});
	
		if (!events.length) {
			return { eventsChecked: 0, finesCreated: 0 };
		}
	
		const students = await prisma.students.findMany({
			select: {
				id: true,
			},
		});
	
		if (!students.length) {
			return { eventsChecked: events.length, finesCreated: 0 };
		}
	
		let finesCreated = 0;
	
		for (const event of events) {
			if (!this.isEventCompleted(event)) continue;
		
			const requiredSessions = EVENT_SESSIONS.filter(
				(session) => event[session] !== null,
			);
		
			if (!requiredSessions.length) continue;
		
			const eventDates = this.getDateRange(
				event.start_date,
				event.end_date,
			);
		
			const startDate = this.toDate(eventDates[0]);
			const endDate = this.toDate(eventDates[eventDates.length - 1]);
		
			const stampRecords = await prisma.stamping_records.findMany({
				where: {
					stamping_type: "EVENT",
					event_id: event.id,
					stamp_date: {
					gte: startDate,
					lte: endDate,
					},
				},
				select: {
					student_id: true,
					stamp_date: true,
					morning_in: true,
					morning_out: true,
					afternoon_in: true,
					afternoon_out: true,
				},
			});
		
			const recordsMap = new Map(
				stampRecords.map((record) => [
					`${record.student_id}_${this.toDateKey(record.stamp_date)}`,
					record,
				]),
			);
		
			const fineRows = [];
		
			for (const student of students) {
				for (const dateKey of eventDates) {
					const record = recordsMap.get(`${student.id}_${dateKey}`);
		
					const missedSessions = requiredSessions.filter(
						(session: EventSession) => !record?.[session],
					);
		
					if (!missedSessions.length) continue;
		
					fineRows.push({
						student_id: student.id,
						source_type: "EVENT" as const,
						event_id: event.id,
						ceremony_date_id: null,
						fine_date: this.toDate(dateKey),
						amount: FINE_PER_SESSION * missedSessions.length,
					});
				}
			}
		
			if (!fineRows.length) continue;
		
			const result = await prisma.student_fines.createMany({
				data: fineRows,
				skipDuplicates: true,
			});
		
			finesCreated += result.count;
		
			this.logger.log(
				`Event "${event.name}": created ${result.count} fine records`,
			);
		}
	
		return {
			eventsChecked: events.length,
			finesCreated,
		};
	}
}
