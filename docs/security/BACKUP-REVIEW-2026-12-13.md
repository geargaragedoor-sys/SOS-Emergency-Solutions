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

---

# Second independent review (commit `94269fd`), 2026-12-13

**Reviewer:** a separate AI review agent that had written none of the code. It worked from a clean copy and ran its own probes. As before, this is automated review and browser testing, not a professional penetration test.

**Verdict on `94269fd`:** approve with fixes.
- The findings from the first review are fixed (1, 2, 4, 5, 6, 9) or mostly fixed (3, 7).
- The encryption is confirmed sound: the derived key cannot be exported, and every encryption setting is authenticated.
- More than 15 ways around the new input filter were tried, across 9 pages, and none got through.
- **However,** the undo after a failed restore could still lose data while saying "Nothing on this device was changed." That is now fixed.

| ID | Severity | Finding (verified by running) | Fix in the next commit | New check (fails without the fix) |
|---|---|---|---|---|
| N1 | Medium | The undo restored keys in the order they were written. With storage at quota, a smaller key followed by a larger one meant the first old value no longer fitted, and it was lost (`sos_own` went from 525,001 characters to `{}`). A double failure left a mix of old and new values. Both still said nothing changed. | The undo removes the written keys, newest first, to free space, then puts the old values back, then **reads every key back to verify**. If verification fails, the message says some information may not have been put back. It tells the person to save a backup file of what the page still shows, which is the earlier data, before closing. | "restore under a full quota…" (confirmed by putting the old undo order back: the check fails); "if the undo also fails, the page says so honestly…" |
| N2 | Low–Medium | A read error while recording the old values made unread keys count as absent, so the undo deleted 7 keys. | Old values are read before any write. If a read fails, nothing is written. The undo touches only keys that were actually written. | "a read error before writing deletes nothing…" |
| N3 | Low–Medium | With two tabs open, the older tab's next save wrote its stale data over a restore. | A `storage` listener reloads saved data in other tabs and redraws the page, unless the person is typing. | "two open tabs…" |
| N4 | Low | The input filter cut notes and medical fields at 2,000 characters, and limited water figures to the input's range. Values the live site accepts were changed. | The limit is now 20,000 characters, and water figures accept any sensible number. | "restore keeps long notes…" |
| N5 | Low (needs a device) | On Android, sharing can report done before the receiving app has read the file, so deleting the copy straight away could send an empty attachment. | After a successful share the copy is kept. It is deleted before the next save and at the next app start. A cancelled share still deletes it at once. | "after a share the copy is kept…"; "the next start of the app removes the earlier temporary copy"; device test T-07 and T-07b |
| N6 | Info | Any letters-only key was accepted in the medical form data. | Only the 9 medical form fields are kept. | Same check as N4 |
| N7 | Info | The passphrase stayed in the field after Cancel. A file with version `"1"` (a string) was described as coming from a newer version. | The field is cleared on Cancel. A newer version is reported only for a whole number greater than 1; anything else is "settings SOS does not accept". | "cancelling changes nothing and clears the passphrase" |
| 8 | Info | `created` is not authenticated. It is shown as text only. | No change. | — |

## Failed restores cannot destroy existing information (owner request, item 3)
Below, "identical" means a full storage snapshot compared key by key.

| Condition | Result after the fix | Evidence |
|---|---|---|
| A write fails on the 1st, a middle or the last key | Storage identical; "Nothing on this device was changed" | Reviewer's probe (on `94269fd`, unaffected by the rewrite), plus suite check "if saving fails part-way" |
| Storage full from the start | Storage identical, and still identical after a reload | Reviewer's probe, plus suite check "restore under a full quota" |
| Storage blocked when the page loads | No saved data existed to lose. The page says restored information is kept "for this visit only" | Reviewer's probe |
| Storage blocked after the page has loaded | Storage identical (a read error stops the restore before any write) | Suite check "a read error before writing…" |
| The write fails **and** the undo fails | The page no longer claims success. It says what may have happened and tells the person to save a backup of the earlier data, which the page still holds | Suite check "if the undo also fails…" |
| Wrong passphrase, changed file, Cancel | Storage identical | Suite checks |
| Tab closed mid-restore | Everything from confirmation to the last write runs in one uninterrupted step, so only a browser crash during the final commit could split it | By reading; device test T-16 |
| Another tab open | That tab picks up the restored data and does not overwrite it | Suite check "two open tabs" |

**Limit:** an operating-system crash at the exact moment the browser commits storage to disk cannot be handled in page code. The backup file remains the recovery path.

## Results after the second set of fixes
- `tools/qa/run-all.mjs`: all steps passed.
  - Functional and upgrade from production: 57/57.
  - Rollback: 8/8.
  - Launch: 27/27.
  - **Backup: 43/43.**
  - Static: 18/18.
  - Security: 11/11.
  - Overlap, devices and no-flash: pass.
- The new checks fail on `94269fd`: 7 failures.

**Still not tested on physical devices.** See `docs/launch/DEVICE-TEST-BACKUP.md`.
