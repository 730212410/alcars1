
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PickerRoutingModule } from './picker-routing.module';
import { PickerComponent } from './picker.component';
import { MDBBootstrapModule } from 'angular-bootstrap-md';
import { FormsModule } from '@angular/forms';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { SharedModule } from 'src/app/shared/shared.module';

@NgModule({
  declarations: [
    PickerComponent,
    ],
    exports:[
      PickerComponent
    ],
  imports: [
    SharedModule,
    CommonModule,
    PickerRoutingModule,
    FormsModule,
    MDBBootstrapModule.forRoot(),
    NgMultiSelectDropDownModule.forRoot(),
  ]
})
export class PickerModule { }
