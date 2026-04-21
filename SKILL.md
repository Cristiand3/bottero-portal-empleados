---
name: bottero-portal-empleados
description: Build a complete internal HR portal for small companies (10-50 employees) using Google Sheets + AppSheet. Covers database design, role-based security filters, approval workflows with automatic email notifications, Gmail integration with inline approve/reject buttons, branding, and deployment to production. Use this skill whenever the user wants to build an internal employee portal for managing medical leaves (licencias médicas), vacation requests (vacaciones), work processes, HR approvals, or similar no-code internal business apps. Trigger on phrases like "portal interno", "gestión de licencias", "app de RRHH", "dashboard para empleados", "aprobaciones internas", "no-code empresa", "AppSheet", "Google Sheets app", or any scenario involving small-team HR/process automation with Google Workspace.
---

# Bottero Portal Empleados — Skill Completa

Build a production-ready internal employee portal from scratch using Google Sheets as the database and AppSheet as the no-code app builder. This skill was developed building a real portal for Bottero 360 (a marketing agency with 10-15 employees) and is designed to be replicable for any small-to-medium company.

## When to use this skill

Use this skill whenever the user wants to:
- Build an internal app to manage medical leaves, vacations, or HR workflows
- Create approval workflows with email notifications
- Migrate HR processes from email/WhatsApp/paper to a structured app
- Build a no-code solution using Google Workspace (Sheets + AppSheet)
- Set up role-based access (employee / supervisor / HR / admin)
- Integrate internal workflows with Gmail (approve/reject from email)

Ideal team size: 10-50 employees. For larger organizations, consider dedicated HR software.

## What this skill delivers

A production-ready portal with:

1. **Database in Google Sheets** — 5 interconnected tables (Empleados, Licencias_Medicas, Vacaciones, Procesos, Roles)
2. **AppSheet application** — Mobile + web app with branded UI
3. **Role-based security** — Each user sees only what they should (employees see their own data; supervisors see their team; HR sees everything)
4. **Approval workflows** — One-click Approve/Reject buttons with automatic audit trail
5. **Email automation** — 4 bots sending notifications at key moments
6. **Gmail integration** — Approve/reject directly from the email
7. **Custom branding** — Corporate colors, logo, and visual identity

## Quick overview: the build stack

| Layer | Tool | Purpose |
|---|---|---|
| Data | Google Sheets | Source of truth (5 tables) |
| Logic | AppSheet | App generation, security, actions, workflows |
| Storage | Google Drive | File attachments (medical certificates) |
| Auth | Google Sign-In | User login via corporate email |
| Email | AppSheet Bots + Gmail | Automatic notifications |
| Reports | Google Sheets | Direct access for HR reporting |

## Build workflow (step-by-step)

Follow these phases in order. Each phase has its detailed reference file in `references/`.

### Phase 1: Database foundation

1. Create a new Google Sheet named `{CompanyName}_DB`
2. Run the Apps Script in `scripts/create_database.gs` to auto-generate all 5 tabs with correct headers and data validations
3. The script creates: `Empleados`, `Procesos`, `Licencias_Medicas`, `Vacaciones`, plus a `Bottero360_Certificados` folder in Drive for file attachments
4. After running, manually add a `Roles` tab with columns `email` and `rol` — this is the auth role table

**See:** `scripts/create_database.gs`

### Phase 2: Connect to AppSheet

1. In Google Sheets → Extensions → AppSheet → Create an app
2. AppSheet auto-detects the first tab as the main table
3. Manually add the remaining 4 tables via Data → Tables → New Table
4. Configure KEY columns: `id_empleado`, `id_licencia`, `id_vacacion`, `id_proceso`, `email` (in Roles)
5. Configure LABEL: only `nombre_completo` in Empleados and `email` in Roles
6. Configure Ref columns to establish relationships between tables (see Phase 2 reference)

**See:** `references/data-model.md`

### Phase 3: Security filters

Apply one security filter per table. Each filter ensures users only see rows relevant to them based on their role in the `Roles` table.

The `Roles` table is critical — it allows checking a user's role WITHOUT the security filter creating a circular self-reference on the `Empleados` table.

**See:** `references/security-filters.md` for all 4 filters ready to copy/paste.

### Phase 4: Views (the UI)

