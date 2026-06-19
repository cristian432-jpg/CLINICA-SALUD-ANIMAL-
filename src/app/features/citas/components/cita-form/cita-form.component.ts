import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Mascota } from '../../../../core/models/mascota.model';
import { PrioridadAtencion } from '../../../../core/models/estado-cita.enum';
import { CrearCitaPayload } from '../../../../core/services/cita.service';
import { horarioAtencionValidator } from '../../../../shared/validators/cita-fecha.validator';

@Component({
  selector: 'app-cita-form',
  templateUrl: './cita-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CitaFormComponent implements OnChanges {
  @Input() mascotas: Mascota[] = [];
  @Output() citaCreada = new EventEmitter<CrearCitaPayload>();

  readonly prioridades: PrioridadAtencion[] = ['Normal', 'Urgente'];
  readonly hoy = new Date().toISOString().slice(0, 10);

  readonly form = this.fb.nonNullable.group(
    {
      mascotaId: ['', Validators.required],
      fecha: ['', Validators.required],
      hora: ['', Validators.required],
      motivo: ['', [Validators.required, Validators.minLength(5)]],
      veterinario: ['Dra. Valeria Ruiz', [Validators.required, Validators.minLength(3)]],
      prioridad: ['Normal' as PrioridadAtencion, Validators.required]
    },
    { validators: horarioAtencionValidator() }
  );

  constructor(private readonly fb: FormBuilder) {}

  ngOnChanges(): void {
    if (!this.form.controls.mascotaId.value && this.mascotas.length > 0) {
      this.form.controls.mascotaId.setValue(this.mascotas[0].id);
    }
  }

  agendar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.citaCreada.emit(this.form.getRawValue());
    this.form.patchValue({ motivo: '', prioridad: 'Normal' });
  }
}
