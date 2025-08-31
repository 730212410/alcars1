
import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import { Theme } from 'src/app/interfaces/theme';
import { ApiService } from 'src/app/services/api.service';
import { UtilService } from 'src/app/services/util.service';
import * as installmentThemes from 'src/app/shared/installment/installment.themes';

@Component({
  selector: 'app-calculator-page',
  templateUrl: './calculator.component.html',
  styleUrls: ['./calculator.component.scss'],
})
export class CalculatorComponent implements OnInit {

  installmentTheme: Theme = installmentThemes.intro2;

  constructor(
    private router: Router,
    public util: UtilService,
    public api: ApiService
  ) {}

  ngOnInit(): void {
  }
}
