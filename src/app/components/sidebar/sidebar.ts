// src/app/components/sidebar/sidebar.ts
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

/**
 * Componente Sidebar
 * Contiene la navegación y la información de contacto
 */
@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  // Información de contacto
  contactInfo = {
    email: 'bargumedo0720@gmail.com',
    telefono: '+57 321 583 9400',
    ubicacion: 'Cereté, Córdoba',
    linkedin: 'linkedin.com/in/brayan-argumedo-730520377',
    linkedinUrl: 'https://linkedin.com/in/brayan-argumedo-730520377',
    whatsapp: 'https://wa.me/573215839400'
  };

  // Rutas de navegación
  navLinks = [
    { path: '/', label: 'Inicio' },
    { path: '/experiencia', label: 'Experiencia' },
    { path: '/formacion', label: 'Formación' },
    { path: '/contacto', label: 'Contacto' },
    { path: '/admin', label: '🔧 Admin' }
  ];
}