import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getHome() {
    return {
      message: 'Bienvenue sur EduSmart API !',
      version: '1.0.0',
      status: 'running',
      description: 'Plateforme de gestion universitaire'
    };
  }
}

