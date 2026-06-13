import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatSnackBarModule
  ],
  templateUrl: './contacto.component.html',
  styleUrls: ['./contacto.component.css']
})
export class ContactoComponent {
  form!: FormGroup;
  cargando = false;

  // Información del taller
  telefono = '+34 600 123 456';
  email = 'info@costuraCreativa.com';
  direccion = 'Calle Principal 123, Ciudad, País';
  whatsapp = '34600123456';

  horarios = {
    lunes: '09:00 - 17:00',
    martes: '09:00 - 17:00',
    miercoles: '09:00 - 17:00',
    jueves: '09:00 - 17:00',
    viernes: '09:00 - 17:00',
    sabado: '10:00 - 14:00',
    domingo: 'Cerrado'
  };

  constructor(
    private fb: FormBuilder,
    private snackBar: MatSnackBar
  ) {
    this.inicializarFormulario();
  }

  private inicializarFormulario(): void {
    this.form = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      asunto: ['', [Validators.required, Validators.minLength(5)]],
      mensaje: ['', [Validators.required, Validators.minLength(20)]]
    });
  }

  enviarMensaje(): void {
    if (this.form.invalid) {
      this.snackBar.open('Por favor, completa todos los campos correctamente', 'Cerrar', {
        duration: 5000,
        panelClass: ['error-snackbar']
      });
      return;
    }

    this.cargando = true;

    // Simular envío
    setTimeout(() => {
      this.cargando = false;
      this.snackBar.open(
        '✓ Mensaje enviado exitosamente. Te responderemos pronto.',
        'Cerrar',
        {
          duration: 5000,
          panelClass: ['success-snackbar']
        }
      );
      this.form.reset();
    }, 1500);
  }

  abrirWhatsApp(): void {
    const mensaje = encodeURIComponent('Hola, me gustaría consultarles sobre sus servicios.');
    window.open(`https://wa.me/${this.whatsapp}?text=${mensaje}`, '_blank');
  }

  abrirEmail(): void {
    window.location.href = `mailto:${this.email}`;
  }

  llamar(): void {
    window.location.href = `tel:${this.telefono}`;
  }

  getErrorMessage(fieldName: string): string {
    const field = this.form.get(fieldName);
    if (!field?.errors) return '';

    if (field.hasError('required')) return `${fieldName} es requerido`;
    if (field.hasError('minlength')) {
      const minLength = field.getError('minlength').requiredLength;
      return `${fieldName} debe tener mínimo ${minLength} caracteres`;
    }
    if (field.hasError('email')) return 'Email inválido';

    return 'Campo inválido';
  }
}
