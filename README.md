# Cladle

Cladle is a daily game about reconstructing evolutionary trees. [Play Cladle](https://aryayae.com/cladle/). This repository is the source for the GitHub Pages app and the copy embedded on the project page.

## Play locally

From this directory, serve the static files with any HTTP server. For example, use the Ruby installation from the website workspace.

```sh
ruby -run -e httpd -- --bind-address=127.0.0.1 --port=8787 .
```

Open <http://127.0.0.1:8787/>. With Python 3, `python3 -m http.server 8787 --bind 127.0.0.1` also works. The app uses relative URLs and can be served from a subdirectory or the root of a GitHub Pages project.

## Play

Species cards start in a circle. Drag the cards to rearrange them and drag between two dots to connect them with a bracket. All card and bracket dots remain available for editing. When an endpoint already belongs to a clade, dragging it onto another dot moves it beside that target and keeps the target's surrounding branches. Connecting a species or clade to a higher ancestral bracket lifts it out of its old branch and attaches it beside the remaining ancestral group. Double-click or double-tap a bracket dot to remove its connection. Do the same on a connected card's dot to detach just that card and reconnect its former sibling to the rest of the tree.

New sibling cards line up vertically. Connections move cards when branches cross, and dropping a connected card can move its neighbors out of the way. The layout favors positions you set by dragging. Undo restores the earlier connection and card layout.

With a keyboard, use the arrow keys to move a focused card. Activate two dots with Enter or Space to connect them. Press Delete on a dot to remove its connection.

Scroll the wheel, pinch, or use the buttons in the lower-right corner to zoom. Drag the grid to pan. The cards start near the center of the board. Zoom all the way out to see its boundary. With the board focused, the arrow keys pan and `+` and `−` zoom.

Hover over a card for half a second to preview a larger image, or use its magnifying glass to open the full gallery. The magnifying glass also appears on keyboard focus and touchscreens. The gallery loads a higher-resolution image when one is available. For species with multiple images, use the gallery arrows to browse them.

**Standard** uses broadly familiar species across several families. **Expert** adds less familiar species, close relatives within a family or genus, and several all-bird rounds. Both modes can include extinct species, which use a dagger on their cards and licensed reconstructions in place of photographs. Their galleries may include fossil photographs. Each mode has its own daily puzzle and saved progress.

## Website embedding

The standalone theme toggle shares the website's `theme` preference. A same-origin iframe follows the parent page's `html[data-theme]` automatically. For a different origin, pass `?theme=light` or `?theme=dark` to set the initial theme and send `{ type: 'cladle-theme', theme: 'dark' }` from the parent when it changes. Cladle reports its content size with `{ type: 'cladle-height', height }`. The standalone toggle is hidden inside an iframe.

After checking an answer, green subtrees confirm clades with all their splits correct. A yellow ring confirms the group contains the right species when an answer has different internal splits. Green subtrees stay while the confirmed splits are intact. Yellow rings stay while the same species form a group, including as you revise its splits. Branch order is interchangeable. The solution and its sources appear after a win or six attempts.

## Daily releases

Each mode switches puzzles at midnight Pacific time (America/Los_Angeles, PST/PDT) using the browser clock. **Past Puzzles** lists released dates for the selected mode. The browser saves progress and card layout per date and puzzle ID. **Reset** clears the connections and restores the starting layout and zoom while keeping the attempt count and history. Refreshing the browser restarts the current round, with the daily view advancing to the new round after Pacific midnight. **Daily Puzzle** returns to today's round. Open `/dev/` inside the app to select any round by title or cycle through the catalog with **New Puzzle** in practice mode.

`release-queue.mjs` assigns stable puzzle IDs to Pacific calendar dates (PST/PDT). The first five dates in each mode are a curated archive and the remaining rounds are shuffled in a fixed order. To schedule more rounds, add them to the appropriate mode catalog and assign their IDs to unused dates or empty mode slots in the queue. Keep released slots intact so existing results and shares still refer to the same puzzle. A mode with no puzzle scheduled for today still has its archive. The browser receives the release queue and answer data.

## Content and checks

- `puzzles.mjs` contains the rosters, rooted binary answers, explanations, and phylogeny sources. Each answer uses the same species IDs as its roster.
- `puzzle-modes.mjs` lists Standard rounds explicitly. Keep single-family and single-genus rounds in Expert, and review every Standard roster for species a general audience is likely to recognize.
- Build broader rounds around a relationship that rewards comparison, such as lookalike traits that evolved independently. Reserve mixed-kingdom rosters for puzzles about early evolutionary splits.
- Keep focused rounds compact and use up to 12 species when there is enough variety. The target deck average is 8–10 species. Source every split.
- After a win or the final attempt, the board shows the answer with established clade names in grey. Use the toggle above the board to revisit your arrangement. The label catalogs index named nodes by their sampled species.
- `photos.mjs` records the source and license of each image. Photo credits are available beside the species list. Each image retains its listed terms.
- `photo-framing.mjs` sets the card crop for photos that need individual framing. The magnifier displays the full photo.
- Run `node tests/tree.test.mjs` and `node tests/tree-edits.test.mjs` to check scoring, input validation, and branch edits.
- Run `node tests/deep-time.test.mjs` to check the Deep Time rosters and the local media catalog. The gallery metadata lives in `galleries.mjs` and its imported catalogs.
- Run `node tests/clade-labels.test.mjs` to verify that every label identifies a unique node in its puzzle's answer.
- Run `node tests/puzzle-modes.test.mjs` and `node tests/daily-schedule.test.mjs` to check the catalog and release schedule.
