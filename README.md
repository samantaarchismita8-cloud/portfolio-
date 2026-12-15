# Archismita Samanta

![Archismita Samanta — Where Technology Meets Creativity](public/images/social.jpg)

A portfolio for the two sides of my work as a Computer Science and Engineering student and a content creator. Explore my coursework through an interactive Quick Sort illustration, browse my original short videos, or download my résumé and creator media kit.

## Stack

Next.js App Router, React, TypeScript, Tailwind CSS, Motion and Lucide. The portfolio builds as a static site. Fonts and artwork are local. No API keys, database or sign-in are required.

## Run locally

Use Node.js 24 and npm. Run the following commands from the directory containing package.json.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). To run the same checks as the included GitHub Actions workflow, use these commands.

```sh
npm run typecheck
npm test
npm run build
```

## Publish from GitHub to Vercel

1. Extract the ZIP. Open the folder containing package.json in a terminal.
2. Create an empty GitHub repository. Leave the README, licence and .gitignore options unchecked.
3. Run these commands, replacing YOUR-USERNAME and the repository name with your destination.

```sh
git init -b main
git add .
git commit -m "Add Archismita Samanta portfolio"
git remote add origin https://github.com/YOUR-USERNAME/archismita-portfolio.git
git push -u origin main
```

4. Open [Vercel New Project](https://vercel.com/new) and import the repository. Keep the root at the folder containing package.json and the Next.js preset. Leave the output directory override disabled. The included vercel.json sets the install and build commands.
5. Select Deploy. Check the site, the résumé and media kit links, then the email draft. Further pushes to the production branch trigger the connected deployment.

For a custom domain, set NEXT_PUBLIC_SITE_URL to the full HTTPS origin and redeploy. Otherwise the site reads the production hostname provided by Vercel, then the deployment URL. The local fallback is localhost. No environment file is needed for a standard Vercel deployment.

The build also produces an out/ folder for static web servers. Serve it at the domain root.

## Content

Edit src/data/portfolio.ts and rebuild. Keep the following media under public/.

- To add an authorised portrait, place a square WebP in public/images and set person.portrait to its path starting with /images/. It replaces the camera hero and About photograph. Leave null for the illustrated version.
- Replace story covers in public/creator-content. For each story use an original post URL or an authorised self-hosted video path. A concept entry opens its pitch. Only mark published work as published when there is a source.
- For the academic project, add repo when a repository is public. Remove demo and set image to display a screenshot instead of the independent TypeScript Quick Sort illustration.
- Add evidence URLs for each achievement or partner. Empty partner lists render no logos. Refresh stats.checked and all counts together.
- Replace PDFs under public/resume when details change. The two included PDFs are standalone snapshots. They do not regenerate on data changes. Set resume or kit to null to display Coming soon.
- For a rebrand, replace public/mark.svg, icon PNGs, manifest.webmanifest and images/social.jpg. DM Sans, Space Grotesk and Instrument Serif come from Fontsource. Caveat is bundled with its OFL licence.

## Credits and updates

The camera collage and gallery covers are concept artwork. The video links open the original posts. A product appearance does not imply a paid partnership. The Quick Sort walkthrough is an independent TypeScript illustration of the algorithm from my C coursework.

When refreshing the audience numbers, check both public profiles and update the snapshot date in src/data/portfolio.ts and the separate media kit PDF.

## Contact

The browser validates inputs, builds an encoded mailto draft and offers a review and copy option. The visitor sends it from their own email client. No submission is stored. No third-party analytics, email keys or server configuration are required.

For direct delivery, deploy a separate HTTPS API or remove static export and add a Next.js server route. Configure a verified sender and server-only mail provider credentials. Validate, limit request size and rate, fix the recipient on the server and use the visitor email only as Reply-To. Return clear errors, retain the draft on failure and show success only after the provider accepts the request.
