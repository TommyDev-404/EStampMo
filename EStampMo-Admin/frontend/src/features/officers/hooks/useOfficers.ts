import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import * as api from "../api/officers-api";
import type { CreateOfficerPayload, GetOfficersFilters, Officer } from "../types/OfficerTypes";

export const useGetOfficers = (filters: GetOfficersFilters) => {
  return useQuery<Officer[]>({
    queryKey: ["ssg-officers", filters],
    queryFn: () => api.getOfficers(filters),
  });
};

export const useGetDepartments = () => {
  return useQuery({
    queryKey: ["departments"],
    queryFn: api.getDepartments,
  });
};

export const useCreateOfficer = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateOfficerPayload) =>
      api.createOfficer(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["ssg-officers"],
      });
    },
  });
};

export const useUpdateOfficer = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: Partial<CreateOfficerPayload>;
    }) => api.updateOfficer(id, data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["ssg-officers"],
      });
    },
  });
};


export function useRemoveOfficer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => api.removeOfficerApi(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["ssg-officers"],
      });
    },
  });
}