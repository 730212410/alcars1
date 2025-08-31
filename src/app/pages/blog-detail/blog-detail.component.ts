
import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from 'src/app/services/api.service';
import { UtilService } from 'src/app/services/util.service';

@Component({
  selector: 'app-blog-detail',
  templateUrl: './blog-detail.component.html',
  styleUrls: ['./blog-detail.component.scss']
})
export class BlogDetailComponent implements OnInit {

  title_ar: any;
  title_en: any;
  cover_ar: any;
  cover_en: any;
  content_ar: any;
  content_en: any;
  id: any;
  loaded: boolean;
  lng: any = 'en';

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private navCtrl: Location,
    public api: ApiService,
    public util: UtilService
  ) {
    this.lng = this.util.lng();
    this.route.queryParams.subscribe((data: any) => {
      if (data && data.id) {
        this.id = data.id;
        this.loaded = false;
        this.getById();
      }
    });
  }

  getById() {
    const param = {
      id: this.id
    };

    this.api.post('v1/blogs/getDetails', param).then((data: any) => {
      console.log(data);
      this.loaded = true;
      if (data && data.status == 200) {
        const info = data.data;
        // console.log(info);
        this.title_ar = info.title_ar;
        this.title_en = info.title_en;
        this.content_ar = info.content_ar;
        this.content_en = info.content_en;
        this.cover_ar = info.cover_ar;
        this.cover_en = info.cover_en;
      } else {
        this.navCtrl.back();
        this.util.errorMessage(this.util.translate('Something went wrong'));
      }
    }).catch((error) => {
      this.loaded = true;
      console.log(error);
      this.navCtrl.back();
      this.util.errorMessage(this.util.translate('Something went wrong'));
    });
  }

  ngOnInit(): void { }

}
