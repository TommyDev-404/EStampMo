import {
   CalendarDays,
   ChevronRight,
   Clock3,
   MapPin,
 } from "lucide-react";
 
 import {
   Card,
   CardContent,
   CardHeader,
   CardTitle,
 } from "@/components/ui/card";
 import { Badge } from "@/components/ui/badge";
 import { Button } from "@/components/ui/button";
 
 interface UpcomingActivity {
   id: string;
   name: string;
   description: string;
   date: string;
   day: string;
   month: string;
   time: string;
   location: string;
   type: "Flag Ceremony" | "Activity";
 }
 
 const upcomingActivities: UpcomingActivity[] = [
   {
     id: "activity-001",
     name: "Flag Ceremony",
     description: "Weekly Monday flag ceremony",
     date: "September 14, 2026",
     day: "14",
     month: "SEP",
     time: "7:00 AM",
     location: "Main Campus",
     type: "Flag Ceremony",
   },
   {
     id: "activity-002",
     name: "Buwan ng Wika",
     description: "Filipino cultural celebration",
     date: "September 18, 2026",
     day: "18",
     month: "SEP",
     time: "8:00 AM",
     location: "College Grounds",
     type: "Activity",
   },
   {
     id: "activity-003",
     name: "Intramurals",
     description: "Annual interdepartment sports event",
     date: "September 22, 2026",
     day: "22",
     month: "SEP",
     time: "8:00 AM",
     location: "University Gym",
     type: "Activity",
   },
   {
     id: "activity-004",
     name: "Organizational Day",
     description: "Student organization activities",
     date: "September 28, 2026",
     day: "28",
     month: "SEP",
     time: "9:00 AM",
     location: "Student Center",
     type: "Activity",
   },
 ];
 
 export default function UpcomingActivities() {
   return (
     <Card className="border-stone-200 bg-white shadow-sm dark:border-stone-800 dark:bg-stone-950">
       <CardHeader className="pb-3">
         <div className="flex items-center justify-between gap-4">
           <div className="flex min-w-0 items-center gap-2.5">
             <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-50 dark:bg-violet-950/40">
               <CalendarDays className="h-4 w-4 text-violet-600 dark:text-violet-400" />
             </div>
 
             <div className="min-w-0">
               <CardTitle className="text-sm font-semibold uppercase tracking-wide text-stone-800 dark:text-stone-100">
                 Upcoming Activities
               </CardTitle>
               <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                 Scheduled activities and ceremonies
               </p>
             </div>
           </div>
 
           <Button
             variant="ghost"
             size="sm"
             className="h-8 shrink-0 gap-1.5 px-2.5 text-xs font-medium text-stone-600 hover:bg-stone-100 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-900 dark:hover:text-stone-100"
           >
             View all
             <ChevronRight className="h-3.5 w-3.5" />
           </Button>
         </div>
       </CardHeader>
 
       <CardContent className="pt-0">
         <div className="divide-y divide-stone-100 dark:divide-stone-800">
           {upcomingActivities.map((activity) => (
             <div
               key={activity.id}
               className="group flex items-center gap-4 py-4 first:pt-2 last:pb-2"
             >
               <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl border border-stone-200 bg-stone-50 dark:border-stone-800 dark:bg-stone-900">
                 <span className="text-[10px] font-bold tracking-wider text-violet-600 dark:text-violet-400">
                   {activity.month}
                 </span>
                 <span className="mt-0.5 text-lg font-bold leading-none text-stone-900 dark:text-stone-100">
                   {activity.day}
                 </span>
               </div>
 
               <div className="min-w-0 flex-1">
                 <div className="flex items-center gap-2">
                   <h3 className="truncate text-sm font-semibold text-stone-900 dark:text-stone-100">
                     {activity.name}
                   </h3>
 
                   <Badge
                     variant="secondary"
                     className={
                       activity.type === "Flag Ceremony"
                         ? "shrink-0 border-0 bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-700 dark:bg-amber-950/40 dark:text-amber-400"
                         : "shrink-0 border-0 bg-violet-50 px-2 py-0.5 text-[10px] font-medium text-violet-700 dark:bg-violet-950/40 dark:text-violet-400"
                     }
                   >
                     {activity.type}
                   </Badge>
                 </div>
 
                 <p className="mt-1 truncate text-xs text-stone-500 dark:text-stone-400">
                   {activity.description}
                 </p>
 
                 <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-stone-500 dark:text-stone-500">
                   <span className="flex items-center gap-1.5">
                     <Clock3 className="h-3.5 w-3.5" />
                     {activity.time}
                   </span>
 
                   <span className="flex items-center gap-1.5">
                     <MapPin className="h-3.5 w-3.5" />
                     {activity.location}
                   </span>
                 </div>
               </div>
 
               <ChevronRight className="h-4 w-4 shrink-0 text-stone-300 transition-transform group-hover:translate-x-0.5 dark:text-stone-700" />
             </div>
           ))}
         </div>
       </CardContent>
     </Card>
   );
 }