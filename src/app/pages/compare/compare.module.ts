
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CompareRoutingModule } from './compare-routing.module';
import { CompareComponent } from './compare.component';
import { MDBBootstrapModule } from 'angular-bootstrap-md';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { FeaturedCarouselModule } from "../../shared/featured-carousel/featured-carousel.module";
import { InstallmentModule } from "../../shared/installment/installment.module";
import { PickerModule } from "../../shared/picker/picker.module";
import { IvyCarouselModule } from 'angular-responsive-carousel';
import { LightboxModule } from 'ng-gallery/lightbox';

@NgModule({
    declarations: [
        CompareComponent
    ],
    imports: [
        CommonModule,
        CompareRoutingModule,
        MDBBootstrapModule.forRoot(),
        CarouselModule,
        FeaturedCarouselModule,
        InstallmentModule,
        IvyCarouselModule,
        PickerModule,
        LightboxModule
    ]
})
export class CompareModule { }
