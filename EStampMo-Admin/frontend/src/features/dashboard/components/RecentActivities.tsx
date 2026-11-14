import {
   CalendarCheck,
   ChevronRight,
   Clock3,
   UsersRound,
 } from "lucide-react";
 
 import { Badge } from "@/components/ui/badge";
 import { Button } from "@/components/ui/button";
 import {
   Card,
   CardContent,
   CardHeader,
   CardTitle,
 } from "@/components/ui/card";
 
 interface RecentActivity {
   id: string;
   name: string;
   type: "Flag Ceremony" | "Activity";
   date: string;
   time: string;
   attended: number;
   expected: number;
   participation: number;
   status: "Completed" | "Ongoing";
 }
 
 const recentActivities: RecentActivity[] = [
   {
     id: "activity-001",
     name: "Intramurals",
     type: "Activity",
     date: "September 5, 2026",
     time: "8:00 AM",
     attended: 1842,
     expected: 2000,
     participation: 92.1,
     status: "Completed",
   },
   {
     id: "activity-002",
     name: "Buwan ng Wika",
     type: "Activity",
     date: "August 29, 2026",
     time: "8:00 AM",
     attended: 1765,
     expected: 2000,
     participation: 88.3,
     status: "Completed",
   },
   {
     id: "activity-003",
     name: "Organizational Day",
     type: "Activity",
     date: "August 21, 2026",
     time: "9:00 AM",
     attended: 1621,
     expected: 2000,
     participation: 81.1,
     status: "Completed",
   },
   {
     id: "activity-004",
     name: "Flag Ceremony",
     type: "Flag Ceremony",
     date: "August 17, 2026",
     time: "7:00 AM",
     attended: 1534,
     expected: 2000,
     participation: 76.7,
     status: "Completed",
   },
   {
     id: "activity-005",
     name: "Flag Ceremony",
     type: "Flag Ceremony",
     date: "August 10, 2026",
     time: "7:00 AM",
     attended: 1488,
     expected: 2000,
     participation: 74.4,
     status: "Completed",
   },
 ];
 
 export default function RecentActivities() {
   return (
     <Card className="border-stone-200 bg-white shadow-sm dark:border-stone-800 dark:bg-stone-950">
       <CardHeader className="pb-3">
         <div className="flex items-center justify-between gap-4">
           <div className="flex min-w-0 items-center gap-2.5">
             <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-950/40">
               <CalendarCheck className="h-4 w-4 text-blue-600 dark:text-blue-400" />
             </div>
 
             <div className="min-w-0">
               <CardTitle className="text-sm font-semibold uppercase tracking-wide text-stone-800 dark:text-stone-100">
                 Recent Activities
               </CardTitle>
               <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                 Latest completed activities and attendance
               </p>
             </div>
           </div>
 
           <Button
             variant="ghost"
             size="sm"
             className="h-8 shrink-0 gap-1 px-2 text-xs font-medium text-stone-600 hover:bg-stone-100 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-900 dark:hover:text-stone-100"
           >
             View all
             <ChevronRight className="h-3.5 w-3.5" />
           </Button>
         </div>
       </CardHeader>
 
       <CardContent className="pt-0">
         <div className="divide-y divide-stone-100 dark:divide-stone-800">
           {recentActivities.map((activity) => (
             <div
               key={activity.id}
               className="group flex items-center gap-4 py-3.5 first:pt-2 last:pb-1"
             >
               <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-stone-200 bg-stone-50 dark:border-stone-800 dark:bg-stone-900">
                 <CalendarCheck className="h-4 w-4 text-stone-500 dark:text-stone-400" />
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
 
                 <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] text-stone-500 dark:text-stone-500">
                   <span className="flex items-center gap-1.5">
                     <Clock3 className="h-3 w-3" />
                     {activity.date} · {activity.time}
                   </span>
 
                   <span className="flex items-center gap-1.5">
                     <UsersRound className="h-3 w-3" />
                     {activity.attended.toLocaleString()} /{" "}
                     {activity.expected.toLocaleString()}
                   </span>
                 </div>
               </div>
 
               <div className="shrink-0 text-right">
                 <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                   {activity.participation}%
                 </p>
 
                 <Badge
                   variant="secondary"
                   className="mt-1 border-0 bg-emerald-50 px-1.5 py-0.5 text-[9px] font-medium text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400"
                 >
                   {activity.status}
                 </Badge>
               </div>
 
               <ChevronRight className="h-4 w-4 shrink-0 text-stone-300 transition-transform group-hover:translate-x-0.5 dark:text-stone-700" />
             </div>
           ))}
         </div>
       </CardContent>
     </Card>
   );
 }