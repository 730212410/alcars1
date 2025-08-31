
import { AfterViewInit, Component, Input, OnInit, ElementRef, ViewChild } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import { ApiService } from 'src/app/services/api.service';
import { UtilService } from 'src/app/services/util.service';
import { Theme } from 'src/app/interfaces/theme';
import * as themes from './installment.themes';
import * as $ from 'jquery';

@Component({
  selector: 'app-installment',
  templateUrl: './installment.component.html',
  styleUrls: ['./installment.component.scss']
})
export class InstallmentComponent implements OnInit, AfterViewInit {

  @Input('theme') selectedTheme: Theme;

  lng: any = 'en';

  modelsList: any[] = [];
  selectedModels = [];

  brandsList: any[] = [];
  selectedbrands = [];

  categoriesList: any[] = [];
  selectedcategories = [];

  yearsList: any[] = [];
  selectedYears = [];

  monthsList: any[] = [];
  selectedMonths = [];

  jobsList: any[] = [];
  selectedJobs = [];

  typesList: any[] = [];
  selectedTypes = [];

  carsList = [];
  selectedCars = [];

  downPayment: number;

  monthlyInstallment: number;

  formErrors: string[];

  vehiclePriceSliderValue: any = 17000;
  fundingRatioSliderValue: any = 30;
  durationSliderValue: any = 2;
  interestSliderValue: any = 9;

  selectedFundingAgency: string = 'bindar';
  fundingAgenciesList: any = [{ id: 1, title_en: 'Bindar', title_ar: 'بندار', value: 'bindar' }, { id: 1, title_en: 'Safwa', title_ar: 'صفوة', value: 'safwa' }];

  constructor(
    private router: Router,
    public util: UtilService,
    public api: ApiService,
    private elementRef: ElementRef
  ) {
    this.lng = this.util.lng();
    this.getBrandsList();
    setTimeout(() => {
      this.yearsList = [{ id: 1, title: '2025', value: '2025' }, { id: 2, title: '2024', value: '2024' }, { id: 3, title: '2023', value: '2023' }, { id: 4, title: '2022', value: '2022' }, { id: 5, title: '2021', value: '2021' }, { id: 6, title: '2020', value: '2020' }];
      this.typesList = [{ id: 1, title_ar: 'New', title_en: 'جديد', value: 'new' }, { id: 2, title_ar: 'Old', title_en: 'قديم', value: 'old' }];
      this.monthsList = [{ id: 1, title_en: '12 Month', title_ar: '١٢ شهر', value: '12' }, { id: 1, title_en: '24 Month', title_ar: '٢٤ شهر', value: '24' }, { id: 1, title_en: '36 Month', title_ar: '٣٦ شهر', value: '36' }, { id: 1, title_en: '48 Month', title_ar: '٤٨ شهر', value: '48' }, { id: 1, title_en: '60 Month', title_ar: '٦٠ شهر', value: '60' }, { id: 1, title_en: '72 Month', title_ar: '٧٢ شهر', value: '72' }, { id: 1, title_en: '84 Month', title_ar: '٨٤ شهر', value: '84' }, { id: 1, title_en: '96 Month', title_ar: '٩٦ شهر', value: '96' }];
      this.jobsList = [{ id: 1, title_ar: 'طبيب', title_en: 'Doctor', value: 'doctor' },];
    }, 0);
  }

  ngOnInit(): void {
  }

  ngAfterViewInit(): void {
    this.setTheme();
    // $(".lbl").fitText(0.38);

  }

