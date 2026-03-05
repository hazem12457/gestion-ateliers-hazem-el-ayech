import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AtelierHazemElAyechComponent } from './components/atelier-hazem-el-ayech/atelier-hazem-el-ayech.component';
import { AtelierHazemElAyechFormComponent } from './components/atelier-hazem-el-ayech/atelier-hazem-el-ayech-form.component';
import { AtelierHazemElAyechDetailComponent } from './components/atelier-hazem-el-ayech/atelier-hazem-el-ayech-detail.component';

const routes: Routes = [
  {
    path: 'ateliers-hazem-el-ayech',
    component: AtelierHazemElAyechComponent
  },
  {
    path: 'ateliers-hazem-el-ayech/new',
    component: AtelierHazemElAyechFormComponent
  },
  {
    path: 'ateliers-hazem-el-ayech/:id',
    children: [
      {
        path: '',
        component: AtelierHazemElAyechDetailComponent
      },
      {
        path: 'edit',
        component: AtelierHazemElAyechFormComponent
      }
    ]
  },
  {
    path: '',
    redirectTo: '/ateliers-hazem-el-ayech',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
