import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Servicio } from '../models/servicio.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ServiciosService {
  private apiUrl = `${environment.apiUrl}/servicios`;

  // Datos estáticos de ejemplo
  private servicios: Servicio[] = [
    {
      id: 1,
      nombre: 'Arreglo de Dobladillos',
      descripcion: 'Ajuste profesional de dobladillos en pantalones, faldas y vestidos.',
      precioEstimado: 25,
      tiempoEntrega: '3-5 días hábiles',
      categoria: 'arreglos',
      detalles: 'Incluye medición, confección y acabado profesional.'
    },
    {
      id: 2,
      nombre: 'Entallar Prendas',
      descripcion: 'Ajuste de cintura, cadera y costados para una prenda perfecta.',
      precioEstimado: 35,
      tiempoEntrega: '5-7 días hábiles',
      categoria: 'arreglos',
      detalles: 'Servicio personalizado con múltiples pruebas.'
    },
    {
      id: 3,
      nombre: 'Cambio de Cremalleras',
      descripcion: 'Reemplazo de cremalleras rotas o gastadas en chaquetas, pantalones y bolsos.',
      precioEstimado: 20,
      tiempoEntrega: '2-3 días hábiles',
      categoria: 'reparaciones',
      detalles: 'Cremalleras de calidad y acabado resistente.'
    },
    {
      id: 4,
      nombre: 'Confección de Vestidos a Medida',
      descripcion: 'Diseño y confección de vestidos personalizados según tus medidas y especificaciones.',
      precioEstimado: 150,
      tiempoEntrega: '15-20 días hábiles',
      categoria: 'confeccion',
      detalles: 'Incluye consulta de diseño, tela y múltiples pruebas.'
    },
    {
      id: 5,
      nombre: 'Confección de Pantalones',
      descripcion: 'Pantalones hechos a tu medida con corte y talle personalizados.',
      precioEstimado: 80,
      tiempoEntrega: '10-15 días hábiles',
      categoria: 'confeccion',
      detalles: 'Elección de tela y ajuste perfecto.'
    },
    {
      id: 6,
      nombre: 'Colocación de Botones y Remaches',
      descripcion: 'Reemplazo de botones faltantes o rotos, colocación de remaches.',
      precioEstimado: 5,
      tiempoEntrega: '1 día hábil',
      categoria: 'reparaciones',
      detalles: 'Trabajo rápido y de precisión.'
    },
    {
      id: 7,
      nombre: 'Reparación de Costuras Rotas',
      descripcion: 'Reparación de costuras dañadas o rotas en cualquier tipo de prenda.',
      precioEstimado: 15,
      tiempoEntrega: '1-2 días hábiles',
      categoria: 'reparaciones',
      detalles: 'Acabado invisible o a máquina según la prenda.'
    },
    {
      id: 8,
      nombre: 'Ajuste de Largo de Mangas',
      descripcion: 'Acortamiento o alargamiento de mangas en camisas y chaquetas.',
      precioEstimado: 20,
      tiempoEntrega: '3-5 días hábiles',
      categoria: 'arreglos',
      detalles: 'Preservación del acabado original.'
    }
  ];

  constructor(private http: HttpClient) {}

  /**
   * Obtiene todos los servicios
   * Comentario: Reemplazar con http.get() cuando se conecte a API real
   */
  obtenerServicios(): Observable<Servicio[]> {
    // Para API real: return this.http.get<Servicio[]>(this.apiUrl);
    return of(this.servicios);
  }

  /**
   * Obtiene un servicio específico por ID
   */
  obtenerServicio(id: number): Observable<Servicio | undefined> {
    // Para API real: return this.http.get<Servicio>(`${this.apiUrl}/${id}`);
    const servicio = this.servicios.find(s => s.id === id);
    return of(servicio);
  }

  /**
   * Obtiene servicios filtrados por categoría
   */
  obtenerServiciosPorCategoria(categoria: string): Observable<Servicio[]> {
    const filtrados = this.servicios.filter(s => s.categoria === categoria);
    return of(filtrados);
  }
}
