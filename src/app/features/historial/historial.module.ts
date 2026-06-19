import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '../../shared/shared.module';
import { HistorialRoutingModule } from './historial-routing.module';
import { HistorialPageComponent } from './pages/historial-page/historial-page.component';
import { HistorialFormComponent } from './components/historial-form/historial-form.component';
import { HistorialTimelineComponent } from './components/historial-timeline/historial-timeline.component';

@NgModule({
  declarations: [HistorialPageComponent, HistorialFormComponent, HistorialTimelineComponent],
  imports: [SharedModule, ReactiveFormsModule, HistorialRoutingModule]
})
export class HistorialModule {}
