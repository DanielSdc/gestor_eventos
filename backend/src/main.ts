import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe} from '@nestjs/common'

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  /* habilito el CORS para que el backend y frontend puedan interactuar sin problemas */
  app.enableCors();
  
  app.useGlobalPipes(new ValidationPipe());

  const port = Number(process.env.PORT);
  await app.listen(port); //puerto
}
bootstrap();
