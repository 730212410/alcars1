
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { OwlOptions } from 'ngx-owl-carousel-o';
import { ApiService } from 'src/app/services/api.service';
import { UtilService } from 'src/app/services/util.service';
import * as featuredCarouselThemes from 'src/app/shared/featured-carousel/featured-carousel.themes';
import * as bookingThemes from 'src/app/shared/booking/booking.themes';
import * as blogThemes from 'src/app/shared/blog/blog.themes';
import * as installmentThemes from 'src/app/shared/installment/installment.themes';
import * as pickerThemes from 'src/app/shared/picker/picker.themes';
import * as itemsQueryThemes from 'src/app/shared/items-query/items-query.themes';
import { Theme } from 'src/app/interfaces/theme';
import { formatNumber } from '@angular/common';

// fullscreen gallery
import { AsyncPipe } from '@angular/common';
import { GalleryModule, Gallery, GalleryItem, ImageItem } from 'ng-gallery';
import { Lightbox } from 'ng-gallery/lightbox';

@Component({
  selector: 'app-compare',
  templateUrl: './compare.component.html',
  styleUrls: ['./compare.component.scss']
})
export class CompareComponent implements OnInit {

  featuredCarouselTheme: Theme = featuredCarouselThemes.theme1;
  bookingTheme: Theme = bookingThemes.theme3;
  blogTheme: Theme = blogThemes.theme1;
  installmentTheme: Theme = installmentThemes.intro2;
  itemsQueryTheme: Theme = itemsQueryThemes.intro2;
  pickerTheme: Theme = pickerThemes.theme4;

  public radioModel: string = 'Left';
  lng: any = 'en';

  // full screen gallery
  galleryRef1: any;
  galleryRef2: any;
  galleryId1: any = "car1gallery";
  galleryId2: any = "car2gallery";
  galleryItems1: GalleryItem[];
  galleryItems2: GalleryItem[];

  /**
   * Car 1 properties
   */
  carId1: any = '';
  selectedColorItem1: any;
  galleryImages1: any = '';
  images1: any = '';
  pdfLink1: any = '';
  carInfo1: any;
  colorsList1: any;

  featuresList1: any[] = [];
  featuresList1_safety: any[] = [];
  featuresList1_interior: any[] = [];
  featuresList1_exterior: any[] = [];

  drive_modes1: string;

  /**
  * Car 2 properties
  */
  carId2: any = '';
  selectedColorItem2: any;
  galleryImages2: any = '';
  images2: any = '';
  pdfLink2: any = '';
  carInfo2: any;
  colorsList2: any;

  featuresList2: any[] = [];
  featuresList2_safety: any[] = [];
  featuresList2_interior: any[] = [];
  featuresList2_exterior: any[] = [];

  drive_modes2: string;
  show_car_selector:boolean = false;

  customOptions: OwlOptions = {
    autoplay: true,
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    dots: true,
    navSpeed: 700,
    nav: false,
    responsive: {
      0: {
        items: 1
      },
    },
  }

