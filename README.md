# Amanuel Nahusenay — Portfolio

A responsive, multi-page portfolio built with **Vue 3, Vue Router, Vite, JavaScript, Node.js, and Express**.

## Pages

- Home (`/`)
- About (`/about`)
- Projects (`/projects`)
- Skills (`/skills`)
- Contact (`/contact`)

The site includes a persistent dark/light theme switcher. The selected theme is saved in local storage.

## 1. Requirements

Install Node.js 18 or newer:

```bash
node -v
npm -v
```

## 2. Install and run

```bash
npm install
npm run dev
```

Open the local address Vite prints, usually `http://localhost:5173`.

Run the API in another terminal:

```bash
npm run server
```

## 3. Production

```bash
npm run build
npm start
```

The Express server serves the built Vue app and the `/api/contact` endpoint.

## 4. Enable contact-form email

Copy `.env.example` to `.env` and add SMTP credentials:

```env
PORT=3000
SMTP_HOST=
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=
SMTP_PASS=
CONTACT_TO=
CONTACT_FROM=
```

Keep `.env` private. Never commit it to GitHub. Without SMTP settings, the site still works, but the form cannot deliver email.

## 5. Personalize

Update details in the relevant page under `src/pages/`:

- Replace the generic LinkedIn link in `Contact.vue` with your actual profile.
- Check project descriptions and technology lists so they accurately reflect each project's current state.
- Update social links and contact details as needed.

## 6. Deployment

For a single-service Node host:

- Build command: `npm install && npm run build`
- Start command: `npm start`

For Vercel, deploy the Vue frontend as a Vite app and move the contact endpoint to a Vercel serverless function or a separate API host. The included Express server is intended for a persistent Node host.

## Structure

```text
amanuel-portfolio/
├── public/
├── server/
│   └── index.js
├── src/
│   ├── pages/
│   │   ├── Home.vue
│   │   ├── About.vue
│   │   ├── Projects.vue
│   │   ├── Skills.vue
│   │   └── Contact.vue
│   ├── App.vue
│   ├── main.js
│   ├── router.js
│   └── style.css
├── package.json
├── vite.config.js
└── README.md
```
