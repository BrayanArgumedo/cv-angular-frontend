// src/app/components/admin/experiencia-form/experiencia-form.ts
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ExperienciaService } from '../../../services/experiencia.service';
import { Experiencia } from '../../../models/experiencia.model';

/**
 * Componente de formulario para crear/editar experiencias
 */
@Component({
  selector: 'app-experiencia-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './experiencia-form.html',
  styleUrl: './experiencia-form.css',
})
export class ExperienciaForm implements OnInit {
  @Input() experiencia: Experiencia | null = null;
  @Input() modoEdicion: boolean = false;
  @Output() experienciaGuardada = new EventEmitter<void>();
  @Output() cancelado = new EventEmitter<void>();

  // Modelo del formulario
  formData: Experiencia = {
    puesto: '',
    empresa: '',
    ubicacion: '',
    fechaInicio: '',
    fechaFin: '',
    descripcion: [''],
    actual: false
  };

  loading: boolean = false;
  error: string = '';

  constructor(private experienciaService: ExperienciaService) {}

  ngOnInit(): void {
    if (this.experiencia) {
      this.formData = { ...this.experiencia };
    }
  }

  /**
   * Agrega un nuevo campo de descripción
   */
  agregarDescripcion(): void {
    this.formData.descripcion.push('');
  }

  /**
   * Elimina un campo de descripción
   */
  eliminarDescripcion(index: number): void {
    if (this.formData.descripcion.length > 1) {
      this.formData.descripcion.splice(index, 1);
    }
  }

  /**
   * Maneja el cambio del checkbox "Trabajo Actual"
   */
  onActualChange(): void {
    if (this.formData.actual) {
      this.formData.fechaFin = 'Actualidad';
    }
  }

  /**
   * Valida el formulario
   */
  validarFormulario(): boolean {
    // Validar campos requeridos
    if (!this.formData.puesto || !this.formData.empresa || 
        !this.formData.ubicacion || !this.formData.fechaInicio || 
        !this.formData.fechaFin) {
      this.error = 'Todos los campos son obligatorios';
      return false;
    }

    // Validar que haya al menos una descripción no vacía
    const descripcionesValidas = this.formData.descripcion.filter(d => d.trim() !== '');
    if (descripcionesValidas.length === 0) {
      this.error = 'Debes agregar al menos una descripción';
      return false;
    }

    // Actualizar descripciones eliminando vacías
    this.formData.descripcion = descripcionesValidas;

    return true;
  }

  /**
   * Guarda la experiencia (crear o editar)
   */
  guardar(): void {
    this.error = '';

    if (!this.validarFormulario()) {
      return;
    }

    this.loading = true;

    if (this.modoEdicion && this.formData._id) {
      // Actualizar existente
      this.experienciaService.update(this.formData._id, this.formData).subscribe({
        next: () => {
          this.loading = false;
          this.experienciaGuardada.emit();
        },
        error: (err) => {
          this.error = 'Error al actualizar la experiencia';
          this.loading = false;
          console.error('Error:', err);
        }
      });
    } else {
      // Crear nueva
      this.experienciaService.create(this.formData).subscribe({
        next: () => {
          this.loading = false;
          this.experienciaGuardada.emit();
        },
        error: (err) => {
          this.error = 'Error al crear la experiencia';
          this.loading = false;
          console.error('Error:', err);
        }
      });
    }
  }

  /**
   * Cancela la edición/creación
   */
  cancelar(): void {
    this.cancelado.emit();
  }
}