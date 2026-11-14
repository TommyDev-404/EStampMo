import {
   Award,
   CalendarCheck,
   ChevronRight,
   UsersRound,
 } from "lucide-react";
 
 import { Badge } from "@/components/ui/badge";
 import { Button } from "@/components/ui/button";
 import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
 import { Progress } from "@/components/ui/progress";
 
 interface ActivityPerformanceData {
   id: string;
   name: string;
   date: string;
   attended: number;
   expected: number;
   participation: number;
 }
 
 const activityPerformance: ActivityPerformanceData[] = [
   {
     id: "activity-001",
     name: "Intramurals",
     date: "September 5, 2026",
     attended: 1842,
     expected: 2000,
     participation: 92.1,
   },
   {
     id: "activity-002",
     name: "Buwan ng Wika",
     date: "August 29, 2026",
     attended: 1765,
     expected: 2000,
     participation: 88.3,
   },
   {
     id: "activity-003",
     name: "Organizational Day",
     date: "August 21, 2026",
     attended: 1621,
     expected: 2000,
     participation: 81.1,
   },
 ];
 
 const averageAttended = Math.round(
   activityPerformance.reduce((total, activity) => total + activity.attended, 0) /
     activityPerformance.length,
 );
 
 const averageParticipation = Number(
   (
     activityPerformance.reduce(
       (total, activity) => total + activity.participation,
       0,
     ) / activityPerformance.length
   ).toFixed(1),
 );
 
 export default function ActivityPerformance() {
   const topActivity = activityPerformance[0];
 
   return (
     <Card className="border-stone-200 bg-white shadow-sm dark:border-stone-800 dark:bg-stone-950">
       <CardHeader className="pb-3">
         <div className="flex items-center justify-between gap-4">
           <div className="flex min-w-0 items-center gap-2.5">
             <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-50 dark:bg-emerald-950/40">
               <CalendarCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
             </div>
 
             <div className="min-w-0">
               <CardTitle className="text-sm font-semibold uppercase tracking-wide text-stone-800 dark:text-stone-100">
                 Events Performance
               </CardTitle>
               <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                 Completed activities and student participation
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
 
       <CardContent>
         <div className="grid gap-3 sm:grid-cols-2">
           <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-3.5 dark:border-stone-800 dark:bg-stone-900/50">
             <div className="flex items-center gap-2">
               <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-50 dark:bg-violet-950/40">
                 <UsersRound className="h-3.5 w-3.5 text-violet-600 dark:text-violet-400" />
               </div>
               <span className="text-xs font-medium text-stone-500 dark:text-stone-400">
                 Average Attendance
               </span>
             </div>
 
             <div className="mt-3 flex items-end justify-between gap-3">
               <div>
                 <p className="text-xl font-bold tracking-tight text-stone-900 dark:text-white">
                   {averageAttended.toLocaleString()}
                 </p>
                 <p className="mt-0.5 text-[10px] text-stone-400 dark:text-stone-500">
                   students per activity
                 </p>
               </div>
 
               <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                 {averageParticipation}%
               </p>
             </div>
 
             <Progress
               value={averageParticipation}
               className="mt-3 h-1.5 bg-stone-200 dark:bg-stone-800"
             />
           </div>
 
           <div className="rounded-xl border border-amber-200/70 bg-gradient-to-br from-amber-50 via-white to-orange-50 p-3.5 dark:border-amber-900/40 dark:from-amber-950/30 dark:via-stone-900 dark:to-orange-950/20">
             <div className="flex items-center gap-2">
               <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900/40">
                 <Award className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
               </div>
 
               <span className="text-xs font-medium text-stone-500 dark:text-stone-400">
                 Top Activity
               </span>
             </div>
 
             <div className="mt-3 flex items-center justify-between gap-3">
               <div className="min-w-0">
                 <p className="truncate text-sm font-bold text-stone-900 dark:text-white">
                   {topActivity.name}
                 </p>
                 <p className="mt-0.5 text-[10px] text-stone-400 dark:text-stone-500">
                   {topActivity.attended.toLocaleString()} students attended
                 </p>
               </div>
 
               <Badge className="shrink-0 border-0 bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-400">
                 #1
               </Badge>
             </div>
           </div>
         </div>
 
         <div className="mt-5">
         <div className="mb-2.5 flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-stone-500 dark:text-stone-400">
               Participation Ranking
            </p>
            <span className="text-[10px] text-stone-400 dark:text-stone-500">
               Highest to lowest
            </span>
         </div>

         <div className="divide-y divide-stone-100 dark:divide-stone-800">
            {activityPerformance.map((activity, index) => (
               <div
               key={activity.id}
               className="py-3 first:pt-1 last:pb-0"
               >
               <div className="flex items-center gap-3">
                  <div
                     className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[10px] font-bold ${
                     index === 0
                        ? "bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400"
                        : "bg-stone-100 text-stone-500 dark:bg-stone-900 dark:text-stone-400"
                     }`}
                  >
                     {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="min-w-0 flex-1">
                     <div className="flex items-center justify-between gap-3">
                     <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-stone-800 dark:text-stone-100">
                           {activity.name}
                        </p>
                        <p className="mt-0.5 text-[10px] text-stone-400 dark:text-stone-500">
                           {activity.date}
                        </p>
                     </div>

                     <p className="shrink-0 text-xs font-bold text-stone-900 dark:text-stone-100">
                        {activity.participation}%
                     </p>
                     </div>

                     <div className="mt-2 flex min-w-0 items-center gap-2.5">
                     <Progress
                        value={activity.participation}
                        className="h-1.5 min-w-0 flex-1 bg-stone-200 dark:bg-stone-800"
                     />

                     <span className="shrink-0 whitespace-nowrap text-[9px] text-stone-400 dark:text-stone-500">
                        {activity.attended.toLocaleString()} /{" "}
                        {activity.expected.toLocaleString()}
                     </span>
                     </div>
                  </div>
               </div>
               </div>
            ))}
         </div>
         </div>
       </CardContent>
     </Card>
   );
 }