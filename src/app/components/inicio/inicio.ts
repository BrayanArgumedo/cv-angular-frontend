// src/app/components/inicio/inicio.ts
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/**
 * Componente de página de Inicio
 * Muestra el perfil profesional y resumen del CV
 */
@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio {
  // Información del perfil
  nombre = 'Brayan Eduardo Argumedo Ceballos';
  titulo = 'Ingeniero de Software';
  
  perfilProfesional = `Ingeniero de Software enfocado en el diseño y desarrollo de soluciones web
    eficientes y escalables. Apasionado por la tecnología y las buenas prácticas, con
    especial interés en el desarrollo frontend y la aplicación de metodologías ágiles 
    para entregar productos de alta calidad. Actualmente en busca de oportunidades 
    desafiantes que me permitan aportar mis habilidades técnicas y seguir creciendo 
    profesionalmente.`;
}