Build these 5 primary views:
- **Licencias** (table) — employee's own medical leaves
- **Vacaciones** (table) — employee's vacation requests
- **Procesos** (deck) — work processes kanban-style
- **Aprobaciones** (dashboard) — pending approvals (only visible to supervisors/HR)
- **Directorio** (menu view) — employee directory (only HR/admin)

Plus 2 slices (`Licencias_Pendientes`, `Vacaciones_Pendientes`) and 2 reference views that feed the Aprobaciones dashboard.

**See:** `references/views.md`

### Phase 5: Actions (Approve/Reject buttons)

Create 4 Actions — these are the magic behind the approval flow:

1. `Aprobar Licencia` — sets estado=aprobada, records aprobador_id and fecha_aprobacion
2. `Rechazar Licencia` — same but estado=rechazada
3. `Aprobar Vacaciones` — for vacation requests
4. `Rechazar Vacaciones` — for vacation requests

Each Action has a `Only if` condition so the buttons only appear when the request is pending AND the current user is authorized to approve.

**See:** `references/actions.md`

### Phase 6: Email bots (automation)

Configure 4 automation bots:

1. **Nueva Licencia Cargada** — emails supervisor + HR when employee submits a medical leave
2. **Licencia Procesada** — emails employee when supervisor approves/rejects
3. **Nueva Vacación Cargada** — emails supervisor + HR when vacation requested
4. **Vacación Procesada** — emails employee when processed

All bots use `Embedded app view` email type so the recipient sees the full record inline in Gmail with clickable action buttons.

**See:** `references/bots.md`

### Phase 7: Form optimization

The default forms generated by AppSheet are too verbose. Trim them down:

- Auto-populate `empleado_id` using `LOOKUP(USEREMAIL(), "Empleados", "email", "id_empleado")`
- Auto-populate `fecha_solicitud` with `NOW()`
- Set `estado` initial value to `"pendiente"`
- Hide `estado`, `aprobador_id`, `fecha_aprobacion`, `comentarios_aprobador` from creation forms using `CONTEXT("ViewType") <> "form"` in Show?
- Change `fecha_desde` and `fecha_hasta` from DateTime to Date (no time component needed)

**See:** `references/form-optimization.md`

### Phase 8: Branding

Apply corporate identity:

- **Primary color:** from brand guide (example: `#F26B2D` for Bottero 360)
- **Theme:** Dark (premium look) or Auto
- **Logo:** square PNG/SVG, ideally 512x512 with transparent background
- **App name:** e.g., "Portal Empleados {CompanyName}"
- **Background:** subtle corporate texture (optional)

**See:** `references/branding.md`

### Phase 9: Human-readable columns (VLOOKUP helpers)

The Sheet stores IDs (`EMP004`) but humans reading the Sheet want names (`Cristian Dobler`). Add VLOOKUP helper columns:

```
=IFERROR(VLOOKUP(I2;Empleados!A:B;2;FALSO);"")
```

Add one helper column per `_id` column that references Empleados. Protect these columns so only admins can edit them (Datos → Proteger hojas y rangos).

After adding these columns to the Sheet, regenerate the table structure in AppSheet and mark the new columns as Show=false and Editable=false.

**See:** `references/vlookup-helpers.md`

### Phase 10: Deployment

1. Settings → Performance → enable Server caching (disable Delta sync — incompatible with security filters)
2. Settings → Offline Mode → enable both toggles
3. Add an app description
4. Run Deployment Check → all items PASSED or WARNING (not ERROR)
5. Click "Move app to deployed state"
6. App URL is now live: `https://www.appsheet.com/start/{APP_ID}`
7. Share with team via link, QR code, or bit.ly short link

**See:** `references/deployment-checklist.md`

### Phase 11: Launch to the team

- Prepare presentations (PPTX) for employees and supervisors/HR
- Send launch message (WhatsApp, email, or Slack)
- Load real employees into `Empleados` + `Roles` tabs
- Pilot test with 2-3 users before full rollout
- Provide support contact

**See:** `references/launch-kit.md` and `assets/launch-messages.md`

## Critical design patterns to remember

These are the non-obvious patterns that make or break a build like this. Internalize them.

### 1. Roles table prevents circular references

AppSheet's security filters cannot reference the same table they filter. So instead of looking up a user's role in `Empleados`, use a separate `Roles` table. The filter on `Empleados` then checks `Roles` safely:

