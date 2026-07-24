# Vote for Hardik Behal — Campaign Site

A scroll-driven, mobile-first campaign site with a 3D signature seal, a
podium-photo reveal, your manifesto, and a feedback form that saves to a
real (tiny) database you can view yourself.

---

## 0. What you need installed first

- **Node.js** (v18 or newer). Download from https://nodejs.org — install
  the "LTS" version. VS Code does not include this, so install it separately.
- **VS Code** (you already have this).

---

## 1. Where to put these files

1. Unzip the project you were given. You'll get a folder called
   `hardik-campaign/`.
2. Open VS Code → `File > Open Folder…` → select `hardik-campaign/`.
3. You should see this structure in the Explorer sidebar:

```
hardik-campaign/
├── index.html
├── package.json
├── src/               ← the website (React + 3D)
│   ├── components/
│   └── lib/
├── public/assets/      ← your photo goes here
└── server/             ← the feedback backend + database
```

Nothing needs to be moved around — just open the whole folder as-is.

---

## 2. Add your photo cutout

The site expects a **transparent-background PNG** of you at:

```
public/assets/hardik-cutout.png
```

A placeholder image is already sitting there so the site works immediately —
replace that file with your real one.

**Fastest way to get the cutout (free, ~30 seconds):**
1. Go to https://remove.bg
2. Upload your podium photo.
3. Download the result as a PNG (it will already have a transparent background).
4. Optional but recommended — for the "make me look good" lighting boost,
   open the PNG in the free web app https://photopea.com and apply:
   - `Image > Adjustments > Brightness/Contrast` → +8 brightness, +12 contrast
   - `Image > Adjustments > Vibrance` → +15
5. Save it, rename it to `hardik-cutout.png`, and drop it into `public/assets/`,
   replacing the placeholder.

The site already applies extra polish in code (a soft drop shadow, a warm
glow, and a subtle brightness/contrast lift) via the `.photo-cutout` CSS
class in `src/index.css` — so even a decent cutout will look premium once
it's in place. Tweak the numbers in that file any time.

---

## 3. Run the website (frontend)

In VS Code, open a terminal: `Terminal > New Terminal`. Then:

```bash
npm install
npm run dev
```

Open the link it prints (usually `http://localhost:5173`) in your browser.
To preview exactly how it feels on a phone, open Chrome DevTools
(`F12` → the phone icon) and pick an iPhone or Pixel size.

---

## 4. Run the feedback database (backend)

Open a **second** terminal in VS Code (`+` icon in the terminal panel), then:

```bash
cd server
npm install
cp .env.example .env
```

Open the new `server/.env` file and change `ADMIN_TOKEN` to a password only
you know. Then start it:

```bash
npm run dev
```

You'll see:

```
Feedback server running at http://localhost:4000
Admin viewer:            http://localhost:4000/admin
```

Keep this terminal running while you use the site — the feedback form on
the website talks to this server.

### How the database works

Every submission is saved as one entry in a plain file:

```
server/data/feedback.json
```

You can literally open that file in VS Code any time to read every
response — no separate database software required.

### Viewing responses in a nicer table

1. Go to `http://localhost:4000/admin` in your browser.
2. Type in the admin token you set in `server/.env`.
3. Click **View** — you'll see every submission (name, batch, message,
   timestamp) in a table.

---

## 5. Putting it live (so classmates can actually visit it)

You need to host two things: the website, and the small feedback server.

**Website (free):**
- Push this folder to GitHub, then import it on https://vercel.com or
  https://netlify.com — both auto-detect Vite and deploy in one click.

**Feedback server (free tier works fine):**
- Deploy the `server/` folder to https://render.com (New → Web Service →
  point it at the `server` folder, build command `npm install`, start
  command `npm run dev`). Set the `ADMIN_TOKEN` environment variable there
  too.
- Copy the URL Render gives you (e.g. `https://your-app.onrender.com`).
- Back in the website project, create a file called `.env` (same folder as
  `package.json`) with:
  ```
  VITE_API_URL=https://your-app.onrender.com
  ```
- Redeploy the website — the form will now save to your live server.

---

## 6. Project structure reference

| File | What it does |
|---|---|
| `src/components/Hero.jsx` | The empty opening screen with drifting ambient particles |
| `src/components/PhotoReveal.jsx` | Your podium cutout emerging on scroll |
| `src/components/Seal3D.jsx` | The rotating 3D gold/green seal (the signature element) |
| `src/components/VoteSection.jsx` | The big "VOTE FOR HARDIK BEHAL" 3D wordmark |
| `src/components/QualitiesSection.jsx` | Your 4 manifesto points |
| `src/components/FeedbackForm.jsx` | The feedback form at the end |
| `server/index.js` | The backend that saves feedback to `server/data/feedback.json` |
| `server/public/index.html` | The password-protected page for reading feedback |

Colors, fonts, and spacing tokens live in `tailwind.config.js` if you want
to adjust the palette (currently a deep ink background with a gold + SOIL-green
accent, echoing your podium's own logo).
