// src/app/components/experiencia/experiencia.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ExperienciaService } from '../../services/experiencia.service';
import { Experiencia } from '../../models/experiencia.model';

/**
 * Componente de página de Experiencia Laboral
 * Consume la API para mostrar experiencias dinámicamente
 */
@Component({
  selector: 'app-experiencia',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './experiencia.html',
  styleUrl: './experiencia.css',
})
export class ExperienciaComponent implements OnInit {
  experiencias: Experiencia[] = [];
  loading: boolean = true;
  error: string = '';

  constructor(private experienciaService: ExperienciaService) {}

  ngOnInit(): void {
    this.cargarExperiencias();
  }

  /**
   * Carga las experiencias desde la API
   */
  cargarExperiencias(): void {
    this.loading = true;
    this.error = '';

    this.experienciaService.getAll().subscribe({
      next: (data) => {
        this.experiencias = data;
        this.loading = false;
        console.log('✅ Experiencias cargadas:', data);
      },
      error: (err) => {
        this.error = 'Error al cargar las experiencias. Verifica que el backend esté corriendo.';
        this.loading = false;
        console.error('❌ Error al cargar experiencias:', err);
      }
    });
  }
}