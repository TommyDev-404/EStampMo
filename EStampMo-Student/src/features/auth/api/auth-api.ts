import { api } from "@/lib/axios";

export type OfficerLoginPayload = {
  departmentId: number;
  student_id: string;
  password: string;
};

export async function loginOfficerApi(data: OfficerLoginPayload) {
  const response = await api.post("/auth/officer-login",
    {
      departmentId: data.departmentId,
      student_id: data.student_id.trim(),
      password: data.password,
    },
  );

  return response.data;
}

export async function getDepartments() {
  const response = await api.get("/ssg-officers/get-departments");
  return response.data;
}
