import {
  Injectable,
  BadRequestException,
  ConflictException,
  InternalServerErrorException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { SupabaseService } from '../supabase/supabase.service.js';
import { CreateStudentDto } from './dto/create-student.dto.js';

@Injectable()
export class StudentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly supabase: SupabaseService,
  ) {}

  async findAll(page = 1, limit = 10) {
    if (!Number.isInteger(page) || page < 1) {
      throw new BadRequestException('page doit être un entier supérieur à 0');
    }

    if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
      throw new BadRequestException('limit doit être compris entre 1 et 100');
    }

    const skip = (page - 1) * limit;

    const [students, total] = await this.prisma.$transaction([
      this.prisma.etudiants.findMany({
        skip,
        take: limit,
        include: {
          utilisateur: {
            select: {
              nom: true,
              prenom: true,
              email: true,
              telephone: true,
              actif: true,
            },
          },
        },
        orderBy: { matricule: 'asc' },
      }),
      this.prisma.etudiants.count(),
    ]);

    return {
      data: students,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async create(dto: CreateStudentDto) {
    const { data: invitation, error } =
      await this.supabase.client.auth.admin.inviteUserByEmail(
        dto.email,
        {
          data: {
            nom: dto.nom,
            prenom: dto.prenom,
            matricule: dto.matricule,
          },
        },
      );

    if (error || !invitation.user) {
      if (
        error?.message.toLowerCase().includes('already') ||
        error?.message.toLowerCase().includes('registered')
      ) {
        throw new ConflictException('Cette adresse e-mail existe déjà.');
      }

      throw new BadRequestException(
        error?.message ?? 'Impossible de créer l’invitation.',
      );
    }

    const authUserId = invitation.user.id;

    try {
      await this.prisma.$transaction(async (tx) => {
        const role = await tx.roles.findUnique({
          where: { code: 'etudiant' },
        });

        if (!role) {
          throw new Error('Le rôle etudiant est introuvable.');
        }

        await tx.utilisateurs.create({
          data: {
            id: authUserId,
            nom: dto.nom,
            prenom: dto.prenom,
            email: dto.email,
            telephone: dto.telephone,
            etudiant: {
              create: {
                matricule: dto.matricule,
                date_naissance: dto.date_naissance
                  ? new Date(`${dto.date_naissance}T00:00:00.000Z`)
                  : null,
              },
            },
            roles: {
              create: {
                role: {
                  connect: { id: role.id },
                },
              },
            },
          },
        });
      });
    } catch (dbError) {
      await this.supabase.client.auth.admin.deleteUser(authUserId);

      if (
        dbError instanceof Error &&
        dbError.message.includes('Unique constraint')
      ) {
        throw new ConflictException(
          'Cette adresse e-mail ou ce matricule existe déjà.',
        );
      }

      throw new InternalServerErrorException(
        'Création du profil étudiant impossible. Le compte Auth a été supprimé.',
      );
    }

    return {
      message: 'Étudiant créé. Une invitation a été envoyée par e-mail.',
      data: {
        id: authUserId,
        nom: dto.nom,
        prenom: dto.prenom,
        email: dto.email,
        matricule: dto.matricule,
      },
    };
  }
}
