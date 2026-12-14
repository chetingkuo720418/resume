# Che-Ting Kuo — Engineering Portfolio

A static portfolio in English and Japanese. Open `index.html` directly in a browser to preview it. The site needs no build step.

- `index.html` and `profile.html` render the profile. The main domain opens on the profile.
- `work.html` contains the featured-project carousel and filterable index. All nine projects have their own case page.
- `profile.html` and `contact.html` contain the biography and contact links.
- `js/main.js` contains translations and gallery behavior. `css/style.css` contains the responsive layout.

## Deployment

The live site at **chetingkuo.com** is deployed through GitHub Pages. Preview and verify changes locally, commit the intended site files, then push the commit to the branch configured as the GitHub Pages publishing source. After the Pages deployment succeeds, verify the live site. Keep the custom domain in `CNAME`.

If the local checkout has no Git remote, verify the publishing repository and branch before configuring a remote and pushing.

When changing the shared stylesheet or script, bump its `?v=` value in every HTML page so deployed HTML loads the matching asset through the CDN.
