# Google Forms — INNOVIX 2K26

Four event registration forms, created with the Google Forms API and owned by
**hackerrank.cse2k26@gmail.com**. Each form is published, accepting responses,
and has a response spreadsheet linked.

| Event | Public link |
|---|---|
| Code Debugging | https://docs.google.com/forms/d/e/1FAIpQLSe075jwrRnkfdvS6B7nr3FIl0mcT9FuOztwFyPHToP9OWqzPw/viewform |
| Quiz | https://docs.google.com/forms/d/e/1FAIpQLSfTkvQQv6zv6JtTe6zDM-Xfpsv8NWMQGsYKBq3i_dISdj-uYQ/viewform |
| Paper Presentation | https://docs.google.com/forms/d/e/1FAIpQLSf-tD7nm_NM8GJxCVZn39hrjZ33CxSOd8yjfTraP8s7TGMxdw/viewform |
| Esports | https://docs.google.com/forms/d/e/1FAIpQLSfQ6vm-Li3SDyakd5sjurup-kLPGcBgeMc0IjNJmGGo3DtBlA/viewform |

Form ids, edit URLs and the linked response sheets are in
[`form-links.json`](./form-links.json). The four **forms** live in the Drive
folder `INNOVIX 2K26 - Registrations`; the four **response sheets** were created
by the Forms app and still sit in My Drive root (Google blocks third-party apps
from moving them — drag them into the folder once if you want them together).

All four links are wired into `REGISTER_FORMS` in
`src/lib/innovix-content.ts`, so the Register buttons on `/events` now open the
right form per event.

Email is collected with `emailCollectionType: RESPONDER_INPUT`, i.e. respondents
type their own address. Use `VERIFIED` instead if you want Google to force a
sign-in — that blocks anyone not signed in, so it is off on purpose.

## Structure of every form

3 pages, progress bar on, verified email capture, required consent:

1. **About you** — full name, WhatsApp number, college (dropdown: GNIT, GNITC,
   GNU), year, branch (dropdown: CSE, CSM, CSC, AI/ML, IT, ECE, EEE, Mec, Civil).
2. **Team** — team name, team size where it varies, teammate roster
   (Code Debugging 2–3, Quiz exactly 2, Esports 4–5). Paper Presentation skips
   this page and asks for authors instead.
3. **Event details** — event-specific questions and two required consent
   checkboxes.

## Re-running the script

The constructor is `create-forms.mjs`. It needs an OAuth access token with
`https://www.googleapis.com/auth/forms.body`; the quickest source is the
[OAuth 2.0 Playground](https://developers.google.com/oauthplayground):

1. Sign in as the account that should own the forms.
2. Paste the scopes into **Input your own scopes**:
   `https://www.googleapis.com/auth/forms.body https://www.googleapis.com/auth/drive.file`
3. **Authorize APIs** → **Exchange authorization code for tokens**.
4. Copy the access token and run:

```powershell
$env:GOOGLE_ACCESS_TOKEN = "ya29...."
node scripts/google-forms/create-forms.mjs
```

The script prints each new form's public URL and rewrites `form-links.json`.
Re-running creates *new* forms; delete the old ones in Drive first.

To change the shared page on forms that already exist, edit the spec in
`create-forms.mjs` and then run the patcher — it works on the ids in
`form-links.json` and is safe to re-run:

```powershell
node scripts/google-forms/update-forms.mjs
```

It removes retired questions and rebuilds College/Branch as dropdowns (a text
question cannot be converted in place — the API has no mask that clears the old
question type, so the item is deleted and recreated at the same index).

## Known limits

- **No phone regex.** The Forms API has no text-validation field, so the mobile
  question relies on its help text. Add a regex in the Forms editor
  (*⋮ → Response validation → Number → is a whole number*) if you need it hard.
- **No theme API.** Header image and colours are editor-only. Two clicks per
  form if you want them branded.
- **Playground tokens are short-lived** (1 hour access, refresh revoked after
  7 days). They are only needed to *create* forms; the forms keep working.
