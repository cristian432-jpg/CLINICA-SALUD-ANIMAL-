import { ChangeDetectionStrategy, Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { EspecieMascota } from '../../../../core/models/mascota.model';
import { CrearMascotaPayload } from '../../../../core/services/mascota.service';

@Component({
  selector: 'app-registro-mascota',
  templateUrl: './registro-mascota.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RegistroMascotaComponent {
  @Output() mascotaRegistrada = new EventEmitter<CrearMascotaPayload>();

  readonly especies: EspecieMascota[] = ['Perro', 'Gato', 'Ave', 'Conejo', 'Otro'];
  readonly hoy = new Date().toISOString().slice(0, 10);

  readonly form = this.fb.nonNullable.group({
    nombre:          ['', [Validators.required, Validators.minLength(2)]],
    especie:         ['Perro' as EspecieMascota, Validators.required],
    raza:            ['', [Validators.required, Validators.minLength(2)]],
    fechaNacimiento: ['', Validators.required],
    propietario:     ['', [Validators.required, Validators.minLength(3)]],
    telefono:        ['', [Validators.required, Validators.pattern(/^\d{9}$/)]]
  });

  constructor(private readonly fb: FormBuilder) {}

  registrar(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.mascotaRegistrada.emit(this.form.getRawValue());
    this.form.reset({ especie: 'Perro' });
  }
}
