# SavageCraft Wiki

Public player documentation for SavageCraft on Coastal Craft. GitHub Pages publishes the static site from the root of the main branch.

## Update the wiki

1. In the SavageCraft addon checkout, update the wiki against the intended released addon source. Follow wiki/README.md, run node wiki/build.mjs and node wiki/verify.mjs, and review the generated guide.
2. Copy the generated index.html, styles.css, app.js and referenced assets into this repository. Keep existing section and entry IDs stable for inbound links. The generated site uses relative asset paths for the GitHub Pages project URL.
3. Review the change, commit to main and verify GitHub Pages deployment, wiki search, images and representative deep links.

The first deployment uses the wiki snapshot at SavageCraft commit [78720daa60](https://github.com/bsavage81/SavageCraft/tree/78720daa60/wiki), which matches the previously hosted player content. The site is published at [SavageCraft Wiki](https://bsavage81.github.io/SavageCraft-Wiki/).
