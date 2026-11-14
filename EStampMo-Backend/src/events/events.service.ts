import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateEventDto } from './dto/create-event.dto';
import { prisma } from '../lib/prisma';
import { EventStatus } from './dto/get-event-status.dto';
import { PartialType } from "@nestjs/mapped-types";

export class UpdateEventDto extends PartialType(CreateEventDto) {}

@Injectable()
export class EventsService {
   async getAll( status: EventStatus = EventStatus.ALL, search?: string) {
      const events = await prisma.events.findMany({
        where: search
          ? {
              OR: [
                {
                  name: {
                    contains: search,
                    mode: "insensitive",
                  },
                },
                {
                  location: {
                    contains: search,
                    mode: "insensitive",
                  },
                },
              ],
            }
          : undefined,
        orderBy: {
          start_date: "asc",
        },
      });

      if (status === EventStatus.ALL) {
        return events;
      }
    
      const now = Date.now();
    
      return events.filter((event) => {
        const start = this.getEventDateTime(
          event.start_date,
          event.start_time,
        );
    
        const end = this.getEventDateTime(
          event.end_date,
          event.end_time,
        );
    
        switch (status) {
          case EventStatus.UPCOMING:
            return start > now;
    
          case EventStatus.CURRENT:
            return start <= now && end >= now;
    
          case EventStatus.COMPLETED:
            return end < now;
    
          default:
            return true;
        }
      });
   }

   async create(createEventDto: CreateEventDto) {
      return await prisma.events.create({
        data: {
            academic_period_id: createEventDto.academic_period_id,
            name: createEventDto.name,
            location: createEventDto.location,
            start_date: this.toDate(createEventDto.start_date),
            end_date: this.toDate(createEventDto.end_date),
            start_time: this.toTime(createEventDto.start_time),
            end_time: this.toTime(createEventDto.end_time),
            fine: createEventDto.fine,

            morning_in: createEventDto.morning_in ? this.toTime(createEventDto.morning_in) : null,
            morning_out: createEventDto.morning_out ? this.toTime(createEventDto.morning_out) : null,
            afternoon_in: createEventDto.afternoon_in ? this.toTime(createEventDto.afternoon_in) : null,
            afternoon_out: createEventDto.afternoon_out ? this.toTime(createEventDto.afternoon_out) : null,
         }
      })
   }

   async update(id: number, updateEventDto: UpdateEventDto) {
      const data = {
        ...(updateEventDto.name !== undefined && {
          name: updateEventDto.name,
        }),
        ...(updateEventDto.location !== undefined && {
          location: updateEventDto.location,
        }),
        ...(updateEventDto.start_date !== undefined && {
          start_date: this.toDate(updateEventDto.start_date),
        }),
        ...(updateEventDto.end_date !== undefined && {
          end_date: this.toDate(updateEventDto.end_date),
        }),
        ...(updateEventDto.start_time !== undefined && {
          start_time: this.toTime(updateEventDto.start_time),
        }),
        ...(updateEventDto.end_time !== undefined && {
          end_time: this.toTime(updateEventDto.end_time),
        }),
        ...(updateEventDto.fine !== undefined && {
          fine: updateEventDto.fine,
        }),
        ...(updateEventDto.morning_in !== undefined && {
          morning_in: updateEventDto.morning_in
            ? this.toTime(updateEventDto.morning_in)
            : null,
        }),
        ...(updateEventDto.morning_out !== undefined && {
          morning_out: updateEventDto.morning_out
            ? this.toTime(updateEventDto.morning_out)
            : null,
        }),
        ...(updateEventDto.afternoon_in !== undefined && {
          afternoon_in: updateEventDto.afternoon_in
            ? this.toTime(updateEventDto.afternoon_in)
            : null,
        }),
        ...(updateEventDto.afternoon_out !== undefined && {
          afternoon_out: updateEventDto.afternoon_out
            ? this.toTime(updateEventDto.afternoon_out)
            : null,
        }),
      };
    
      return prisma.events.update({
        where: { id },
        data,
      });
   }

   async delete(id: number) {
      const event = await prisma.events.findUnique({
        where: { id },
      });
    
      if (!event) {
        throw new NotFoundException("Event not found");
      }
    
      return prisma.events.delete({
        where: { id },
      });
   }
   
   private toDate(value: string):Date {
      return new Date(`${value}T00:00:00.000Z`);
   }

   private toTime(value: string): Date {
      const [hours, minutes] = value.split(':').map(Number);
      return new Date(Date.UTC(1970, 0, 1, hours, minutes));
   }
   
   private getEventDateTime(date: Date, time: Date): number {
     const manilaDate = new Intl.DateTimeFormat("en-CA", {
       timeZone: "Asia/Manila",
       year: "numeric",
       month: "2-digit",
       day: "2-digit",
     }).format(date);
 
     const [year, month, day] = manilaDate.split("-").map(Number);
 
     return Date.UTC(
       year,
       month - 1,
       day,
       time.getUTCHours() - 8,
       time.getUTCMinutes(),
     );
   }
}
