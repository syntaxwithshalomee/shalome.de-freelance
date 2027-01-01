# Shalome Zivanai · Freelance Web Design & Development

Portfolio website for Shalome Zivanai, a freelance web designer and developer in Bonn, Germany, studying Cybersecurity.

**Live site:** https://syntaxwithshalomee.github.io/shalome.de-freelance/

## What's inside

| File | Purpose |
|---|---|
| `index.html` | The website (content and styles) |
| `main.js` | 3D network globe, tilt effects, mobile menu, contact form |
| `thanks.html` | Shown after the contact form is sent without JavaScript |
| `profile.jpg` | Profile photo (compressed for fast loading) |
| `resume.pdf` | CV, opened by the "View my CV" buttons |

## Built with security in mind

- Strict Content-Security-Policy: no inline scripts, no third-party scripts
- Referrer policy, `rel="noopener noreferrer"` on external links
- Contact form with a spam honeypot and length limits, sent over HTTPS via FormSubmit
- 3D animations respect the visitor's *reduce motion* setting and pause when off-screen

## Updating

- **CV:** replace `resume.pdf` (keep the exact file name).
- **Photo:** replace `profile.jpg` (portrait, about 720×964 px).
- Push to `main` and GitHub Pages republishes automatically within a minute or two.
