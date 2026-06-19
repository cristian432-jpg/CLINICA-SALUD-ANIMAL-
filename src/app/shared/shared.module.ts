import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from './components/navbar/navbar.component';
import { EmptyStateComponent } from './components/empty-state/empty-state.component';
import { FechaClinicaPipe } from './pipes/fecha-clinica.pipe';
import { EstadoCitaPipe } from './pipes/estado-cita.pipe';
import { ResaltarProximaDirective } from './directives/resaltar-proxima.directive';

@NgModule({
  declarations: [
    NavbarComponent,
    EmptyStateComponent,
    FechaClinicaPipe,
    EstadoCitaPipe,
    ResaltarProximaDirective
  ],
  imports: [CommonModule, RouterModule],
  exports: [
    CommonModule,
    RouterModule,
    NavbarComponent,
    EmptyStateComponent,
    FechaClinicaPipe,
    EstadoCitaPipe,
    ResaltarProximaDirective
  ]
})
export class SharedModule {}
