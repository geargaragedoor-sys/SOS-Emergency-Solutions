# PR #39 backup feature: simple test checklist for Christopher and Pat

**Website testing needs nothing installed.** Open the link on your phone. The test site is a temporary copy of the PR #39 version, separate from the real SOS site: it shares no saved information with it and changes nothing there. Use **fictional information only**. Each test page shows a purple banner, "Test copy of SOS for PR #39".

## Getting the link
- The current link is posted as a comment on PR #39 (look for "Temporary PR #39 test site is up"). Each link works for about 4 hours.
- **New link:** on GitHub, open the repository's **Actions** tab, choose the latest **preview-pr39** run and press **Re-run all jobs**. About 3 minutes later a new link appears on PR #39. Or ask Claude to start it.

The test site has two pages:
- **Backup page:** `<link>/index.html#backup`
- **Fictional test data and a sample backup file:** `<link>/test-data/`. The sample's passphrase is `maple river lantern 42`.

## Part A: website on phones (Christopher and Pat; about 45 minutes)
Suggested split: Christopher uses the iPhone (Safari) and Pat the Android phone (Chrome), or the reverse. Tick each box, and write down anything odd. A screenshot helps.

| ✓ | # | Who | Do this | It passed if |
|---|---|---|---|---|
| ☐ | 1 | Both | Open the backup link | The page opens with the purple test banner and no security warning |
| ☐ | 2 | Both | On the test-data page, tap **Download the sample backup**. On the backup page, choose that file under "Restore", type the passphrase, tap Restore, then confirm | It says "Restored". Contacts shows **Test Ann (fictional)** |
| ☐ | 3 | Both | Restore the sample again with the **wrong** passphrase, for example `wrong words here` | It says the passphrase is wrong. Contacts is unchanged |
| ☐ | 4 | Both | Restore again, but tap **Cancel** at the question | It says the restore was cancelled. Nothing changes |
| ☐ | 5 | Both | Add a contact of your own (fictional, for example "Pat Test", 555-0150). On the backup page, save a backup with the passphrase `correct horse battery`. **Time it** | A file is saved within about 10 seconds (iPhone: the Files or download prompt; Android: Downloads). Write down the seconds |
| ☐ | 6 | Both | Send your saved file to the other person (email or message). Restore it on their phone with `correct horse battery` | Their Contacts now shows your "… Test" contact. iPhone file → Android and Android file → iPhone both work |
| ☐ | 7 | Both | Repeat 5 and 6 with the passphrase `café crème brûlée` | Works the same |
| ☐ | 8 | Both | Turn on airplane mode, then save a backup and restore it | Both still work |
| ☐ | 9 | Either | Choose a photo instead of a backup file and tap Restore | "This is not an SOS backup file." Nothing changes |
| ☐ | 10 | Either | Set the phone's text size to the largest, and SOS's text size to "Largest" | Nothing on the backup page overlaps or is cut off |
| ☐ | 11 | Either | With VoiceOver (iPhone) or TalkBack (Android) on, save a backup and restore it | Every field and button is read out, and the result messages are spoken |
| ☐ | 12 | Either | iPhone: a Safari Private tab. Android: a Chrome Incognito tab. Save a backup | It works, or explains clearly. No crash |

**Stop and tell Claude straight away** if information disappears or changes when it should not (tests 3, 4 and 9).

When you are done: remove the test site from your phone's history if you like, and delete the backup files you saved (they hold only fictional data).

## Part B: the Android and iOS apps (Christopher, with a computer; separate session, about 60 minutes)
The phone apps cannot be opened from a link: they have to be built and installed from a computer. This is the only part that needs computer setup:
- **Android:** Android Studio, with you accepting the Android SDK licence (only you can accept it).
- **iPhone:** a Mac with Xcode and a free Apple ID.

The steps and the app test cases are in `docs/FINAL-TEST-SESSION.md`, parts 0B, 0C and 3 (cases marked A and I). If you connect your computer to a Claude session, Claude can run all the computer steps.

## Recording results
Fill in `docs/FINAL-TEST-SESSION-RESULTS.csv`, or simply send Claude a photo of this ticked checklist with your notes and timings. Claude records them. PR #39 is published only after the results are reviewed and you approve it.
