# Form Optimization

The default forms AppSheet generates show every column. They're verbose, confusing, and let users edit fields they shouldn't. This guide makes them production-ready.

## Goal: minimize input, maximize automation

When an employee opens "New leave request", they should see:
- Their name pre-filled (read-only)
- Today's datetime pre-filled (read-only)
- A calendar picker for start date
- A calendar picker for end date
- Number of days
- Type dropdown
- Reason (free text)
- File upload for certificate

They should NOT see:
- `estado` (always pendiente on creation)
- `aprobador_id`, `fecha_aprobacion`, `comentarios_aprobador` (filled by Actions later)

## Technique 1: Initial Value (auto-populate)

In Data → Columns, edit a column and add an Initial Value formula.

### empleado_id (in Licencias_Medicas and Vacaciones)

```
LOOKUP(USEREMAIL(), "Empleados", "email", "id_empleado")
```

When the form opens, the user's own employee ID is looked up via their login email.

### fecha_solicitud

```
NOW()
```

### estado

```
"pendiente"
```

### id_licencia (human-readable unique IDs)

```
CONCATENATE("LIC-", TEXT(NOW(), "YYMMDD"), "-", RANDBETWEEN(100, 999))
```

Produces IDs like `LIC-260421-547`.

### id_vacacion

```
CONCATENATE("VAC-", TEXT(NOW(), "YYMMDD"), "-", RANDBETWEEN(100, 999))
```

### dias_solicitados (in Vacaciones)

```
([fecha_hasta] - [fecha_desde]) + 1
```

Auto-calculates based on the date range the user picks.

### periodo (in Vacaciones)

```
CONCATENATE("Vacaciones ", YEAR([fecha_desde]))
```

Produces "Vacaciones 2026" automatically.

## Technique 2: Editable? = false

For fields that are auto-populated, set Editable=false so the user can't change them.

Examples:
- `empleado_id` — shown but read-only
- `fecha_solicitud` — shown but read-only

**But:** Actions also respect Editable. If you set `estado` to Editable=false, the Aprobar/Rechazar Actions will fail with "column cannot be modified". So for fields that Actions write to, keep Editable=true and use Show? instead.

## Technique 3: Show? with CONTEXT()

To hide a field in the form but keep it visible in detail/inline views:

```
CONTEXT("ViewType") <> "form"
```

This expression evaluates to true in Detail view, Table view, Inline view (so the field is shown) and false in Form views (so it's hidden).

Apply to:
- `estado` in both tables
- `aprobador_id`, `fecha_aprobacion`, `comentarios_aprobador` in Licencias
- `aprobador_supervisor_id`, `fecha_aprobacion_supervisor`, `aprobador_rrhh_id`, `fecha_aprobacion_rrhh`, `comentarios` in Vacaciones

### For aprobador_* fields: combine with ISNOTBLANK

After the record is approved, we want aprobador_id visible in the detail view. But before approval, it's blank and showing "aprobador_id: (empty)" is noise. So combine the two conditions:

```
AND(CONTEXT("ViewType") <> "form", ISNOTBLANK([aprobador_id]))
```

Now the field is shown in detail **only after** someone approves.

## Technique 4: Column types

Change columns to the right type:

| Column | Correct Type | Wrong Type Often Auto-detected |
|---|---|---|
| fecha_desde, fecha_hasta | **Date** (no time) | DateTime |
| fecha_solicitud, fecha_aprobacion | **DateTime** | Date |
| cantidad_dias, dias_solicitados | **Number** | Text |
| certificado_url | **File** | Text |
| email | **Email** | Text |
| motivo | **LongText** | Text |
| activo | **Yes/No** | Text |
| rol, tipo, estado, prioridad | **Enum** | Text |

For Enums, also configure the Values list explicitly (e.g., `empleado`, `supervisor`, `rrhh`, `admin`).

## Technique 5: Enum buttons instead of dropdown

For short enums (2-4 values), change the display style:

- Edit the Enum column
- Display Type: `Buttons` (instead of Dropdown)

Now `estado` shows as 3 buttons (pendiente, aprobada, rechazada) — better UX on mobile. But remember: we hide `estado` on creation, so this only shows when HR is editing directly.

## Technique 6: File upload configuration

For `certificado_url`:

- **Type:** `File` (supports PDF, PNG, JPG)
- **Folder path:** `Portal_Certificados` (or whatever folder name the Apps Script created)
- **File name:** `CONCATENATE([empleado_id], "_", TEXT(TODAY(), "YYYY-MM-DD"), "_", [id_licencia])` — produces human-readable filenames

Files are stored in the specified Drive folder. Only the app creator and anyone with manually granted access can see them outside the app.

## Verification

After all changes:

1. Click SAVE in the editor
2. Refresh the preview (🔄 icon)
3. Click "+ Add" on Licencias
4. Should see: empleado_id (filled with your name, non-editable), fecha_solicitud (filled, non-editable), fecha_desde (empty, calendar picker), fecha_hasta (empty), cantidad_dias, tipo (dropdown), motivo, certificado_url (upload button)
5. Should NOT see: estado, aprobador_id, fecha_aprobacion

If `estado` still shows up, double-check the Show? formula has the exact syntax `CONTEXT("ViewType") <> "form"` (lowercase "form").
