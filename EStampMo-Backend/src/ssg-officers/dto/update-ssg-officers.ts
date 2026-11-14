import { PartialType } from "@nestjs/mapped-types";
import { CreateSsgOfficerDto } from "./create-ssg-officers";

export class UpdateSsgOfficerDto extends PartialType(
  CreateSsgOfficerDto,
) {}