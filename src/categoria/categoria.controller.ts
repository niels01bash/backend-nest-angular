import { Controller, Get, Post } from "@nestjs/common";
import { CategoriaService } from "./categoria.service";

@Controller("categoria")   // http://localhost:3000/categoria
export class CategoriaController{

    constructor(private categorigServicio: CategoriaService){

    }

    // decoradores  @Get("")  @Post  @Put @Delete
    @Get("listar") // http://localhost:3000/categoria/listar
    funListar(){
        return this.categorigServicio.listarCategorias();
    }

    //http://localhost:3000/categoria/guardar-categoria
    @Post("guardar-categoria")
    funGuardarCategoria(){
        return this.categorigServicio.guardarCategoria();
    }

    // pool = POSTGRES 
    // select * from categoria
    // update categoria
    // set uasuario  = usuarioA
    // delete from  tabla where id?=1
    

}