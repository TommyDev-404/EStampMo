import {
   BadRequestException,
   ConflictException,
   Injectable,
   NotFoundException,
 } from "@nestjs/common";
 
 import { prisma } from "../lib/prisma";
 import { CreateCeremonyDatesDto } from "./dto/create-ceremony-dates.dto";
import { CreateFlagCeremonyAssignmentDto } from "./dto/create-flag-ceremony-assignments";

@Injectable()
export class FlagCeremonyService {
		
	private toDate(value: string): Date {
		const date = new Date(`${value}T00:00:00.000Z`);

		if (
			Number.isNaN(date.getTime()) ||
			date.toISOString().slice(0, 10) !== value
		) {
			throw new BadRequestException(
			`Invalid ceremony date: ${value}`,
			);
		}

		return date;
	}

	async getSummary(academicPeriodId: number) {
		const academicPeriod = await prisma.academic_periods.findUnique({
		  where: {
			 id: academicPeriodId,
		  },
		  select: {
			 id: true,
		  },
		});
	 
		if (!academicPeriod) {
		  throw new NotFoundException("Academic period not found.");
		}
	 
		const now = new Date();

		const [
		  assignments,
		  totalCeremonies,
		  completedCeremonies,
		] = await Promise.all([
		  prisma.flag_ceremony_assignments.groupBy({
			 by: ["frequency"],
			 where: {
				academic_period_id: academicPeriodId,
			 },
			 _count: {
				_all: true,
			 },
		  }),
	 
		  prisma.flag_ceremony_dates.count({
			 where: {
				academic_period_id: academicPeriodId,
			 },
		  }),
	 
		  prisma.flag_ceremony_dates.count({
			 where: {
				academic_period_id: academicPeriodId,
				ceremony_date: {
					lte: now,
				},
			 },
		  }),
		]);
	 
		const weeklySections =
		  assignments.find((item) => item.frequency === "WEEKLY")?._count._all ?? 0;
	 
		const monthlySections =
		  assignments.find((item) => item.frequency === "MONTHLY")?._count._all ?? 0;
	 
		return {
		  totalAssignedSections: weeklySections + monthlySections,
		  weeklySections,
		  monthlySections,
		  completedCeremonies,
		  totalCeremonies,
		  remainingCeremonies: Math.max(
			 totalCeremonies - completedCeremonies,
			 0,
		  ),
		};
	}
	
	async getCeremonyDates(academicPeriodId: number) {
			const academicPeriod = await prisma.academic_periods.findUnique({
			where: {
				id: academicPeriodId,
			},
			});
		
			if (!academicPeriod) {
			throw new NotFoundException("Academic period not found.");
			}
		
			const ceremonyDates = await prisma.flag_ceremony_dates.findMany({
			where: {
				academic_period_id: academicPeriodId,
			},
			orderBy: {
				ceremony_date: "asc",
			},
			select: {
				ceremony_date: true,
			},
			});
		
			return ceremonyDates.map((date) =>
			date.ceremony_date.toISOString().slice(0, 10),
			);
	}
		
	async getAssignments(academicPeriodId: number, frequency: "WEEKLY" | "MONTHLY") {
		const assignments = await prisma.flag_ceremony_assignments.findMany({
		where: {
			academic_period_id: academicPeriodId,
			frequency: frequency,
		},
		include: {
			sections: {
				include: {
				courses: true,
				},
			},
			academic_periods: true,
		},
		orderBy: [
			{
				sections: {
				year_level: "asc",
				},
			},
			{
				sections: {
				courses: {
					name: "asc",
				},
				},
			},
			{
				sections: {
				name: "asc",
				},
			},
		],
		});
	
		return assignments.map((assignment) => ({
		id: assignment.id,
		academicYear: assignment.academic_periods.academic_year,
		semester: assignment.academic_periods.semester,
		frequency: assignment.frequency,
		isActive: true,
		section: {
			id: assignment.sections.id,
			name: assignment.sections.name,
			year_level: assignment.sections.year_level,
			course_id: assignment.sections.course_id,
			course: {
				id: assignment.sections.courses.id,
				name: assignment.sections.courses.name,
				code: assignment.sections.courses.code,
			},
		},
		}));
	}

