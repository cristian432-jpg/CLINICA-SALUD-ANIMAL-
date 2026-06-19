import { EntidadClinica } from './entidad-clinica.model';

/**
 * Abstracción común para atenciones clínicas.
 * CitaProgramada y RegistroHistorialClinico heredan de esta clase.
 */
export abstract class AtencionClinica extends EntidadClinica {
  protected constructor(
    id: string,
    public readonly mascotaId: string,
    public readonly fecha: Date,
    public readonly veterinario: string
  ) {
    super(id);
  }

  abstract nivelRiesgo(): string;

  protected fechaCorta(): string {
    return this.fecha.toLocaleDateString('es-PE');
  }
}
