
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { WarrantyRoutingModule } from './warranty-routing.module';
import { WarrantyComponent } from './warranty.component';
import { MDBBootstrapModule } from 'angular-bootstrap-md';
import { SharedModule } from 'src/app/shared/shared.module';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from "@angular/material/form-field";


@NgModule({
  declarations: [
    WarrantyComponent
  ],
  imports: [
    CommonModule,
    WarrantyRoutingModule,
    MDBBootstrapModule.forRoot(),
    SharedModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatInputModule,
    MatFormFieldModule
  ]
})
export class WarrantyModule { }
