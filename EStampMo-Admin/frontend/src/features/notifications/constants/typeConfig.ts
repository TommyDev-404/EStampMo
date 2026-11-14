import {
	Bell,
	CalendarDays,
	CircleDollarSign,
	UserCheck,
	UserCog,
	Users,
 } from "lucide-react";
 
 export const typeConfig = {
	ATTENDANCE: {
	  icon: UserCheck,
	  color:
		 "bg-emerald-100 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400",
	  label: "Attendance",
	},
	EVENT: {
	  icon: CalendarDays,
	  color:
		 "bg-violet-100 text-violet-600 dark:bg-violet-950/40 dark:text-violet-400",
	  label: "Event",
	},
	FINE: {
	  icon: CircleDollarSign,
	  color:
		 "bg-amber-100 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400",
	  label: "Fine",
	},
	STUDENT: {
	  icon: Users,
	  color:
		 "bg-blue-100 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400",
	  label: "Student",
	},
	OFFICER: {
	  icon: UserCog,
	  color:
		 "bg-indigo-100 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400",
	  label: "Officer",
	},
	SYSTEM: {
	  icon: Bell,
	  color:
		 "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400",
	  label: "System",
	},
 } as const;
 
 export const defaultTypeConfig = {
	icon: Bell,
	color:
	  "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400",
	label: "Notification",
 };