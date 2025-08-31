
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CarDetailRoutingModule } from './car-detail-routing.module';
import { CarDetailComponent } from './car-detail.component';
import { MDBBootstrapModule } from 'angular-bootstrap-md';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { FeaturedCarouselModule } from "../../shared/featured-carousel/featured-carousel.module";
import { InstallmentModule } from "../../shared/installment/installment.module";
import { IvyCarouselModule } from 'angular-responsive-carousel';
import { LightboxModule } from 'ng-gallery/lightbox';

@NgModule({
    declarations: [
        CarDetailComponent
    ],
    imports: [
        CommonModule,
        CarDetailRoutingModule,
        MDBBootstrapModule.forRoot(),
        CarouselModule,
        FeaturedCarouselModule,
        InstallmentModule,
        IvyCarouselModule,
        LightboxModule
    ]
})
export class CarDetailModule { }
