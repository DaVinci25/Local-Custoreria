import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { PresupuestosService } from '../../services/presupuestos.service';
import { Presupuesto } from '../../models/presupuesto.model';

@Component({
  selector: 'app-presupuesto',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatCardModule,
    MatIconModule,
    MatSnackBarModule
  ],
  templateUrl: './presupuesto.component.html',
  styleUrls: ['./presupuesto.component.css']
})
export class PresupuestoComponent implements OnInit {
  form!: FormGroup;
  cargando = false;
  enviado = false;
  fotoSeleccionada: File | null = null;

  tiposPrendas = [
    'Vestido',
    'Pantalón',
    'Falda',
    'Camisa',
    'Chaqueta',
    'Abrigo',
    'Otro'
  ];

  constructor(
    private fb: FormBuilder,
    private presupuestosService: PresupuestosService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.inicializarFormulario();
  }

  private inicializarFormulario(): void {
    this.form = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      telefono: ['', [Validators.required, Validators.pattern(/^\+?[\d\s()-]{9,}$/)]],
      tipoPrenda: ['', Validators.required],
      descripcionArreglo: ['', [Validators.required, Validators.minLength(10)]],
      aceptoTerminos: [false, Validators.requiredTrue]
    });
  }

  onFotoSeleccionada(event: any): void {
    const file = event.target.files?.[0];
    if (file) {
      this.fotoSeleccionada = file;
    }
  }

  enviarPresupuesto(): void {
    if (this.form.invalid) {
      this.snackBar.open('Por favor, completa todos los campos correctamente', 'Cerrar', {
        duration: 5000,
        panelClass: ['error-snackbar']
      });
      return;
    }

    this.cargando = true;

    const presupuesto: Presupuesto = {
      id: '',
      nombre: this.form.get('nombre')?.value,
      email: this.form.get('email')?.value,
      telefono: this.form.get('telefono')?.value,
      tipoPrenda: this.form.get('tipoPrenda')?.value,
      descripcionArreglo: this.form.get('descripcionArreglo')?.value,
      foto: this.fotoSeleccionada || undefined,
      estado: 'pendiente',
      fechaCreacion: new Date()
    };

    this.presupuestosService.crearPresupuesto(presupuesto).subscribe(
      (resultado) => {
        this.cargando = false;
        this.enviado = true;

        this.snackBar.open(
          '✓ Presupuesto enviado exitosamente. Nos pondremos en contacto pronto.',
          'Cerrar',
          {
            duration: 5000,
            panelClass: ['success-snackbar']
          }
        );

        // Resetear formulario después de 2 segundos
        setTimeout(() => {
          this.form.reset();
          this.fotoSeleccionada = null;
          this.enviado = false;
        }, 2000);
      },
      (error) => {
        this.cargando = false;
        this.snackBar.open(
          'Error al enviar el presupuesto. Intenta de nuevo.',
          'Cerrar',
          {
            duration: 5000,
            panelClass: ['error-snackbar']
          }
        );
      }
    );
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
    if (field.hasError('pattern')) return `${fieldName} tiene un formato inválido`;

    return 'Campo inválido';
  }
}
