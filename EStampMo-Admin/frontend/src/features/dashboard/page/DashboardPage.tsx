import {
	CalendarDays,
	GraduationCap,
	UsersRound,
	WalletCards,
 } from "lucide-react";
 import { useState } from "react";
 
 import { StatCard } from "@/features/dashboard/components/StatCard";
 import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
 } from "@/components/ui/select";
 import DepartmentParticipation from "../components/DepartmentParticipation";
 import MonthlyAttendance from "../components/MonthlyAttendance";
import UpcomingActivities from "../components/UpcomingActivities";
import ActivityPerformance from "../components/ActivityPerformance";
import RecentActivities from "../components/RecentActivities";
 
 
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
 
 export function DashboardPage() {
	const [period, setPeriod] = useState("academic-year-2026");
 
	const hour = new Date().getHours();
 
	const greeting =
	  hour < 12
		 ? "Good morning, Admin!"
		 : hour < 18
			? "Good afternoon, Admin!"
			: "Good evening, Admin!";
 
	return (
	  <div className="space-y-6">
		 <div className="flex items-center justify-between gap-6">
			<div>
			  <p className="text-sm font-medium text-stone-500 dark:text-stone-400">
				 {greeting}
			  </p>
 
			  <p className="mt-0.5 text-xl font-bold text-stone-800 dark:text-stone-100">
				 Here’s your overview for today.
			  </p>
			</div>
 
			<div className="flex items-center gap-4 rounded-xl border border-stone-200 bg-white px-4 py-2.5 shadow-sm dark:border-stone-800 dark:bg-stone-900">
			  <div className="min-w-0">
				 <div className="flex items-center gap-2">
					<p className="text-[11px] font-medium uppercase tracking-wide text-stone-400 dark:text-stone-500">
					  Current Activity
					</p>
 
					<span className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
					  <span className="h-1.5 w-1.5 rounded-full bg-current" />
					  Active
					</span>
				 </div>
 
				 <p className="mt-0.5 text-sm font-semibold text-stone-800 dark:text-stone-100">
					Intramurals (Day 1)
				 </p>
			  </div>
 
			  <div className="border-l border-stone-200 pl-4 dark:border-stone-700">
				 <p className="text-xs font-semibold text-stone-700 dark:text-stone-200">
					Morning · Stamp In
				 </p>
 
				 <p className="mt-0.5 text-[11px] text-stone-400 dark:text-stone-500">
					8:00 AM · Today
				 </p>
			  </div>
			</div>
		 </div>
 
		 <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
			<StatCard
			  title="Today's Attendance"
			  value="1,234 / 2,000"
			  sub="61.7% students attended"
			  icon={UsersRound}
			  iconClassName="text-violet-600 dark:text-violet-400"
			  iconBackgroundClassName="bg-violet-50 dark:bg-violet-950/40"
			  details={[
				 {
					label: "Morning",
					value: "980",
				 },
				 {
					label: "Afternoon",
					value: "720",
				 },
			  ]}
			/>
 
			<StatCard
			  title="Activities"
			  value="24"
			  sub="Total activities this semester"
			  icon={CalendarDays}
			  iconClassName="text-blue-600 dark:text-blue-400"
			  iconBackgroundClassName="bg-blue-50 dark:bg-blue-950/40"
			  details={[
				 {
					label: "Completed",
					value: "18",
				 },
				 {
					label: "Upcoming",
					value: "6",
				 },
			  ]}
			/>
 
			<StatCard
			  title="Expected Fines"
			  value="₱24,500.00"
			  sub="Expected collection"
			  icon={WalletCards}
			  iconClassName="text-amber-600 dark:text-amber-400"
			  iconBackgroundClassName="bg-amber-50 dark:bg-amber-950/40"
			  details={[
				 {
					label: "Flag Ceremony",
					value: "₱30 / stamp",
				 },
				 {
					label: "Events",
					value: "₱20 / stamp",
				 },
			  ]}
			/>
 
			<StatCard
			  title="Total Students"
			  value="2,000"
			  sub="Registered students"
			  icon={GraduationCap}
			  iconClassName="text-emerald-600 dark:text-emerald-400"
			  iconBackgroundClassName="bg-emerald-50 dark:bg-emerald-950/40"
			  details={[
				 {
					label: "Active",
					value: "1,842",
				 },
				 {
					label: "Inactive",
					value: "158",
				 },
			  ]}
			/>
		 </div>
 
		 <div className="space-y-4">
			<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
			  <div>
				 <h2 className="text-md font-bold tracking-tight text-stone-900 dark:text-stone-100">
					Attendance Analytics
				 </h2>
 
				 <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
					Monitor student participation and attendance trends.
				 </p>
			  </div>
 
			  <div className="flex flex-wrap items-center gap-2">
				 <Select value={period} onValueChange={setPeriod}>
					<SelectTrigger className="h-9 w-[250px] border-stone-200 bg-white text-xs font-medium shadow-sm dark:border-stone-800 dark:bg-stone-900">
					  <div className="flex items-center gap-2">
						 <CalendarDays className="h-3.5 w-3.5 text-stone-500 dark:text-stone-400" />
 
						 <span className="text-stone-400 dark:text-stone-500">
							Period
						 </span>
 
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
			  </div>
			</div>
 
			<div className="grid gap-6 lg:grid-cols-2">
			  <DepartmentParticipation />
			  <MonthlyAttendance />
			</div>
			
			<div>
				<h2 className="text-md font-bold tracking-tight text-stone-900 dark:text-stone-100">
				Activities Overview
				</h2>

				<p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
				View upcoming activities and review participation performance.
				</p>
			</div>
 
			<div className="mt-6 grid gap-6 lg:grid-cols-2">
				<UpcomingActivities />
				<ActivityPerformance />
			</div>
		 </div>
		 
		 <RecentActivities/>
	  </div>
	);
 }