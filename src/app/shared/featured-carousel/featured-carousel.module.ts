
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FeaturedCarouselRoutingModule } from './featured-carousel-routing.module';
import { FeaturedCarouselComponent } from './featured-carousel.component';
import { MDBBootstrapModule } from 'angular-bootstrap-md';
import { FormsModule } from '@angular/forms';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { IvyCarouselModule } from 'angular-responsive-carousel';
// import { CarouselModule } from 'ngx-carousel-ease';
import { SlickCarouselModule } from 'ngx-slick-carousel';


@NgModule({
  declarations: [
    FeaturedCarouselComponent
    ],
  imports: [
    CommonModule,
    FeaturedCarouselRoutingModule,
    FormsModule,
    MDBBootstrapModule.forRoot(),
    NgMultiSelectDropDownModule.forRoot(),
    IvyCarouselModule,
    SlickCarouselModule
    // CarouselModule
  ],exports: [
    FeaturedCarouselComponent
  ]
})
export class FeaturedCarouselModule { }
