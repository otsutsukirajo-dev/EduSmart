import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';

import { Student } from './interfaces/student.interface.js';
import { CreateStudentDto } from './dto/create-student.dto.js';
import { UpdateStudentDto } from './dto/update-student.dto.js';

@Injectable()
export class StudentsService {
  private students: Student[] = [];
  private nextId = 1;

  // Récupérer tous les étudiants
  findAll(): Student[] {
    return this.students.map((student) => ({ ...student }));
  }

  // Récupérer un étudiant par son ID
  findOne(id: number): Student {
    this.validateId(id);

    const student = this.students.find((s) => s.id === id);

    if (!student) {
      throw new NotFoundException(
        `Étudiant avec l'ID ${id} introuvable.`,
      );
    }

    return { ...student };
  }

  // Créer un étudiant
  create(dto: CreateStudentDto): Student {
    this.validateUserId(dto.userId);
    this.validateMatricule(dto.matricule);

    const matricule = dto.matricule.trim();
    const dateNaissance = this.validateBirthDate(dto.dateNaissance);

    const matriculeExists = this.students.some(
      (s) => s.matricule === matricule,
    );

    if (matriculeExists) {
      throw new ConflictException('Ce matricule existe déjà.');
    }

    const student: Student = {
      id: this.nextId++,
      userId: dto.userId,
      matricule,
      dateNaissance,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.students.push(student);

    return { ...student };
  }

  // Modifier un étudiant
  update(id: number, dto: UpdateStudentDto): Student {
    const student = this.students.find((s) => s.id === id);

    this.validateId(id);

    if (!student) {
      throw new NotFoundException(
        `Étudiant avec l'ID ${id} introuvable.`,
      );
    }

    // 1. Préparer les nouvelles valeurs
    const newUserId = dto.userId ?? student.userId;

    const newMatricule =
      dto.matricule !== undefined
        ? dto.matricule.trim()
        : student.matricule;

    const newDateNaissance =
      dto.dateNaissance !== undefined
        ? this.validateBirthDate(dto.dateNaissance)
        : student.dateNaissance;

    // 2. Valider les nouvelles valeurs
    if (dto.userId !== undefined) {
      this.validateUserId(newUserId);
    }

    if (dto.matricule !== undefined) {
      this.validateMatricule(dto.matricule);

      const matriculeExists = this.students.some(
        (s) =>
          s.matricule === newMatricule &&
          s.id !== id,
      );

      if (matriculeExists) {
        throw new ConflictException('Ce matricule existe déjà.');
      }
    }

    // 3. Appliquer les modifications
    Object.assign(student, {
      userId: newUserId,
      matricule: newMatricule,
      dateNaissance: newDateNaissance,
      updatedAt: new Date(),
    });

    return { ...student };
  }

  // Supprimer un étudiant
  remove(id: number): { message: string } {
    this.validateId(id);

    const student = this.students.find((s) => s.id === id);

    if (!student) {
      throw new NotFoundException(
        `Étudiant avec l'ID ${id} introuvable.`,
      );
    }

    this.students = this.students.filter((s) => s.id !== id);

    return {
      message: `L'étudiant ${student.matricule} a été supprimé.`,
    };
  }

  // Vérifier l'identifiant de l'étudiant
  private validateId(id: number): void {
    if (!Number.isInteger(id) || id <= 0) {
      throw new BadRequestException('ID invalide.');
    }
  }

  // Vérifier l'identifiant utilisateur
  private validateUserId(userId: number): void {
    if (!Number.isInteger(userId) || userId <= 0) {
      throw new BadRequestException('User ID invalide.');
    }
  }

  // Vérifier le matricule
  private validateMatricule(matricule: string): void {
    if (
      typeof matricule !== 'string' ||
      matricule.trim().length < 3 ||
      matricule.trim().length > 30
    ) {
      throw new BadRequestException(
        'Le matricule doit contenir entre 3 et 30 caractères.',
      );
    }
  }

  // Vérifier la date de naissance
  private validateBirthDate(value: Date | string): Date {
    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      throw new BadRequestException('Date de naissance invalide.');
    }

    if (date.getTime() > Date.now()) {
      throw new BadRequestException(
        'La date de naissance ne peut pas être dans le futur.',
      );
    }

    return date;
  }
}
