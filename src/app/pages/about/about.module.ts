
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AboutRoutingModule } from './about-routing.module';
import { AboutComponent } from './about.component';
import { NgxSkeletonLoaderModule } from 'ngx-skeleton-loader';
import {AppModule} from 'src/app/app.module'

@NgModule({
  declarations: [
    AboutComponent
  ],
  exports: [
    AboutComponent
  ],
  imports: [
    CommonModule,
    AboutRoutingModule,
    NgxSkeletonLoaderModule,
    // AppModule
  ]
})
export class AboutModule { }
