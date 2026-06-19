import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Mascota, MascotaBuilder, MascotaPaciente, EspecieMascota } from '../models/mascota.model';
import { RepositorioClinicoService } from './repositorio-clinico.service';

export interface CrearMascotaPayload {
  nombre: string;
  especie: EspecieMascota;
  raza: string;
  fechaNacimiento: string;
  propietario: string;
  telefono: string;
}

@Injectable({ providedIn: 'root' })
export class MascotaService extends RepositorioClinicoService<MascotaPaciente> {
  readonly mascotas$: Observable<Mascota[]> = this.registros$;

  constructor() {
    super([
      new MascotaBuilder()
        .setId('m1').setNombre('Luna').setEspecie('Perro').setRaza('Labrador')
        .setFechaNacimiento('2020-03-15').setPropietario('Ana Gómez').setTelefono('987654321').build(),
      new MascotaBuilder()
        .setId('m2').setNombre('Michi').setEspecie('Gato').setRaza('Siamés')
        .setFechaNacimiento('2021-07-20').setPropietario('Luis Torres').setTelefono('912345678').build()
    ]);
  }

  registrar(payload: CrearMascotaPayload): Mascota {
    const mascota = new MascotaBuilder()
      .setId(`m${Date.now()}`)
      .setNombre(payload.nombre)
      .setEspecie(payload.especie)
      .setRaza(payload.raza)
      .setFechaNacimiento(payload.fechaNacimiento)
      .setPropietario(payload.propietario)
      .setTelefono(payload.telefono)
      .build();

    return this.agregarRegistro(mascota);
  }

  eliminar(id: string): void {
    this.eliminarRegistro(id);
  }

  obtenerPorId(id: string): Mascota | undefined {
    return this.obtenerRegistro(id);
  }
}
