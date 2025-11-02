# Insurance Aggregator MVP — Cursor Prompts (AgunaSolutions)

This document provides **step-by-step Cursor prompts**, **Supabase schema**, and **template structures** for building the MVP. Paste each prompt into Cursor sequentially for modular development.

---

## 🧩 1. PROJECT SETUP

### 🎯 Goal
Initialize a clean, modular Next.js + Supabase project with Tailwind and ShadCN/UI.

### 💬 Prompt
```
Create a new Next.js (TypeScript) app for an Insurance Aggregator MVP.
Use Tailwind CSS and ShadCN/UI components for styling.
Integrate Supabase for authentication, database, and storage.
Setup environment variables:
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY
Create folders:
  /components
  /pages
  /lib
  /hooks
  /types
  /services
Add a professional layout with Navbar (Home, Plans, Compare, Login) and Footer.
```
---

## 🔐 2. AUTHENTICATION MODULE

### 🎯 Goal
Allow users to sign up, log in, and maintain sessions.

### 💬 Prompt
```
Implement Supabase email/password authentication.
Create pages: /login, /signup, /profile.
After login redirect to /dashboard.
Create an AuthContext to share user session globally.
Use Supabase client with persistent login.
```
---

## 🧾 3. SUPABASE DATABASE SCHEMA

### 💬 SQL Schema
```sql
-- Insurance Types
create table insurance_types (
  id bigint generated always as identity primary key,
  name text not null,
  description text,
  created_at timestamptz default now()
);

-- Insurance Plans
create table insurance_plans (
  id bigint generated always as identity primary key,
  type_id bigint references insurance_types(id),
  provider_name text not null,
  coverage_amount numeric,
  premium numeric,
  benefits text[],
  created_at timestamptz default now()
);

-- Quotes
create table quotes (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id),
  plan_id bigint references insurance_plans(id),
  input_data jsonb,
  premium_value numeric,
  status text default 'requested',
  created_at timestamptz default now()
);

-- Payments
create table payments (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id),
  plan_id bigint references insurance_plans(id),
  amount numeric,
  transaction_id text,
  status text default 'pending',
  created_at timestamptz default now()
);

-- KYC Records
create table kyc_records (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id),
  doc_type text,
  doc_url text,
  verified boolean default false,
  created_at timestamptz default now()
);
```
---

## 📄 4. INSURANCE LISTING PAGE

### 💬 Prompt
```
Create /plans page that fetches all plans from Supabase.
Display in responsive cards with provider name, coverage, premium, and benefits.
Add a category filter dropdown (Health, Motor, Life, Travel).
Add checkbox to compare multiple plans.
```
---

## 💳 5. PAYMENT MODULE

### 💬 Prompt
```
Integrate Razorpay (test mode) using react-razorpay.
Create /checkout page that shows plan details, performs payment, and logs transaction in Supabase table 'payments'.
```
---

## 🪪 6. KYC MODULE

### 💬 Prompt
```
Create /kyc page where user uploads Aadhaar/PAN for verification.
Use Supabase Storage to store documents.
Save file URL and verification result in table kyc_records.
Mock verification response for now (random true/false).
```
---

## ⚙️ 7. ADMIN PANEL

### 💬 Prompt
```
Create /admin/dashboard (restricted route for admin role).
Show analytics: total users, quotes, payments.
Enable CRUD for insurance plans using Supabase.
Apply RLS to limit access.
```
---

## ✉️ 8. EMAIL NOTIFICATIONS

### 💬 Prompt
```
Create Supabase Edge Function to send email notification using Resend API when:
- new quote is requested
- payment is completed
```
---

## 🚀 9. DEPLOYMENT

### 💬 Prompt
```
Deploy Next.js app on Vercel.
Store all environment variables securely.
Use Supabase project for backend and hosting static storage.
```
---

## ✅ OPTIONAL FUTURE EXTENSIONS
- Add analytics (Plausible / Umami)
- Add customer chatbot via Supabase Edge Function
- Build React Native version later using same Supabase backend
