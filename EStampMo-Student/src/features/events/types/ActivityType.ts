export interface ActivityStamp {
   morningIn?: string;
   morningOut?: string;
   afternoonIn?: string;
   afternoonOut?: string;
 }
 
 export interface Activity {
  id: string;
  name: string;
  location: string;
  category: string;
  startDate: string;
  endDate: string;
  startTime: string;
  endTime: string;
  fine: number;
  stamps: {
    morningIn?: string;
    morningOut?: string;
    afternoonIn?: string;
    afternoonOut?: string;
  };
}