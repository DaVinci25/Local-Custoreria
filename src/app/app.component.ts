import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { WhatsappButtonComponent } from './components/whatsapp-button/whatsapp-button.component';

/**
 * Componente raíz de la aplicación
 * Estructura principal con navbar, contenido dinámico y footer
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    NavbarComponent,
    FooterComponent,
    WhatsappButtonComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'Costura Creativa';

  ngOnInit(): void {
    // Aquí puedes agregar lógica inicial si es necesaria
    console.log('🧵 Bienvenido a', this.title);
  }
}
