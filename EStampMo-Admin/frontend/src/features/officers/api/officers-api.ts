
import { api } from "@/lib/axios";
import type { CreateOfficerPayload, GetOfficersFilters } from "../types/OfficerTypes";

export async function createOfficer(data: CreateOfficerPayload) {
  console.log("data: ", data);
  const response = await api.post("/ssg-officers/create", data);
  return response.data;
}

export async function updateOfficer(
  id: number,
  data: Partial<CreateOfficerPayload>,
) {
  const response = await api.patch(`/ssg-officers/update/${id}`, data);
  return response.data;
}

export async function removeOfficerApi(id: number): Promise<void> {
  const response = await api.delete(`/ssg-officers/delete/${id}`);
  return response.data;
}

export async function getOfficers(filters?: GetOfficersFilters) {
  const response = await api.get("/ssg-officers/get-all", {
    params: {
      search: filters?.search || undefined,
      departmentId: filters?.departmentId,
    },
  });

  return response.data;
}

export async function getDepartments() {
  const response = await api.get("/ssg-officers/get-departments");
  return response.data;
}
