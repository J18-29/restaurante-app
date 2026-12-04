import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { ClienteModule } from './modules/clientes/cliente.module';

@Module({
  imports: [PrismaModule, ClienteModule],
})
export class AppModule {}