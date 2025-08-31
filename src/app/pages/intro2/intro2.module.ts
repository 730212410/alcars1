
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Intro2RoutingModule } from './intro2-routing.module';
import { Intro2Component } from './intro2.component';
import { MDBBootstrapModule } from 'angular-bootstrap-md';
import { FormsModule } from '@angular/forms';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { BookingModule } from 'src/app/shared/booking/booking.module';
import { BlogModule } from 'src/app/shared/blog/blog.module';
import { FeaturedCarouselModule } from 'src/app/shared/featured-carousel/featured-carousel.module';
import { InstallmentModule } from 'src/app/shared/installment/installment.module';
import { ItemsQueryModule } from 'src/app/shared/items-query/items-query.module';
import { IvyCarouselModule } from 'angular-responsive-carousel';
import { SlickCarouselModule } from 'ngx-slick-carousel';
import { VideosModule } from "../../shared/videos/videos.module";

@NgModule({
  declarations: [
    Intro2Component
    ],
  imports: [
    CommonModule,
    Intro2RoutingModule,
    FormsModule,
    MDBBootstrapModule.forRoot(),
    NgMultiSelectDropDownModule.forRoot(),
    BookingModule,
    FeaturedCarouselModule,
    BlogModule,
    InstallmentModule,
    ItemsQueryModule,
    IvyCarouselModule,
    SlickCarouselModule,
    VideosModule
]
})
export class Intro2Module { }
