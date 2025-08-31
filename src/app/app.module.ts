
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AdminComponent } from './layouts/admin/admin.component';
import { UserComponent } from './layouts/user/user.component';
import { ErrorComponent } from './layouts/error/error.component';
import { NgxSpinnerModule } from "ngx-spinner";
import { LeaveGuard } from './leaved/leaved.guard';
import { IvyCarouselModule } from 'angular-responsive-carousel';
import { SharedModule } from './shared/shared.module';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { NgOtpInputModule } from 'ng-otp-input';
import { NgxSkeletonLoaderModule } from 'ngx-skeleton-loader';
import { FormsModule } from '@angular/forms';
import { MDBBootstrapModule } from 'angular-bootstrap-md';
import { AwaitLeaveGuard } from './await-leaved/leaved.guard';
import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { ServiceWorkerModule } from '@angular/service-worker';
import { environment } from '../environments/environment';
import { NgMultiSelectDropDownModule } from 'ng-multiselect-dropdown';
import { HeaderModule } from './shared/header/header.module';
import { MobileHeaderModule } from './shared/mobile-header/mobile-header.module';
import { FooterModule } from './shared/footer/footer.module';
import { Theme } from './interfaces/theme';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

export function customTranslateLoader(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}
export function LanguageLoader(http: HttpClient) {
  return new TranslateHttpLoader(http, 'assets/i18n/', '.json');
}

@NgModule({
  declarations: [
    AppComponent,
    AdminComponent,
    UserComponent,
    ErrorComponent,
    ],
  imports: [
    HeaderModule,
    MobileHeaderModule,
    FooterModule,
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    // NgxSpinnerModule,
    NgxSpinnerModule.forRoot({ type: 'square-jelly-box' }),
    MDBBootstrapModule.forRoot(),
    FormsModule,
    AppRoutingModule,
    HttpClientModule,
    NgOtpInputModule,
    NgxSkeletonLoaderModule,
    SharedModule,
    IvyCarouselModule,
    MatDatepickerModule,
    MatNativeDateModule,
    NgMultiSelectDropDownModule.forRoot(),
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: customTranslateLoader,
        deps: [HttpClient]
      }
    }),
    ServiceWorkerModule.register('ngsw-worker.js', {
      enabled: environment.production,
      // Register the ServiceWorker as soon as the application is stable
      // or after 30 seconds (whichever comes first).
      registrationStrategy: 'registerWhenStable:30000'
    }),
  ],
  providers: [LeaveGuard, AwaitLeaveGuard],
  bootstrap: [AppComponent]
})
export class AppModule { }
