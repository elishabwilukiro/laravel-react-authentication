# Full-Stack Authentication System 
- Technologies: Laravel 11 + React Vite + MySQL

### Overview
- A modern, full-stack authentication system built with Laravel 11 (API backend with Laravel Sanctum), React + Vite (frontend SPA), and MySQL. It features user registration, login, protected routes, inline validation handling, and toast notifications with timed redirects.
- Also Assigned to roles and departments

### Backend
- Framework: Laravel 11
- Authentication: Laravel Sanctum (Token-based API Authentication)
- Database: MySQL 8.0+
- PHP Version: PHP 8.2+

### Frontend
- Library: React 18+
- Build Tool: Vite
- Routing: React Router DOM
- HTTP Client: Axios
- Notifications: React Toastify

### Features
- User Registration & Validation: Validates full name, unique email address, password length, password confirmation, and Terms & Conditions agreement.
- Secure Password Hashing: Uses Laravel's Hash::make() for secure credential storage.
- Duplicate Submission Prevention: Disables form actions while API requests are in flight.
- Inline & Toast Feedback: Displays clean inline errors for validation failures and toast alerts with automatic 5-second redirect to the login page upon successful registration.
- Token-Based Authentication: Issues and revokes Sanctum personal access tokens for authenticated sessions.

