import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { combineLatest, map, Observable } from 'rxjs';
import { HistorialAtencion } from '../../../../core/models/historial-atencion.model';
import { Mascota } from '../../../../core/models/mascota.model';
import { HistorialService, CrearHistorialPayload } from '../../../../core/services/historial.service';
import { MascotaService } from '../../../../core/services/mascota.service';

@Component({
  selector: 'app-historial-page',
  templateUrl: './historial-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HistorialPageComponent {
  readonly mascotas$: Observable<Mascota[]> = this.mascotaService.mascotas$;
  readonly mascotaSeleccionadaId$: Observable<string> = this.route.paramMap.pipe(
    map((params) => params.get('mascotaId') ?? '')
  );

  readonly historialFiltrado$: Observable<HistorialAtencion[]> = combineLatest([
    this.historialService.historial$,
    this.mascotaSeleccionadaId$,
    this.mascotaService.mascotas$
  ]).pipe(
    map(([historial, id, mascotas]) => {
      const seleccionado = id || mascotas[0]?.id || '';
      return historial
        .filter((registro) => registro.mascotaId === seleccionado)
        .sort((a, b) => b.fecha.getTime() - a.fecha.getTime());
    })
  );

  readonly resumen$ = this.historialFiltrado$.pipe(
    map((registros) => ({
      total: registros.length,
      ultimoDiagnostico: registros[0]?.diagnostico ?? 'Sin atenciones',
      ultimoVeterinario: registros[0]?.veterinario ?? '—'
    }))
  );

  mensaje = '';

  constructor(
    private readonly historialService: HistorialService,
    private readonly mascotaService: MascotaService,
    private readonly route: ActivatedRoute
  ) {}

  registrar(payload: CrearHistorialPayload): void {
    const registro = this.historialService.registrar(payload);
    this.mensaje = `Atención registrada: ${registro.diagnostico}.`;
  }
}
