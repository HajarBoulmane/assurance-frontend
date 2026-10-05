# Assurance Management System (Frontend)

## Description

This project is a **frontend web application built with Angular** for managing an insurance system.

It is part of a full-stack architecture using **Spring Boot (backend)** and **Angular (frontend)**.

The application allows users to interact with an insurance platform where they can manage:

* Clients
* Insurance contracts (Auto, Health, Housing)
* Payments related to contracts

The frontend communicates with a REST API backend via HTTP requests.

---

## Architecture

* **Frontend:** Angular
* **Backend:** Spring Boot REST API
* **Communication:** REST (JSON over HTTP)

---

## Features

### Client Management

* Create new clients
* View list of clients
* Manage client information

### Contract Management

* Auto insurance contracts
* Health insurance contracts
* Housing insurance contracts
* Track contract status (`VALID`, `IN_PROGRESS`, etc.)

### Payment Management

* Add payments for contracts
* Track payment history
* Different payment types (monthly, annual, etc.)

---

## Tech Stack

* Angular
* TypeScript
* HTML / CSS
* RxJS
* Angular Services (`HttpClient`)
* Spring Boot REST API (backend)

---

## Project Structure

```text
src/
├── app/
│   ├── components/
│   ├── services/
│   │   ├── client.service.ts
│   │   ├── contract.service.ts
│   │   └── payment.service.ts
│   ├── models/
│   ├── pages/
│   └── app.module.ts
├── assets/
├── environments/
```

---

## Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/HajarBoulmane/assurance-frontend.git
cd assurance-frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the application

```bash
ng serve
```

Then open:

```text
http://localhost:4200
```

---

## Backend Connection

Make sure the Spring Boot backend is running on:

```text
http://localhost:8080
```

Update the API URLs inside the Angular services if needed.

---

## API Communication Example

```typescript
getClients(): Observable<Client[]> {
  return this.http.get<Client[]>(`${this.apiUrl}/clients`);
}
```

---

## Academic Context

This project was developed as part of the module:

**Architecture JEE & Middleware – ENSET Mohammedia**
