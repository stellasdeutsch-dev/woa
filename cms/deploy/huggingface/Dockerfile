# WOA Admin (Strapi) on a free Hugging Face Space (Docker SDK).
# The Space holds only this file and README.md: the code is cloned from GitHub at build time.
# Data lives outside the Space (it has no lasting disk): database on Neon (Postgres), uploads on Cloudinary.
# All secrets come from ONE Space secret, WOA_ENV, holding the lines of an .env file (see cms/README.md).
# New code from GitHub: Space → Settings → Factory rebuild.
FROM node:22-bookworm-slim

RUN apt-get update && apt-get install -y --no-install-recommends git ca-certificates \
  && rm -rf /var/lib/apt/lists/*

# Hugging Face runs the container as user 1000, which is "node" in this image
USER node
WORKDIR /home/node

ARG REPO=https://github.com/stellasdeutsch-dev/woa.git
ARG BRANCH=main
RUN git clone --depth 1 --branch "$BRANCH" "$REPO" app

WORKDIR /home/node/app/cms
RUN npm ci --no-audit --no-fund
ENV NODE_ENV=production \
    HOST=0.0.0.0 \
    PORT=7860 \
    DATABASE_CLIENT=postgres \
    DATABASE_SSL=true \
    STRAPI_TELEMETRY_DISABLED=true
RUN npm run build

EXPOSE 7860
# WOA_ENV (a Space secret) becomes cms/.env when the container starts
CMD ["sh", "-c", "printf '%s\\n' \"$WOA_ENV\" > .env && exec npm run start"]
