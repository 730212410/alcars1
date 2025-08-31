
import { Component, OnInit } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import * as moment from 'moment';
import { ApiService } from 'src/app/services/api.service';
import { UtilService } from 'src/app/services/util.service';

@Component({
  selector: 'app-blog',
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.scss']
})
export class BlogComponent implements OnInit {
  list: any[] = [];
  apiCalled: boolean = false;
  lng: any;
  constructor(
    public api: ApiService,
    public util: UtilService,
    private router: Router
  ) {
    this.lng = this.util.lng();
    this.api.get('v1/blogs/getPublic').then((data: any) => {
      console.log(data);
      this.apiCalled = true;
      if (data && data.status && data.status == 200 && data.data) {
        this.list = data.data;
      }
    }, error => {
      console.log(error);
      this.apiCalled = true;
      this.util.errorMessage(this.util.translate('Something went wrong'));
    }).catch(error => {
      console.log(error);
      this.apiCalled = true;
      this.util.errorMessage(this.util.translate('Something went wrong'));
    });
  }

  ngOnInit(): void {
  }

  goToBlogDetail(item) {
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
    if(this.lng == 'ar'){
      return (item.short_content_ar.length > 50) ? item.short_content_ar.slice(0, 50) + '...' : item.short_content_ar;
    }else{
      return (item.short_content_en.length > 50) ? item.short_content_en.slice(0, 50) + '...' : item.short_content_en;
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
