/**
 * Modelo para los servicios ofrecidos por el taller
 */
export interface Servicio {
  id: number;
  nombre: string;
  descripcion: string;
  precioEstimado: number | null; // null si no desea mostrar precio
  tiempoEntrega: string; // ej: "3-5 días hábiles"
  categoria: 'arreglos' | 'costuras' | 'reparaciones' | 'confeccion';
  imagen?: string;
  detalles?: string;
}
