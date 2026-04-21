# Views — The UI layer

Views are what users see. This file covers the 5 primary views + 2 slices + 2 reference views.

## The view layout

### Primary Navigation (bottom bar)

| View | Type | Icon suggestion |
|---|---|---|
| Aprobaciones | Dashboard | `fact_check` |
| Licencias | Table | `medical_services` |
| Procesos | Deck | `task` |
| Vacaciones | Table | `beach_access` |

### Menu Navigation (hamburger)

| View | Type | Icon |
|---|---|---|
| Directorio | Deck | `people` |

### Reference Views (not in the bar, opened from other views)

| View | For this data |
|---|---|
| Aprobar_Licencias | Licencias_Pendientes (slice) |
| Aprobar_Vacaciones | Vacaciones_Pendientes (slice) |

## Slices (before views)

Slices are filtered subsets of tables. Create these first (Data → Slices → New Slice).

### Slice: Licencias_Pendientes

- **Source table:** `Licencias_Medicas`
- **Row filter condition:**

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

### Slice: Vacaciones_Pendientes

- **Source table:** `Vacaciones`
- **Row filter condition:**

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

## View configurations

### View: Licencias

- **For this data:** `Licencias_Medicas`
- **View type:** `table`
- **Position:** `next`
- **Sort by:** `fecha_solicitud` Descending
- **Group by:** `estado`
- **Group aggregate:** `COUNT`
- **Column order:** `empleado_id`, `fecha_solicitud`, `fecha_desde`, `fecha_hasta`, `cantidad_dias`, `tipo`, `estado`, `fecha_aprobacion`, `aprobador_id`

### View: Vacaciones

- **For this data:** `Vacaciones`
- **View type:** `table`
- **Position:** `next`
- **Sort by:** `fecha_solicitud` Desc
- **Group by:** `estado`

### View: Procesos

- **For this data:** `Procesos`
- **View type:** `deck`
- **Position:** `next`
- **Sort by:** `fecha_limite` Ascending
- **Group by:** `estado`
- **Primary header:** `titulo`
- **Secondary header:** `responsable_id`
- **Summary column:** `estado`

### View: Aprobar_Licencias (reference view)

- **For this data:** `Licencias_Pendientes` (the slice)
- **View type:** `table`
- **Position:** `ref`
- **Sort by:** `fecha_solicitud` Desc

### View: Aprobar_Vacaciones (reference view)

- **For this data:** `Vacaciones_Pendientes`
- **View type:** `table`
- **Position:** `ref`
- **Sort by:** `fecha_solicitud` Desc

### View: Aprobaciones (Dashboard)

- **For this data:** (leave blank)
- **View type:** `dashboard`
- **Position:** `next`
- **View entries:** Add `Aprobar_Licencias` and `Aprobar_Vacaciones`
- **Interactive mode:** ON
- **Show_if:**

```
OR(
  LOOKUP(USEREMAIL(), "Roles", "email", "rol") = "rrhh",
  LOOKUP(USEREMAIL(), "Roles", "email", "rol") = "admin",
  ISNOTBLANK(SELECT(Empleados[id_empleado], [supervisor_id].[email] = USEREMAIL()))
)
```

Shows only to RRHH, admin, or anyone who is a supervisor (has at least one subordinate).

### View: Directorio

- **For this data:** `Empleados`
- **View type:** `deck`
- **Position:** `menu` (hamburger menu, not bottom bar)
- **Show_if:**

```
OR(
  LOOKUP(USEREMAIL(), "Roles", "email", "rol") = "rrhh",
  LOOKUP(USEREMAIL(), "Roles", "email", "rol") = "admin"
)
```

Only HR and admin see the directory.

## System-generated views to delete or disable

When AppSheet first connects to the Sheet, it auto-generates a Form view for every table. Some of these shouldn't exist:

- **Empleados_Form** — delete (or set Show_if = FALSE). Employees shouldn't create themselves; HR does that in the Sheet.
- **Roles_Form** — delete. Roles are managed directly in the Sheet.

To delete: UX → Views → Show system views → click the form → scroll down → Delete.

## Form views that you keep (Licencias_Medicas_Form, Vacaciones_Form)

Customize their Column order to only show fields the user should fill:

**Licencias_Medicas_Form Column order:**
- empleado_id (auto-filled, display only)
- fecha_solicitud (auto-filled)
- fecha_desde
- fecha_hasta
- cantidad_dias
- tipo
- motivo
- certificado_url

Explicitly exclude: `estado`, `aprobador_id`, `fecha_aprobacion`, `comentarios_aprobador`

**Vacaciones_Form Column order:**
- empleado_id
- fecha_solicitud
- fecha_desde
- fecha_hasta
- dias_solicitados
- periodo

Explicitly exclude: `estado`, `aprobador_supervisor_id`, `fecha_aprobacion_supervisor`, `aprobador_rrhh_id`, `fecha_aprobacion_rrhh`, `comentarios`

## Why the Dashboard approach for approvals

We chose a dashboard (not a single table view) for Aprobaciones because:
- Supervisors and HR need to see pending Licencias AND Vacaciones together
- A dashboard with two reference views gives a one-screen overview
- Interactive mode lets them click to drill down

If your use case only has one type of approval, a single table view of the slice is simpler.
