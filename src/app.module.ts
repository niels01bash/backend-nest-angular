import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CategoriaModule } from './categoria/categoria.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [CategoriaModule, AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
