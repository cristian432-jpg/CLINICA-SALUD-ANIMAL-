import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Mascota } from '../../../../core/models/mascota.model';
import { CrearHistorialPayload } from '../../../../core/services/historial.service';

@Component({
  selector: 'app-historial-form',
  templateUrl: './historial-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HistorialFormComponent implements OnChanges {
  @Input() mascotas: Mascota[] = [];
  @Input() mascotaSeleccionadaId = '';
  @Output() atencionCreada = new EventEmitter<CrearHistorialPayload>();

  readonly form = this.fb.nonNullable.group({
    mascotaId: ['', Validators.required],
    fecha: [new Date().toISOString().slice(0, 10), Validators.required],
    diagnostico: ['', [Validators.required, Validators.minLength(5)]],
    tratamiento: ['', [Validators.required, Validators.minLength(5)]],
    observaciones: [''],
    veterinario: ['Dra. Valeria Ruiz', [Validators.required, Validators.minLength(3)]]
  });

  constructor(private readonly fb: FormBuilder) {}

  ngOnChanges(): void {
    const id = this.mascotaSeleccionadaId || this.mascotas[0]?.id || '';
    if (id) {
      this.form.controls.mascotaId.setValue(id);
    }
  }

  registrar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.atencionCreada.emit(this.form.getRawValue());
    this.form.patchValue({ diagnostico: '', tratamiento: '', observaciones: '' });
  }
}
