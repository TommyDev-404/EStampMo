
export type Officer = {
  id: number;
  name: string;
  student_id: string;
  department_id: number;
  departments?: {
    id: number;
    name: string;
  };
  created_at: string;
  updated_at: string;
};

export type CreateOfficerPayload = {
  name: string;
  student_id: string;
  department_id: number;
};

export type GetOfficersFilters = {
  search?: string;
  departmentId?: number;
};