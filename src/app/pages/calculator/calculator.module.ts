
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CalculatorRoutingModule } from './calculator-routing.module';
import { CalculatorComponent } from './calculator.component';
import { MDBBootstrapModule } from 'angular-bootstrap-md';
import { FormsModule } from '@angular/forms';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { SharedModule } from 'src/app/shared/shared.module';
import { InstallmentModule } from "../../shared/installment/installment.module";

@NgModule({
    declarations: [
        CalculatorComponent,
    ],
    imports: [
        SharedModule,
        CommonModule,
        CalculatorRoutingModule,
        FormsModule,
        MDBBootstrapModule.forRoot(),
        NgMultiSelectDropDownModule.forRoot(),
        InstallmentModule
    ]
})
export class CalculatorModule { }
