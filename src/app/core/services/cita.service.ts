import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CitaMedica, CitaProgramada } from '../models/cita.model';
import { EstadoCita, PrioridadAtencion } from '../models/estado-cita.enum';
import { RepositorioClinicoService } from './repositorio-clinico.service';

export interface CrearCitaPayload {
  mascotaId: string;
  fecha: string;
  hora: string;
  motivo: string;
  veterinario: string;
  prioridad: PrioridadAtencion;
}

@Injectable({ providedIn: 'root' })
export class CitaService extends RepositorioClinicoService<CitaProgramada> {
  readonly citas$: Observable<CitaMedica[]> = this.registros$;

  constructor() {
    super([
      new CitaProgramada({
        id: 'c1', mascotaId: 'm1',
        fechaHora: new Date(new Date().getTime() + 86400000),
        motivo: 'Vacunación anual', veterinario: 'Dra. Valeria Ruiz',
        estado: EstadoCita.Programada, prioridad: 'Normal'
      }),
      new CitaProgramada({
        id: 'c2', mascotaId: 'm2',
        fechaHora: new Date(new Date().getTime() + 172800000),
        motivo: 'Control de peso y pelaje', veterinario: 'Dr. Carlos Méndez',
        estado: EstadoCita.Programada, prioridad: 'Normal'
      })
    ]);
  }

  agendar(payload: CrearCitaPayload): CitaMedica {
    const fechaHora = new Date(`${payload.fecha}T${payload.hora}`);
    if (isNaN(fechaHora.getTime())) {
      throw new Error('Fecha u hora inválida.');
    }

    if (this.existeCruce(fechaHora, payload.veterinario)) {
      throw new Error('Ya existe una cita programada con ese veterinario en un horario muy cercano.');
    }

    const cita = new CitaProgramada({
      id: `c${Date.now()}`,
      mascotaId: payload.mascotaId,
      fechaHora,
      motivo: payload.motivo,
      veterinario: payload.veterinario,
      estado: EstadoCita.Programada,
      prioridad: payload.prioridad
    });

    return this.agregarRegistro(cita);
  }

  cambiarEstado(id: string, estado: EstadoCita): void {
    this.actualizarRegistro(id, (cita) => cita.cambiarEstado(estado));
  }

  private existeCruce(fechaHora: Date, veterinario: string): boolean {
    const margenMinutos = 30;
    return this.registrosActuales.some((cita) => {
      const mismoVeterinario = cita.veterinario.toLowerCase().trim() === veterinario.toLowerCase().trim();
      const programada = cita.estado === EstadoCita.Programada;
      const diferencia = Math.abs(cita.fechaHora.getTime() - fechaHora.getTime()) / 60000;
      return mismoVeterinario && programada && diferencia < margenMinutos;
    });
  }
}
