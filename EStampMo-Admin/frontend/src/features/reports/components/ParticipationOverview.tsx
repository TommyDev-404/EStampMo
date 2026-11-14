import {
   GraduationCap,
   Trophy,
   UsersRound,
   CalendarCheck,
 } from "lucide-react";
 
 import { Card, CardContent } from "@/components/ui/card";
 
 const stats = [
   {
     title: "Event Participation",
     value: "74.8%",
     description: "Students participation across all events",
     icon: UsersRound,
     iconClassName: "text-violet-600 dark:text-violet-400",
     iconBackgroundClassName: "bg-violet-50 dark:bg-violet-950/40",
   },
   {
     title: "Top Department",
     value: "BSIT",
     description: "78.4% across all events",
     icon: GraduationCap,
     iconClassName: "text-emerald-600 dark:text-emerald-400",
     iconBackgroundClassName: "bg-emerald-50 dark:bg-emerald-950/40",
   },
   {
     title: "Top Event",
     value: "Intramurals",
     description: "91.2% student participation",
     icon: Trophy,
     iconClassName: "text-amber-600 dark:text-amber-400",
     iconBackgroundClassName: "bg-amber-50 dark:bg-amber-950/40",
   },
   {
     title: "Flag Ceremony",
     value: "68.5%",
     description: "Monthly average attendance",
     icon: CalendarCheck,
     iconClassName: "text-blue-600 dark:text-blue-400",
     iconBackgroundClassName: "bg-blue-50 dark:bg-blue-950/40",
   },
 ];
 
 export function ParticipationOverview() {
   return (
     <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
       {stats.map((stat) => {
         const Icon = stat.icon;
 
         return (
           <Card
             key={stat.title}
             className="border-stone-200 bg-white shadow-sm dark:border-stone-800 dark:bg-stone-900"
           >
             <CardContent className="p-5">
               <div className="flex items-start justify-between">
                 <div>
                   <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                     {stat.title}
                   </p>
 
                   <p className="mt-2 text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
                     {stat.value}
                   </p>
 
                   <p className="mt-1 text-[11px] text-stone-400 dark:text-stone-500">
                     {stat.description}
                   </p>
                 </div>
 
                 <div
                   className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.iconBackgroundClassName}`}
                 >
                   <Icon
                     className={`h-5 w-5 ${stat.iconClassName}`}
                   />
                 </div>
               </div>
             </CardContent>
           </Card>
         );
       })}
     </div>
   );
 }