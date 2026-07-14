import { Component } from '@angular/core';
import { Router } from '@angular/router';
import {Anrede} from '../shared/anrede';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {HttpClient} from '@angular/common/http';
import {CustomerType} from '../shared/customertype';



@Component({
  selector: 'app-welcome',
  imports: [ReactiveFormsModule],
  templateUrl: './welcome.html',
  styleUrl: './welcome.css',
})
export class Welcome {
  constructor(private httpClient: HttpClient, private router: Router) {}

  anredeOptions = Object.values(Anrede);
  customerTypeOptions = Object.values(CustomerType);
  interestInfoForm = new FormGroup({
    anrede: new FormControl('', Validators.required),
    vorname: new FormControl('', Validators.required),
    nachname: new FormControl('', Validators.required),
    customerType: new FormControl('', Validators.required),
    email : new FormControl('', Validators.required)
  });
  goToNextStep() {
    this.httpClient.post("http://localhost:8081/api/financebridge/interest", this.interestInfoForm.value).subscribe((response) => {
      this.router.navigate(['/thank-you'], {queryParams: {type: 'interest'}});
    });
}

  clear() {
      this.interestInfoForm.reset();
  }
}
