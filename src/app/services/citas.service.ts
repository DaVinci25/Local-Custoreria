import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Cita } from '../models/cita.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CitasService {
  private apiUrl = `${environment.apiUrl}/citas`;
  private storageKey = 'citas_costura_creativa';

  // Horarios disponibles del taller
  private horariosDisponibles: string[] = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'
  ];

  // Datos en localStorage
  private citas: Cita[] = [];

  constructor(private http: HttpClient) {
    this.cargarCitasDelStorage();
  }

  /**
   * Obtiene todas las citas
   */
  obtenerCitas(): Observable<Cita[]> {
    // Para API real: return this.http.get<Cita[]>(this.apiUrl);
    return of(this.citas);
  }

  /**
   * Crea una nueva cita
   */
  crearCita(cita: Cita): Observable<Cita> {
    // Para API real: return this.http.post<Cita>(this.apiUrl, cita);
    cita.id = this.generarId();
    cita.estado = 'pendiente';
    cita.fechaCreacion = new Date();
    
    this.citas.push(cita);
    this.guardarCitasEnStorage();
    
    return of(cita);
  }

  /**
   * Obtiene horarios disponibles para una fecha específica
   */
  obtenerHorariosDisponibles(fecha: Date): Observable<string[]> {
    // En una aplicación real, consultaría la API para ver qué horas están disponibles
    return of(this.horariosDisponibles);
  }

  /**
   * Obtiene los horarios del taller
   */
  obtenerHorariosTaller(): Observable<{apertura: string, cierre: string}> {
    return of({
      apertura: '09:00',
      cierre: '17:00'
    });
  }

  /**
   * Actualiza el estado de una cita
   */
  actualizarEstadoCita(id: string, nuevoEstado: string): Observable<Cita | undefined> {
    const cita = this.citas.find(c => c.id === id);
    if (cita) {
      cita.estado = nuevoEstado as 'pendiente' | 'confirmada' | 'completada' | 'cancelada';
      this.guardarCitasEnStorage();
    }
    return of(cita);
  }

  /**
   * Obtiene las fechas donde hay citas
   */
  obtenerFechasConCitas(): Observable<Date[]> {
    const fechas = this.citas.map(c => new Date(c.fecha));
    return of(fechas);
  }

  // Métodos privados
  private cargarCitasDelStorage(): void {
    const citasJson = localStorage.getItem(this.storageKey);
    if (citasJson) {
      try {
        this.citas = JSON.parse(citasJson);
      } catch (error) {
        console.error('Error al cargar citas del storage:', error);
        this.citas = [];
      }
    }
  }

  private guardarCitasEnStorage(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.citas));
  }

  private generarId(): string {
    return `cita_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}
