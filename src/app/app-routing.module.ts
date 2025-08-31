
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AwaitLeaveGuard } from './await-leaved/leaved.guard';
import { AuthGuard } from './guard/auth.guard';
import { ErrorComponent } from './layouts/error/error.component';
import { UserComponent } from './layouts/user/user.component';
import { LeaveGuard } from './leaved/leaved.guard';
import { LocationGuard } from './locationGuard/location.guard';
import { Intro2Component } from './pages/intro2/intro2.component';

const routes: Routes = [
  {
    path: '',
    component: UserComponent,
    children: [
      // REDIRECTED FROM APP COMPONENT.TS AS REDIRECT DONT WORK HERE
      {
        path: 'home',
        loadChildren: () => import('./pages/intro2/intro2.module').then(m => m.Intro2Module),
        data: { title: 'home' }
      },
      {
        path: 'home4',
        loadChildren: () => import('./pages/home4/home4.module').then(m => m.Home4Module),
        data: { title: 'Home4' }
      },
      {
        path: 'about',
        loadChildren: () => import('./pages/about/about.module').then(m => m.AboutModule),
        data: { title: 'About' }
      },
      {
        path: 'contact',
        loadChildren: () => import('./pages/contact/contact.module').then(m => m.ContactModule),
        data: { title: 'Contact' }
      },
      {
        path: 'service',
        loadChildren: () => import('./pages/service/service.module').then(m => m.ServiceModule),
        data: { title: 'Service' }
      },
      {
        path: 'warranty',
        loadChildren: () => import('./pages/warranty/warranty.module').then(m => m.WarrantyModule),
        data: { title: 'warranty' }
      },
      {
        path: 'calculator',
        loadChildren: () => import('./pages/calculator/calculator.module').then(m => m.CalculatorModule),
        data: { title: 'calculator' }
      },
      {
        path: 'videos',
        loadChildren: () => import('./pages/videos/videos.module').then(m => m.VideosModule),
        data: { title: 'videos' }
      },
      {
        path: 'booking',
        loadChildren: () => import('./pages/booking/booking.module').then(m => m.BookingPageModule),
        data: { title: 'Booking' }
      },
      {
        path: 'compare',
        loadChildren: () => import('./pages/compare/compare.module').then(m => m.CompareModule),
        data: { title: 'Compare' }
      },
      {
        path: 'faq',
        loadChildren: () => import('./pages/faq/faq.module').then(m => m.FaqModule),
        data: { title: 'Faqs' }
      },
      {
        path: 'privacy-policy',
        loadChildren: () => import('./pages/privacy/privacy.module').then(m => m.PrivacyModule),
        data: { title: 'Privacy' }
      },
      {
        path: 'help',
        loadChildren: () => import('./pages/help/help.module').then(m => m.HelpModule),
        data: { title: 'Help' }
      },

      {
        path: 'notice',
        loadChildren: () => import('./pages/notice/notice.module').then(m => m.NoticeModule),
        data: { title: 'Notice' }
      },
      {
        path: 'cookie',
        loadChildren: () => import('./pages/cookie/cookie.module').then(m => m.CookieModule),
        data: { title: 'Cookies' }
      },
      {
        path: 'blog',
        loadChildren: () => import('./pages/blog/blog.module').then(m => m.BlogModule),
        data: { title: 'Blog' }
      },
      {
        path: 'blog-detail',
        loadChildren: () => import('./pages/blog-detail/blog-detail.module').then(m => m.BlogDetailModule),
        data: { title: 'Blog details' }
      },
      {
        path: 'car-detail/:id',
        loadChildren: () => import('./pages/car-detail/car-detail.module').then(m => m.CarDetailModule),
        data: { title: 'Car' }
      },
    ]
  },
  {
    path: '**',
    component: ErrorComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
