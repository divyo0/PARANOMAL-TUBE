# PARANOMAL TUBE V13

An original single-player WebGL survival horror game by DM. Four survivors, twelve worlds and thirty-nine floors. Best played in a desktop browser with hardware acceleration, a keyboard, a mouse and headphones.

## Updating from V12

Extract the archive outside the repository. Copy public and check.cjs into the root of your existing repository on the deployment branch. Run `node check.cjs` from that root. The 12 Ultra texture packs are unchanged from V12. The new index includes the audio, code and 3D scenes. The checker verifies this specific build, so update its reference hashes after editing any published file yourself.

## Deploy on Render

1. Keep `public/`, `check.cjs` and this file together at the root of the GitHub repository. Preserve the capital U in `public/Ultra/`.
2. Connect the repository to a Render Static Site and choose the branch containing these files.
3. Leave Root Directory empty. Set Build Command to `node check.cjs` and Publish Directory to `public`. Deploy the static site.

The game is prebuilt. The build command checks that the game and all twelve Ultra scripts are present. Only the public folder needs to be served. No environment variables, database or separate backend are required. The three Ultra files for a setting load when its level opens.

## Play

In V13, pick up the stone by the B1 field kit with X. Select it with 6. Throw with R or right-click at the red target, then use X to take the fragment. Retrieve the stone on the floor or return to the stand. Only headshots stun, for five seconds. The kit gives four starter bolts once. Use 2 for the crossbow. Four spares appear on beds, desks, tables or the solved clock. M shows the remaining balance. In Settings you can turn off flicker, music clips or scares. The creator supplied the audio. Check permissions for publication or streaming. Every recording included in the page is delivered to the browser even if muted.

Choose a survivor and world. Try Practice first. Click inside the scene to capture the mouse. Use WASD to move, M for the map, X to interact, H to hide, F for the flashlight and Esc to pause. Click a drawer to open it and drag a door to move it.

Saves stay in that browser on that site. Local Windows progress does not automatically transfer to the hosted URL. Keep the original Windows package separately for source files, tests and the offline launcher.
