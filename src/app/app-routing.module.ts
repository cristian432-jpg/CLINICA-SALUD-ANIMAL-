import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.module').then((m) => m.AuthModule)
  },
  {
    path: 'mascotas',
    loadChildren: () => import('./features/mascotas/mascotas.module').then((m) => m.MascotasModule)
  },
  {
    path: 'citas',
    loadChildren: () => import('./features/citas/citas.module').then((m) => m.CitasModule)
  },
  {
    path: 'historial',
    loadChildren: () => import('./features/historial/historial.module').then((m) => m.HistorialModule)
  },
  { path: '', pathMatch: 'full', redirectTo: 'auth' },
  { path: '**', redirectTo: 'auth' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { bindToComponentInputs: true })],
  exports: [RouterModule]
})
export class AppRoutingModule {}
