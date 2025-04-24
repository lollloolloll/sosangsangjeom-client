#
# nextJS dockerFile
# https://github.com/vercel/next.js/blob/canary/examples/with-docker/Dockerfile
#

FROM node:20-alpine AS base

# Install dependencies only when needed
FROM base AS deps
# Check https://github.com/nodejs/docker-node/tree/b4117f9333da4138b03a546ec926ef50a31506c3#nodealpine to understand why libc6-compat might be needed.
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Install dependencies based on the preferred package manager
COPY package*.json ./

RUN npm config set registry https://registry.npmjs.org/
RUN npm ci --platform=linuxmusl --arch=x64 --legacy-peer-deps

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app

# 변수 선언(--build-arg BUILD_STAGE=xxx)
ARG BUILD_STAGE=prod
# RUN echo BUILD_STAGE is $BUILD_STAGE

COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build:$BUILD_STAGE

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

# 변수 선언(--build-arg BUILD_STAGE=xxx)
ARG BUILD_STAGE=
RUN echo BUILD_STAGE is $BUILD_STAGE

# Uncomment the following line in case you want to disable telemetry during runtime.
# ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder --chown=nextjs:nodejs /app/env/.env ./.env
COPY --from=builder --chown=nextjs:nodejs /app/env/.env.$BUILD_STAGE ./.env.production
COPY --from=builder --chown=nextjs:nodejs /app/public ./public


# Set the correct permission for prerender cache
RUN mkdir .next
RUN chown nextjs:nodejs .next

# Automatically leverage output traces to reduce image size
# https://nextjs.org/docs/advanced-features/output-file-tracing
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone/.next ./.next
COPY --from=builder --chown=nextjs:nodejs /app/./node_modules/@img ./node_modules/@img

USER nextjs

# EXPOSE 80

# server.js is created by next build from the standalone output
# https://nextjs.org/docs/pages/api-reference/next-config-js/output
ENV NODE_ENV=production
ENV PORT=80
# ENV HOSTNAME="0.0.0.0"
CMD ["node", "server.js"]