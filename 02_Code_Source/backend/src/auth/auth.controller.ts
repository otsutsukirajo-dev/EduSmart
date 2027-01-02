import {
  Controller,
  Get,
  NotFoundException,
  Req,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { PrismaService } from '../prisma/prisma.service.js';
import { SupabaseRolesGuard } from './guards/supabase-roles.guard.js';

@ApiTags('Authentification')
@ApiBearerAuth()
@Controller('auth')
@UseGuards(SupabaseRolesGuard)
export class AuthController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('me')
  @ApiOperation({ summary: 'Récupérer le profil connecté' })
  async getMe(
    @Req() request: {
      user: {
        id: string;
        email?: string;
        roles: string[];
      };
    },
  ) {
    const user = await this.prisma.utilisateurs.findUnique({
      where: { id: request.user.id },
      select: {
        id: true,
        nom: true,
        prenom: true,
        email: true,
        telephone: true,
        actif: true,
        created_at: true,
      },
    });

    if (!user) {
      throw new NotFoundException('Profil utilisateur introuvable.');
    }

    return {
      data: {
        ...user,
        roles: request.user.roles,
      },
    };
  }
}