import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'fechaClinica' })
export class FechaClinicaPipe implements PipeTransform {
  transform(value: Date | string | null | undefined, conHora = true): string {
    if (!value) return '—';
    const fecha = value instanceof Date ? value : new Date(value);
    if (isNaN(fecha.getTime())) return '—';

    const opciones: Intl.DateTimeFormatOptions = {
      day: '2-digit', month: 'short', year: 'numeric',
      ...(conHora ? { hour: '2-digit', minute: '2-digit' } : {})
    };
    return fecha.toLocaleDateString('es-PE', opciones);
  }
}
