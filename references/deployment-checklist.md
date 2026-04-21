# Deployment Checklist

From "it works in preview" to "users can access it in production".

## Pre-deploy: Performance settings

Settings → Performance

### Sync: Cloud to Data Source
- ✅ **Server caching (APPSHEET CORE)** — ON. Big performance win.
- ❌ **Delta sync** — OFF. **Important**: Delta sync is incompatible with security filters. Leaving it on causes a warning and reduced reliability.
- ❌ **Quick sync** — OFF. Only for apps without formulas/virtual columns.

### Sync: App to Cloud
- ✅ **Delayed sync** — ON. Sync only when user presses save, not on every keystroke.
- ✅ **Automatic updates** — ON. Periodic background sync so users see peers' changes.

## Offline mode

Settings → Offline mode
- ✅ **The app can start when offline** — ON. Users can open the app without internet.
- ✅ **Store content for offline use** — ON. Images and files cache locally.

## App description

Settings → Information → Properties
- **Short description:** `Portal interno de {Company} para gestión de licencias médicas, vacaciones y procesos de trabajo.`
- **Description:** (longer, optional) Full text describing what employees and supervisors can do.

## Pre-deploy check

Manage → Deploy → Deployment Check

Expected state:
- ✅ App definition warnings and errors → PASSED
- ✅ App definition errors → PASSED
- ✅ Data matches expected structure → PASSED
- ✅ App description → PASSED (if you filled it in)
- ✅ Use custom launch icon → PASSED
- ✅ Standard menu design → PASSED
- ✅ User signin → PASSED
- ✅ Allowed updates → PASSED
- ✅ Content caching on mobile → PASSED
- ✅ Data caching on server → PASSED
- ✅ Launching offline → PASSED
- ✅ Account status → PASSED

If any show WARNING, address before deploying. If RED errors appear, MUST fix.

## Expected warnings that are safe

- "Since the app is not deployed, Bots will deliver email only to the app owner" — expected in dev, goes away after deploy
- "The Delta Sync option will be ignored for tables that use a security filter" — expected if you left Delta Sync on; turn it off to silence
- "Column XYZ was set to be unsearchable because it is Hidden" — expected on hidden helper columns

## Deploy

Manage → Deploy → Click **Move app to deployed state**

Confirm when prompted. Wait 20-30 seconds. Status changes from "Not Deployed" to "Deployed" (green).

## Post-deploy

### 1. Copy the app URL

It's in the URL bar when you're in the preview, or at Manage → Deploy → Collaborate & Publish (varies by version).

Format: `https://www.appsheet.com/start/{APP_ID}`

### 2. Generate a short link (optional but recommended)

Use bit.ly or similar:
- Create account (free)
- Paste the long URL
- Customize back-half: e.g., `bit.ly/company-hr`
- Copy the short link

### 3. Generate a QR code (optional)

Use qr-code-generator.com:
- Paste the short link
- Download as PNG (recommended size: 512×512)
- Useful for printing on office posters or sharing in group chats

### 4. Test with a real email (not just app owner)

Open the short link in an incognito window. Log in with a test email that's in `Empleados` but is not the app owner (e.g., `employee1@company.com` if you've added them).

Verify:
- Login works
- The user sees only their own records (security filter working)
- They can create a new leave request
- The supervisor receives the email (not you!)

### 5. Load real employees into the Sheet

Before broad rollout, populate:

**Empleados** tab:
- One row per employee
- Correct supervisor_id references
- Correct dias_vacaciones_anuales per labor law / company policy

**Roles** tab:
- One row for each person with elevated permissions (rrhh, supervisor, admin)
- Regular employees don't need a row here

### 6. Share with the team

Send the launch message (see `assets/launch-messages.md` for templates).

Include:
- The short link
- How to install on phone (Chrome → Add to home screen)
- Who to contact for issues

### 7. Monitor first week of usage

- Automation → Monitor → Audit History: see which bots are firing
- Sheet: see if requests are coming in correctly
- Respond fast to bug reports — first impressions matter

## Pause / un-deploy

If something breaks in production and you need to pause:

- Manage → Deploy → Return to prototype state

This puts the app back in development mode. Bot emails go only to you, users still can login but may see warnings.

To un-pause: redeploy.

## Common post-deploy issues

### "Email X doesn't receive notifications"

Check:
1. Is the email in `Empleados` tab?
2. Is `supervisor_id` in the employee's row correctly pointing to the supervisor?
3. Is the supervisor's email in `Roles` tab with role `supervisor` (not required but helps)?
4. Has the app synced since the Sheet changed? Force sync with the 🔄 button.

### "New employee can log in but sees nothing"

Likely they're not in Empleados yet. Add them and their next sync will show them their own row.

### "Supervisor can't approve"

Check:
1. Is the supervisor in `Roles` table with role `supervisor`? OR
2. Is the `supervisor_id` on the requester's Empleados row pointing to the supervisor's id_empleado?

Both are valid paths to approval authority.

## Maintenance tasks

### Quarterly

- Audit the Empleados table: remove inactive employees (set activo=FALSE)
- Review vacation balances; reset for new year
- Export reports from the Sheet for management

### Yearly

- Review AppSheet subscription tier — free plan is OK for ~10 users; paid plans unlock more
- Review Security Filters: any new roles to account for?
- Review bot recipients: any HR changes?

### On any schema change

- Regenerate structure in AppSheet after modifying the Sheet
- Run Deployment Check to confirm nothing broke
- Test end-to-end one more time before calling it done