```
OR(
  LOOKUP(USEREMAIL(), "Roles", "email", "rol") = "rrhh",
  LOOKUP(USEREMAIL(), "Roles", "email", "rol") = "admin",
  [email] = USEREMAIL()
)
```

### 2. Ref columns, not Key columns

For relationship columns (`empleado_id`, `supervisor_id`, `responsable_id`, etc.), set `Type = Ref` pointing to the target table. NOT `Key`. The Key is the unique ID of the row (like `id_licencia`). If you mark a Ref column as Key, you get "duplicate key" errors.

### 3. Labels show names, not IDs

Mark `nombre_completo` as LABEL in Empleados (and only there). Then wherever a Ref to Empleados is displayed, the app shows the name automatically. The Sheet still stores the ID — this is just a display layer.

### 4. CONTEXT() to hide fields in forms

To show a column in Detail view but hide it in Form view:

```
CONTEXT("ViewType") <> "form"
```

Use this in the Show? of fields like `estado`, `aprobador_id`, `fecha_aprobacion`. The Initial Value still fires during form submission (so `estado = "pendiente"` still gets set), but the user never sees the field.

### 5. Actions respect Editable, not Show

Actions can only modify columns where Editable=true. If you set Editable=false, Actions break silently. The right pattern is:
- Editable = true (for the Action to work)
- Show = false or conditional (to keep the field hidden from users)

### 6. Email bots in non-deployed apps only go to the owner

During development, emails from bots only go to the app creator (you). This is AppSheet's anti-spam measure. Once you deploy the app, emails start going to real recipients. This is expected — don't waste time debugging "why doesn't the supervisor get the email" before deploying.

### 7. VLOOKUP helper columns need Spanish punctuation

Google Sheets in Spanish-speaking locales uses `;` instead of `,` and `FALSO` instead of `FALSE`:

```
=IFERROR(VLOOKUP(I2;Empleados!A:B;2;FALSO);"")
```

## Time estimate

A fresh build following this skill takes approximately:
- Phase 1-2 (DB + Connect): 30 min
- Phase 3-4 (Security + Views): 60 min
- Phase 5-6 (Actions + Bots): 60 min
- Phase 7 (Form optimization): 20 min
- Phase 8 (Branding): 20 min
- Phase 9 (VLOOKUPs): 15 min
- Phase 10-11 (Deploy + Launch): 30 min

**Total: 4-5 hours** for someone following this skill. (The original Bottero 360 build, with trial-and-error and learning, took about 8-10 hours spread across 2 days.)

## Testing the build

Before calling it done, verify:

- [ ] Employee can create a leave request from the mobile app
- [ ] Supervisor receives email within 1 minute with Approve/Reject buttons
- [ ] Approval from email changes state and triggers confirmation email
- [ ] Approval from app shows in Sheet with aprobador_id and fecha_aprobacion
- [ ] Security filter works: logging in as a random email (not in Empleados) shows empty state
- [ ] Gmail integration: buttons are visible and clickable in email

## When NOT to use this skill

This skill is overkill or a poor fit when:
- Team is < 5 people (use a simple Google Form + Sheet)
- Team is > 100 people (use dedicated HRIS like BambooHR, Personio)
- Integration with payroll is needed (AppSheet is not the right layer)
- Legal compliance requires formal HR software (labor authorities in some countries don't accept homebrew systems)

## Files in this skill

- `SKILL.md` (this file) — overview and workflow
- `scripts/create_database.gs` — Apps Script to bootstrap the Google Sheet
- `references/data-model.md` — Complete schema of all 5 tables
- `references/security-filters.md` — Security filter formulas per table
- `references/views.md` — Views, slices, and display configuration
- `references/actions.md` — Approve/Reject actions with exact formulas
- `references/bots.md` — All 4 email bots with To/Subject/condition formulas
- `references/form-optimization.md` — Hide fields, auto-populate, calendar pickers
- `references/branding.md` — Apply corporate branding to the app
- `references/vlookup-helpers.md` — Add human-readable name columns in the Sheet
- `references/deployment-checklist.md` — Pre-deploy checks and post-deploy tasks
- `references/launch-kit.md` — Presentations, messages, training materials
- `assets/launch-messages.md` — Copy-paste message templates
- `assets/colors-palette.md` — Corporate color palette examples

## License

This skill is derived from the Bottero 360 internal portal project. Adapt freely for your own organization.
