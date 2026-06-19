import { Pipe, PipeTransform } from '@angular/core';
import { EstadoCita } from '../../core/models/estado-cita.enum';

const ETIQUETAS: Record<EstadoCita, string> = {
  [EstadoCita.Programada]: '📅 Programada',
  [EstadoCita.Atendida]:   '✅ Atendida',
  [EstadoCita.Cancelada]:  '❌ Cancelada'
};

@Pipe({ name: 'estadoCita' })
export class EstadoCitaPipe implements PipeTransform {
  transform(value: EstadoCita | null | undefined): string {
    if (!value) return '—';
    return ETIQUETAS[value] ?? value;
  }
}
