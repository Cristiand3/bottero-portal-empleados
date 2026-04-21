# VLOOKUP Helper Columns

The Sheet stores IDs (`EMP004`), but humans reading the Sheet want names (`Cristian Dobler`). VLOOKUP helpers bridge that gap.

## Why not just store names instead of IDs?

Because of data integrity:
- If an employee's name changes (marriage, typo fix), you'd need to update every Licencia/Vacación row where their name is mentioned.
- IDs are stable; names are not.

Storing IDs and using VLOOKUP for display is the database-standard approach.

## Locale-aware formula

Google Sheets uses different argument separators depending on locale:

| Locale | Separator | Boolean literal |
|---|---|---|
| English / US / UK | `,` | `FALSE` |
| Spanish / LATAM / Spain | `;` | `FALSO` |
| Portuguese | `;` | `FALSO` |
| French | `;` | `FAUX` |
| German | `;` | `FALSCH` |

For a Spanish-locale Sheet:

```
=IFERROR(VLOOKUP(I2;Empleados!A:B;2;FALSO);"")
```

For an English-locale Sheet:

```
=IFERROR(VLOOKUP(I2, Empleados!A:B, 2, FALSE), "")
```

## Where to add VLOOKUP helpers

For each `_id` column that references Empleados, add a sibling column with the name.

### Vacaciones

| Original column | New helper column | Formula (Spanish locale) |
|---|---|---|
| `aprobador_supervisor_id` (column I) | `aprobador_supervisor_nombre` | `=IFERROR(VLOOKUP(I2;Empleados!A:B;2;FALSO);"")` |
| `aprobador_rrhh_id` (column L after adding above) | `aprobador_rrhh_nombre` | `=IFERROR(VLOOKUP(L2;Empleados!A:B;2;FALSO);"")` |

### Licencias_Medicas

| Original column | Helper |
|---|---|
| `aprobador_id` | `aprobador_nombre` |

Formula:
```
=IFERROR(VLOOKUP(K2;Empleados!A:B;2;FALSO);"")
```

(Adjust column letter based on actual position after insertion.)

### Empleados

Add `supervisor_nombre` next to `supervisor_id`:

```
=IFERROR(VLOOKUP(G2;Empleados!A:B;2;FALSO);"")
```

### Procesos

Add `responsable_nombre` next to `responsable_id`:

```
=IFERROR(VLOOKUP(E2;Empleados!A:B;2;FALSO);"")
```

## Make it auto-expanding with ARRAYFORMULA

Instead of dragging the formula down, use ARRAYFORMULA once in row 2 and it covers all future rows automatically:

```
=ARRAYFORMULA(IF(I2:I="";"";IFERROR(VLOOKUP(I2:I;Empleados!A:B;2;FALSO);"")))
```

This is a single formula in cell J2 (or wherever the helper goes) that processes all current and future rows.

## AppSheet impact

When you add new columns to the Sheet, AppSheet detects them on next sync. You'll see warnings like:

> "There is a mismatch in the number of columns between the spreadsheet for Empleados and the table schema. Please regenerate the table column structure."

Fix:

1. Data → [table] → click the Regenerate Structure icon (⚙️ or 🔄 near the View data source button)
2. AppSheet re-reads the Sheet and picks up the new columns
3. For each new `_nombre` column:
   - **Show?** = `FALSE` (hide from all app views — it's only for Sheet consumers)
   - **Editable?** = `FALSE` (prevents accidental edits)
   - **Type:** `Text`
   - **Formula:** empty (the VLOOKUP lives in the Sheet, not in AppSheet)
4. SAVE

### Slices also need updating

If you have slices (`Licencias_Pendientes`, `Vacaciones_Pendientes`), they'll warn "Table slice has changed its list of columns". Open each slice, scroll to Slice Columns, and untick the new `_nombre` columns (they shouldn't appear in the slice output).

## Protect the formula cells

If multiple people edit the Sheet, someone might accidentally paste a value over a VLOOKUP formula, breaking it.

**Protection:**

1. Select the column with the formula (click the column letter)
2. Datos → Proteger hojas y rangos → `+ Agregar una hoja o rango`
3. Description: `Formula VLOOKUP - NO EDITAR`
4. Range is pre-selected (e.g., `Vacaciones!J:J`)
5. Establecer permisos → **Solo tú** (only you can edit)
6. Listo

Repeat for each helper column in each table.

Visual indicator: also give the column a gray fill and cursive font so it's visually obvious the column is a formula:

- Formato → Color de relleno → light gray (`#F0F0F0`)
- Formato → Fuente → italic
- Header: rename with 🔒 emoji, e.g., `🔒 aprobador_supervisor_nombre`

## Testing

After adding the helpers:

1. Create a new Licencia from the app
2. Approve it (to trigger aprobador_id being set)
3. Open the Sheet
4. The `aprobador_nombre` column should show "Cristian Dobler" (or whoever approved), not "EMP004"

If the helper shows empty:
- Verify Empleados!A has the id and Empleados!B has the name
- Verify the formula references the right cell
- Verify you saved the formula with the right locale separator
