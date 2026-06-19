import { ChangeDetectionStrategy, Component } from '@angular/core';
import { map } from 'rxjs';
import { Mascota } from '../../../../core/models/mascota.model';
import { MascotaService, CrearMascotaPayload } from '../../../../core/services/mascota.service';

@Component({
  selector: 'app-mascotas-page',
  templateUrl: './mascotas-page.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MascotasPageComponent {
  readonly mascotas$ = this.mascotaService.mascotas$;
  readonly resumen$ = this.mascotas$.pipe(
    map((mascotas) => ({
      total: mascotas.length,
      perros: mascotas.filter((mascota) => mascota.especie === 'Perro').length,
      gatos: mascotas.filter((mascota) => mascota.especie === 'Gato').length,
      otros: mascotas.filter((mascota) => mascota.especie !== 'Perro' && mascota.especie !== 'Gato').length
    }))
  );

  mensaje = '';

  constructor(private readonly mascotaService: MascotaService) {}

  registrar(payload: CrearMascotaPayload): void {
    const mascota = this.mascotaService.registrar(payload);
    this.mensaje = `¡${mascota.nombre} registrado/a exitosamente!`;
    setTimeout(() => this.mensaje = '', 4000);
  }

  eliminar(id: string): void {
    this.mascotaService.eliminar(id);
  }

  trackByMascota(_: number, mascota: Mascota): string {
    return mascota.id;
  }
}
