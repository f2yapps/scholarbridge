# ScholarBridge website

- Pages, each a folder with its own `index.html`:
  - `/` home: hero, destinations, how it works, links to the other pages
  - `/scholarships/` open scholarships, drawn by `opportunities.js` from `opportunities.json`
  - `/services/` services and prices
  - `/about/` about me and our promise
  - `/free-check/` the free-check form
  - `/match/` the fit check, drawn by `match.js` from the `match` rules in `opportunities.json`
  - `/privacy/` privacy and contact
- `assets/site.css` is the shared look; `assets/site.js` is the shared script: menu, English/Amharic (its `AM` list holds every Amharic sentence) and the form.
- To change the scholarship list, edit `opportunities.json` only. Closed scholarships hide by themselves.
- `config.js` holds the form settings.
- `api/submit.js` emails each free-check request, with the student's CV if they attached one, to the ScholarBridge inbox. It sends from your own mailbox (Namecheap Private Email), so no form service is needed.

## The fit check (`/match/`)

Students answer a few questions (passport, date of birth, level, grade, years of work, a job now) and tick the documents they have. `match.js` compares the answers with each open scholarship and shows **Good fit**, **Possible fit** or **Not a fit now**, with the reasons, the documents still to prepare, and whether to contact us. It runs in the browser: nothing is sent or saved. If the student presses **Send my results for a free check**, the free-check form opens filled in, and a short English summary of the results goes with that form to the inbox (subject: `Free check request (from fit check): …`).

Each scholarship in `opportunities.json` has a `match` block. Every rule is optional; leave out what a scholarship doesn't ask for:

| Rule | Example | What it checks |
|---|---|---|
| `levels` | `["ms", "phd"]` | Level: `ms`, `phd` or `postdoc` |
| `country.known` | `["ethiopia"]` | Passports we know are eligible (matched by these word parts). Any other passport is shown as "check the official list". `country.not` lists word parts that must not match, e.g. `["papua"]` next to `"guinea"` |
| `maxAge` | `{"ms": 30, "phd": 35}` | Must be under this age on the closing date. Add `"ageInclusive": true` for "35 or younger" |
| `minGradePct` | `75` | Lowest grade, as a percentage of the highest possible grade |
| `minWorkYears` | `3` | Years of full-time paid work (`workNote` adds an explanation) |
| `jobNow` | `true` | Must have a paid full-time job now |
| `ask` | `[{"id", "en", "am", "short": {"en", "am"}}]` | Yes/no questions. "No" rules the student out; add `"fail": "check"` to make it only a point to check |
| `todo` | `[{"en", "am"}]` | Steps that don't rule anyone out, such as a nomination |
| `docs` | `["passport", "degree", "transcript", "cv", "motivation", "english", "work", "reco", "admit"]` | The usual documents |

A rule that can't be checked from the answers shows as "Check", never as a pass. A scholarship with no `match` block still appears in the fit check: its level is read from its level text, and each line of "Who can apply" is shown as a point to check, so it can only be a Possible fit until its rules are added. To add a scholarship, add it with its `match` block; closed ones hide by themselves.

## How an application reaches you

1. A student fills in the free-check form: name, email, passport (citizenship), level, destination, last degree, grade, years of work, English, start date and what they want to study. A CV is optional: PDF, JPG or PNG, up to 4 MB. Passport copies are never asked for.
2. `api/submit.js` checks the entries and sends one email to your inbox:
   - Subject: `Free check request: <name> (<level>, <passport>)`.
   - Body: every answer from the form, ready for the 10-minute free check.
   - Attachment: the CV, if sent (`cv-…`).
   - Reply-to is the student's address, so pressing Reply answers them.
3. The student sees a confirmation on the page.

Limits:
- 4 MB per application, because Vercel accepts about 4.5 MB per request.
- At most 3 files.
- PDF, JPG and PNG only.
- A hidden field quietly drops spam bots.

## Put it live on www.scholarbridge.f2yapps.com

### 1. Deploy to Vercel

```sh
cd ~/dev/scholarbridge
vercel --prod
vercel domains add scholarbridge.f2yapps.com
vercel domains add www.scholarbridge.f2yapps.com
```

### 2. Add the mailbox settings in Vercel

In the Vercel dashboard, open the project, then Settings, then Environment Variables, and add:

| Name        | Value                                   |
|-------------|-----------------------------------------|
| `SMTP_USER` | `contact@f2yapps.com`                   |
| `SMTP_PASS` | the password of that mailbox            |
| `MAIL_TO`   | `contact@f2yapps.com`                   |

Then deploy again (`vercel --prod`) so the settings take effect. Until they're set, the form tells students online submissions aren't switched on yet.

The server defaults are `mail.privateemail.com` on port 465. To use another mail provider, also set `SMTP_HOST` and `SMTP_PORT`.

### 3. Add DNS records at Namecheap

| Type     | Host                | Value         |
|----------|---------------------|---------------|
| A Record | `scholarbridge`     | `76.76.21.21` |
| A Record | `www.scholarbridge` | `76.76.21.21` |

These are the records Vercel asked for when the domains were added. HTTPS is set up automatically once the records resolve.

### 4. Test it

Send one request with a small PDF, and one with no documents, and check that the email arrives at contact@f2yapps.com.

## Testing without sending mail

Set `MAIL_DRY_RUN=1` to build the email without sending it. Its subject is printed in the log.

## Adding your photo

Put a square photo next to `index.html` (for example `fitsum.jpg`), then in `index.html` replace `<div class="avatar" aria-hidden="true">FT</div>` with `<div class="avatar"><img src="fitsum.jpg" alt="Fitsum Teshome"></div>`.
