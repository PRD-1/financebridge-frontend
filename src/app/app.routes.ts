import { Routes } from '@angular/router';
import { Welcome } from './welcome/welcome';
import {PersonalInformation} from './personal-information/personal-information';
import { ThankYou } from './thank-you/thank-you';
export const routes: Routes = [
  {path:'', component: Welcome},
  {path:'personal-information', component: PersonalInformation},
  {path: 'thank-you', component: ThankYou}
];

