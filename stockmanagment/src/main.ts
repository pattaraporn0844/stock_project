import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { generateSampleData } from './sample-data'

async function bootstrap() {
  // create samples
  await generateSampleData(); // Generate sample data

  // original do not delete this
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  await app.listen(8000);
}
bootstrap();
