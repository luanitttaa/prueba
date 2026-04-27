import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Menu } from './compartidos/menu/menu';
import { Piedepagina } from './compartidos/piedepagina/piedepagina';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Menu,Piedepagina], //agregamos para que sea vea la barra de menu en el inicio
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('tienda');
}
