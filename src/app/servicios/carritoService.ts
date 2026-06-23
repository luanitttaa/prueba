import { Injectable } from "@angular/core";
import { Producto } from "../../models/producto";
import { Productos } from "./productos";

@Injectable({
  providedIn: "root",
})

export class carritoService {
  carrito:Producto[] = [];

  agregarProducto(id: number){
    const buscar=this.carrito.find(p => p.id === id);
    if (!buscar) {
      this.carrito.push();
    }
  };

  obtenerProducto(){
    return this.carrito;
  };

  aumentarCantidad(id: number){
    const buscado= this.carrito.find(p=> p.id === id);
    if (buscado){
      buscado.stock++;
    }
  };

  desminuirCantidad(id: number){
    const buscando= this.carrito.find(p=> p.id === id);
    if (buscando){
      buscando.stock--;
    }
  };

  eliminarProducto(id: number){
    const eliminar= this.carrito.filter(p=> p.id !== id);
  };
}
