# 🏢 Bottero Portal Empleados — Claude Skill

Skill para Claude que documenta cómo construir un **portal interno de empleados** para empresas pequeñas (10-50 personas) usando **Google Sheets + AppSheet**.

Permite gestionar:
- 🏥 Licencias médicas (con certificados adjuntos)
- 🏖️ Solicitudes de vacaciones
- 📋 Procesos de trabajo
- ✅ Aprobaciones automáticas con emails
- 👥 Directorio de empleados
- 🔐 Roles y permisos por usuario

---

## 🎯 ¿Qué problema resuelve?

Las agencias y empresas pequeñas gestionan licencias médicas, vacaciones y procesos por **WhatsApp, email o Excel**. Resultado:
- Pérdida de información
- Sin trazabilidad de aprobaciones
- RRHH se convierte en cuello de botella
- Aprobaciones demoradas

Este portal, construido en 4-5 horas siguiendo la skill, automatiza todo el flujo:

1. Empleado carga solicitud desde la app
2. Supervisor recibe email automático con **botones Aprobar/Rechazar**
3. Sistema registra quién aprobó y cuándo
4. Empleado recibe confirmación por email
5. RRHH consulta todo en Google Sheets para reportes

---

## 🏗️ Stack

| Layer | Tool | Por qué |
|---|---|---|
| Base de datos | Google Sheets | Gratis, familiar, fácil de auditar |
| App | AppSheet | No-code, integrado con Google Workspace |
| Archivos | Google Drive | Certificados médicos seguros |
| Auth | Google Sign-In | Login con cuenta corporativa |
| Emails | AppSheet Bots + Gmail | Notificaciones automáticas con botones |
| Reportes | Google Sheets | Acceso directo para RRHH |

No requiere servidores, dominios, ni mantenimiento técnico.

---

## 📂 Estructura de la skill

```
bottero-portal-empleados/
├── SKILL.md                          ← Instrucciones principales y workflow
├── README.md                          ← Este archivo
├── scripts/
│   └── create_database.gs             ← Script Apps Script para crear la DB
├── references/
│   ├── data-model.md                  ← Schema completo de las 5 tablas
│   ├── security-filters.md            ← Filtros por rol
│   ├── views.md                       ← Vistas y slices
│   ├── actions.md                     ← Botones Aprobar/Rechazar
│   ├── bots.md                        ← 4 bots de email automático
│   ├── form-optimization.md           ← Formularios optimizados
│   ├── branding.md                    ← Identidad visual
│   ├── vlookup-helpers.md             ← Columnas legibles en el Sheet
│   ├── deployment-checklist.md        ← Pre y post-deploy
│   └── launch-kit.md                  ← Rollout al equipo
└── assets/
    ├── launch-messages.md             ← Mensajes listos para copiar
    └── colors-palette.md              ← Paletas de colores corporativas
```

---

## 🚀 ¿Cómo usar esta skill?

### Opción A — Como guía humana

1. Leé `SKILL.md` de principio a fin (15 min)
2. Seguí las fases 1-11 en orden
3. Consultá los archivos de `references/` cuando necesites el detalle de cada configuración
4. Tiempo total: 4-5 horas para una primera implementación

### Opción B — Con Claude como copiloto

1. Instalá la skill en Claude (próximamente como `.skill` package)
2. Claude automáticamente carga las instrucciones cuando preguntes "quiero armar un portal interno de empleados"
3. Te guía paso a paso con screenshots y código listo para pegar

### Opción C — Como referencia

Si ya construiste algo similar y necesitás resolver un problema específico (ej: "cómo hago que las actions registren el aprobador"), andá directo al archivo correspondiente en `references/`.

---

## 🎨 Caso de uso original: Bottero 360

La skill fue desarrollada mientras construíamos el portal real para **Bottero 360**, una agencia de marketing argentina con 10-15 empleados. Tagline: *"Fábrica de ideas"*.

Branding aplicado:
- Color primario: `#F26B2D` (naranja Bottero)
- Fondo: `#0A0A0A` (negro)
- Nombre: "Portal Empleados Bottero 360"

El build completo incluyó:
- 5 tablas en Google Sheets
- 10 columnas con fórmulas VLOOKUP para legibilidad
- 4 Security Filters por rol
- 5 vistas principales + 2 slices + 2 reference views
- 4 Actions (Aprobar/Rechazar × Licencias/Vacaciones)
- 4 Bots de email (uno por evento clave)
- Gmail integration con botones nativos
- Presentaciones PowerPoint para empleados y supervisores

---

## ⚙️ Requisitos

- Cuenta de Google Workspace (o Gmail personal para pruebas)
- Plan gratuito de AppSheet funciona hasta ~10 usuarios
- Plan Core de AppSheet (US$5/usuario/mes) para más de 10 usuarios
- Sin conocimiento de código requerido (solo copy-paste de fórmulas)

---

## 📜 Licencia

MIT. Usalo, adaptalo, modificalo. Si armás una versión mejorada, un PR es bienvenido.

---

## 🙋 Soporte

Este es un proyecto personal liberado como referencia. No hay soporte oficial.

- ¿Encontraste un bug en la documentación? Abrí un Issue.
- ¿Querés agregar un módulo? Abrí un PR.
- ¿Consultas generales? Adaptá la skill a tu caso.

---

## 🗺️ Roadmap (ideas para v2)

- [ ] Dashboard de métricas (licencias por mes, saldo de vacaciones por persona)
- [ ] Vista de calendario con vacaciones aprobadas del equipo
- [ ] Push notifications además del email
- [ ] Exportar reportes a PDF con un click
- [ ] Firma electrónica en certificados médicos
- [ ] Módulo de evaluaciones de desempeño
- [ ] Integración con Slack / Teams

---

*Construido con ❤️ iterando con Claude como copiloto.*
