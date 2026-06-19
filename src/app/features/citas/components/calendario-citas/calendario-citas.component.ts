import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output } from '@angular/core';
import { CitaMedica } from '../../../../core/models/cita.model';
import { EstadoCita } from '../../../../core/models/estado-cita.enum';

interface DiaMes {
  fecha: Date;
  esMesActual: boolean;
  tieneCita: boolean;
  citasProgramadas: number;
}

@Component({
  selector: 'app-calendario-citas',
  templateUrl: './calendario-citas.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CalendarioCitasComponent implements OnChanges {
  @Input() citas: CitaMedica[] = [];
  @Output() diaSeleccionado = new EventEmitter<Date>();

  readonly diasSemana = ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
  diasMes: DiaMes[][] = [];
  mesActual!: Date;
  mesNombre = '';

  ngOnChanges(): void {
    if (!this.mesActual) this.mesActual = new Date();
    this.construirCalendario();
  }

  construirCalendario(): void {
    const año = this.mesActual.getFullYear();
    const mes = this.mesActual.getMonth();
    this.mesNombre = this.mesActual.toLocaleDateString('es-PE', { month: 'long', year: 'numeric' });

    const primerDia = new Date(año, mes, 1);
    const ultimoDia = new Date(año, mes + 1, 0);
    const dias: DiaMes[] = [];

    for (let i = 0; i < primerDia.getDay(); i++) {
      const d = new Date(año, mes, -i);
      dias.unshift({ fecha: d, esMesActual: false, tieneCita: false, citasProgramadas: 0 });
    }

    for (let d = 1; d <= ultimoDia.getDate(); d++) {
      const fecha = new Date(año, mes, d);
      const citasDelDia = this.citas.filter(c =>
        c.fechaHora.toDateString() === fecha.toDateString() &&
        c.estado === EstadoCita.Programada
      );
      dias.push({ fecha, esMesActual: true, tieneCita: citasDelDia.length > 0, citasProgramadas: citasDelDia.length });
    }

    while (dias.length % 7 !== 0) {
      const last = dias[dias.length - 1].fecha;
      const next = new Date(last);
      next.setDate(next.getDate() + 1);
      dias.push({ fecha: next, esMesActual: false, tieneCita: false, citasProgramadas: 0 });
    }

    this.diasMes = [];
    for (let i = 0; i < dias.length; i += 7) {
      this.diasMes.push(dias.slice(i, i + 7));
    }
  }

  cambiarMes(delta: number): void {
    this.mesActual = new Date(this.mesActual.getFullYear(), this.mesActual.getMonth() + delta, 1);
    this.construirCalendario();
  }

  esHoy(fecha: Date): boolean {
    return fecha.toDateString() === new Date().toDateString();
  }
}
