import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { HistorialAtencion } from '../../../../core/models/historial-atencion.model';

@Component({
  selector: 'app-historial-timeline',
  templateUrl: './historial-timeline.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HistorialTimelineComponent {
  @Input() registros: HistorialAtencion[] = [];
}
