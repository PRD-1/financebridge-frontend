# FinanceBridge AG — Frontend

Angular 19 onboarding UI for FinanceBridge AG, a fantasy German private bank.

## What This Is

The customer-facing onboarding interface connecting to the FinanceBridge AG Spring Boot backend. Built with reactive forms, JWT token handling, and a navy/gold brand design system.

## Customer Journey

1. Customer visits the Welcome page and fills out the interest form
2. Backend saves the customer and sends a branded email with a signed JWT link
3. Customer clicks the link, lands on the Personal Information page
4. JWT token is read from the URL and sent via Authorization Bearer header
5. Backend validates the token, saves personal information, sends confirmation email
6. Customer is redirected to the Thank You page with a contextual message

## Features

- Reactive Forms with validation
- HttpClient connected to Spring Boot REST API
- JWT token sent as Authorization Bearer header
- Three-page routing: Welcome, Personal Information, Thank You
- Optional preferred name, confirmation email addressed personally
- Navy and gold brand design system

## Stack

- Angular 19
- TypeScript
- Reactive Forms
- HttpClient
- Angular Router

## Running Locally

```bash
npm install
ng serve
```

Ensure the backend is running on port 8081.

## Backend Repository

https://github.com/PRD-1/financebridge-ag
