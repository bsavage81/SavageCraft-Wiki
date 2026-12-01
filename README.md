# SavageCraft Wiki

Public player documentation for the SavageCraft Minecraft Bedrock addon. GitHub Pages publishes the static site from the root of the main branch.

## Update the wiki

1. In the SavageCraft addon checkout, update the wiki against the intended released addon source. Follow wiki/README.md, run node wiki/build.mjs and node wiki/verify.mjs, and review the generated guide.
2. Bring the reviewed sections into their matching files under `site-src/` and copy any referenced images into `assets/`. Keep section and entry IDs stable for inbound links. The section sources use `assets/` paths and bare hash links. The build resolves these for each standalone page.
3. Run `node scripts/build.mjs`. Review the generated home, topic pages, site-wide search, and redirects for previously shared hash links.
4. Commit both the source and generated files to `main` and verify GitHub Pages deployment.

The first deployment uses the wiki snapshot at SavageCraft commit [78720daa60](https://github.com/bsavage81/SavageCraft/tree/78720daa60/wiki), which matches the previously hosted player content. The site is published at [SavageCraft Wiki](https://bsavage81.github.io/SavageCraft-Wiki/).
