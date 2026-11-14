import { api } from "@/lib/axios";
import type {
  CreateEventDto,
  GetEventsQuery
} from "../types/eventsType";

export const getAllEventsApi = async (query: GetEventsQuery) => {
  const response = await api.get("/events/get-all", { params: query });

  return response.data;
};

export const createEventApi = async (data: CreateEventDto) => {
  const response = await api.post("/events/create", data);

  return response.data;
};

export const updateEventApi = async (id: number, data: Partial<CreateEventDto>) => {
  const response = await api.put(`/events/${id}`, data);

  return response.data;
}

export const deleteEventApi = async (id: number) => {
  const response = await api.delete(`/events/${id}`);

  return response.data;
}


