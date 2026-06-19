import { EntidadClinica } from './entidad-clinica.model';
import { Propietario } from './persona.model';

export type EspecieMascota = 'Perro' | 'Gato' | 'Ave' | 'Conejo' | 'Otro';

export interface Mascota {
  id: string;
  nombre: string;
  especie: EspecieMascota;
  raza: string;
  fechaNacimiento: string; // ISO yyyy-MM-dd
  propietario: string;
  telefono: string;
  foto?: string;
}

/**
 * Herencia: MascotaPaciente hereda de EntidadClinica.
 * Composición: usa Propietario, que a su vez hereda de Persona.
 */
export class MascotaPaciente extends EntidadClinica implements Mascota {
  readonly nombre: string;
  readonly especie: EspecieMascota;
  readonly raza: string;
  readonly fechaNacimiento: string;
  readonly propietario: string;
  readonly telefono: string;
  readonly foto?: string;
  readonly propietarioInfo: Propietario;

  constructor(datos: Mascota) {
    super(datos.id);
    this.nombre = datos.nombre.trim();
    this.especie = datos.especie;
    this.raza = datos.raza.trim();
    this.fechaNacimiento = datos.fechaNacimiento;
    this.propietario = datos.propietario.trim();
    this.telefono = datos.telefono.trim();
    this.foto = datos.foto;
    this.propietarioInfo = new Propietario(this.propietario, this.telefono);
  }

  override obtenerResumen(): string {
    return `${this.nombre} es ${this.especie.toLowerCase()} ${this.raza} y pertenece a ${this.propietario}.`;
  }

  obtenerContactoPropietario(): string {
    return this.propietarioInfo.obtenerContacto();
  }
}

export class MascotaBuilder {
  private datos: Partial<Mascota> = {};

  setId(id: string): this { this.datos.id = id; return this; }
  setNombre(nombre: string): this { this.datos.nombre = nombre; return this; }
  setEspecie(especie: EspecieMascota): this { this.datos.especie = especie; return this; }
  setRaza(raza: string): this { this.datos.raza = raza; return this; }
  setFechaNacimiento(fecha: string): this { this.datos.fechaNacimiento = fecha; return this; }
  setPropietario(propietario: string): this { this.datos.propietario = propietario; return this; }
  setTelefono(telefono: string): this { this.datos.telefono = telefono; return this; }
  setFoto(foto: string): this { this.datos.foto = foto; return this; }

  build(): MascotaPaciente {
    if (!this.datos.id || !this.datos.nombre || !this.datos.especie ||
        !this.datos.raza || !this.datos.fechaNacimiento ||
        !this.datos.propietario || !this.datos.telefono) {
      throw new Error('Faltan campos obligatorios para crear una mascota.');
    }

    return new MascotaPaciente(this.datos as Mascota);
  }
}
