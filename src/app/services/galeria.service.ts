import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ImagenGaleria } from '../models/imagen-galeria.model';

@Injectable({
  providedIn: 'root'
})
export class GaleriaService {
  
  // Datos estáticos de ejemplo (reemplazar con URLs reales de tus imágenes)
  private imagenes: ImagenGaleria[] = [
    {
      id: 1,
      titulo: 'Vestido de Fiesta Ajustado',
      descripcion: 'Hermoso vestido de fiesta ajustado a medida',
      url: 'https://images.unsplash.com/photo-1595777707802-221ded61a583?w=500&h=500&fit=crop',
      urlAntes: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500&h=500&fit=crop',
      categoria: 'vestidos',
      fecha: new Date('2024-01-15')
    },
    {
      id: 2,
      titulo: 'Pantalón Formal Entallado',
      descripcion: 'Pantalón de traje ajustado con terminación profesional',
      url: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&h=500&fit=crop',
      categoria: 'pantalones',
      fecha: new Date('2024-01-20')
    },
    {
      id: 3,
      titulo: 'Chaqueta Deportiva Ajuste',
      descripcion: 'Chaqueta deportiva con ajuste perfecto en cintura y espalda',
      url: 'https://images.unsplash.com/photo-1591047990852-eae9c8872c5f?w=500&h=500&fit=crop',
      categoria: 'chaquetas',
      fecha: new Date('2024-02-01')
    },
    {
      id: 4,
      titulo: 'Camisa Social Confeccionada',
      descripcion: 'Camisa blanca confeccionada a medida con acabado impecable',
      url: 'https://images.unsplash.com/photo-1621572163474-c3fc9d8cb5bb?w=500&h=500&fit=crop',
      categoria: 'camisas',
      fecha: new Date('2024-02-05')
    },
    {
      id: 5,
      titulo: 'Vestido Corto Elegante',
      descripcion: 'Vestido corto con dobladillo perfecto y terminaciones refinadas',
      url: 'https://images.unsplash.com/photo-1595588594936-2d0b3ecc3a00?w=500&h=500&fit=crop',
      categoria: 'vestidos',
      fecha: new Date('2024-02-10')
    },
    {
      id: 6,
      titulo: 'Pantalón Casual Arreglado',
      descripcion: 'Pantalón casual con dobladillo ajustado al largo perfecto',
      url: 'https://images.unsplash.com/photo-1506435773649-6f3db1b912fe?w=500&h=500&fit=crop',
      categoria: 'pantalones',
      fecha: new Date('2024-02-15')
    },
    {
      id: 7,
      titulo: 'Bolso Personalizado',
      descripcion: 'Bolso con reparación de cremallera y acabado profesional',
      url: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=500&fit=crop',
      categoria: 'accesorios',
      fecha: new Date('2024-02-20')
    },
    {
      id: 8,
      titulo: 'Vestido de Noche Confección',
      descripcion: 'Impresionante vestido de noche confeccionado totalmente a medida',
      url: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500&h=500&fit=crop',
      categoria: 'vestidos',
      fecha: new Date('2024-02-25')
    }
  ];

  constructor() {}

  /**
   * Obtiene todas las imágenes de la galería
   */
  obtenerImagenes(): Observable<ImagenGaleria[]> {
    return of(this.imagenes);
  }

  /**
   * Obtiene imágenes filtradas por categoría
   */
  obtenerImagenesPorCategoria(categoria: string): Observable<ImagenGaleria[]> {
    const filtradas = this.imagenes.filter(img => img.categoria === categoria);
    return of(filtradas);
  }

  /**
   * Obtiene todas las categorías únicas
   */
  obtenerCategorias(): Observable<string[]> {
    const categorias = [...new Set(this.imagenes.map(img => img.categoria))];
    return of(categorias);
  }

  /**
   * Obtiene una imagen específica por ID
   */
  obtenerImagen(id: number): Observable<ImagenGaleria | undefined> {
    const imagen = this.imagenes.find(img => img.id === id);
    return of(imagen);
  }
}
