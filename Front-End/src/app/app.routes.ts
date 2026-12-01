import { Routes } from '@angular/router';
import { ShellLayoutComponent } from './layouts/shell-layout/shell-layout.component';
import { ConsultaLotesPageComponent } from './pages/consulta-lotes/consulta-lotes.page';

export const routes: Routes = [
  {
    path: '',
    component: ShellLayoutComponent,
    children: [
      {
        path: '',
        component: ConsultaLotesPageComponent,
      },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
