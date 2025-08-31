
import { AfterViewInit, Component, Input, OnInit, ElementRef } from '@angular/core';
import { NavigationEnd, NavigationExtras, Router } from '@angular/router';
import { ApiService } from 'src/app/services/api.service';
import { UtilService } from 'src/app/services/util.service';
import { Theme } from 'src/app/interfaces/theme';
import * as themes from './footer.themes';
import * as moment from 'moment';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent implements OnInit , AfterViewInit{

  @Input('theme') selectedTheme: Theme;

  lng: any = 'en';

  constructor(
    private router: Router,
    public util: UtilService,
    public api: ApiService,
    private elementRef: ElementRef
  ) {
    this.lng = this.util.lng();

    // change footer theme dynamically
    this.router.events.pipe(filter(event => event instanceof NavigationEnd)).subscribe((event: any) => {
      // console.log("footer selected theme" + this.selectedTheme.name);
      if(this.router.url === '/home4' || this.router.url === '/home3' || this.router.url === '/intro' || this.router.url === '/intro2'  ){
        this.selectedTheme = themes.theme4;
      }else{
        this.selectedTheme = themes.theme4;
      }
      this.setTheme();
    });
  }

  ngOnInit(): void {
  }

  ngAfterViewInit(): void {
    this.setTheme();
  }

  setTheme(): void {
    let theme :Theme = this.selectedTheme ?? themes.theme2;
    this.util.applyThemeGlobally(theme, this.elementRef);
  }

  getCopyright() {
    return moment().format('YYYY');
  }

  goToHome() {
    this.router.navigate(['/home']);
  }

  goToAccount() {
    this.router.navigate(['/account']);
  }

  goToPrivacy() {
    this.router.navigate(['/privacy-policy']);
  }

  goToContact() {
    this.router.navigate(['/contact']);
  }

  goToAbout() {
    this.router.navigate(['/about']);
  }

  goToFaqs() {
    this.router.navigate(['/faq']);
  }

  goToNotice() {
    this.router.navigate(['/notice']);
  }

  goToCookies() {
    this.router.navigate(['/cookie']);
  }

  blogs() {
    this.router.navigate(['blog']);
  }

  goToHelp() {
    this.router.navigate(['/help']);
  }

  goToTracker() {
    this.router.navigate(['/tracker']);
  }

  goToHome4() {
    this.router.navigate(['/home4']);
  }

  whatsapp(){
    
  }
}
