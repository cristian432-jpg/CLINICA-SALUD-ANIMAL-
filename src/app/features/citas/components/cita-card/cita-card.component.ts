import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { CitaMedica } from '../../../../core/models/cita.model';
import { EstadoCita } from '../../../../core/models/estado-cita.enum';
import { Mascota } from '../../../../core/models/mascota.model';

export interface CitaView {
  cita: CitaMedica;
  mascota?: Mascota;
}

@Component({
  selector: 'app-cita-card',
  templateUrl: './cita-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CitaCardComponent {
  @Input({ required: true }) item!: CitaView;
  @Output() estadoCambiado = new EventEmitter<{ id: string; estado: EstadoCita }>();

  readonly estadoCita = EstadoCita;
}
