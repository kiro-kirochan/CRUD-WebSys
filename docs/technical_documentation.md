# Technical Documentation: Web Systems & Technologies Final Project

## 1. Project Overview

- **Original Project Title:** Hospital-Management-System
- **Original Authors/Source:** [kishan0725/Hospital-Management-System (GitHub)](https://github.com/kishan0725/Hospital-Management-System)
- **Module Scope:** The scope of this recreated module is limited to the **Doctor Management Module** (Admin-facing). This subsystem handles the creation, directory rendering, updating, and cancellation/deletion of doctor profiles, including their medical credentials, specialization, and consulting tariffs.
- **Rationale:** The Doctor Management module was chosen because it represents a critical relational core of any Hospital Management System. Appointments, patients, and diagnoses all pivot around the available medical staff. 
  
  Technically, recreating this module addresses the core CRUD challenges:
  1. Safe form validation (both client-side and database constraints).
  2. Live database queries (filtering and searching multiple text fields).
  3. Relational integrity and password safety.
  4. Safe UI state preservation in a single-page application (SPA) compared to full-page PHP refreshes.

---

## 2. Technology Stack

| Layer | Technology | Version | Rationale |
| :--- | :--- | :--- | :--- |
| **Frontend Framework** | React | 18.x | Enables a dynamic, component-driven SPA interface. Eliminates full-page reloads and provides smooth state management. |
| **Styling** | Bootstrap | 5.3.3 | Offers mobile-first, grid-aligned, pre-styled responsive components (cards, tables, modals) with Google Fonts for premium typography. |
| **Backend Framework**| Laravel | 11.x | Provides a lightweight, secure REST API, automatic query injection protection, robust middleware, and form request validation. |
| **Database** | MySQL | 8.0 | High-performance relational database suited for structured patient, doctor, and calendar schemas. |
| **Additional Libraries**| FontAwesome / Fetch | 6.5.x | High-quality icons for UI signals; standard web fetch APIs for server data serialization. |

---

## 3. Database Design

```mermaid
erDiagram
    doctors {
        bigint id PK
        varchar name "100"
        varchar email "100 - UNIQUE"
        varchar password "255"
        varchar specialization "100"
        decimal docFees "10,2"
        timestamp created_at
        timestamp updated_at
    }
```

### Table Schema Details (`doctors`):
- **`id`** (`bigint`, Primary Key, Auto-Increment): Unique identifier for each doctor.
- **`name`** (`varchar(100)`, Not Null): Doctor's full name (including title prefixes).
- **`email`** (`varchar(100)`, Unique, Not Null): Login credential and point of contact.
- **`password`** (`varchar(255)`, Not Null): Securely hashed (bcrypt) credential.
- **`specialization`** (`varchar(100)`, Not Null): Medical department alignment (e.g. Cardiology, Neurology).
- **`docFees`** (`decimal(10,2)`, Not Null): Consultation price per visit.
- **`created_at` / `updated_at`** (`timestamp`, Nullable): Default Eloquent tracking timestamps.

---

## 4. Module Features

### Create (Doctor Registration)
- **Form Validation Rules:**
  - `name`: Must be present, string format, max 100 characters.
  - `email`: Must be present, valid syntax (RFC format), unique inside the database table, max 100 characters.
  - `password`: Must be present, min 6 characters.
  - `specialization`: Must be selected from the predefined list.
  - `docFees`: Must be present, numeric value, and greater than or equal to 0.
- **Error Handling:** Form submission triggers a frontend validation check. If validation fails locally, UI forms flag the field in red with assistive alert messages. If server-side constraints fail (e.g. email duplication), the Laravel API returns a `422 Unprocessable Entity` status. The React frontend intercepts this response, parses the errors dictionary, and highlights the corresponding fields.

### Read (Doctor Directory Listing)
- **Search Capabilities:** A text filter box query runs a live SQL comparison query (`LIKE %search%`) on both doctor name and email.
- **Filter Capabilities:** A dropdown selector isolates doctors matching a single chosen specialization.
- **State Integration:** The frontend triggers immediate listing fetches asynchronously when typing keywords or selecting categories, preventing form reset problems.

### Update (Doctor Profile Modification)
- **Confirmation & Setup:** Clicking the edit button loads the doctor's record into the form. When updating:
  - Email uniqueness check ignores the doctor's own ID (`Rule::unique('doctors')->ignore($doctor->id)`).
  - The password field is optional. If left blank, the database keeps the original password hash untouched.

### Delete (Profile Revocation)
- **Safety Measures:** Clicking the delete button does not trigger an immediate database request. Instead, it prompts a **Bootstrap 5 Modal confirmation dialog** asking the administrator to review the deletion. 
- **DB Integrity:** Only when clicking **"Confirm Delete"** inside the warning modal is a `DELETE` HTTP request dispatched to the API.

---

## 5. Comparison with Original Implementation

| Aspect | Original Implementation | Recreated Implementation (Modernized) |
| :--- | :--- | :--- |
| **Architecture** | Server-side rendered PHP script files with inline queries. | Separated React 18 Single Page Application and Laravel 11 REST API. |
| **Security** | Plaintext or MD5 passwords; raw SQL queries vulnerable to SQL injection (e.g., CVE-2025-63512 in `admin-panel1.php`). | BCrypt hashed passwords; Laravel Eloquent ORM queries automatically preventing SQL injection. |
| **User Experience (UX)** | Full page reload on search, CRUD operations, or filter changes. | Async background API requests with instant UI refresh; Bootstrap 5 micro-animations. |
| **Validation** | Basic HTML5 inputs or post-submit redirections. | Dual-layer validation (Reactive client-side + Laravel model-validator with highlighted inputs). |
| **Error Handling** | Silent failures or generic PHP errors outputting raw database exceptions. | Clean JSON status responses (`201`, `422`, `500`) mapped to interactive notifications. |

---

## 6. Individual Reflection

### Interpreting Original Author Logic
The original application, written in native procedural PHP, structured database operations inside single scripts (e.g., `admin-panel.php`). This layout combined logic (handling POST requests) directly with HTML rendering. While easy to read for beginners, it resulted in duplicate code, weak session checks, and security gaps such as SQL Injection vulnerabilities in deleting records.

### Technical Challenges
Reorganizing a single-file procedure into a modern MVC + API model presented some interesting challenges:
1. **Handling CSRF & Validation Responses:** React components do not naturally process HTML redirection. We had to ensure the Laravel backend returns pure JSON responses and map validation arrays correctly in React state.
2. **SPA Routing:** Serving React components through Laravel's router required setting up a catch-all route rule (`routes/web.php`) that forwards non-API URLs to the Blade views wrapper.

### Future Improvements
1. **Role-Based Access Control (RBAC):** Introduce JWT or Laravel Sanctum token auth to protect administrative endpoints, ensuring only validated admins can write or modify doctor profiles.
2. **Soft Deletes:** Implement Laravel's `SoftDeletes` trait on the `Doctor` model to archive records instead of hard-deleting them, preserving historic booking relationships.
