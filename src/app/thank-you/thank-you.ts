import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-thank-you',
  imports: [],
  templateUrl: './thank-you.html',
  styleUrl: './thank-you.css',
})
export class ThankYou implements OnInit {
  message: string = '';

  constructor(private activatedRoute: ActivatedRoute) {}

  ngOnInit() {
    const type = this.activatedRoute.snapshot.queryParamMap.get('type');
    if (type === 'interest') {
      this.message = "We've received your interest. Please check your email for the next steps to complete your onboarding.";
    } else {
      this.message = "Your personal information has been saved. Our team will contact you with further steps.";
    }
  }
}
