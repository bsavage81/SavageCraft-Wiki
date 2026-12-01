# SavageCraft Wiki

Public player documentation for the SavageCraft Minecraft Bedrock addon. GitHub Pages publishes the static site from the root of the main branch.

## Update the wiki

1. In the SavageCraft addon checkout, update the wiki against the intended released addon source. Follow wiki/README.md, run node wiki/build.mjs and node wiki/verify.mjs, and review the generated guide.
2. Bring the reviewed guide sections and their referenced assets into this repository's `index.html` and `assets/`. Keep section and entry IDs stable for inbound links. The site shell, `styles.css`, and official SavageCraft pack emblem are maintained in this repository. Review changes to the generated `app.js` before copying them over.
3. Review the change, commit to main and verify GitHub Pages deployment, wiki search, images and representative deep links.

The first deployment uses the wiki snapshot at SavageCraft commit [78720daa60](https://github.com/bsavage81/SavageCraft/tree/78720daa60/wiki), which matches the previously hosted player content. The site is published at [SavageCraft Wiki](https://bsavage81.github.io/SavageCraft-Wiki/).
