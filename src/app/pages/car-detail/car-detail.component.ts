
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { OwlOptions } from 'ngx-owl-carousel-o';
import { ApiService } from 'src/app/services/api.service';
import { UtilService } from 'src/app/services/util.service';
import * as featuredCarouselThemes from 'src/app/shared/featured-carousel/featured-carousel.themes';
import * as bookingThemes from 'src/app/shared/booking/booking.themes';
import * as blogThemes from 'src/app/shared/blog/blog.themes';
import * as installmentThemes from 'src/app/shared/installment/installment.themes';
import * as itemsQueryThemes from 'src/app/shared/items-query/items-query.themes';
import { Theme } from 'src/app/interfaces/theme';

import { AsyncPipe } from '@angular/common';
import { GalleryModule, Gallery, GalleryItem, ImageItem } from 'ng-gallery';
import { Lightbox } from 'ng-gallery/lightbox';

@Component({
  selector: 'app-car-detail',
  templateUrl: './car-detail.component.html',
  styleUrls: ['./car-detail.component.scss']
})
export class CarDetailComponent implements OnInit {

  featuredCarouselTheme: Theme = featuredCarouselThemes.theme1;
  bookingTheme: Theme = bookingThemes.theme3;
  blogTheme: Theme = blogThemes.theme1;
  installmentTheme: Theme = installmentThemes.intro2;
  itemsQueryTheme: Theme = itemsQueryThemes.intro2;

  public radioModel: string = 'Left';

  galleryId = 'imagesGallery';
  galleryItems: GalleryItem[];

  carId: any = '';
  lng: any = 'en';

  title_ar: any = '';
  title_en: any = '';
  horse_power: any = 0;
  max_torque: any = 0;
  fuel_tank_capacity: any = 0;
  fuel_type: any = 0;
  seating_capacity: any = 0;
  year_of_manufacture: any = 0;
  engine_capacity: any = 0;
  transmission_type: any = '';
  litre_100km: any = 0;
  max_speed: any = 0;
  number_of_cylinder: any = 0;
  trunk_size: any = 0;
  price: any = 0;
  images: any = '';
  active: any = 0;
  brand_id: any = 0;
  model_id: any = 0;
  category_id: any = 0;
  pdfLink: any = '';
  battery_capacity: any = 0;
  battery_distance: any = 0;
  drive_modes: any;

  selectedColorItem: any;
  galleryImages: any = '';

  featuresList: any[] = [];
  featuresList_safety: any[] = [];
  featuresList_interior: any[] = [];
  featuresList_exterior: any[] = [];

  fuelTypeList: any[] = [{ id: 1, title_ar: 'وقود', title_en: 'Fuel', value: 'fuel' }, { id: 2, title_ar: 'كهربائي', title_en: 'Electric', value: 'electric' }, { id: 2, title_ar: 'هيبرد', title_en: 'Hybrid', value: 'hybrid' }];

  relatedCarsList: any[] = [];
  reviewList: any[] = [];

  currentTab = '1';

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

  carInfo: any;
  apiCalled: boolean;
  colorsList: any;

  constructor(private router: Router,
    public util: UtilService,
    public api: ApiService,
    private navParam: ActivatedRoute,

    // full screen gallery
    public gallery: Gallery,
    public lightbox: Lightbox
  ) {
    this.lng = this.util.lng();

    if (this.navParam.snapshot.paramMap.get('id')) {
      this.apiCalled = false;
      this.carId = this.navParam.snapshot.paramMap.get('id');
      this.getCarInfo();
    }
  }

  galleryRef: any;
  ngOnInit(): void {
    this.galleryRef = this.gallery.ref(this.galleryId);
  }

  openGalley(index: number) {
    this.lightbox.open(index, this.galleryId, {
      // panelClass: 'fullscreen',
      hasBackdrop: false
    });
  }

  getCarInfo() {
    this.apiCalled = false;
    this.util.start();
    this.api.post('v1/cars/getById', { "id": this.carId }).then((data: any) => {
      console.log(data);
      this.util.stop();
      this.apiCalled = true;
      if (data && data.status == 200) {
        this.carInfo = data.data;

        this.title_ar = data.data.title_ar;
        this.title_en = data.data.title_en;
        this.brand_id = data.data.brand_id;
        this.model_id = data.data.model_id;
        this.category_id = data.data.category_id;
        this.horse_power = data.data.horse_power;
        this.max_torque = data.data.max_torque;
        this.fuel_tank_capacity = data.data.fuel_tank_capacity;
        this.fuel_type = data.data.fuel_type;
        this.seating_capacity = data.data.seating_capacity;
        this.year_of_manufacture = data.data.year_of_manufacture;
        this.engine_capacity = data.data.engine_capacity;
        this.transmission_type = data.data.transmission_type;
        this.litre_100km = data.data.litre_100km;
        this.horse_power = data.data.horse_power;
        this.max_speed = data.data.max_speed;
        this.number_of_cylinder = data.data.number_of_cylinder;
        this.trunk_size = data.data.trunk_size;
        this.price = data.data.price;
        this.pdfLink = data.data.brochure;
        this.images = data.data.images;
        this.colorsList = data.data.colors;
        this.battery_capacity = data.data.battery_capacity;
        this.battery_distance = data.data.battery_distance;
        this.colorsList = data.data.colors;
        for (var colorItem of this.colorsList) {
          colorItem.images = this.util.getItemImagesList(colorItem.images)
        }

        this.images = this.util.getItemImagesList(this.images);
        this.galleryImages = this.images;

        let driveModesList = this.util.getItemImagesList(data.data.drive_modes);
        this.drive_modes = '';
        for (var i = 0; i < driveModesList?.length; i++) {
          let mode = driveModesList[i];
          this.drive_modes += mode.title_en;
          if (i < driveModesList.length - 1) this.drive_modes += ", ";
        }

        // FullScreen gallery
        this.galleryItems = [];
        for (var image of this.galleryImages) {
          this.galleryItems.push(new ImageItem({ src: this.api.mediaURL + image, thumb: this.api.mediaURL + image }),)
        }
        this.galleryRef.load(this.galleryItems);


        if (this.colorsList.length > 0) {
          this.pickColor(this.colorsList[0]);
        }

        this.featuresList = data.data.features_data;
        this.featuresList_safety = this.featuresList.filter((x) => x.type == 1);
        this.featuresList_interior = this.featuresList.filter((x) => x.type == 2);
        this.featuresList_exterior = this.featuresList.filter((x) => x.type == 3);

        console.log(this.carInfo);
      }
    }, error => {
      console.log('Error', error);
      this.apiCalled = true;
      this.util.stop();
      this.util.apiErrorHandler(error);
    }).catch(error => {
      console.log('Err', error);
      this.apiCalled = true;
      this.util.stop();
      this.util.apiErrorHandler(error);
    });
  }

  compare(carId: any) {
    console.log('open car', carId);
    this.router.navigate(['compare'], { queryParams: { carId: carId } });
  }

  pickColor(colorItem: any) {
    this.selectedColorItem = colorItem;
    this.images = this.selectedColorItem.images;
  }

  downloadPdf(id: any) {
    window.location.href = this.api.pdfURL + this.pdfLink;
  }
}
