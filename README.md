# Rental Management System – Frontend

- **Student:** NSHUTI Dorothy
- **Student ID:** 27129
- **Project:** Rental Management System (React + Vite Frontend)
- **Course:** INSY 8322 Web Technology and Internet (AUCA) – Lecturer: Patrick DUSHIMIMANA

## Backend repository
https://github.com/NSHUTI-5/-rental-management-system-backend

## How to run the project

### 1. Start the Backend (Spring Boot + PostgreSQL)
```bash
cd rental-management-system-backend
mvn spring-boot:run
```
The API runs on `http://localhost:8080`.

### 2. Start the Frontend (React + Vite)
```bash
cd rental-management-system-frontend
npm install
npm run dev
```
The frontend runs on `http://localhost:5173`.

## Features implemented (R1–R14)
- **Part A:** Axios API configuration, six service files, layout with left sidebar, Home page, 404 page.
- **Part B:** Maintenance skills CRUD, Buildings CRUD + free buildings filter, Tenants CRUD, Tenant search by last name.
- **Part C:** Caretakers CRUD, Caretaker detail page with tenants, assigning maintenance skills, changing building.
- **Part D:** Leases list + status filter + colored statuses, Create lease form, status transition buttons and delete.
- **Part E:** Lease detail page with rent payment form (for SIGNED leases), Tenant rent payment history and deletion.
