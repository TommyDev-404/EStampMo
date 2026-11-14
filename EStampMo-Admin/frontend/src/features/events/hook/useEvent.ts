import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as api from "@/features/events/api/events.api";
import type { 
  CreateEventDto,
  EventsDto,
  GetEventsQuery
} from "../types/eventsType";

export function useGetAllEvents(status: GetEventsQuery) {
  return useQuery<EventsDto[]>({
    queryKey: ["events", status],
    queryFn: () => api.getAllEventsApi(status),
  });
}

export function useCreateEvent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateEventDto) => api.createEventApi(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["events"],
      });
      
    },
  });
}

export function useUpdateEvent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: Partial<CreateEventDto> }) => api.updateEventApi(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["events"],
      });
    },
  });
}

export function useDeleteEvent() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => api.deleteEventApi(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["events"],
      });
    },
  });
}
