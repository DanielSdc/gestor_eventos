import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EventosModule } from './eventos/eventos.module';
import { SequelizeModule } from '@nestjs/sequelize';

// modulo para la configuracion de la aplicacion
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }), 
    SequelizeModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        dialect: 'postgres',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT', 5432), 
        username: configService.get<string>('DB_USER'),
        password: String(configService.get('DB_PASSWORD')),
        database: configService.get<string>('DB_NAME'),
        autoLoadModels: true,
        synchronize: true,
      }),
    }),
    EventosModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
