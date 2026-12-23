# Portfolio

My portfolio: DevOps projects with measured results, and the Flutter apps and backends I build.

**Live: [abhinavrajput.netlify.app](https://abhinavrajput.netlify.app/)**

[![The top of the page: name, links and the path of a release from commit to live](.github/screenshot.png)](https://abhinavrajput.netlify.app/)

## What is on the page

- **How a release travels**: press "Good release" or "Broken release" and watch what happens to it.
- **DevOps projects**, each with a number that was measured:

| Project | Result |
|---|---|
| [GitOps platform](https://github.com/iabhinavrajput/hisaab-bolo-platform) | A broken release is taken back by itself in 21 s |
| [Secure CI/CD pipeline](https://github.com/iabhinavrajput/hisaab-bolo/blob/main/docs/ci-pipeline.md) | High-severity vulnerabilities in the image went from 39 to 3 |
| [Monitoring](https://github.com/iabhinavrajput/hisaab-bolo-monitoring) | When the database stopped, the alert was in Slack after 62 s, and no saved entry was lost |
| [Flutter mobile CI/CD](https://github.com/iabhinavrajput/flutter-mobile-cicd) | A merged change reaches the testers in under 7 minutes |

- **Tools, apps, experience, resume and contact.**

The platform and the monitoring run on a local Kubernetes cluster. The Terraform code for AWS is written and tested, but not applied yet.

## Built with

Plain HTML and CSS and one small script. No framework, no build step, and nothing is loaded from other sites.

| File | What it holds |
|---|---|
| `index.html` | The whole page |
| `assets/css/style.css` | Layout, light and dark theme |
| `assets/js/site.js` | Theme switch, release animation, menu |
| `assets/logos`, `assets/fonts` | Tool logos and the Geist font, with their licences |

The page also works without JavaScript, on phones, and with reduced motion.

## Run it

```bash
git clone https://github.com/iabhinavrajput/portfolio.git
cd portfolio
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open http://localhost:8000.

## Publish it

Netlify publishes `main`: a merged pull request goes live by itself. Every open pull request gets a preview of its own.
