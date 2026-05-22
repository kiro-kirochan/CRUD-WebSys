# Hospital Management System - Doctor CRUD Module

A modern, responsive, and secure implementation of the **Doctor Management CRUD Module** inspired by [kishan0725/Hospital-Management-System](https://github.com/kishan0725/Hospital-Management-System). Rebuilt using **React 18** (Frontend Single Page Application), **Laravel 11** (Robust REST API Backend), **Bootstrap 5** (Premium styling and layouts), and **MySQL** (Relational Database).

This project complies with the **Web Systems and Technologies Final Project/Exam** guidelines.

---

## 🛠️ Technology Stack
- **Frontend SPA:** React 18 (using Vite for bundling)
- **Styling:** Bootstrap 5 (plus Google Font *Outfit* and *FontAwesome 6*)
- **Backend API:** Laravel 11 (PHP 8.2+)
- **Database:** MySQL 8.0
- **HTTP Client:** Axios / Fetch API

---

## 📂 Project Structure
```text
hms-doctor-crud/
├── app/
│   ├── Http/Controllers/
│   │   └── DoctorController.php     # REST API Controller (Validation, Store, Update, Destroy)
│   └── Models/
│       └── Doctor.php               # Eloquent Model (Mass-assignment protection & castings)
├── database/
│   └── migrations/
│       └── 2026_05_22_000000_create_doctors_table.php  # Database Schema Migrations
├── resources/
│   ├── js/
│   │   ├── components/
│   │   │   ├── DeleteModal.jsx      # Confirmation Dialog
│   │   │   ├── DoctorForm.jsx       # Validation & Form Handling (Create/Edit)
│   │   │   └── DoctorList.jsx       # Doctor Directory Table with Live Search & Filters
│   │   ├── App.jsx                  # Main SPA State Coordinator & Routing
│   │   └── main.jsx                 # React SPA bootstrapping
│   └── views/
│       └── app.blade.php            # Root blade serving the React SPA container
├── routes/
│   ├── api.php                      # REST API Endpoint declarations
│   └── web.php                      # SPA Catch-all Routing
├── docs/
│   └── technical_documentation.md   # Final Exam Submission Documentation
├── database.sql                     # SQL Script for raw import with seed data
├── package.json                     # NPM Dependencies & Build script configs
├── vite.config.js                   # Vite React compilation pipeline config
└── README.md                        # Step-by-step Setup instructions (This File)
```

---

## ⚡ Step-by-Step Installation & Run Guide

### Prerequisite Checklist
Ensure you have the following installed on your machine:
- **PHP** (>= 8.2) & **Composer**
- **Node.js** (>= 18) & **npm**
- **MySQL Server** (or XAMPP with MySQL running)

---

### Step 1: Clone & Configure Workspace
Move the project folder into your environment or project folder. If you are running locally inside XAMPP or a custom workspace:
1. Open your terminal in the directory.
2. Initialize and configure the environment:
   ```bash
   cp .env.example .env
   ```
3. Open `.env` and configure your database parameters:
   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=myhmsdb
   DB_USERNAME=root
   DB_PASSWORD=your_mysql_password
   ```

---

### Step 2: Database Initialization (Choose Option A or B)

#### Option A: Raw SQL Import (Recommended for Quick Standalone Setup)
1. Open your MySQL client (e.g., phpMyAdmin, HeidiSQL, or MySQL CLI).
2. Import the `database.sql` file:
   ```bash
   mysql -u root -p < database.sql
   ```
   *(This automatically creates the `myhmsdb` database, sets up the schema, and inserts 5 mock doctors).*

#### Option B: Laravel Artisan Migrations
1. Create a database named `myhmsdb` manually in MySQL.
2. In your terminal, run the migrations:
   ```bash
   php artisan migrate
   ```

---

### Step 3: Install PHP Dependencies & Generate App Key
Run the following commands in the root of the project:
```bash
composer install
php artisan key:generate
```

---

### Step 4: Install Node.js Dependencies & Compile Assets
Build the Vite assets for React compilation:
```bash
npm install
# Compile and start Vite asset server (for development)
npm run dev
```

---

### Step 5: Start the Laravel Local Server
In a separate terminal window, start the Laravel backend service:
```bash
php artisan serve
```
By default, the server runs on `http://127.0.0.1:8000`.

Open your browser and navigate to `http://localhost:8000` to interact with the modern Hospital Management System.

---

## 🩺 CRUD Features Walkthrough

1. **Create Doctor Profile:** Click **"Add New Doctor"** on the dashboard. Fill out the registration form. Form validation will check for empty names, bad email structure, and ensure passwords are at least 6 characters. If you enter an email that is already registered, Laravel will catch it and flag it dynamically in red under the input block.
2. **Search and Filter:** Use the top bar text field to live search for doctors by name or email. Toggle the **"All Specializations"** dropdown list to instantly isolate cardiologists, neurologists, etc.
3. **Update Doctor Details:** Click the blue edit icon on any row to modify details. Password changes are optional during editing; leaving it blank retains their old credential safely.
4. **Delete Doctor Profile:** Click the red trash icon on any doctor's row. A custom Bootstrap modal dialog will interrupt, requesting you confirm the action. Once confirmed, the profile is permanently deleted and the list is updated instantly.
