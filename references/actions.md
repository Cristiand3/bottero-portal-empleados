# Actions — Approve / Reject

Actions are the interactive buttons that show up on a record's detail view. We create 4 actions total:

1. Aprobar Licencia
2. Rechazar Licencia
3. Aprobar Vacaciones
4. Rechazar Vacaciones

## Location in AppSheet

Behavior → Actions → `+ New Action`

## Common configuration for all 4 actions

Every action uses:
- **Do this:** `Data: set the values of some columns in this row`
- **Position:** `Prominent` (so the button shows at the top of the detail view)
- **Needs confirmation:** ON
- **Confirmation message:** Ask-yes/no tailored to the action

## Action 1: Aprobar Licencia

- **Action name:** `Aprobar Licencia`
- **For a record of this table:** `Licencias_Medicas`
- **Set these columns:**

| Column | Value |
|---|---|
| `estado` | `"aprobada"` |
| `aprobador_id` | `LOOKUP(USEREMAIL(), "Empleados", "email", "id_empleado")` |
| `fecha_aprobacion` | `NOW()` |

- **Display name:** `✅ Aprobar`
- **Icon:** `thumb_up` or `check_circle`
- **Only if this condition is true:**

```
AND(
  [estado] = "pendiente",
  OR(
    LOOKUP(USEREMAIL(), "Roles", "email", "rol") = "rrhh",
    LOOKUP(USEREMAIL(), "Roles", "email", "rol") = "admin",
    [empleado_id].[supervisor_id].[email] = USEREMAIL()
  )
)
```

- **Confirmation message:** `¿Confirmás la aprobación de esta licencia médica?`

## Action 2: Rechazar Licencia

Same as above except:

- **Action name:** `Rechazar Licencia`
- `estado` value: `"rechazada"`
- **Display name:** `❌ Rechazar`
- **Icon:** `thumb_down` or `cancel`
- **Confirmation message:** `¿Confirmás el rechazo de esta licencia médica?`

The `Only if` condition is identical to Aprobar.

## Action 3: Aprobar Vacaciones

- **Action name:** `Aprobar Vacaciones`
- **For a record of this table:** `Vacaciones`
- **Set these columns:**

| Column | Value |
|---|---|
| `estado` | `"aprobada"` |
| `aprobador_supervisor_id` | `LOOKUP(USEREMAIL(), "Empleados", "email", "id_empleado")` |
| `fecha_aprobacion_supervisor` | `NOW()` |

- **Display name:** `✅ Aprobar`
- **Icon:** `thumb_up`
- **Only if:**

```
AND(
  [estado] = "pendiente",
  OR(
    LOOKUP(USEREMAIL(), "Roles", "email", "rol") = "rrhh",
    LOOKUP(USEREMAIL(), "Roles", "email", "rol") = "admin",
    [empleado_id].[supervisor_id].[email] = USEREMAIL()
  )
)
```

- **Confirmation message:** `¿Confirmás la aprobación de estas vacaciones?`

## Action 4: Rechazar Vacaciones

Mirror of Action 3:

- **Action name:** `Rechazar Vacaciones`
- `estado`: `"rechazada"`
- `aprobador_supervisor_id`: same formula
- `fecha_aprobacion_supervisor`: `NOW()`
- **Display name:** `❌ Rechazar`
- **Icon:** `thumb_down`
- **Confirmation message:** `¿Confirmás el rechazo de estas vacaciones?`

## Common gotchas

### Gotcha 1: "Column is not editable"

If the action gives a `cannot be modified` error on `estado` or `aprobador_id`, the affected column has Editable=false. Actions require Editable=true on the columns they write.

**Fix:** Data → Columns → [column] → Editable? ✅

To still keep the field hidden from users in forms, use the `Show?` formula `CONTEXT("ViewType") <> "form"` instead.

### Gotcha 2: Both Approve AND Reject showing in Aprobaciones list

If both buttons appear side-by-side (and that's what you want), great. If only one appears, check:

- Both actions have Position=Prominent (not Inline or Auto)
- `Only if` condition is identical on both
- The current user passes the Only if check

### Gotcha 3: Approve works but doesn't trigger the "procesada" email bot

Check Bot 2 (`Licencia Procesada`) condition:

```
AND(
  [_THISROW_BEFORE].[estado] = "pendiente",
  OR([estado] = "aprobada", [estado] = "rechazada")
)
```

The `_THISROW_BEFORE` syntax lets the bot compare the old vs new value to detect state changes.

## Why we record aprobador_id AND fecha_aprobacion

For audit purposes. If HR needs to review "who approved which leave and when" 6 months later, the data is there. Without this, there's no audit trail.
