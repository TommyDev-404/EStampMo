import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';

import { SsgOfficersService } from './ssg-officers.service';
import { CreateSsgOfficerDto } from './dto/create-ssg-officers';
import { UpdateSsgOfficerDto } from './dto/update-ssg-officers';
import { GetSsgOfficersDto } from './dto/get-ssg-officer.dto';

@Controller('ssg-officers')
export class SsgOfficersController {
  constructor(
    private readonly ssgOfficersService: SsgOfficersService,
  ) {}

  @Post("create")
  create(@Body() dto: CreateSsgOfficerDto) {
    return this.ssgOfficersService.create(dto);
  }

  @Get("get-all")
  findAll(@Query() dto: GetSsgOfficersDto) {
    return this.ssgOfficersService.findAll(dto);
  }
 
  @Get("get-departments")
  getDepartments() {
    return this.ssgOfficersService.getDepartments();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.ssgOfficersService.findOne(id);
  }

  @Patch('update/:id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateSsgOfficerDto,
  ) {
    return this.ssgOfficersService.update(id, dto);
  }

  @Delete('/delete/:id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.ssgOfficersService.remove(id);
  }
}