import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { ServiciosService } from '../../services/servicios.service';
import { GaleriaService } from '../../services/galeria.service';
import { Servicio } from '../../models/servicio.model';
import { ImagenGaleria } from '../../models/imagen-galeria.model';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, RouterLink, MatButtonModule, MatCardModule, MatIconModule],
  templateUrl: './inicio.component.html',
  styleUrls: ['./inicio.component.css']
})
export class InicioComponent implements OnInit {
  serviciosDestacados: Servicio[] = [];
  imagenesRecientes: ImagenGaleria[] = [];
  nombreTaller = 'Costura Creativa';

  constructor(
    private serviciosService: ServiciosService,
    private galeriaService: GaleriaService
  ) {}

  ngOnInit(): void {
    this.cargarServicios();
    this.cargarImagenes();
  }

  private cargarServicios(): void {
    this.serviciosService.obtenerServicios().subscribe(servicios => {
      // Mostrar solo los primeros 4 servicios destacados
      this.serviciosDestacados = servicios.slice(0, 4);
    });
  }

  private cargarImagenes(): void {
    this.galeriaService.obtenerImagenes().subscribe(imagenes => {
      // Mostrar solo las últimas 3 imágenes
      this.imagenesRecientes = imagenes.slice(-3).reverse();
    });
  }
}
