import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module.js';
import { SupabaseModule } from '../supabase/supabase.module.js';
import { AuthController } from './auth.controller.js';
import { SupabaseRolesGuard } from './guards/supabase-roles.guard.js';

@Module({
  imports: [PrismaModule, SupabaseModule],
  controllers: [AuthController],
  providers: [SupabaseRolesGuard],
  exports: [SupabaseRolesGuard],
})
export class AuthModule {}