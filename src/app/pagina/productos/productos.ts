import { Component } from '@angular/core';
import { describe } from 'node:test';
import { Producto } from '../../../models/producto';
import { carritoService } from '../../servicios/carritoService';

@Component({
  selector: 'app-productos',
  imports: [],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos {
  constructor ( private carritoService: carritoService){}
  /**Arreglo de productos basado en la interfaz producto */
  Productos:Producto[]=[
    { id: 1,
      nombre: "Mesa para TV",
      descripcion: "Rack de TV de 180 cm con estructura reforzada, puertas con cierre suave y pasacables integrado.Ideal para organizar equipos multimedia en el living.",
      precio:226200,
      stock:1,
      cantidad:0,
      imagen:"assets/rackdetv_gris.jpg",
      categoria:"living",
      disponibilidad: true
    },
    
    {
      id: 2,
      nombre: "Mesa ratona elevable",
      descripcion: "Mesa Ratona Elevable Con Guardado Oculto 90cm Living Blanco Madera Natural.",
      precio: 236900,
      stock:1,
      cantidad:0,
      imagen: "assets/mesaratona_elevable.jpg",
      categoria: "living",
      disponibilidad: true
    },

    {
      id: 3,
      nombre: "Mesa de comedor rectangular",
      descripcion: "Mesa de Comedor Rectangular Vidrio 140cm, para 4-6 Personas.",
      precio: 367700,
      stock:1,
      cantidad:0,
      imagen: "assets/mesacomedorvidrio.avif",
      categoria: "comedor",
      disponibilidad: true
    },
    
    {
      id: 4,
      nombre: "Mesa de comedor cuadrada",
      descripcion: "Mesa cuadrada estrella de comedor para 4 personas, de 100x100x78 en color negro con blanco.",
      precio: 247320,
      stock: 1,
      cantidad:0,
      imagen: "assets/mesacuadradacomedor_nyb.avif",
      categoria: "comedor",
      disponibilidad: true
    },

    {
     id: 5,
     nombre: "Cama box de 1 plaza",
     descripcion: "Cama Box 1 Plaza o 1 Plaza y Media, en color Natural y Blanco Reversible.",
     precio: 493400,
     stock: 1,
     cantidad:0,
     imagen: "assets/camabox1plaza.avif",
     categoria: "dormitorio",
     disponibilidad: true
    },

    {
      id: 6,
      nombre: "Cómoda Nova",
      descripcion: "Cómoda Nova de 160cm, 70cm, 40cm  de 6 cajones en nogal y gris.",
      precio: 411400,
      stock: 1,
      cantidad:0,
      imagen: "assets/comoda_novagris.avif",
      categoria: "dormitorio",
      disponibilidad: true
    }
  ]
  agregarProducto(p: Producto){
    this.carritoService.agregarProducto(p.id);
  }
}
