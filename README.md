# [bevz.dev](https://bevz.dev/)

I’m Aleksey Bevz, a Senior DevOps / Platform Engineer. I helped build an
on-premises Kubernetes platform and was responsible for it in production for
over four years. My [profile](https://bevz.dev/cv/) covers that work and
includes my contact details.

The [projects](https://bevz.dev/projects/) below come from my personal lab
and demos. They show how I provision infrastructure and check which container
images can run in Kubernetes.

## Engineering examples

- [democicd](https://github.com/abevz/democicd) shows how a GitLab CI pipeline
  scans and signs an image and how a deployment pins it by digest.
- [Platform-IaC-GitOps](https://github.com/abevz/platform-iac-gitops) shows how
  Argo CD deploys lab applications and Kyverno checks images at admission.
- [Platform-IaC](https://github.com/abevz/platform-iac) shows how I use OpenTofu
  and Ansible to provision the Kubernetes lab on Proxmox.

## Run locally

The site uses Astro, TypeScript and Markdown. With Node.js 22.12 or later
and npm, run the following commands from the repository root.

```bash
npm install
npm run dev
```

To build the static site in `dist/` and preview it locally, run the following
commands after stopping the development server.

```bash
ASTRO_TELEMETRY_DISABLED=1 npm run build
npm run preview
```

## Site content

- [Pages](src/pages/) define the routes and [data modules](src/data/) supply
  the profile, projects and skills.
- [Engineering notes](https://bevz.dev/notes/) use the
  [notes index](src/data/notes.ts) and [Markdown articles](src/content/notes/).
- Cloudflare Pages serves the site. The [privacy policy](https://bevz.dev/privacy/)
  describes Cloudflare Web Analytics and the fonts served by bevz.dev.
