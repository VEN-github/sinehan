# SINEHAN

Embark on a cinematic journey with our app: your exclusive portal to movie magic, packed with ratings, reviews, and all the film info you crave. Elevate your movie experience today!

## Tech Stack

- [Nuxt 3](https://nuxt.com/)
- [shadcn-vue](https://www.shadcn-vue.com/)
- [VueFire](https://vuefire.vuejs.org/)
- [Firebase](https://firebase.google.com/)

## Project Setup

### Clone the project

```bash
git clone https://github.com/VEN-github/sinehan.git
```

### Go to the project directory

```bash
cd sinehan
```

### Copy the `.env.example` and named it `.env`.

> This contains the environment variables such as **API Endpoint**, **API Key**, and **API Access Token** from [Firebase](https://firebase.google.com/) & [TMDB](https://www.themoviedb.org/).

```terminal
cp .env.example .env
```

### Install dependencies

```sh
npm install
```

### Compile and Hot-Reload for Development

Start the development server on `http://localhost:3000`:

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```

## Deploy to Cloudflare Pages

Use `npm run build` as the build command and `dist` as the output directory, then deploy with:

```sh
npx wrangler pages deploy dist/
```

Firebase Auth runs in the browser on Cloudflare Pages. Server-side Firebase Admin session cookies
are disabled, so the Worker cannot identify the signed-in user during SSR. Do not configure
`GOOGLE_APPLICATION_CREDENTIALS` for this deployment; Firebase client settings and the TMDB
variables from `.env.example` are still required.
