import {Component, OnInit} from '@angular/core';
import { FormControl, FormGroup, Validators} from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import {HttpClient} from '@angular/common/http';
import {ActivatedRoute, Router} from '@angular/router';

@Component({
  selector: 'app-personal-information',
  imports: [ReactiveFormsModule],
  templateUrl: './personal-information.html',
  styleUrl: './personal-information.css',
})
export class PersonalInformation implements OnInit  {

  constructor(private httpClient: HttpClient, private activatedRoute: ActivatedRoute, private router: Router) {}

  personalInfoForm = new FormGroup({
    bevorzugterName: new FormControl(''),
    geburtsdatum : new FormControl('', Validators.required),
    nationalitaet  : new FormControl('', Validators.required),
    telefonnummer :  new FormControl('', Validators.required),
    ausweisTyp: new FormControl('', Validators.required),
    ausweisNummer : new FormControl('', Validators.required)
  });

  token: string | null = null;
  ngOnInit() {
    this.token = this.activatedRoute.snapshot.queryParamMap.get('token');
  }

  submit() {
    const headers = { 'Authorization': `Bearer ${this.token}` };
    this.httpClient.post(
      `http://localhost:8081/api/financebridge/personalInformation`,
      this.personalInfoForm.value,
      { headers }
    ).subscribe(() => {
      this.router.navigate(['/thank-you'], { queryParams: { type: 'information' } });
    });
  }
}
