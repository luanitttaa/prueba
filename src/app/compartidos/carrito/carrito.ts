import { Component, OnInit } from '@angular/core';
import { Producto } from '../../../models/producto';
import { carritoService } from '../../servicios/carritoService';


@Component({
  selector: 'app-carrito',
  imports: [],
  templateUrl: './carrito.html',
  styleUrl: './carrito.css',
})
export class Carrito implements OnInit{
  ProductosEnCarrito: Producto [] = []

  constructor ( private carritoService:carritoService){}

  ngOnInit(){
    this.ProductosEnCarrito=this.carritoService.obtenerProducto();
  }

  agregarProducto(p: Producto){
    this.ProductosEnCarrito.push(p);
  }
  
 
}
