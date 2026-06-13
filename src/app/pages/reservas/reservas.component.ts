import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { CitasService } from '../../services/citas.service';
import { ServiciosService } from '../../services/servicios.service';
import { Cita } from '../../models/cita.model';
import { Servicio } from '../../models/servicio.model';

@Component({
  selector: 'app-reservas',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSelectModule,
    MatCardModule,
    MatIconModule,
    MatSnackBarModule,
    MatCheckboxModule
  ],
  templateUrl: './reservas.component.html',
  styleUrls: ['./reservas.component.css']
})
export class ReservasComponent implements OnInit {
  form!: FormGroup;
  cargando = false;
  enviado = false;
  horarios: string[] = [];
  servicios: Servicio[] = [];
  minDate: Date;
  fechaMinima: Date;

  constructor(
    private fb: FormBuilder,
    private citasService: CitasService,
    private serviciosService: ServiciosService,
    private snackBar: MatSnackBar
  ) {
    this.minDate = new Date();
    this.minDate.setDate(this.minDate.getDate() + 1); // Mínimo mañana
    this.fechaMinima = new Date(this.minDate);
  }

  ngOnInit(): void {
    this.inicializarFormulario();
    this.cargarServicios();
    this.cargarHorarios();
  }

  private inicializarFormulario(): void {
    this.form = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      telefono: ['', [Validators.required, Validators.pattern(/^\+?[\d\s()-]{9,}$/)]],
      tipoServicio: ['', Validators.required],
      fecha: ['', Validators.required],
      hora: ['', Validators.required],
      descripcion: ['', [Validators.required, Validators.minLength(10)]],
      aceptoTerminos: [false, Validators.requiredTrue]
    });
  }

  private cargarServicios(): void {
    this.serviciosService.obtenerServicios().subscribe(servicios => {
      this.servicios = servicios;
    });
  }

  private cargarHorarios(): void {
    this.citasService.obtenerHorariosDisponibles(new Date()).subscribe(horarios => {
      this.horarios = horarios;
    });
  }

  reservarCita(): void {
    if (this.form.invalid) {
      this.snackBar.open('Por favor, completa todos los campos correctamente', 'Cerrar', {
        duration: 5000,
        panelClass: ['error-snackbar']
      });
      return;
    }

    this.cargando = true;

    const fechaSeleccionada = this.form.get('fecha')?.value;
    const fecha = new Date(fechaSeleccionada);

    const cita: Cita = {
      id: '',
      nombre: this.form.get('nombre')?.value,
      email: this.form.get('email')?.value,
      telefono: this.form.get('telefono')?.value,
      tipoServicio: this.form.get('tipoServicio')?.value,
      fecha: fecha,
      hora: this.form.get('hora')?.value,
      descripcion: this.form.get('descripcion')?.value,
      estado: 'pendiente',
      fechaCreacion: new Date()
    };

    this.citasService.crearCita(cita).subscribe(
      (resultado) => {
        this.cargando = false;
        this.enviado = true;

        this.snackBar.open(
          '✓ Cita reservada exitosamente. Confirmaremos por email.',
          'Cerrar',
          {
            duration: 5000,
            panelClass: ['success-snackbar']
          }
        );

        setTimeout(() => {
          this.form.reset();
          this.enviado = false;
        }, 2000);
      },
      (error) => {
        this.cargando = false;
        this.snackBar.open(
          'Error al reservar la cita. Intenta de nuevo.',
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
