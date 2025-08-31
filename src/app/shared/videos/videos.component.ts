
import { Component, OnInit, ViewEncapsulation, ViewChild, ElementRef, AfterViewInit, Input } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import { ApiService } from 'src/app/services/api.service';
import { UtilService } from 'src/app/services/util.service';
import { Theme } from 'src/app/interfaces/theme';
import * as themes from './videos.themes';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-videos',
  templateUrl: './videos.component.html',
  styleUrls: ['./videos.component.scss'],
})
export class VideosComponent implements OnInit, AfterViewInit {
  videosList = [];
  videosList_large = [];

  @Input('theme') selectedTheme: Theme;

  blogs: any;
  constructor(
    private router: Router,
    public util: UtilService,
    public api: ApiService,
    private elementRef: ElementRef,
    private readonly domSanitizer: DomSanitizer
  ) {

  }

  ngOnInit(): void {

  }

  ngAfterViewInit() {
    this.setTheme();
    this.getAllVideos();
  }

  setTheme(): void {
    // console.log('selected theme: ' + this.selectedTheme.name);
    let theme: Theme = this.selectedTheme ?? themes.theme1;
    this.util.applyTheme(theme, this.elementRef);
  }

  getAllVideos() {
    // this.util.start();
    this.api.get('v1/videos/getAll').then((data: any) => {
      // this.util.stop();
      if (data && data.status && data.status == 200 && data.success) {
        console.log(">>>>>", data);
        if (data.data.length > 0) {
          this.videosList = data.data;
          for (var videoItem of this.videosList) {
            videoItem.video_en = this.domSanitizer.bypassSecurityTrustResourceUrl(videoItem.video_en);
          }
          this.videosList_large = [];
          this.videosList_large = [this.videosList[0]];

        } else {
          this.videosList = [];
          this.videosList_large = [];
        }
      }
    }, error => {
      console.log('Error', error);
      if (error && error.error && error.error.message) {
      } else if (error && error.error) {
      }
      this.util.apiErrorHandler(error);
    }).catch(error => {
      console.log('Err', error);
      if (error && error.error && error.error.message) {
      } else if (error && error.error) {
      }
      this.util.apiErrorHandler(error);
    });
  }

  onItemDetail(itemId: any) {
    console.log('open item ' + itemId);
    this.router.navigate(['car-detail', itemId]);
  }
}
