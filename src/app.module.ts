import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config'; 
import { TypeOrmModule } from '@nestjs/typeorm';
import { DocentesModule } from './docentes/docentes.module';
import { Docente } from './docentes/entities/docente.entity';

@Module({
  imports: [
    ConfigModule.forRoot(), 
    
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
  
port: parseInt(process.env.DB_PORT || '5432'),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
      entities: [Docente],
      synchronize: true,
    }),
    DocentesModule,
  ],
})
export class AppModule {}