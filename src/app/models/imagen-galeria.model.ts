/**
 * Modelo para las imágenes de la galería
 */
export interface ImagenGaleria {
  id: number;
  titulo: string;
  descripcion: string;
  url: string;
  urlAntes?: string; // imagen antes del arreglo
  categoria: 'vestidos' | 'pantalones' | 'chaquetas' | 'camisas' | 'accesorios' | 'otros';
  fecha: Date;
}
