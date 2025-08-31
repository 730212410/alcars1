
import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { NavigationExtras, Router } from '@angular/router';
import { Theme } from 'src/app/interfaces/theme';
import { ApiService } from 'src/app/services/api.service';
import { UtilService } from 'src/app/services/util.service';
import * as bookingThemes from 'src/app/shared/booking/booking.themes';

@Component({
  selector: 'app-booking-page',
  templateUrl: './booking.component.html',
  styleUrls: ['./booking.component.scss'],
})
export class BookingComponent implements OnInit {

  bookingTheme: Theme = bookingThemes.theme3;

  constructor(
    private router: Router,
    public util: UtilService,
    public api: ApiService
  ) {}

  ngOnInit(): void {
  }
}