  customOptionTestimonial: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    dots: false,
    navSpeed: 700,
    nav: false,
    responsive: {
      0: {
        items: 3
      },
    },
  };


  apiCalled: boolean;

  constructor(private router: Router,
    public util: UtilService,
    public api: ApiService,
    private navParam: ActivatedRoute,

    // full screen gallery
    public gallery: Gallery,
    public lightbox: Lightbox
  ) {
    this.lng = this.util.lng();

    this.navParam.queryParams.subscribe((params) => {
      const carId = params['carId'];
      if (carId) {
        this.apiCalled = false;
        this.carId1 = this.navParam.snapshot.paramMap.get('carId');
        this.show_car_selector = true;
        this.getCarInfo1(carId);
      } else {
        this.apiCalled = true;
      }
    });
  }

  ngOnInit(): void {
    this.galleryRef1 = this.gallery.ref(this.galleryId1);
    this.galleryRef2 = this.gallery.ref(this.galleryId2);
  }

  openCar(id: any) {
    console.log('open car', id);
    this.router.navigate(['car-detail', id]);
  }

  openGalley(index: number, galleryId) {
    this.lightbox.open(index, galleryId, {
      // panelClass: 'fullscreen',
      hasBackdrop: false
    });
  }

  /**
   * Car 1 functions
   */

  getCarInfo1(carID: any) {
    this.apiCalled = false;
    this.util.start();
    this.api.post('v1/cars/getById', { "id": carID }).then((data: any) => {
      console.log(data);
      this.apiCalled = true;
      if (data && data.status == 200) {
        this.carInfo1 = data.data;
        this.pdfLink1 = data.data.brochure;
        this.images1 = data.data.images;
        this.colorsList1 = data.data.colors;

        for (var colorItem of this.colorsList1) {
          colorItem.images = this.util.getItemImagesList(colorItem.images)
        }

        this.images1 = this.util.getItemImagesList(this.images1);
        this.galleryImages1 = this.images1;

        // FullScreen gallery
        this.galleryItems1 = [];
        for (var image of this.galleryImages1) {
          this.galleryItems1.push(new ImageItem({ src: this.api.mediaURL + image, thumb: this.api.mediaURL + image }),)
        }
        this.galleryRef1.load(this.galleryItems1);

        let driveModesList = this.util.getItemImagesList(data.data.drive_modes);
        this.drive_modes1 = '';
        for (var i = 0; i < driveModesList?.length; i++) {
          let mode = driveModesList[i];
          this.drive_modes1 += mode.title_en;
          if (i < driveModesList.length - 1) this.drive_modes1 += ", ";
        }

        if (this.colorsList1.length > 0) {
          this.pickColor1(this.colorsList1[0]);
        }

        this.featuresList1 = data.data.features_data;
        this.featuresList1_safety = this.featuresList1.filter((x) => x.type == 1);
        this.featuresList1_interior = this.featuresList1.filter((x) => x.type == 2);
        this.featuresList1_exterior = this.featuresList1.filter((x) => x.type == 3);

      }
      this.util.stop();
    }, error => {
      console.log('Error', error);
      this.apiCalled = true;
      this.util.apiErrorHandler(error);
    }).catch(error => {
      console.log('Err', error);
      this.apiCalled = true;
      this.util.apiErrorHandler(error);
    });
  }

  onSelectCar1(eventData: { id: string }) {
    console.log("onSelectCar1" + eventData.id);
    this.getCarInfo1(eventData.id);
  }

  pickColor1(colorItem: any) {
    this.selectedColorItem1 = colorItem;
    this.images1 = this.selectedColorItem1.images;
  }

  downloadPdf1(id: any) {
    window.location.href = this.api.pdfURL + this.pdfLink1;
  }

  removeCar1() {
    console.log('removeCar1');
    this.carId1 = null;
    this.carInfo1 = null;
  }

  /**
   * Car 2 functions
   */

  getCarInfo2(carID: any) {
    this.apiCalled = false;
    this.util.start();
    this.api.post('v1/cars/getById', { "id": carID }).then((data: any) => {
      console.log(data);
      this.apiCalled = true;
      if (data && data.status == 200) {
        this.carInfo2 = data.data;
        this.pdfLink2 = data.data.brochure;
        this.images2 = data.data.images;
        this.colorsList2 = data.data.colors;

        for (var colorItem of this.colorsList2) {
          colorItem.images = this.util.getItemImagesList(colorItem.images)
        }

        this.images2 = this.util.getItemImagesList(this.images2);
        this.galleryImages2 = this.images2;

        // FullScreen gallery
        this.galleryItems2 = [];
        for (var image of this.galleryImages2) {
          this.galleryItems2.push(new ImageItem({ src: this.api.mediaURL + image, thumb: this.api.mediaURL + image }),)
        }
        this.galleryRef2.load(this.galleryItems2);

        let driveModesList = this.util.getItemImagesList(data.data.drive_modes);
        this.drive_modes2 = '';
        for (var i = 0; i < driveModesList?.length; i++) {
          let mode = driveModesList[i];
          this.drive_modes2 += mode.title_en;
          if (i < driveModesList.length - 1) this.drive_modes2 += ", ";
        }

        if (this.colorsList2.length > 0) {
          this.pickColor2(this.colorsList2[0]);
        }

        this.featuresList2 = data.data.features_data;
        this.featuresList2_safety = this.featuresList2.filter((x) => x.type == 1);
        this.featuresList2_interior = this.featuresList2.filter((x) => x.type == 2);
        this.featuresList2_exterior = this.featuresList2.filter((x) => x.type == 3);
      }
      this.util.stop();
    }, error => {
      console.log('Error', error);
      this.apiCalled = true;
      this.util.apiErrorHandler(error);
    }).catch(error => {
      console.log('Err', error);
      this.apiCalled = true;
      this.util.apiErrorHandler(error);
    });
  }

  onSelectCar2(eventData: { id: string }) {
    console.log("onSelectCar2" + eventData.id);
    this.getCarInfo2(eventData.id);
  }

  pickColor2(colorItem: any) {
    this.selectedColorItem2 = colorItem;
    this.images2 = this.selectedColorItem2.images;
  }

  downloadPdf2(id: any) {
    window.location.href = this.api.pdfURL + this.pdfLink2;
  }

  removeCar2() {
    console.log('removeCar2');
    this.carId2 = null;
    this.carInfo2 = null;
  }
}
