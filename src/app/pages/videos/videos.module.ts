
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { VideosRoutingModule } from './videos-routing.module';
import { VideosComponent } from './videos.component';
import { MDBBootstrapModule } from 'angular-bootstrap-md';
import { FormsModule } from '@angular/forms';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { SharedModule } from 'src/app/shared/shared.module';
import { VideosModule as VideosComponentModule } from 'src/app/shared/videos/videos.module'; 

@NgModule({
    declarations: [
        VideosComponent,
    ],
    imports: [
        SharedModule,
        CommonModule,
        VideosRoutingModule,
        FormsModule,
        MDBBootstrapModule.forRoot(),
        NgMultiSelectDropDownModule.forRoot(),
        VideosComponentModule
    ]
})
export class VideosModule { }
