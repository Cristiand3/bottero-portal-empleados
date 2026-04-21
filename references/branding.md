# Branding

Apply corporate identity to make the app feel owned by the company, not a generic AppSheet template.

## Identify brand colors

Ask for:
- Logo in PNG/SVG, square format ideally 512×512
- Corporate color in hex (primary)
- Corporate color in hex (secondary / accent)
- Brand tagline if any

If the client doesn't have hex codes, provide a picture of their logo/materials and extract the colors manually (Google "color picker from image" tools).

## Example: Bottero 360 palette

This was the palette used in the reference build:

| Color | Hex | Where it's used |
|---|---|---|
| **Naranja Bottero** | `#F26B2D` | Primary color, buttons, icons, accents |
| **Negro** | `#0A0A0A` | Headers, backgrounds, primary text |
| **Blanco** | `#FFFFFF` | Text on dark backgrounds, form labels |

Tagline: "Fábrica de ideas"

This follows a "dark premium" aesthetic — orange accents on dark background.

## Apply in AppSheet

### Step 1: App name

Settings → Information → Properties → App name

Change from `{Company}_DB` to something user-facing like `Portal Empleados {Company}`.

Also set a Short description:

```
Portal interno de {Company} para gestión de licencias médicas, vacaciones y procesos de trabajo.
```

### Step 2: Theme colors

UX → Brand → Theme & Brand

- **Primary color:** `#F26B2D` (enter in hex field if available, else pick closest)
- **Header color:** `#0A0A0A` (dark) or `#FFFFFF` (light) depending on theme
- **Theme:** `Auto` (adapts to device preference) or `Dark` (always dark) or `Light`

### Step 3: App logo

UX → Brand → App logo → Upload

Best practice:
- Square format (512×512 or 1024×1024)
- PNG with transparent background
- High contrast (so it shows well on both dark and light)

For Bottero 360 we used the orange "X" icon on black background, which reads well at small sizes.

### Step 4: Launch screen / background image (optional)

UX → Brand → Background image → Upload

Use a horizontal banner that blends with the app's color palette. Keep it subtle (not distracting from content).

### Step 5: Localization

UX → Localization

Change default strings from English to Spanish (or your target language):
- "Add" → "Agregar"
- "Save" → "Guardar"
- "Cancel" → "Cancelar"
- "Edit" → "Editar"
- "Delete" → "Eliminar"

## Email branding

The bots send emails via Gmail. The emails automatically include:
- The app name (as from)
- The app icon (as sender avatar in Gmail)
- A link to "Open in app" at the bottom

With Embedded app view, the email body is auto-generated and inherits the app's theme colors. The Approve/Reject buttons appear in the primary color.

## Identity checklist

When branding is done, verify:

- [ ] App name reads `Portal Empleados {Company}` everywhere
- [ ] Logo appears in the top-left of the app
- [ ] Primary buttons are in the brand's primary color
- [ ] Emails from bots show the brand logo as avatar in Gmail
- [ ] Tagline or company slogan appears somewhere (header, footer, or about page)
- [ ] Dark mode looks coherent (if you enabled it)

## Font customization

AppSheet doesn't allow custom web fonts on the Core plan. The default system fonts (Roboto on mobile, system sans-serif on web) work fine. Don't waste time trying to change this unless you have Enterprise.

## Brand examples from other industries

Adapt these palettes if you're building for clients:

| Industry | Primary | Secondary | Accent |
|---|---|---|---|
| Legal / Finance | Navy `#1E2761` | Ice blue `#CADCFC` | White `#FFFFFF` |
| Healthcare | Teal `#028090` | Seafoam `#00A896` | Mint `#02C39A` |
| Retail / Fashion | Cherry `#990011` | Off-white `#FCF6F5` | Navy `#2F3C7E` |
| Tech Startup | Black `#000000` | Electric blue `#00D9FF` | White |
| Education | Forest `#2C5F2D` | Moss `#97BC62` | Cream `#F5F5F5` |

## Do NOT skip branding

Even if the app works perfectly, employees who see a "Bottero360_DB" title and default AppSheet blue theme will perceive it as "a tool the IT person hacked together" not "our official HR portal". Branding takes 20-30 minutes and pays off massively in adoption.
