# PET Connect — website (Bangla + English)

Public website for PET Connect, a proposed PET bottle collection connection initiative in Mohakhali, Dhaka, led by Ismat Jahan. Plain HTML, CSS and JavaScript: no build step, no database, no passwords or keys.

The site opens in **Bangla**. Visitors switch to **English** with the button at the top right, and the site remembers their choice. A link can also force a language, for example `index.html?lang=en`.

## Publish on GitHub Pages

1. On github.com, signed in as the owner account, click **+ → New repository**. Name it `pet-connect`, set it to **Public**, and leave every "Add" option unticked. Click **Create repository**.
2. Click **uploading an existing file**. Open this `PET_Connect` folder, select **everything inside it** (including the `assets` folder and the hidden `.nojekyll` file) and drag it into the browser. `index.html` must sit at the top level of the repository, not inside a folder. Click **Commit changes**.
3. Open **Settings → Pages**. Under "Build and deployment" choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
4. After 1–2 minutes the site is live at **https://ismatbd26-jpg.github.io/pet-connect/**.

If you name the repository something other than `pet-connect`, replace `pet-connect` with the new name in `sitemap.xml`, `robots.txt`, `404.html`, and the `canonical` and `og:` lines at the top of each `.html` file.

**Hidden file note:** on Windows, `.nojekyll` may be hidden. If it didn't upload, create it in GitHub with **Add file → Create new file**, name it `.nojekyll`, leave it empty and commit.

## Help Google find the site (free)

1. Go to https://search.google.com/search-console and add the site address.
2. Verify ownership with the **HTML file** method: download Google's file and upload it to the repository like the other files.
3. Under **Sitemaps**, submit `sitemap.xml`.
4. Under **URL inspection**, paste the home page address and click **Request indexing**.
5. Put the address on LinkedIn, email signatures and project profiles. Links from other sites help most.

## Files

| File | What it is |
|---|---|
| `index.html` | Home: contains every section |
| `survey.html` + `survey.js` | Survey with a “Did you know?” fact after each answer, bottle guide and bottle calculator. Questions and facts are edited in `survey.js` |
| `setup/google-sheet-script.txt` | Script that saves survey answers to a Google Sheet (see below) |
| `purpose.html`, `community.html`, `about.html`, `journal.html`, `location.html`, `support.html` | Individual pages |
| `content.js` | **Edit this** for contact details and journal entries |
| `styles.css` | Look and layout |
| `app.js` | Language switch, menu, journal filters, enquiry form, map |
| `assets/hero.jpg`, `assets/bottles.jpg` | Main images (AI-generated concept images) |
| `assets/social.jpg` | Preview image shown when the link is shared on Facebook, LinkedIn or WhatsApp |
| `sitemap.xml`, `robots.txt` | Help search engines find every page |
| `favicon.svg`, `404.html`, `.nojekyll` | Browser tab icon, "page not found" page, GitHub Pages setting |

## Collect survey answers and enquiry messages in a Google Sheet (free, about 5 minutes)

The survey works for visitors straight away, but answers are only saved once this is set up. Answers are anonymous: no names, phone numbers or emails are asked for.

1. Signed in to Google as the project owner, create a new Google Sheet named `PET Connect survey`.
2. In the sheet, open **Extensions → Apps Script**. Delete what is there, paste everything from `setup/google-sheet-script.txt`, and click **Save**.
3. Click **Deploy → New deployment**. Choose type **Web app**. Set **Execute as: Me** and **Who has access: Anyone**. Click **Deploy** and allow the permissions Google asks for.
4. Copy the **Web app URL** (it starts with `https://script.google.com/macros/s/`).
5. In GitHub, open `content.js`, click the pencil icon, paste the URL between the quotes of `surveyEndpoint: ""`, and commit.
6. Take the survey once on the live site. A new row should appear in the **Responses** tab within a few seconds.

Survey answers go to the **Responses** tab and messages from the Get involved form go to the **Enquiries** tab (name, email, interest, message). Until the URL is set, the form falls back to downloading a draft. If you already deployed the old script, paste the new one, then use **Deploy → Manage deployments → pencil → New version → Deploy** so the URL stays the same.

Each survey row holds the time, the answer codes for the nine questions and the language used. To analyse, use a pivot table or **Insert → Chart** in Google Sheets. The URL is public in the website code, so anyone could send junk rows; check for odd bursts before reporting numbers.

## Edit survey questions and facts

Open `survey.js`. Each question has its Bangla and English text, its options (`[code, Bangla, English]`) and the fact shown after it, with a source link. Keep option codes unchanged once answers are being collected, so old and new rows match. Only add facts you have checked against the source.

## Edit page text

Every sentence appears twice, side by side, once per language:

```html
<span class="bn" lang="bn">বাংলা লেখা</span><span class="en" lang="en">English text</span>
```

Change the text between the tags and keep both versions. On GitHub, open the file, click the pencil icon, edit, then **Commit changes**; the live site updates within a couple of minutes.

The Home page repeats the sections of the other pages. When you change shared text, change it in `index.html` **and** in the matching page.

## Add a WhatsApp button, phone number or public email

Open `content.js` and fill in any of these. Leave them as `""` to keep them hidden.

```js
contactEmail: "petconnect.mohakhali@gmail.com", // form opens the visitor's email app
whatsapp: "8801XXXXXXXXX",                      // digits only, country code first, no + or spaces
phone: "+8801XXXXXXXXX",                        // shows a "Call" button
```

Only use details you are happy for anyone on the internet to see; a separate project number and email are better than personal ones. Without an email, the enquiry form downloads a text draft to the visitor's phone or computer and clearly says it has **not** been sent.

## Add journal, newsletter or policy entries

In `content.js`, copy an existing entry inside `posts: [ ... ]` and change it. Put the newest first.

```js
{
  category: "Policy watch",          // "Project update", "Newsletter" or "Policy watch"
  status: "Adopted decision",         // Policy watch only: "Background information", "Proposed policy" or "Adopted decision"
  date: "2027-01-20",                 // YYYY-MM-DD, or "" if undated
  title: "English title",       title_bn: "বাংলা শিরোনাম",
  summary: "One or two sentences.", summary_bn: "এক-দুই বাক্যের সারসংক্ষেপ।",
  body: "Full text. Use \n for a new paragraph.",
  body_bn: "পুরো লেখা। নতুন অনুচ্ছেদের জন্য \n ব্যবহার করুন।",
  sourceLabel: "Read the official notice", sourceLabel_bn: "দাপ্তরিক নোটিশ পড়ুন",
  sourceUrl: "https://..."            // must start with https://
},
```

Keep the commas between entries. If a Bangla field is empty, the English text is shown. Publish only verified news and link the official source. Publishing an entry does not email anyone; the site has no subscription list.

## Replace images

Upload a new image into `assets/` with the **same file name** (`hero.jpg` or `bottles.jpg`), and GitHub will replace the old one. Keep images under about 300 KB so the site stays fast on mobile data (squoosh.app can shrink them). If you use a real photograph, update the caption and remove "AI-generated concept image". Only show people, collectors or shops with their consent.

## Preview on your computer

Open `index.html` in a browser. The map and "Use my location" need internet access, and location only works on the live https site.

## Keep private

Questionnaires, survey answers, stakeholder or buyer/seller lists, private phone numbers, prices, fees, revenue figures and financial analysis must never go into this repository. Everything in a public GitHub repository can be seen by anyone, even if no page links to it.
