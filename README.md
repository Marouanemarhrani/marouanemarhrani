# marouanemarhrani

Personal portfolio website for Marouane Marhrani.

## Description

A modern, responsive developer portfolio built to present profile information, skills, projects, education, experience, contact links, a professional photo, and a downloadable CV.

## Technologies Used

- React
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React
- Docker
- Nginx

## Installation

```bash
npm install
```

## Run

```bash
npm run dev
```

Open the Vite URL shown in the terminal, usually `http://localhost:5173`.

## Build

```bash
npm run build
```

## Docker Deployment

Build and run locally:

```bash
docker compose up -d --build
```

The app will be available on:

```text
http://localhost:8080
```

## VPS Deployment Notes

This project is ready for a Docker-based VPS deployment.

Before starting the container on the VPS, create a private assets folder:

```bash
mkdir -p deploy-assets
```

Place these files manually on the VPS:

```text
deploy-assets/profile.png
deploy-assets/cv.pdf
```

These files are intentionally ignored by git and are mounted into the Nginx container by `docker-compose.yml`.

Run:

```bash
docker compose up -d --build
```

The container exposes the portfolio on port `8080`. Point your VPS reverse proxy or Hostinger panel to:

```text
http://127.0.0.1:8080
```

For Nginx on the VPS, make sure clean URLs fallback to the app:

```nginx
location / {
  proxy_pass http://127.0.0.1:8080;
  proxy_set_header Host $host;
  proxy_set_header X-Real-IP $remote_addr;
  proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
  proxy_set_header X-Forwarded-Proto $scheme;
}
```

## Edit Content

Portfolio content is stored in:

```text
src/data/portfolioData.js
```

Static files:

```text
public/profile.png
public/cv.pdf
```

These private files are used locally but should not be committed. For production, use `deploy-assets/profile.png` and `deploy-assets/cv.pdf`.
