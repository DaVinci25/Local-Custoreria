import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-whatsapp-button',
  standalone: true,
  imports: [MatIconModule, MatButtonModule],
  templateUrl: './whatsapp-button.component.html',
  styleUrls: ['./whatsapp-button.component.css']
})
export class WhatsappButtonComponent {
  numeroTaller = '34600123456'; // Cambiar por el número real del taller
  mensajeDefault = 'Hola, me gustaría solicitar información sobre sus servicios.';

  abrirWhatsApp(): void {
    const mensaje = encodeURIComponent(this.mensajeDefault);
    const url = `https://wa.me/${this.numeroTaller}?text=${mensaje}`;
    window.open(url, '_blank');
  }
}
