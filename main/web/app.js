(() => {
  const $ = (id) => document.getElementById(id);

  const I18N = {
    es: {
      subtitle: "ESP32-C3 Standalone · UDS / KWP_HAB / KWP_IS (53 ECUs)",
      disconnected: "Desconectado",
      connected: "Conectado",
      searchEcu: "Buscar ECU / Familia",
      searchEcuPh: "Ej. BSI2010, DAE, NAC, IVI, CIROCCO, INJ...",
      ecuLabel: "Centralita (ECU)",
      seedKey: "Clave Seed-Key",
      connect: "Conectar ECU",
      disconnect: "Desconectar",
      readZones: "Leer Zonas",
      downloadBackup: "Descargar Backup",
      writeChanges: "Escribir Cambios",
      tabZones: "Zonas / Telecodificación",
      tabDtcs: "Fallos (DTC)",
      tabRaw: "Consola Raw ISO-TP",
      zoneFilterPh: "Filtrar zona por nombre o código (ej. F190, 2101, VIN)...",
      zonesHint: "Selecciona una ECU y pulsa Conectar ECU → Leer Zonas.",
      readDtcs: "Leer DTCs",
      clearDtcs: "Borrar DTCs",
      dtcHint: "Conecta una ECU para leer o borrar códigos de fallo.",
      rawTx: "TX ID (hex)",
      rawRx: "RX ID (hex)",
      rawHex: "Trama ISO-TP (hex)",
      rawHexPh: "Ej. 22 F1 90",
      send: "Enviar",
      protocol: "Protocolo",
      obdPins: "Pines OBD",
      coding: "Codificación",
      yes: "Sí",
      readOnly: "Solo lectura",
      all: "Todas",
      noZones: "Sin zonas definidas.",
      readBtn: "Leer",
      notRead: "Sin leer",
      notReadHex: "Sin leer (hex)",
      currentVal: "Valor actual",
      loadingEcu: "Cargando definición de",
      ecuLoaded: "cargada",
      zonesWord: "zonas",
      readingZone: "Leyendo zona",
      zoneRead: "leída",
      readingProgress: "Leyendo",
      readDone: "Lectura finalizada",
      zonesRead: "zonas leídas",
      confirmWrite: "¿Seguro que quieres escribir {n} zona(s) en {ecu}? Haz backup antes.",
      writingZone: "Escribiendo zona",
      writeDone: "Escritura completada ({n} zona(s) guardadas).",
      connecting: "Conectando a",
      connectFailed: "No se pudo conectar",
      readingDtcs: "Leyendo DTCs...",
      noDtcs: "Sin fallos almacenados.",
      dtcNoDesc: "Descripción no disponible",
      dtcStatus: "Estado",
      confirmClearDtc: "¿Borrar todos los fallos (DTC) de esta ECU?",
      dtcsCleared: "Fallos borrados correctamente.",
      catalogReady: "Catálogo listo: {n} ECUs PSA disponibles.",
      catalogErr: "Error cargando catálogo",
      pinsUds: "3/8 (AEE2010) o 6/14 (NEA2020)",
      pinsKwp: "3/8 (AEE2004 KWP)",
    },
    en: {
      subtitle: "ESP32-C3 Standalone · UDS / KWP_HAB / KWP_IS (53 ECUs)",
      disconnected: "Disconnected",
      connected: "Connected",
      searchEcu: "Search ECU / Family",
      searchEcuPh: "e.g. BSI2010, DAE, NAC, IVI, CIROCCO, INJ...",
      ecuLabel: "Control Unit (ECU)",
      seedKey: "Seed-Key",
      connect: "Connect ECU",
      disconnect: "Disconnect",
      readZones: "Read Zones",
      downloadBackup: "Download Backup",
      writeChanges: "Write Changes",
      tabZones: "Zones / Telecoding",
      tabDtcs: "Faults (DTC)",
      tabRaw: "Raw ISO-TP Console",
      zoneFilterPh: "Filter zone by name or code (e.g. F190, 2101, VIN)...",
      zonesHint: "Select an ECU and click Connect ECU → Read Zones.",
      readDtcs: "Read DTCs",
      clearDtcs: "Clear DTCs",
      dtcHint: "Connect an ECU to read or clear fault codes.",
      rawTx: "TX ID (hex)",
      rawRx: "RX ID (hex)",
      rawHex: "ISO-TP Frame (hex)",
      rawHexPh: "e.g. 22 F1 90",
      send: "Send",
      protocol: "Protocol",
      obdPins: "OBD Pins",
      coding: "Coding",
      yes: "Yes",
      readOnly: "Read only",
      all: "All",
      noZones: "No zones defined.",
      readBtn: "Read",
      notRead: "Not read",
      notReadHex: "Not read (hex)",
      currentVal: "Current value",
      loadingEcu: "Loading definition for",
      ecuLoaded: "loaded",
      zonesWord: "zones",
      readingZone: "Reading zone",
      zoneRead: "read",
      readingProgress: "Reading",
      readDone: "Read complete",
      zonesRead: "zones read",
      confirmWrite: "Are you sure you want to write {n} zone(s) to {ecu}? Download a backup first.",
      writingZone: "Writing zone",
      writeDone: "Write complete ({n} zone(s) saved).",
      connecting: "Connecting to",
      connectFailed: "Connection failed",
      readingDtcs: "Reading DTCs...",
      noDtcs: "No fault codes stored.",
      dtcNoDesc: "Description not available",
      dtcStatus: "Status",
      confirmClearDtc: "Clear all fault codes (DTC) from this ECU?",
      dtcsCleared: "Fault codes cleared successfully.",
      catalogReady: "Catalog ready: {n} PSA ECUs available.",
      catalogErr: "Error loading catalog",
      pinsUds: "3/8 (AEE2010) or 6/14 (NEA2020)",
      pinsKwp: "3/8 (AEE2004 KWP)",
    },
    fr: {
      subtitle: "ESP32-C3 Autonome · UDS / KWP_HAB / KWP_IS (53 calculateurs)",
      disconnected: "Déconnecté",
      connected: "Connecté",
      searchEcu: "Rechercher calculateur / Famille",
      searchEcuPh: "Ex. BSI2010, DAE, NAC, IVI, CIROCCO, INJ...",
      ecuLabel: "Calculateur (ECU)",
      seedKey: "Clé Seed-Key",
      connect: "Connecter ECU",
      disconnect: "Déconnecter",
      readZones: "Lire les zones",
      downloadBackup: "Télécharger sauvegarde",
      writeChanges: "Écrire modifications",
      tabZones: "Zones / Télécodage",
      tabDtcs: "Défauts (DTC)",
      tabRaw: "Console Raw ISO-TP",
      zoneFilterPh: "Filtrer par nom ou code (ex. F190, 2101, VIN)...",
      zonesHint: "Sélectionnez un calculateur puis cliquez sur Connecter ECU → Lire les zones.",
      readDtcs: "Lire les défauts",
      clearDtcs: "Effacer les défauts",
      dtcHint: "Connectez un calculateur pour lire ou effacer les défauts.",
      rawTx: "ID TX (hex)",
      rawRx: "ID RX (hex)",
      rawHex: "Trame ISO-TP (hex)",
      rawHexPh: "Ex. 22 F1 90",
      send: "Envoyer",
      protocol: "Protocole",
      obdPins: "Broches OBD",
      coding: "Télécodage",
      yes: "Oui",
      readOnly: "Lecture seule",
      all: "Toutes",
      noZones: "Aucune zone définie.",
      readBtn: "Lire",
      notRead: "Non lu",
      notReadHex: "Non lu (hex)",
      currentVal: "Valeur actuelle",
      loadingEcu: "Chargement de",
      ecuLoaded: "chargé",
      zonesWord: "zones",
      readingZone: "Lecture zone",
      zoneRead: "lue",
      readingProgress: "Lecture",
      readDone: "Lecture terminée",
      zonesRead: "zones lues",
      confirmWrite: "Confirmer l'écriture de {n} zone(s) dans {ecu} ? Faites une sauvegarde avant.",
      writingZone: "Écriture zone",
      writeDone: "Écriture terminée ({n} zone(s) enregistrée(s)).",
      connecting: "Connexion à",
      connectFailed: "Échec de connexion",
      readingDtcs: "Lecture des défauts...",
      noDtcs: "Aucun défaut enregistré.",
      dtcNoDesc: "Description indisponible",
      dtcStatus: "Statut",
      confirmClearDtc: "Effacer tous les défauts (DTC) de ce calculateur ?",
      dtcsCleared: "Défauts effacés avec succès.",
      catalogReady: "Catalogue prêt : {n} calculateurs PSA disponibles.",
      catalogErr: "Erreur de chargement du catalogue",
      pinsUds: "3/8 (AEE2010) ou 6/14 (NEA2020)",
      pinsKwp: "3/8 (AEE2004 KWP)",
    },
    de: {
      subtitle: "ESP32-C3 Standalone · UDS / KWP_HAB / KWP_IS (53 Steuergeräte)",
      disconnected: "Getrennt",
      connected: "Verbunden",
      searchEcu: "Steuergerät / Familie suchen",
      searchEcuPh: "z.B. BSI2010, DAE, NAC, IVI, CIROCCO, INJ...",
      ecuLabel: "Steuergerät (ECU)",
      seedKey: "Seed-Key",
      connect: "ECU verbinden",
      disconnect: "Trennen",
      readZones: "Zonen lesen",
      downloadBackup: "Backup herunterladen",
      writeChanges: "Änderungen schreiben",
      tabZones: "Zonen / Codierung",
      tabDtcs: "Fehlercodes (DTC)",
      tabRaw: "Raw ISO-TP Konsole",
      zoneFilterPh: "Zone nach Name oder Code filtern (z.B. F190, 2101, VIN)...",
      zonesHint: "Steuergerät auswählen und ECU verbinden → Zonen lesen klicken.",
      readDtcs: "DTCs lesen",
      clearDtcs: "DTCs löschen",
      dtcHint: "Steuergerät verbinden, um Fehlercodes zu lesen oder zu löschen.",
      rawTx: "TX ID (hex)",
      rawRx: "RX ID (hex)",
      rawHex: "ISO-TP Frame (hex)",
      rawHexPh: "z.B. 22 F1 90",
      send: "Senden",
      protocol: "Protokoll",
      obdPins: "OBD-Pins",
      coding: "Codierung",
      yes: "Ja",
      readOnly: "Nur Lesen",
      all: "Alle",
      noZones: "Keine Zonen definiert.",
      readBtn: "Lesen",
      notRead: "Nicht gelesen",
      notReadHex: "Nicht gelesen (hex)",
      currentVal: "Aktueller Wert",
      loadingEcu: "Lade Definition für",
      ecuLoaded: "geladen",
      zonesWord: "Zonen",
      readingZone: "Lese Zone",
      zoneRead: "gelesen",
      readingProgress: "Lese",
      readDone: "Auslesen abgeschlossen",
      zonesRead: "Zonen gelesen",
      confirmWrite: "Wirklich {n} Zone(n) in {ecu} schreiben? Vorher Backup sichern.",
      writingZone: "Schreibe Zone",
      writeDone: "Schreiben abgeschlossen ({n} Zone(n) gespeichert).",
      connecting: "Verbinde mit",
      connectFailed: "Verbindung fehlgeschlagen",
      readingDtcs: "Lese DTCs...",
      noDtcs: "Keine Fehlercodes gespeichert.",
      dtcNoDesc: "Keine Beschreibung verfügbar",
      dtcStatus: "Status",
      confirmClearDtc: "Alle Fehlercodes (DTC) dieses Steuergeräts löschen?",
      dtcsCleared: "Fehlercodes erfolgreich gelöscht.",
      catalogReady: "Katalog bereit: {n} PSA-Steuergeräte verfügbar.",
      catalogErr: "Fehler beim Laden des Katalogs",
      pinsUds: "3/8 (AEE2010) oder 6/14 (NEA2020)",
      pinsKwp: "3/8 (AEE2004 KWP)",
    },
  };

  let lang = localStorage.getItem("psa_lang") || "es";
  if (!I18N[lang]) lang = "es";

  function t(key, vars = {}) {
    let s = (I18N[lang] && I18N[lang][key]) || I18N.es[key] || key;
    for (const [k, v] of Object.entries(vars)) {
      s = s.replace(`{${k}}`, String(v));
    }
    return s;
  }

  function applyLang(newLang) {
    if (!I18N[newLang]) return;
    lang = newLang;
    localStorage.setItem("psa_lang", lang);
    document.documentElement.lang = lang;

    document.querySelectorAll(".lang-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.lang === lang);
    });
    document.querySelectorAll("[data-i18n]").forEach(el => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(el => {
      el.placeholder = t(el.dataset.i18nPh);
    });

    if (currentMeta) selectEcu(currentMeta);
    setConnectedUI(connected);
    if (currentEcu) {
      renderSubTabs();
      renderZones();
    }
  }

  let catalog = [];
  let currentMeta = null;
  let currentEcu = null;
  let dtcLookup = {};
  let connected = false;
  let activeSubTab = "all";

  // Estado de zonas leídas: { zoneHex: { origHex, curHex } }
  let zoneValues = {};

  function setMsg(text, type = "info") {
    const el = $("msgBox");
    el.textContent = text;
    el.className = "msg " + type;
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
      out += (c >= 32 && c <= 126) ? String.fromCharCode(c) : ".";
    }
    return out;
  }

  function asciiToHex(str) {
    return Array.from(str).map(c => c.charCodeAt(0).toString(16).padStart(2, "0").toUpperCase()).join("");
  }

  function parseMask(maskStr) {
    if (!maskStr) return 0xFF;
    if (/^[01]{8}$/.test(maskStr)) return parseInt(maskStr, 2);
    return parseInt(maskStr, 16) || 0xFF;
  }

  function updateChangedCount() {
    let n = 0;
    for (const z of Object.keys(zoneValues)) {
      if (zoneValues[z].curHex !== zoneValues[z].origHex) n++;
    }
    $("changedCount").textContent = String(n);
    $("btnWriteChanged").disabled = !connected || n === 0;
    $("btnBackup").disabled = Object.keys(zoneValues).length === 0;
  }

  function renderEcuSelect(filter = "") {
    const sel = $("ecuSelect");
    const q = filter.trim().toLowerCase();
    const filtered = catalog.filter(e =>
      !q ||
      e.family.toLowerCase().includes(q) ||
      e.id.toLowerCase().includes(q) ||
      (e.name || "").toLowerCase().includes(q)
    );
    sel.innerHTML = "";
    for (const e of filtered) {
      const opt = document.createElement("option");
      opt.value = e.path;
      opt.textContent = `[${e.family}] ${e.id} (${e.protocol.toUpperCase()} · ${e.tx_id}/${e.rx_id})`;
      sel.appendChild(opt);
    }
    if (filtered.length > 0) {
      selectEcu(filtered[0]);
    }
  }

  function selectEcu(meta) {
    currentMeta = meta;
    $("rawTx").value = meta.tx_id || "";
    $("rawRx").value = meta.rx_id || "";
    const pins = meta.protocol === "uds" ? t("pinsUds") : t("pinsKwp");
    $("ecuMeta").innerHTML = `
      <span><b>${t("protocol")}:</b> ${meta.protocol.toUpperCase()}</span>
      <span><b>TX/RX:</b> 0x${meta.tx_id} / 0x${meta.rx_id}</span>
      <span><b>${t("obdPins")}:</b> ${pins}</span>
      <span><b>${t("coding")}:</b> ${meta.coding ? t("yes") : t("readOnly")}</span>
    `;

    // Selector de clave Seed-Key
    const keyWrap = $("keyWrap");
    const keySel = $("keySelect");
    keySel.innerHTML = "";
    if (meta.keys && typeof meta.keys === "object") {
      keyWrap.style.display = "flex";
      for (const [label, val] of Object.entries(meta.keys)) {
        const o = document.createElement("option");
        o.value = val;
        o.textContent = `${label} (${val})`;
        keySel.appendChild(o);
      }
    } else if (typeof meta.keys === "string" && meta.keys.trim()) {
      keyWrap.style.display = "flex";
      const o = document.createElement("option");
      o.value = meta.keys.trim();
      o.textContent = meta.keys.trim();
      keySel.appendChild(o);
    } else {
      keyWrap.style.display = "none";
    }
  }

  async function loadCurrentEcuJson() {
    if (!currentMeta) return;
    setMsg(`${t("loadingEcu")} ${currentMeta.id}...`, "info");
    currentEcu = await api(currentMeta.path);
    zoneValues = {};
    dtcLookup = {};

    // Mezclar include_zone_object (IdentUDSECU / IdentKWPECU) si existe
    if (currentEcu.include_zone_object) {
      const incPath = "/d/" + currentEcu.include_zone_object.replace(/^\.?\/?data\//, "").replace(/\.json$/, ".gz");
      try {
        const inc = await api(incPath);
        currentEcu.zones = Object.assign({}, inc.zones || inc, currentEcu.zones || {});
      } catch (_) {}
    }

    // Cargar tabla de textos DTC si existe
    if (currentEcu.dtc_lookup) {
      const dtcPath = "/d/" + currentEcu.dtc_lookup.replace(/^\.?\/?data\//, "").replace(/\.json$/, ".gz");
      try {
        dtcLookup = await api(dtcPath);
      } catch (_) {}
    }

    renderSubTabs();
    renderZones();
    updateChangedCount();
    setMsg(`ECU ${currentMeta.id} ${t("ecuLoaded")} (${Object.keys(currentEcu.zones || {}).length} ${t("zonesWord")}).`, "ok");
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
    if (Array.isArray(zoneDef.params)) return zoneDef.params;
    const out = [];
    for (const [k, v] of Object.entries(zoneDef)) {
      if (v && typeof v === "object" && !Array.isArray(v) && ("byte" in v || "mask" in v)) {
        out.push(Object.assign({ _key: k }, v));
      }
    }
    return out;
  }

  function renderZones() {
    const list = $("zonesList");
    if (!currentEcu || !currentEcu.zones) {
      list.innerHTML = `<p class="muted">${t("zonesHint")}</p>`;
      return;
    }
    const q = $("zoneFilter").value.trim().toLowerCase();
    list.innerHTML = "";

    for (const [zCode, zDef] of Object.entries(currentEcu.zones)) {
      if (!zDef || typeof zDef !== "object") continue;
      if (activeSubTab !== "all" && zDef.tab !== activeSubTab) continue;
      const zName = zDef.name || zDef.id || zCode;
      if (q && !zCode.toLowerCase().includes(q) && !zName.toLowerCase().includes(q)) continue;

      const zv = zoneValues[zCode];
      const curHex = zv ? zv.curHex : "";
      const isMod = zv && zv.curHex !== zv.origHex;
      const isRO = !!zDef.read_only;

      const card = document.createElement("div");
      card.className = "zone-card" + (isMod ? " modified" : "");

      const head = document.createElement("div");
      head.className = "zone-head";
      head.innerHTML = `
        <div><span class="zone-code">${zCode}</span> <b>${zName}</b> ${isRO ? `<span class="muted">(${t("readOnly")})</span>` : ""}</div>
      `;
      const btnR = document.createElement("button");
      btnR.className = "btn sm";
      btnR.textContent = t("readBtn");
      btnR.disabled = !connected;
      btnR.onclick = () => readSingleZone(zCode);
      head.appendChild(btnR);
      card.appendChild(head);

      // Campo principal (ASCII para VIN/strings, hex para raw)
      if (zDef.type === "string_ascii") {
        const inp = document.createElement("input");
        inp.className = "zone-raw";
        inp.value = curHex ? hexToAscii(curHex) : "";
        inp.placeholder = t("notRead");
        inp.disabled = isRO || !zv;
        inp.oninput = () => {
          if (!zoneValues[zCode]) return;
          zoneValues[zCode].curHex = asciiToHex(inp.value);
          card.classList.toggle("modified", zoneValues[zCode].curHex !== zoneValues[zCode].origHex);
          updateChangedCount();
        };
        card.appendChild(inp);
      } else {
        const inp = document.createElement("input");
        inp.className = "zone-raw";
        inp.value = curHex;
        inp.placeholder = t("notReadHex");
        inp.disabled = isRO || !zv;
        inp.oninput = () => {
          if (!zoneValues[zCode]) return;
          zoneValues[zCode].curHex = inp.value.trim().toUpperCase();
          card.classList.toggle("modified", zoneValues[zCode].curHex !== zoneValues[zCode].origHex);
          updateChangedCount();
        };
        card.appendChild(inp);

        // Subparámetros con máscara de bits (combobox)
        const params = extractParams(zDef);
        if (zv && params.length > 0) {
          for (const p of params) {
            if (!Array.isArray(p.params) || typeof p.byte !== "number") continue;
            const byteIdx = p.byte;
            if ((byteIdx + 1) * 2 > curHex.length) continue;

            const mask = parseMask(p.mask);
            const curByte = parseInt(curHex.slice(byteIdx * 2, byteIdx * 2 + 2), 16);
            const curMasked = curByte & mask;

            const prow = document.createElement("div");
            prow.className = "param-row";
            const lbl = document.createElement("label");
            lbl.textContent = p.name || p._key || `Byte ${byteIdx}`;
            const sel = document.createElement("select");
            sel.disabled = isRO;

            let matched = false;
            for (const opt of p.params) {
              const omask = parseMask(opt.mask);
              const o = document.createElement("option");
              o.value = String(omask);
              o.textContent = opt.name || opt.mask;
              if (omask === curMasked) { o.selected = true; matched = true; }
              sel.appendChild(o);
            }
            if (!matched) {
              const o = document.createElement("option");
              o.value = String(curMasked);
              o.textContent = `${t("currentVal")} (0x${curMasked.toString(16).toUpperCase().padStart(2, "0")})`;
              o.selected = true;
              sel.prepend(o);
            }

            sel.onchange = () => {
              const chosen = parseInt(sel.value, 10);
              const h = zoneValues[zCode].curHex;
              const bOld = parseInt(h.slice(byteIdx * 2, byteIdx * 2 + 2), 16);
              const bNew = (bOld & (~mask & 0xFF)) | (chosen & mask);
              const bHex = bNew.toString(16).toUpperCase().padStart(2, "0");
              zoneValues[zCode].curHex = h.slice(0, byteIdx * 2) + bHex + h.slice(byteIdx * 2 + 2);
              inp.value = zoneValues[zCode].curHex;
              card.classList.toggle("modified", zoneValues[zCode].curHex !== zoneValues[zCode].origHex);
              updateChangedCount();
            };

            prow.appendChild(lbl);
            prow.appendChild(sel);
            card.appendChild(prow);
          }
        }
      }

      list.appendChild(card);
    }
  }

  async function readSingleZone(zCode) {
    try {
      setMsg(`${t("readingZone")} ${zCode}...`, "info");
      const r = await api("/api/read_zone", { zone: zCode });
      if (!r.ok) {
        setMsg(`${zCode}: ${r.error}`, "err");
        return false;
      }
      zoneValues[zCode] = { origHex: r.data, curHex: r.data };
      renderZones();
      updateChangedCount();
      setMsg(`${zCode} ${t("zoneRead")}: ${r.data}`, "ok");
      return true;
    } catch (e) {
      setMsg(`${zCode}: ${e.message}`, "err");
      return false;
    }
  }

  async function readAllZones() {
    if (!currentEcu || !currentEcu.zones) return;
    const codes = Object.keys(currentEcu.zones);
    let okCount = 0;
    for (let i = 0; i < codes.length; i++) {
      const z = codes[i];
      setMsg(`${t("readingProgress")} ${i + 1}/${codes.length}: ${z}...`, "info");
      try {
        const r = await api("/api/read_zone", { zone: z });
        if (r.ok) {
          zoneValues[z] = { origHex: r.data, curHex: r.data };
          okCount++;
        }
      } catch (_) {}
    }
    renderZones();
    updateChangedCount();
    setMsg(`${t("readDone")}: ${okCount}/${codes.length} ${t("zonesRead")}.`, "ok");
  }

  async function writeChangedZones() {
    const changed = Object.entries(zoneValues).filter(([, v]) => v.curHex !== v.origHex);
    if (changed.length === 0) return;
    if (!confirm(t("confirmWrite", { n: changed.length, ecu: currentMeta.id }))) {
      return;
    }
    const key = $("keySelect").value || "";
    let ok = 0;
    for (const [zCode, val] of changed) {
      setMsg(`${t("writingZone")} ${zCode}...`, "info");
      const r = await api("/api/write_zone", {
        zone: zCode,
        data: val.curHex,
        key,
        traceability: true,
      });
      if (!r.ok) {
        setMsg(`${zCode}: ${r.error}`, "err");
        return;
      }
      zoneValues[zCode].origHex = val.curHex;
      ok++;
    }
    renderZones();
    updateChangedCount();
    setMsg(t("writeDone", { n: ok }), "ok");
  }

  function downloadBackup() {
    const payload = {
      ecu: currentMeta ? currentMeta.id : "unknown",
      protocol: currentMeta ? currentMeta.protocol : "",
      timestamp: new Date().toISOString(),
      zones: Object.fromEntries(Object.entries(zoneValues).map(([k, v]) => [k, v.origHex])),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `backup_${payload.ecu}_${Date.now()}.json`;
    a.click();
  }

  function parseDtcs(rawHex, protocol) {
    const dtcs = [];
    if (protocol === "uds" && rawHex.startsWith("5902")) {
      // 59 02 <availMask> [DTC_H DTC_M DTC_L STATUS] * N
      const body = rawHex.slice(6);
      for (let i = 0; i + 8 <= body.length; i += 8) {
        const code = body.slice(i, i + 6);
        const status = body.slice(i + 6, i + 8);
        const desc = dtcLookup[code] || dtcLookup[code.slice(0, 4)] || t("dtcNoDesc");
        dtcs.push({ code, status, desc });
      }
    } else if (rawHex.startsWith("57")) {
      // KWP: 57 <count> [DTC_H DTC_L STATUS] * N
      const body = rawHex.slice(4);
      for (let i = 0; i + 6 <= body.length; i += 6) {
        const code = body.slice(i, i + 4);
        const status = body.slice(i + 4, i + 6);
        const desc = dtcLookup[code] || t("dtcNoDesc");
        dtcs.push({ code, status, desc });
      }
    }
    return dtcs;
  }

  function setConnectedUI(isOn) {
    connected = isOn;
    const b = $("statusBadge");
    b.textContent = isOn ? `${t("connected")} · ${currentMeta ? currentMeta.id : ""}` : t("disconnected");
    b.className = "badge " + (isOn ? "on" : "off");
    $("btnDisconnect").disabled = !isOn;
    $("btnReadAll").disabled = !isOn;
    $("btnReadDtc").disabled = !isOn;
    $("btnClearDtc").disabled = !isOn;
    renderZones();
    updateChangedCount();
  }

  // Selector de idioma
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.onclick = () => applyLang(btn.dataset.lang);
  });

  // Eventos UI
  $("ecuSearch").oninput = (e) => renderEcuSelect(e.target.value);
  $("ecuSelect").onchange = () => {
    const meta = catalog.find(x => x.path === $("ecuSelect").value);
    if (meta) selectEcu(meta);
  };
  $("zoneFilter").oninput = renderZones;

  $("btnConnect").onclick = async () => {
    if (!currentMeta) return;
    try {
      setMsg(`${t("connecting")} ${currentMeta.id}...`, "info");
      const r = await api("/api/connect", {
        tx_id: currentMeta.tx_id,
        rx_id: currentMeta.rx_id,
        protocol: currentMeta.protocol,
      });
      if (!r.ok) {
        setMsg(r.error || t("connectFailed"), "err");
        setConnectedUI(false);
        return;
      }
      setConnectedUI(true);
      await loadCurrentEcuJson();
    } catch (e) {
      setMsg(`${t("connectFailed")}: ${e.message}`, "err");
    }
  };

  $("btnDisconnect").onclick = async () => {
    await api("/api/disconnect", {});
    setConnectedUI(false);
    setMsg(t("disconnected") + ".", "info");
  };

  $("btnReadAll").onclick = readAllZones;
  $("btnWriteChanged").onclick = writeChangedZones;
  $("btnBackup").onclick = downloadBackup;

  $("btnReadDtc").onclick = async () => {
    const out = $("dtcOutput");
    out.innerHTML = `<p class="muted">${t("readingDtcs")}</p>`;
    const r = await api("/api/read_dtc", {});
    if (!r.ok) {
      out.innerHTML = `<p class="msg err">${r.error}</p>`;
      return;
    }
    const list = parseDtcs(r.raw || "", currentMeta ? currentMeta.protocol : "uds");
    if (list.length === 0) {
      out.innerHTML = `<p class="msg ok">${t("noDtcs")} (Raw: ${r.raw})</p>`;
      return;
    }
    out.innerHTML = list.map(d => `
      <div class="dtc-item">
        <b>${d.code}</b> <span class="muted">(${t("dtcStatus")}: 0x${d.status})</span><br/>
        <span>${typeof d.desc === "string" ? d.desc : JSON.stringify(d.desc)}</span>
      </div>
    `).join("") + `<p class="muted">Raw: ${r.raw}</p>`;
  };

  $("btnClearDtc").onclick = async () => {
    if (!confirm(t("confirmClearDtc"))) return;
    const r = await api("/api/clear_dtc", {});
    setMsg(r.ok ? t("dtcsCleared") : (r.error || "Error"), r.ok ? "ok" : "err");
  };

  $("btnRawSend").onclick = async () => {
    const tx = $("rawTx").value.trim();
    const rx = $("rawRx").value.trim();
    const hex = $("rawHex").value.trim();
    const log = $("rawLog");
    log.textContent += `> [${tx}] ${hex}\n`;
    const r = await api("/api/raw", { tx_id: tx, rx_id: rx, hex });
    log.textContent += r.ok ? `< [${rx}] ${r.raw}\n` : `! ERROR: ${r.error}\n`;
    log.scrollTop = log.scrollHeight;
  };

  // Pestañas principales
  document.querySelectorAll(".tab").forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll(".tab").forEach(x => x.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach(x => x.classList.remove("active"));
      btn.classList.add("active");
      $("tab-" + btn.dataset.tab).classList.add("active");
    };
  });

  // Arranque: aplicar idioma y cargar catálogo de 53 ECUs
  applyLang(lang);
  (async () => {
    try {
      const data = await api("/api/catalog");
      catalog = data.ecus || [];
      renderEcuSelect("");
      setMsg(t("catalogReady", { n: catalog.length }), "ok");
    } catch (e) {
      setMsg(`${t("catalogErr")}: ${e.message}`, "err");
    }
  })();
})();
