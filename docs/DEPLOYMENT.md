# Portfolio Deployment Guide

This document covers production deployment options for the `premium-portfolio` project.

## 1) Prerequisites

- Node.js 20+
- npm 10+
- Git repository configured

## 2) Local Build Verification

```bash
npm install
npm run build
npm run start
```

If build passes, open `http://localhost:3000`.

## 3) Deploy to Vercel (Recommended)

1. Push `premium-portfolio` to GitHub.
2. Sign in to Vercel and import the repository.
3. Framework preset: `Next.js` (auto-detected).
4. Build command: `npm run build`.
5. Output setting: default for Next.js.
6. Deploy.

### Optional Vercel settings

- Node version: `20.x`
- Enable preview deployments for each branch.
- Add custom domain and SSL from Vercel dashboard.

## 4) Deploy to Netlify

Use Netlify only if your account supports current Next.js adapter behavior.

- Build command: `npm run build`
- Publish directory: `.next`
- Ensure Next.js runtime/plugin is enabled in Netlify UI.

## 5) Deploy via Docker

Create a Dockerfile (example):

```dockerfile
FROM node:20-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM node:20-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/package.json ./package.json
COPY --from=deps /app/node_modules ./node_modules
EXPOSE 3000
CMD ["npm", "run", "start"]
```

Build and run:

```bash
docker build -t premium-portfolio .
docker run -p 3000:3000 premium-portfolio
```

## 6) Post-Deployment Checklist

- Verify all sections render correctly on desktop/mobile.
- Test smooth scrolling and active nav states.
- Confirm animations degrade correctly with `prefers-reduced-motion`.
- Validate contact form API route (`/api/contact`).
- Check image optimization and Lighthouse performance.

## 7) Content Updates

All portfolio content is centralized in:

- `data/portfolio.ts`

Update this file and redeploy.
