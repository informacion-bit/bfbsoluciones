# Plan Maestro de Calidad y Automatización (SDET)

**Proyecto:** Sistema Financiero de Cobranzas
**Rol:** SDET (Software Development Engineer in Test)
**Filosofía:** "Quality as a Gate" - Automatización por defecto, mentalidad de cero confianza.

---

## 1. Estrategia de Pruebas (La Pirámide)

Adoptaremos una estrategia de **Pirámide de Testing** estricta para garantizar feedback rápido y confianza en el release.

### 1.1. Unit Tests (Base - 70% del esfuerzo)
*   **Objetivo:** Verificar lógica de negocio aislada, invariantes y cálculos financieros.
*   **Stack Recomendado:**
    *   **Backend:** `pytest` (si Python) o `JUnit 5` (si Java). Foco en **Property-Based Testing** (e.g., `hypothesis` en Python) para cálculos de intereses y amortizaciones.
    *   **Frontend:** `Vitest` o `Jest` para lógica de componentes y utilidades.
*   **Cobertura Mínima:** 80% en Core Domain (Reglas de negocio).
*   **Criterio:** Deben correr en < 1 minuto. Sin I/O real (mocks para repositorios).

### 1.2. Integration Tests (Medio - 20% del esfuerzo)
*   **Objetivo:** Verificar interacción entre API, Base de Datos y Servicios Externos (simulados).
*   **Stack Recomendado:** `Testcontainers`.
*   **Enfoque:**
    *   Levantar DB efímera (Docker) por suite.
    *   Validar constraints de BD, transacciones y queries complejas.
    *   Simular APIs bancarias externas con `WireMock` o servers dummy.

### 1.3. End-to-End (E2E) Tests (Cüspide - 10% del esfuerzo)
*   **Objetivo:** Validar flujos críticos de usuario (Smoke & Critical Path).
*   **Stack Recomendado:** `Playwright` (TypeScript).
*   **Requerimiento:** Idempotencia en datos de prueba. Limpieza automática post-test.

---

## 2. Matriz de Flujos Críticos y Casos Borde

### 2.1. Flujos Críticos (Smoke Suite)
Estos tests bloquean el release si fallan.
1.  **Autenticación:** Login exitoso, Login fallido, Token expirado, Acceso concurrente (Multi-tenant isolation).
2.  **Gestión de Deudas:** Búsqueda de deudor, Visualización de detalle de deuda (cálculos correctos).
3.  **Core de Pagos:** Registrar pago parcial, Registrar pago total, Reversa de pago (Rollback).
4.  **Auditoría:** Verificar que acciones sensibles generen logs inmutables.

### 2.2. Casos Borde y Seguridad (Defensive Testing)
*   **Financiero:**
    *   Montos con `0`, negativos, decimales infinitos (floating point errors), montos extremadamente altos (overflow).
    *   Monedas cruzadas (si aplica).
    *   Fechas extremas (bisiestos, cambios de hora) en promesas de pago.
*   **Seguridad (OWASP Smoke):**
    *   Inyección SQL básica en filtros de búsqueda.
    *   Access Control: Intentar acceder a datos de otro Tenant (IDOR).
    *   Rate Limiting: Enviar Ráfaga de requests para validar bloqueo 429.

---

## 3. Estrategia de Concurrencia y Carga

Dada la naturaleza crítica ("dinero real") y concurrente (Call Center), estas pruebas son obligatorias para Releases Mayores.

### 3.1. Concurrencia (Race Conditions)
*   **Escenario:** Dos operadores intentan cobrar la misma deuda al mismo tiempo.
*   **Validación:** El sistema debe procesar uno y rechazar el otro (Optimistic Locking / Versionado), o encolar correctamente. El saldo final debe ser consistente.
*   **Herramienta:** Scripts de `k6` o `pytest-xdist` disparando requests paralelos al mismo recurso.

### 3.2. Load Testing & Performance Plan
*   **Herramienta:** `k6` (integrado en CI).
*   **Perfiles:**
    *   **Smoke Load:** 50 usuarios - Validar que no hay errores 500 bajo carga mínima.
    *   **Average Load:** 500 usuarios concurrentes (Target).
    *   **Stress/Spike:** 2000 usuarios (Simulación de campaña fin de mes).
*   **SLOs (Service Level Objectives):**
    *   `http_req_duration (p95)` < 500ms para APIs críticas.
    *   `http_req_failed` < 1%.

---

## 4. Quality Gates & CI/CD

La tubería de despliegue es la autoridad final. "Si no pasa QA, no va a Producción".

### 4.1. Pipeline Stages
1.  **Commit/PR:**
    *   Linting & Static Analysis (SonarQube/Ruff).
    *   Unit Tests (Bloqueante).
    *   Integration Tests (Bloqueante).
2.  **Nightly/Staging:**
    *   E2E Suite Completa.
    *   Load Testing (Smoke profile).
    *   Security Scan (SAST/DAST ligero).

### 4.2. Políticas de Bloqueo
*   **Merge Blocker:** Fallo en Unit o Integration. Cobertura < umbral.
*   **Deploy Blocker:** Fallo en E2E críticos o Load Test fuera de SLO.
*   **Waivers:** Solo el Tech Lead o QA Lead pueden forzar un merge con falla, mediante ticket de "Deuda Técnica Explicita" con fecha de expiración.

---

## 5. Selección de Herramientas (Tooling Stack)

| Categoría | Herramienta Seleccionada | Justificación |
| :--- | :--- | :--- |
| **API/Unit (Backend)** | **Pytest + Hypothesis** | Ecosistema robusto para data-driven y prop-based testing. |
| **Integración** | **Testcontainers** | Entornos aislados y reales (no H2/InMemory) para confianza total. |
| **E2E / UI** | **Playwright (TS)** | Rápido, maneja esperas automáticamente, trazas de debug excelentes. |
| **Performance** | **k6 (JS)** |Scriptable, developer-friendly, fácil de integrar en CI. |
| **Reportes** | **Allure / GitHub Actions** | Visibilidad clara de fallos y tendencias. |
