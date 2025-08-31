
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { BookingRoutingModule } from './booking-routing.module';
import { BookingComponent } from './booking.component';
import { MDBBootstrapModule } from 'angular-bootstrap-md';
import { FormsModule } from '@angular/forms';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { SharedModule } from 'src/app/shared/shared.module';
import { BookingModule } from "../../shared/booking/booking.module";

@NgModule({
    declarations: [
        BookingComponent,
    ],
    imports: [
        SharedModule,
        CommonModule,
        BookingRoutingModule,
        FormsModule,
        MDBBootstrapModule.forRoot(),
        NgMultiSelectDropDownModule.forRoot(),
        BookingModule
    ]
})
export class BookingPageModule { }
