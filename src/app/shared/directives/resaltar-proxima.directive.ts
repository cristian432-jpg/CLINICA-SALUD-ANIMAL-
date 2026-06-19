import { Directive, ElementRef, Input, OnChanges, Renderer2 } from '@angular/core';
import { EstadoCita } from '../../core/models/estado-cita.enum';

@Directive({ selector: '[appResaltarProxima]' })
export class ResaltarProximaDirective implements OnChanges {
  @Input('appResaltarProxima') fechaHora!: Date;
  @Input() estado!: EstadoCita;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnChanges(): void {
    const ahora = new Date();
    const diff = this.fechaHora.getTime() - ahora.getTime();
    const horasRestantes = diff / (1000 * 60 * 60);

    this.limpiarResaltado();

    if (this.estado !== EstadoCita.Programada) return;

    if (horasRestantes > 0 && horasRestantes <= 2) {
      this.renderer.addClass(this.el.nativeElement, 'border-danger');
      this.renderer.setStyle(this.el.nativeElement, 'border-width', '2px');
      this.renderer.setStyle(this.el.nativeElement, 'box-shadow', '0 0 0 3px rgba(220,53,69,0.12)');
    } else if (horasRestantes > 0 && horasRestantes <= 24) {
      this.renderer.addClass(this.el.nativeElement, 'border-warning');
      this.renderer.setStyle(this.el.nativeElement, 'border-width', '2px');
      this.renderer.setStyle(this.el.nativeElement, 'box-shadow', '0 0 0 3px rgba(247,184,75,0.18)');
    }
  }

  private limpiarResaltado(): void {
    this.renderer.removeClass(this.el.nativeElement, 'border-warning');
    this.renderer.removeClass(this.el.nativeElement, 'border-danger');
    this.renderer.removeStyle(this.el.nativeElement, 'border-width');
    this.renderer.removeStyle(this.el.nativeElement, 'box-shadow');
  }
}
