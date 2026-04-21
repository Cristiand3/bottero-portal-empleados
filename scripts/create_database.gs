/**
 * Bottero Portal Empleados - Database Bootstrap Script
 *
 * This Apps Script generates the complete database structure for the HR portal:
 * - 4 main tables: Empleados, Procesos, Licencias_Medicas, Vacaciones
 * - Data validations (dropdowns) for enum fields
 * - A Drive folder for file attachments (medical certificates)
 *
 * Usage:
 * 1. Create a new Google Sheet (any name, it will be renamed)
 * 2. Go to Extensions → Apps Script
 * 3. Delete default code and paste this entire file
 * 4. Save (Ctrl+S), name the project
 * 5. In the function selector, choose `armarPortalEmpleados`
 * 6. Click Run (▶️)
 * 7. Accept permissions when prompted
 *
 * After running: also manually create a `Roles` tab with columns: email, rol
 * (This tab is added manually so you can customize who is rrhh/supervisor/admin)
 */

function armarPortalEmpleados() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // Remove old tabs if re-running
  ['Empleados', 'Procesos', 'Licencias_Medicas', 'Vacaciones'].forEach(name => {
    const s = ss.getSheetByName(name);
    if (s) ss.deleteSheet(s);
  });

  // ===== TABLE 1: EMPLEADOS =====
  const empleados = ss.insertSheet('Empleados');
  const headersEmp = [
    'id_empleado', 'nombre_completo', 'email', 'rol', 'area', 'puesto',
    'supervisor_id', 'fecha_ingreso', 'dias_vacaciones_anuales',
    'dias_vacaciones_usados', 'dias_vacaciones_disponibles', 'activo'
  ];
  empleados.getRange(1, 1, 1, headersEmp.length).setValues([headersEmp]);
  empleados.getRange(1, 1, 1, headersEmp.length)
    .setFontWeight('bold').setBackground('#4285F4').setFontColor('#FFFFFF');

  // Demo data — remove or replace before going to production
  const dataEmp = [
    ['EMP001', 'Admin RRHH', 'rrhh@example.com', 'rrhh', 'Recursos Humanos', 'Líder RRHH', '', '2023-01-15', 21, 0, 21, true],
    ['EMP002', 'Supervisor Demo', 'supervisor@example.com', 'supervisor', 'Marketing', 'Head of Marketing', 'EMP001', '2023-03-01', 21, 0, 21, true],
    ['EMP003', 'Empleado Demo', 'empleado@example.com', 'empleado', 'Marketing', 'Community Manager', 'EMP002', '2024-06-10', 14, 0, 14, true]
  ];
  empleados.getRange(2, 1, dataEmp.length, headersEmp.length).setValues(dataEmp);

  // Role dropdown
  empleados.getRange('D2:D1000').setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(
      ['empleado', 'supervisor', 'rrhh', 'admin'], true).build());

  // Active boolean
  empleados.getRange('L2:L1000').setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(
      ['TRUE', 'FALSE'], true).build());

  empleados.setFrozenRows(1);
  empleados.autoResizeColumns(1, headersEmp.length);

  // ===== TABLE 2: PROCESOS =====
  const procesos = ss.insertSheet('Procesos');
  const headersProc = [
    'id_proceso', 'titulo', 'descripcion', 'area', 'responsable_id',
    'colaboradores_ids', 'estado', 'prioridad', 'fecha_inicio', 'fecha_limite',
    'fecha_finalizacion', 'cliente', 'notas', 'creado_por', 'creado_en'
  ];
  procesos.getRange(1, 1, 1, headersProc.length).setValues([headersProc]);
  procesos.getRange(1, 1, 1, headersProc.length)
    .setFontWeight('bold').setBackground('#34A853').setFontColor('#FFFFFF');

  const dataProc = [
    ['PROC001', 'Sample Campaign - Month', 'Description of the sample work process',
     'Marketing', 'EMP003', '', 'en_curso', 'alta',
     '2025-04-01', '2025-04-30', '', 'Sample Client', '', 'EMP002', new Date()]
  ];
  procesos.getRange(2, 1, dataProc.length, headersProc.length).setValues(dataProc);

  procesos.getRange('G2:G1000').setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(
      ['pendiente', 'en_curso', 'en_revision', 'finalizado', 'cancelado'], true).build());

  procesos.getRange('H2:H1000').setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(
      ['baja', 'media', 'alta', 'urgente'], true).build());

  procesos.setFrozenRows(1);
  procesos.autoResizeColumns(1, headersProc.length);

  // ===== TABLE 3: LICENCIAS_MEDICAS =====
  const licencias = ss.insertSheet('Licencias_Medicas');
  const headersLic = [
    'id_licencia', 'empleado_id', 'fecha_solicitud', 'fecha_desde', 'fecha_hasta',
    'cantidad_dias', 'tipo', 'motivo', 'certificado_url', 'estado',
    'aprobador_id', 'fecha_aprobacion', 'comentarios_aprobador'
  ];
  licencias.getRange(1, 1, 1, headersLic.length).setValues([headersLic]);
  licencias.getRange(1, 1, 1, headersLic.length)
    .setFontWeight('bold').setBackground('#EA4335').setFontColor('#FFFFFF');

  licencias.getRange('J2:J1000').setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(
      ['pendiente', 'aprobada', 'rechazada'], true).build());

  licencias.getRange('G2:G1000').setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(
      ['enfermedad', 'accidente', 'familiar', 'otro'], true).build());

  licencias.setFrozenRows(1);
  licencias.autoResizeColumns(1, headersLic.length);

  // ===== TABLE 4: VACACIONES =====
  const vacaciones = ss.insertSheet('Vacaciones');
  const headersVac = [
    'id_vacacion', 'empleado_id', 'fecha_solicitud', 'fecha_desde', 'fecha_hasta',
    'dias_solicitados', 'periodo', 'estado', 'aprobador_supervisor_id',
    'fecha_aprobacion_supervisor', 'aprobador_rrhh_id', 'fecha_aprobacion_rrhh', 'comentarios'
  ];
  vacaciones.getRange(1, 1, 1, headersVac.length).setValues([headersVac]);
  vacaciones.getRange(1, 1, 1, headersVac.length)
    .setFontWeight('bold').setBackground('#FBBC04').setFontColor('#000000');

  vacaciones.getRange('H2:H1000').setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(
      ['pendiente', 'aprobada', 'rechazada', 'tomada'], true).build());

  vacaciones.setFrozenRows(1);
  vacaciones.autoResizeColumns(1, headersVac.length);

  // Create Drive folder for file attachments
  const folders = DriveApp.getFoldersByName('Portal_Certificados');
  let folder;
  if (folders.hasNext()) {
    folder = folders.next();
  } else {
    folder = DriveApp.createFolder('Portal_Certificados');
  }

  SpreadsheetApp.getUi().alert(
    '✅ Database structure created.\n\n' +
    'Next steps:\n' +
    '1. Manually create a "Roles" tab with columns: email, rol\n' +
    '2. Add a row for each person with rrhh or supervisor or admin role\n' +
    '3. Replace the demo Empleados rows with your real employees\n\n' +
    'Attachments folder: ' + folder.getUrl()
  );
}

/**
 * OPTIONAL: Run this to create the Roles tab with template rows.
 * You can also create it manually.
 */
function crearTablaRoles() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const existing = ss.getSheetByName('Roles');
  if (existing) ss.deleteSheet(existing);

  const roles = ss.insertSheet('Roles');
  roles.getRange(1, 1, 1, 2).setValues([['email', 'rol']]);
  roles.getRange(1, 1, 1, 2)
    .setFontWeight('bold').setBackground('#9C27B0').setFontColor('#FFFFFF');

  // Demo rows — replace with real emails
  const demoRoles = [
    ['rrhh@example.com', 'rrhh'],
    ['supervisor@example.com', 'supervisor'],
    ['admin@example.com', 'admin']
  ];
  roles.getRange(2, 1, demoRoles.length, 2).setValues(demoRoles);

  roles.getRange('B2:B1000').setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(
      ['empleado', 'supervisor', 'rrhh', 'admin'], true).build());

  roles.setFrozenRows(1);
  roles.autoResizeColumns(1, 2);

  SpreadsheetApp.getUi().alert('✅ Roles tab created. Edit the demo emails with real ones.');
}
