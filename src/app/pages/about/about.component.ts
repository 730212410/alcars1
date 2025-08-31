
import { AfterViewInit, Component, OnInit } from '@angular/core';
import { ApiService } from 'src/app/services/api.service';
import { UtilService } from 'src/app/services/util.service';
import {AppComponent} from 'src/app/app.component';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent implements OnInit , AfterViewInit {
  content_ar: any;
  content_en: any;
  loaded: boolean;
  lng: any;
  selectedCard:number = 0;

  settings: any;
  about_widget1_title_ar : any = '';
  about_widget1_title_en : any = '';
  about_widget1_body_ar : any = '';
  about_widget1_body_en : any = '';

  about_widget2_title_ar : any = '';
  about_widget2_title_en : any = '';
  about_widget2_body_ar : any = '';
  about_widget2_body_en : any = '';

  constructor(
    public api: ApiService,
    public util: UtilService
  ) {
    this.lng = this.util.lng();
    this.loaded = false;
    this.getPageInfo();
    this.getSettings();

  }

  ngAfterViewInit(): void {
  }

  getPageInfo() {
    const param = {
      id: 1
    };
    console.log('param', param);
    this.api.post_private('v1/pages/getContent', param).then((data: any) => {
      this.loaded = true;
      if (data && data.status && data.status == 200 && data.data) {
        this.content_ar = data.data.content_ar;
        this.content_en = data.data.content_en;
      }
    }, error => {
      console.log(error);
      this.util.errorMessage(this.util.translate('Something went wrong'));
      this.loaded = true;
    }).catch(error => {
      console.log(error);
      this.util.errorMessage(this.util.translate('Something went wrong'));
      this.loaded = true;
    });
  }


  getSettings() {
    console.log('get settings');
    this.api.get('v1/settings/getDefault').then((data: any) => {
      console.log(data);
      if (data && data.status && data.status == 200 && data.data && data.data.settings) {
         this.settings = data.data.settings;
      
      }
    }, error => {
     
    }).catch((error: any) => {

    });
  }

  ngOnInit(): void {
  }

  setSelectedCard(no: number){
    this.selectedCard = no;
  }

}
