import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { GaleriaService } from '../../services/galeria.service';
import { ImagenGaleria } from '../../models/imagen-galeria.model';

@Component({
  selector: 'app-galeria',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule],
  templateUrl: './galeria.component.html',
  styleUrls: ['./galeria.component.css']
})
export class GaleriaComponent implements OnInit {
  imagenes: ImagenGaleria[] = [];
  imagenesFiltradas: ImagenGaleria[] = [];
  categorias: string[] = [];
  categoriaSeleccionada: string = 'todos';
  imagenSeleccionada: ImagenGaleria | null = null;

  constructor(private galeriaService: GaleriaService) {}

  ngOnInit(): void {
    this.cargarCategorias();
    this.cargarImagenes();
  }

  private cargarCategorias(): void {
    this.galeriaService.obtenerCategorias().subscribe(categorias => {
      this.categorias = ['todos', ...categorias];
    });
  }

  private cargarImagenes(): void {
    this.galeriaService.obtenerImagenes().subscribe(imagenes => {
      this.imagenes = imagenes;
      this.filtrarImagenes();
    });
  }

  filtrarImagenes(categoria?: string): void {
    if (categoria) {
      this.categoriaSeleccionada = categoria;
    }

    if (this.categoriaSeleccionada === 'todos') {
      this.imagenesFiltradas = this.imagenes;
    } else {
      this.imagenesFiltradas = this.imagenes.filter(
        img => img.categoria === this.categoriaSeleccionada
      );
    }
  }

  abrirLightbox(imagen: ImagenGaleria): void {
    this.imagenSeleccionada = imagen;
  }

  cerrarLightbox(): void {
    this.imagenSeleccionada = null;
  }

  siguienteImagen(): void {
    if (this.imagenSeleccionada) {
      const index = this.imagenesFiltradas.indexOf(this.imagenSeleccionada);
      if (index < this.imagenesFiltradas.length - 1) {
        this.imagenSeleccionada = this.imagenesFiltradas[index + 1];
      }
    }
  }

  imagenAnterior(): void {
    if (this.imagenSeleccionada) {
      const index = this.imagenesFiltradas.indexOf(this.imagenSeleccionada);
      if (index > 0) {
        this.imagenSeleccionada = this.imagenesFiltradas[index - 1];
      }
    }
  }

  getNombreCategoria(categoria: string): string {
    const nombres: { [key: string]: string } = {
      'todos': 'Todos',
      'vestidos': 'Vestidos',
      'pantalones': 'Pantalones',
      'chaquetas': 'Chaquetas',
      'camisas': 'Camisas',
      'accesorios': 'Accesorios',
      'otros': 'Otros'
    };
    return nombres[categoria] || categoria;
  }
}
