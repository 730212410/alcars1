
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { VideosRoutingModule } from './videos-routing.module';
import { VideosComponent } from './videos.component';
import { MDBBootstrapModule } from 'angular-bootstrap-md';
import { FormsModule } from '@angular/forms';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { IvyCarouselModule } from 'angular-responsive-carousel';
// import { CarouselModule } from 'ngx-carousel-ease';

@NgModule({
  declarations: [
    VideosComponent
    ],
  imports: [
    CommonModule,
    VideosRoutingModule,
    FormsModule,
    MDBBootstrapModule.forRoot(),
    NgMultiSelectDropDownModule.forRoot(),
    IvyCarouselModule,
    // CarouselModule
  ],exports: [
    VideosComponent
  ]
})
export class VideosModule { }
