import { api } from "@/lib/axios";
import type {
  CreateCeremonyAssignmentsPayload,
  CreateCeremonyDatesPayload
} from "../types/flagCeremonyTypes";

export const getCeremonySummaryApi = async (academicPeriodId: number) => {
  const res = await api.get(`/flag-ceremony/summary/${academicPeriodId}`);
  return res.data;
}

export const getAvailableCoursesApi = async (academicPeriodId: number, yearLevel: number) => {
   const res = await api.get(`/flag-ceremony/available-courses/${academicPeriodId}`, {
     params: {
       yearLevel,
     },
   });
 
   return res.data;
};

export const getAvailableSectionsApi = async (academicPeriodId: number, courseId: number, yearLevel: number) => {
   const res = await api.get(`/flag-ceremony/available-sections/${academicPeriodId}/${courseId}`, {
     params: {
       yearLevel,
     },
   });
 
   return res.data;
}

export const getSectionAssignmentsApi = async (academicPeriodId: number, frequency: "WEEKLY" | "MONTHLY") => {
   const res = await api.get(`/flag-ceremony/assignments/${academicPeriodId}`, {
     params: {
       frequency,
     },
   });
   return res.data;
};

export const getCeremonyDatesApi = async (academicPeriodId: number) => {
   const res = await api.get(`/flag-ceremony/dates/${academicPeriodId}`);
   return res.data;
};

export const createCeremonyDatesApi = async (data: CreateCeremonyDatesPayload) => {
  const res = await api.put("/flag-ceremony/dates", data);
  return res.data;
};

export const createCeremonyAssignmentsApi = async (data: CreateCeremonyAssignmentsPayload) => {
   console.log("Data: ", data);
  const res = await api.post("/flag-ceremony/assignments/create", data);
  return res.data;
};

export const updateCeremonyAssignmentsFrequencyApi = async (academicPeriodId: number, sectionId: number, frequency: "WEEKLY" | "MONTHLY") => {
  const res = await api.put(`/flag-ceremony/assignments/update-frequency/${academicPeriodId}/${sectionId}?frequency=${frequency}`);
  return res.data;
}

export const removeCeremonyAssignmentsApi = async (academicPeriodId: number, sectionId: number, frequency: "WEEKLY" | "MONTHLY") => {
  const res = await api.delete(`/flag-ceremony/assignments/remove/${academicPeriodId}/${sectionId}?frequency=${frequency}`);
  return res.data;
}