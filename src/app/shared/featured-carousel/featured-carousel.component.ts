
import { Component, OnInit, ViewEncapsulation, ViewChild, ElementRef, AfterViewInit, Input } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import { ApiService } from 'src/app/services/api.service';
import { UtilService } from 'src/app/services/util.service';
import { Theme } from 'src/app/interfaces/theme';
import * as themes from './featured-carousel.themes';
import { OwlOptions } from 'ngx-owl-carousel-o';

@Component({
  selector: 'app-featured-carousel',
  templateUrl: './featured-carousel.component.html',
  styleUrls: ['./featured-carousel.component.scss'],
})
export class FeaturedCarouselComponent implements OnInit, AfterViewInit {
  carsList = [];
  carsList0 = [];

  @Input('theme') selectedTheme: Theme;
  lng: any = "en";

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

  categoriesList: any[] = [];
  selectedCategory: any;
  selectedCategories: any[] = [];
  fuelTypeList: any[] = [{ id: 1, title_ar: 'وقود', title_en: 'Fuel', value: 'fuel' }, { id: 2, title_ar: 'كهربائي', title_en: 'Electric', value: 'electric' }, { id: 2, title_ar: 'هيبرد', title_en: 'Hybrid', value: 'hybrid' }];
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

  ngAfterViewInit() {
    this.setTheme();
    this.getCarsByQuery();
    // this.getTypes();
  }

  setTheme(): void {
    // console.log('selected theme: ' + this.selectedTheme.name);
    let theme :Theme = this.selectedTheme ?? themes.theme1;
    this.util.applyTheme(theme, this.elementRef);
  }

  getTypes() {
    this.api.get_private('v1/types/getAll').then((data: any) => {
      if (data && data.status && data.status == 200 && data.success) {
        console.log(">>>>>", data);
        if (data.data.length > 0) {
          this.categoriesList = data.data;
          this.selectedCategory = this.categoriesList[0];
        }
      }
    }, error => {
      console.log('Error', error);
      this.util.apiErrorHandler(error);
    }).catch(error => {
      console.log('Err', error);
      this.util.apiErrorHandler(error);
    });
  }

  getCarsByQuery() {
    // this.util.start();
    this.api.post_private('v1/cars/getByQuery', { "model_id": null, "brand_id": null, "category_id": null, "year": null }).then((data: any) => {
      // this.util.stop();
      if (data && data.status && data.status == 200 && data.success) {
        console.log(">>>>>", data);
        if (data.data.length > 0) {
          this.carsList = data.data;
          for(var car of this.carsList){
            car.images = this.util.getItemImagesList(car.images);
          }
          this.carsList0= this.carsList;
          this.pickCategory(this.selectedCategory);
        } else {
          this.carsList = [];
          this.carsList0 = [];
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

  pickCategory(categoryItem: any){
    // console.log('pickCategory '+ categoryItem.id);
    this.selectedCategory = categoryItem;
    this.selectedCategories = [categoryItem];
    var carsFilteredList = this.carsList0.filter((car) => car.type_id == categoryItem.id);
    this.carsList = carsFilteredList; 
  }

  OnselectCategory(event: any) {
    const ids = this.selectedCategories.map((x: any) => x.id);
    if(ids.length > 0 && this.categoriesList.length > 0){
      console.log('OnselectCategory '+ ids[0]);
      this.pickCategory(this.categoriesList[ ids[0]-1 ]);
    }
  }

  goToAllVehicles() {
    this.router.navigate(['/home4']);
  }
}
