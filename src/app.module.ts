import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { PacientesModule } from './pacientes/pacientes.module.js';
import { MedicosModule } from './medicos/medicos.module.js';
import { AuthModule } from './auth/auth.module.js';
import { CitasModule } from './citas/citas.module.js';
import { ConfigModule } from '@nestjs/config'
import * as Joi from 'joi'

@Module({
  imports: [PrismaModule, PacientesModule, MedicosModule, AuthModule, CitasModule,
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: Joi.object({
        DATABASE_URL: Joi.string().required(),
        JWT_SECRET: Joi.string().min(10).required(),
        PORT: Joi.number().default(3000)
      })
    })
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}


