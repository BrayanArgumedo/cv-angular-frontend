// src/app/services/experiencia.service.ts

import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Experiencia, ApiResponse } from '../models/experiencia.model';

/**
 * Servicio para gestionar las operaciones CRUD de experiencias profesionales
 * Consume la API REST del backend
 */
@Injectable({
  providedIn: 'root'
})
export class ExperienciaService {
  
  // URL base de la API (backend corriendo en puerto 3000)
  private apiUrl = 'http://localhost:3000/api/experiencias';

  // Headers HTTP
  private httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    })
  };

  constructor(private http: HttpClient) { }

  // ========================================
  // READ - Obtener todas las experiencias
  // ========================================
  /**
   * Obtiene todas las experiencias profesionales desde la API
   * @returns Observable con array de experiencias
   */
  getAll(): Observable<Experiencia[]> {
    return this.http.get<ApiResponse<Experiencia[]>>(this.apiUrl)
      .pipe(
        map(response => response.data || []),
        catchError(this.handleError)
      );
  }

  // ========================================
  // READ - Obtener una experiencia por ID
  // ========================================
  /**
   * Obtiene una experiencia específica por su ID
   * @param id - ID de la experiencia
   * @returns Observable con la experiencia
   */
  getById(id: string): Observable<Experiencia> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.get<ApiResponse<Experiencia>>(url)
      .pipe(
        map(response => response.data!),
        catchError(this.handleError)
      );
  }

  // ========================================
  // CREATE - Crear nueva experiencia
  // ========================================
  /**
   * Crea una nueva experiencia profesional
   * @param experiencia - Datos de la experiencia
   * @returns Observable con la experiencia creada
   */
  create(experiencia: Experiencia): Observable<Experiencia> {
    return this.http.post<ApiResponse<Experiencia>>(
      this.apiUrl, 
      experiencia, 
      this.httpOptions
    ).pipe(
      map(response => response.data!),
      catchError(this.handleError)
    );
  }

  // ========================================
  // UPDATE - Actualizar experiencia
  // ========================================
  /**
   * Actualiza una experiencia existente
   * @param id - ID de la experiencia
   * @param experiencia - Datos actualizados
   * @returns Observable con la experiencia actualizada
   */
  update(id: string, experiencia: Partial<Experiencia>): Observable<Experiencia> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.put<ApiResponse<Experiencia>>(
      url, 
      experiencia, 
      this.httpOptions
    ).pipe(
      map(response => response.data!),
      catchError(this.handleError)
    );
  }

  // ========================================
  // DELETE - Eliminar experiencia
  // ========================================
  /**
   * Elimina una experiencia
   * @param id - ID de la experiencia a eliminar
   * @returns Observable con la respuesta
   */
  delete(id: string): Observable<any> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.delete<ApiResponse<Experiencia>>(url)
      .pipe(
        catchError(this.handleError)
      );
  }

  // ========================================
  // Manejo de errores
  // ========================================
  /**
   * Maneja errores de las peticiones HTTP
   * @param error - Error capturado
   * @returns Observable con el error
   */
  private handleError(error: any) {
    let errorMessage = 'Ocurrió un error desconocido';
    
    if (error.error instanceof ErrorEvent) {
      // Error del lado del cliente
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Error del lado del servidor
      errorMessage = `Código: ${error.status}\nMensaje: ${error.error?.message || error.message}`;
    }
    
    console.error('Error en ExperienciaService:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}