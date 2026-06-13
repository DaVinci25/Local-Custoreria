import { Routes } from '@angular/router';
import { InicioComponent } from './pages/inicio/inicio.component';
import { ServiciosComponent } from './pages/servicios/servicios.component';
import { GaleriaComponent } from './pages/galeria/galeria.component';
import { PresupuestoComponent } from './pages/presupuesto/presupuesto.component';
import { ReservasComponent } from './pages/reservas/reservas.component';
import { ContactoComponent } from './pages/contacto/contacto.component';

/**
 * Rutas principales de la aplicación
 * Configuradas con lazy loading para mejor rendimiento
 */
export const routes: Routes = [
  {
    path: '',
    component: InicioComponent,
    data: { title: 'Inicio - Costura Creativa' }
  },
  {
    path: 'servicios',
    component: ServiciosComponent,
    data: { title: 'Servicios - Costura Creativa' }
  },
  {
    path: 'galeria',
    component: GaleriaComponent,
    data: { title: 'Galería - Costura Creativa' }
  },
  {
    path: 'presupuesto',
    component: PresupuestoComponent,
    data: { title: 'Solicitar Presupuesto - Costura Creativa' }
  },
  {
    path: 'reservas',
    component: ReservasComponent,
    data: { title: 'Reservar Cita - Costura Creativa' }
  },
  {
    path: 'contacto',
    component: ContactoComponent,
    data: { title: 'Contacto - Costura Creativa' }
  },
  // Redireccionar rutas desconocidas al inicio
  {
    path: '**',
    redirectTo: ''
  }
];
