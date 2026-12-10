(() => {
  const $ = (id) => document.getElementById(id);

  /* ==================== 1. TRADUCCIONES (ES / EN / FR / DE) ==================== */
  const I18N = {
    es: {
      subtitle: "Diagnosis autónoma PSA / Stellantis",
      disconnected: "Desconectado",
      connected: "Conectado",
      navHome: "Inicio",
      navMaint: "Mantenimiento",
      navEcus: "Centralitas",
      navExpert: "Experto",
      noCarTitle: "Conecta con tu vehículo",
      noCarSub: "Pulsa «Detectar vehículo» con el contacto dado (motor parado) para identificar tu coche y el bus OBD automáticamente.",
      detectCar: "Detectar vehículo",
      chipBattery: "Batería", chipEngine: "Motor", engineStopped: "Parado (0 rpm)", chipCoolant: "Refrig.", chipArch: "Arq.", chipScreen: "Pantalla",
      detecting: "Detectando vehículo...",
      carDetected: "Vehículo detectado",
      carDetectFallback: "No se detectó BSI2010 (posible AEE2004 o contacto apagado). Puedes usar Mantenimiento o Centralitas manualmente.",
      qaScanTitle: "Escaneo rápido de fallos",
      qaScanSub: "Comprueba automáticamente las centralitas principales del coche.",
      qaEcoTitle: "Salir de Modo Eco",
      qaEcoSub: "Desactiva el ahorro de energía en BSI2010 sin perder la sesión.",
      qaMaintTitle: "Mantenimiento guiado",
      qaMaintSub: "CarPlay, cámara, batería 12 V, SCR / AdBlue, Stop & Start y emparejar pantalla/radio.",
      qaEcusTitle: "Centralitas y telecodificado",
      qaEcusSub: "Cámara trasera, CarPlay, sensores, cuadro, dirección y más.",
      scanResultsTitle: "Resultado del escaneo rápido",
      close: "Cerrar",
      scanningModule: "Escaneando",
      scanDone: "Escaneo completado",
      noFaultsBadge: "Sin fallos",
      faultsBadge: "{n} fallo(s)",
      noReplyBadge: "Sin respuesta",
      maintHeading: "Mantenimiento y asistentes guiados",
      maintIntro: "Cada proceso te guía paso a paso (contacto, ejecución, verificación y cierre). Ninguna rutina de mantenimiento requiere clave Seed-Key.",
      startWizard: "Iniciar asistente",
      searchFuncLabel: "Buscar sistema o función",
      searchFuncPh: "Ej. aparcamiento, frenos, cámara, radio, cuadro, BSI, NAC...",
      backToList: "← Volver a centralitas",
      ecuVariant: "Variante de centralita (auto Seed-Key)",
      connect: "Conectar",
      disconnect: "Desconectar",
      readZones: "Leer configuración",
      downloadBackup: "Descargar Backup",
      reviewSave: "Revisar y guardar",
      rebootEcu: "Reiniciar ECU",
      tabZones: "Configuración / Zonas",
      tabDtcs: "Fallos (DTC)",
      zoneFilterPh: "Filtrar parámetro o zona (ej. cámara, VIN, luces, 2101)...",
      zonesHint: "Pulsa Conectar y después Leer configuración.",
      readDtcs: "Leer fallos (DTC)",
      clearDtcs: "Borrar fallos (DTC)",
      dtcHint: "Conecta esta centralita para leer o borrar sus códigos de fallo.",
      expertEcuTitle: "Selector técnico completo (53 ECUs)",
      searchEcu: "Buscar código técnico / familia",
      ecuLabel: "Centralita técnica",
      obdPins: "Pines OBD",
      pinsAuto: "Auto (3/8 ↔ 6/14)",
      openInWorkspace: "Abrir esta centralita",
      restoreBackup: "Cargar Backup",
      linNote: "Nota: Las 3 unidades [LIN] (EMF_DGT_UDS_GP, BECB_GEN4, VCI) usan direccionamiento extendido ISO-TP (lin_id) soportado por LionCode.",
      tabRaw: "Consola Raw ISO-TP",
      rawTx: "TX ID (hex)",
      rawRx: "RX ID (hex)",
      rawHex: "Trama ISO-TP (hex)",
      rawHexPh: "Ej. 22 F1 90",
      send: "Enviar",
      safetyTitle: "Seguridad y Acerca de LionCode",
      usbWarning: "⚠️ No conectes el puerto USB-C a un ordenador mientras el equipo esté enchufado a la toma OBD del coche. El USB es solo para programar fuera del vehículo.",
      licenseInfo: "LionCode Standalone (ESP32-C3) · Software libre bajo licencia GNU GPLv3. Basado en el catálogo de PyPSADiag (Marc Postema) y el algoritmo Seed-Key PSA (Ludwig V., Wouter Bokslag & Jason F.).",
      all: "Todas",
      readBtn: "Leer",
      readOnly: "Solo lectura",
      notRead: "Sin leer",
      notReadHex: "Sin leer (hex)",
      currentVal: "Valor actual",
      connecting: "Conectando con",
      connectFailed: "No se pudo conectar",
      loadingEcu: "Cargando parámetros...",
      ecuReady: "Centralita lista ({n} zonas).",
      readingProgress: "Leyendo",
      readDone: "Lectura completada: {ok}/{total} zonas.",
      readingDtcs: "Leyendo fallos...",
      noDtcs: "Sin fallos almacenados.",
      dtcNoDesc: "Descripción no disponible",
      dtcStatus: "Estado",
      confirmClearDtc: "¿Borrar todos los fallos (DTC) de esta centralita?",
      dtcsCleared: "Fallos borrados correctamente.",
      confirmReboot: "¿Reiniciar la centralita ahora?",
      rebooting: "Reiniciando centralita...",
      rebootDone: "Centralita reiniciada correctamente.",
      stepOf: "Paso {a} de {b}",
      next: "Continuar",
      back: "Atrás",
      cancel: "Cancelar",
      finish: "Finalizar",
      execute: "Ejecutar ahora",
      doNotTurnOff: "No apagues el contacto ni desconectes el Wi-Fi durante el proceso.",
      backupSavedAuto: "Copia de seguridad guardada. Ya puedes grabar con seguridad.",
      wizAutoBackup: "Al confirmar se guarda automáticamente una copia de seguridad de la configuración actual.",
      wizBackupRunning: "Guardando copia de seguridad previa de {ecu}...",
      wizBackupDone: "Copia previa guardada ({z} zonas, {d} DTCs · {file}).",
      backupFailed: "No se pudo crear la copia de seguridad ({e}). No se ha escrito nada en la centralita.",
      downloadBackupFirst: "1. Descargar Backup (recomendado)",
      confirmWriteNow: "Confirmar y escribir en ECU",
      beforeCol: "Antes",
      afterCol: "Después",
      zoneCol: "Parámetro / Zona",
      writeSuccessTitle: "Cambios guardados y verificados",
      writeRebootAsk: "En centralitas como Multimedia (NAC/IVI) o Carrocería (BSI) se recomienda reiniciar la ECU para aplicar los cambios.",
      startTimer: "Iniciar cuenta atrás (2 min)",
      timerDone: "Espera completada. Ya puedes dar el contacto y arrancar.",
      backupLoaded: "Backup cargado ({n} zona(s) listas para revisar y restaurar).",
      backupInvalid: "Archivo de backup no válido.",
      ecuNoCoding: "Esta centralita es de solo lectura (telecodificación no soportada).",
      ecuUnknownKey: "Clave Seed-Key no disponible para esta centralita (solo lectura / DTCs).",
      invalidZoneCode: "Referencia no leíble por CAN",
      checkBatteryObd: "Batería / OBD",
      rawLin: "LIN ID (opc.)",
      otaTitle: "Actualización de firmware (OTA Wi-Fi)",
      otaDesc: "Actualiza el firmware de LionCode por Wi-Fi sin abrir la caja. Solo se aceptan archivos firmados por LionCode (_ota_firmado.bin). No desconectes la alimentación durante el proceso.",
      otaUploadBtn: "Instalar firmware (.bin)",
      otaPickFile: "Selecciona primero un archivo de firmware (.bin).",
      otaConfirm: "¿Instalar este firmware por Wi-Fi? El dispositivo se reiniciará al terminar.",
      otaUploading: "Subiendo firmware...",
      otaDone: "Firmware instalado. Reiniciando LionCode...",
      csvNeedEcu: "Para cargar esta copia, abre primero la centralita destino (ej. BSI2010, NAC, IVI).",
      lowBatteryWarn: "⚠️ Batería baja ({v} V): usa mantenedor o carga antes de telecodificar.",
      engineRunningWarn: "⚠️ Motor en marcha ({rpm} rpm): apágalo y deja solo el contacto ON.",
      mCarplayTitle: "Activar Apple CarPlay y Android Auto",
      mCarplayDesc: "Asistente guiado para pantallas táctiles NAC, RCC e IVI (con copia de seguridad previa y reinicio de pantalla).",
      mCamTitle: "Activar cámara de marcha atrás",
      mCamDesc: "Habilita la entrada de cámara trasera en pantallas NAC, RCC o IVI (si la cámara está instalada).",
      mScreenVinTitle: "Emparejar pantalla de repuesto (NAC / RCC / IVI)",
      mScreenVinDesc: "Escribe el VIN de tu coche en una pantalla NAC, RCC o IVI de repuesto para evitar el pitido y reinicia la unidad.",
      // Categorías humanas
      catBody: "Carrocería y Confort",
      catMedia: "Multimedia y Audio",
      catCluster: "Cuadro y Pantallas",
      catEngine: "Motor / Inyección",
      catGearbox: "Caja de Cambios",
      catBrakes: "Frenos ABS / ESP",
      catSteering: "Dirección Asistida",
      catParking: "Sensores y Aparcamiento",
      catAdas: "Cámaras y Asistentes (ADAS)",
      catEv: "Eléctrico / Híbrido (EV)",
      catSafety: "Seguridad y Airbag",
      catTelematics: "Telemática y Conectividad",
      // Asistentes mantenimiento
      mEcoTitle: "Salir de Modo Eco",
      mEcoDesc: "Desactiva el modo ahorro de energía en BSI2010 cuando el coche corta alimentación con el contacto puesto.",
      mBatTitle: "Registrar cambio de batería 12 V",
      mBatDesc: "Informa a la centralita motor de que se ha instalado una batería nueva (VD46, MED17, EDC17C60, DCM71).",
      mScrTitle: "Reset fallos SCR / AdBlue",
      mScrDesc: "Asistente completo tras reparación del sistema AdBlue: rutina DF2B o DD1E + borrado DTC + espera Power-Latch.",
      mSsTitle: "Stop & Start (Inhibir / Normal)",
      mSsDesc: "Solicita inhibir la parada automática o restaurar el funcionamiento normal (EDC17C60, DCM62).",
      mRadioTitle: "Emparejar radio RD4 / RD45 y evitar pitido",
      mRadioDesc: "Empareja el VIN de tu coche en una radio RD4 o RD45 de repuesto para evitar el pitido.",
      // Traducción errores NRC
      nrc22: "Condiciones no válidas: comprueba que el contacto está en ON y el motor PARADO.",
      nrc31: "Petición fuera de rango: parámetro o zona no soportada por esta versión de ECU.",
      nrc33: "Acceso de seguridad requerido o bloqueado (posible Secure Gateway activo).",
      nrc35: "Clave Seed-Key incorrecta: prueba otra variante de esta centralita.",
      nrc36: "Demasiados intentos de seguridad fallidos. Quita el contacto 10 min o espera.",
      nrc37: "Temporizador de seguridad activo en la centralita.",
      nrc11: "Servicio no soportado por esta centralita.",
      nrc12: "Subfunción no soportada por esta centralita.",
      nrc7E: "Operación no permitida en la sesión actual.",
    },
    en: {
      subtitle: "Standalone PSA / Stellantis Diagnostics",
      disconnected: "Disconnected",
      connected: "Connected",
      navHome: "Home",
      navMaint: "Maintenance",
      navEcus: "Modules",
      navExpert: "Expert",
      noCarTitle: "Connect to your vehicle",
      noCarSub: "Tap «Detect vehicle» with ignition ON (engine stopped) to identify your car and OBD bus automatically.",
      detectCar: "Detect vehicle",
      chipBattery: "Battery", chipEngine: "Engine", engineStopped: "Off (0 rpm)", chipCoolant: "Coolant", chipArch: "Arch.", chipScreen: "Screen",
      detecting: "Detecting vehicle...",
      carDetected: "Vehicle detected",
      carDetectFallback: "BSI2010 did not respond (possibly AEE2004 or ignition OFF). You can still use Maintenance or Modules.",
      qaScanTitle: "Quick Fault Scan",
      qaScanSub: "Automatically checks the vehicle's main control units.",
      qaEcoTitle: "Exit Eco Mode",
      qaEcoSub: "Exits energy economy mode on BSI2010 without losing your session.",
      qaMaintTitle: "Guided Maintenance",
      qaMaintSub: "CarPlay, camera, 12 V battery, SCR / AdBlue, Stop & Start, and screen/radio pairing.",
      qaEcusTitle: "Modules & Telecoding",
      qaEcusSub: "Rear camera, CarPlay, parking sensors, cluster, steering & more.",
      scanResultsTitle: "Quick Scan Results",
      close: "Close",
      scanningModule: "Scanning",
      scanDone: "Scan completed",
      noFaultsBadge: "No faults",
      faultsBadge: "{n} fault(s)",
      noReplyBadge: "No reply",
      maintHeading: "Maintenance & Guided Wizards",
      maintIntro: "Each wizard guides you step by step (ignition, execution, verification, and power-latch). No maintenance routine requires Seed-Key.",
      startWizard: "Start wizard",
      searchFuncLabel: "Search system or function",
      searchFuncPh: "e.g. parking, brakes, camera, radio, cluster, BSI, NAC...",
      backToList: "← Back to modules",
      ecuVariant: "Module variant (auto Seed-Key)",
      connect: "Connect",
      disconnect: "Disconnect",
      readZones: "Read settings",
      downloadBackup: "Download Backup",
      reviewSave: "Review & save",
      rebootEcu: "Reboot ECU",
      tabZones: "Settings / Zones",
      tabDtcs: "Faults (DTC)",
      zoneFilterPh: "Filter setting or zone (e.g. camera, VIN, lights, 2101)...",
      zonesHint: "Click Connect and then Read settings.",
      readDtcs: "Read faults (DTC)",
      clearDtcs: "Clear faults (DTC)",
      dtcHint: "Connect this module to read or clear fault codes.",
      expertEcuTitle: "Full technical selector (53 ECUs)",
      searchEcu: "Search technical code / family",
      ecuLabel: "Technical module",
      obdPins: "OBD pins",
      pinsAuto: "Auto (3/8 ↔ 6/14)",
      openInWorkspace: "Open this module",
      restoreBackup: "Load Backup",
      linNote: "Note: The 3 [LIN] modules (EMF_DGT_UDS_GP, BECB_GEN4, VCI) use ISO-TP extended addressing (lin_id), supported by LionCode.",
      tabRaw: "Raw ISO-TP Console",
      rawTx: "TX ID (hex)",
      rawRx: "RX ID (hex)",
      rawHex: "ISO-TP Frame (hex)",
      rawHexPh: "e.g. 22 F1 90",
      send: "Send",
      safetyTitle: "Safety & About LionCode",
      usbWarning: "⚠️ Never connect USB-C to a PC while the dongle is plugged into the vehicle OBD port. USB is strictly for programming outside the car.",
      licenseInfo: "LionCode Standalone (ESP32-C3) · Free software under GNU GPLv3. Based on PyPSADiag (Marc Postema) and PSA Seed-Key algorithm (Ludwig V., Wouter Bokslag & Jason F.).",
      all: "All",
      readBtn: "Read",
      readOnly: "Read only",
      notRead: "Not read",
      notReadHex: "Not read (hex)",
      currentVal: "Current value",
      connecting: "Connecting to",
      connectFailed: "Connection failed",
      loadingEcu: "Loading settings...",
      ecuReady: "Module ready ({n} zones).",
      readingProgress: "Reading",
      readDone: "Read complete: {ok}/{total} zones.",
      readingDtcs: "Reading faults...",
      noDtcs: "No fault codes stored.",
      dtcNoDesc: "Description not available",
      dtcStatus: "Status",
      confirmClearDtc: "Clear all fault codes (DTC) from this module?",
      dtcsCleared: "Fault codes cleared successfully.",
      confirmReboot: "Reboot this module now?",
      rebooting: "Rebooting module...",
      rebootDone: "Module rebooted successfully.",
      stepOf: "Step {a} of {b}",
      next: "Continue",
      back: "Back",
      cancel: "Cancel",
      finish: "Finish",
      execute: "Run now",
      doNotTurnOff: "Do not turn off ignition or disconnect Wi-Fi while running.",
      backupSavedAuto: "Backup saved. You can now write safely.",
      wizAutoBackup: "When you confirm, a backup of the current configuration is saved automatically.",
      wizBackupRunning: "Saving pre-routine backup of {ecu}...",
      wizBackupDone: "Pre-routine backup saved ({z} zones, {d} DTCs · {file}).",
      backupFailed: "Could not create the backup ({e}). Nothing has been written to the module.",
      downloadBackupFirst: "1. Download Backup (recommended)",
      confirmWriteNow: "Confirm & write to ECU",
      beforeCol: "Before",
      afterCol: "After",
      zoneCol: "Parameter / Zone",
      writeSuccessTitle: "Changes saved and verified",
      writeRebootAsk: "On modules like Multimedia (NAC/IVI) or Body (BSI), rebooting the ECU is recommended to apply changes.",
      startTimer: "Start 2-min countdown",
      timerDone: "Wait complete. You may turn ignition ON and start the engine.",
      backupLoaded: "Backup loaded ({n} zone(s) ready to review and restore).",
      backupInvalid: "Invalid backup file.",
      ecuNoCoding: "This module is read-only (telecoding not supported).",
      ecuUnknownKey: "Seed-Key not available for this module (read-only / DTCs).",
      invalidZoneCode: "Non-readable CAN reference",
      checkBatteryObd: "Battery / OBD",
      rawLin: "LIN ID (opt.)",
      otaTitle: "Firmware Update (Wi-Fi OTA)",
      otaDesc: "Update LionCode firmware over Wi-Fi without opening the case. Only files signed by LionCode (_ota_firmado.bin) are accepted. Do not disconnect power during update.",
      otaUploadBtn: "Install firmware (.bin)",
      otaPickFile: "Select a firmware (.bin) file first.",
      otaConfirm: "Install this firmware over Wi-Fi? LionCode will reboot automatically.",
      otaUploading: "Uploading firmware...",
      otaDone: "Firmware installed. Rebooting LionCode...",
      csvNeedEcu: "To load this backup, open the target module first (e.g. BSI2010, NAC, IVI).",
      lowBatteryWarn: "⚠️ Low battery ({v} V): connect a charger before telecoding.",
      engineRunningWarn: "⚠️ Engine running ({rpm} rpm): stop engine and leave ignition ON.",
      mCarplayTitle: "Enable Apple CarPlay & Android Auto",
      mCarplayDesc: "Guided wizard for NAC, RCC, and IVI touchscreens (with automatic backup and module reboot).",
      mCamTitle: "Enable Rear View Camera",
      mCamDesc: "Enables the reversing camera input on NAC, RCC, or IVI screens (if physically installed).",
      mScreenVinTitle: "Pair Replacement Touchscreen VIN (NAC / RCC / IVI)",
      mScreenVinDesc: "Writes your vehicle's VIN into a replacement NAC, RCC, or IVI screen to stop the beep and reboots it.",
      catBody: "Body & Comfort",
      catMedia: "Multimedia & Audio",
      catCluster: "Instrument Cluster & Displays",
      catEngine: "Engine / Injection",
      catGearbox: "Automatic Gearbox",
      catBrakes: "ABS / ESP Brakes",
      catSteering: "Power Steering",
      catParking: "Parking Sensors & Assist",
      catAdas: "Cameras & ADAS",
      catEv: "Electric / Hybrid (EV)",
      catSafety: "Airbag & Safety",
      catTelematics: "Telematics & Connectivity",
      mEcoTitle: "Exit Eco Mode",
      mEcoDesc: "Exits energy economy mode on BSI2010 when the car cuts power with ignition on.",
      mBatTitle: "Register 12 V Battery Replacement",
      mBatDesc: "Registers a newly installed 12 V battery in the engine ECU (VD46, MED17, EDC17C60, DCM71).",
      mScrTitle: "Reset SCR / AdBlue Faults",
      mScrDesc: "Full post-repair wizard: DF2B or DD1E routine + DTC clear + Power-Latch timer.",
      mSsTitle: "Stop & Start (Inhibit / Normal)",
      mSsDesc: "Inhibits automatic engine stop or restores normal Stop & Start operation (EDC17C60, DCM62).",
      mRadioTitle: "Pair Replacement Radio VIN (RD4 / RD45)",
      mRadioDesc: "Writes your car's VIN into a replacement RD4 / RD45 head unit to stop the beep.",
      nrc22: "Conditions not correct: ensure ignition is ON and engine is STOPPED.",
      nrc31: "Request out of range: zone or parameter not supported by this ECU.",
      nrc33: "Security access denied (possible active Secure Gateway).",
      nrc35: "Invalid Seed-Key: try another variant for this module.",
      nrc36: "Too many failed security attempts. Wait before retrying.",
      nrc37: "Security time delay active on the ECU.",
      nrc11: "Service not supported by this ECU.",
      nrc12: "Sub-function not supported by this ECU.",
      nrc7E: "Operation not supported in the active diagnostic session.",
    },
    fr: {
      subtitle: "Diagnostic autonome PSA / Stellantis",
      disconnected: "Déconnecté",
      connected: "Connecté",
      navHome: "Accueil",
      navMaint: "Entretien",
      navEcus: "Calculateurs",
      navExpert: "Expert",
      noCarTitle: "Connectez votre véhicule",
      noCarSub: "Appuyez sur « Détecter le véhicule » contact mis (moteur arrêté) pour identifier la voiture et le bus OBD.",
      detectCar: "Détecter le véhicule",
      chipBattery: "Batterie", chipEngine: "Moteur", engineStopped: "Arrêté (0 tr/min)", chipCoolant: "Liquide refr.", chipArch: "Arch.", chipScreen: "Écran",
      detecting: "Détection en cours...",
      carDetected: "Véhicule détecté",
      carDetectFallback: "BSI2010 non détecté (AEE2004 ou contact coupé). Vous pouvez utiliser Entretien ou Calculateurs.",
      qaScanTitle: "Scan rapide des défauts",
      qaScanSub: "Vérifie automatiquement les calculateurs principaux du véhicule.",
      qaEcoTitle: "Sortir du mode Éco",
      qaEcoSub: "Quitte le mode économie d'énergie sur BSI2010.",
      qaMaintTitle: "Entretien guidé",
      qaMaintSub: "CarPlay, caméra, batterie 12 V, SCR / AdBlue, Stop & Start et appairage écran/autoradio.",
      qaEcusTitle: "Calculateurs et télécodage",
      qaEcusSub: "Caméra de recul, CarPlay, radars, combiné, direction assistée...",
      scanResultsTitle: "Résultat du scan rapide",
      close: "Fermer",
      scanningModule: "Analyse",
      scanDone: "Scan terminé",
      noFaultsBadge: "Aucun défaut",
      faultsBadge: "{n} défaut(s)",
      noReplyBadge: "Sans réponse",
      maintHeading: "Entretien et assistants guidés",
      maintIntro: "Chaque assistant vous guide étape par étape. Aucune routine d'entretien ne nécessite de clé Seed-Key.",
      startWizard: "Lancer l'assistant",
      searchFuncLabel: "Rechercher un système ou une fonction",
      searchFuncPh: "Ex. stationnement, freins, caméra, radio, combiné, BSI, NAC...",
      backToList: "← Retour aux calculateurs",
      ecuVariant: "Variante calculateur (Seed-Key auto)",
      connect: "Connecter",
      disconnect: "Déconnecter",
      readZones: "Lire la configuration",
      downloadBackup: "Sauvegarde",
      reviewSave: "Vérifier et écrire",
      rebootEcu: "Redémarrer ECU",
      tabZones: "Configuration / Zones",
      tabDtcs: "Défauts (DTC)",
      zoneFilterPh: "Filtrer paramètre ou zone (ex. caméra, VIN, 2101)...",
      zonesHint: "Cliquez sur Connecter puis Lire la configuration.",
      readDtcs: "Lire les défauts",
      clearDtcs: "Effacer les défauts",
      dtcHint: "Connectez ce calculateur pour lire ou effacer ses défauts.",
      expertEcuTitle: "Sélecteur technique complet (53 ECUs)",
      searchEcu: "Rechercher code technique / famille",
      ecuLabel: "Calculateur technique",
      obdPins: "Broches OBD",
      pinsAuto: "Auto (3/8 ↔ 6/14)",
      openInWorkspace: "Ouvrir ce calculateur",
      restoreBackup: "Charger la sauvegarde",
      linNote: "Note : Les 3 modules [LIN] (EMF_DGT_UDS_GP, BECB_GEN4, VCI) utilisent l'adressage ISO-TP étendu (lin_id), pris en charge par LionCode.",
      tabRaw: "Console Raw ISO-TP",
      rawTx: "ID TX (hex)",
      rawRx: "ID RX (hex)",
      rawHex: "Trame ISO-TP (hex)",
      rawHexPh: "Ex. 22 F1 90",
      send: "Envoyer",
      safetyTitle: "Sécurité et À propos de LionCode",
      usbWarning: "⚠️ Ne branchez jamais le port USB-C à un PC lorsque l'appareil est connecté à la prise OBD du véhicule.",
      licenseInfo: "LionCode Standalone (ESP32-C3) · Logiciel libre GNU GPLv3. Basé sur PyPSADiag (Marc Postema) et l'algorithme Seed-Key PSA.",
      all: "Toutes",
      readBtn: "Lire",
      readOnly: "Lecture seule",
      notRead: "Non lu",
      notReadHex: "Non lu (hex)",
      currentVal: "Valeur actuelle",
      connecting: "Connexion à",
      connectFailed: "Échec de connexion",
      loadingEcu: "Chargement...",
      ecuReady: "Calculateur prêt ({n} zones).",
      readingProgress: "Lecture",
      readDone: "Lecture terminée : {ok}/{total} zones.",
      readingDtcs: "Lecture des défauts...",
      noDtcs: "Aucun défaut enregistré.",
      dtcNoDesc: "Description indisponible",
      dtcStatus: "Statut",
      confirmClearDtc: "Effacer tous les défauts (DTC) de ce calculateur ?",
      dtcsCleared: "Défauts effacés avec succès.",
      confirmReboot: "Redémarrer ce calculateur maintenant ?",
      rebooting: "Redémarrage...",
      rebootDone: "Calculateur redémarré avec succès.",
      stepOf: "Étape {a} sur {b}",
      next: "Continuer",
      back: "Retour",
      cancel: "Annuler",
      finish: "Terminer",
      execute: "Exécuter",
      doNotTurnOff: "Ne coupez pas le contact et ne quittez pas le Wi-Fi pendant l'opération.",
      backupSavedAuto: "Sauvegarde enregistrée. Écriture prête.",
      wizAutoBackup: "À la confirmation, une sauvegarde de la configuration actuelle est enregistrée automatiquement.",
      wizBackupRunning: "Sauvegarde préalable de {ecu} en cours...",
      wizBackupDone: "Sauvegarde préalable enregistrée ({z} zones, {d} DTC · {file}).",
      backupFailed: "Impossible de créer la sauvegarde ({e}). Rien n'a été écrit dans le calculateur.",
      downloadBackupFirst: "1. Télécharger la sauvegarde",
      confirmWriteNow: "Confirmer et écrire",
      beforeCol: "Avant",
      afterCol: "Après",
      zoneCol: "Paramètre / Zone",
      writeSuccessTitle: "Modifications enregistrées et vérifiées",
      writeRebootAsk: "Sur NAC/IVI ou BSI, un redémarrage du calculateur est conseillé pour appliquer les changements.",
      startTimer: "Lancer le compte à rebours (2 min)",
      timerDone: "Attente terminée. Vous pouvez remettre le contact.",
      backupLoaded: "Sauvegarde chargée ({n} zone(s) prêtes à restaurer).",
      backupInvalid: "Fichier de sauvegarde invalide.",
      ecuNoCoding: "Ce calculateur est en lecture seule (télécodage non supporté).",
      ecuUnknownKey: "Clé Seed-Key indisponible pour ce calculateur (lecture seule / DTC).",
      invalidZoneCode: "Référence non lisible par CAN",
      checkBatteryObd: "Batterie / OBD",
      rawLin: "ID LIN (opt.)",
      otaTitle: "Mise à jour firmware (OTA Wi-Fi)",
      otaDesc: "Mettez à jour LionCode par Wi-Fi sans ouvrir le boîtier. Seuls les fichiers signés par LionCode (_ota_firmado.bin) sont acceptés. Ne coupez pas l'alimentation.",
      otaUploadBtn: "Installer firmware (.bin)",
      otaPickFile: "Sélectionnez d'abord un fichier .bin.",
      otaConfirm: "Installer ce firmware par Wi-Fi ? LionCode redémarrera automatiquement.",
      otaUploading: "Envoi du firmware...",
      otaDone: "Firmware installé. Redémarrage de LionCode...",
      csvNeedEcu: "Pour charger cette sauvegarde, ouvrez d'abord le calculateur cible (ex. BSI2010, NAC, IVI).",
      lowBatteryWarn: "⚠️ Batterie faible ({v} V) : branchez un chargeur avant de télécoder.",
      engineRunningWarn: "⚠️ Moteur tournant ({rpm} tr/min) : coupez le moteur et laissez le contact ON.",
      mCarplayTitle: "Activer Apple CarPlay et Android Auto",
      mCarplayDesc: "Assistant guidé pour écrans NAC, RCC et IVI (sauvegarde automatique et redémarrage).",
      mCamTitle: "Activer la caméra de recul",
      mCamDesc: "Active l'entrée caméra de recul sur écrans NAC, RCC ou IVI (si la caméra est installée).",
      mScreenVinTitle: "Appairer un écran de remplacement (NAC / RCC / IVI)",
      mScreenVinDesc: "Écrit le VIN de votre véhicule dans un écran NAC, RCC ou IVI de remplacement pour éviter le bip.",
      catBody: "Carrosserie et Confort",
      catMedia: "Multimédia et Audio",
      catCluster: "Combiné et Écrans",
      catEngine: "Moteur / Injection",
      catGearbox: "Boîte Automatique",
      catBrakes: "Freins ABS / ESP",
      catSteering: "Direction Assistée",
      catParking: "Aide au Stationnement",
      catAdas: "Caméras et ADAS",
      catEv: "Électrique / Hybride (EV)",
      catSafety: "Airbag et Sécurité",
      catTelematics: "Télématique et Connectivité",
      mEcoTitle: "Sortir du mode Éco",
      mEcoDesc: "Quitte le mode économie d'énergie sur BSI2010.",
      mBatTitle: "Enregistrer batterie 12 V",
      mBatDesc: "Déclare le remplacement de la batterie 12 V dans le calculateur moteur.",
      mScrTitle: "Reset défauts SCR / AdBlue",
      mScrDesc: "Assistant complet après réparation : DF2B ou DD1E + effacement DTC + attente Power-Latch.",
      mSsTitle: "Stop & Start (Inhiber / Normal)",
      mSsDesc: "Inhibe l'arrêt automatique ou rétablit le fonctionnement normal (EDC17C60, DCM62).",
      mRadioTitle: "Appairer autoradio RD4 / RD45 et éviter le bip",
      mRadioDesc: "Inscrit votre VIN dans un autoradio RD4 / RD45 de remplacement pour éviter le bip.",
      nrc22: "Conditions incorrectes : vérifiez contact ON et moteur ARRÊTÉ.",
      nrc31: "Requête hors plage : zone non supportée.",
      nrc33: "Accès sécurité refusé (Secure Gateway actif ?).",
      nrc35: "Clé Seed-Key incorrecte : essayez une autre variante.",
      nrc36: "Trop de tentatives échouées. Patientez avant de réessayer.",
      nrc37: "Délai de sécurité actif sur le calculateur.",
      nrc11: "Service non supporté.",
      nrc12: "Sous-fonction non supportée.",
      nrc7E: "Opération non autorisée dans cette session.",
    },
    de: {
      subtitle: "Autonome PSA / Stellantis Diagnose",
      disconnected: "Getrennt",
      connected: "Verbunden",
      navHome: "Start",
      navMaint: "Wartung",
      navEcus: "Steuergeräte",
      navExpert: "Experte",
      noCarTitle: "Mit Fahrzeug verbinden",
      noCarSub: "Bei eingeschalteter Zündung (Motor AUS) auf «Fahrzeug erkennen» tippen, um Modell und OBD-Bus zu erkennen.",
      detectCar: "Fahrzeug erkennen",
      chipBattery: "Batterie", chipEngine: "Motor", engineStopped: "Aus (0 U/min)", chipCoolant: "Kühlmittel", chipArch: "Arch.", chipScreen: "Display",
      detecting: "Erkenne Fahrzeug...",
      carDetected: "Fahrzeug erkannt",
      carDetectFallback: "BSI2010 antwortet nicht (ggf. AEE2004 oder Zündung AUS). Wartung und Steuergeräte bleiben nutzbar.",
      qaScanTitle: "Schnell-Fehlerscan",
      qaScanSub: "Prüft automatisch die wichtigsten Steuergeräte des Fahrzeugs.",
      qaEcoTitle: "Eco-Modus beenden",
      qaEcoSub: "Beendet den Energiesparmodus im BSI2010.",
      qaMaintTitle: "Geführte Wartung",
      qaMaintSub: "CarPlay, Kamera, 12-V-Batterie, SCR / AdBlue, Stop & Start und Display-/Radio-VIN.",
      qaEcusTitle: "Steuergeräte & Codierung",
      qaEcusSub: "Rückfahrkamera, CarPlay, Parksensoren, Tacho, Lenkung u.v.m.",
      scanResultsTitle: "Ergebnis Schnellscan",
      close: "Schließen",
      scanningModule: "Prüfe",
      scanDone: "Scan abgeschlossen",
      noFaultsBadge: "Keine Fehler",
      faultsBadge: "{n} Fehler",
      noReplyBadge: "Keine Antwort",
      maintHeading: "Wartung & geführte Assistenten",
      maintIntro: "Jeder Assistent führt Schritt für Schritt durch den Ablauf. Keine Wartungsroutine benötigt einen Seed-Key.",
      startWizard: "Assistent starten",
      searchFuncLabel: "System oder Funktion suchen",
      searchFuncPh: "z.B. Parkhilfe, Bremsen, Kamera, Radio, Tacho, BSI, NAC...",
      backToList: "← Zurück zu Steuergeräten",
      ecuVariant: "Variante (Auto Seed-Key)",
      connect: "Verbinden",
      disconnect: "Trennen",
      readZones: "Konfiguration lesen",
      downloadBackup: "Backup speichern",
      reviewSave: "Prüfen & schreiben",
      rebootEcu: "ECU neu starten",
      tabZones: "Konfiguration / Zonen",
      tabDtcs: "Fehlercodes (DTC)",
      zoneFilterPh: "Parameter oder Zone filtern (z.B. Kamera, VIN, 2101)...",
      zonesHint: "Auf Verbinden und dann Konfiguration lesen klicken.",
      readDtcs: "Fehler lesen (DTC)",
      clearDtcs: "Fehler löschen (DTC)",
      dtcHint: "Steuergerät verbinden, um Fehlercodes zu lesen oder zu löschen.",
      expertEcuTitle: "Vollständige Technik-Auswahl (53 ECUs)",
      searchEcu: "Technik-Code / Familie suchen",
      ecuLabel: "Technisches Steuergerät",
      obdPins: "OBD-Pins",
      pinsAuto: "Auto (3/8 ↔ 6/14)",
      openInWorkspace: "Steuergerät öffnen",
      restoreBackup: "Backup laden",
      linNote: "Hinweis: Die 3 [LIN]-Module (EMF_DGT_UDS_GP, BECB_GEN4, VCI) nutzen erweitertes ISO-TP (lin_id), von LionCode unterstützt.",
      tabRaw: "Raw ISO-TP Konsole",
      rawTx: "TX ID (hex)",
      rawRx: "RX ID (hex)",
      rawHex: "ISO-TP Frame (hex)",
      rawHexPh: "z.B. 22 F1 90",
      send: "Senden",
      safetyTitle: "Sicherheit & Über LionCode",
      usbWarning: "⚠️ USB-C niemals mit einem PC verbinden, während das Gerät an der OBD-Buchse des Fahrzeugs steckt.",
      licenseInfo: "LionCode Standalone (ESP32-C3) · Freie Software unter GNU GPLv3. Basierend auf PyPSADiag (Marc Postema) und PSA Seed-Key.",
      all: "Alle",
      readBtn: "Lesen",
      readOnly: "Nur Lesen",
      notRead: "Nicht gelesen",
      notReadHex: "Nicht gelesen (hex)",
      currentVal: "Aktueller Wert",
      connecting: "Verbinde mit",
      connectFailed: "Verbindung fehlgeschlagen",
      loadingEcu: "Lade Parameter...",
      ecuReady: "Steuergerät bereit ({n} Zonen).",
      readingProgress: "Lese",
      readDone: "Auslesen beendet: {ok}/{total} Zonen.",
      readingDtcs: "Lese Fehler...",
      noDtcs: "Keine Fehlercodes gespeichert.",
      dtcNoDesc: "Keine Beschreibung verfügbar",
      dtcStatus: "Status",
      confirmClearDtc: "Alle Fehlercodes (DTC) dieses Steuergeräts löschen?",
      dtcsCleared: "Fehlercodes erfolgreich gelöscht.",
      confirmReboot: "Steuergerät jetzt neu starten?",
      rebooting: "Neustart läuft...",
      rebootDone: "Steuergerät erfolgreich neu gestartet.",
      stepOf: "Schritt {a} von {b}",
      next: "Weiter",
      back: "Zurück",
      cancel: "Abbrechen",
      finish: "Fertig",
      execute: "Jetzt ausführen",
      doNotTurnOff: "Zündung nicht ausschalten und WLAN nicht trennen.",
      backupSavedAuto: "Backup gesichert. Schreiben ist freigegeben.",
      wizAutoBackup: "Beim Bestätigen wird automatisch ein Backup der aktuellen Konfiguration gespeichert.",
      wizBackupRunning: "Vorheriges Backup von {ecu} wird gespeichert...",
      wizBackupDone: "Backup gespeichert ({z} Zonen, {d} DTCs · {file}).",
      backupFailed: "Backup konnte nicht erstellt werden ({e}). Es wurde nichts ins Steuergerät geschrieben.",
      downloadBackupFirst: "1. Backup herunterladen",
      confirmWriteNow: "Bestätigen & schreiben",
      beforeCol: "Vorher",
      afterCol: "Nachher",
      zoneCol: "Parameter / Zone",
      writeSuccessTitle: "Änderungen gespeichert und geprüft",
      writeRebootAsk: "Bei Multimedia (NAC/IVI) oder BSI wird ein Steuergeräte-Neustart empfohlen.",
      startTimer: "2-Minuten-Timer starten",
      timerDone: "Wartezeit beendet. Zündung kann wieder eingeschaltet werden.",
      backupLoaded: "Backup geladen ({n} Zone(n) bereit zur Wiederherstellung).",
      backupInvalid: "Ungültige Backup-Datei.",
      ecuNoCoding: "Dieses Steuergerät ist schreibgeschützt (Codierung nicht unterstützt).",
      ecuUnknownKey: "Seed-Key für dieses Steuergerät nicht verfügbar (nur Lesen / DTC).",
      invalidZoneCode: "Nicht über CAN lesbare Referenz",
      checkBatteryObd: "Batterie / OBD",
      rawLin: "LIN ID (opt.)",
      otaTitle: "Firmware-Update (WLAN OTA)",
      otaDesc: "Aktualisieren Sie LionCode per WLAN ohne Öffnen des Gehäuses. Nur von LionCode signierte Dateien (_ota_firmado.bin) werden akzeptiert. Stromversorgung nicht trennen.",
      otaUploadBtn: "Firmware (.bin) installieren",
      otaPickFile: "Bitte zuerst eine .bin-Datei auswählen.",
      otaConfirm: "Diese Firmware per WLAN installieren? LionCode startet danach neu.",
      otaUploading: "Lade Firmware hoch...",
      otaDone: "Firmware installiert. LionCode startet neu...",
      csvNeedEcu: "Zum Laden dieses Backups zuerst das Ziel-Steuergerät öffnen (z. B. BSI2010, NAC, IVI).",
      lowBatteryWarn: "⚠️ Batteriespannung niedrig ({v} V): vor dem Codieren Ladegerät anschließen.",
      engineRunningWarn: "⚠️ Motor läuft ({rpm} U/min): Motor abstellen, Zündung EIN lassen.",
      mCarplayTitle: "Apple CarPlay & Android Auto aktivieren",
      mCarplayDesc: "Geführter Assistent für NAC-, RCC- und IVI-Displays (inkl. Backup & Neustart).",
      mCamTitle: "Rückfahrkamera aktivieren",
      mCamDesc: "Aktiviert die Rückfahrkamera auf NAC-, RCC- oder IVI-Displays (bei verbauter Kamera).",
      mScreenVinTitle: "Ersatz-Display anlernen (NAC / RCC / IVI)",
      mScreenVinDesc: "Schreibt Ihre FIN in ein Ersatz-Display (NAC, RCC oder IVI), stellt das Piepen ab und startet es neu.",
      catBody: "Karosserie & Komfort",
      catMedia: "Multimedia & Audio",
      catCluster: "Kombiinstrument & Displays",
      catEngine: "Motor / Einspritzung",
      catGearbox: "Automatikgetriebe",
      catBrakes: "ABS / ESP Bremsen",
      catSteering: "Servolenkung",
      catParking: "Einparkhilfe & Sensoren",
      catAdas: "Kameras & Assistenz (ADAS)",
      catEv: "Elektro / Hybrid (EV)",
      catSafety: "Airbag & Sicherheit",
      catTelematics: "Telematik & Konnektivität",
      mEcoTitle: "Eco-Modus beenden",
      mEcoDesc: "Beendet den Energiesparmodus im BSI2010.",
      mBatTitle: "12-V-Batteriewechsel registrieren",
      mBatDesc: "Meldet eine neue 12-V-Batterie im Motorsteuergerät an (VD46, MED17, EDC17C60, DCM71).",
      mScrTitle: "SCR-/AdBlue-Fehler zurücksetzen",
      mScrDesc: "Komplett-Assistent nach Reparatur: DF2B/DD1E + DTC löschen + Power-Latch-Timer.",
      mSsTitle: "Stop & Start (Sperren / Normal)",
      mSsDesc: "Sperrt Autostopp oder stellt Normalbetrieb wieder her (EDC17C60, DCM62).",
      mRadioTitle: "Ersatz-Radio RD4 / RD45 anlernen & Piepen abstellen",
      mRadioDesc: "Programmiert Ihre FIN in ein Ersatz-Radio (RD4/RD45), um das Piepen abzustellen.",
      nrc22: "Bedingungen nicht erfüllt: Zündung EIN und Motor AUS prüfen.",
      nrc31: "Anfrage außerhalb des Bereichs.",
      nrc33: "Sicherheitszugriff verweigert (evtl. Secure Gateway aktiv).",
      nrc35: "Falscher Seed-Key: andere Variante versuchen.",
      nrc36: "Zu viele Fehlversuche. Bitte warten.",
      nrc37: "Sicherheits-Sperrzeit im Steuergerät aktiv.",
      nrc11: "Dienst nicht unterstützt.",
      nrc12: "Unterfunktion nicht unterstützt.",
      nrc7E: "In dieser Diagnosesitzung nicht erlaubt.",
    },
  };

  /* ==================== 2. NOMBRES HUMANOS PARA LAS 53 ECUS ==================== */
  const LIN_ECUS = new Set(["EMF_DGT_UDS_GP", "BECB_GEN4", "VCI"]);

  const ECU_HUMAN = {
    // Carrocería y Confort
    BSI2010:           { cat: "catBody", es: "Carrocería y Confort (BSI)", en: "Body & Comfort (BSI)", fr: "Boîtier de Servitude (BSI)", de: "Zentralelektronik (BSI)", kw: "luces cierre limpias vin confort bsi" },
    VERINS_MOTORISES:  { cat: "catBody", es: "Portón trasero motorizado", en: "Motorized Tailgate", fr: "Hayon motorisé", de: "Elektrische Heckklappe", kw: "maletero porton" },
    SDCM:              { cat: "catBody", es: "Módulo de climatización / asientos", en: "Climate / Seat Module", fr: "Module climatisation / sièges", de: "Klima- / Sitzmodul", kw: "clima asientos" },
    COM2008P:          { cat: "catBody", es: "Mandos bajo volante (COM2008)", en: "Steering Column Switches", fr: "Commandes sous volant", de: "Lenkstockschalter", kw: "volante mandos intermitentes" },
    BECB_GEN2:         { cat: "catBody", es: "Sensor estado de batería (AEE2004)", en: "Battery Charge Sensor (AEE2004)", fr: "Boîtier état charge batterie", de: "Batteriesensor", kw: "bateria becb" },
    BECB_GEN4:         { cat: "catBody", es: "Sensor estado de batería Gen 4 [LIN]", en: "Battery Charge Sensor Gen 4 [LIN]", fr: "Boîtier état charge batterie Gen 4 [LIN]", de: "Batteriesensor Gen 4 [LIN]", kw: "bateria becb lin" },
    VCI:               { cat: "catBody", es: "Interfaz LIN / Carga inteligente (VCI) [LIN]", en: "LIN Control Interface (VCI) [LIN]", fr: "Interface LIN (VCI) [LIN]", de: "LIN-Schnittstelle (VCI) [LIN]", kw: "vci lin carroceria" },
    // Multimedia y Audio
    NAC:               { cat: "catMedia", es: "Navegador táctil NAC", en: "NAC Touchscreen Navigation", fr: "Navigation tactile NAC", de: "NAC Navigationssystem", kw: "carplay android auto camara pantalla radio nac" },
    RCC:               { cat: "catMedia", es: "Pantalla táctil RCC (sin GPS)", en: "RCC Touchscreen (No GPS)", fr: "Écran tactile RCC", de: "RCC Touchscreen", kw: "carplay android auto camara radio rcc" },
    IVI:               { cat: "catMedia", es: "Sistema Multimedia IVI (NEA2020)", en: "IVI Infotainment (NEA2020)", fr: "Système multimédia IVI", de: "IVI Infotainment (NEA2020)", kw: "carplay android auto camara ivi pantalla" },
    FMUX:              { cat: "catMedia", es: "Botonera central (FMUX)", en: "Center Console Buttons", fr: "Façade multifonction", de: "Mittelkonsolen-Tasten", kw: "botones teclas" },
    FMUX_IVI:          { cat: "catMedia", es: "Botonera central IVI (NEA2020)", en: "IVI Console Buttons", fr: "Façade multifonction IVI", de: "IVI Bedienfeld", kw: "botones teclas ivi" },
    RD4:               { cat: "catMedia", es: "Radio RD4 (AEE2004)", en: "RD4 Radio (AEE2004)", fr: "Autoradio RD4", de: "RD4 Radio", kw: "radio pitido vin aux" },
    RD45:              { cat: "catMedia", es: "Radio RD45 Bluetooth (AEE2004)", en: "RD45 Bluetooth Radio", fr: "Autoradio RD45 Bluetooth", de: "RD45 Bluetooth-Radio", kw: "radio pitido vin bluetooth aux" },
    AMPLI_AUDIO:       { cat: "catMedia", es: "Amplificador Hi-Fi / Focal / Denon", en: "Hi-Fi Audio Amplifier", fr: "Amplificateur audio Hi-Fi", de: "Hi-Fi Audioverstärker", kw: "audio sonido denon focal" },
    // Cuadro y Pantallas
    CIROCCO:           { cat: "catCluster", es: "Cuadro digital i-Cockpit (CIROCCO)", en: "Digital Cluster (CIROCCO)", fr: "Combiné numérique CIROCCO", de: "Digitales Kombiinstrument (CIROCCO)", kw: "cuadro relojes temas cockpit" },
    CIROCCO_B78:       { cat: "catCluster", es: "Cuadro digital C4 Picasso II (B78)", en: "C4 Picasso II Digital Cluster", fr: "Combiné C4 Picasso II", de: "C4 Picasso II Kombiinstrument", kw: "cuadro picasso" },
    COMBINE_UDS:       { cat: "catCluster", es: "Cuadro de instrumentos (UDS)", en: "Instrument Cluster (UDS)", fr: "Combiné d'instruments", de: "Kombiinstrument (UDS)", kw: "cuadro velocidad km" },
    COMBINE_UDS_EV:    { cat: "catCluster", es: "Cuadro de instrumentos Eléctrico (EV)", en: "EV Instrument Cluster", fr: "Combiné véhicule électrique", de: "EV Kombiinstrument", kw: "cuadro electrico ev" },
    COMBINE:           { cat: "catCluster", es: "Cuadro de instrumentos (estándar)", en: "Instrument Cluster (Standard)", fr: "Combiné standard", de: "Kombiinstrument Standard", kw: "cuadro" },
    VTH2010:           { cat: "catCluster", es: "Head-Up Display (Proyección parabrisas)", en: "Head-Up Display (HUD)", fr: "Affichage tête haute (VTH)", de: "Head-Up-Display", kw: "hud proyeccion parabrisas" },
    MATT2010:          { cat: "catCluster", es: "Pantalla central del cuadro (AEE2010)", en: "Cluster Matrix Display (AEE2010)", fr: "Matrice combiné (AEE2010)", de: "Tacho-Matrixdisplay", kw: "pantalla cuadro" },
    MATT2004:          { cat: "catCluster", es: "Pantalla central del cuadro (AEE2004)", en: "Cluster Matrix Display (AEE2004)", fr: "Matrice combiné (AEE2004)", de: "Tacho-Matrixdisplay (AEE2004)", kw: "pantalla cuadro" },
    EMF_C_UDS_M3_M4_V4_9804494380: { cat: "catCluster", es: "Pantalla multifunción C (301 / C-Elysée)", en: "Type-C Display (301 / C-Elysée)", fr: "Écran multifonction C (UDS)", de: "Multifunktionsdisplay C (UDS)", kw: "pantalla 301 elysee" },
    EMF_C_SC_T8_9800853380_00:     { cat: "catCluster", es: "Pantalla multifunción C (AEE2004)", en: "Type-C Display (AEE2004)", fr: "Écran multifonction C", de: "Multifunktionsdisplay C", kw: "pantalla 207 308 c4" },
    EMF_A_T6_17_0A_9664222280:     { cat: "catCluster", es: "Pantalla multifunción A (307 / 207)", en: "Type-A Display (307 / 207)", fr: "Écran multifonction A", de: "Multifunktionsdisplay A", kw: "pantalla 307 207" },
    EMF_DGT_LVDS_BD:               { cat: "catCluster", es: "Pantalla táctil LVDS", en: "LVDS Touchscreen Display", fr: "Écran tactile LVDS", de: "LVDS-Display", kw: "pantalla lvds" },
    EMF_DGT_UDS_GP:                { cat: "catCluster", es: "Pantalla multifunción LIN (DGT7CFF) [LIN]", en: "LIN Display (DGT7CFF) [LIN]", fr: "Écran multifonction LIN [LIN]", de: "LIN-Display (DGT7CFF) [LIN]", kw: "pantalla dgt7cff lin" },
    // Motor / Inyección
    INJ_UDS:                     { cat: "catEngine", es: "Motor / Inyección (UDS)", en: "Engine / Injection (UDS)", fr: "Calculateur Moteur (UDS)", de: "Motorsteuergerät (UDS)", kw: "motor inyeccion adblue fap" },
    INJ_UDS_UNI:                 { cat: "catEngine", es: "Motor / Inyección Universal", en: "Engine ECU Universal", fr: "Moteur Universel", de: "Motorsteuergerät Universal", kw: "motor inyeccion" },
    INJ_UDS_UNI_VD46_BODYWORK_3: { cat: "catEngine", es: "Motor gasolina PureTech (VD46)", en: "PureTech Petrol Engine (VD46)", fr: "Moteur Essence VD46", de: "Benzinmotor VD46", kw: "motor gasolina puretech vd46" },
    CMM_VD56:                    { cat: "catEngine", es: "Motor gasolina PureTech (VD56)", en: "PureTech Petrol Engine (VD56)", fr: "Moteur Essence VD56", de: "Benzinmotor VD56", kw: "motor gasolina puretech vd56" },
    MED17_4_4:                   { cat: "catEngine", es: "Motor gasolina THP (MED17.4.4)", en: "THP Petrol Engine (MED17.4.4)", fr: "Moteur THP (MED17.4.4)", de: "THP Benzinmotor (MED17.4.4)", kw: "motor thp med17" },
    // Caja de cambios
    BVA_AM6_AT6_UDS: { cat: "catGearbox", es: "Cambio automático EAT6 / AM6", en: "EAT6 / AM6 Automatic Gearbox", fr: "Boîte auto EAT6 / AM6", de: "EAT6 / AM6 Automatik", kw: "cambio caja automatica eat6" },
    BVA_AxN8:        { cat: "catGearbox", es: "Cambio automático EAT8 (AxN8)", en: "EAT8 Automatic Gearbox", fr: "Boîte auto EAT8", de: "EAT8 Automatik", kw: "cambio caja automatica eat8" },
    // Frenos ABS / ESP
    ESP90:        { cat: "catBrakes", es: "Frenos ABS / Control de estabilidad (ESP90)", en: "ABS / Stability Control (ESP90)", fr: "Freins ABS / ESP90", de: "ABS / ESP90 Bremsen", kw: "frenos abs esp control estabilidad" },
    ESPMK100_UDS: { cat: "catBrakes", es: "Frenos ABS / Control de estabilidad (MK100)", en: "ABS / Stability Control (MK100)", fr: "Freins ABS / ESP MK100", de: "ABS / ESP MK100 Bremsen", kw: "frenos abs esp mk100" },
    // Dirección
    DAE_UDS:  { cat: "catSteering", es: "Dirección asistida eléctrica (AEE2010 / NEA2020)", en: "Electric Power Steering (UDS)", fr: "Direction assistée (UDS)", de: "Elektrische Servolenkung (UDS)", kw: "direccion volante lka carril citypark" },
    DAE_BVH2: { cat: "catSteering", es: "Dirección asistida (AEE2004 · KWP)", en: "Power Steering (AEE2004)", fr: "Direction assistée (AEE2004)", de: "Servolenkung (AEE2004)", kw: "direccion volante 207 308 c4" },
    // Aparcamiento
    AAS_UDS_G5: { cat: "catParking", es: "Sensores de aparcamiento (Gen 5)", en: "Parking Sensors (Gen 5)", fr: "Aide au stationnement (G5)", de: "Einparkhilfe Sensoren (G5)", kw: "sensores aparcamiento parking aas" },
    AAS_UDS_G6: { cat: "catParking", es: "Sensores de aparcamiento (Gen 6)", en: "Parking Sensors (Gen 6)", fr: "Aide au stationnement (G6)", de: "Einparkhilfe Sensoren (G6)", kw: "sensores aparcamiento parking aas" },
    CPK_UDS_G5: { cat: "catParking", es: "Aparcamiento semiautomático (Park Assist)", en: "Semi-Auto Park Assist (CPK)", fr: "Park Assist (CPK)", de: "Einparkassistent (CPK)", kw: "park assist aparcamiento automatico" },
    VP360:      { cat: "catParking", es: "Cámaras 360° / Visiopark 2", en: "360° Cameras / Visiopark 2", fr: "Caméras 360° / Visiopark 2", de: "360°-Kameras / Visiopark 2", kw: "camara 360 visiopark aparcamiento" },
    // ADAS
    CVM2:      { cat: "catAdas", es: "Cámara multifunción parabrisas (CVM2)", en: "Windshield ADAS Camera (CVM2)", fr: "Caméra pare-brise (CVM2)", de: "Frontkamera ADAS (CVM2)", kw: "camara señales carril luces largas adas" },
    CVM3:      { cat: "catAdas", es: "Cámara multifunción parabrisas (CVM3)", en: "Windshield ADAS Camera (CVM3)", fr: "Caméra pare-brise (CVM3)", de: "Frontkamera ADAS (CVM3)", kw: "camara señales carril adas cvm3" },
    ARTIV_UDS: { cat: "catAdas", es: "Radar frontal / Control crucero adaptativo", en: "Front Radar / Adaptive Cruise", fr: "Radar avant / Régulateur adaptatif", de: "Frontradar / ACC", kw: "radar crucero adaptativo frenada emergencia" },
    RADAR_AV4: { cat: "catAdas", es: "Radar frontal generación 4 (ACC)", en: "Front Radar Gen 4 (ACC)", fr: "Radar avant Gen 4", de: "Frontradar Gen 4", kw: "radar crucero adaptativo acc" },
    // Eléctrico / EV
    E_VCU: { cat: "catEv", es: "Unidad de control tracción eléctrica (EV/PHEV)", en: "Electric Vehicle Control Unit (E-VCU)", fr: "Calculateur véhicule électrique", de: "Elektroantrieb-Steuergerät (E-VCU)", kw: "electrico hibrido ev phev carga" },
    AVAS:  { cat: "catEv", es: "Avisador acústico de peatones (EV)", en: "Pedestrian Sound Alert (AVAS)", fr: "Avertisseur piétons (AVAS)", de: "Fußgängerwarnton (AVAS)", kw: "sonido peatones electrico avas" },
    // Seguridad
    SAC_AUTOLIV: { cat: "catSafety", es: "Airbag y pretensores (AEE2004)", en: "Airbag & Pretensioners (AEE2004)", fr: "Airbag Autoliv", de: "Airbag-Steuergerät", kw: "airbag cinturon seguridad" },
    // Telemática
    BSRF:   { cat: "catTelematics", es: "Módulo telemático y llamada SOS (BSRF)", en: "Telematics & SOS Module (BSRF)", fr: "Boîtier télématique BSRF", de: "Telematikmodul BSRF", kw: "sos llamada emergencia telematica nea2020" },
    BTA_3S: { cat: "catTelematics", es: "Caja telemática autónoma (BTA)", en: "Autonomous Telematics Box (BTA)", fr: "Boîtier télématique BTA", de: "Telematikbox BTA", kw: "sos telematica bta" },
    RTBM:   { cat: "catTelematics", es: "Módulo telemático RTBM", en: "RTBM Telematics Module", fr: "Module télématique RTBM", de: "RTBM Telematikmodul", kw: "telematica rtbm" },
  };

  const CAT_ORDER = [
    "catBody", "catMedia", "catCluster", "catEngine", "catGearbox",
    "catBrakes", "catSteering", "catParking", "catAdas", "catEv", "catSafety", "catTelematics"
  ];

  /* ==================== 3. DECODIFICADOR VIN LIGERO (de check_psa_vin.py) ==================== */
  const VIN_BRANDS = {
    VF3: "Peugeot", VR3: "Peugeot",
    VF7: "Citroën", VR7: "Citroën",
    VR1: "DS Automobiles",
    VXK: "Opel / Vauxhall", W0V: "Opel / Vauxhall", VXV: "Opel / Vauxhall",
    YAR: "Toyota (PSA)",
    ZFA: "Fiat (PSA)",
  };
  const VIN_MODELS = {
    MJ: { m: "3008 II / 5008 II", a: "AEE2010" }, MC: { m: "3008 II / 5008 II", a: "AEE2010" },
    MR: { m: "3008 II / 5008 II", a: "AEE2010" }, M4: { m: "3008 II / 5008 II", a: "AEE2010" },
    LC: { m: "308 II", a: "AEE2010" }, LB: { m: "308 II", a: "AEE2010" }, LR: { m: "308 II SW", a: "AEE2010" },
    FP: { m: "308 III / 408 / Astra L", a: "NEA2020" }, F3: { m: "308 III / DS 4 II / Astra L", a: "NEA2020" }, F4: { m: "308 III SW / DS 4 II", a: "NEA2020" },
    UB: { m: "208 II / 2008 II", a: "AEE2010 / NEA2020" }, UH: { m: "208 II / Corsa F", a: "AEE2010 / NEA2020" },
    UP: { m: "208 II / 2008 II / DS 3 / Corsa F", a: "AEE2010 / NEA2020" }, US: { m: "2008 II / Mokka B", a: "AEE2010 / NEA2020" },
    CA: { m: "208 I", a: "AEE2010" }, CC: { m: "208 I", a: "AEE2010" }, CU: { m: "2008 I", a: "AEE2010" },
    FB: { m: "508 II", a: "AEE2010 / NEA2020" }, FC: { m: "508 II SW", a: "AEE2010 / NEA2020" },
    ND: { m: "C5 X", a: "NEA2020" }, SX: { m: "C3 III", a: "AEE2010" }, "2C": { m: "C3 Aircross I", a: "AEE2010" },
    BA: { m: "C4 III / C4 X", a: "AEE2010 / NEA2020" }, BB: { m: "C4 III / C4 X", a: "AEE2010 / NEA2020" },
    "3D": { m: "C4 Picasso II", a: "AEE2010" }, "3A": { m: "C4 Grand Picasso II", a: "AEE2010" },
    AR: { m: "C5 Aircross", a: "AEE2010" }, JC: { m: "DS 7", a: "AEE2010 / NEA2020" }, J4: { m: "DS 7 (NEA2020)", a: "NEA2020" },
  };
  const VIN_YEARS = {
    A:2010,B:2011,C:2012,D:2013,E:2014,F:2015,G:2016,H:2017,J:2018,K:2019,
    L:2020,M:2021,N:2022,P:2023,R:2024,S:2025,T:2026,V:2027
  };

  function decodeVinInfo(vin) {
    const clean = (vin || "").replace(/[^A-Z0-9]/gi, "").toUpperCase();
    if (clean.length < 10) return null;
    const brand = VIN_BRANDS[clean.slice(0, 3)] || "PSA / Stellantis";
    const vds2 = clean.slice(3, 5);
    const mod = VIN_MODELS[vds2] || (clean[3] === "E" ? { m: "Partner / Berlingo / Rifter / Combo (K9)", a: "AEE2010 / NEA2020" } :
                                     clean[3] === "V" ? { m: "Expert / Jumpy / Traveller / Proace (K0)", a: "AEE2010 / NEA2020" } :
                                     { m: "Vehículo PSA / Stellantis", a: "UDS" });
    const year = VIN_YEARS[clean[9]] || "";
    return { vin: clean.slice(0, 17), brand, model: mod.m, year, arch: mod.a };
  }

  /* ==================== 4. ESTADO GLOBAL ==================== */
  let lang = localStorage.getItem("psa_lang") || "es";
  if (!I18N[lang]) lang = "es";

  let catalog = [];
  let currentMeta = null;
  let currentEcu = null;
  let dtcLookup = {};
  let dtcFailureTypes = {};
  let ecuSuppliers = {};
  let ecuFamilies = {};
  let toolTypes = {};
  let connected = false;
  let activeObdPins = "";
  let activeSubTab = "all";
  let detectedCar = null;
  let zoneValues = {};
  let activeView = "home";
  let wizardLocked = false;
  let powerLatchTimer = null;

  function t(key, vars = {}) {
    let s = (I18N[lang] && I18N[lang][key]) || I18N.es[key] || key;
    for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, String(v));
    return s;
  }

  function ecuLabel(meta) {
    const info = ECU_HUMAN[meta.id];
    if (info) return info[lang] || info.es;
    return meta.name || meta.id;
  }

  function translateError(rawErr) {
    const s = String(rawErr || "Error");
    const m = s.match(/NRC\s+0x([0-9A-F]{2})/i);
    if (m) {
      const code = m[1].toUpperCase();
      const key = "nrc" + code;
      if (I18N[lang][key] || I18N.es[key]) {
        return `${s} — ${t(key)}`;
      }
    }
    return s;
  }

  function showGlobalMsg(text, type = "info") {
    const el = $("globalMsg");
    if (!text) { el.style.display = "none"; return; }
    el.textContent = text;
    el.className = "msg-banner " + type;
    el.style.display = "block";
  }

  async function api(url, body = null) {
    const opts = body ? {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    } : { method: "GET" };
    const r = await fetch(url, opts);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return await r.json();
  }

  function hexToAscii(hex) {
    let out = "";
    for (let i = 0; i + 1 < hex.length; i += 2) {
      const c = parseInt(hex.slice(i, i + 2), 16);
      out += (c >= 32 && c <= 126) ? String.fromCharCode(c) : "";
    }
    return out;
  }

  function asciiToHex(str) {
    return Array.from(str).map(c => c.charCodeAt(0).toString(16).padStart(2, "0").toUpperCase()).join("");
  }

  function maskBigInt(maskStr) {
    if (!maskStr) return 0xFFn;
    const s = String(maskStr).trim();
    if (/^[01]+$/.test(s)) return BigInt("0b" + s);
    return BigInt("0x" + s.replace(/^0x/i, "")) || 0xFFn;
  }

  function maskByteSize(maskStr) {
    if (!maskStr) return 1;
    const m = maskBigInt(maskStr);
    if (m <= 0n) return 1;
    const bits = m.toString(2).length;
    return Math.max(1, Math.ceil(bits / 8));
  }

  function maskShift(maskBig) {
    let m = maskBig;
    let s = 0n;
    while (m > 0n && (m & 1n) === 0n) {
      m >>= 1n;
      s += 1n;
    }
    return s;
  }

  function optionBigInt(opt) {
    if (opt && "mask" in opt) return BigInt("0b" + String(opt.mask).trim());
    if (opt && "value" in opt) return BigInt("0x" + String(opt.value).trim());
    return 0n;
  }

  function matchesZoneLength(obj, byteLen) {
    if (!obj || !("zoneLength" in obj)) return true;
    const zl = obj.zoneLength;
    if (Array.isArray(zl)) return zl.includes(byteLen);
    return Number(zl) === byteLen;
  }

  function isValidHexZone(zCode) {
    return /^[0-9a-fA-F]{2}([0-9a-fA-F]{2})?$/.test(String(zCode || ""));
  }

  function hasBlockedSeedKey(meta) {
    if (!meta) return false;
    if (typeof meta.keys === "string") {
      return meta.keys.trim() === "****";
    }
    if (meta.keys && typeof meta.keys === "object") {
      const vals = Object.values(meta.keys).map(v => String(v || "").trim());
      return vals.length > 0 && vals.every(v => v === "****" || v === "");
    }
    return false;
  }

  function isEcuWritable(meta) {
    if (!meta) return false;
    if (meta.coding === false) return false;
    if (hasBlockedSeedKey(meta)) return false;
    return true;
  }

  function resolveParamOptions(obj) {
    if (!obj) return null;
    if (Array.isArray(obj.params)) return obj.params;
    if (obj.params_ref && currentEcu && currentEcu.enums && Array.isArray(currentEcu.enums[obj.params_ref])) {
      return currentEcu.enums[obj.params_ref];
    }
    return null;
  }

  function formatDateHex(hex) {
    if (!hex || hex.length < 6) return hex || "";
    const d = parseInt(hex.slice(0, 2), 16);
    const m = parseInt(hex.slice(2, 4), 16);
    const y = parseInt(hex.slice(4, 6), 16);
    if (y >= 30 || d > 31 || m > 12) {
      return `${hex.slice(0, 2)}.${hex.slice(2, 4)}.${hex.slice(4, 6)}`;
    }
    return `${String(d).padStart(2, "0")}.${String(m).padStart(2, "0")}.${String(y).padStart(2, "0")}`;
  }

  function replaceHexSlice(curHex, byteIdx, byteSize, newSliceHex) {
    const start = byteIdx * 2;
    const len = byteSize * 2;
    const padded = newSliceHex.toUpperCase().padStart(len, "0").slice(-len);
    return curHex.slice(0, start) + padded + curHex.slice(start + len);
  }

  function sleepMs(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  function formatPins(p) {
    if (p === "3_8") return "OBD 3/8";
    if (p === "6_14") return "OBD 6/14";
    return "";
  }

  function switchView(viewName) {
    if (wizardLocked) return;
    activeView = viewName;
    document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === "view-" + viewName));
    document.querySelectorAll(".nav-item").forEach(b => b.classList.toggle("active", b.dataset.view === viewName));
    window.scrollTo(0, 0);
  }

  function updateStatusBadge() {
    const b = $("statusBadge");
    const pinsTxt = formatPins(activeObdPins);
    if (connected && currentMeta) {
      b.textContent = `${t("connected")} · ${ecuLabel(currentMeta).slice(0, 22)}${pinsTxt ? " · " + pinsTxt : ""}`;
      b.className = "badge on";
    } else if (detectedCar) {
      b.textContent = `${detectedCar.brand} ${detectedCar.model.split("/")[0].trim()}${pinsTxt ? " · " + pinsTxt : ""}`;
      b.className = "badge on";
    } else {
      b.textContent = t("disconnected");
      b.className = "badge off";
    }
  }

  /* ==================== 5. INICIO: DETECTAR COCHE, SALUD OBD Y ESCANEO RÁPIDO ==================== */
  async function checkObdBasics(silent = false) {
    const chips = $("obdHealthChips");
    if (!silent) showGlobalMsg("OBD-II (7DF/7E8)...", "info");
    try {
      const r = await api("/api/obd_basics", {});
      if (!r.ok) {
        if (!silent) showGlobalMsg(r.error || "OBD-II sin respuesta", "info");
        return null;
      }
      const parts = [];
      if (typeof r.voltage_v === "number") {
        const vStr = r.voltage_v.toFixed(2);
        const low = r.voltage_v < 11.8;
        parts.push(`<span class="chip" style="${low ? "border-color:#d97706;color:#fde68a;" : ""}"><b>🔋 ${t("chipBattery")}:</b> ${vStr} V</span>`);
        if (low && !silent) showGlobalMsg(t("lowBatteryWarn", { v: vStr }), "err");
      }
      if (typeof r.rpm === "number") {
        const running = r.rpm > 0;
        parts.push(`<span class="chip" style="${running ? "border-color:#dc2626;color:#fca5a5;" : ""}"><b>${t("chipEngine")}:</b> ${running ? r.rpm + " rpm" : t("engineStopped")}</span>`);
        if (running && !silent) showGlobalMsg(t("engineRunningWarn", { rpm: r.rpm }), "err");
      }
      if (typeof r.coolant_c === "number") {
        parts.push(`<span class="chip"><b>🌡️ ${t("chipCoolant")}:</b> ${r.coolant_c} °C</span>`);
      }
      if (parts.length > 0) {
        chips.style.display = "flex";
        chips.innerHTML = parts.join("");
        if (!silent && !(r.voltage_v < 11.8) && !(r.rpm > 0)) {
          showGlobalMsg(`OBD-II OK${typeof r.voltage_v === "number" ? " · " + r.voltage_v.toFixed(2) + " V" : ""}`, "ok");
        }
      }
      return r;
    } catch (e) {
      if (!silent) showGlobalMsg(`OBD-II: ${e.message}`, "err");
      return null;
    }
  }

  async function probeMultimediaHint(pins) {
    // Sondeo no invasivo de pantalla/radio (764/664 UDS o 760/660 KWP)
    try {
      const c = await api("/api/connect", {
        tx_id: "764", rx_id: "664", protocol: "uds",
        ecu_id: pins === "6_14" ? "IVI" : "NAC",
        obd_pins: pins || ($("obdPinsSelect").value || "auto"),
      });
      if (c.ok) {
        const usedPins = c.obd_pins || pins;
        const z2131 = await api("/api/read_zone", { zone: "2131" });
        await api("/api/disconnect", {});
        if (usedPins === "6_14") return "IVI (NEA2020)";
        return z2131.ok ? "NAC / RCC (UDS)" : "Multimedia UDS (764)";
      }
    } catch (_) {}
    try {
      const k = await api("/api/connect", {
        tx_id: "760", rx_id: "660", protocol: "kwp_hab", ecu_id: "RD45", obd_pins: "3_8",
      });
      if (k.ok) {
        await api("/api/disconnect", {});
        return "Radio RD4 / RD45 (KWP)";
      }
    } catch (_) {}
    return "";
  }

  async function detectVehicle() {
    const btn = $("btnDetectCar");
    btn.disabled = true;
    showGlobalMsg(t("detecting"), "info");
    try {
      const r = await api("/api/connect", {
        tx_id: "752", rx_id: "652", protocol: "uds", ecu_id: "BSI2010",
        obd_pins: $("obdPinsSelect").value || "auto",
      });
      if (r.obd_pins) activeObdPins = r.obd_pins;
      if (!r.ok) {
        const mediaFallback = await probeMultimediaHint("3_8");
        await checkObdBasics(true);
        showGlobalMsg(mediaFallback
          ? `${t("carDetectFallback")} (${mediaFallback})`
          : t("carDetectFallback"), "info");
        return;
      }
      const zr = await api("/api/read_zone", { zone: "F190" });
      await api("/api/disconnect", {});
      connected = false;

      const vinRaw = zr.ok ? hexToAscii(zr.data || "") : "";
      const info = decodeVinInfo(vinRaw);
      detectedCar = info || { vin: vinRaw || "—", brand: "PSA / Stellantis", model: "BSI2010", year: "", arch: activeObdPins === "6_14" ? "NEA2020" : "AEE2010" };

      const mediaHint = await probeMultimediaHint(activeObdPins);
      const obdInfo = await checkObdBasics(true);

      $("carTitle").textContent = `${detectedCar.brand} ${detectedCar.model}${detectedCar.year ? " (" + detectedCar.year + ")" : ""}`;
      $("carSubtitle").textContent = `${t("carDetected")} · ${activeObdPins === "6_14" ? "NEA2020 (6/14)" : "AEE2010 (3/8)"}`;
      const chips = $("carInfoChips");
      chips.style.display = "flex";
      chips.innerHTML = `
        <span class="chip"><b>VIN:</b> ${detectedCar.vin}</span>
        <span class="chip"><b>Bus:</b> ${formatPins(activeObdPins) || "Auto"}</span>
        <span class="chip"><b>${t("chipArch")}:</b> ${detectedCar.arch}</span>
        ${mediaHint ? `<span class="chip"><b>${t("chipScreen")}:</b> ${mediaHint}</span>` : ""}
      `;
      updateStatusBadge();
      if (obdInfo && typeof obdInfo.voltage_v === "number" && obdInfo.voltage_v < 11.8) {
        showGlobalMsg(t("lowBatteryWarn", { v: obdInfo.voltage_v.toFixed(2) }), "err");
      } else if (obdInfo && typeof obdInfo.rpm === "number" && obdInfo.rpm > 0) {
        showGlobalMsg(t("engineRunningWarn", { rpm: obdInfo.rpm }), "err");
      } else {
        showGlobalMsg(`${t("carDetected")}: ${detectedCar.brand} ${detectedCar.model} (${detectedCar.vin})`, "ok");
      }
    } catch (e) {
      showGlobalMsg(`${t("connectFailed")}: ${e.message}`, "err");
    } finally {
      btn.disabled = false;
    }
  }

  async function runQuickScan() {
    const panel = $("quickScanPanel");
    const prog = $("quickScanProgress");
    const list = $("quickScanResults");
    panel.style.display = "block";
    list.innerHTML = "";

    const targets = ["BSI2010", "INJ_UDS", "ESP90", "ESPMK100_UDS", "NAC", "RCC", "IVI", "DAE_UDS", "AAS_UDS_G6", "AAS_UDS_G5"]
      .map(id => catalog.find(e => e.id === id))
      .filter(Boolean);

    const repliedKey = new Set();

    for (let i = 0; i < targets.length; i++) {
      const m = targets[i];
      const addrKey = `${m.tx_id}/${m.rx_id}/${m.protocol}`;
      if (repliedKey.has(addrKey) && m.id !== "IVI") {
        continue; // Evitar duplicar consultas a la misma dirección CAN que ya respondió
      }
      prog.textContent = `${t("scanningModule")} ${i + 1}/${targets.length}: ${ecuLabel(m)}...`;
      let statusClass = "ok";
      let badgeHtml = "";
      let detailsHtml = "";

      try {
        const cr = await api("/api/connect", {
          tx_id: m.tx_id, rx_id: m.rx_id, lin_id: m.lin_id || "", protocol: m.protocol, ecu_id: m.id,
          obd_pins: $("obdPinsSelect").value || "auto",
        });
        if (!cr.ok) {
          badgeHtml = `<span class="q-badge">${t("noReplyBadge")}</span>`;
        } else {
          repliedKey.add(addrKey);
          if (cr.obd_pins) activeObdPins = cr.obd_pins;
          const dr = await api("/api/read_dtc", {});
          await api("/api/disconnect", {});
          let lookup = {};
          if (m.dtc_lookup) {
            try {
              const dp = "/d/" + m.dtc_lookup.replace(/^\.?\/?data\//, "").replace(/\.json$/, ".gz");
              lookup = await api(dp);
            } catch (_) {}
          }
          const dtcs = dr.ok ? parseDtcs(dr.raw || "", m.protocol, lookup) : [];
          if (dtcs.length === 0) {
            badgeHtml = `<span class="q-badge green">${t("noFaultsBadge")}</span>`;
          } else {
            statusClass = "warn";
            badgeHtml = `<span class="q-badge red">${t("faultsBadge", { n: dtcs.length })}</span>`;
            detailsHtml = dtcs.map(d => `<div style="margin-top:6px;font-size:12px;"><b>${d.code}</b> — ${d.desc} <span class="muted">(${d.status})</span></div>`).join("");
          }
        }
      } catch (_) {
        badgeHtml = `<span class="q-badge">${t("noReplyBadge")}</span>`;
      }

      const row = document.createElement("div");
      row.className = "scan-row " + statusClass;
      row.innerHTML = `<div class="scan-row-head"><b>${ecuLabel(m)}</b>${badgeHtml}</div>${detailsHtml}`;
      list.appendChild(row);
    }
    connected = false;
    updateStatusBadge();
    prog.textContent = t("scanDone") + ".";
  }

  /* ==================== 6. MOTOR DE ASISTENTES SECUENCIALES (WIZARD) ==================== */
  function openWizard({ title, step, total, bodyHtml, buttons = [], locked = false }) {
    wizardLocked = locked;
    $("wizStepTag").textContent = t("stepOf", { a: step, b: total });
    $("wizTitle").textContent = title;
    $("wizProgressFill").style.width = `${Math.round((step / total) * 100)}%`;
    $("wizBody").innerHTML = bodyHtml;
    $("wizCloseBtn").disabled = locked;
    const foot = $("wizFooter");
    foot.innerHTML = "";
    for (const cfg of buttons) {
      const b = document.createElement("button");
      b.className = "btn " + (cfg.cls || "");
      b.textContent = cfg.label;
      b.disabled = !!cfg.disabled;
      if (cfg.id) b.id = cfg.id;
      b.onclick = cfg.onClick;
      foot.appendChild(b);
    }
    $("wizardOverlay").style.display = "flex";
  }

  function closeWizard() {
    if (wizardLocked) return;
    if (powerLatchTimer) { clearInterval(powerLatchTimer); powerLatchTimer = null; }
    $("wizardOverlay").style.display = "none";
  }
  $("wizCloseBtn").onclick = closeWizard;

  function renderMaintenanceCards() {
    const cards = [
      { id: "carplay", badge: "NAC/RCC/IVI", bcls: "purple", title: t("mCarplayTitle"),   desc: t("mCarplayDesc"),   steps: "4 pasos", fn: startCarPlayWizard },
      { id: "cam",     badge: "CÁMARA",      bcls: "purple", title: t("mCamTitle"),       desc: t("mCamDesc"),       steps: "4 pasos", fn: startCameraWizard },
      { id: "scrvin",  badge: "VIN PANT.",   bcls: "purple", title: t("mScreenVinTitle"), desc: t("mScreenVinDesc"), steps: "4 pasos", fn: startScreenVinWizard },
      { id: "eco",     badge: "BSI2010",     bcls: "green",  title: t("mEcoTitle"),       desc: t("mEcoDesc"),       steps: "2 pasos", fn: startEcoWizard },
      { id: "bat",     badge: "12 V",        bcls: "amber",  title: t("mBatTitle"),       desc: t("mBatDesc"),       steps: "3 pasos", fn: startBatteryWizard },
      { id: "scr",     badge: "AdBlue",      bcls: "amber",  title: t("mScrTitle"),       desc: t("mScrDesc"),       steps: "5 pasos", fn: startScrWizard },
      { id: "ss",      badge: "S&S",         bcls: "blue",   title: t("mSsTitle"),        desc: t("mSsDesc"),        steps: "3 pasos", fn: startStopStartWizard },
      { id: "radio",   badge: "RD4/RD45",    bcls: "purple", title: t("mRadioTitle"),     desc: t("mRadioDesc"),     steps: "4 pasos", fn: startRadioVinWizard },
    ];
    const wrap = $("maintCards");
    wrap.innerHTML = "";
    for (const c of cards) {
      const el = document.createElement("div");
      el.className = "maint-card";
      el.innerHTML = `
        <div>
          <div class="maint-card-top">
            <span class="q-badge ${c.bcls}">${c.badge}</span>
            <span class="muted" style="font-size:11px;">${c.steps}</span>
          </div>
          <h3>${c.title}</h3>
          <p>${c.desc}</p>
        </div>
      `;
      const btn = document.createElement("button");
      btn.className = "btn primary";
      btn.textContent = t("startWizard");
      btn.onclick = c.fn;
      el.appendChild(btn);
      wrap.appendChild(el);
    }
  }

  /* Copia de seguridad previa automática para asistentes de rutina UDS (Modo Eco,
     batería 12 V, SCR/AdBlue y Start & Stop): conecta a la ECU, lee las zonas
     legibles (identificación + codificación) y DTCs actuales, desconecta y guarda
     el JSON tanto en localStorage como en descarga automática antes de ejecutar la rutina. */
  async function backupBeforeRoutine({ routine, txId, rxId, ecuId, zones, obdPins }) {
    const snapZones = {};
    let dtcs = [];
    let connected = false;
    try {
      const c = await api("/api/connect", {
        tx_id: txId, rx_id: rxId, protocol: "uds", ecu_id: ecuId,
        obd_pins: obdPins || "auto",
      });
      if (!c.ok) return { ok: false, error: translateError(c.error || "Sin respuesta") };
      connected = true;
      for (const z of zones) {
        try {
          const r = await api("/api/read_zone", { zone: z });
          if (r.ok && r.data && /^[0-9A-Fa-f]+$/.test(r.data) && (r.data.length % 2) === 0) {
            snapZones[z] = r.data.toUpperCase();
          }
        } catch (_) {}
      }
      try {
        const dr = await api("/api/read_dtc", {});
        if (dr.ok && Array.isArray(dr.dtcs)) dtcs = dr.dtcs;
      } catch (_) {}
    } catch (e) {
      return { ok: false, error: e.message || String(e) };
    } finally {
      if (connected) {
        try { await api("/api/disconnect", {}); } catch (_) {}
      }
    }
    const payload = {
      ecu: ecuId,
      protocol: "uds",
      routine,
      vin: (detectedCar && detectedCar.vin) || (snapZones.F190 ? hexToAscii(snapZones.F190) : ""),
      timestamp: new Date().toISOString(),
      zones: snapZones,
      dtcs,
    };
    const json = JSON.stringify(payload, null, 2);
    const filename = `backup_${ecuId}_${routine}_${Date.now()}.json`;
    try { localStorage.setItem(`lioncode_last_backup_${ecuId}_${routine}`, json); } catch (_) {}
    const blob = new Blob([json], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    return { ok: true, filename, zoneCount: Object.keys(snapZones).length, dtcCount: dtcs.length };
  }

  // Asistente 1: Salir de Modo Eco
  function startEcoWizard() {
    openWizard({
      title: t("mEcoTitle"), step: 1, total: 2,
      bodyHtml: `<p>${t("mEcoDesc")}</p><div class="warn-box">${t("wizAutoBackup")} ${t("doNotTurnOff")}</div>`,
      buttons: [
        { label: t("cancel"), onClick: closeWizard },
        {
          label: t("execute"), cls: "primary",
          onClick: async () => {
            const pins = $("obdPinsSelect").value || "auto";
            openWizard({
              title: t("mEcoTitle"), step: 2, total: 2, locked: true,
              bodyHtml: `<div class="step-log"><div class="step-line run">⏳ ${t("wizBackupRunning", { ecu: "BSI2010" })}</div></div>`,
            });
            try {
              const bk = await backupBeforeRoutine({
                routine: "eco_exit", txId: "752", rxId: "652", ecuId: "BSI2010",
                zones: ["F190", "DBA2", "2100", "2101"], obdPins: pins,
              });
              if (!bk.ok) {
                openWizard({
                  title: t("mEcoTitle"), step: 2, total: 2,
                  bodyHtml: `<div class="step-log"><div class="step-line err">✕ ${t("backupFailed", { e: bk.error })}</div></div>`,
                  buttons: [{ label: t("close"), onClick: closeWizard }],
                });
                return;
              }
              const bkLine = `<div class="step-line ok">✓ ${t("wizBackupDone", { z: bk.zoneCount, d: bk.dtcCount, file: bk.filename })}</div>`;
              openWizard({
                title: t("mEcoTitle"), step: 2, total: 2, locked: true,
                bodyHtml: `<div class="step-log">${bkLine}<div class="step-line run">⏳ BSI2010 (752/652) · 31 01 DF0A 3C...</div></div>`,
              });
              const r = await api("/api/routine", { routine: "eco_exit", obd_pins: pins });
              if (r.obd_pins) activeObdPins = r.obd_pins;
              openWizard({
                title: t("mEcoTitle"), step: 2, total: 2,
                bodyHtml: `<div class="step-log">${bkLine}<div class="step-line ${r.ok ? "ok" : "err"}">${r.ok ? "✓" : "✕"} ${r.ok ? r.message : translateError(r.error)}</div></div>`,
                buttons: [{ label: t("finish"), cls: "primary", onClick: closeWizard }],
              });
            } catch (e) {
              openWizard({
                title: t("mEcoTitle"), step: 2, total: 2,
                bodyHtml: `<div class="step-log"><div class="step-line err">✕ ${e.message}</div></div>`,
                buttons: [{ label: t("close"), onClick: closeWizard }],
              });
            }
          }
        }
      ],
    });
  }

  // Asistente 2: Cambio de batería 12 V (3 pasos)
  function startBatteryWizard() {
    openWizard({
      title: t("mBatTitle"), step: 1, total: 3,
      bodyHtml: `
        <p>${t("mBatDesc")}</p>
        <div class="check-list">
          <label class="check-item"><input type="checkbox" class="wiz-chk"> <span>Contacto en <b>ON</b> y motor <b>PARADO</b>.</span></label>
          <label class="check-item"><input type="checkbox" class="wiz-chk"> <span>La batería nueva de 12 V ya está instalada y conectada.</span></label>
        </div>
        <div class="warn-box">${t("wizAutoBackup")}</div>
      `,
      buttons: [
        { label: t("cancel"), onClick: closeWizard },
        { label: t("execute"), cls: "primary", id: "wizBatGo", disabled: true, onClick: runBatStep2 },
      ],
    });
    const chks = Array.from(document.querySelectorAll(".wiz-chk"));
    chks.forEach(c => c.onchange = () => { $("wizBatGo").disabled = !chks.every(x => x.checked); });

    async function runBatStep2() {
      const pins = $("obdPinsSelect").value || "auto";
      openWizard({
        title: t("mBatTitle"), step: 2, total: 3, locked: true,
        bodyHtml: `<div class="warn-box">${t("doNotTurnOff")}</div><div class="step-log"><div class="step-line run">⏳ ${t("wizBackupRunning", { ecu: "INJ_UDS" })}</div></div>`,
      });
      try {
        const bk = await backupBeforeRoutine({
          routine: "battery", txId: "6A8", rxId: "688", ecuId: "INJ_UDS",
          zones: ["2100", "2101", "F190", "F18C", "F195"], obdPins: pins,
        });
        if (!bk.ok) {
          openWizard({
            title: t("mBatTitle"), step: 3, total: 3,
            bodyHtml: `<div class="step-log"><div class="step-line err">✕ ${t("backupFailed", { e: bk.error })}</div></div>`,
            buttons: [{ label: t("close"), onClick: closeWizard }],
          });
          return;
        }
        const bkLine = `<div class="step-line ok">✓ ${t("wizBackupDone", { z: bk.zoneCount, d: bk.dtcCount, file: bk.filename })}</div>`;
        openWizard({
          title: t("mBatTitle"), step: 2, total: 3, locked: true,
          bodyHtml: `<div class="warn-box">${t("doNotTurnOff")}</div><div class="step-log">${bkLine}<div class="step-line run">⏳ Motor (6A8/688) · 31 01 DF20...</div></div>`,
        });
        const r = await api("/api/routine", { routine: "battery", obd_pins: pins });
        openWizard({
          title: t("mBatTitle"), step: 3, total: 3,
          bodyHtml: `
            <div class="step-log">${bkLine}<div class="step-line ${r.ok ? "ok" : "err"}">${r.ok ? "✓" : "✕"} ${r.ok ? r.message : translateError(r.error)}</div></div>
            ${r.ok ? `<p class="muted">Quita el contacto durante 1 minuto y vuelve a dar contacto para completar el ciclo de registro.</p>` : ""}
          `,
          buttons: [{ label: t("finish"), cls: "primary", onClick: closeWizard }],
        });
      } catch (e) {
        openWizard({
          title: t("mBatTitle"), step: 3, total: 3,
          bodyHtml: `<div class="step-log"><div class="step-line err">✕ ${e.message}</div></div>`,
          buttons: [{ label: t("close"), onClick: closeWizard }],
        });
      }
    }
  }

  // Asistente 3: Reset SCR / AdBlue (5 pasos secuenciales + Power-Latch)
  function startScrWizard() {
    let selectedRoutine = "scr_df2b";

    function step1() {
      openWizard({
        title: t("mScrTitle"), step: 1, total: 5,
        bodyHtml: `
          <div class="check-list">
            <label class="check-item"><input type="checkbox" class="scr-chk"> <span>La avería de AdBlue / SCR ha sido reparada y el depósito tiene nivel.</span></label>
            <label class="check-item"><input type="checkbox" class="scr-chk"> <span>Contacto en <b>ON</b> y motor <b>PARADO</b>.</span></label>
          </div>
          <p class="muted" style="font-size:12px;">Si el coche ha entrado en Modo Eco, desactívalo antes desde Inicio.</p>
        `,
        buttons: [
          { label: t("cancel"), onClick: closeWizard },
          { label: t("next"), cls: "primary", id: "scrNext1", disabled: true, onClick: step2 },
        ],
      });
      const chks = Array.from(document.querySelectorAll(".scr-chk"));
      chks.forEach(c => c.onchange = () => { $("scrNext1").disabled = !chks.every(x => x.checked); });
    }

    function step2() {
      openWizard({
        title: t("mScrTitle"), step: 2, total: 5,
        bodyHtml: `
          <p>Selecciona la familia de centralita motor diésel de tu vehículo:</p>
          <div class="check-list">
            <label class="check-item">
              <input type="radio" name="scrType" value="scr_df2b" ${selectedRoutine === "scr_df2b" ? "checked" : ""}>
              <span><b>DF2B</b> — EDC17C60, DCM62 y DCM71 variantes A–G (mayoría 2015–2020)</span>
            </label>
            <label class="check-item">
              <input type="radio" name="scrType" value="scr_dd1e" ${selectedRoutine === "scr_dd1e" ? "checked" : ""}>
              <span><b>DD1E</b> — DCM71 variantes H/I/J y DCM71 Euro 6.4 (2020+)</span>
            </label>
          </div>
          <div class="warn-box">${t("wizAutoBackup")}</div>
        `,
        buttons: [
          { label: t("back"), onClick: step1 },
          {
            label: t("execute"), cls: "primary",
            onClick: () => {
              const picked = document.querySelector('input[name="scrType"]:checked');
              selectedRoutine = picked ? picked.value : "scr_df2b";
              step3();
            }
          },
        ],
      });
    }

    async function step3() {
      const pins = $("obdPinsSelect").value || "auto";
      openWizard({
        title: t("mScrTitle"), step: 3, total: 5, locked: true,
        bodyHtml: `
          <div class="warn-box">${t("doNotTurnOff")}</div>
          <div class="step-log">
            <div class="step-line run">⏳ ${t("wizBackupRunning", { ecu: "INJ_UDS" })}</div>
          </div>
        `,
      });
      try {
        const bk = await backupBeforeRoutine({
          routine: selectedRoutine, txId: "6A8", rxId: "688", ecuId: "INJ_UDS",
          zones: ["2100", "2101", "F190", "F18C", "F195"], obdPins: pins,
        });
        if (!bk.ok) {
          openWizard({
            title: t("mScrTitle"), step: 3, total: 5,
            bodyHtml: `<div class="step-log"><div class="step-line err">✕ ${t("backupFailed", { e: bk.error })}</div></div>`,
            buttons: [
              { label: t("back"), onClick: step2 },
              { label: t("close"), onClick: closeWizard },
            ],
          });
          return;
        }
        const bkLine = `<div class="step-line ok">✓ ${t("wizBackupDone", { z: bk.zoneCount, d: bk.dtcCount, file: bk.filename })}</div>`;
        openWizard({
          title: t("mScrTitle"), step: 3, total: 5, locked: true,
          bodyHtml: `
            <div class="warn-box">${t("doNotTurnOff")}</div>
            <div class="step-log">
              ${bkLine}
              <div class="step-line run">⏳ Ejecutando rutina ${selectedRoutine.toUpperCase()} en centralita motor (6A8/688)...</div>
            </div>
          `,
        });
        const r = await api("/api/routine", { routine: selectedRoutine, obd_pins: pins });
        if (!r.ok) {
          openWizard({
            title: t("mScrTitle"), step: 3, total: 5,
            bodyHtml: `<div class="step-log">${bkLine}<div class="step-line err">✕ ${translateError(r.error)}</div></div>`,
            buttons: [
              { label: t("back"), onClick: step2 },
              { label: t("close"), onClick: closeWizard },
            ],
          });
          return;
        }
        step4(r.message, bkLine);
      } catch (e) {
        openWizard({
          title: t("mScrTitle"), step: 3, total: 5,
          bodyHtml: `<div class="step-log"><div class="step-line err">✕ ${e.message}</div></div>`,
          buttons: [{ label: t("close"), onClick: closeWizard }],
        });
      }
    }

    function step4(okMsg, bkLine = "") {
      openWizard({
        title: t("mScrTitle"), step: 4, total: 5,
        bodyHtml: `
          <div class="step-log">
            ${bkLine}
            <div class="step-line ok">✓ ${okMsg}</div>
          </div>
          <p>Paso opcional recomendado: borrar fallos residuales de motor y reiniciar la centralita antes del ciclo de reposo (Power-Latch).</p>
          <div id="scrPostLog" class="step-log"></div>
        `,
        buttons: [
          {
            label: "Borrar DTC + Reiniciar motor", cls: "warn", id: "btnScrPost",
            onClick: async () => {
              $("btnScrPost").disabled = true;
              const pl = $("scrPostLog");
              pl.innerHTML = `<div class="step-line run">⏳ Conectando motor (6A8/688)...</div>`;
              try {
                const c = await api("/api/connect", { tx_id: "6A8", rx_id: "688", protocol: "uds", ecu_id: "INJ_UDS", obd_pins: $("obdPinsSelect").value || "auto" });
                if (c.ok) {
                  await api("/api/clear_dtc", {});
                  await api("/api/reboot", { ecu_id: "INJ_UDS" });
                  await api("/api/disconnect", {});
                  pl.innerHTML = `<div class="step-line ok">✓ DTCs de motor borrados y ECU reiniciada.</div>`;
                } else {
                  pl.innerHTML = `<div class="step-line err">✕ ${translateError(c.error)}</div>`;
                }
              } catch (e) {
                pl.innerHTML = `<div class="step-line err">✕ ${e.message}</div>`;
              }
            }
          },
          { label: t("next"), cls: "primary", onClick: step5 },
        ],
      });
    }

    function step5() {
      openWizard({
        title: t("mScrTitle"), step: 5, total: 5,
        bodyHtml: `
          <p><b>Último paso físico (Power-Latch):</b> apaga el contacto, saca la llave / aleja el mando y espera <b>2 minutos</b> para que la centralita motor guarde el reset antes de arrancar.</p>
          <div class="timer-box">
            <div id="plTimer" class="timer-num">02:00</div>
            <button id="btnStartPl" class="btn primary sm" style="margin-top:8px;">${t("startTimer")}</button>
          </div>
        `,
        buttons: [{ label: t("finish"), cls: "accent", onClick: closeWizard }],
      });
      $("btnStartPl").onclick = () => {
        $("btnStartPl").disabled = true;
        let rem = 120;
        powerLatchTimer = setInterval(() => {
          rem--;
          const mm = String(Math.floor(rem / 60)).padStart(2, "0");
          const ss = String(rem % 60).padStart(2, "0");
          if ($("plTimer")) $("plTimer").textContent = `${mm}:${ss}`;
          if (rem <= 0) {
            clearInterval(powerLatchTimer);
            powerLatchTimer = null;
            if ($("plTimer")) $("plTimer").textContent = "✓ OK";
          }
        }, 1000);
      };
    }

    step1();
  }

  // Asistente 4: Stop & Start (3 pasos)
  function startStopStartWizard() {
    openWizard({
      title: t("mSsTitle"), step: 1, total: 3,
      bodyHtml: `
        <p>${t("mSsDesc")}</p>
        <div class="check-list">
          <label class="check-item"><input type="radio" name="ssMode" value="stop_start_off" checked> <span><b>Inhibir parada automática</b> (DFC7 02)</span></label>
          <label class="check-item"><input type="radio" name="ssMode" value="stop_start_normal"> <span><b>Restaurar operación normal</b> (DFC7 00)</span></label>
        </div>
        <div class="warn-box">${t("wizAutoBackup")}</div>
      `,
      buttons: [
        { label: t("cancel"), onClick: closeWizard },
        {
          label: t("execute"), cls: "primary",
          onClick: async () => {
            const mode = document.querySelector('input[name="ssMode"]:checked').value;
            const pins = $("obdPinsSelect").value || "auto";
            openWizard({
              title: t("mSsTitle"), step: 2, total: 3, locked: true,
              bodyHtml: `<div class="warn-box">${t("doNotTurnOff")}</div><div class="step-log"><div class="step-line run">⏳ ${t("wizBackupRunning", { ecu: "INJ_UDS" })}</div></div>`,
            });
            try {
              const bk = await backupBeforeRoutine({
                routine: mode, txId: "6A8", rxId: "688", ecuId: "INJ_UDS",
                zones: ["2100", "2101", "F190", "F18C", "F195"], obdPins: pins,
              });
              if (!bk.ok) {
                openWizard({
                  title: t("mSsTitle"), step: 3, total: 3,
                  bodyHtml: `<div class="step-log"><div class="step-line err">✕ ${t("backupFailed", { e: bk.error })}</div></div>`,
                  buttons: [{ label: t("close"), onClick: closeWizard }],
                });
                return;
              }
              const bkLine = `<div class="step-line ok">✓ ${t("wizBackupDone", { z: bk.zoneCount, d: bk.dtcCount, file: bk.filename })}</div>`;
              openWizard({
                title: t("mSsTitle"), step: 2, total: 3, locked: true,
                bodyHtml: `<div class="warn-box">${t("doNotTurnOff")}</div><div class="step-log">${bkLine}<div class="step-line run">⏳ Motor (6A8/688) · ${mode}...</div></div>`,
              });
              const r = await api("/api/routine", { routine: mode, obd_pins: pins });
              openWizard({
                title: t("mSsTitle"), step: 3, total: 3,
                bodyHtml: `<div class="step-log">${bkLine}<div class="step-line ${r.ok ? "ok" : "err"}">${r.ok ? "✓" : "✕"} ${r.ok ? r.message : translateError(r.error)}</div></div>`,
                buttons: [{ label: t("finish"), cls: "primary", onClick: closeWizard }],
              });
            } catch (e) {
              openWizard({
                title: t("mSsTitle"), step: 3, total: 3,
                bodyHtml: `<div class="step-log"><div class="step-line err">✕ ${e.message}</div></div>`,
                buttons: [{ label: t("close"), onClick: closeWizard }],
              });
            }
          }
        },
      ],
    });
  }

  // Asistente 5: Quitar pitido radio RD4 / RD45 (4 pasos secuenciales)
  function startRadioVinWizard() {
    let radioModel = "RD45";
    let currentRadioVin = "";
    let currentRadioHex = "";

    function step1() {
      openWizard({
        title: t("mRadioTitle"), step: 1, total: 4,
        bodyHtml: `
          <p>Elige el modelo de radio instalado (AEE2004 · pines OBD 3/8):</p>
          <div class="check-list">
            <label class="check-item"><input type="radio" name="rdModel" value="RD4" ${radioModel === "RD4" ? "checked" : ""}> <span><b>RD4</b> (zona VIN <code>CC</code>, sin Seed-Key)</span></label>
            <label class="check-item"><input type="radio" name="rdModel" value="RD45" ${radioModel === "RD45" ? "checked" : ""}> <span><b>RD45 Bluetooth</b> (zona VIN <code>B0</code>, Seed-Key automático)</span></label>
          </div>
        `,
        buttons: [
          { label: t("cancel"), onClick: closeWizard },
          {
            label: t("next"), cls: "primary",
            onClick: async () => {
              radioModel = document.querySelector('input[name="rdModel"]:checked').value;
              await step2();
            }
          },
        ],
      });
    }

    async function step2() {
      const zone = radioModel === "RD4" ? "CC" : "B0";
      openWizard({
        title: t("mRadioTitle"), step: 2, total: 4, locked: true,
        bodyHtml: `<div class="step-log"><div class="step-line run">⏳ Conectando con radio ${radioModel} (760/660 · KWP_HAB) y leyendo VIN...</div></div>`,
      });
      const c = await api("/api/connect", { tx_id: "760", rx_id: "660", protocol: "kwp_hab", ecu_id: radioModel, obd_pins: "3_8" });
      if (!c.ok) {
        openWizard({
          title: t("mRadioTitle"), step: 2, total: 4,
          bodyHtml: `<div class="step-log"><div class="step-line err">✕ ${translateError(c.error)}</div></div>`,
          buttons: [{ label: t("back"), onClick: step1 }, { label: t("close"), onClick: closeWizard }],
        });
        return;
      }
      const zr = await api("/api/read_zone", { zone });
      currentRadioHex = zr.ok ? (zr.data || "") : "";
      currentRadioVin = currentRadioHex ? hexToAscii(currentRadioHex) : "";
      step3(zone);
    }

    function step3(zone) {
      const prefill = (detectedCar && detectedCar.vin && detectedCar.vin.length === 17) ? detectedCar.vin : currentRadioVin;
      openWizard({
        title: t("mRadioTitle"), step: 3, total: 4,
        bodyHtml: `
          <p>VIN actual leído en la radio ${radioModel}: <b>${currentRadioVin || "—"}</b></p>
          <div class="field">
            <label for="wizVinInp">Nuevo VIN del vehículo (17 caracteres exactos)</label>
            <input id="wizVinInp" type="text" maxlength="17" value="${prefill}" placeholder="VF3..." style="font-family:monospace;text-transform:uppercase;" />
          </div>
          <p id="wizVinErr" class="muted" style="font-size:12px;"></p>
          <div class="warn-box">${t("wizAutoBackup")}</div>
        `,
        buttons: [
          { label: t("cancel"), onClick: async () => { await api("/api/disconnect", {}); closeWizard(); } },
          {
            label: t("confirmWriteNow"), cls: "danger",
            onClick: async () => {
              const v = $("wizVinInp").value.trim().toUpperCase();
              if (!/^[A-HJ-NPR-Z0-9]{17}$/.test(v)) {
                $("wizVinErr").textContent = "El VIN debe tener exactamente 17 caracteres alfanuméricos válidos.";
                $("wizVinErr").style.color = "#fca5a5";
                return;
              }
              if (!wizardBackupOrAbort(t("mRadioTitle"), radioModel, { [zone]: currentRadioHex }, "kwp_hab")) return;
              await step4(zone, v);
            }
          },
        ],
      });
    }

    async function step4(zone, newVin) {
      openWizard({
        title: t("mRadioTitle"), step: 4, total: 4, locked: true,
        bodyHtml: `<div class="warn-box">${t("doNotTurnOff")}</div><div class="step-log"><div class="step-line run">⏳ Grabando VIN ${newVin} en ${radioModel} y verificando read-back...</div></div>`,
      });
      const key = radioModel === "RD45" ? "3DFB" : "";
      const wr = await api("/api/write_zone", { zone, data: asciiToHex(newVin), key, traceability: false });
      await api("/api/disconnect", {});
      openWizard({
        title: t("mRadioTitle"), step: 4, total: 4,
        bodyHtml: `<div class="step-log"><div class="step-line ${wr.ok ? "ok" : "err"}">${wr.ok ? "✓ VIN grabado y verificado. El pitido desaparecerá." : "✕ " + translateError(wr.error)}</div></div>`,
        buttons: [{ label: t("finish"), cls: "primary", onClick: closeWizard }],
      });
    }

    step1();
  }

  // Helper común para asistentes multimedia NAC / RCC / IVI
  const SCREEN_CFG = {
    NAC: { ecu_id: "NAC", tx_id: "764", rx_id: "664", pins: "3_8", keys: [{ label: "NAC (D91C)", key: "D91C" }] },
    RCC: { ecu_id: "RCC", tx_id: "764", rx_id: "664", pins: "3_8", keys: [{ label: "RCC (F107)", key: "F107" }] },
    IVI: { ecu_id: "IVI", tx_id: "764", rx_id: "664", pins: "6_14", keys: [
      { label: "IVI (F4AA)", key: "F4AA" },
      { label: "IVI_2 (6B1D)", key: "6B1D" },
      { label: "IVI_3 (A3D7)", key: "A3D7" },
    ]},
  };

  /* Copia de seguridad obligatoria antes de que un asistente escriba (igual que el Modo Experto):
     descarga el archivo y deja otra copia en el navegador. Lanza un error si falta el valor
     original de alguna zona que se va a escribir; en ese caso el asistente no escribe. */
  function saveQuickWizardBackup(ecuId, zonesMap, protocol = "uds") {
    const zones = {};
    for (const [z, hex] of Object.entries(zonesMap || {})) {
      const h = String(hex || "").trim().toUpperCase();
      if (!h || !/^[0-9A-F]+$/.test(h) || h.length % 2) throw new Error("sin valor original de " + z);
      zones[z] = h;
    }
    if (!Object.keys(zones).length) throw new Error("copia vacía");
    const payload = {
      ecu: ecuId, protocol, vin: detectedCar ? detectedCar.vin : "",
      timestamp: new Date().toISOString(), zones,
    };
    const json = JSON.stringify(payload, null, 2);
    try { localStorage.setItem("lioncode_last_backup_" + ecuId, json); } catch (_) {}
    const blob = new Blob([json], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `backup_${ecuId}_wizard_${Date.now()}.json`;
    a.click();
    return true;
  }

  /* Hace la copia; si falla, muestra el motivo, desconecta y devuelve false (no se escribe nada). */
  function wizardBackupOrAbort(title, ecuId, zonesMap, protocol) {
    try { return saveQuickWizardBackup(ecuId, zonesMap, protocol); }
    catch (e) {
      openWizard({
        title, step: 3, total: 4,
        bodyHtml: `<div class="step-log"><div class="step-line err">✕ ${t("backupFailed", { e: e.message })}</div></div>`,
        buttons: [{ label: t("close"), onClick: async () => { await api("/api/disconnect", {}); closeWizard(); } }],
      });
      return false;
    }
  }

  // Asistente 6: Activar Apple CarPlay y Android Auto (NAC / RCC / IVI)
  function startCarPlayWizard() {
    let model = "NAC";
    let keyVal = "D91C";
    let zData = {};

    function step1() {
      openWizard({
        title: t("mCarplayTitle"), step: 1, total: 4,
        bodyHtml: `
          <p>Selecciona el tipo de pantalla táctil de tu vehículo (no compatible con SMEG / SMEG+):</p>
          <div class="check-list">
            <label class="check-item"><input type="radio" name="cpMod" value="NAC" ${model === "NAC" ? "checked" : ""}> <span><b>NAC</b> (con navegador TomTom · pines 3/8)</span></label>
            <label class="check-item"><input type="radio" name="cpMod" value="RCC" ${model === "RCC" ? "checked" : ""}> <span><b>RCC</b> (táctil sin navegador · pines 3/8)</span></label>
            <label class="check-item"><input type="radio" name="cpMod" value="IVI" ${model === "IVI" ? "checked" : ""}> <span><b>IVI</b> (nueva generación 2021+ · pines 6/14 · sujeta a SGW)</span></label>
          </div>
          <div id="cpIviKeyWrap" class="field" style="margin-top:8px;display:${model === "IVI" ? "block" : "none"};">
            <label for="cpIviKey">Variante Seed-Key IVI</label>
            <select id="cpIviKey">${SCREEN_CFG.IVI.keys.map(k => `<option value="${k.key}">${k.label}</option>`).join("")}</select>
          </div>
        `,
        buttons: [
          { label: t("cancel"), onClick: closeWizard },
          {
            label: t("next"), cls: "primary",
            onClick: async () => {
              model = document.querySelector('input[name="cpMod"]:checked').value;
              keyVal = model === "IVI" ? $("cpIviKey").value : SCREEN_CFG[model].keys[0].key;
              await step2();
            }
          },
        ],
      });
      document.querySelectorAll('input[name="cpMod"]').forEach(r => {
        r.onchange = () => { $("cpIviKeyWrap").style.display = r.value === "IVI" ? "block" : "none"; };
      });
    }

    async function step2() {
      const cfg = SCREEN_CFG[model];
      openWizard({
        title: t("mCarplayTitle"), step: 2, total: 4, locked: true,
        bodyHtml: `<div class="step-log"><div class="step-line run">⏳ Conectando con ${model} (${cfg.tx_id}/${cfg.rx_id}) y leyendo configuración actual...</div></div>`,
      });
      const c = await api("/api/connect", { tx_id: cfg.tx_id, rx_id: cfg.rx_id, protocol: "uds", ecu_id: model, obd_pins: cfg.pins });
      if (!c.ok) {
        openWizard({
          title: t("mCarplayTitle"), step: 2, total: 4,
          bodyHtml: `<div class="step-log"><div class="step-line err">✕ ${translateError(c.error)}</div></div>`,
          buttons: [{ label: t("back"), onClick: step1 }, { label: t("close"), onClick: closeWizard }],
        });
        return;
      }
      zData = {};
      if (model === "IVI") {
        const r2117 = await api("/api/read_zone", { zone: "2117" });
        if (!r2117.ok) {
          await api("/api/disconnect", {});
          openWizard({ title: t("mCarplayTitle"), step: 2, total: 4, bodyHtml: `<div class="step-log"><div class="step-line err">✕ Zona 2117: ${translateError(r2117.error)}</div></div>`, buttons: [{ label: t("close"), onClick: closeWizard }] });
          return;
        }
        zData["2117"] = r2117.data;
      } else {
        const r2108 = await api("/api/read_zone", { zone: "2108" });
        const r2131 = await api("/api/read_zone", { zone: "2131" });
        if (r2108.ok) zData["2108"] = r2108.data;
        if (r2131.ok) zData["2131"] = r2131.data;
        if (!r2108.ok && !r2131.ok) {
          await api("/api/disconnect", {});
          openWizard({ title: t("mCarplayTitle"), step: 2, total: 4, bodyHtml: `<div class="step-log"><div class="step-line err">✕ No se pudieron leer las zonas 2108 / 2131.</div></div>`, buttons: [{ label: t("close"), onClick: closeWizard }] });
          return;
        }
      }
      step3();
    }

    function step3() {
      let cpOn = false, aaOn = false, iviWifi = true;
      if (model === "IVI" && zData["2117"] && zData["2117"].length >= 12) {
        const b0 = parseInt(zData["2117"].slice(0, 2), 16);
        const b5 = parseInt(zData["2117"].slice(10, 12), 16);
        aaOn = (b0 & 0x20) !== 0 || (b5 & 0x30) !== 0;
        cpOn = (b5 & 0xC0) !== 0;
        iviWifi = (b5 & 0x80) !== 0 || (b5 & 0x20) !== 0;
      } else {
        if (zData["2108"]) {
          const blen = zData["2108"].length / 2;
          const cpByte = (model === "NAC" && blen === 10) ? 7 : 6;
          if (blen > cpByte) cpOn = (parseInt(zData["2108"].slice(cpByte * 2, cpByte * 2 + 2), 16) & 0x20) !== 0;
        }
        if (zData["2131"] && zData["2131"].length >= 2) {
          aaOn = (parseInt(zData["2131"].slice(0, 2), 16) & 0x80) !== 0;
        }
      }

      openWizard({
        title: t("mCarplayTitle"), step: 3, total: 4,
        bodyHtml: `
          <p>Estado leído en <b>${model}</b>. Marca las funciones que deseas activar:</p>
          <div class="check-list">
            <label class="check-item"><input type="checkbox" id="chkCp" ${cpOn ? "checked" : ""}> <span><b>Apple CarPlay</b> (actualmente: ${cpOn ? "Activado" : "Desactivado"})</span></label>
            <label class="check-item"><input type="checkbox" id="chkAa" ${aaOn ? "checked" : ""}> <span><b>Android Auto</b> (actualmente: ${aaOn ? "Activado" : "Desactivado"})</span></label>
            ${model === "IVI" ? `<label class="check-item"><input type="checkbox" id="chkIviWifi" ${iviWifi ? "checked" : ""}> <span>Habilitar conexión inalámbrica (USB + Wi-Fi)</span></label>` : ""}
          </div>
          <div class="warn-box">${t("wizAutoBackup")} Al finalizar podrás reiniciar la pantalla.</div>
        `,
        buttons: [
          { label: t("cancel"), onClick: async () => { await api("/api/disconnect", {}); closeWizard(); } },
          {
            label: t("confirmWriteNow"), cls: "danger",
            onClick: () => {
              if (!wizardBackupOrAbort(t("mCarplayTitle"), model, zData)) return;
              step4($("chkCp").checked, $("chkAa").checked, model === "IVI" ? $("chkIviWifi").checked : false);
            }
          },
        ],
      });
    }

    async function step4(wantCp, wantAa, wantWifi) {
      openWizard({
        title: t("mCarplayTitle"), step: 4, total: 4, locked: true,
        bodyHtml: `<div class="warn-box">${t("doNotTurnOff")}</div><div id="cpLog" class="step-log"></div>`,
      });
      const log = $("cpLog");
      const add = (txt, cls) => { const d = document.createElement("div"); d.className = "step-line " + cls; d.textContent = txt; log.appendChild(d); return d; };
      const toWrite = [];

      if (model === "IVI" && zData["2117"] && zData["2117"].length >= 12) {
        let hex = zData["2117"];
        let b0 = parseInt(hex.slice(0, 2), 16);
        let b4 = parseInt(hex.slice(8, 10), 16);
        let b5 = parseInt(hex.slice(10, 12), 16);
        b0 = wantAa ? (b0 | 0x20) : (b0 & ~0x20);
        b4 = (wantCp || wantAa) ? (b4 | 0x80) : (b4 & ~0x80);
        b5 = (b5 & ~0xC0) | (wantCp ? (wantWifi ? 0x80 : 0x40) : 0x00);
        b5 = (b5 & ~0x30) | (wantAa ? (wantWifi ? 0x20 : 0x10) : 0x00);
        hex = replaceHexSlice(hex, 0, 1, b0.toString(16));
        hex = replaceHexSlice(hex, 4, 1, b4.toString(16));
        hex = replaceHexSlice(hex, 5, 1, b5.toString(16));
        toWrite.push(["2117", hex]);
      } else {
        if (zData["2108"]) {
          const blen = zData["2108"].length / 2;
          const cpByte = (model === "NAC" && blen === 10) ? 7 : 6;
          if (blen > cpByte) {
            let b = parseInt(zData["2108"].slice(cpByte * 2, cpByte * 2 + 2), 16);
            b = wantCp ? (b | 0x20) : (b & ~0x20);
            toWrite.push(["2108", replaceHexSlice(zData["2108"], cpByte, 1, b.toString(16))]);
          }
        }
        if (zData["2131"] && zData["2131"].length >= 2) {
          let b = parseInt(zData["2131"].slice(0, 2), 16);
          b = wantAa ? (b | 0x80) : (b & ~0x80);
          toWrite.push(["2131", replaceHexSlice(zData["2131"], 0, 1, b.toString(16))]);
        }
      }

      let okAll = true;
      for (const [z, hx] of toWrite) {
        const ln = add(`⏳ Grabando zona ${z} en ${model}...`, "run");
        const wr = await api("/api/write_zone", { zone: z, data: hx, key: keyVal, traceability: false });
        ln.className = "step-line " + (wr.ok ? "ok" : "err");
        ln.textContent = wr.ok ? `✓ Zona ${z} grabada y verificada.` : `✕ ${z}: ${translateError(wr.error)}`;
        if (!wr.ok) { okAll = false; break; }
      }
      if (okAll && toWrite.length > 0) {
        const tl = add("⏳ Grabando trazabilidad segura (2E 29 01)...", "run");
        const tr = await api("/api/traceability", {});
        tl.className = "step-line " + (tr.ok ? "ok" : "err");
        tl.textContent = tr.ok ? "✓ Trazabilidad confirmada." : `✕ ${translateError(tr.error)}`;
      }
      openWizard({
        title: okAll ? t("writeSuccessTitle") : t("mCarplayTitle"), step: 4, total: 4,
        bodyHtml: log.outerHTML + (okAll ? `<p class="muted" style="margin-top:8px;">${t("writeRebootAsk")}</p>` : ""),
        buttons: [
          ...(okAll ? [{
            label: t("rebootEcu"), cls: "warn",
            onClick: async () => {
              const rb = await api("/api/reboot", { ecu_id: model });
              await api("/api/disconnect", {});
              showGlobalMsg(rb.ok ? t("rebootDone") : translateError(rb.error), rb.ok ? "ok" : "err");
              closeWizard();
            }
          }] : []),
          { label: t("finish"), cls: "primary", onClick: async () => { await api("/api/disconnect", {}); closeWizard(); } },
        ],
      });
    }

    step1();
  }

  // Asistente 7: Activar cámara de marcha atrás (NAC / RCC / IVI)
  function startCameraWizard() {
    let model = "NAC";
    let keyVal = "D91C";
    let zone = "2106";
    let origHex = "";

    function step1() {
      openWizard({
        title: t("mCamTitle"), step: 1, total: 4,
        bodyHtml: `
          <p>Selecciona tu pantalla táctil (asegúrate de que la cámara trasera está montada y cableada):</p>
          <div class="check-list">
            <label class="check-item"><input type="radio" name="camMod" value="NAC" ${model === "NAC" ? "checked" : ""}> <span><b>NAC</b> (zona <code>2106</code> · pines 3/8)</span></label>
            <label class="check-item"><input type="radio" name="camMod" value="RCC" ${model === "RCC" ? "checked" : ""}> <span><b>RCC</b> (zona <code>2106</code> · pines 3/8)</span></label>
            <label class="check-item"><input type="radio" name="camMod" value="IVI" ${model === "IVI" ? "checked" : ""}> <span><b>IVI</b> (zona <code>210C</code> · pines 6/14 · sujeta a SGW)</span></label>
          </div>
          <div id="camIviKeyWrap" class="field" style="margin-top:8px;display:${model === "IVI" ? "block" : "none"};">
            <label for="camIviKey">Variante Seed-Key IVI</label>
            <select id="camIviKey">${SCREEN_CFG.IVI.keys.map(k => `<option value="${k.key}">${k.label}</option>`).join("")}</select>
          </div>
        `,
        buttons: [
          { label: t("cancel"), onClick: closeWizard },
          {
            label: t("next"), cls: "primary",
            onClick: async () => {
              model = document.querySelector('input[name="camMod"]:checked').value;
              keyVal = model === "IVI" ? $("camIviKey").value : SCREEN_CFG[model].keys[0].key;
              zone = model === "IVI" ? "210C" : "2106";
              await step2();
            }
          },
        ],
      });
      document.querySelectorAll('input[name="camMod"]').forEach(r => {
        r.onchange = () => { $("camIviKeyWrap").style.display = r.value === "IVI" ? "block" : "none"; };
      });
    }

    async function step2() {
      const cfg = SCREEN_CFG[model];
      openWizard({
        title: t("mCamTitle"), step: 2, total: 4, locked: true,
        bodyHtml: `<div class="step-log"><div class="step-line run">⏳ Conectando con ${model} y leyendo zona ${zone}...</div></div>`,
      });
      const c = await api("/api/connect", { tx_id: cfg.tx_id, rx_id: cfg.rx_id, protocol: "uds", ecu_id: model, obd_pins: cfg.pins });
      if (!c.ok) {
        openWizard({ title: t("mCamTitle"), step: 2, total: 4, bodyHtml: `<div class="step-log"><div class="step-line err">✕ ${translateError(c.error)}</div></div>`, buttons: [{ label: t("back"), onClick: step1 }, { label: t("close"), onClick: closeWizard }] });
        return;
      }
      const r = await api("/api/read_zone", { zone });
      if (!r.ok || !r.data || r.data.length < 2) {
        await api("/api/disconnect", {});
        openWizard({ title: t("mCamTitle"), step: 2, total: 4, bodyHtml: `<div class="step-log"><div class="step-line err">✕ Zona ${zone}: ${translateError(r.error || "Error")}</div></div>`, buttons: [{ label: t("close"), onClick: closeWizard }] });
        return;
      }
      origHex = r.data;
      step3();
    }

    function step3() {
      const bitMask = model === "IVI" ? 0x40 : 0x80;
      const curOn = (parseInt(origHex.slice(0, 2), 16) & bitMask) !== 0;
      openWizard({
        title: t("mCamTitle"), step: 3, total: 4,
        bodyHtml: `
          <p>Estado actual de cámara trasera en <b>${model}</b> (zona <code>${zone}</code>): <b>${curOn ? "Activada" : "Desactivada"}</b></p>
          <div class="check-list">
            <label class="check-item"><input type="checkbox" id="chkCamOn" checked> <span><b>Activar cámara de marcha atrás</b></span></label>
          </div>
          <div class="warn-box">${t("wizAutoBackup")} Recuerda activar también la presencia de cámara en BSI si haces retrofit completo.</div>
        `,
        buttons: [
          { label: t("cancel"), onClick: async () => { await api("/api/disconnect", {}); closeWizard(); } },
          { label: t("confirmWriteNow"), cls: "danger", onClick: () => {
            if (!wizardBackupOrAbort(t("mCamTitle"), model, { [zone]: origHex })) return;
            step4($("chkCamOn").checked);
          } },
        ],
      });
    }

    async function step4(enable) {
      const bitMask = model === "IVI" ? 0x40 : 0x80;
      let b0 = parseInt(origHex.slice(0, 2), 16);
      b0 = enable ? (b0 | bitMask) : (b0 & ~bitMask);
      const newHex = replaceHexSlice(origHex, 0, 1, b0.toString(16));
      openWizard({
        title: t("mCamTitle"), step: 4, total: 4, locked: true,
        bodyHtml: `<div class="warn-box">${t("doNotTurnOff")}</div><div class="step-log"><div class="step-line run">⏳ Grabando zona ${zone} en ${model}...</div></div>`,
      });
      const wr = await api("/api/write_zone", { zone, data: newHex, key: keyVal, traceability: true });
      openWizard({
        title: wr.ok ? t("writeSuccessTitle") : t("mCamTitle"), step: 4, total: 4,
        bodyHtml: `<div class="step-log"><div class="step-line ${wr.ok ? "ok" : "err"}">${wr.ok ? `✓ Cámara ${enable ? "activada" : "desactivada"} y verificada en ${model}.` : "✕ " + translateError(wr.error)}</div></div>`,
        buttons: [
          ...(wr.ok ? [{
            label: t("rebootEcu"), cls: "warn",
            onClick: async () => {
              const rb = await api("/api/reboot", { ecu_id: model });
              await api("/api/disconnect", {});
              showGlobalMsg(rb.ok ? t("rebootDone") : translateError(rb.error), rb.ok ? "ok" : "err");
              closeWizard();
            }
          }] : []),
          { label: t("finish"), cls: "primary", onClick: async () => { await api("/api/disconnect", {}); closeWizard(); } },
        ],
      });
    }

    step1();
  }

  // Asistente 8: Casar pantalla táctil de desguace con VIN (NAC / RCC / IVI)
  function startScreenVinWizard() {
    let model = "NAC";
    let keyVal = "D91C";
    let curVin = "";
    let origHex = "";

    function step1() {
      openWizard({
        title: t("mScreenVinTitle"), step: 1, total: 4,
        bodyHtml: `
          <p>Selecciona la pantalla táctil de sustitución que quieres casar con tu VIN (zona <code>F190</code>):</p>
          <div class="check-list">
            <label class="check-item"><input type="radio" name="svMod" value="NAC" ${model === "NAC" ? "checked" : ""}> <span><b>NAC</b> (pines 3/8)</span></label>
            <label class="check-item"><input type="radio" name="svMod" value="RCC" ${model === "RCC" ? "checked" : ""}> <span><b>RCC</b> (pines 3/8)</span></label>
            <label class="check-item"><input type="radio" name="svMod" value="IVI" ${model === "IVI" ? "checked" : ""}> <span><b>IVI</b> (pines 6/14 · sujeta a SGW)</span></label>
          </div>
          <div id="svIviKeyWrap" class="field" style="margin-top:8px;display:${model === "IVI" ? "block" : "none"};">
            <label for="svIviKey">Variante Seed-Key IVI</label>
            <select id="svIviKey">${SCREEN_CFG.IVI.keys.map(k => `<option value="${k.key}">${k.label}</option>`).join("")}</select>
          </div>
        `,
        buttons: [
          { label: t("cancel"), onClick: closeWizard },
          {
            label: t("next"), cls: "primary",
            onClick: async () => {
              model = document.querySelector('input[name="svMod"]:checked').value;
              keyVal = model === "IVI" ? $("svIviKey").value : SCREEN_CFG[model].keys[0].key;
              await step2();
            }
          },
        ],
      });
      document.querySelectorAll('input[name="svMod"]').forEach(r => {
        r.onchange = () => { $("svIviKeyWrap").style.display = r.value === "IVI" ? "block" : "none"; };
      });
    }

    async function step2() {
      const cfg = SCREEN_CFG[model];
      openWizard({
        title: t("mScreenVinTitle"), step: 2, total: 4, locked: true,
        bodyHtml: `<div class="step-log"><div class="step-line run">⏳ Conectando con ${model} y leyendo VIN actual (F190)...</div></div>`,
      });
      const c = await api("/api/connect", { tx_id: cfg.tx_id, rx_id: cfg.rx_id, protocol: "uds", ecu_id: model, obd_pins: cfg.pins });
      if (!c.ok) {
        openWizard({ title: t("mScreenVinTitle"), step: 2, total: 4, bodyHtml: `<div class="step-log"><div class="step-line err">✕ ${translateError(c.error)}</div></div>`, buttons: [{ label: t("back"), onClick: step1 }, { label: t("close"), onClick: closeWizard }] });
        return;
      }
      const r = await api("/api/read_zone", { zone: "F190" });
      origHex = r.ok ? (r.data || "") : "";
      curVin = origHex ? hexToAscii(origHex) : "";
      step3();
    }

    function step3() {
      const prefill = (detectedCar && detectedCar.vin && detectedCar.vin.length === 17) ? detectedCar.vin : curVin;
      openWizard({
        title: t("mScreenVinTitle"), step: 3, total: 4,
        bodyHtml: `
          <p>VIN leído en la pantalla ${model}: <b>${curVin || "—"}</b></p>
          <div class="field">
            <label for="svVinInp">Nuevo VIN del vehículo (17 caracteres exactos)</label>
            <input id="svVinInp" type="text" maxlength="17" value="${prefill}" placeholder="VF3..." style="font-family:monospace;text-transform:uppercase;" />
          </div>
          <p id="svVinErr" class="muted" style="font-size:12px;"></p>
          <div class="warn-box">${t("wizAutoBackup")}</div>
        `,
        buttons: [
          { label: t("cancel"), onClick: async () => { await api("/api/disconnect", {}); closeWizard(); } },
          {
            label: t("confirmWriteNow"), cls: "danger",
            onClick: async () => {
              const v = $("svVinInp").value.trim().toUpperCase();
              if (!/^[A-HJ-NPR-Z0-9]{17}$/.test(v)) {
                $("svVinErr").textContent = "El VIN debe tener exactamente 17 caracteres alfanuméricos válidos.";
                $("svVinErr").style.color = "#fca5a5";
                return;
              }
              if (!wizardBackupOrAbort(t("mScreenVinTitle"), model, { F190: origHex })) return;
              await step4(v);
            }
          },
        ],
      });
    }

    async function step4(newVin) {
      openWizard({
        title: t("mScreenVinTitle"), step: 4, total: 4, locked: true,
        bodyHtml: `<div class="warn-box">${t("doNotTurnOff")}</div><div class="step-log"><div class="step-line run">⏳ Grabando VIN ${newVin} en ${model} (F190) + trazabilidad...</div></div>`,
      });
      const wr = await api("/api/write_zone", { zone: "F190", data: asciiToHex(newVin), key: keyVal, traceability: true });
      openWizard({
        title: wr.ok ? t("writeSuccessTitle") : t("mScreenVinTitle"), step: 4, total: 4,
        bodyHtml: `<div class="step-log"><div class="step-line ${wr.ok ? "ok" : "err"}">${wr.ok ? `✓ VIN ${newVin} grabado y verificado en ${model}.` : "✕ " + translateError(wr.error)}</div></div>`,
        buttons: [
          ...(wr.ok ? [{
            label: t("rebootEcu"), cls: "warn",
            onClick: async () => {
              const rb = await api("/api/reboot", { ecu_id: model });
              await api("/api/disconnect", {});
              showGlobalMsg(rb.ok ? t("rebootDone") : translateError(rb.error), rb.ok ? "ok" : "err");
              closeWizard();
            }
          }] : []),
          { label: t("finish"), cls: "primary", onClick: async () => { await api("/api/disconnect", {}); closeWizard(); } },
        ],
      });
    }

    step1();
  }

  /* ==================== 7. CENTRALITAS POR CATEGORÍAS HUMANAS ==================== */
  function renderHumanCategories(filter = "") {
    const wrap = $("humanCategories");
    const q = filter.trim().toLowerCase();
    wrap.innerHTML = "";

    const grouped = {};
    for (const c of CAT_ORDER) grouped[c] = [];

    for (const e of catalog) {
      const h = ECU_HUMAN[e.id] || { cat: "catBody", es: e.name || e.id, kw: "" };
      const label = ecuLabel(e);
      const hay = `${label} ${e.id} ${e.family} ${h.kw || ""}`.toLowerCase();
      if (q && !hay.includes(q)) continue;
      if (!grouped[h.cat]) grouped[h.cat] = [];
      grouped[h.cat].push({ meta: e, label });
    }

    for (const catKey of CAT_ORDER) {
      const items = grouped[catKey];
      if (!items || items.length === 0) continue;
      const block = document.createElement("div");
      block.className = "cat-block";
      block.innerHTML = `<div class="cat-title">${t(catKey)}</div>`;
      const grid = document.createElement("div");
      grid.className = "ecu-grid";

      for (const it of items) {
        const tile = document.createElement("button");
        tile.className = "ecu-tile";
        tile.innerHTML = `
          <b>${it.label}</b>
          <small>${it.meta.protocol.toUpperCase()} · ${it.meta.id}</small>
        `;
        tile.onclick = () => openEcuWorkspace(it.meta);
        grid.appendChild(tile);
      }
      block.appendChild(grid);
      wrap.appendChild(block);
    }
  }

  function openEcuWorkspace(meta) {
    currentMeta = meta;
    currentEcu = null;
    zoneValues = {};
    dtcLookup = {};
    connected = false;

    $("ecuBrowser").style.display = "none";
    $("ecuWorkspace").style.display = "block";
    $("wsEcuTitle").textContent = ecuLabel(meta);
    const linPart = meta.lin_id ? ` · LIN 0x${meta.lin_id}` : "";
    $("wsEcuSub").textContent = `${meta.id} · ${meta.protocol.toUpperCase()} · TX 0x${meta.tx_id} / RX 0x${meta.rx_id}${linPart}`;
    $("rawTx").value = meta.tx_id || "";
    $("rawRx").value = meta.rx_id || "";
    if ($("rawLin")) $("rawLin").value = meta.lin_id || "";

    // Mostrar selector de variante SOLO si hay múltiples claves Seed-Key (si hay 0 o 1, es 100% automático e invisible)
    const vWrap = $("wsVariantWrap");
    const vSel = $("wsKeySelect");
    vSel.innerHTML = "";
    if (meta.keys && typeof meta.keys === "object") {
      const entries = Object.entries(meta.keys).filter(([, val]) => String(val || "").trim() && String(val || "").trim() !== "****");
      for (const [label, val] of entries) {
        const o = document.createElement("option");
        o.value = val;
        o.textContent = `${label} (${val})`;
        vSel.appendChild(o);
      }
      vWrap.style.display = entries.length > 1 ? "flex" : "none";
    } else if (typeof meta.keys === "string" && meta.keys.trim() && meta.keys.trim() !== "****") {
      const o = document.createElement("option");
      o.value = meta.keys.trim();
      o.textContent = meta.keys.trim();
      vSel.appendChild(o);
      vWrap.style.display = "none";
    } else {
      vWrap.style.display = "none";
    }

    $("zonesList").innerHTML = `<p class="muted">${t("zonesHint")}</p>`;
    $("subTabs").innerHTML = "";
    $("dtcOutput").innerHTML = `<p class="muted">${t("dtcHint")}</p>`;
    setWsConnectedUI(false);
    switchView("ecus");
  }

  function setWsConnectedUI(isOn) {
    connected = isOn;
    $("btnWsDisconnect").disabled = !isOn;
    $("btnWsReadAll").disabled = !isOn;
    $("btnReadDtc").disabled = !isOn;
    $("btnClearDtc").disabled = !isOn;
    $("btnWsReboot").disabled = !isOn || (currentMeta && currentMeta.protocol === "kwp_is");
    updateStatusBadge();
    renderZones();
    updateChangedCount();
  }

  function updateChangedCount() {
    const canWrite = isEcuWritable(currentMeta);
    let n = 0;
    if (canWrite) {
      for (const z of Object.keys(zoneValues)) {
        const zDef = currentEcu && currentEcu.zones && currentEcu.zones[z];
        if (!zDef || zDef.read_only || !isValidHexZone(z)) continue;
        if (zoneValues[z].curHex !== zoneValues[z].origHex) n++;
      }
    }
    $("changedCount").textContent = String(n);
    $("btnWsReviewWrite").disabled = !connected || !canWrite || n === 0;
    const hasZones = Object.keys(zoneValues).length > 0;
    $("btnWsBackup").disabled = !hasZones;
    if ($("btnWsBackupCsv")) $("btnWsBackupCsv").disabled = !hasZones;
  }

  async function loadCurrentEcuJson() {
    if (!currentMeta) return;
    showGlobalMsg(t("loadingEcu"), "info");
    currentEcu = await api(currentMeta.path);
    zoneValues = {};
    dtcLookup = {};

    if (currentEcu.include_zone_object) {
      const incPath = "/d/" + currentEcu.include_zone_object.replace(/^\.?\/?data\//, "").replace(/\.json$/, ".gz");
      try {
        const inc = await api(incPath);
        currentEcu.zones = Object.assign({}, inc.zones || inc, currentEcu.zones || {});
      } catch (_) {}
    }
    if (currentEcu.dtc_lookup) {
      const dtcPath = "/d/" + currentEcu.dtc_lookup.replace(/^\.?\/?data\//, "").replace(/\.json$/, ".gz");
      try { dtcLookup = await api(dtcPath); } catch (_) {}
    }

    renderSubTabs();
    renderZones();
    updateChangedCount();
    if (currentMeta.coding === false) {
      showGlobalMsg(t("ecuNoCoding"), "info");
    } else if (hasBlockedSeedKey(currentMeta)) {
      showGlobalMsg(t("ecuUnknownKey"), "info");
    } else {
      showGlobalMsg(t("ecuReady", { n: Object.keys(currentEcu.zones || {}).length }), "ok");
    }
  }

  function renderSubTabs() {
    const wrap = $("subTabs");
    wrap.innerHTML = "";
    const tabs = Object.assign({ all: t("all") }, (currentEcu && currentEcu.tabs) || {});
    activeSubTab = "all";
    for (const [k, label] of Object.entries(tabs)) {
      const b = document.createElement("button");
      b.className = "subtab" + (k === activeSubTab ? " active" : "");
      b.textContent = label;
      b.onclick = () => {
        activeSubTab = k;
        wrap.querySelectorAll(".subtab").forEach(x => x.classList.remove("active"));
        b.classList.add("active");
        renderZones();
      };
      wrap.appendChild(b);
    }
  }

  function extractParams(zoneDef) {
    if (zoneDef.form_type === "combobox" && Array.isArray(zoneDef.params)) return [];
    if (Array.isArray(zoneDef.params)) return zoneDef.params;
    const out = [];
    for (const [k, v] of Object.entries(zoneDef)) {
      if (v && typeof v === "object" && !Array.isArray(v) && ("byte" in v || "mask" in v || "form_type" in v)) {
        out.push(Object.assign({ _key: k }, v));
      }
    }
    return out;
  }

  function renderZones() {
    const list = $("zonesList");
    if (!currentEcu || !currentEcu.zones) return;
    const q = $("zoneFilter").value.trim().toLowerCase();
    list.innerHTML = "";

    for (const [zCode, zDef] of Object.entries(currentEcu.zones)) {
      if (!zDef || typeof zDef !== "object") continue;
      if (activeSubTab !== "all" && zDef.tab !== activeSubTab) continue;
      const zName = zDef.name || zDef.id || zCode;
      const params = extractParams(zDef);
      if (q) {
        const hitZone = zCode.toLowerCase().includes(q) || zName.toLowerCase().includes(q);
        const hitSub = params.some(p => ((p.name || p._key || "").toLowerCase().includes(q)));
        if (!hitZone && !hitSub) continue;
      }

      const zv = zoneValues[zCode];
      const curHex = zv ? zv.curHex : "";
      const byteLen = Math.floor(curHex.length / 2);
      const validHexZ = isValidHexZone(zCode);
      const canWriteEcu = isEcuWritable(currentMeta);
      const isRO = !!zDef.read_only || !canWriteEcu || !validHexZ;
      const isMod = !isRO && zv && zv.curHex !== zv.origHex;

      const card = document.createElement("div");
      card.className = "zone-card" + (isMod ? " modified" : "");

      const head = document.createElement("div");
      head.className = "zone-head";
      const roBadge = !validHexZ
        ? `<span class="muted">(${t("invalidZoneCode")})</span>`
        : (isRO ? `<span class="muted">(${t("readOnly")})</span>` : "");
      head.innerHTML = `<div><span class="zone-code">${zCode}</span> <b>${zName}</b> ${roBadge}</div>`;
      const btnR = document.createElement("button");
      btnR.className = "btn sm";
      btnR.textContent = t("readBtn");
      btnR.disabled = !connected || !validHexZ;
      btnR.onclick = () => readSingleZone(zCode);
      head.appendChild(btnR);
      card.appendChild(head);

      const syncZoneHex = (newHex, rootInp) => {
        if (!zoneValues[zCode] || isRO) return;
        zoneValues[zCode].curHex = newHex.toUpperCase();
        if (rootInp) rootInp.value = zoneValues[zCode].curHex;
        card.classList.toggle("modified", zoneValues[zCode].curHex !== zoneValues[zCode].origHex);
        updateChangedCount();
      };

      /* 1. Zona directa CHECKBOX (EcuZoneCheckBox sin mask: respeta byte y available_logic) */
      if (zDef.form_type === "checkbox" && !("mask" in zDef)) {
        const bIdx = (typeof zDef.byte === "number" && zDef.byte >= 0 && zDef.byte < byteLen) ? zDef.byte : 0;
        const bHex = byteLen > 0 ? curHex.slice(bIdx * 2, bIdx * 2 + 2) : "";
        const activeHigh = zDef.available_logic !== "active_low";
        const isOn = bHex !== "" && parseInt(bHex, 16) > 0;
        const prow = document.createElement("div");
        prow.className = "param-row";
        const lbl = document.createElement("label");
        lbl.style.display = "flex";
        lbl.style.alignItems = "center";
        lbl.style.gap = "8px";
        const chk = document.createElement("input");
        chk.type = "checkbox";
        chk.style.width = "18px";
        chk.style.height = "18px";
        chk.checked = bHex !== "" ? (activeHigh ? isOn : !isOn) : false;
        chk.disabled = isRO || !zv || (typeof zDef.byte === "number" && zDef.byte >= byteLen && byteLen > 0);
        const valTag = document.createElement("span");
        valTag.className = "zone-code";
        valTag.textContent = curHex || "--";
        chk.onchange = () => {
          const wantOn = activeHigh ? chk.checked : !chk.checked;
          const nextByte = wantOn ? "01" : "00";
          const next = byteLen > 1 ? replaceHexSlice(zoneValues[zCode].curHex, bIdx, 1, nextByte) : nextByte;
          valTag.textContent = next;
          syncZoneHex(next, null);
        };
        lbl.appendChild(chk);
        lbl.appendChild(document.createTextNode(zName));
        prow.appendChild(lbl);
        prow.appendChild(valTag);
        card.appendChild(prow);
        list.appendChild(card);
        continue;
      }

      /* 2. Zona directa COMBOBOX (EcuZoneComboBox: params directos o params_ref) */
      const topComboOpts = zDef.form_type === "combobox" ? resolveParamOptions(zDef) : null;
      if (topComboOpts) {
        const prow = document.createElement("div");
        prow.className = "param-row";
        const sel = document.createElement("select");
        sel.style.flex = "1 1 100%";
        sel.style.maxWidth = "100%";
        sel.disabled = isRO || !zv;
        const hexLen = Math.max(2, curHex.length || 2);
        const curBig = curHex ? BigInt("0x" + curHex) : null;
        let matched = false;
        for (const opt of topComboOpts) {
          const obig = optionBigInt(opt);
          const o = document.createElement("option");
          o.value = obig.toString(16).toUpperCase().padStart(hexLen, "0");
          o.textContent = opt.name || o.value;
          if (curBig !== null && obig === curBig) { o.selected = true; matched = true; }
          sel.appendChild(o);
        }
        if (curBig !== null && !matched) {
          const o = document.createElement("option");
          o.value = curHex;
          o.textContent = `** 0x${curHex}`;
          o.selected = true;
          sel.prepend(o);
        }
        sel.onchange = () => syncZoneHex(sel.value, null);
        prow.appendChild(sel);
        card.appendChild(prow);
        list.appendChild(card);
        continue;
      }

      /* 3. Zonas directas especiales (string_ascii, string_date, mileage, int, zi_sup) */
      if (zDef.form_type !== "multi" && params.length === 0) {
        const inp = document.createElement("input");
        inp.className = "zone-raw";
        if (zDef.type === "string_ascii") {
          inp.value = curHex ? hexToAscii(curHex) : "";
          inp.placeholder = t("notRead");
          inp.disabled = isRO || !zv;
          inp.oninput = () => syncZoneHex(asciiToHex(inp.value), null);
        } else if (zDef.type === "string_date") {
          inp.value = curHex ? formatDateHex(curHex) : "";
          inp.disabled = true;
        } else if (zDef.type === "zi_sup") {
          const slice = (typeof zDef.byte === "number" && typeof zDef.byte_range === "number" && zDef.byte + zDef.byte_range <= byteLen)
            ? curHex.slice(zDef.byte * 2, (zDef.byte + zDef.byte_range) * 2)
            : curHex;
          inp.value = slice ? (ecuSuppliers[slice] || slice) : "";
          inp.disabled = true;
        } else if (zDef.type === "mileage") {
          inp.value = curHex ? String(parseInt(curHex, 16) / 10) : "";
          inp.disabled = isRO || !zv;
          inp.oninput = () => {
            const n = Math.round(parseFloat(inp.value) * 10);
            if (!Number.isNaN(n) && n >= 0) syncZoneHex(n.toString(16).padStart(Math.max(2, curHex.length), "0"), null);
          };
        } else if (zDef.type === "int") {
          inp.value = curHex ? String(parseInt(curHex, 16)) : "";
          inp.disabled = isRO || !zv;
          inp.oninput = () => {
            const n = parseInt(inp.value, 10);
            if (!Number.isNaN(n) && n >= 0) syncZoneHex(n.toString(16).padStart(Math.max(2, curHex.length), "0"), null);
          };
        } else {
          inp.value = curHex;
          inp.placeholder = t("notReadHex");
          inp.disabled = isRO || !zv;
          inp.oninput = () => syncZoneHex(inp.value.trim(), null);
        }
        card.appendChild(inp);
        list.appendChild(card);
        continue;
      }

      /* 4. Zona MULTI: barra hex raíz + todos los subparámetros (checkbox, combobox, string/masked/byte_range) */
      const rootInp = document.createElement("input");
      rootInp.className = "zone-raw";
      rootInp.value = curHex;
      rootInp.placeholder = t("notReadHex");
      rootInp.disabled = isRO || !zv;
      rootInp.oninput = () => syncZoneHex(rootInp.value.trim(), null);
      card.appendChild(rootInp);

      if (zv && params.length > 0) {
        for (const p of params) {
          if (typeof p.byte !== "number") continue;
          if (!matchesZoneLength(p, byteLen)) continue; // Variante NAC/RCC no aplicable (PyPSADiag result == 2)
          const pName = p.name || p._key || `Byte ${p.byte}`;
          if (q && !zCode.toLowerCase().includes(q) && !zName.toLowerCase().includes(q) && !pName.toLowerCase().includes(q)) {
            continue;
          }
          const pRO = isRO || !!p.read_only;

          /* 4a. Subparámetro CHECKBOX (EcuZoneCheckBox con mask y active_high / active_low) */
          if (p.form_type === "checkbox" && p.mask) {
            const size = maskByteSize(p.mask);
            if (p.byte + size > byteLen) continue;
            const mask = maskBigInt(p.mask);
            const slice = zoneValues[zCode].curHex.slice(p.byte * 2, (p.byte + size) * 2);
            const curVal = BigInt("0x" + slice);
            const activeHigh = p.available_logic !== "active_low";
            const bitOn = (curVal & mask) > 0n;
            const checked = activeHigh ? bitOn : !bitOn;

            const prow = document.createElement("div");
            prow.className = "param-row";
            const lbl = document.createElement("label");
            lbl.textContent = pName;
            const chk = document.createElement("input");
            chk.type = "checkbox";
            chk.style.width = "18px";
            chk.style.height = "18px";
            chk.style.flex = "0 0 auto";
            chk.checked = checked;
            chk.disabled = pRO;
            chk.onchange = () => {
              const cur = BigInt("0x" + zoneValues[zCode].curHex.slice(p.byte * 2, (p.byte + size) * 2));
              const setBit = activeHigh ? chk.checked : !chk.checked;
              const next = setBit ? (cur | mask) : (cur & ~mask);
              syncZoneHex(replaceHexSlice(zoneValues[zCode].curHex, p.byte, size, next.toString(16)), rootInp);
            };
            prow.appendChild(lbl);
            prow.appendChild(chk);
            card.appendChild(prow);
            continue;
          }

          /* 4b. Subparámetro COMBOBOX (EcuZoneComboBox multibyte + mask bin / value hex + params_ref) */
          const comboOpts = p.form_type === "combobox" ? resolveParamOptions(p) : null;
          if (comboOpts && p.mask) {
            const size = maskByteSize(p.mask);
            if (p.byte + size > byteLen) continue;
            const mask = maskBigInt(p.mask);
            const slice = zoneValues[zCode].curHex.slice(p.byte * 2, (p.byte + size) * 2);
            const curMasked = BigInt("0x" + slice) & mask;

            const prow = document.createElement("div");
            prow.className = "param-row";
            const lbl = document.createElement("label");
            lbl.textContent = pName;
            const sel = document.createElement("select");
            sel.disabled = pRO;

            let matched = false;
            for (const opt of comboOpts) {
              const obig = optionBigInt(opt);
              const o = document.createElement("option");
              o.value = obig.toString(16);
              o.textContent = opt.name || opt.mask || opt.value;
              if (obig === curMasked) { o.selected = true; matched = true; }
              sel.appendChild(o);
            }
            if (!matched) {
              const o = document.createElement("option");
              o.value = curMasked.toString(16);
              o.textContent = `** 0x${curMasked.toString(16).toUpperCase().padStart(size * 2, "0")}`;
              o.selected = true;
              sel.prepend(o);
            }

            sel.onchange = () => {
              const chosen = BigInt("0x" + sel.value);
              const cur = BigInt("0x" + zoneValues[zCode].curHex.slice(p.byte * 2, (p.byte + size) * 2));
              const next = (cur & ~mask) | (chosen & mask);
              syncZoneHex(replaceHexSlice(zoneValues[zCode].curHex, p.byte, size, next.toString(16)), rootInp);
            };
            prow.appendChild(lbl);
            prow.appendChild(sel);
            card.appendChild(prow);
            continue;
          }

          /* 4c. Subparámetro STRING / NUMÉRICO / BYTE_RANGE (EcuZoneLineEdit) */
          if (p.form_type === "string" || (!p.form_type && (p.mask || p.byte_range))) {
            if (p.mask) {
              const size = maskByteSize(p.mask);
              if (p.byte + size > byteLen) continue;
              const mask = maskBigInt(p.mask);
              const shift = maskShift(mask);
              const fieldMask = mask >> shift;
              const signedBits = fieldMask.toString(2).length;
              const isSigned = p.signed === true;
              const hasScale = typeof p.scale === "number" && p.scale !== 0;
              const offset = typeof p.offset === "number" ? p.offset : 0;

              const slice = zoneValues[zCode].curHex.slice(p.byte * 2, (p.byte + size) * 2);
              let code = Number((BigInt("0x" + slice) & mask) >> shift);
              if (isSigned && (code & (1 << (signedBits - 1)))) {
                code -= (1 << signedBits);
              }

              let displayVal = String(code);
              if (hasScale) {
                const phys = offset + code * p.scale;
                displayVal = typeof p.decimals === "number" ? phys.toFixed(p.decimals) : String(phys);
              } else if (p.type === "mileage") {
                displayVal = String(code / 10);
              }

              const prow = document.createElement("div");
              prow.className = "param-row";
              const lbl = document.createElement("label");
              lbl.textContent = pName;
              const inp = document.createElement("input");
              inp.type = "text";
              inp.value = displayVal;
              inp.disabled = pRO;
              inp.onchange = () => {
                const num = parseFloat(inp.value);
                if (Number.isNaN(num)) return;
                let newCode = hasScale ? Math.round((num - offset) / p.scale) :
                              (p.type === "mileage" ? Math.round(num * 10) : Math.round(num));
                if (isSigned) {
                  const lim = 1 << (signedBits - 1);
                  newCode = Math.max(-lim, Math.min(newCode, lim - 1));
                  newCode = newCode & ((1 << signedBits) - 1);
                } else {
                  const maxC = Number(fieldMask);
                  newCode = Math.max(0, Math.min(newCode, maxC));
                }
                const cur = BigInt("0x" + zoneValues[zCode].curHex.slice(p.byte * 2, (p.byte + size) * 2));
                const next = (cur & ~mask) | ((BigInt(newCode) << shift) & mask);
                syncZoneHex(replaceHexSlice(zoneValues[zCode].curHex, p.byte, size, next.toString(16)), rootInp);
              };
              prow.appendChild(lbl);
              prow.appendChild(inp);
              card.appendChild(prow);
            } else if (typeof p.byte_range === "number" && p.byte + p.byte_range <= byteLen) {
              const size = p.byte_range;
              const slice = zoneValues[zCode].curHex.slice(p.byte * 2, (p.byte + size) * 2);
              const prow = document.createElement("div");
              prow.className = "param-row";
              const lbl = document.createElement("label");
              lbl.textContent = pName;
              const inp = document.createElement("input");
              inp.type = "text";

              let subRO = pRO;
              if (p.type === "zi_cal") {
                inp.value = "96" + slice + "80"; subRO = true;
              } else if (p.type === "zi_tool") {
                inp.value = toolTypes[slice] || slice; subRO = true;
              } else if (p.type === "zi_sup") {
                inp.value = ecuSuppliers[slice] || slice; subRO = true;
              } else if (p.type === "zi_sys") {
                inp.value = ecuFamilies[slice] || slice; subRO = true;
              } else if (p.type === "string_date") {
                inp.value = formatDateHex(slice); subRO = true;
              } else if (p.type === "string_ascii") {
                const padHex = (p.padding_byte || "00").toUpperCase();
                const padChar = String.fromCharCode(parseInt(padHex, 16));
                let txt = hexToAscii(slice);
                while (txt.length && (txt.endsWith(padChar) || txt.endsWith(" "))) txt = txt.slice(0, -1);
                inp.value = txt;
                inp.maxLength = size;
                inp.onchange = () => {
                  let hx = asciiToHex(inp.value.slice(0, size));
                  while (hx.length < size * 2) hx += padHex;
                  syncZoneHex(replaceHexSlice(zoneValues[zCode].curHex, p.byte, size, hx), rootInp);
                };
              } else {
                inp.value = slice;
                inp.onchange = () => {
                  const clean = inp.value.replace(/[^0-9a-fA-F]/g, "").toUpperCase();
                  if (clean.length === size * 2) {
                    syncZoneHex(replaceHexSlice(zoneValues[zCode].curHex, p.byte, size, clean), rootInp);
                  }
                };
              }
              inp.disabled = subRO;
              prow.appendChild(lbl);
              prow.appendChild(inp);
              card.appendChild(prow);
            }
          }
        }
      }
      list.appendChild(card);
    }
  }

  async function readSingleZone(zCode) {
    try {
      const r = await api("/api/read_zone", { zone: zCode });
      if (!r.ok) { showGlobalMsg(`${zCode}: ${translateError(r.error)}`, "err"); return; }
      zoneValues[zCode] = { origHex: r.data, curHex: r.data };
      renderZones();
      updateChangedCount();
    } catch (e) {
      showGlobalMsg(`${zCode}: ${e.message}`, "err");
    }
  }

  async function readAllZones() {
    if (!currentEcu || !currentEcu.zones) return;
    const codes = Object.keys(currentEcu.zones).filter(isValidHexZone);
    let okCount = 0;
    for (let i = 0; i < codes.length; i++) {
      const z = codes[i];
      showGlobalMsg(`${t("readingProgress")} ${i + 1}/${codes.length}: ${z}...`, "info");
      try {
        const r = await api("/api/read_zone", { zone: z });
        if (r.ok) { zoneValues[z] = { origHex: r.data, curHex: r.data }; okCount++; }
      } catch (_) {}
      /* Pausa de 100 ms entre lecturas consecutivas (PyPSADiag: self.msleep(100)) */
      await sleepMs(100);
    }
    renderZones();
    updateChangedCount();
    showGlobalMsg(t("readDone", { ok: okCount, total: codes.length }), "ok");
  }

  /* Crea la copia de seguridad JSON. Lanza un error si falta el valor original
     de alguna zona que se va a escribir o si no se puede generar el archivo. */
  function downloadBackup(requiredZones = []) {
    const missing = requiredZones.filter((z) => !zoneValues[z] || !isValidHexZone(z) || !zoneValues[z].origHex);
    if (missing.length) throw new Error("sin valor original de " + missing.join(", "));
    const payload = {
      ecu: currentMeta ? currentMeta.id : "unknown",
      protocol: currentMeta ? currentMeta.protocol : "",
      vin: detectedCar ? detectedCar.vin : "",
      timestamp: new Date().toISOString(),
      zones: Object.fromEntries(Object.entries(zoneValues).map(([k, v]) => [k, v.origHex])),
    };
    const json = JSON.stringify(payload, null, 2);
    if (!json || Object.keys(payload.zones).length === 0) throw new Error("copia vacía");
    /* Copia también en el navegador por si la descarga no llega al disco */
    try { localStorage.setItem("lioncode_last_backup_" + payload.ecu, json); } catch (_) {}
    const blob = new Blob([json], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `backup_${payload.ecu}_${Date.now()}.json`;
    a.click();
    return true;
  }

  function downloadBackupCsv() {
    const ecuName = currentMeta ? currentMeta.id : "unknown";
    const lines = [];
    for (const [k, v] of Object.entries(zoneValues)) {
      if (!isValidHexZone(k) || !v.origHex) continue;
      lines.push(`${k};${v.origHex.toUpperCase()}`);
    }
    const blob = new Blob([lines.join("\n") + "\n"], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `backup_${ecuName}_${Date.now()}.csv`;
    a.click();
  }

  function parsePyPsaDiagCsv(text) {
    const zones = {};
    for (const rawLine of String(text || "").split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith("#") || line.startsWith("//")) continue;
      const parts = line.split(/[;,]/);
      if (parts.length < 2) continue;
      const z = parts[0].trim().toUpperCase();
      const hx = parts[1].trim().replace(/\s+/g, "").toUpperCase();
      if (isValidHexZone(z) && /^[0-9A-F]+$/.test(hx) && (hx.length % 2) === 0) {
        zones[z] = hx;
      }
    }
    return zones;
  }

  /* ==================== 8. ASISTENTE DE TELECODIFICADO SEGURO (ANTES → DESPUÉS) ==================== */
  function openSafeWriteWizard() {
    if (!isEcuWritable(currentMeta)) return;
    const changed = Object.entries(zoneValues).filter(([zCode, v]) => {
      const zDef = currentEcu && currentEcu.zones && currentEcu.zones[zCode];
      return zDef && !zDef.read_only && isValidHexZone(zCode) && v.curHex !== v.origHex;
    });
    if (changed.length === 0) return;

    const rowsHtml = changed.map(([zCode, val]) => {
      const zDef = (currentEcu && currentEcu.zones && currentEcu.zones[zCode]) || {};
      const name = zDef.name || zCode;
      const oldDisp = zDef.type === "string_ascii" ? hexToAscii(val.origHex) : val.origHex;
      const newDisp = zDef.type === "string_ascii" ? hexToAscii(val.curHex) : val.curHex;
      return `<tr><td><b>${zCode}</b><br><span class="muted">${name}</span></td><td class="diff-old">${oldDisp}</td><td class="diff-new">${newDisp}</td></tr>`;
    }).join("");

    let backupDownloaded = false;

    openWizard({
      title: `${t("reviewSave")} · ${ecuLabel(currentMeta)}`,
      step: 1, total: 3,
      bodyHtml: `
        <table class="diff-table">
          <thead><tr><th>${t("zoneCol")}</th><th>${t("beforeCol")}</th><th>${t("afterCol")}</th></tr></thead>
          <tbody>${rowsHtml}</tbody>
        </table>
        <div id="bkHint" class="warn-box">Se descargará automáticamente una copia de seguridad antes de escribir en la centralita (o puedes descargarla ahora).</div>
      `,
      buttons: [
        { label: t("cancel"), onClick: closeWizard },
        {
          label: t("downloadBackupFirst"), cls: "accent",
          onClick: () => {
            try {
              downloadBackup(changed.map(([z]) => z));
              backupDownloaded = true;
              if ($("bkHint")) { $("bkHint").textContent = "✓ " + t("backupSavedAuto"); $("bkHint").style.borderColor = "#059669"; }
            } catch (e) {
              backupDownloaded = false;
              if ($("bkHint")) { $("bkHint").textContent = "✕ " + t("backupFailed", { e: e.message }); $("bkHint").style.borderColor = "#dc2626"; }
            }
          }
        },
        { label: t("confirmWriteNow"), cls: "danger", onClick: () => runWriteBatch(changed, backupDownloaded) },
      ],
    });
  }

  async function runWriteBatch(changed, alreadyBackedUp = false) {
    const key = $("wsKeySelect").value || "";
    openWizard({
      title: `${t("reviewSave")} · ${ecuLabel(currentMeta)}`,
      step: 2, total: 3, locked: true,
      bodyHtml: `<div class="warn-box">${t("doNotTurnOff")}</div><div id="wrLog" class="step-log"></div>`,
    });

    const log = $("wrLog");
    const addLine = (txt, cls) => {
      const d = document.createElement("div");
      d.className = "step-line " + cls;
      d.textContent = txt;
      log.appendChild(d);
      return d;
    };

    const stopWithError = (txt) => {
      addLine(txt, "err");
      wizardLocked = false;
      $("wizCloseBtn").disabled = false;
      $("wizFooter").innerHTML = "";
      const btn = document.createElement("button");
      btn.className = "btn";
      btn.textContent = t("close");
      btn.onclick = closeWizard;
      $("wizFooter").appendChild(btn);
    };

    /* Sin copia de seguridad no se escribe nada */
    if (!alreadyBackedUp) {
      try {
        downloadBackup(changed.map(([z]) => z));
        addLine("💾 " + t("backupSavedAuto"), "ok");
      } catch (e) {
        stopWithError("✕ " + t("backupFailed", { e: e.message }));
        return;
      }
    }

    if (key) {
      addLine("🔑 Desbloqueo de seguridad (Seed-Key) automático en curso...", "run");
    }

    let okCount = 0;
    for (const [zCode, val] of changed) {
      const line = addLine(`⏳ Escribiendo zona ${zCode} + verificación read-back...`, "run");
      const r = await api("/api/write_zone", { zone: zCode, data: val.curHex, key, traceability: false });
      if (!r.ok) {
        line.className = "step-line err";
        line.textContent = `✕ ${zCode}: ${translateError(r.error)}`;
        wizardLocked = false;
        $("wizCloseBtn").disabled = false;
        $("wizFooter").innerHTML = "";
        const btn = document.createElement("button");
        btn.className = "btn";
        btn.textContent = t("close");
        btn.onclick = closeWizard;
        $("wizFooter").appendChild(btn);
        return;
      }
      line.className = "step-line ok";
      line.textContent = `✓ Zona ${zCode} escrita y verificada.`;
      zoneValues[zCode].origHex = val.curHex;
      okCount++;
    }

    if (currentMeta && currentMeta.protocol === "uds" && okCount > 0) {
      const tl = addLine("⏳ Grabando trazabilidad segura (2E 29 01)...", "run");
      const tr = await api("/api/traceability", {});
      tl.className = "step-line " + (tr.ok ? "ok" : "err");
      tl.textContent = tr.ok ? "✓ Trazabilidad segura confirmada (6E 29 01)." : `✕ Trazabilidad: ${translateError(tr.error)}`;
    }

    renderZones();
    updateChangedCount();

    const canReboot = currentMeta && currentMeta.protocol !== "kwp_is";
    const buttons = [];
    if (canReboot) {
      buttons.push({
        label: t("rebootEcu"), cls: "warn",
        onClick: async () => {
          const r = await api("/api/reboot", { ecu_id: currentMeta.id });
          showGlobalMsg(r.ok ? t("rebootDone") : translateError(r.error), r.ok ? "ok" : "err");
          closeWizard();
        }
      });
    }
    buttons.push({ label: t("finish"), cls: "primary", onClick: closeWizard });

    openWizard({
      title: t("writeSuccessTitle"), step: 3, total: 3,
      bodyHtml: `${log.outerHTML}${canReboot ? `<p class="muted" style="margin-top:10px;">${t("writeRebootAsk")}</p>` : ""}`,
      buttons,
    });
  }

  /* ==================== 9. DTC DECODING (ParseDTC.py) ==================== */
  function lookupName(table, key) {
    const entry = table && table[key];
    if (!entry) return "";
    return typeof entry === "string" ? entry : (entry.name || "");
  }

  function decodeDtcFlags(statusByte) {
    const f = [];
    if (statusByte & 0x01) f.push("Test Failed");
    if (statusByte & 0x04) f.push("Pending");
    if (statusByte & 0x08) f.push("Confirmed");
    if (statusByte & 0x80) f.push("MIL");
    return f.join(", ");
  }

  function parseDtcs(rawHex, protocol, table = dtcLookup) {
    const dtcs = [];
    const letterMap = ["P", "C", "B", "U"];
    if (protocol === "uds" && rawHex.startsWith("5902")) {
      const body = rawHex.slice(6);
      for (let i = 0; i + 8 <= body.length; i += 8) {
        const h = parseInt(body.slice(i, i + 2), 16);
        const m = body.slice(i + 2, i + 4).toUpperCase();
        const ftype = body.slice(i + 4, i + 6).toUpperCase();
        const statusHex = body.slice(i + 6, i + 8).toUpperCase();
        const stdCode = `${letterMap[(h >> 6) & 0x3]}${((h >> 4) & 0x3).toString(16).toUpperCase()}${(h & 0xF).toString(16).toUpperCase()}${m}`;
        const rawCode = body.slice(i, i + 6).toUpperCase();
        const desc = lookupName(table, stdCode) || lookupName(table, rawCode) || t("dtcNoDesc");
        const fdesc = lookupName(dtcFailureTypes, ftype);
        const flags = decodeDtcFlags(parseInt(statusHex, 16));
        dtcs.push({
          code: `${stdCode}-${ftype}`,
          status: flags ? `0x${statusHex} · ${flags}` : `0x${statusHex}`,
          desc: fdesc ? `${desc} (${fdesc})` : desc,
        });
      }
    } else if (rawHex.startsWith("57")) {
      const body = rawHex.slice(4);
      for (let i = 0; i + 6 <= body.length; i += 6) {
        const h = parseInt(body.slice(i, i + 2), 16);
        const l = body.slice(i + 2, i + 4).toUpperCase();
        const statusHex = body.slice(i + 4, i + 6).toUpperCase();
        const rawCode = body.slice(i, i + 4).toUpperCase();
        const stdCode = `${letterMap[(h >> 6) & 0x3]}${((h >> 4) & 0x3).toString(16).toUpperCase()}${(h & 0xF).toString(16).toUpperCase()}${l}`;
        const desc = lookupName(table, stdCode) || lookupName(table, rawCode) || t("dtcNoDesc");
        dtcs.push({ code: `${stdCode} (${rawCode})`, status: `0x${statusHex}`, desc });
      }
    }
    return dtcs;
  }

  /* ==================== 10. MODO EXPERTO Y RESTAURAR BACKUP ==================== */
  function renderExpertSelect(filter = "") {
    const sel = $("expertSelect");
    const q = filter.trim().toLowerCase();
    const list = catalog.filter(e => !q || `${e.family} ${e.id} ${ecuLabel(e)}`.toLowerCase().includes(q));
    sel.innerHTML = "";
    for (const e of list) {
      const opt = document.createElement("option");
      opt.value = e.path;
      const linTag = LIN_ECUS.has(e.id) ? "[LIN] " : "";
      opt.textContent = `${linTag}[${e.family}] ${e.id} — ${ecuLabel(e)} (${e.protocol.toUpperCase()} · ${e.tx_id}/${e.rx_id})`;
      sel.appendChild(opt);
    }
  }

  function applyLang(newLang) {
    if (!I18N[newLang]) return;
    lang = newLang;
    localStorage.setItem("psa_lang", lang);
    document.documentElement.lang = lang;
    document.querySelectorAll(".lang-btn").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
    document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
    renderMaintenanceCards();
    renderHumanCategories($("humanSearch").value);
    renderExpertSelect($("expertSearch").value);
    if (currentMeta) $("wsEcuTitle").textContent = ecuLabel(currentMeta);
    updateStatusBadge();
  }

  /* ==================== 11. EVENTOS ==================== */
  document.querySelectorAll(".lang-btn").forEach(btn => { btn.onclick = () => applyLang(btn.dataset.lang); });
  document.querySelectorAll(".nav-item").forEach(btn => { btn.onclick = () => switchView(btn.dataset.view); });

  $("btnDetectCar").onclick = detectVehicle;
  if ($("btnCheckObd")) $("btnCheckObd").onclick = () => checkObdBasics(false);
  $("qaQuickScan").onclick = runQuickScan;
  $("qaEcoExit").onclick = startEcoWizard;
  $("qaGoMaint").onclick = () => switchView("maintenance");
  $("qaGoEcus").onclick = () => switchView("ecus");
  $("btnCloseScan").onclick = () => { $("quickScanPanel").style.display = "none"; };

  $("humanSearch").oninput = (e) => renderHumanCategories(e.target.value);
  $("expertSearch").oninput = (e) => renderExpertSelect(e.target.value);
  $("zoneFilter").oninput = renderZones;

  $("btnBackToEcus").onclick = () => {
    $("ecuWorkspace").style.display = "none";
    $("ecuBrowser").style.display = "block";
  };

  document.querySelectorAll(".subnav-btn").forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll(".subnav-btn").forEach(x => x.classList.remove("active"));
      document.querySelectorAll(".ws-panel").forEach(x => x.classList.remove("active"));
      btn.classList.add("active");
      $("ws-tab-" + btn.dataset.wsTab).classList.add("active");
    };
  });

  $("btnWsConnect").onclick = async () => {
    if (!currentMeta) return;
    showGlobalMsg(`${t("connecting")} ${ecuLabel(currentMeta)}...`, "info");
    try {
      const r = await api("/api/connect", {
        tx_id: currentMeta.tx_id, rx_id: currentMeta.rx_id, lin_id: currentMeta.lin_id || "",
        protocol: currentMeta.protocol, ecu_id: currentMeta.id, obd_pins: $("obdPinsSelect").value || "auto",
      });
      if (r.obd_pins) activeObdPins = r.obd_pins;
      if (!r.ok) { showGlobalMsg(translateError(r.error || t("connectFailed")), "err"); setWsConnectedUI(false); return; }
      const preserveLoadedBackup = currentEcu && Object.keys(zoneValues).length > 0;
      setWsConnectedUI(true);
      if (!preserveLoadedBackup) {
        await loadCurrentEcuJson();
      } else {
        updateChangedCount();
      }
    } catch (e) {
      showGlobalMsg(`${t("connectFailed")}: ${e.message}`, "err");
    }
  };

  $("btnWsDisconnect").onclick = async () => {
    await api("/api/disconnect", {});
    setWsConnectedUI(false);
    showGlobalMsg(t("disconnected") + ".", "info");
  };

  $("btnWsReadAll").onclick = readAllZones;
  $("btnWsBackup").onclick = () => {
    try { downloadBackup(); } catch (e) { showGlobalMsg(t("backupFailed", { e: e.message }), "err"); }
  };
  if ($("btnWsBackupCsv")) $("btnWsBackupCsv").onclick = downloadBackupCsv;
  $("btnWsReviewWrite").onclick = openSafeWriteWizard;

  $("btnWsReboot").onclick = async () => {
    if (!currentMeta || !connected) return;
    if (!confirm(t("confirmReboot"))) return;
    showGlobalMsg(t("rebooting"), "info");
    const r = await api("/api/reboot", { ecu_id: currentMeta.id });
    showGlobalMsg(r.ok ? t("rebootDone") : translateError(r.error), r.ok ? "ok" : "err");
  };

  $("btnReadDtc").onclick = async () => {
    const out = $("dtcOutput");
    out.innerHTML = `<p class="muted">${t("readingDtcs")}</p>`;
    const r = await api("/api/read_dtc", {});
    if (!r.ok) { out.innerHTML = `<p class="msg-banner err">${translateError(r.error)}</p>`; return; }
    const list = parseDtcs(r.raw || "", currentMeta ? currentMeta.protocol : "uds");
    if (list.length === 0) { out.innerHTML = `<p class="msg-banner ok">${t("noDtcs")}</p>`; return; }
    out.innerHTML = list.map(d => `
      <div class="dtc-item">
        <b>${d.code}</b> <span class="muted">(${t("dtcStatus")}: ${d.status})</span><br/>
        <span>${d.desc}</span>
      </div>
    `).join("") + `<p class="muted" style="font-size:11px;">Raw: ${r.raw}</p>`;
  };

  $("btnClearDtc").onclick = async () => {
    if (!confirm(t("confirmClearDtc"))) return;
    const r = await api("/api/clear_dtc", {});
    showGlobalMsg(r.ok ? t("dtcsCleared") : translateError(r.error), r.ok ? "ok" : "err");
  };

  $("btnExpertOpen").onclick = () => {
    const meta = catalog.find(x => x.path === $("expertSelect").value);
    if (meta) openEcuWorkspace(meta);
  };

  $("backupFileInput").onchange = async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      const txt = await file.text();
      let meta = null;
      let zonesObj = null;

      if (file.name.toLowerCase().endsWith(".csv") || (!txt.trim().startsWith("{") && txt.includes(";"))) {
        zonesObj = parsePyPsaDiagCsv(txt);
        meta = currentMeta || catalog.find(x => x.path === $("expertSelect").value);
        if (!meta) { showGlobalMsg(t("csvNeedEcu"), "err"); e.target.value = ""; return; }
        if (Object.keys(zonesObj).length === 0) { showGlobalMsg(t("backupInvalid"), "err"); e.target.value = ""; return; }
      } else {
        const parsed = JSON.parse(txt);
        meta = catalog.find(x => x.id === parsed.ecu);
        zonesObj = parsed.zones;
      }

      if (!meta || !zonesObj) { showGlobalMsg(t("backupInvalid"), "err"); e.target.value = ""; return; }
      const sameEcuLive = currentMeta && currentMeta.id === meta.id && currentEcu && connected;
      if (!sameEcuLive) {
        openEcuWorkspace(meta);
        await loadCurrentEcuJson();
      } else {
        switchView("ecus");
      }
      if (!isEcuWritable(meta)) {
        showGlobalMsg(meta.coding === false ? t("ecuNoCoding") : t("ecuUnknownKey"), "err");
        e.target.value = "";
        return;
      }
      let count = 0;
      for (const [z, hex] of Object.entries(zonesObj)) {
        const zDef = currentEcu && currentEcu.zones && currentEcu.zones[z];
        if (!zDef || zDef.read_only || !isValidHexZone(z)) continue;
        const cleanHex = String(hex || "").trim().toUpperCase();
        if (!cleanHex || !/^[0-9A-F]+$/.test(cleanHex) || (cleanHex.length % 2) !== 0) continue;
        const prevOrig = (sameEcuLive && zoneValues[z]) ? zoneValues[z].origHex : "";
        zoneValues[z] = { origHex: prevOrig, curHex: cleanHex };
        if (cleanHex !== prevOrig) count++;
      }
      renderZones();
      updateChangedCount();
      showGlobalMsg(t("backupLoaded", { n: count }), "ok");
    } catch (_) {
      showGlobalMsg(t("backupInvalid"), "err");
    }
    e.target.value = "";
  };

  $("btnRawSend").onclick = async () => {
    const tx = $("rawTx").value.trim();
    const rx = $("rawRx").value.trim();
    const lin = $("rawLin") ? $("rawLin").value.trim() : "";
    const hex = $("rawHex").value.trim();
    const log = $("rawLog");
    log.textContent += `> [${tx}${lin ? " L" + lin : ""}] ${hex}\n`;
    const r = await api("/api/raw", { tx_id: tx, rx_id: rx, lin_id: lin, hex, obd_pins: $("obdPinsSelect").value || "auto" });
    log.textContent += r.ok ? `< [${rx}] ${r.raw}\n` : `! ERROR: ${translateError(r.error)}\n`;
    log.scrollTop = log.scrollHeight;
  };

  if ($("btnOtaUpload")) {
    $("btnOtaUpload").onclick = () => {
      const file = $("otaFileInput") && $("otaFileInput").files && $("otaFileInput").files[0];
      if (!file) { showGlobalMsg(t("otaPickFile"), "err"); return; }
      if (!confirm(t("otaConfirm"))) return;
      const btn = $("btnOtaUpload");
      const wrap = $("otaProgressWrap");
      const fill = $("otaProgressFill");
      const stTxt = $("otaStatusText");
      btn.disabled = true;
      wrap.style.display = "block";
      fill.style.width = "0%";
      stTxt.textContent = t("otaUploading");

      const xhr = new XMLHttpRequest();
      xhr.open("POST", "/api/ota", true);
      xhr.setRequestHeader("Content-Type", "application/octet-stream");
      xhr.upload.onprogress = (ev) => {
        if (ev.lengthComputable) {
          const pct = Math.round((ev.loaded / ev.total) * 100);
          fill.style.width = pct + "%";
          stTxt.textContent = `${t("otaUploading")} ${pct}%`;
        }
      };
      xhr.onload = () => {
        btn.disabled = false;
        try {
          const resp = JSON.parse(xhr.responseText || "{}");
          if (xhr.status === 200 && resp.ok) {
            fill.style.width = "100%";
            stTxt.textContent = resp.message || t("otaDone");
            showGlobalMsg(resp.message || t("otaDone"), "ok");
          } else {
            stTxt.textContent = resp.error || `HTTP ${xhr.status}`;
            showGlobalMsg(resp.error || `HTTP ${xhr.status}`, "err");
          }
        } catch (_) {
          showGlobalMsg(`HTTP ${xhr.status}`, "err");
        }
      };
      xhr.onerror = () => {
        btn.disabled = false;
        stTxt.textContent = "Error de red durante OTA";
        showGlobalMsg("Error de red durante OTA", "err");
      };
      xhr.send(file);
    };
  }

  /* ==================== 12. ARRANQUE ==================== */
  applyLang(lang);
  (async () => {
    try {
      try {
        const st = await api("/api/status");
        if ($("fwVersionBadge") && st.fw_version) {
          $("fwVersionBadge").textContent = `LionCode ${st.fw_version}${st.ssid ? " · " + st.ssid : ""}`;
        }
      } catch (_) {}
      try { dtcFailureTypes = await api("/d/DTCFailureType.gz"); } catch (_) {}
      try { ecuSuppliers = await api("/d/ECU_SUPPLIERS.gz"); } catch (_) {}
      try { ecuFamilies = await api("/d/ECU_FAMILIES.gz"); } catch (_) {}
      try { toolTypes = await api("/d/ToolType.gz"); } catch (_) {}
      const data = await api("/api/catalog");
      catalog = data.ecus || [];
      renderHumanCategories("");
      renderExpertSelect("");
    } catch (e) {
      showGlobalMsg(`Error: ${e.message}`, "err");
    }
  })();
})();