	async getAvailableCourses(
		academicPeriodId: number,
		yearLevel: number,
	) {
		return prisma.courses.findMany({
			where: {
			sections: {
				some: {
					year_level: yearLevel,
					flag_ceremony_assignments: {
					none: {
						academic_period_id: academicPeriodId,
					},
					},
				},
			},
			},
			select: {
			id: true,
			name: true,
			code: true,
			},
			orderBy: {
			name: "asc",
			},
		});
	}
	
	async getAvailableSections(
		academicPeriodId: number,
		courseId: number,
		yearLevel: number,
	) {
		return prisma.sections.findMany({
			where: {
			course_id: courseId,
			year_level: yearLevel,
			flag_ceremony_assignments: {
				none: {
					academic_period_id: academicPeriodId,
				},
			},
			},
			select: {
			id: true,
			name: true,
			year_level: true,
			course_id: true,
			},
			orderBy: {
			name: "asc",
			},
		});
	}

	async toggleCeremonyDates(dto: CreateCeremonyDatesDto) {
		const academicPeriod = await prisma.academic_periods.findUnique({
			where: {
			id: dto.academic_period_id,
			},
		});
	
		if (!academicPeriod) {
			throw new NotFoundException("Academic period not found.");
		}
	
		const startDate = academicPeriod.start_date.toISOString().slice(0, 10);
		const endDate = academicPeriod.end_date.toISOString().slice(0, 10);
	
		const dates = dto.ceremony_dates.map((value) => {
			const ceremonyDate = this.toDate(value);
	
			if (value < startDate || value > endDate) {
			throw new BadRequestException(
				`Ceremony date ${value} must be within the academic period (${startDate} to ${endDate}).`,
			);
			}
	
			return {
			academic_period_id: dto.academic_period_id,
			ceremony_date: ceremonyDate,
			};
		});
	
		const result = await prisma.$transaction(async (tx) => {
			const existingDates = await tx.flag_ceremony_dates.findMany({
			where: {
				academic_period_id: dto.academic_period_id,
			},
			select: {
				ceremony_date: true,
			},
			});
	
			const selectedDates = new Set(dto.ceremony_dates);
	
			const datesToDelete = existingDates
			.filter((item) => {
				const date = item.ceremony_date.toISOString().slice(0, 10);
				return !selectedDates.has(date);
			})
			.map((item) => item.ceremony_date);
	
			const deleted = await tx.flag_ceremony_dates.deleteMany({
			where: {
				academic_period_id: dto.academic_period_id,
				ceremony_date: {
					in: datesToDelete,
				},
			},
			});
	
			const created = await tx.flag_ceremony_dates.createMany({
			data: dates,
			skipDuplicates: true,
			});
	
			return {
			created: created.count,
			deleted: deleted.count,
			};
		});
	
		return {
			success: true,
			message: "Flag ceremony dates updated successfully.",
			created_count: result.created,
			deleted_count: result.deleted,
			total_selected: dates.length,
		};
	}
	
	async createSectionAssignments(dto: CreateFlagCeremonyAssignmentDto) {
		const academicPeriod = await prisma.academic_periods.findUnique({
			where: {
			id: dto.academic_period_id,
			},
			select: {
			id: true,
			},
		});
	
		if (!academicPeriod) {
			throw new NotFoundException("Academic period not found.");
		}
	
		const uniqueSectionIds = [...new Set(dto.section_ids)];

		return prisma.$transaction(async (tx) => {
			const sections = await tx.sections.findMany({
			where: {
				id: {
					in: uniqueSectionIds,
				},
			},
			select: {
				id: true,
			},
			});
	
			const existingSectionIds = new Set(
			sections.map((section) => section.id),
			);
	
			const missingSectionIds = uniqueSectionIds.filter(
			(sectionId) => !existingSectionIds.has(sectionId),
			);
	
			if (missingSectionIds.length > 0) {
			throw new NotFoundException(
				`Sections not found: ${missingSectionIds.join(", ")}`,
			);
			}
	
			const existingAssignments =
			await tx.flag_ceremony_assignments.findMany({
				where: {
					academic_period_id: dto.academic_period_id,
					section_id: {
					in: uniqueSectionIds,
					},
				},
				select: {
					section_id: true,
				},
			});
			
			if (existingAssignments.length > 0) {
			const duplicateSectionIds = existingAssignments.map(
				(assignment) => assignment.section_id,
			);
	
			throw new ConflictException({
				message: "Some sections already have assignments for this academic period.",
				duplicate_section_ids: duplicateSectionIds,
			});
			}
	
			const result = await tx.flag_ceremony_assignments.createMany({
			data: uniqueSectionIds.map((sectionId) => ({
				academic_period_id: dto.academic_period_id,
				section_id: sectionId,
				frequency: dto.frequency,
			})),
			skipDuplicates: true,
			});
	
			return {
			success: true,
			message: "Flag ceremony section assignments created successfully.",
			created_count: result.count,
			section_ids: uniqueSectionIds,
			frequency: dto.frequency,
			academic_period_id: dto.academic_period_id,
			};
		});
	}

