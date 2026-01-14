# BFBSOLUCIONES CRM - Technical Overview

## 1. Project Context
**Domain**: Fintech Credit Recovery CRM.
**Mission**: Provide a robust, scalable, and secure platform for managing collections.

## 2. Authorization & Security
*   **Authentication**: Firebase Auth (Google Provider).
*   **Restriction**: Corporate Domain Only (@bfbsoluciones.com).
*   **Roles**:
    *   `admin`: Full access to system configuration and user management.
    *   `operator`: Access to collection management and debtor views.

## 3. Technology Stack
*   **Frontend**: Next.js (App Router), TailwindCSS v4.
*   **Backend**: GCP Cloud Functions (via Next.js/Firebase), Cloud SQL (PostgreSQL).
*   **Deployment**: Firebase Hosting.

## 4. Key Architectural Decisions
*   **Database**: **Cloud SQL** (PostgreSQL) chosen over BigQuery for OLTP workloads to ensure transactional integrity and low latency.
*   **Design System**: Minimalist 'BFBSOLUCIONES' palette (Black, Red, White, Light Blue).

## 5. Development Roles
See `docs/quality_strategy.md` for QA/SDET protocols.
