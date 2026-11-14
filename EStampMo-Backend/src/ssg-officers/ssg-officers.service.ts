import {
  ConflictException,
  Injectable,
  NotFoundException,
  BadRequestException,
} from "@nestjs/common";
import { randomBytes } from "crypto";
import * as bcrypt from "bcrypt";

import { prisma } from "../lib/prisma";
import { CreateSsgOfficerDto } from "./dto/create-ssg-officers";
import { UpdateSsgOfficerDto } from "./dto/update-ssg-officers";
import { GetSsgOfficersDto } from "./dto/get-ssg-officer.dto";

@Injectable()
export class SsgOfficersService {

  async create(dto: CreateSsgOfficerDto) {
    const namePrefix = dto.name
      .replace(/[^a-zA-Z]/g, "")
      .slice(0, 3)
      .toUpperCase();

    const studentIdSuffix = dto.student_id
      .replace(/\D/g, "")
      .slice(-4);

    const temporaryPassword = `${namePrefix}${studentIdSuffix}`;
    const hashedPassword = await bcrypt.hash(temporaryPassword, 10);

    const officer = await prisma.$transaction(async (tx) => {
      const existingOfficer = await tx.ssg_officers.findUnique({
          where: {
          student_id: dto.student_id,
          },
      });

      if (existingOfficer) {
          throw new ConflictException(
          "This student ID is already registered as an SSG Officer.",
          );
      }

      const existingUser = await tx.users.findUnique({
          where: {
          id: dto.student_id,
          },
      });

      if (existingUser) {
          throw new ConflictException(
          "An account with this student ID already exists.",
          );
      }

      const department = await tx.departments.findUnique({
          where: {
          id: dto.department_id,
          },
      });

      if (!department) {
          throw new NotFoundException("Department not found.");
      }

      await tx.users.create({
          data: {
          id: dto.student_id,
          role: "SSG_OFFICER",
          password_hash: hashedPassword,
          },
      });

      return tx.ssg_officers.create({
          data: {
          name: dto.name,
          student_id: dto.student_id,
          department_id: dto.department_id,
          },
          include: {
          departments: true,
          },
      });
    });

    return {
      message: "SSG Officer account created successfully.",
      officer,
      temporaryPassword,
    };
  }

  async findAll(dto: GetSsgOfficersDto) {
    const { search, departmentId } = dto;
  
    return prisma.ssg_officers.findMany({
      where: {
        ...(search && {
          OR: [
            {
              name: {
                contains: search,
                mode: "insensitive",
              },
            },
            {
              student_id: {
                contains: search,
              },
            },
          ],
        }),
        ...(departmentId && {
          department_id: departmentId,
        }),
      },
      include: {
        departments: true,
      },
      orderBy: {
        created_at: "desc",
      },
    });
  }

  async findOne(id: number) {
    const officer = await prisma.ssg_officers.findUnique({
      where: { id },
      include: {
        departments: true,
      },
    });

    if (!officer) {
      throw new NotFoundException("SSG Officer not found.");
    }

    return officer;
  }

  async update(id: number, dto: UpdateSsgOfficerDto) {
    await this.findOne(id);

    if (dto.department_id !== undefined) {
      const department = await prisma.departments.findUnique({
        where: {
          id: dto.department_id,
        },
      });

      if (!department) {
        throw new NotFoundException("Department not found.");
      }
    }

    return prisma.ssg_officers.update({
      where: { id },
      data: {
        ...(dto.name !== undefined && { name: dto.name }),
        ...(dto.department_id !== undefined && {
          department_id: dto.department_id,
        }),
      },
      include: {
        departments: true,
      },
    });
  }

  async remove(id: number) {
    return prisma.$transaction(async (tx) => {
      const officer = await tx.ssg_officers.findUnique({
        where: { id },
      });
  
      if (!officer) {
        throw new NotFoundException("SSG Officer not found.");
      }
  
      await tx.ssg_officers.delete({
        where: { id },
      });
  
      await tx.users.delete({
        where: {
          id: officer.student_id,
        },
      });
  
      return {
        message: "SSG Officer and account removed successfully.",
      };
    });
  }
   
  async getDepartments() {
   return prisma.departments.findMany({
     orderBy: {
       name: 'asc',
     },
     select: {
       id: true,
       name: true,
       code: true,
     },
   });
 }
}