# Email Bots — 4 automations

Bots run automatically when certain data changes happen. They send emails to the right people at the right time.

## Summary of the 4 bots

| # | Bot | Trigger | Sends to |
|---|---|---|---|
| 1 | Nueva Licencia Cargada | Licencias_Medicas / Adds only | Supervisor + RRHH |
| 2 | Licencia Procesada | Licencias_Medicas / Updates when state changes | Employee who owns the leave |
| 3 | Nueva Vacación Cargada | Vacaciones / Adds only | Supervisor + RRHH |
| 4 | Vacación Procesada | Vacaciones / Updates when state changes | Employee |

## Location in AppSheet

Automation → Bots → `+ New Bot`

## Email Type: Embedded app view (recommended)

Always use **Embedded app view** (not Custom template) because:
- AppSheet auto-generates a clean email with all record fields
- Gmail receives inline action buttons (Approve/Reject) from AppSheet's integration
- No .docx template to maintain
- No "Validation failed: Sequence contains more than one element" errors

Custom templates are nice for branding, but you can add them later as a v2 enhancement.

## Bot 1: Nueva Licencia Cargada

### Event

- **Event name:** `Nueva Licencia Cargada`
- **Event source:** `App`
- **Table:** `Licencias_Medicas`
- **Data change type:** `Adds only`
- **Condition:** (empty)

### Process → Step (Send an email)

- **Step name:** `Enviar email al supervisor`
- **Step type:** `Send an email`
- **Email Type:** `Embedded app view`
- **Table:** `Licencias_Medicas` (auto-filled)
- **View (if asked):** `Licencias_Medicas_Detail`

**To:**
```
CONCATENATE([empleado_id].[supervisor_id].[email], ",", ANY(SELECT(Roles[email], [rol] = "rrhh")))
```

This sends the email to:
- The direct supervisor of the employee who submitted the leave
- The first HR person found in the Roles table

## Bot 2: Licencia Procesada

### Event

- **Event name:** `Licencia Procesada`
- **Event source:** `App`
- **Table:** `Licencias_Medicas`
- **Data change type:** `Updates only`
- **Condition:**

```
AND(
  [_THISROW_BEFORE].[estado] = "pendiente",
  OR([estado] = "aprobada", [estado] = "rechazada")
)
```

The condition ensures the bot only fires when the state changed from pending to approved/rejected.

### Process → Step

- **Email Type:** `Embedded app view`
- **To:** `[empleado_id].[email]`

The employee receives an email confirming their leave was approved or rejected.

## Bot 3: Nueva Vacación Cargada

### Event

- **Event name:** `Nueva Vacación Cargada`
- **Event source:** `App`
- **Table:** `Vacaciones`
- **Data change type:** `Adds only`
- **Condition:** (empty)

### Process → Step

- **Email Type:** `Embedded app view`
- **To:**

```
CONCATENATE([empleado_id].[supervisor_id].[email], ",", ANY(SELECT(Roles[email], [rol] = "rrhh")))
```

## Bot 4: Vacación Procesada

### Event

- **Event name:** `Vacación Procesada`
- **Event source:** `App`
- **Table:** `Vacaciones`
- **Data change type:** `Updates only`
- **Condition:**

```
AND(
  [_THISROW_BEFORE].[estado] = "pendiente",
  OR([estado] = "aprobada", [estado] = "rechazada")
)
```

### Process → Step

- **Email Type:** `Embedded app view`
- **To:** `[empleado_id].[email]`

## Important notes

### Bots don't fire in dev mode for real recipients

When the app is in "Not Deployed" state, bot emails only go to the app creator (you). This is an anti-spam measure by AppSheet. Once you deploy the app, emails start going to the real `To` recipients.

**Don't spend time debugging "why doesn't the supervisor receive the email" before deploying.** Test the infrastructure works (emails arrive at your own inbox), then deploy, then test with real users.

### Condition syntax

Always use `[_THISROW_BEFORE].[column]` (with underscores and square brackets exactly like that) to reference the previous value of a column. AppSheet's autocomplete often suggests wrong variants — copy-paste from this doc.

### Multiple recipients

The `CONCATENATE(..., ",", ...)` pattern in the To field supports multiple email recipients separated by commas. Gmail treats it as a CC-less multi-recipient send.

If you want to BCC instead, use the `BCC` field which is available in some AppSheet versions (Advanced email options).

### Performance with many employees

Each bot adds a small overhead to save operations. With 4 bots and 50+ employees generating multiple requests per week, you're still well under AppSheet's free/Core plan limits (~500 bot runs/day).

## Testing bots

1. Deploy the app (bots only work for real recipients after deployment)
2. Log in as an employee (preview as feature)
3. Create a leave request
4. Check the supervisor's inbox within 1 minute
5. Click Approve from the email
6. Check the employee's inbox for confirmation

If emails don't arrive:
- Check AppSheet → Automation → Monitor for bot execution logs
- Verify the `To` formula returns a valid email (use the Expression Assistant to test)
- Verify the Sheet actually updated (sometimes the app queues changes)
