
import { AfterViewInit, Component, Input, OnInit, ElementRef } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import { ApiService } from 'src/app/services/api.service';
import { UtilService } from 'src/app/services/util.service';
import { Theme } from 'src/app/interfaces/theme';
import * as themes from './blog.themes';
import * as moment from 'moment';

@Component({
  selector: 'app-blog',
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.scss']
})
export class BlogComponent implements OnInit, AfterViewInit {

  @Input('theme') selectedTheme: Theme;

  lng: any = 'en';
  blogs: any;

  constructor(
    private router: Router,
    public util: UtilService,
    public api: ApiService,
    private elementRef: ElementRef
  ) {
    this.lng = this.util.lng();
  }

  ngOnInit(): void {
  }

  ngAfterViewInit(): void {
    this.setTheme();
    this.getBlogs();
  }

  setTheme(): void {
    let theme: Theme = this.selectedTheme ?? themes.theme2;
    this.util.applyTheme(theme, this.elementRef);
  }

  getBlogs() {
    this.api.get('v1/blogs/getTop').then((data: any) => {
      console.log(data);
      if (data && data.status == 200) {
        this.blogs = data.data;
      }
    }, error => {
      console.log(error);
      this.util.errorMessage(this.util.translate('something went wrong'));
    }).catch((error: any) => {
      console.log(error);
      this.util.errorMessage(this.util.translate('something went wrong'));
    });
  }

  goToBlogs(item) {
    console.log(item);
    const param: NavigationExtras = {
      queryParams: {
        id: item.id,
        title: this.lng == 'ar' ? item.title_ar.replace(/\s+/g, '-').toLowerCase() : item.title_en.replace(/\s+/g, '-').toLowerCase()
      }
    }
    this.router.navigate(['/blog-detail'], param);
  }

  getContent(item) {
    if (this.lng == 'ar') {
      return (item.short_content_ar.length > 300) ? item.short_content_ar.slice(0, 300) + '...' : item.short_content_ar;
    } else {
      return (item.short_content_en.length > 300) ? item.short_content_en.slice(0, 300) + '...' : item.short_content_en;
    }
  }

  getDate(item) {
    return moment(item).format('DD');
  }

  getMonth(item) {
    return moment(item).format('MMM');
  }

  getYear(item) {
    return moment(item).format('YYYY');
  }
}
