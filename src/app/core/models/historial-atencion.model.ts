import { AtencionClinica } from './atencion-clinica.model';

export interface HistorialAtencion {
  id: string;
  mascotaId: string;
  fecha: Date;
  diagnostico: string;
  tratamiento: string;
  observaciones: string;
  veterinario: string;
}

/**
 * Herencia: un registro de historial también es una atención clínica.
 * Polimorfismo: define su propio resumen clínico.
 */
export class RegistroHistorialClinico extends AtencionClinica implements HistorialAtencion {
  readonly diagnostico: string;
  readonly tratamiento: string;
  readonly observaciones: string;

  constructor(datos: HistorialAtencion) {
    super(datos.id, datos.mascotaId, datos.fecha, datos.veterinario);
    this.diagnostico = datos.diagnostico.trim();
    this.tratamiento = datos.tratamiento.trim();
    this.observaciones = datos.observaciones?.trim() ?? '';
  }

  override obtenerResumen(): string {
    return `Atención del ${this.fechaCorta()}: ${this.diagnostico}. Tratamiento: ${this.tratamiento}.`;
  }

  override nivelRiesgo(): string {
    return this.observaciones.toLowerCase().includes('seguimiento') ? 'Seguimiento' : 'Control';
  }
}
