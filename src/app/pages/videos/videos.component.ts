
import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import { Theme } from 'src/app/interfaces/theme';
import { ApiService } from 'src/app/services/api.service';
import { UtilService } from 'src/app/services/util.service';
import * as videosThemes from 'src/app/shared/videos/videos.themes';

@Component({
  selector: 'app-videos-page',
  templateUrl: './videos.component.html',
  styleUrls: ['./videos.component.scss'],
})
export class VideosComponent implements OnInit {

  videosTheme: Theme = videosThemes.theme1;

  constructor(
    private router: Router,
    public util: UtilService,
    public api: ApiService
  ) {}

  ngOnInit(): void {
  }
}
