import { Controller, Get, Post, Patch, Delete  } from '@nestjs/common';


@Controller()
export class AppController {
  constructor() {

  }
// EndPoint:
//un metodo de una clase 
//que recibe una request
//y puede enviar una response 
  @Get()
  getMensaje(): string {
    return "aqui se van a consultar datos";
  }
  //despues de los dos puntos 
   // va el ipo de dato de retorno 
   // lo que va a devolver la funcion con el return 
   @Post ()
   crear(): string {
      return "Aqui se van a registrar datos"
   }
   @Patch()
   actualizar() : string {
    return "Aqui se va a modificar datos"
   }

   @Delete()
   borrar() : string {
    return "Aqui se van a eliminar datos"
   }
}
