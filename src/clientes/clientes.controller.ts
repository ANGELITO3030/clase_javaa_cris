import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ClientesService } from './clientes.service';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';

@Controller('clientes')
export class ClientesController {
  constructor(private readonly clientesService: ClientesService) {}

  @Post()
  create(@Body() createClienteDto: CreateClienteDto) {
 return  `áqui se van a registrar los clientes `
  }

  @Get()
  findAll() {
    return "aqui se van a" +
    "consultar todos los clientes"
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
     return `aqui se va a consultar a los clientes por id: ${id}`
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateClienteDto: UpdateClienteDto) {
return `aqui se va a actualizar a los clientes por id: ${id}`
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return `aqui se va a eliminar al cliente cuyo id es: ${id}`
  }
}
