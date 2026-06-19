import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HistorialAtencion, RegistroHistorialClinico } from '../models/historial-atencion.model';
import { RepositorioClinicoService } from './repositorio-clinico.service';

export interface CrearHistorialPayload {
  mascotaId: string;
  fecha: string;
  diagnostico: string;
  tratamiento: string;
  observaciones: string;
  veterinario: string;
}

@Injectable({ providedIn: 'root' })
export class HistorialService extends RepositorioClinicoService<RegistroHistorialClinico> {
  readonly historial$: Observable<HistorialAtencion[]> = this.registros$;

  constructor() {
    super([
      new RegistroHistorialClinico({
        id: 'h1', mascotaId: 'm1', fecha: new Date('2025-01-10'),
        diagnostico: 'Revisión preventiva', tratamiento: 'Vitaminas y desparasitación',
        observaciones: 'Mascota en buen estado general', veterinario: 'Dra. Valeria Ruiz'
      }),
      new RegistroHistorialClinico({
        id: 'h2', mascotaId: 'm2', fecha: new Date('2025-03-22'),
        diagnostico: 'Dermatitis leve', tratamiento: 'Champú medicado y crema tópica',
        observaciones: 'Seguimiento en 2 semanas', veterinario: 'Dr. Carlos Méndez'
      })
    ]);
  }

  registrar(payload: CrearHistorialPayload): HistorialAtencion {
    const registro = new RegistroHistorialClinico({
      id: `h${Date.now()}`,
      mascotaId: payload.mascotaId,
      fecha: new Date(payload.fecha),
      diagnostico: payload.diagnostico,
      tratamiento: payload.tratamiento,
      observaciones: payload.observaciones,
      veterinario: payload.veterinario
    });

    return this.anteponerRegistro(registro);
  }
}
