
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ItemsQueryRoutingModule } from './items-query-routing.module';
import { ItemsQueryComponent } from './items-query.component';
import { MDBBootstrapModule } from 'angular-bootstrap-md';
import { FormsModule } from '@angular/forms';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { SharedModule } from 'src/app/shared/shared.module';

@NgModule({
  declarations: [
    ItemsQueryComponent,
    ],
    exports:[
      ItemsQueryComponent
    ],
  imports: [
    SharedModule,
    CommonModule,
    ItemsQueryRoutingModule,
    FormsModule,
    MDBBootstrapModule.forRoot(),
    NgMultiSelectDropDownModule.forRoot(),
  ]
})
export class ItemsQueryModule { }
