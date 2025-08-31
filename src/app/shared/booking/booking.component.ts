
import { AfterViewInit, Component, Input, OnInit, ElementRef } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import { ApiService } from 'src/app/services/api.service';
import { UtilService } from 'src/app/services/util.service';
import { Theme } from 'src/app/interfaces/theme';
import * as themes from './booking.themes';
import * as moment from 'moment';

@Component({
  selector: 'app-booking',
  templateUrl: './booking.component.html',
  styleUrls: ['./booking.component.scss']
})
export class BookingComponent implements OnInit , AfterViewInit{

  @Input('theme') selectedTheme: Theme;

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
  firstname : any ;
  lastname : any ;
  email : any ;
  date : any ;

  formResponse: any;
  formErrors : string[];

  constructor(
    private router: Router,
    public util: UtilService,
    public api: ApiService,
    private elementRef: ElementRef
  ) {
    this.lng = this.util.lng();
    this.getBrandsList();
    this.getCarsByQuery(null, null, null);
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
    this.api.post_private('v1/models/getByBrandId', {"brand_id": brandId, 'test_drive': 1}).then((data: any) => {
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
    this.carsList = [];
    this.api.post_private('v1/cars/getByQuery', {"model_id": modelId , "brand_id": brandId, "category_id": categoryId, 'test_drive': 1}).then((data: any) => {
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

  updateDate(dateObject) {
    console.log(dateObject.value);
    this.date = moment(dateObject.value).format('YYYY-MM-DD HH:mm:SS')
    console.log("date: " + this.date);
  }

  onActionBtnClicked() {
    //todo 
    // submit test flight book
    console.log('onActionBtnClicked');
    const brand = this.selectedbrands.length > 0 ? this.selectedbrands[0].id : null ;
    const model = this.selectedModels.length > 0 ? this.selectedModels[0].id : null ;
    const catogery = this.selectedcategories.length > 0 ? this.selectedcategories[0].id : null ;
    const car = this.selectedCars.length > 0 ? this.selectedCars[0].id : null ;

    this.formErrors = [];
    // if(brand == null){
    //   this.formErrors.push(this.util.translate("Brand is Invalid"));
    // }
    // if(model == null){
    //   this.formErrors.push(this.util.translate("Model is Invalid"));
    // }
    if(car == null){
      this.formErrors.push(this.util.translate("Car is Invalid"));
    }
    // if(catogery == null){
    //   this.formErrors.push(this.util.translate("Catogery is Invalid"));
    // }
    if(this.phone == null){
      this.formErrors.push(this.util.translate("Phone is Invalid"));
    }
    // if(this.username == null){
    //   this.formErrors.push(this.util.translate("User Name is Invalid"));
    // }
    if(this.firstname == null){
      this.formErrors.push(this.util.translate("firstname is Invalid"));
    }
    if(this.lastname == null){
      this.formErrors.push(this.util.translate("lastname is Invalid"));
    }
    // if(this.email == null){
    //   this.formErrors.push(this.util.translate("Email is Invalid"));
    // }

    if (this.formErrors.length > 0) return;

    this.util.start();
    if(this.date == undefined) this.date=null;

    this.api.post_private('v1/bookings/create', {"model_id": model , "brand_id": brand, "category_id": catogery, "car_id": car, "phone": this.phone, "username": this.firstname + ' ' + this.lastname, "email": this.email, date: this.date }).then((data: any) => {
      this.util.stop();
        if (data && data.status && data.status == 200 && data.success) {
        if (data.data) {
          this.formResponse  = "sent";
        }
      }
    }, error => {
      console.log('Error', error);
      if(error && error.error && error.error.message){
        this.formErrors.push(this.util.translate(error.error.message));
      }else if(error && error.error ){
        this.formErrors.push(this.util.translate(error.error.error));
      }
      this.util.apiErrorHandler(error);
    }).catch(error => {
      console.log('Err', error);
      if(error && error.error && error.error.message){
        this.formErrors.push(this.util.translate(error.error.message));
      }else if(error && error.error && error.error.error){
        this.formErrors.push(this.util.translate(error.error.error));
      }
      this.util.apiErrorHandler(error);
    }); 

  }
}
