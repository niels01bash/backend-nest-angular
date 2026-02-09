import { Injectable } from "@nestjs/common";

@Injectable()
export class CategoriaService{

    listarCategorias(){
        return "hola";
    }

    // guardar categoria
    guardarCategoria(){
        let numero1:number = 4;
        let numero2:number = 5;

        const mensaje:String = "Este es un mensaje"; 

        const suma:number = numero1 + numero2;

        return `${mensaje} la suma es : ${suma}`;
    }
}