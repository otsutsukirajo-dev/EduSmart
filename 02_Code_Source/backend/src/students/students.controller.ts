import {
  Controller,
  Get,
  Post,
  Query,
  ParseIntPipe,
  DefaultValuePipe,
  Body,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import {
  ApiOperation,
  ApiTags,
  ApiQuery,
  ApiCreatedResponse,
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { StudentsService } from './students.service.js';
import { CreateStudentDto } from './dto/create-student.dto.js';
import { SupabaseRolesGuard } from '../auth/guards/supabase-roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

@ApiTags('Students')
@ApiBearerAuth()
@UseGuards(SupabaseRolesGuard)
@Roles('scolarite', 'administrateur')
@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Get()
  @ApiOperation({ summary: 'Lister les étudiants avec pagination' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  findAll(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ) {
    return this.studentsService.findAll(page, limit);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Créer un étudiant et envoyer une invitation' })
  @ApiCreatedResponse({ description: 'Étudiant créé et invitation envoyée' })
  @ApiBadRequestResponse({ description: 'Données invalides' })
  @ApiConflictResponse({ description: 'E-mail ou matricule déjà utilisé' })
  create(@Body() dto: CreateStudentDto) {
    return this.studentsService.create(dto);
  }
}


