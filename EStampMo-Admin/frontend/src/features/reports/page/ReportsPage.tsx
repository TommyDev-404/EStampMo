import { CalendarDays, Download } from "lucide-react";
import { useState } from "react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { ParticipationOverview } from "../components/ParticipationOverview";
import { DepartmentParticipationReport } from "../components/DepartmentParticipationReport";
import { EventParticipationReport } from "../components/EventParticipationReport";
import { FlagCeremonyReport } from "../components/FlagCeremonyReport";
import { Button } from "@/components/ui/button";
import { theme } from "@/utils/theme";

const periods = [
  {
    value: "academic-year-2026",
    label: "Academic Year 2026",
  },
  {
    value: "semester-1",
    label: "1st Semester",
  },
  {
    value: "semester-2",
    label: "2nd Semester",
  },
];

const semesters = [
  {
    value: "all",
    label: "All Semesters",
  },
  {
    value: "semester-1",
    label: "1st Semester",
  },
  {
    value: "semester-2",
    label: "2nd Semester",
  },
];

export function ReportsPage() {
	const [period, setPeriod] = useState("academic-year-2026");
	const [semester, setSemester] = useState("all");

	return (
		<div className="space-y-8">
			<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
				<div>
					<p className="text-sm font-medium text-stone-500 dark:text-stone-400">
						Reports
					</p>

					<h1 className="mt-0.5 text-xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
						Participation & Attendance
					</h1>

					<p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
						Review student participation, attendance trends, and department
						performance.
					</p>
				</div>

				<div className="flex flex-wrap items-center gap-2">
					<Select value={period} onValueChange={setPeriod}>
						<SelectTrigger className="h-9 w-[205px] border-stone-200 bg-white text-xs font-medium shadow-sm dark:border-stone-800 dark:bg-stone-900">
						<div className="flex items-center gap-2">
							<CalendarDays className="h-3.5 w-3.5 text-stone-500" />
							<SelectValue />
						</div>
						</SelectTrigger>

						<SelectContent className="border-stone-200 dark:border-stone-800 dark:bg-stone-900">
						{periods.map((item) => (
							<SelectItem
								key={item.value}
								value={item.value}
								className="text-xs"
							>
								{item.label}
							</SelectItem>
						))}
						</SelectContent>
					</Select>

					<Select value={semester} onValueChange={setSemester}>
						<SelectTrigger className="h-9 w-[150px] border-stone-200 bg-white text-xs font-medium shadow-sm dark:border-stone-800 dark:bg-stone-900">
						<SelectValue />
						</SelectTrigger>

						<SelectContent className="border-stone-200 dark:border-stone-800 dark:bg-stone-900">
						{semesters.map((item) => (
							<SelectItem
								key={item.value}
								value={item.value}
								className="text-xs"
							>
								{item.label}
							</SelectItem>
						))}
						</SelectContent>
					</Select>

					<Button
						variant="ghost"
						className="h-9 px-3 text-xs font-medium text-white shadow-sm hover:opacity-90"
						style={{ backgroundColor: theme.primaryDark }}
					>
						<Download className="mr-2 h-3.5 w-3.5" />
						Export Report
					</Button>
				</div>
			</div>
			
			<section className="space-y-4">
				<ParticipationOverview />
			</section>

			<section className="space-y-4">
				<DepartmentParticipationReport />
			</section>

			<section className="space-y-4">
				<EventParticipationReport />
			</section>

			<section className="space-y-4">
				<FlagCeremonyReport />
			</section>
		</div>
	);
}