  setTheme(): void {
    let theme: Theme = this.selectedTheme ?? themes.intro2;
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

  getModelsByBrandId(brandId: any) {
    this.api.post_private('v1/models/getByBrandId', { "brand_id": brandId }).then((data: any) => {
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

  getcategoriesByModelId(modelId: any) {

    this.api.post_private('v1/categories/getByModelId', { "model_id": modelId }).then((data: any) => {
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

  getCarsByQuery(brandId: any, modelId: any, categoryId: any) {
    this.api.post_private('v1/cars/getByQuery', { "model_id": modelId, "brand_id": brandId, "category_id": categoryId }).then((data: any) => {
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

  OnselectBrand(event: any) {
    this.modelsList = [];
    this.selectedModels = [];
    this.selectedcategories = [];
    const ids = this.selectedbrands.map((x: any) => x.id);
    this.getModelsByBrandId(ids);
  }

  OnselectModel(event: any) {
    this.carsList = [];
    this.selectedCars = [];
    const ids = this.selectedModels.map((x: any) => x.id);
    // this.getcategoriesByModelId(ids);
    const brand = this.selectedbrands.length > 0 ? this.selectedbrands[0].id : null;
    const model = this.selectedModels.length > 0 ? this.selectedModels[0].id : null;
    // const catogery = this.selectedcategories.length > 0 ? this.selectedcategories[0].id : null ;
    this.getCarsByQuery(brand, model, null);
  }

  OnselectCategory(event: any) {
    const ids = this.selectedcategories.map((x: any) => x.id);
    // this.getAllServices(ids);
  }

  scrollToResults() {
    setTimeout(function() {
      document.querySelector('#installment-result').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  }

  onActionBtnClicked() {
    console.log('onActionBtnClicked');
    const brand = this.selectedbrands.length > 0 ? this.selectedbrands[0].id : null;
    const model = this.selectedModels.length > 0 ? this.selectedModels[0].id : null;
    const catogery = this.selectedcategories.length > 0 ? this.selectedcategories[0].id : null;
    const car = this.selectedCars.length > 0 ? this.selectedCars[0].id : null;
    const year = this.selectedYears.length > 0 ? this.selectedYears[0].value : null;
    const months = this.selectedMonths.length > 0 ? this.selectedMonths[0].value : null;
    const job = this.selectedJobs.length > 0 ? this.selectedJobs[0].value : null;
    const downPayment = this.downPayment;

    this.formErrors = [];
    /*
    if (brand == null) {
      this.formErrors.push(this.util.translate("Brand is Invalid"));
    }
    if (model == null) {
      this.formErrors.push(this.util.translate("Model is Invalid"));
    }
    // if(catogery == null){
    //   this.formErrors.push(this.util.translate("Catogery is Invalid"));
    // }
    // if(year == null){
    //   this.formErrors.push(this.util.translate("Year is Invalid"));
    // }
    if (car == null) {
      this.formErrors.push(this.util.translate("Car Category is Invalid"));
    }
    if (months == null) {
      this.formErrors.push(this.util.translate("Months is Invalid"));
    }
    if (job == null) {
      this.formErrors.push(this.util.translate("Job is Invalid"));
    }
    if (downPayment == null) {
      this.formErrors.push(this.util.translate("downPayment is Invalid"));
    }
    */
    if (this.formErrors.length > 0) return;

    this.util.start();

    // vehiclePriceSliderValue: any = 1000000;
    // fundingRatioSliderValue: any = 30;
    // durationSliderValue: any = 2;
    // interestSliderValue: any = 9;
  
    // selectedFundingAgency: string = 'bindar';

    // this.api.post_private('v1/cars/calculateInstallment', { "currency": this.util.currency() , "model_id": model, "brand_id": brand, "category_id": catogery, "car_id": car, "year": year, "months": months, "job": job, "down_payment": downPayment }).then((data: any) => {
    this.api.post_private('v1/cars/calculateInstallment', 
    {
      "currency": this.util.currency() ,
      "vehicle_price": this.vehiclePriceSliderValue,
      "funding_ratio": this.fundingRatioSliderValue,
      "duration": this.durationSliderValue,
      "interest": this.interestSliderValue,
      "funding_agency": this.selectedFundingAgency,
    }
    ).then((data: any) => {
        this.util.stop();
      if (data && data.status && data.status == 200 && data.success) {
        if (data.data) {
          this.monthlyInstallment = data.data;
          this.scrollToResults();
        }
      }
    }, error => {
      this.util.stop();
      console.log('Error', error);
      if (error && error.error && error.error.message) {
        this.formErrors.push(this.util.translate(error.error.message));
      } else if (error && error.error) {
        this.formErrors.push(this.util.translate(error.error.error));
      }
      this.util.apiErrorHandler(error);
    }).catch(error => {
      this.util.stop();
      console.log('Err', error);
      if (error && error.error && error.error.message) {
        this.formErrors.push(this.util.translate(error.error.message));
      } else if (error && error.error && error.error.error) {
        this.formErrors.push(this.util.translate(error.error.error));
      }
      this.util.apiErrorHandler(error);
    });

  }
}
