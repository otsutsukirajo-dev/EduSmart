import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('Accueil')
@Controller()
export class AppController {
  @Get()
  @ApiOperation({ summary: "Point d'entrée de l'API EduSmart" })
  getHome() {
    return {
      message: 'Bienvenue sur EduSmart API !',
      version: '1.0.0',
      status: 'running',
      description: 'Plateforme de gestion universitaire',
    };
  }

  @Get('health')
  @ApiOperation({ summary: "Vérifier l'état de l'API" })
  getHealth() {
    return {
      status: 'ok',
      message: 'EduSmart API is running',
      timestamp: new Date().toISOString(),
    };
  }
}
