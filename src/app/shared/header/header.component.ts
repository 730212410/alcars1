
import { AfterViewInit, Component, Input, OnInit, ElementRef } from '@angular/core';
import { NavigationEnd, NavigationExtras, Router } from '@angular/router';
import { ApiService } from 'src/app/services/api.service';
import { UtilService } from 'src/app/services/util.service';
import { Theme } from 'src/app/interfaces/theme';
import * as themes from './header.themes';
import * as moment from 'moment';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit, AfterViewInit {

  @Input('theme') selectedTheme: Theme;

  lng: any = 'en';
  currency: any = 'jd';
  @Input() activeTab: string = "home";
  activeFilter: any;
  totalRest: any;
  selectedLanguage: any = 'English';

  constructor(
    private router: Router,
    public util: UtilService,
    public api: ApiService,
    private elementRef: ElementRef
  ) {
    this.lng = this.util.lng();
    this.currency = this.util.currency() ?? 'JD';

    // change header theme dynamically
    this.router.events.pipe(filter(event => event instanceof NavigationEnd)).subscribe((event: any) => {
      // console.log("header selected theme" + this.selectedTheme.name);
      if (this.router.url === '/home4' || this.router.url === '/home3' || this.router.url === '/intro' || this.router.url === '/intro2' || this.router.url === '/home') {
        this.selectedTheme = themes.theme2;
      } else {
        this.selectedTheme = themes.theme1;
      }

      this.setTheme();
    });
  }

  ngOnInit(): void {
    // window.addEventListener('scroll', this.scroll, true);
    // to apply theme on init before scroll listener
    // this.scroll();
  }

  ngAfterViewInit(): void {
    this.setTheme();
  }

  setTheme(): void {
    let theme: Theme = this.selectedTheme ?? themes.theme2;
    this.util.applyThemeGlobally(theme, this.elementRef);
  }

  addFilter(item) {
    this.activeFilter = item;
    this.util.publishFilterCode(item);
  }

  changeLanguage(value) {
    const item = this.util.allLanguages.filter(x => x.code == value.code);
    if (item && item.length > 0) {
      localStorage.setItem('selectedLanguage', value.code);
      localStorage.setItem('direction', value.direction);
      window.location.reload();
    }
  }

  changeCurrency(value) {
    const item = this.util.allCurrencies.filter(x => x.code == value.code);
    if (item && item.length > 0) {
      localStorage.setItem('selectedCurrency', value.code);
      window.location.reload();
    }
  }

  haveLocation() {
    const location = localStorage.getItem('location');
    if (location && location != null && location !== 'null') {
      return true;
    }
    return false;
  }

  haveSigned() {
    const uid = localStorage.getItem('uid');
    if (uid && uid != null && uid !== 'null') {
      return true;
    }
    return false;
  }

  goToHome() {
    this.activeTab = 'home';
    this.router.navigate(['/home']);
  }

  goToHome2() {
    this.activeTab = 'home2';
    this.router.navigate(['/home2']);
  }

  goToHome3() {
    this.activeTab = 'home3';
    this.router.navigate(['/home3']);
  }

  goToHome33() {
    this.activeTab = 'home33';
    this.router.navigate(['/home33']);
  }

  goToHome4() {
    this.activeTab = 'home4';
    this.router.navigate(['/home4']);
  }

  goToService() {
    this.activeTab = 'service';
    this.router.navigate(['/service']);
  }

  goToIntro() {
    this.activeTab = 'intro';
    this.router.navigate(['/intro']);
  }

  goToIntro2() {
    // this.router.navigate(['/intro2']);
    // this.activeTab = 'intro2';
    this.activeTab = 'home';
    this.router.navigate(['/home']);
  }

  goToCompare() {
    this.activeTab = 'compare';
    this.router.navigate(['/compare']);
  }

  goToSearch() {
    this.activeTab = 'search';
    this.router.navigate(['/search']);
  }

  goToOffers() {
    this.activeTab = 'offers';
    this.router.navigate(['/offers']);
  }

  goToSettings(item) {
    this.activeTab = 'settings';
    const name = (this.util.userInfo.first_name + '-' + this.util.userInfo.last_name).toLowerCase();
    this.router.navigate(['user', name, item]);
  }

  goToAccount() {
    this.activeTab = 'account';
    this.router.navigate(['/account']);
  }

  goToCart() {
    this.activeTab = 'cart';
    this.router.navigate(['/cart']);
  }

  goToShop() {
    this.activeTab = 'shop';
    this.router.navigate(['shop']);
  }

  goToCalculator() {
    this.activeTab = 'calculator';
    this.router.navigate(['calculator']);
  }

  goToBooking() {
    this.activeTab = 'booking';
    this.router.navigate(['booking']);
  }

  getAddress() {
    const location = localStorage.getItem('address');
    if (location && location != null && location !== 'null') {
      return location.length > 30 ? location.slice(0, 30) + '....' : location;;
    }
    return this.util.translate('Choose your Location');
  }

  goToHelp() {
    this.activeTab = 'help';
    this.router.navigate(['help']);
  }

  goToFaqs() {
    this.activeTab = 'faq';
    this.router.navigate(['faq']);
  }

  goToAbout() {
    this.activeTab = 'about';
    this.router.navigate(['about']);
  }

  goToblogs() {
    this.activeTab = 'blog';
    this.router.navigate(['blog']);
  }

  goToVideos() {
    this.activeTab = 'videos';
    this.router.navigate(['videos']);
  }

  goToContact() {
    this.activeTab = 'contact';
    this.router.navigate(['contact']);
  }

  goToWarranty(){
    this.activeTab = 'warranty';
    this.router.navigate(['warranty']);
  }

  scroll = (): void => {
    let posY = document.body.scrollTop;
    let scrollHeigth;

    scrollHeigth = 50;
    if (posY >= scrollHeigth) {
      document.body.style.setProperty('--header-section-bkg-color', this.selectedTheme.properties['--header-section-bkg-color']);
    } else if (posY < scrollHeigth) {
      document.body.style.setProperty('--header-section-bkg-color', "transparent");
    }
  }
}