	async updateSectionAssignmentsFrequency(academicPeriodId: number, sectionId: number, frequency: "WEEKLY" | "MONTHLY") {
		const academicPeriod = await prisma.academic_periods.findUnique({
			where: {
				id: academicPeriodId,
			},
		});

		if (!academicPeriod) {
			throw new NotFoundException("Academic period not found.");
		}

		const section = await prisma.sections.findUnique({
			where: {
				id: sectionId,
			},
		});

		if (!section) {
			throw new NotFoundException("Section not found.");
		}

		const assignment = await prisma.flag_ceremony_assignments.findUnique({
			where: {
				academic_period_id_section_id: {
					academic_period_id: academicPeriodId,
					section_id: sectionId,
				},
			},
		});

		if (!assignment) {
			throw new NotFoundException(
				"No assignment found for the specified academic period and section.",
			);
		}

		const updatedAssignment = await prisma.flag_ceremony_assignments.update({
			where: {
				id: assignment.id,
			},
			data: {
				frequency: frequency,
			},
		});

		return {
			success: true,
			message: "Flag ceremony section assignment frequency updated successfully.",
			academic_period_id: academicPeriodId,
			section_id: sectionId,
			frequency: updatedAssignment.frequency,
		};
	}	

	async removeCourseAssignments(
		academicPeriodId: number,
		sectionId: number,
		frequency: "WEEKLY" | "MONTHLY",
	 ) {
		const academicPeriod = await prisma.academic_periods.findUnique({
		  where: {
			 id: academicPeriodId,
		  },
		  select: {
			 id: true,
		  },
		});
	 
		if (!academicPeriod) {
		  throw new NotFoundException("Academic period not found.");
		}
	 
		const section = await prisma.sections.findUnique({
		  where: {
			 id: sectionId,
		  },
		  select: {
			 id: true,
			 course_id: true,
			 year_level: true,
		  },
		});
	 
		if (!section) {
		  throw new NotFoundException("Section not found.");
		}
	 
		const deleted = await prisma.flag_ceremony_assignments.deleteMany({
		  where: {
			 academic_period_id: academicPeriodId,
			 frequency,
			 sections: {
				course_id: section.course_id,
				year_level: section.year_level,
			 },
		  },
		});
	 
		if (deleted.count === 0) {
		  throw new NotFoundException(
			 "No assignments found for this course, year level, frequency, and academic period.",
		  );
		}
	 
		return {
		  success: true,
		  message: "Course assignments removed successfully.",
		  deleted_count: deleted.count,
		  academic_period_id: academicPeriodId,
		  course_id: section.course_id,
		  year_level: section.year_level,
		  frequency,
		};
	}
   

	// for sections and coourses
	async getAllCourses(yearLevel: number) {
		return prisma.courses.findMany({
		  where: {
			 sections: {
				some: {
				  year_level: yearLevel,
				},
			 },
		  },
		  select: {
			 id: true,
			 name: true,
			 code: true,
		  },
		  orderBy: {
			 name: "asc",
		  },
		});
	 }
	 
	 async getAllSections(
		courseId: number,
		yearLevel: number,
	 ) {
		return prisma.sections.findMany({
		  where: {
			 course_id: courseId,
			 year_level: yearLevel,
		  },
		  select: {
			 id: true,
			 name: true,
			 year_level: true,
			 course_id: true,
		  },
		  orderBy: {
			 name: "asc",
		  },
		});
	 }
}