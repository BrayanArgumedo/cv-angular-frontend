// src/app/app.routes.ts

import { Routes } from '@angular/router';
import { Inicio } from './components/inicio/inicio';
import { ExperienciaComponent } from './components/experiencia/experiencia';
import { Formacion } from './components/formacion/formacion';
import { Contacto } from './components/contacto/contacto';
import { AdminDashboard } from './components/admin/admin-dashboard/admin-dashboard';

/**
 * Configuración de rutas de la aplicación
 */
export const routes: Routes = [
  {
    path: '',
    component: Inicio,
    title: 'Inicio - Brayan Argumedo'
  },
  {
    path: 'experiencia',
    component: ExperienciaComponent,
    title: 'Experiencia - Brayan Argumedo'
  },
  {
    path: 'formacion',
    component: Formacion,
    title: 'Formación - Brayan Argumedo'
  },
  {
    path: 'contacto',
    component: Contacto,
    title: 'Contacto - Brayan Argumedo'
  },
  {
    path: 'admin',
    component: AdminDashboard,
    title: 'Admin - Panel de Control'
  },
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full'
  }
];