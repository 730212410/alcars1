
import { AfterViewInit, Component, Input, OnInit, ElementRef } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import { ApiService } from 'src/app/services/api.service';
import { UtilService } from 'src/app/services/util.service';
import { Theme } from 'src/app/interfaces/theme';
import * as themes from './items-query.themes';

@Component({
  selector: 'app-items-query',
  templateUrl: './items-query.component.html',
  styleUrls: ['./items-query.component.scss']
})
export class ItemsQueryComponent implements OnInit, AfterViewInit {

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

  itemsList = [];

  downPayment: number;

  monthlyItemsQuery: number;

  formErrors: string[];
  fuelTypeList: any[] = [{ id: 1, title_ar: 'وقود', title_en: 'Fuel', value: 'fuel' }, { id: 2, title_ar: 'كهربائي', title_en: 'Electric', value: 'electric' }, { id: 2, title_ar: 'هيبرد', title_en: 'Hybrid', value: 'hybrid' }];

  constructor(
    private router: Router,
    public util: UtilService,
    public api: ApiService,
    private elementRef: ElementRef
  ) {
    this.lng = this.util.lng();
    this.getBrandsList();
    this.getTypesList();
   
  }

  ngOnInit(): void {
  }

  ngAfterViewInit(): void {
    this.setTheme();
    this.onActionBtnClicked();
    setTimeout(() => {
      this.yearsList = [{ id: 1, title: '2025', value: '2025' }, { id: 2, title: '2024', value: '2024' }, { id: 3, title: '2023', value: '2023' }, { id: 4, title: '2022', value: '2022' }, { id: 5, title: '2021', value: '2021' }, { id: 6, title: '2020', value: '2020' }];
      // this.typesList = [{ id: 1, title_ar: 'New', title_en: 'جديد', value: 'new' }, { id: 2, title_ar: 'Old', title_en: 'قديم', value: 'old' }];
      this.monthsList = [{ id: 1, title_en: '12 Month', title_ar: '١٢ شهر', value: '12' }, { id: 1, title_en: '24 Month', title_ar: '٢٤ شهر', value: '24' }, { id: 1, title_en: '36 Month', title_ar: '٣٦ شهر', value: '36' }, { id: 1, title_en: '48 Month', title_ar: '٤٨ شهر', value: '48' }, { id: 1, title_en: '60 Month', title_ar: '٦٠ شهر', value: '60' }, { id: 1, title_en: '72 Month', title_ar: '٧٢ شهر', value: '72' }, { id: 1, title_en: '84 Month', title_ar: '٨٤ شهر', value: '84' }, { id: 1, title_en: '96 Month', title_ar: '٩٦ شهر', value: '96' }];
      this.jobsList = [{ id: 1, title_ar: 'طبيب', title_en: 'Doctor', value: 'doctor' },];
    }, 0);
  }

  setTheme(): void {
    let theme: Theme = this.selectedTheme ?? themes.theme2;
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

  getTypesList() {
    this.api.get_private('v1/types/getAll').then((data: any) => {
      if (data && data.status && data.status == 200 && data.success) {
        if (data.data.length > 0) {
          this.typesList = data.data;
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

  onActionBtnClicked() {
    const brand = this.selectedbrands.length > 0 ? this.selectedbrands[0].id : null;
    const model = this.selectedModels.length > 0 ? this.selectedModels[0].id : null;
    const catogery = this.selectedcategories.length > 0 ? this.selectedcategories[0].id : null;
    const type = this.selectedTypes.length > 0 ? this.selectedTypes[0].id : null;
    const year = this.selectedYears.length > 0 ? this.selectedYears[0].title : null;

    this.formErrors = [];

    this.util.start();

    this.api.post_private('v1/cars/getByQuery', { "model_id": model, "brand_id": brand, "category_id": catogery, "type": type, "year": year }).then((data: any) => {
      this.util.stop();
      if (data && data.status && data.status == 200 && data.success) {
        // console.log(">>>>>", data);
        if (data.data.length > 0) {
          this.itemsList = data.data;
          for (var car of this.itemsList) {
            car.images = this.util.getItemImagesList(car.images);
          }

          this.selectedTheme = themes.intro2;
        } else {
          this.itemsList = [];
          this.formErrors.push(this.util.translate('Sorry, it will be available soon'));

          this.selectedTheme = themes.theme2;
        }
        this.setTheme();
      }
    }, error => {
      console.log('Error', error);
      this.util.apiErrorHandler(error);
    }).catch(error => {
      console.log('Err', error);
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
    this.getcategoriesByModelId(ids);
  }

  OnselectCategory(event: any) {
    const ids = this.selectedcategories.map((x: any) => x.id);
    // this.getAllServices(ids);
  }

  onCarDetail(itemId: any) {
    console.log('open item ' + itemId);
    this.router.navigate(['car-detail', itemId]);
  }

  onItemDetail(itemId: any) {
    console.log('open item ' + itemId);
    this.router.navigate(['car-detail', itemId]);
  }
}
