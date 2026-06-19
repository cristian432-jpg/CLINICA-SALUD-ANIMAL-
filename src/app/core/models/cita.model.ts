import { AtencionClinica } from './atencion-clinica.model';
import { EstadoCita, PrioridadAtencion } from './estado-cita.enum';

export interface CitaMedica {
  id: string;
  mascotaId: string;
  fechaHora: Date;
  motivo: string;
  veterinario: string;
  estado: EstadoCita;
  prioridad: PrioridadAtencion;
}

/**
 * Herencia: una cita programada es una atención clínica.
 * Polimorfismo: implementa obtenerResumen() y nivelRiesgo() a su manera.
 */
export class CitaProgramada extends AtencionClinica implements CitaMedica {
  readonly fechaHora: Date;
  readonly motivo: string;
  readonly estado: EstadoCita;
  readonly prioridad: PrioridadAtencion;

  constructor(datos: CitaMedica) {
    super(datos.id, datos.mascotaId, datos.fechaHora, datos.veterinario);
    this.fechaHora = datos.fechaHora;
    this.motivo = datos.motivo.trim();
    this.estado = datos.estado;
    this.prioridad = datos.prioridad;
  }

  override obtenerResumen(): string {
    return `Cita ${this.estado.toLowerCase()} para ${this.fechaCorta()}: ${this.motivo}.`;
  }

  override nivelRiesgo(): PrioridadAtencion {
    return this.prioridad;
  }

  cambiarEstado(estado: EstadoCita): CitaProgramada {
    return new CitaProgramada({
      id: this.id,
      mascotaId: this.mascotaId,
      fechaHora: this.fechaHora,
      motivo: this.motivo,
      veterinario: this.veterinario,
      estado,
      prioridad: this.prioridad
    });
  }
}
