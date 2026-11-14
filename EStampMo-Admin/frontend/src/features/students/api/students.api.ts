import { api } from "@/lib/axios";
import type { GetStudentsFilters, StudentResponse } from "../types/StudentTypes";

export const getStudentsApi = async (filters: GetStudentsFilters): Promise<StudentResponse[]> => {
  const res = await api.get("/students", {
    params: filters,
  });

  return res.data;
};
