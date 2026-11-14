
export interface GetStudentsFilters {
   search?: string;
   courseId?: number;
   sectionId?: number;
   yearLevel?: number;
}

export type FineStatus = 'Paid' | 'Unpaid';

export type StudentResponse = {
  id: string;
  name: string;
  studentId: string;
  program: string;
  year: string;
  section: string;
  totalFines: number;
  flagSchedule: string;
  fineStatus: FineStatus;
};

