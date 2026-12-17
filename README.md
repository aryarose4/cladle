# Cladle

Cladle is a daily game about reconstructing evolutionary trees. This standalone repository is the source for the game.

## Play locally

From this directory, serve the static files with any HTTP server. For example, use the Ruby installation from the website workspace.

```sh
ruby -run -e httpd -- --bind-address=127.0.0.1 --port=8787 .
```

Open <http://127.0.0.1:8787/>. With Python 3, `python3 -m http.server 8787 --bind 127.0.0.1` also works. The app uses relative URLs and can be served from a subdirectory or the root of a GitHub Pages project.

## Play

Species cards start in a circle. Drag the cards to rearrange them and drag between two dots to connect them with a bracket. All card and bracket dots remain available for editing. When an endpoint already belongs to a clade, dragging it onto another dot moves it beside that target and keeps the target's surrounding branches. Double-click or double-tap a bracket dot to remove its connection. Do the same on a connected card's dot to detach just that card and reconnect its former sibling to the rest of the tree.

With a keyboard, use the arrow keys to move a focused card. Activate two dots with Enter or Space to connect them. Press Delete on a dot to remove its connection.

Zoom out with the buttons at the bottom right to reveal more space to arrange the cards. Scroll the view to reach cards outside the visible area when you zoom back in.

Hover over a card for half a second to preview a larger image, or use its magnifying glass to open the full gallery. The magnifying glass also appears on keyboard focus and touchscreens. The gallery loads a higher-resolution image when one is available. For species with multiple images, use the gallery arrows to browse them.

**Standard** uses broadly familiar species across several families. **Expert** adds less familiar species, close relatives within a family or genus, and several all-bird rounds. Both modes can include extinct species, which use a dagger on their cards and licensed reconstructions in place of photographs. Their galleries may include fossil photographs. Each mode has its own daily puzzle and saved progress.

## Website embedding

The standalone theme toggle shares the website's `theme` preference. A same-origin iframe follows the parent page's `html[data-theme]` automatically. For a different origin, pass `?theme=light` or `?theme=dark` to set the initial theme and send `{ type: 'cladle-theme', theme: 'dark' }` from the parent when it changes. Cladle reports its content size with `{ type: 'cladle-height', height }`. The standalone toggle is hidden inside an iframe.

After submitting, green rings confirm clades with all their splits correct. A yellow ring confirms the group contains the right species when a submission has different internal splits. Green rings stay while the confirmed splits are intact. Yellow rings stay while the same species form a group, including as you revise its splits. Branch order is interchangeable. The solution and its sources appear after a win or six submissions.

Each mode switches puzzles at midnight UTC. The Standard rotation has 40 puzzles and the Expert rotation has 30. Each browser saves its own progress for each day, including the card layout. **New puzzle** starts a practice round in the selected mode, with recently added or reclassified rounds first. **Daily puzzle** returns to the saved daily game. The browser receives the answer data for scoring.

## Content and checks

- `puzzles.mjs` contains the rosters, rooted binary answers, explanations, and phylogeny sources. Each answer uses the same species IDs as its roster.
- `puzzle-modes.mjs` lists Standard rounds explicitly. Keep single-family and single-genus rounds in Expert, and review every Standard roster for species a general audience is likely to recognize.
- Build broader rounds around a relationship that rewards comparison, such as lookalike traits that evolved independently. Reserve mixed-kingdom rosters for puzzles about early evolutionary splits.
- Use six species for focused rounds, seven or eight for rounds that span more groups, and nine or ten for the broadest rounds. Source every split in the expanded roster.
- After a win or the final attempt, the board shows the answer with established clade names in grey. Use the toggle above the board to revisit your arrangement. The label catalogs index named nodes by their sampled species.
- `photos.mjs` records the source and license of each image. Photo credits are available beside the species list. Each image retains its listed terms.
- `photo-framing.mjs` sets the card crop for photos that need individual framing. The magnifier displays the full photo.
- Run `node tests/tree.test.mjs` and `node tests/tree-edits.test.mjs` to check scoring, input validation, and branch edits.
- Run `node tests/deep-time.test.mjs` to check the Deep Time rosters and the local media catalog. The gallery metadata lives in `galleries.mjs` and its imported catalogs.
- Run `node tests/clade-labels.test.mjs` to verify that every label identifies a unique node in its puzzle's answer.
- Run `node tests/puzzle-modes.test.mjs` to check that each round belongs to one difficulty and both daily rotations include extinct species.
