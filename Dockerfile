# syntax=docker/dockerfile:1
#
# Runtime-only image: the Next.js app is built LOCALLY first
# (`npm run build`, which is fast and native), then this image just
# packages the standalone output and runs it. So `docker build` is a
# handful of quick file-copies — no slow in-container compile.
#
# Build sequence is wired up in the Makefile: `make docker-run`.

FROM node:22-slim AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

# Prebuilt Next.js standalone server + assets (produced by `npm run build`)
COPY .next/standalone ./
COPY .next/static ./.next/static
COPY public ./public

EXPOSE 3000
CMD ["node", "server.js"]
