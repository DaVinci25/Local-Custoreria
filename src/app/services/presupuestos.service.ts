import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Presupuesto } from '../models/presupuesto.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PresupuestosService {
  private apiUrl = `${environment.apiUrl}/presupuestos`;
  private storageKey = 'presupuestos_costura_creativa';
  private presupuestos: Presupuesto[] = [];

  constructor(private http: HttpClient) {
    this.cargarPresupuestosDelStorage();
  }

  /**
   * Obtiene todos los presupuestos
   */
  obtenerPresupuestos(): Observable<Presupuesto[]> {
    // Para API real: return this.http.get<Presupuesto[]>(this.apiUrl);
    return of(this.presupuestos);
  }

  /**
   * Crea un nuevo presupuesto
   */
  crearPresupuesto(presupuesto: Presupuesto): Observable<Presupuesto> {
    // Para API real: return this.http.post<Presupuesto>(this.apiUrl, presupuesto);
    
    presupuesto.id = this.generarId();
    presupuesto.estado = 'pendiente';
    presupuesto.fechaCreacion = new Date();
    
    // Simular envío de email a través de JSONPlaceholder o tu servicio
    this.enviarPresupuestoAlEmail(presupuesto);
    
    this.presupuestos.push(presupuesto);
    this.guardarPresupuestosEnStorage();
    
    return of(presupuesto);
  }

  /**
   * Obtiene un presupuesto específico por ID
   */
  obtenerPresupuesto(id: string): Observable<Presupuesto | undefined> {
    const presupuesto = this.presupuestos.find(p => p.id === id);
    return of(presupuesto);
  }

  /**
   * Actualiza un presupuesto existente
   */
  actualizarPresupuesto(presupuesto: Presupuesto): Observable<Presupuesto> {
    const index = this.presupuestos.findIndex(p => p.id === presupuesto.id);
    if (index !== -1) {
      this.presupuestos[index] = presupuesto;
      this.guardarPresupuestosEnStorage();
    }
    return of(presupuesto);
  }

  /**
   * Simula el envío de email
   */
  private enviarPresupuestoAlEmail(presupuesto: Presupuesto): void {
    // Aquí podrías hacer un POST a tu backend o a JSONPlaceholder para simular
    // const datos = {
    //   destinatario: presupuesto.email,
    //   asunto: 'Solicitud de Presupuesto - Costura Creativa',
    //   cuerpo: this.generarCuerpoEmail(presupuesto)
    // };
    // this.http.post('https://jsonplaceholder.typicode.com/posts', datos).subscribe(...);
    
    console.log('📧 Email enviado a:', presupuesto.email);
    console.log('Presupuesto:', presupuesto);
  }

  // Métodos privados
  private cargarPresupuestosDelStorage(): void {
    const presupuestosJson = localStorage.getItem(this.storageKey);
    if (presupuestosJson) {
      try {
        this.presupuestos = JSON.parse(presupuestosJson);
      } catch (error) {
        console.error('Error al cargar presupuestos del storage:', error);
        this.presupuestos = [];
      }
    }
  }

  private guardarPresupuestosEnStorage(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.presupuestos));
  }

  private generarId(): string {
    return `presupuesto_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}
