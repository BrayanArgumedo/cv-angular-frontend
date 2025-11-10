// src/app/components/formacion/formacion.ts
import { Component } from '@angular/core';

/**
 * Componente de página de Formación Académica
 */
@Component({
  selector: 'app-formacion',
  standalone: true,
  imports: [],
  templateUrl: './formacion.html',
  styleUrl: './formacion.css',
})
export class Formacion {
  // Formación académica
  educacion = [
    {
      titulo: 'Ingeniería de Software',
      institucion: 'Universidad de Cartagena',
      ubicacion: 'Cartagena, Colombia',
      periodo: '2020 - 2025',
      descripcion: 'Proyecto de grado enfocado en el desarrollo de soluciones de software escalables utilizando metodologías ágiles y tecnologías modernas.'
    },
    {
      titulo: 'Curso de Desarrollo Web Full Stack',
      institucion: 'Platzi / Coderhouse',
      ubicacion: '',
      periodo: '2024',
      descripcion: 'Certificación intensiva cubriendo tecnologías frontend como Angular y backend con Node.js, incluyendo gestión de bases de datos y despliegue de aplicaciones.'
    }
  ];
}