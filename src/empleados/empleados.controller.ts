import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { EmpleadosService } from './empleados.service';
import { CreateEmpleadoDto } from './dto/create-empleado.dto';
import { UpdateEmpleadoDto } from './dto/update-empleado.dto';

@Controller('empleados')
export class EmpleadosController {
  constructor(private readonly empleadosService: EmpleadosService) {}

  @Post()
  create(@Body() createEmpleadoDto: CreateEmpleadoDto) {
   return  `áqui se van a registrar los empleados `
  }

  @Get()
  findAll() {
     return "aqui se van a" +
    "consultar todos los empleados"
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return `aqui se va a consultar a los empleados por id: ${id}`
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateEmpleadoDto: UpdateEmpleadoDto) {
   return `aqui se va a actualizar a los empleados por id: ${id}`
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
   return `aqui se va a eliminar al empleado cuyo id es: ${id}`
  }
}
