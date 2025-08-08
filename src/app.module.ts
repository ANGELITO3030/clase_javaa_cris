import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { CarsModule } from './cars/cars.module';
import { EmpleadosModule } from './empleados/empleados.module';
import { ClientesModule } from './clientes/clientes.module';

@Module({
  imports: [CarsModule, EmpleadosModule, ClientesModule],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}
