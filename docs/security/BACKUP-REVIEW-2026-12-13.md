# Independent review of the encrypted backup (PR #11), 2026-12-13

**Reviewer:** a separate AI review agent working from a clean copy of commit `666aa5a`. It had not written the code. This is an automated code review and browser testing. It is **not** a professional penetration test or a certification.

**Scope (owner's request):** the cryptographic implementation, passphrase handling, exposure of sensitive information, malicious imports, offline use, recovery, and compatibility with data people have already saved.

**Verdict on `666aa5a`:** approve with fixes. The cryptography was sound. The restore path, where files from other people enter the app, needed three fixes. All findings except one optional item are now fixed and tested; see the table.

## Findings and what was done
| # | Severity | Finding (verified by the reviewer by running it) | Fix | Test (fails on `666aa5a`, passes now) |
|---|---|---|---|---|
| 1 | High | Contact and inventory `id` values were put into the page without escaping. A crafted, validly encrypted file could add a working outside link and a style block to the Contacts page, or a `<meta refresh>` that navigated away. The security policy blocked scripts, but not this. | `clean()` rebuilds each contact and inventory item from its expected shape, using whole-number ids, text fields only and length limits. The page also escapes ids. | "ids carrying markup or a redirect are replaced with numbers…" |
| 2 | Medium | A restored `sos_c: [null]` crashed the Contacts page, and kept crashing after a reload. | Null and non-object items are dropped (same rebuild as #1). | "the contacts page still works after a reload"; "no browser errors" |
| 3 | Medium | A storage failure part-way through a restore left new contacts mixed with the old inventory and medical form. | `writeAll()` reads the current values first, writes every key, and on any failure puts each one back. The page says "Nothing on this device was changed." | "if saving fails part-way, every earlier value is put back…" |
| 4 | Low | A backup from an older device that saved only `sos_large` lost its large-text setting on restore. | Falls back to `sos_large`, as the start-up code already does. | "a backup with only the older large-text setting still turns large text on" |
| 5 | Low | Base64 of an impossible length showed a raw `atob` browser error. | Caught; shows "This backup file is damaged." | "data that is not valid base64 gives a clear message" |
| 6 | Low | In the apps, the encrypted temporary copy in the app cache was never deleted, and a cancelled share sheet showed the plugin's raw error. | The copy is deleted after sharing or cancelling; cancelling gives a plain message. | "the temporary copy … is deleted"; "cancelling the share sheet gives a plain message…" |
| 7 | Low | The passphrase was not Unicode-normalised, so an accented passphrase typed on another device might not match. The passphrase fields were not cleared after a failure. | Passphrases are normalised to NFC before key derivation. This was done before any version-1 file was released, so no file is affected. Fields are cleared on failure as well as on success. | Covered by the cancel test (fields cleared) |
| 8 | Info | The `created` date in the file is not authenticated. It is only ever shown as text, and the reviewer confirmed that it cannot inject markup. | No change. Changing the authenticated header would change the file format. | Existing check |
| 9 | Info | The offline save test would still pass without the precache entry. | Added a check that `js/backup.js` is in the offline cache, and an offline restore test. | "js/backup.js is in the offline cache"; "a backup can be restored with no connection" |

**Confirmed sound** (by reading and by running the tests):
- Key derivation: PBKDF2-SHA-256 at 600,000 iterations, with a fresh 16-byte salt and 12-byte IV each time.
- Encryption: AES-256-GCM, with every encryption setting authenticated. The keys cannot be exported.
- Files refused: newer versions, and files over 5 MB.
- Prototype-pollution keys such as `__proto__` had no effect.
- No console output, and no outside requests.
- A wrong passphrase or a cancelled restore changes nothing.

## Compatibility with information people have already saved
- The reviewer saved all 9 `sos_*` keys on production (`7e4e944`), then upgraded to the branch. localStorage was **byte-identical** afterwards, and each backup entry matched what was stored.
- After the fixes, the suite's upgrade test (production → branch, with saved data) and the rollback rehearsal both pass.

## Results after the fixes (`tools/qa/run-all.mjs`, all steps passed)
| Step | Result |
|---|---|
| Functional and upgrade from production `7e4e944` | 57/57 |
| Rollback rehearsal (to production and back) | 8/8 |
| Launch checks | 27/27 |
| Encrypted backup and restore | 37/37 (28 before; 9 new) |
| Static security checks | 18/18 |
| Security browser checks | 11/11 |
| Overlap, device emulation, no-flash | pass |

**Not tested:** the file and share plugins on a physical Android or iOS device. The suite uses simulated plugins. All testing here is automated browser testing.

**Status:** PR #11 remains unpublished and unmerged, as instructed.
