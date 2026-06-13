/**
 * Modelo para las solicitudes de presupuesto
 */
export interface Presupuesto {
  id: string;
  nombre: string;
  email: string;
  telefono: string;
  tipoPrenda: string;
  descripcionArreglo: string;
  foto?: File;
  fotoUrl?: string;
  estado: 'pendiente' | 'respondido' | 'cancelado';
  fechaCreacion: Date;
  respuesta?: string;
}
