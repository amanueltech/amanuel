# Amanuel Nahusenay | Personal Portfolio

A modern, responsive, multi-page personal portfolio built with Vue 3 and Vite. It showcases my projects, technical skills, background, and provides a way to get in touch.

🌐 **Live Website:** https://amanuel-nahusenay.vercel.app

## ✨ Features

- Responsive design for desktop and mobile devices.
- Multiple pages with Vue Router.
- Dark and light themes with saved preferences.
- Projects showcase with descriptions and technologies.
- Dedicated skills and about pages.
- Functional contact form with email delivery.
- Serverless backend API.
- Clean and simple user interface.

## 🛠️ Technologies

**Frontend**
- Vue 3
- Vue Router
- JavaScript
- Vite
- CSS
- Lucide Icons

**Backend & Services**
- Vercel Serverless Functions
- Resend Email API

**Deployment**
- Vercel
- GitHub

## 📄 Pages

| Page | Route | Description |
|---|---|---|
| Home | `/` | Introduction and overview |
| About | `/about` | Personal background |
| Projects | `/projects` | Selected projects |
| Skills | `/skills` | Technical skills |
| Contact | `/contact` | Contact form and social links |

## 🚀 Getting Started

### Requirements

- Node.js 18 or newer
- npm

Check your installed versions:

```bash
node -v
npm -v
```

### Installation

Clone the repository:

```bash
git clone https://github.com/amanueltech/amanuel.git
```

Navigate to the project directory:

```bash
cd amanuel
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL provided by Vite.

## 📧 Contact Form Configuration

The contact form uses Resend for email delivery through a Vercel serverless function.

Configure these environment variables in your Vercel project settings:

```env
RESEND_API_KEY=your_resend_api_key
CONTACT_TO=your_email@example.com
CONTACT_FROM=your_verified_sender@example.com
```

Make sure your sender domain is verified with Resend.

Never commit private API keys or credentials to GitHub.

## 📦 Build

To create a production build:

```bash
npm run build
```

The generated files will be available in the `dist/` directory.

## ☁️ Deployment

The project is deployed on Vercel.

- Frontend: Vercel
- Backend: Vercel Serverless Functions
- Email delivery: Resend

Push changes to the connected GitHub repository to trigger a new deployment automatically.

## 📁 Project Structure

```text
amanuel/
├── api/
│   ├── contact.js
│   └── health.js
├── public/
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
├── package-lock.json
├── vite.config.js
└── README.md
```

## 👨‍💻 Author

**Amanuel Nahusenay**

- GitHub: https://github.com/amanueltech
- Portfolio: https://amanuel-nahusenay.vercel.app

---

⭐ Thanks for visiting my repository!
