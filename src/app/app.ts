// src/app/app.ts
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sidebar } from './components/sidebar/sidebar';

/**
 * Componente principal de la aplicación
 * Contiene la estructura base: Sidebar + Contenido dinámico
 */
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Sidebar],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  title = 'CV Brayan Argumedo';
}