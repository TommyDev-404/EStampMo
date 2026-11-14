import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as api from "../api/flag-ceremony.api";
import type {
   CreateCeremonyAssignmentsPayload,
  CreateCeremonyDatesPayload,
  FlagCeremonySummary
} from "../types/flagCeremonyTypes";

export function useGetCeremonySummary(academicPeriodId: number) {
  return useQuery<FlagCeremonySummary>({
    queryKey: ["flag-ceremony-summary", academicPeriodId],
    queryFn: () => api.getCeremonySummaryApi(academicPeriodId),
    enabled: academicPeriodId > 0,
  });
}

export function useGetAvailableCourses(academicPeriodId: number, yearLevel: number) {
  return useQuery({
    queryKey: ["courses", academicPeriodId, yearLevel],
    queryFn: () => api.getAvailableCoursesApi(academicPeriodId, yearLevel),
  });
}

export function useGetAvailableSections(academicPeriodId: number, courseId: number, yearLevel: number) {
  return useQuery({
    queryKey: ["sections", academicPeriodId, courseId, yearLevel],
    queryFn: () => api.getAvailableSectionsApi(academicPeriodId, courseId, yearLevel),
    enabled: academicPeriodId > 0 && courseId > 0 && yearLevel > 0,
  });
} 

export function useSectionAssignments(academicPeriodId: number, frequency: "WEEKLY" | "MONTHLY") {
  return useQuery({
    queryKey: ["flag-ceremony-assignments", academicPeriodId, frequency],
    queryFn: () => api.getSectionAssignmentsApi(academicPeriodId, frequency),
    enabled: academicPeriodId > 0,
  });
}

export function useCeremonyDates(academicPeriodId: number) {
   return useQuery({
     queryKey: ["flag-ceremony-dates", academicPeriodId],
     queryFn: () => api.getCeremonyDatesApi(academicPeriodId),
     enabled: academicPeriodId > 0,
   });
}
 
export function useCreateCeremonyDates() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateCeremonyDatesPayload) => api.createCeremonyDatesApi(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["flag-ceremony-dates"],
      });

      queryClient.invalidateQueries({
        queryKey: ["flag-ceremony-summary"],
      });
    },
  });
}

export function useCreateSectionCeremonyAssignments() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateCeremonyAssignmentsPayload) => api.createCeremonyAssignmentsApi(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["flag-ceremony-assignments"],
      });
      
      queryClient.invalidateQueries({
        queryKey: ["flag-ceremony-summary"],
      });

      queryClient.invalidateQueries({
        queryKey: ["courses"],
      });
      
      queryClient.invalidateQueries({
        queryKey: ["sections"],
      });
      
    },
  });
}

export function useUpdateSectionCeremonyAssignmentsFrequency() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ academicPeriodId, sectionId, frequency }: { academicPeriodId: number; sectionId: number; frequency: "WEEKLY" | "MONTHLY" }) =>
      api.updateCeremonyAssignmentsFrequencyApi(academicPeriodId, sectionId, frequency),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["flag-ceremony-summary"],
      });

      queryClient.invalidateQueries({
        queryKey: ["flag-ceremony-assignments"],
      });

      queryClient.invalidateQueries({
        queryKey: ["courses"],
      });
      
      queryClient.invalidateQueries({
        queryKey: ["sections"],
      });
    },
  });
}

export function useRemoveCeremonyAssignments() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ academicPeriodId, sectionId, frequency }: { academicPeriodId: number; sectionId: number; frequency: "WEEKLY" | "MONTHLY" }) =>
      api.removeCeremonyAssignmentsApi(academicPeriodId, sectionId, frequency),
    onSuccess: () => {
      
      queryClient.invalidateQueries({
        queryKey: ["flag-ceremony-summary"],
      });
      
      queryClient.invalidateQueries({
        queryKey: ["flag-ceremony-assignments"],
      });

      queryClient.invalidateQueries({
        queryKey: ["courses"],
      });
      
      queryClient.invalidateQueries({
        queryKey: ["sections"],
      });
    },
  });
}