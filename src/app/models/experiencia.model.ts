// src/app/models/experiencia.model.ts

/**
 * Interface para Experiencia Profesional
 * Debe coincidir con el modelo del backend
 */
export interface Experiencia {
  _id?: string;                // ID de MongoDB (opcional al crear)
  puesto: string;              // Puesto de trabajo
  empresa: string;             // Nombre de la empresa
  ubicacion: string;           // Ubicación (ciudad, país)
  fechaInicio: string;         // Fecha de inicio
  fechaFin: string;            // Fecha de fin o "Actualidad"
  descripcion: string[];       // Array de responsabilidades/logros
  actual: boolean;             // Si es el trabajo actual
  createdAt?: Date;            // Fecha de creación (automático)
  updatedAt?: Date;            // Fecha de actualización (automático)
}

/**
 * Interface para la respuesta de la API
 */
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  count?: number;
}