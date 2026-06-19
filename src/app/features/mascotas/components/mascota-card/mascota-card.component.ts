import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { Mascota } from '../../../../core/models/mascota.model';

@Component({
  selector: 'app-mascota-card',
  templateUrl: './mascota-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MascotaCardComponent {
  @Input({ required: true }) mascota!: Mascota;
  @Output() eliminar = new EventEmitter<string>();

  readonly iconos: Record<string, string> = {
    Perro: 'bi-emoji-smile-upside-down',
    Gato:  'bi-star',
    Ave:   'bi-feather',
    Conejo:'bi-heart',
    Otro:  'bi-patch-question'
  };

  get icono(): string {
    return this.iconos[this.mascota.especie] ?? 'bi-patch-question';
  }

  calcularEdad(): string {
    const nacimiento = new Date(this.mascota.fechaNacimiento);
    const hoy = new Date();
    const años = hoy.getFullYear() - nacimiento.getFullYear();
    const meses = hoy.getMonth() - nacimiento.getMonth();
    const edadMeses = Math.max(0, años * 12 + meses);
    if (edadMeses < 12) return `${edadMeses} mes(es)`;
    const a = Math.floor(edadMeses / 12);
    const m = edadMeses % 12;
    return m > 0 ? `${a} año(s) y ${m} mes(es)` : `${a} año(s)`;
  }
}
