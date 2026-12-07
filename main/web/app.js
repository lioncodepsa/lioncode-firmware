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
      detecting: "Detectando vehículo...",
      carDetected: "Vehículo detectado",
      carDetectFallback: "No se detectó BSI2010 (posible AEE2004 o contacto apagado). Puedes usar Mantenimiento o Centralitas manualmente.",
      qaScanTitle: "Escaneo rápido de fallos",
      qaScanSub: "Comprueba automáticamente las centralitas principales del coche.",
      qaEcoTitle: "Salir de Modo Eco",
      qaEcoSub: "Desactiva el ahorro de energía en BSI2010 sin perder la sesión.",
      qaMaintTitle: "Mantenimiento guiado",
      qaMaintSub: "Batería 12 V, SCR / AdBlue, Stop & Start y emparejar radio.",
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
      obdPins: "Pines OBD (Hardware v3)",
      pinsAuto: "Auto (3/8 ↔ 6/14)",
      openInWorkspace: "Abrir esta centralita",
      restoreBackup: "Cargar Backup JSON",
      linNote: "Nota: Las 3 unidades marcadas como [LIN] (EMF_DGT_UDS_GP, BECB_GEN4, VCI) requieren direccionamiento LIN y no responden por CAN directo.",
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
      downloadBackupFirst: "1. Descargar Backup JSON (recomendado)",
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
      mRadioTitle: "Quitar pitido radio de desguace (RD4 / RD45)",
      mRadioDesc: "Empareja el VIN de tu coche en una radio RD4 o RD45 de sustitución para eliminar el pitido antirrobo.",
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
      detecting: "Detecting vehicle...",
      carDetected: "Vehicle detected",
      carDetectFallback: "BSI2010 did not respond (possibly AEE2004 or ignition OFF). You can still use Maintenance or Modules.",
      qaScanTitle: "Quick Fault Scan",
      qaScanSub: "Automatically checks the vehicle's main control units.",
      qaEcoTitle: "Exit Eco Mode",
      qaEcoSub: "Exits energy economy mode on BSI2010 without losing your session.",
      qaMaintTitle: "Guided Maintenance",
      qaMaintSub: "12 V battery, SCR / AdBlue, Stop & Start, and radio VIN pairing.",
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
      obdPins: "OBD Pins (Hardware v3)",
      pinsAuto: "Auto (3/8 ↔ 6/14)",
      openInWorkspace: "Open this module",
      restoreBackup: "Load Backup JSON",
      linNote: "Note: The 3 modules tagged [LIN] (EMF_DGT_UDS_GP, BECB_GEN4, VCI) require LIN addressing and do not reply over direct CAN.",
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
      downloadBackupFirst: "1. Download JSON Backup (recommended)",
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
      mRadioTitle: "Pair Used Radio VIN (RD4 / RD45)",
      mRadioDesc: "Writes your car's VIN into a replacement RD4 / RD45 head unit to remove the anti-theft beep.",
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
      detecting: "Détection en cours...",
      carDetected: "Véhicule détecté",
      carDetectFallback: "BSI2010 non détecté (AEE2004 ou contact coupé). Vous pouvez utiliser Entretien ou Calculateurs.",
      qaScanTitle: "Scan rapide des défauts",
      qaScanSub: "Vérifie automatiquement les calculateurs principaux du véhicule.",
      qaEcoTitle: "Sortir du mode Éco",
      qaEcoSub: "Quitte le mode économie d'énergie sur BSI2010.",
      qaMaintTitle: "Entretien guidé",
      qaMaintSub: "Batterie 12 V, SCR / AdBlue, Stop & Start et appairage autoradio.",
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
      downloadBackup: "Sauvegarde JSON",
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
      obdPins: "Broches OBD (Hardware v3)",
      pinsAuto: "Auto (3/8 ↔ 6/14)",
      openInWorkspace: "Ouvrir ce calculateur",
      restoreBackup: "Charger sauvegarde JSON",
      linNote: "Note : Les 3 modules [LIN] (EMF_DGT_UDS_GP, BECB_GEN4, VCI) nécessitent un adressage LIN.",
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
      downloadBackupFirst: "1. Télécharger la sauvegarde JSON",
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
      mRadioTitle: "Supprimer bip autoradio (RD4 / RD45)",
      mRadioDesc: "Inscrit votre VIN dans un autoradio RD4 / RD45 d'occasion pour couper le bip antivol.",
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
      detecting: "Erkenne Fahrzeug...",
      carDetected: "Fahrzeug erkannt",
      carDetectFallback: "BSI2010 antwortet nicht (ggf. AEE2004 oder Zündung AUS). Wartung und Steuergeräte bleiben nutzbar.",
      qaScanTitle: "Schnell-Fehlerscan",
      qaScanSub: "Prüft automatisch die wichtigsten Steuergeräte des Fahrzeugs.",
      qaEcoTitle: "Eco-Modus beenden",
      qaEcoSub: "Beendet den Energiesparmodus im BSI2010.",
      qaMaintTitle: "Geführte Wartung",
      qaMaintSub: "12-V-Batterie, SCR / AdBlue, Stop & Start und Radio-VIN.",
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
      obdPins: "OBD-Pins (Hardware v3)",
      pinsAuto: "Auto (3/8 ↔ 6/14)",
      openInWorkspace: "Steuergerät öffnen",
      restoreBackup: "Backup JSON laden",
      linNote: "Hinweis: Die 3 [LIN]-Module (EMF_DGT_UDS_GP, BECB_GEN4, VCI) erfordern LIN-Adressierung.",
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
      downloadBackupFirst: "1. JSON-Backup herunterladen",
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
      mRadioTitle: "Radio-Piepton entfernen (RD4 / RD45)",
      mRadioDesc: "Programmiert Ihre FIN in ein gebrauchtes RD4/RD45-Radio.",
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

  /* ==================== 5. INICIO: DETECTAR COCHE Y ESCANEO RÁPIDO ==================== */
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
        showGlobalMsg(t("carDetectFallback"), "info");
        return;
      }
      const zr = await api("/api/read_zone", { zone: "F190" });
      await api("/api/disconnect", {});
      connected = false;

      const vinRaw = zr.ok ? hexToAscii(zr.data || "") : "";
      const info = decodeVinInfo(vinRaw);
      detectedCar = info || { vin: vinRaw || "—", brand: "PSA / Stellantis", model: "BSI2010", year: "", arch: activeObdPins === "6_14" ? "NEA2020" : "AEE2010" };

      $("carTitle").textContent = `${detectedCar.brand} ${detectedCar.model}${detectedCar.year ? " (" + detectedCar.year + ")" : ""}`;
      $("carSubtitle").textContent = `${t("carDetected")} · ${activeObdPins === "6_14" ? "NEA2020 (6/14)" : "AEE2010 (3/8)"}`;
      const chips = $("carInfoChips");
      chips.style.display = "flex";
      chips.innerHTML = `
        <span class="chip"><b>VIN:</b> ${detectedCar.vin}</span>
        <span class="chip"><b>Bus:</b> ${formatPins(activeObdPins) || "Auto"}</span>
        <span class="chip"><b>Arq.:</b> ${detectedCar.arch}</span>
      `;
      updateStatusBadge();
      showGlobalMsg(`${t("carDetected")}: ${detectedCar.brand} ${detectedCar.model} (${detectedCar.vin})`, "ok");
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

    const targets = ["BSI2010", "INJ_UDS", "ESP90", "NAC", "IVI", "DAE_UDS", "AAS_UDS_G6"]
      .map(id => catalog.find(e => e.id === id))
      .filter(Boolean);

    for (let i = 0; i < targets.length; i++) {
      const m = targets[i];
      prog.textContent = `${t("scanningModule")} ${i + 1}/${targets.length}: ${ecuLabel(m)}...`;
      let statusClass = "ok";
      let badgeHtml = "";
      let detailsHtml = "";

      try {
        const cr = await api("/api/connect", {
          tx_id: m.tx_id, rx_id: m.rx_id, protocol: m.protocol, ecu_id: m.id,
          obd_pins: $("obdPinsSelect").value || "auto",
        });
        if (!cr.ok) {
          badgeHtml = `<span class="q-badge">${t("noReplyBadge")}</span>`;
        } else {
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
      { id: "eco",   badge: "BSI2010",   bcls: "green",  title: t("mEcoTitle"),   desc: t("mEcoDesc"),   steps: "2 pasos", fn: startEcoWizard },
      { id: "bat",   badge: "12 V",      bcls: "amber",  title: t("mBatTitle"),   desc: t("mBatDesc"),   steps: "3 pasos", fn: startBatteryWizard },
      { id: "scr",   badge: "AdBlue",    bcls: "amber",  title: t("mScrTitle"),   desc: t("mScrDesc"),   steps: "5 pasos", fn: startScrWizard },
      { id: "ss",    badge: "S&S",       bcls: "blue",   title: t("mSsTitle"),    desc: t("mSsDesc"),    steps: "3 pasos", fn: startStopStartWizard },
      { id: "radio", badge: "RD4/RD45",  bcls: "purple", title: t("mRadioTitle"), desc: t("mRadioDesc"), steps: "4 pasos", fn: startRadioVinWizard },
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

  // Asistente 1: Salir de Modo Eco
  function startEcoWizard() {
    openWizard({
      title: t("mEcoTitle"), step: 1, total: 2,
      bodyHtml: `<p>${t("mEcoDesc")}</p><div class="warn-box">${t("doNotTurnOff")}</div>`,
      buttons: [
        { label: t("cancel"), onClick: closeWizard },
        {
          label: t("execute"), cls: "primary",
          onClick: async () => {
            openWizard({
              title: t("mEcoTitle"), step: 2, total: 2, locked: true,
              bodyHtml: `<div class="step-log"><div class="step-line run">⏳ BSI2010 (752/652) · 31 01 DF0A 3C...</div></div>`,
            });
            try {
              const r = await api("/api/routine", { routine: "eco_exit", obd_pins: $("obdPinsSelect").value || "auto" });
              if (r.obd_pins) activeObdPins = r.obd_pins;
              openWizard({
                title: t("mEcoTitle"), step: 2, total: 2,
                bodyHtml: `<div class="step-log"><div class="step-line ${r.ok ? "ok" : "err"}">${r.ok ? "✓" : "✕"} ${r.ok ? r.message : translateError(r.error)}</div></div>`,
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
      `,
      buttons: [
        { label: t("cancel"), onClick: closeWizard },
        { label: t("execute"), cls: "primary", id: "wizBatGo", disabled: true, onClick: runBatStep2 },
      ],
    });
    const chks = Array.from(document.querySelectorAll(".wiz-chk"));
    chks.forEach(c => c.onchange = () => { $("wizBatGo").disabled = !chks.every(x => x.checked); });

    async function runBatStep2() {
      openWizard({
        title: t("mBatTitle"), step: 2, total: 3, locked: true,
        bodyHtml: `<div class="warn-box">${t("doNotTurnOff")}</div><div class="step-log"><div class="step-line run">⏳ Motor (6A8/688) · 31 01 DF20...</div></div>`,
      });
      const r = await api("/api/routine", { routine: "battery", obd_pins: $("obdPinsSelect").value || "auto" });
      openWizard({
        title: t("mBatTitle"), step: 3, total: 3,
        bodyHtml: `
          <div class="step-log"><div class="step-line ${r.ok ? "ok" : "err"}">${r.ok ? "✓" : "✕"} ${r.ok ? r.message : translateError(r.error)}</div></div>
          ${r.ok ? `<p class="muted">Quita el contacto durante 1 minuto y vuelve a dar contacto para completar el ciclo de registro.</p>` : ""}
        `,
        buttons: [{ label: t("finish"), cls: "primary", onClick: closeWizard }],
      });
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
      openWizard({
        title: t("mScrTitle"), step: 3, total: 5, locked: true,
        bodyHtml: `
          <div class="warn-box">${t("doNotTurnOff")}</div>
          <div class="step-log">
            <div class="step-line run">⏳ Ejecutando rutina ${selectedRoutine.toUpperCase()} en centralita motor (6A8/688)...</div>
          </div>
        `,
      });
      try {
        const r = await api("/api/routine", { routine: selectedRoutine, obd_pins: $("obdPinsSelect").value || "auto" });
        if (!r.ok) {
          openWizard({
            title: t("mScrTitle"), step: 3, total: 5,
            bodyHtml: `<div class="step-log"><div class="step-line err">✕ ${translateError(r.error)}</div></div>`,
            buttons: [
              { label: t("back"), onClick: step2 },
              { label: t("close"), onClick: closeWizard },
            ],
          });
          return;
        }
        step4(r.message);
      } catch (e) {
        openWizard({
          title: t("mScrTitle"), step: 3, total: 5,
          bodyHtml: `<div class="step-log"><div class="step-line err">✕ ${e.message}</div></div>`,
          buttons: [{ label: t("close"), onClick: closeWizard }],
        });
      }
    }

    function step4(okMsg) {
      openWizard({
        title: t("mScrTitle"), step: 4, total: 5,
        bodyHtml: `
          <div class="step-log">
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
      `,
      buttons: [
        { label: t("cancel"), onClick: closeWizard },
        {
          label: t("execute"), cls: "primary",
          onClick: async () => {
            const mode = document.querySelector('input[name="ssMode"]:checked').value;
            openWizard({
              title: t("mSsTitle"), step: 2, total: 3, locked: true,
              bodyHtml: `<div class="warn-box">${t("doNotTurnOff")}</div><div class="step-log"><div class="step-line run">⏳ Motor (6A8/688) · ${mode}...</div></div>`,
            });
            const r = await api("/api/routine", { routine: mode, obd_pins: $("obdPinsSelect").value || "auto" });
            openWizard({
              title: t("mSsTitle"), step: 3, total: 3,
              bodyHtml: `<div class="step-log"><div class="step-line ${r.ok ? "ok" : "err"}">${r.ok ? "✓" : "✕"} ${r.ok ? r.message : translateError(r.error)}</div></div>`,
              buttons: [{ label: t("finish"), cls: "primary", onClick: closeWizard }],
            });
          }
        },
      ],
    });
  }

  // Asistente 5: Quitar pitido radio RD4 / RD45 (4 pasos secuenciales)
  function startRadioVinWizard() {
    let radioModel = "RD45";
    let currentRadioVin = "";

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
      currentRadioVin = zr.ok ? hexToAscii(zr.data || "") : "";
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
        bodyHtml: `<div class="step-log"><div class="step-line ${wr.ok ? "ok" : "err"}">${wr.ok ? "✓ VIN grabado y verificado. El pitido antirrobo desaparecerá." : "✕ " + translateError(wr.error)}</div></div>`,
        buttons: [{ label: t("finish"), cls: "primary", onClick: closeWizard }],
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
      if (LIN_ECUS.has(e.id)) continue; // Ocultar LIN en modo guiado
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
    $("wsEcuSub").textContent = `${meta.id} · ${meta.protocol.toUpperCase()} · TX 0x${meta.tx_id} / RX 0x${meta.rx_id}`;
    $("rawTx").value = meta.tx_id || "";
    $("rawRx").value = meta.rx_id || "";

    // Mostrar selector de variante SOLO si hay múltiples claves Seed-Key (si hay 0 o 1, es 100% automático e invisible)
    const vWrap = $("wsVariantWrap");
    const vSel = $("wsKeySelect");
    vSel.innerHTML = "";
    if (meta.keys && typeof meta.keys === "object") {
      const entries = Object.entries(meta.keys);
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
    let n = 0;
    for (const z of Object.keys(zoneValues)) {
      if (zoneValues[z].curHex !== zoneValues[z].origHex) n++;
    }
    $("changedCount").textContent = String(n);
    $("btnWsReviewWrite").disabled = !connected || n === 0;
    $("btnWsBackup").disabled = Object.keys(zoneValues).length === 0;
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
    showGlobalMsg(t("ecuReady", { n: Object.keys(currentEcu.zones || {}).length }), "ok");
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
      const isMod = zv && zv.curHex !== zv.origHex;
      const isRO = !!zDef.read_only;

      const card = document.createElement("div");
      card.className = "zone-card" + (isMod ? " modified" : "");

      const head = document.createElement("div");
      head.className = "zone-head";
      head.innerHTML = `<div><span class="zone-code">${zCode}</span> <b>${zName}</b> ${isRO ? `<span class="muted">(${t("readOnly")})</span>` : ""}</div>`;
      const btnR = document.createElement("button");
      btnR.className = "btn sm";
      btnR.textContent = t("readBtn");
      btnR.disabled = !connected;
      btnR.onclick = () => readSingleZone(zCode);
      head.appendChild(btnR);
      card.appendChild(head);

      const syncZoneHex = (newHex, rootInp) => {
        if (!zoneValues[zCode]) return;
        zoneValues[zCode].curHex = newHex.toUpperCase();
        if (rootInp) rootInp.value = zoneValues[zCode].curHex;
        card.classList.toggle("modified", zoneValues[zCode].curHex !== zoneValues[zCode].origHex);
        updateChangedCount();
      };

      /* 1. Zona directa CHECKBOX (EcuZoneCheckBox sin mask: 01=Checked, 00=Unchecked) */
      if (zDef.form_type === "checkbox" && !("mask" in zDef)) {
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
        chk.checked = curHex === "01";
        chk.disabled = isRO || !zv;
        const valTag = document.createElement("span");
        valTag.className = "zone-code";
        valTag.textContent = curHex || "--";
        chk.onchange = () => {
          const next = chk.checked ? "01" : "00";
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

      /* 2. Zona directa COMBOBOX (EcuZoneComboBox sin mask: params con value hex o mask bin) */
      if (zDef.form_type === "combobox" && Array.isArray(zDef.params)) {
        const prow = document.createElement("div");
        prow.className = "param-row";
        const sel = document.createElement("select");
        sel.style.flex = "1 1 100%";
        sel.style.maxWidth = "100%";
        sel.disabled = isRO || !zv;
        const hexLen = Math.max(2, curHex.length || 2);
        const curBig = curHex ? BigInt("0x" + curHex) : null;
        let matched = false;
        for (const opt of zDef.params) {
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
          inp.value = curHex ? (ecuSuppliers[curHex] || curHex) : "";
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
            const activeHigh = p.available_logic === "active_high";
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

          /* 4b. Subparámetro COMBOBOX (EcuZoneComboBox multibyte + mask bin / value hex) */
          if (p.form_type === "combobox" && Array.isArray(p.params) && p.mask) {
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
            for (const opt of p.params) {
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
    const codes = Object.keys(currentEcu.zones);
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

  function downloadBackup() {
    const payload = {
      ecu: currentMeta ? currentMeta.id : "unknown",
      protocol: currentMeta ? currentMeta.protocol : "",
      vin: detectedCar ? detectedCar.vin : "",
      timestamp: new Date().toISOString(),
      zones: Object.fromEntries(Object.entries(zoneValues).map(([k, v]) => [k, v.origHex])),
    };
    try { localStorage.setItem("lioncode_last_backup_" + payload.ecu, JSON.stringify(payload)); } catch (_) {}
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `backup_${payload.ecu}_${Date.now()}.json`;
    a.click();
  }

  /* ==================== 8. ASISTENTE DE TELECODIFICADO SEGURO (ANTES → DESPUÉS) ==================== */
  function openSafeWriteWizard() {
    const changed = Object.entries(zoneValues).filter(([, v]) => v.curHex !== v.origHex);
    if (changed.length === 0) return;

    const rowsHtml = changed.map(([zCode, val]) => {
      const zDef = (currentEcu && currentEcu.zones && currentEcu.zones[zCode]) || {};
      const name = zDef.name || zCode;
      const oldDisp = zDef.type === "string_ascii" ? hexToAscii(val.origHex) : val.origHex;
      const newDisp = zDef.type === "string_ascii" ? hexToAscii(val.curHex) : val.curHex;
      return `<tr><td><b>${zCode}</b><br><span class="muted">${name}</span></td><td class="diff-old">${oldDisp}</td><td class="diff-new">${newDisp}</td></tr>`;
    }).join("");

    openWizard({
      title: `${t("reviewSave")} · ${ecuLabel(currentMeta)}`,
      step: 1, total: 3,
      bodyHtml: `
        <table class="diff-table">
          <thead><tr><th>${t("zoneCol")}</th><th>${t("beforeCol")}</th><th>${t("afterCol")}</th></tr></thead>
          <tbody>${rowsHtml}</tbody>
        </table>
        <div id="bkHint" class="warn-box">Descarga una copia de seguridad antes de escribir en la centralita.</div>
      `,
      buttons: [
        { label: t("cancel"), onClick: closeWizard },
        {
          label: t("downloadBackupFirst"), cls: "accent",
          onClick: () => {
            downloadBackup();
            if ($("bkHint")) { $("bkHint").textContent = "✓ " + t("backupSavedAuto"); $("bkHint").style.borderColor = "#059669"; }
          }
        },
        { label: t("confirmWriteNow"), cls: "danger", onClick: () => runWriteBatch(changed) },
      ],
    });
  }

  async function runWriteBatch(changed) {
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
        tx_id: currentMeta.tx_id, rx_id: currentMeta.rx_id, protocol: currentMeta.protocol,
        ecu_id: currentMeta.id, obd_pins: $("obdPinsSelect").value || "auto",
      });
      if (r.obd_pins) activeObdPins = r.obd_pins;
      if (!r.ok) { showGlobalMsg(translateError(r.error || t("connectFailed")), "err"); setWsConnectedUI(false); return; }
      setWsConnectedUI(true);
      await loadCurrentEcuJson();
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
  $("btnWsBackup").onclick = downloadBackup;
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
      const parsed = JSON.parse(await file.text());
      const meta = catalog.find(x => x.id === parsed.ecu);
      if (!meta || !parsed.zones) { showGlobalMsg(t("backupInvalid"), "err"); return; }
      openEcuWorkspace(meta);
      await loadCurrentEcuJson();
      let count = 0;
      for (const [z, hex] of Object.entries(parsed.zones)) {
        zoneValues[z] = { origHex: "", curHex: String(hex).toUpperCase() };
        count++;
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
    const hex = $("rawHex").value.trim();
    const log = $("rawLog");
    log.textContent += `> [${tx}] ${hex}\n`;
    const r = await api("/api/raw", { tx_id: tx, rx_id: rx, hex, obd_pins: $("obdPinsSelect").value || "auto" });
    log.textContent += r.ok ? `< [${rx}] ${r.raw}\n` : `! ERROR: ${translateError(r.error)}\n`;
    log.scrollTop = log.scrollHeight;
  };

  /* ==================== 12. ARRANQUE ==================== */
  applyLang(lang);
  (async () => {
    try {
      try { dtcFailureTypes = await api("/d/DTCFailureType.gz"); } catch (_) {}
      try { ecuSuppliers = await api("/d/ECU_SUPPLIERS.gz"); } catch (_) {}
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
