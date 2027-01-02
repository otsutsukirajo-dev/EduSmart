import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PrismaService } from '../../prisma/prisma.service.js';
import { SupabaseService } from '../../supabase/supabase.service.js';
import { ROLES_KEY } from '../decorators/roles.decorator.js';

@Injectable()
export class SupabaseRolesGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly supabase: SupabaseService,
    private readonly prisma: PrismaService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    const request = context.switchToHttp().getRequest();
    const authorization = request.headers.authorization;

    if (!authorization?.startsWith('Bearer ')) {
      throw new UnauthorizedException('Jeton Bearer manquant.');
    }

    const token = authorization.slice(7).trim();

    if (!token) {
      throw new UnauthorizedException('Jeton manquant.');
    }

    const { data, error } =
      await this.supabase.client.auth.getUser(token);

    if (error || !data.user) {
      throw new UnauthorizedException('Jeton invalide ou expiré.');
    }

    const userRoles = await this.prisma.utilisateurRoles.findMany({
      where: { utilisateur_id: data.user.id },
      include: {
        role: { select: { code: true } },
      },
    });

    const roleCodes = userRoles.map((item) => item.role.code);

    if (
      requiredRoles?.length &&
      !requiredRoles.some((role) => roleCodes.includes(role))
    ) {
      throw new ForbiddenException('Permissions insuffisantes.');
    }

    request.user = {
      id: data.user.id,
      email: data.user.email,
      roles: roleCodes,
    };

    return true;
  }
}