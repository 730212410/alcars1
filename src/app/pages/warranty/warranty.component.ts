
import { Component, OnInit, ViewChild , ElementRef} from '@angular/core';
import * as moment from 'moment';
import { ApiService } from 'src/app/services/api.service';
import { UtilService } from 'src/app/services/util.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-service',
  templateUrl: './warranty.component.html',
  styleUrls: ['./warranty.component.scss']
})
export class WarrantyComponent implements OnInit {

  lng:any;

  selectedTab: any= 'service';
  date : any ;
  service = {
    name: '',
    email: '',
    phone: '',
    model: '',
    km: '',
    status: '0',
    date: null
  };
  constructor(
    public util: UtilService,
    public api: ApiService
  ) {
    // console.log('general', this.util.general);
    this.lng = util.lng();
  }

  ngOnInit(): void {
  }
  submit() {
    console.log('service', this.service);
    if (this.service.name == '' || this.service.email == '' || this.service.phone == '') {
      this.util.errorMessage(this.util.translate('all fields are required'));
      alert(this.util.translate('all fields are required'));
      return false;
    }
    this.service.date = this.date;
    const emailfilter = /^[\w._-]+[+]?[\w._-]+@[\w.-]+\.[a-zA-Z]{2,6}$/;
    if (!emailfilter.test(this.service.email)) {
      this.util.errorMessage(this.util.translate('Please enter valid email'));
      alert(this.util.translate('Please enter valid email'));
      return false;
    }
    this.util.start();
    this.api.post('v1/services/create', this.service).then((data: any) => {
      this.util.stop();
      if (data && data.status && data.status == 200 && data.data) {
        const param = {
          id: data.data.id,
          mediaURL: this.api.mediaURL,
          subject: this.util.translate('New Mail Request Received'),
          thank_you_text: this.util.translate('You have received new mail'),
          header_text: this.util.translate('New Service Details'),
          email: this.util.general.email,
          from_mail: this.service.email,
          from_username: this.service.name,
          from_message: " ",
          to_respond: this.util.translate('We have received your request, we will respond on your issue soon')
        };
        console.log(param);
        /*
        this.api.post('v1/sendMailToAdmin', param).then((data: any) => {
          console.log(data);
        }, error => {
          console.log(error);
        });
        */

        this.service.email = '';
        this.service.name = '';
        this.service.phone = '';
        this.service.model = '';
        this.service.km = '';
        this.service.date = null;
        if (data && data.status == 200) {
          this.success();
        } else {
          this.util.errorMessage(this.util.translate('Something went wrong'));
        }
      }
    }, error => {
      console.log(error);
      this.util.stop();
      this.util.errorMessage(this.util.translate('Something went wrong'));
    });
  }

  success() {
    const Toast = Swal.mixin({
      toast: true,
      position: 'bottom-end',
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
    });

    Toast.fire({
      icon: 'success',
      title: this.util.translate('message sent successfully')
    });
  }

  openServiceTab(){
    this.selectedTab= 'service';
  }

  openSalesTab(){
    this.selectedTab= 'sales';

  }

  updateDate(dateObject) {
    console.log(dateObject.value);
    this.date = moment(dateObject.value).format('YYYY-MM-DD HH:mm:SS')
    console.log("date: " + this.date);
  }

}
