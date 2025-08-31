
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MobileHeaderComponent } from './mobile-header.component';

const routes: Routes = [
  {
    path: '',
    component: MobileHeaderComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MobileHeaderRoutingModule { }
