
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MobileHeaderRoutingModule } from './mobile-header-routing.module';
import { MobileHeaderComponent } from './mobile-header.component';
import { MDBBootstrapModule } from 'angular-bootstrap-md';
import { FormsModule } from '@angular/forms';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { SharedModule } from 'src/app/shared/shared.module';

@NgModule({
  declarations: [
    MobileHeaderComponent,
    ],
    exports:[
      MobileHeaderComponent
    ],
  imports: [
    SharedModule,
    CommonModule,
    MobileHeaderRoutingModule,
    FormsModule,
    MDBBootstrapModule.forRoot(),
    NgMultiSelectDropDownModule.forRoot(),
  ]
})
export class MobileHeaderModule { }
