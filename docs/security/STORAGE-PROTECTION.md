# Encrypted storage, PIN and biometric protection: evaluation, 2026-12-13

**Decision requested from the owner. Nothing was implemented, because each option changes how people reach their information in an emergency.**

## What is being protected
The medical form (`sos_med`), emergency contacts (`sos_c`) and inventory (`sos_inv`) are stored unencrypted in the browser's or app's local storage on the person's own device. Nothing is sent anywhere (verified: `tools/qa/security-test.cjs` sections 3, 5, 6).

## Threats, and what each option would change
| Threat | Today | Encrypted storage with a PIN | Biometric unlock (app only) |
|---|---|---|---|
| Someone picks up an unlocked phone or shared computer and opens SOS | Can read the medical form. A warning above the form says so. | Cannot read it without the PIN | Cannot read it without the owner's face or fingerprint |
| Stolen or lost phone that has a screen lock | Protected by the phone's lock and device encryption (iOS and Android encrypt storage when a passcode is set) | Little added protection | Little added protection |
| Malware or a malicious browser extension on the device | Can read it | Can read it once unlocked, or capture the PIN | Same |
| A third-party script on the page (analytics) | Could technically read local storage; none loads by default, and none loads in the apps (tested) | Could read it once unlocked | Same |
| Offline guessing of a stolen copy of the stored data | Not applicable (plain text) | A 4- to 6-digit PIN can be brute-forced offline in minutes to hours, even with a slow key derivation (PBKDF2). Real strength needs a passphrase, which people forget | Key held by the phone's secure hardware; strong |
| **Emergency access by the person, a family member or a responder** | Always available, offline | **Blocked if the PIN is forgotten or the person is unconscious. A forgotten PIN means the data is permanently lost** (no server, so no reset) | Blocked if the person cannot unlock; a fallback is needed |

## Findings
1. For a lost phone with a screen lock, the operating system's own encryption already protects the data. A PIN in SOS adds little there.
2. A PIN mainly helps against someone who is already using the unlocked device, such as a shared family computer or a borrowed phone.
3. A short PIN does not make the stored data cryptographically strong. Claiming "encrypted" protection with a 4-digit PIN would overstate it.
4. The form exists so that information can be found in an emergency. Locking it can defeat that purpose. A printed copy and the phone's lock-screen Medical ID are the emergency paths the guide already recommends.
5. Existing saved data must be migrated, not lost. Any option must convert `sos_med` in place, and turning the lock off must restore plain storage.

## Recommendation
- **Website:** do not add encryption or a PIN now. Keep the current warning, the Erase button and the advice against shared computers. Reconsider only if users ask for it in testing (COMMERCIALIZATION-PLAN.md E2).
- **Android and iOS apps (later, optional, off by default):** a "Lock medical form" switch using the platform's biometric and secure key storage (Android Keystore / iOS Keychain through a vetted Capacitor plugin). Requirements:
  - off by default;
  - a clear warning that a lock can delay emergency access;
  - an unlocked printed copy encouraged;
  - existing data migrated, with a tested path back;
  - no lock on contacts or the guide itself.
  This needs a new dependency, which needs its own security review and approval. It also needs testing on physical devices, which cannot be done here.
- **Any implementation** must be reviewed by the cybersecurity reviewer (`docs/validation/review-packages/cybersecurity.md`) and tested with people who use assistive technology.

## Not claimed
SOS does not claim encrypted storage, HIPAA compliance or protection against malware on the device.
