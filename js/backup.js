// Encrypted backup files for the information saved on this device.
// Uses only the browser's built-in Web Crypto: PBKDF2-SHA-256 turns the passphrase into a key,
// AES-256-GCM encrypts and authenticates the data. Nothing is sent anywhere.
(function () {
  "use strict";
  const FORMAT = "sos-backup";
  const VERSION = 1;
  const ITERATIONS = 600000; // OWASP Password Storage Cheat Sheet value for PBKDF2-HMAC-SHA256
  const MIN_ITER = 100000;
  const MAX_ITER = 5000000; // refuse files that would freeze the device
  const MAX_FILE = 5 * 1024 * 1024;
  const MIN_PASS = 8;
  const KEYS = ["sos_own", "sos_check", "sos_c", "sos_inv", "sos_med", "sos_water", "sos_large", "sos_textsize", "sos_contrast"];
  const TYPES = { sos_own: "object", sos_check: "object", sos_c: "array", sos_inv: "array", sos_med: "object", sos_water: "object", sos_large: "boolean", sos_textsize: "number", sos_contrast: "boolean" };

  function err(code, message) { const e = new Error(message); e.code = code; return e; }
  function available() { return !!(window.crypto && window.crypto.subtle && window.isSecureContext !== false); }

  function toB64(bytes) {
    let s = ""; for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
    return btoa(s);
  }
  function fromB64(text) {
    if (typeof text !== "string" || !/^[A-Za-z0-9+/]*={0,2}$/.test(text)) throw err("bad-file", "This is not an SOS backup file.");
    let s;
    try { s = atob(text); } catch (e) { throw err("bad-file", "This backup file is damaged."); }
    const out = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
    return out;
  }
  function header(h) {
    // Authenticated with the data, so the settings in the file cannot be changed without detection.
    return new TextEncoder().encode([h.format, h.version, h.kdf.name, h.kdf.hash, h.kdf.iterations, h.kdf.salt, h.cipher.name, h.cipher.iv].join("|"));
  }
  async function deriveKey(pass, salt, iterations, usage) {
    const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(String(pass).normalize("NFC")), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt: salt, iterations: iterations }, base, { name: "AES-GCM", length: 256 }, false, [usage]);
  }

  function typeOf(v) { return Array.isArray(v) ? "array" : v === null ? "null" : typeof v; }

  const MAX_TEXT = 20000; // characters kept per text field (well above anything typed in practice)
  const MAX_ITEMS = 2000; // contacts or inventory notes kept
  const MED_FIELDS = ["medName", "meds", "allergies", "conditions", "devices", "doctors", "pharmacy", "insurance", "medContacts"];
  function str(v) { return typeof v === "string" ? v.slice(0, MAX_TEXT) : ""; }
  function id(v, i) { return Number.isSafeInteger(v) && v >= 0 ? v : i + 1; }

  // Rebuilds each value from its expected shape, so a crafted file cannot add markup-bearing ids,
  // null items or unexpected fields. Returns a JSON string, or undefined to drop the key.
  const SHAPE = {
    sos_c: function (v) {
      const seen = {};
      return v.filter(function (c) { return c && typeOf(c) === "object"; }).slice(0, MAX_ITEMS).map(function (c, i) {
        let n = id(c.id, i); while (seen[n]) n++; seen[n] = true;
        return { id: n, name: str(c.name), phone: str(c.phone), note: str(c.note) };
      }).filter(function (c) { return c.name || c.phone; });
    },
    sos_inv: function (v) {
      const seen = {};
      return v.filter(function (x) { return x && typeOf(x) === "object"; }).slice(0, MAX_ITEMS).map(function (x, i) {
        let n = id(x.id, i); while (seen[n]) n++; seen[n] = true;
        return { id: n, name: str(x.name) };
      }).filter(function (x) { return x.name; });
    },
    sos_own: flags, sos_check: flags,
    sos_med: function (v) {
      const out = {};
      MED_FIELDS.forEach(function (k) { if (Object.prototype.hasOwnProperty.call(v, k) && typeof v[k] === "string") out[k] = str(v[k]); });
      return out;
    },
    sos_water: function (v) {
      const num = function (x, d, lo, hi) { x = Number(x); return Number.isFinite(x) ? Math.min(hi, Math.max(lo, x)) : d; };
      // Wide limits: only nonsense is corrected, never a value a person could have entered.
      return { people: num(v.people, 1, 1, 10000), days: num(v.days, 3, 1, 3650), extra: num(v.extra, 0, 0, 1000000) };
    },
    sos_textsize: function (v) { return Number.isFinite(v) ? Math.min(2, Math.max(0, Math.round(v))) : 0; }
  };
  function flags(v) {
    const out = {};
    Object.keys(v).slice(0, 5000).forEach(function (k) { if (k.length <= 100 && typeof v[k] === "boolean") out[k] = v[k]; });
    return out;
  }

  // Only the known keys, each a JSON string of the expected type and shape. Anything else is dropped.
  function clean(entries) {
    const out = {};
    if (!entries || typeOf(entries) !== "object") return out;
    KEYS.forEach(function (k) {
      if (!Object.prototype.hasOwnProperty.call(entries, k)) return;
      const raw = entries[k];
      if (typeof raw !== "string" || raw.length > 2 * 1024 * 1024) return;
      let v;
      try { v = JSON.parse(raw); } catch (e) { return; }
      if (typeOf(v) !== TYPES[k]) return;
      out[k] = JSON.stringify(SHAPE[k] ? SHAPE[k](v) : v);
    });
    return out;
  }

  async function encrypt(entries, pass) {
    if (!available()) throw err("no-crypto", "This browser cannot create encrypted files here.");
    if (typeof pass !== "string" || pass.length < MIN_PASS) throw err("short-pass", "Use a passphrase of at least " + MIN_PASS + " characters.");
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const h = {
      app: "SOS Emergency Solutions", format: FORMAT, version: VERSION, created: new Date().toISOString(),
      kdf: { name: "PBKDF2", hash: "SHA-256", iterations: ITERATIONS, salt: toB64(salt) },
      cipher: { name: "AES-GCM", iv: toB64(iv) }
    };
    const key = await deriveKey(pass, salt, ITERATIONS, "encrypt");
    const body = new TextEncoder().encode(JSON.stringify({ entries: clean(entries) }));
    const ct = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: iv, additionalData: header(h) }, key, body));
    h.data = toB64(ct);
    return JSON.stringify(h, null, 1);
  }

  async function decrypt(text, pass) {
    if (!available()) throw err("no-crypto", "This browser cannot open encrypted files here.");
    if (typeof text !== "string" || text.length > MAX_FILE) throw err("bad-file", "This is not an SOS backup file.");
    let h;
    try { h = JSON.parse(text); } catch (e) { throw err("bad-file", "This is not an SOS backup file."); }
    if (!h || h.format !== FORMAT || !h.kdf || !h.cipher) throw err("bad-file", "This is not an SOS backup file.");
    if (h.version !== VERSION) {
      if (Number.isInteger(h.version) && h.version > VERSION) throw err("bad-version", "This backup was made by a newer version of SOS. Update the app or open the website, then try again.");
      throw err("bad-file", "This backup file uses settings SOS does not accept.");
    }
    const it = h.kdf.iterations;
    if (h.kdf.name !== "PBKDF2" || h.kdf.hash !== "SHA-256" || h.cipher.name !== "AES-GCM" || !Number.isInteger(it) || it < MIN_ITER || it > MAX_ITER) {
      throw err("bad-file", "This backup file uses settings SOS does not accept.");
    }
    const salt = fromB64(h.kdf.salt); const iv = fromB64(h.cipher.iv); const ct = fromB64(h.data);
    if (salt.length !== 16 || iv.length !== 12 || ct.length < 17) throw err("bad-file", "This backup file is damaged.");
    const key = await deriveKey(String(pass || ""), salt, it, "decrypt");
    let plain;
    try {
      plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv: iv, additionalData: header(h) }, key, ct);
    } catch (e) {
      throw err("wrong-pass", "The passphrase is wrong, or the file was changed or damaged. Nothing on this device was changed.");
    }
    let inner;
    try { inner = JSON.parse(new TextDecoder().decode(plain)); } catch (e) { throw err("bad-file", "This backup file is damaged."); }
    return { created: typeof h.created === "string" ? h.created : "", entries: clean(inner && inner.entries) };
  }

  window.SOS_BACKUP = { KEYS: KEYS, MIN_PASS: MIN_PASS, ITERATIONS: ITERATIONS, available: available, encrypt: encrypt, decrypt: decrypt, clean: clean };
})();
