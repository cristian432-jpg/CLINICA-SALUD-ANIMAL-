/**
 * Clase abstracta base para todas las entidades principales de la clínica.
 * Permite demostrar abstracción y polimorfismo: cada entidad define su propio resumen.
 */
export abstract class EntidadClinica {
  protected constructor(
    public readonly id: string,
    public readonly fechaCreacion: Date = new Date()
  ) {}

  abstract obtenerResumen(): string;
}
