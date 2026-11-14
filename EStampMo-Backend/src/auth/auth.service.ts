import {
  Injectable,
  UnauthorizedException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { prisma } from '../lib/prisma';
import { LoginDto, OfficerLoginDto } from './dto/login.dto';
import { CreateStudentAccountDto } from './dto/create-student-account.dto';


@Injectable()
export class AuthService {
	constructor(private readonly jwtService: JwtService) {}

	// student
	async login(loginDto: LoginDto) {
		const user = await prisma.users.findUnique({
			where: {
			 id: loginDto.studentId,
			},
		});

		if (!user) {
			throw new UnauthorizedException('Invalid ID or password');
		}

		const passwordValid = await bcrypt.compare(
			loginDto.password,
			user.password_hash,
		);

		if (!passwordValid) {
			throw new UnauthorizedException('Invalid ID or password');
		}

		const payload = {
			sub: user.id,
			role: user.role,
		};

		const accessToken = await this.jwtService.signAsync(payload);

		return {
			accessToken,
			user: {
				id: user.id,
				role: user.role,
			},
		};
	}

	async createStudentAccount(dto: CreateStudentAccountDto) {

		const existingUser = await prisma.users.findUnique({
			where: {
				id: dto.id,
			},
		});
	
		console.log("User: ", existingUser);
		
		if (existingUser) {
			throw new ConflictException('Student ID already exists');
		}
	
		const existingEmail = await prisma.students.findUnique({
			where: {
				email: dto.email,
			},
		});
	
		if (existingEmail) {
			throw new ConflictException('Email already exists');
		}
	
		const section = await prisma.sections.findUnique({
			where: {
				id: dto.section_id,
			},
		});
	
		if (!section) {
			throw new NotFoundException('Section not found');
		}
	
		const passwordHash = await bcrypt.hash(dto.password, 12);
	
		const result = await prisma.$transaction(async (tx) => {
			const user = await tx.users.create({
				data: {
					id: dto.id,
					password_hash: passwordHash,
					role: 'STUDENT',
				},
			});
		
			const student = await tx.students.create({
				data: {
					id: user.id,
					first_name: dto.first_name,
					last_name: dto.last_name,
					email: dto.email,
					section_id: dto.section_id,
				},
			});

			const faceEmbedding = await tx.face_embeddings.create({
				data: {
					student_id: student.id,
					embedding: dto.embedding,
				},
			});
		
			return { ...student, embedding: faceEmbedding.embedding };
		});
	
		return {
			message: 'Student account created successfully',
			student: {
				id: result.id,
				first_name: result.first_name,
				last_name: result.last_name,
				email: result.email,
				section_id: result.section_id,
				face_embedding: result.embedding,
			},
		};
	}

	// officer
	async loginOfficer(loginDto: OfficerLoginDto) {
		const department = await prisma.departments.findUnique({
		  where: {
			 id: loginDto.departmentId,
		  },
		});
	 
		if (!department) {
		  throw new UnauthorizedException(
			 "Invalid department, student ID, or password",
		  );
		}
	 
		const officer = await prisma.ssg_officers.findUnique({
		  where: {
			 student_id: loginDto.student_id,
			},
		});
	 
		if (!officer || officer.department_id !== department.id) {
		  throw new UnauthorizedException(
			 "Invalid department, student ID, or password",
		  );
		}
	 
		const user = await prisma.users.findUnique({
		  where: {
			 id: loginDto.student_id,
		  },
		});
	 
		if (!user || user.role !== "SSG_OFFICER") {
		  throw new UnauthorizedException(
			 "Invalid department, student ID, or password",
		  );
		}
	 
		const passwordValid = await bcrypt.compare(
		  loginDto.password,
		  user.password_hash,
		);
	 
		if (!passwordValid) {
		  throw new UnauthorizedException(
			 "Invalid department, student ID, or password",
		  );
		}
	 
		const payload = {
		  sub: user.id,
		  role: user.role,
		  departmentId: department.id,
		  officerId: officer.id,
		};
	 
		const accessToken = await this.jwtService.signAsync(payload);
	 
		return {
		  accessToken,
		  user: {
			 id: user.id,
			 role: user.role,
			  name: officer.name,
			 departmentName: department.name,
			 departmentId: department.id,
			 officerId: officer.id,
		  },
		};
	 }

	
	// get summary card student
	
}