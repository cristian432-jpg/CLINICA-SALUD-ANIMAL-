/** Clase abstracta para representar personas relacionadas con la clínica. */
export abstract class Persona {
  protected constructor(
    public readonly nombre: string,
    public readonly telefono: string
  ) {}

  abstract get rol(): string;

  obtenerContacto(): string {
    return `${this.rol}: ${this.nombre} · Tel. ${this.telefono}`;
  }
}

/** Herencia: un propietario es un tipo concreto de Persona. */
export class Propietario extends Persona {
  constructor(nombre: string, telefono: string) {
    super(nombre, telefono);
  }

  override get rol(): string {
    return 'Propietario';
  }
}
