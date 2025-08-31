
import { AfterViewInit, Component, Input, OnInit, ElementRef, Output, EventEmitter } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import { ApiService } from 'src/app/services/api.service';
import { UtilService } from 'src/app/services/util.service';
import { Theme } from 'src/app/interfaces/theme';
import * as themes from './picker.themes';

@Component({
  selector: 'app-picker',
  templateUrl: './picker.component.html',
  styleUrls: ['./picker.component.scss']
})
export class PickerComponent implements OnInit , AfterViewInit{

  @Input('theme') selectedTheme: Theme;
  @Input('item-name') itemName : any;
  @Output() notifyCarSelection = new EventEmitter<{ id: string }>();

  lng: any = 'en';

  modelsList: any[] = [];
  selectedModels = [];

  brandsList: any[] = [];
  selectedbrands = [];

  categoriesList: any[] = [];
  selectedcategories = [];

  carsList: any[] = [];
  selectedCars = [];

  phone : any ;
  username : any ;
  email : any ;

  formResponse: any;
  formErrors : string[];

  constructor(
    private router: Router,
    public util: UtilService,
    public api: ApiService,
    private elementRef: ElementRef,
  ) {
    this.lng = this.util.lng();
    this.getBrandsList();
  }

  ngOnInit(): void {
  }

  ngAfterViewInit(): void {
    this.setTheme();
  }

  setTheme(): void {
    let theme :Theme = this.selectedTheme ?? themes.theme2;
    this.util.applyTheme(theme, this.elementRef);
  }

  getBrandsList() {
    this.api.get_private('v1/brands/getAll').then((data: any) => {
        if (data && data.status && data.status == 200 && data.success) {
        if (data.data.length > 0) {
          this.brandsList = data.data;
        }
      }
    }, error => {
      this.util.apiErrorHandler(error);
    }).catch(error => {
      this.util.apiErrorHandler(error);
    });
  }

  getModelsByBrandId(brandId:any) {
    this.api.post_private('v1/models/getByBrandId', {"brand_id": brandId}).then((data: any) => {
      if (data && data.status && data.status == 200 && data.success) {
        if (data.data.length > 0) {
          this.modelsList = data.data;
        }
      }
    }, error => {
      this.util.apiErrorHandler(error);
    }).catch(error => {
      this.util.apiErrorHandler(error);
    });   
  }

  getCarsByQuery(brandId:any, modelId:any, categoryId:any) {
    this.api.post_private('v1/cars/getByQuery', {"model_id": modelId , "brand_id": brandId, "category_id": categoryId}).then((data: any) => {
        if (data && data.status && data.status == 200 && data.success) {
        if (data.data.length > 0) {
          this.carsList = data.data;
        }
      }
    }, error => {
      this.util.apiErrorHandler(error);
    }).catch(error => {
      this.util.apiErrorHandler(error);
    });   
  }

  getcategoriesByModelId(modelId:any) {

    this.api.post_private('v1/categories/getByModelId', {"model_id": modelId}).then((data: any) => {
      if (data && data.status && data.status == 200 && data.success) {
        if (data.data.length > 0) {
          this.categoriesList = data.data;
        }
      }
    }, error => {
      this.util.apiErrorHandler(error);
    }).catch(error => {
      this.util.apiErrorHandler(error);
    });   
  }

  OnselectBrand(event: any) {
    this.modelsList = [];
    this.selectedModels = [];
    this.selectedcategories = [];
    const ids = this.selectedbrands.map((x: any) => x.id);
    this.getModelsByBrandId(ids);
  }

  OnselectModel(event: any) {
    this.categoriesList = [];
    this.selectedcategories = [];
    const ids = this.selectedModels.map((x: any) => x.id);
    // this.getcategoriesByModelId(ids);
    const brand = this.selectedbrands.length > 0 ? this.selectedbrands[0].id : null ;
    const model = this.selectedModels.length > 0 ? this.selectedModels[0].id : null ;
    const catogery = this.selectedcategories.length > 0 ? this.selectedcategories[0].id : null ;
    this.getCarsByQuery(brand, model, catogery);
  }

  OnselectCategory(event: any) {
    const ids = this.selectedcategories.map((x: any) => x.id);
    // this.getAllServices(ids);
  }

  onActionBtnClicked() {
    const brand = this.selectedbrands.length > 0 ? this.selectedbrands[0].id : null ;
    const model = this.selectedModels.length > 0 ? this.selectedModels[0].id : null ;
    const catogery = this.selectedcategories.length > 0 ? this.selectedcategories[0].id : null ;
    const car = this.selectedCars.length > 0 ? this.selectedCars[0].id : null ;

    this.formErrors = [];
    if(brand == null){
      this.formErrors.push(this.util.translate("Brand is Invalid"));
    }
    if(model == null){
      this.formErrors.push(this.util.translate("Model is Invalid"));
    }
    if(car == null){
      this.formErrors.push(this.util.translate("Car is Invalid"));
    }

    if(this.formErrors.length > 0) return;

    this.util.start();

    this.api.post_private('v1/cars/getByQuery', {"model_id": model , "brand_id": brand, "category_id": catogery, "car_id": car}).then((data: any) => {
        if (data && data.status && data.status == 200 && data.success) {
        console.log(">>>>>", data);
        if (data.data.length > 0) {
          let selectedcarId = data.data[0].id;
          console.log("selectedcarId", selectedcarId);
          this.notifyCarSelection.emit({ id: selectedcarId })
        }
      }
    }, error => {
      console.log('Error', error);
      this.util.apiErrorHandler(error);
      this.util.stop();
    }).catch(error => {
      console.log('Err', error);
      this.util.apiErrorHandler(error);
      this.util.stop();
    });   
  }
}
