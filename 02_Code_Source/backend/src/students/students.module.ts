import { Module } from '@nestjs/common';
import { StudentsService } from './students.service.js';
import { StudentsController } from './students.controller.js';
import { PrismaModule } from '../prisma/prisma.module.js';
import { SupabaseModule } from '../supabase/supabase.module.js';
import { AuthModule } from '../auth/auth.module.js';

@Module({
  imports: [PrismaModule, SupabaseModule, AuthModule],
  providers: [StudentsService],
  controllers: [StudentsController],
})
export class StudentsModule {}
