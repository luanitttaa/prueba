import { Routes } from '@angular/router';
import { Inicio } from './pagina/inicio/inicio';
import { Registro } from './auth/registro/registro';
import { Carrito } from './compartidos/carrito/carrito';
import { Contacto } from './pagina/contacto/contacto';
import { Ofertas } from './pagina/ofertas/ofertas';
import { Favoritos } from './compartidos/favoritos/favoritos';
import { Productos } from './pagina/productos/productos';
import { Inicosesion } from './auth/inicosesion/inicosesion';

export const routes: Routes = [
    //creando el acceso a las rutas
    { path: '', redirectTo: 'inicio', pathMatch: 'full'},

    { path: 'inicio', component: Inicio},
    { path: 'iniciosesion', component: Inicosesion},
    { path: 'registro', component: Registro},
    { path: 'carrito', component: Carrito},
    { path: 'contacto', component: Contacto},
    { path: 'ofertas', component: Ofertas},
    { path: 'favoritos', component: Favoritos},
    { path: 'productos', component: Productos},

    { path: '**', redirectTo: 'inicio'},
];
