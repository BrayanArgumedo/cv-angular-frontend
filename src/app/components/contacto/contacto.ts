// src/app/components/contacto/contacto.ts
import { Component } from '@angular/core';

/**
 * Componente de página de Contacto
 */
@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css',
})
export class Contacto {
  // Información de contacto
  contacto = {
    email: 'bargumedo0720@gmail.com',
    linkedin: 'https://linkedin.com/in/brayan-argumedo-730520377/',
    whatsapp: 'https://wa.me/573215839400',
    telefono: '+57 321 583 9400'
  };
}