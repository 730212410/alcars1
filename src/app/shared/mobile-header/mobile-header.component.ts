
import { Component, OnInit, AfterViewInit, Input, ElementRef } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { Theme } from 'src/app/interfaces/theme';
import { UtilService } from 'src/app/services/util.service';
import { ApiService } from 'src/app/services/api.service';
import * as themes from './mobile-header.themes';

@Component({
  selector: 'app-mobile-header',
  templateUrl: './mobile-header.component.html',
  styleUrls: ['./mobile-header.component.scss']
})
export class MobileHeaderComponent implements OnInit {

  @Input('theme') selectedTheme: Theme;

  constructor(
    public util: UtilService,
    private router: Router,
    public api: ApiService,
    private elementRef: ElementRef
  ) {

    // change header theme dynamically
    this.router.events.pipe(filter(event => event instanceof NavigationEnd)).subscribe((event: any) => {
      console.log("mobile header selected theme" + this.selectedTheme.name);
      if (this.router.url === '/home4' || this.router.url === '/home3' || this.router.url === '/intro' || this.router.url === '/intro2' || this.router.url === '/home') {
        this.selectedTheme = themes.theme2;
      } else {
        this.selectedTheme = themes.theme1;
      }
      this.setTheme();
    });
  }

  ngOnInit(): void {
    /*
    window.addEventListener('scroll', this.scroll, true);
    // to apply theme on init before scroll listener
    this.scroll();
    */
  }

  ngAfterViewInit(): void {
    this.setTheme();
  }

  setTheme(): void {
    let theme: Theme = this.selectedTheme ?? themes.theme2;
    this.util.applyThemeGlobally(theme, this.elementRef);
  }

  goToHome() {
    // this.router.navigate(['/freelancers']);
    this.router.navigate(['/home']);
  }

  goToIntro2() {
    // this.router.navigate(['/intro2']);
    this.router.navigate(['/home']);
  }

  getAddress() {
    const location = localStorage.getItem('address');
    if (location && location != null && location !== 'null') {
      return location.length > 30 ? location.slice(0, 30) + '....' : location;;
    }
    return this.util.translate('Choose your Location');
  }

  scroll = (): void => {
    let posY = document.body.scrollTop;
    // console.log('position '+ posY);

    let scrollHeigth;
    scrollHeigth = 100;

    if (posY >= scrollHeigth) {
      document.body.style.setProperty('--header-mobile-section-bkg-color', this.selectedTheme.properties['--header-mobile-section-bkg-color']);
    } else if (posY < scrollHeigth) {
      document.body.style.setProperty('--header-mobile-section-bkg-color', "transparent");
    }
  }
}
