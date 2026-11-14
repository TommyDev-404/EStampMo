import { useState } from "react";

import EventCard from "../components/EventCard";
import EventFilters from "../components/EventFilter";
import EventDialog from "../components/EventDialog";
import { useGetAllEvents } from "../hook/useEvent";
import type { EventStatus, EventsDto } from "../types/eventsType";
import { useDebounce } from "@/lib/debounce";

export function EventsPage() {
  const [activeFilter, setActiveFilter] = useState<EventStatus>("all");
  const [search, setSearch] = useState("");
  
  const debouncedSearch = useDebounce(search, 500);

  const { data: events = [], isLoading, isError, } = useGetAllEvents({
    status: activeFilter,
    search: debouncedSearch,
  });

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-6">
        <div className="min-w-0">
          <h1 className="text-xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
            Manage Events
          </h1>

          <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
            Create and manage student activities and events.
          </p>
        </div>

        <EventDialog />
      </div>

      <EventFilters
        activeFilter={activeFilter}
        search={search}
        onFilterChange={setActiveFilter}
        onSearchChange={setSearch}
      />

      {isLoading ? (
        <p className="text-sm text-stone-500">Loading events...</p>
      ) : isError ? (
        <p className="text-sm text-red-500">Failed to load events.</p>
      ) : events.length === 0 ? (
        <p className="py-10 text-center text-sm text-stone-500">
          No events found.
        </p>
      ) : (
        <div className="grid gap-5 xl:grid-cols-2">
          {events.map((event: EventsDto) => (
            <EventCard
              key={event.id}
              event={event}
            />
          ))}
        </div>
      )}
    </div>
  );
}