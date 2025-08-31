
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Home4RoutingModule } from './home4-routing.module';
import { Home4Component } from './home4.component';
import { MDBBootstrapModule } from 'angular-bootstrap-md';
import { FormsModule } from '@angular/forms';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { ItemsQueryModule } from 'src/app/shared/items-query/items-query.module';
import { InstallmentModule } from 'src/app/shared/installment/installment.module';
import { BlogModule } from "../../shared/blog/blog.module";
import { FeaturedCarouselModule } from "../../shared/featured-carousel/featured-carousel.module";


@NgModule({
    declarations: [
        Home4Component
    ],
    imports: [
        CommonModule,
        Home4RoutingModule,
        FormsModule,
        MDBBootstrapModule.forRoot(),
        NgMultiSelectDropDownModule.forRoot(),
        ItemsQueryModule,
        InstallmentModule,
        BlogModule,
        FeaturedCarouselModule
    ]
})
export class Home4Module { }
