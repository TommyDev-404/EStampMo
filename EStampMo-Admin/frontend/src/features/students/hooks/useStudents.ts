import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as api from "../api/students.api";
import type { GetStudentsFilters } from "../types/StudentTypes";


export const useGetStudents = (filters: GetStudentsFilters) => {
  return useQuery({
    queryKey: ["students", filters],
    queryFn: () => api.getStudentsApi(filters),
  });
};