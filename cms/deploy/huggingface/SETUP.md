# WOA Admin for free: Hugging Face + Neon + Cloudinary

The admin runs in a free Hugging Face Space. It sleeps after 2 days without visits, and the first visit after that takes about a minute.
The Space has no lasting disk, so the database is on Neon (free Postgres) and uploads are on Cloudinary (free plan). No card is needed.

1. **Neon** (https://neon.tech): Create project (region Frankfurt), then copy the Connection string.
2. **Cloudinary** (https://cloudinary.com): Dashboard, then copy Cloud name, API key and API secret.
3. Put these values and your email into `cms/.env.huggingface`. That file is not in git, and the Strapi keys are already generated in it.
4. Copy the content and files from this computer, once. In `cms/`, with the local Strapi stopped, run `npm run push-hosted`.
5. **Hugging Face** (https://huggingface.co):
   - Create a new Space: SDK Docker, Blank, Public.
   - Add this folder's `Dockerfile` and `README.md` to the Space.
   - In Settings, under Variables and secrets, add a New secret named `WOA_ENV` and paste the whole content of `cms/.env.huggingface`.
6. Open `https://<owner>-<space>.hf.space/admin` and log in with `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD`. Change the password after the first login.

To use new code from GitHub, go to Space Settings and choose Factory rebuild.
