// src/app/components/admin/admin-dashboard/admin-dashboard.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ExperienciaService } from '../../../services/experiencia.service';
import { Experiencia } from '../../../models/experiencia.model';
import { ExperienciaForm } from '../experiencia-form/experiencia-form';

/**
 * Componente del Panel Administrativo
 * Permite gestionar las experiencias profesionales (CRUD)
 */
@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, ExperienciaForm],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})
export class AdminDashboard implements OnInit {
  experiencias: Experiencia[] = [];
  loading: boolean = true;
  error: string = '';
  successMessage: string = '';
  
  // Control del formulario
  mostrarFormulario: boolean = false;
  experienciaSeleccionada: Experiencia | null = null;
  modoEdicion: boolean = false;

  constructor(private experienciaService: ExperienciaService) {}

  ngOnInit(): void {
    this.cargarExperiencias();
  }

  /**
   * Carga todas las experiencias desde la API
   */
  cargarExperiencias(): void {
    this.loading = true;
    this.error = '';

    this.experienciaService.getAll().subscribe({
      next: (data) => {
        this.experiencias = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error al cargar las experiencias';
        this.loading = false;
        console.error('Error:', err);
      }
    });
  }

  /**
   * Abre el formulario para crear una nueva experiencia
   */
  nuevaExperiencia(): void {
    this.experienciaSeleccionada = null;
    this.modoEdicion = false;
    this.mostrarFormulario = true;
    this.limpiarMensajes();
  }

  /**
   * Abre el formulario para editar una experiencia existente
   */
  editarExperiencia(experiencia: Experiencia): void {
    this.experienciaSeleccionada = { ...experiencia };
    this.modoEdicion = true;
    this.mostrarFormulario = true;
    this.limpiarMensajes();
  }

  /**
   * Elimina una experiencia después de confirmación
   */
  eliminarExperiencia(id: string): void {
    if (!confirm('¿Estás seguro de que deseas eliminar esta experiencia?')) {
      return;
    }

    this.experienciaService.delete(id).subscribe({
      next: () => {
        this.mostrarMensajeExito('Experiencia eliminada correctamente');
        this.cargarExperiencias();
      },
      error: (err) => {
        this.error = 'Error al eliminar la experiencia';
        console.error('Error:', err);
      }
    });
  }

  /**
   * Maneja el evento cuando se guarda una experiencia (crear o editar)
   */
  onExperienciaGuardada(): void {
    this.mostrarFormulario = false;
    this.experienciaSeleccionada = null;
    this.mostrarMensajeExito(
      this.modoEdicion 
        ? 'Experiencia actualizada correctamente' 
        : 'Experiencia creada correctamente'
    );
    this.cargarExperiencias();
  }

  /**
   * Maneja el evento cuando se cancela el formulario
   */
  onFormularioCancelado(): void {
    this.mostrarFormulario = false;
    this.experienciaSeleccionada = null;
    this.limpiarMensajes();
  }

  /**
   * Muestra un mensaje de éxito temporal
   */
  private mostrarMensajeExito(mensaje: string): void {
    this.successMessage = mensaje;
    setTimeout(() => {
      this.successMessage = '';
    }, 3000);
  }

  /**
   * Limpia los mensajes de error y éxito
   */
  private limpiarMensajes(): void {
    this.error = '';
    this.successMessage = '';
  }
}