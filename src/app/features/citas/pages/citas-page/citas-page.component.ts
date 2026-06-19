import { ChangeDetectionStrategy, Component } from '@angular/core';
import { combineLatest, map, Observable } from 'rxjs';
import { EstadoCita } from '../../../../core/models/estado-cita.enum';
import { CitaService, CrearCitaPayload } from '../../../../core/services/cita.service';
import { MascotaService } from '../../../../core/services/mascota.service';
import { CitaView } from '../../components/cita-card/cita-card.component';
import { CitaMedica } from '../../../../core/models/cita.model';
import { Mascota } from '../../../../core/models/mascota.model';

@Component({
  selector: 'app-citas-page',
  templateUrl: './citas-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CitasPageComponent {
  readonly mascotas$ = this.mascotaService.mascotas$;
  readonly citas$ = this.citaService.citas$;

  readonly citasView$: Observable<CitaView[]> = combineLatest([this.citaService.citas$, this.mascotaService.mascotas$]).pipe(
    map(([citas, mascotas]) => citas
      .slice()
      .sort((a, b) => a.fechaHora.getTime() - b.fechaHora.getTime())
      .map((cita) => ({ cita, mascota: this.buscarMascota(cita, mascotas) })))
  );

  readonly resumen$ = this.citaService.citas$.pipe(
    map((citas) => ({
      total: citas.length,
      programadas: citas.filter((cita) => cita.estado === EstadoCita.Programada).length,
      urgentes: citas.filter((cita) => cita.prioridad === 'Urgente' && cita.estado === EstadoCita.Programada).length,
      atendidas: citas.filter((cita) => cita.estado === EstadoCita.Atendida).length
    }))
  );

  mensaje = '';
  error = '';

  constructor(
    private readonly citaService: CitaService,
    private readonly mascotaService: MascotaService
  ) {}

  agendar(payload: CrearCitaPayload): void {
    try {
      const cita = this.citaService.agendar(payload);
      this.mensaje = `Cita registrada para ${cita.fechaHora.toLocaleString('es-PE')}.`;
      this.error = '';
    } catch (error: unknown) {
      this.error = error instanceof Error ? error.message : 'No se pudo registrar la cita.';
      this.mensaje = '';
    }
  }

  cambiarEstado(evento: { id: string; estado: EstadoCita }): void {
    this.citaService.cambiarEstado(evento.id, evento.estado);
  }

  filtrarPorDia(fecha: Date): void {
    this.mensaje = `Día seleccionado: ${fecha.toLocaleDateString('es-PE')}. Las citas siguen ordenadas por fecha y hora.`;
  }

  trackByCita(_: number, item: CitaView): string {
    return item.cita.id;
  }

  private buscarMascota(cita: CitaMedica, mascotas: Mascota[]): Mascota | undefined {
    return mascotas.find((mascota) => mascota.id === cita.mascotaId);
  }
}
