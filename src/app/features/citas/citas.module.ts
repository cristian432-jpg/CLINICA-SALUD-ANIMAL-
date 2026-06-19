import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '../../shared/shared.module';
import { CitasRoutingModule } from './citas-routing.module';
import { CitasPageComponent } from './pages/citas-page/citas-page.component';
import { CitaFormComponent } from './components/cita-form/cita-form.component';
import { CitaCardComponent } from './components/cita-card/cita-card.component';
import { CalendarioCitasComponent } from './components/calendario-citas/calendario-citas.component';

@NgModule({
  declarations: [CitasPageComponent, CitaFormComponent, CitaCardComponent, CalendarioCitasComponent],
  imports: [SharedModule, ReactiveFormsModule, CitasRoutingModule]
})
export class CitasModule {}
