
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ItemsQueryComponent } from './items-query.component';

const routes: Routes = [
  {
    path: '',
    component: ItemsQueryComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ItemsQueryRoutingModule { }
