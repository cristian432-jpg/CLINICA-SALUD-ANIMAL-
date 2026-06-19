import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '../../shared/shared.module';
import { MascotasRoutingModule } from './mascotas-routing.module';
import { MascotasPageComponent } from './pages/mascotas-page/mascotas-page.component';
import { RegistroMascotaComponent } from './components/registro-mascota/registro-mascota.component';
import { MascotaCardComponent } from './components/mascota-card/mascota-card.component';

@NgModule({
  declarations: [MascotasPageComponent, RegistroMascotaComponent, MascotaCardComponent],
  imports: [SharedModule, ReactiveFormsModule, MascotasRoutingModule]
})
export class MascotasModule {}
