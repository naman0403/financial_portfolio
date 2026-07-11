# Dinesh Singh Portfolio

A production-ready single-page portfolio website for Dinesh Singh, Investment & Insurance Distributor, GROW WEALTH.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Edit Advisor Information

Most editable content lives in:

```text
data/siteData.js
```

Update the advisor name, job title, phone number, WhatsApp number, email, location, biography, services, experience, certifications, and disclaimer there.

## Replace The Advisor Photograph

The advisor image is referenced from:

```text
public/images/advisor-photo.png
```

Replace that file with a new photograph, or add a new image under `public/images/` and update `advisor.image` in `data/siteData.js`.

## Update WhatsApp

In `data/siteData.js`, update:

```js
whatsappNumber: "919876556180"
```

Use the country code and number only. Do not include `+`, spaces, or dashes. The pre-filled message is also editable through `whatsappMessage`.

## Deploy On Vercel

1. Push the project to a Git repository.
2. Import the repository in Vercel.
3. Keep the default Next.js settings.
4. Deploy.

The project uses no backend, database, login, or server-only configuration, so it is ready for direct Vercel deployment after content is updated.
