
import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import * as moment from 'moment';
import { Theme } from 'src/app/interfaces/theme';
import { ApiService } from 'src/app/services/api.service';
import { UtilService } from 'src/app/services/util.service';
import * as installmentThemes from 'src/app/shared/installment/installment.themes';
import * as itemsQueryThemes from 'src/app/shared/items-query/items-query.themes';
import * as blogThemes from 'src/app/shared/blog/blog.themes';
import * as featuredCarouselThemes from 'src/app/shared/featured-carousel/featured-carousel.themes';

@Component({
  selector: 'app-home4',
  templateUrl: './home4.component.html',
  styleUrls: ['./home4.component.scss'],
})
export class Home4Component implements OnInit {

  installmentTheme: Theme = installmentThemes.home4;
  itemsQueryTheme: Theme = itemsQueryThemes.theme2;
  blogTheme: Theme = blogThemes.theme4;
  featuredCarouselTheme: Theme = featuredCarouselThemes.theme1;

  lng: any = 'en';
  autocomplete1: { 'query': string };
  autocompleteItems1: any = [];
  GoogleAutocomplete;
  geocoder: any;

  blogs: any;
  constructor(
    private router: Router,
    public util: UtilService,
    public api: ApiService
  ) {
    this.lng = this.util.lng();
  }

  ngOnInit(): void {
  }
}
