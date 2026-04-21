# Security Filters — Portal Empleados

Security filters determine **which rows** each user sees in each table. They're enforced at the database level, so even API calls respect them.

## Core pattern

Every filter follows this logic:

```
OR(
  user is rrhh or admin (via Roles table) → see all,
  user is owner of the row → see it,
  user is supervisor of the owner → see it
)
```

## Critical rule: can't reference the filtered table

A security filter on `Empleados` **cannot** do `LOOKUP(..., "Empleados", ...)` — AppSheet considers this a circular reference and rejects it.

**Solution:** use a separate `Roles` table to check user roles. This way, the filter on Empleados queries `Roles`, not itself.

## Filter per table

Apply these exactly via Security → Security Filters → [table name].

### Empleados

```
OR(
  LOOKUP(USEREMAIL(), "Roles", "email", "rol") = "rrhh",
  LOOKUP(USEREMAIL(), "Roles", "email", "rol") = "admin",
  [email] = USEREMAIL()
)
```

Logic:
- RRHH/admin see all employees
- Each user sees only their own row

Note: supervisors won't see their team members in the Empleados directory with this filter. If you need that, handle it via a slice rather than modifying this filter (which would create a self-reference through `supervisor_id`).

### Procesos

```
OR(
  LOOKUP(USEREMAIL(), "Roles", "email", "rol") = "rrhh",
  LOOKUP(USEREMAIL(), "Roles", "email", "rol") = "admin",
  [responsable_id].[email] = USEREMAIL(),
  [creado_por].[email] = USEREMAIL(),
  [responsable_id].[supervisor_id].[email] = USEREMAIL()
)
```

Logic:
- RRHH/admin see all processes
- The responsible person sees their processes
- The creator sees processes they created
- A supervisor sees processes of people they supervise

### Licencias_Medicas

```
OR(
  LOOKUP(USEREMAIL(), "Roles", "email", "rol") = "rrhh",
  LOOKUP(USEREMAIL(), "Roles", "email", "rol") = "admin",
  [empleado_id].[email] = USEREMAIL(),
  [empleado_id].[supervisor_id].[email] = USEREMAIL()
)
```

### Vacaciones

```
OR(
  LOOKUP(USEREMAIL(), "Roles", "email", "rol") = "rrhh",
  LOOKUP(USEREMAIL(), "Roles", "email", "rol") = "admin",
  [empleado_id].[email] = USEREMAIL(),
  [empleado_id].[supervisor_id].[email] = USEREMAIL()
)
```

### Roles

**Leave the filter empty.** This table is static config data, not user-specific. Everyone can read it (it's used by all the other filters).

Alternative: set `Update Mode` to `Read-Only` in the table settings so no one can modify from the app.

## Sign-in configuration

For these filters to work, you need user sign-in enabled:

1. Security → Require Sign-In → `ON`
2. Authentication Provider: `Google`
3. Are user emails case-sensitive? `OFF`

Do **not** use "Domain Authentication" — that's an Enterprise feature. The free/Core plan supports the filters above out of the box.

## What users with unauthorized emails see

If someone logs in with an email not in `Empleados` and not in `Roles`, they can open the app but all tables will be empty because:
- `[email] = USEREMAIL()` evaluates to false (no matching row in Empleados)
- `LOOKUP(USEREMAIL(), "Roles", ...)` returns empty (not in Roles)

This is the desired behavior — a soft-block via empty data rather than a hard auth wall.

## Testing the filters

Use the "Preview as" feature in AppSheet's editor:

1. Enter preview mode (eye icon)
2. At the top right, find "Preview as: [email]"
3. Type any email and click Apply
4. You'll see the app as that user would

Test cases:
- Preview as the admin email → see all
- Preview as a supervisor email → see own + direct reports' leaves/vacations
- Preview as an employee email → see only own records
- Preview as `random@example.com` → empty state
