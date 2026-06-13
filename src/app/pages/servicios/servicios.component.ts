import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';
import { ServiciosService } from '../../services/servicios.service';
import { Servicio } from '../../models/servicio.model';

@Component({
  selector: 'app-servicios',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatButtonModule, MatTabsModule],
  templateUrl: './servicios.component.html',
  styleUrls: ['./servicios.component.css']
})
export class ServiciosComponent implements OnInit {
  servicios: Servicio[] = [];
  serviciosFiltrados: Servicio[] = [];
  categoriaSeleccionada: string = 'todos';
  categorias = ['todos', 'arreglos', 'costuras', 'reparaciones', 'confeccion'];

  constructor(private serviciosService: ServiciosService) {}

  ngOnInit(): void {
    this.cargarServicios();
  }

  private cargarServicios(): void {
    this.serviciosService.obtenerServicios().subscribe(servicios => {
      this.servicios = servicios;
      this.filtrarServicios();
    });
  }

  filtrarServicios(categoria?: string): void {
    if (categoria) {
      this.categoriaSeleccionada = categoria;
    }

    if (this.categoriaSeleccionada === 'todos') {
      this.serviciosFiltrados = this.servicios;
    } else {
      this.serviciosFiltrados = this.servicios.filter(
        s => s.categoria === this.categoriaSeleccionada
      );
    }
  }

  getNombreCategoria(categoria: string): string {
    const nombres: { [key: string]: string } = {
      'todos': 'Todos',
      'arreglos': 'Arreglos',
      'costuras': 'Costuras',
      'reparaciones': 'Reparaciones',
      'confeccion': 'Confección'
    };
    return nombres[categoria] || categoria;
  }
}
