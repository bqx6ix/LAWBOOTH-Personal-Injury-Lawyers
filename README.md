# Law Booth Personal Injury Website

A lightweight, responsive, multi-page static website for Law Booth Professional Corporation. Built for GitHub and Cloudflare Pages. No framework, build command, or package installation is required.

## Pages included
- Home / personal injury overview (`index.html`)
- Personal injury services
- Car accidents
- Slip and fall
- Motorcycle accidents
- Pedestrian and cyclist injuries
- Dog bites and animal injuries
- About Law Booth
- FAQs
- Contact
- Privacy notice
- Legal disclaimer

## Deploy to Cloudflare Pages
1. Create a GitHub repository and upload the contents of this folder (not the parent folder).
2. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repository. Choose **None** as the framework preset.
4. Leave the build command blank. Set the build output directory to `/` (or the repository root, depending on the Cloudflare setup screen).
5. Deploy. Attach `lawbooth.ca` and `www.lawbooth.ca` in Cloudflare Pages custom domains, and select one canonical host with a redirect.

## Configure the contact form (required before launch)
The contact form uses a Cloudflare Pages Function at `functions/api/contact.js` and the Resend email API. In Cloudflare Pages project settings, add these environment variables / secrets for Production (and Preview if needed):
- `RESEND_API_KEY` — Resend API key (secret)
- `CONTACT_TO` — destination inbox, e.g. `baqa@lawbooth.ca`
- `CONTACT_FROM` — verified sender address on a domain configured in Resend, e.g. `Website inquiries <website@lawbooth.ca>`

Verify the sending domain in Resend before enabling the form. Test delivery, spam handling and replies before publishing. The form sends the visitor's email as `reply_to`. If not configured, the form displays a phone/email fallback message.

## Before launch — important review
- Confirm the firm's preferred contact email and whether the initial case review is free.
- Confirm that the practice is currently accepting each listed category of personal injury matter. Remove any category that is not within the firm's competence or capacity.
- Have Ontario counsel review all legal copy, limitation-period statements, fee language, advertising compliance, privacy notice and intake workflow before publication.
- Add approved firm photography. The current hero/section photos are remote Unsplash image URLs and can be replaced with licensed firm photography in `assets/styles.css`.
- Add the final approved logo if you have a vector logo; the current wordmark and favicon are text-based placeholders.
- Set up a secure document transfer process. Do not invite clients to send sensitive records through the general inquiry form.
- Confirm the canonical domain and existing URL redirects before replacing the current Squarespace site. Preserve important old URLs with redirects to relevant new pages.

## Editing
- Global styles: `assets/styles.css`
- Navigation, footer and mobile menu: `assets/site.js`
- Contact form behavior: `assets/form.js`
- Contact email handler: `functions/api/contact.js`
- Each page is a normal HTML file. Edit its title, meta description and page content directly.

## Notes
This package is a static website plus one serverless contact endpoint. No client-side framework, database, analytics, ad trackers or external form service is included. Google Fonts and Unsplash photos are remote assets; the site still works if fonts fall back or photos cannot load.
