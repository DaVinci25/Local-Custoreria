/**
 * Modelo para las citas/reservas del taller
 */
export interface Cita {
  id: string;
  nombre: string;
  email: string;
  telefono: string;
  fecha: Date;
  hora: string; // formato HH:mm
  tipoServicio: string;
  descripcion: string;
  estado: 'pendiente' | 'confirmada' | 'completada' | 'cancelada';
  fechaCreacion: Date;
}
