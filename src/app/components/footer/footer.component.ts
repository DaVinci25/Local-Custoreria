import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatButtonModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  nombreTaller = 'Costura Creativa';
  telefono = '+34 600 123 456';
  email = 'info@cosatuacreativa.com';
  direccion = 'Calle Principal 123, Ciudad, País';
  anioActual = new Date().getFullYear();
  horarios = {
    lunes: '09:00 - 17:00',
    martes: '09:00 - 17:00',
    miercoles: '09:00 - 17:00',
    jueves: '09:00 - 17:00',
    viernes: '09:00 - 17:00',
    sabado: '10:00 - 14:00',
    domingo: 'Cerrado'
  };

  redes = [
    { nombre: 'Instagram', icono: 'img_icons/instagram.svg', url: 'https://instagram.com' },
    { nombre: 'Facebook', icono: 'img_icons/facebook.svg', url: 'https://facebook.com' },
    { nombre: 'WhatsApp', icono: 'img_icons/whatsapp.svg', url: 'https://wa.me/34600123456' }
  ];

  abrirRed(url: string): void {
    window.open(url, '_blank');
  }

  abrirEmail(): void {
    window.location.href = `mailto:${this.email}`;
  }

  llamar(): void {
    window.location.href = `tel:${this.telefono}`;
  }
}
