
import { AfterViewInit, Component, ElementRef, OnInit, ViewChild, ViewEncapsulation } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import * as moment from 'moment';
import { Theme } from 'src/app/interfaces/theme';
import { ApiService } from 'src/app/services/api.service';
import { UtilService } from 'src/app/services/util.service';
import * as featuredCarouselThemes from 'src/app/shared/featured-carousel/featured-carousel.themes';
import * as bookingThemes from 'src/app/shared/booking/booking.themes';
import * as blogThemes from 'src/app/shared/blog/blog.themes';
import * as installmentThemes from 'src/app/shared/installment/installment.themes';
import * as itemsQueryThemes from 'src/app/shared/items-query/items-query.themes';
import * as $ from 'jquery';
import { SlickCarouselComponent } from 'ngx-slick-carousel';
import * as videosThemes from 'src/app/shared/videos/videos.themes';

@Component({
  selector: 'app-home4',
  templateUrl: './intro2.component.html',
  styleUrls: ['./intro2.component.scss'],

})
export class Intro2Component implements OnInit, AfterViewInit {
  @ViewChild("videoPlayer1") videoPlayer1: ElementRef;
  @ViewChild("videosCarousel") videosCarousel: ElementRef;
  @ViewChild("slickModal") slickModal: SlickCarouselComponent;

  featuredCarouselTheme: Theme = featuredCarouselThemes.theme1;
  bookingTheme: Theme = bookingThemes.theme3;
  blogTheme: Theme = blogThemes.theme1;
  installmentTheme: Theme = installmentThemes.intro2;
  itemsQueryTheme: Theme = itemsQueryThemes.theme2;
  videosTheme: Theme = videosThemes.theme1;

  lng: any = 'en';
  autocomplete1: { 'query': string };
  autocompleteItems1: any = [];
  GoogleAutocomplete;
  geocoder: any;

  blogs: any;
  constructor(
    private router: Router,
    public util: UtilService,
    public api: ApiService,
    public element: ElementRef
  ) {
    this.lng = this.util.lng();
    this.getBlogs();
  }
  ngAfterViewInit(): void {
    // this.videoPlayer1.nativeElement.muted = true;
    // this.videoPlayer1.nativeElement.play();

    // play all videos in page
    let elements = this.element.nativeElement.querySelectorAll('video');
    elements.forEach(
      child => {
        child.muted = true;
        child.play();
      }
    );

    /**
     * Progress bar
     */
    this.startProgressbar();

    $('.progressBarContainer div').click(() => {
      clearInterval(this.tick);
      var goToThisIndex = $(this).find("span").data("slickIndex");
      this.slickModal.slickGoTo(goToThisIndex);
      this.startProgressbar();
    });
  }

  ngOnInit(): void {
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
        title: item.title.replace(/\s+/g, '-').toLowerCase()
      }
    }
    this.router.navigate(['/blog-detail'], param);
  }

  getContent(item) {
    return (item.short_content.length > 50) ? item.short_content.slice(0, 50) + '...' : item.short_content;
  }

  getDate(item) {
    return moment(item).format('DD');
  }

  getMonth(item) {
    return moment(item).format('MMM');
  }

  scrollToCarsSelector() {
    document.querySelector('#cars_selector').scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  scrollToActionBtn() {
    document.querySelector('#cars_selector').scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  goToHome4() {
    this.router.navigate(['/home4']);
  }

  goToAllVehicles() {
    this.router.navigate(['/home4']);
  }

  /**
   * 
   * Progress bar functions
   * 
   */

  percentTime: any;
  tick: any;
  time: any = 3;
  progressBarIndex: any = 0;

  slickInit(e) {
    console.log('slick initialized');
    // not working
    $('.progressBarContainer .progressBar').each((index) => {
      var progress = "<div class='inProgress inProgress" + index + "'></div>";
      $(this).html(progress); //doesnt work as controller work before || made manually in html temporary
      console.log('progressBar ');
    });
  }

  startProgressbar() {
    this.resetProgressbar();
    this.percentTime = 0;
    var mainContext = this;
    this.tick = setInterval(() => {
      if (($('.slider .slick-track div[data-slick-index="' + mainContext.progressBarIndex + '"]').attr("aria-hidden")) === "true") {
        mainContext.progressBarIndex = $('.slider .slick-track div[aria-hidden="false"]').data("slickIndex");
        mainContext.startProgressbar();
      } else {
        mainContext.percentTime += 1 / (mainContext.time + 0);
        $('.inProgress' + this.progressBarIndex).css({
          width: mainContext.percentTime + "%"
        });
        if (mainContext.percentTime >= 100) {
          mainContext.slickModal.slickNext();
          mainContext.progressBarIndex++;
          if (mainContext.progressBarIndex > 3) {
            mainContext.progressBarIndex = 0;
          }
          mainContext.startProgressbar();
        }
      }
    }, 5); //10
  }

  resetProgressbar() {
    $('.inProgress').css({
      width: 0 + '%'
    });
    clearInterval(this.tick);
  }
  /**
   * 
   * Progress bar functions (END)
   * 
   */

}
