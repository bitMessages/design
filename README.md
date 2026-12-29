# bitMessages design

Every screen, state and spec of the bitMessages app, plus a clickable prototype. The boards are drawn in Claude Design and synced here, so they can be read, compared and opened without it.

The design comes from two canvases and stays apart here too. **App** is what the app has today, plus one page of approved screens that are being built. **Experiments** is everything else: parked ideas such as the assistant and the offline library, and new rounds.

![Chats, People and Settings in the prototype](docs/prototype.png)

## Open it

Clone or download the repository and open `preview/index.html` in a browser. Nothing to install and no server to start. The fonts come from Google Fonts, so the first look needs internet.

- `preview/index.html`: all boards by page, App first, then Experiments, with search
- `preview/app/prototype.html`: the prototype alone, sized to the window or phone
- `preview/app/Proto.html`: the prototype with its list of flows and controls

![The index page](docs/index.png)

GitHub shows HTML files as code and doesn't run them in a README, so the prototype can't be clicked on github.com itself. To try it on a phone in the same Wi-Fi, run `python3 -m http.server 8000 --directory preview` and open port 8000 of the computer's address there.

### A link anyone can open

`.github/workflows/preview.yml` publishes `preview/` to GitHub Pages. It waits until the repository is public, because a Pages site can be seen by anyone even when its repository is private. After making the repository public:

1. Open **Settings → Pages** and set **Source** to **GitHub Actions**.
2. Open **Actions → Preview** and press **Run workflow**.

The address then shows in **Settings → Pages**. All links are relative, so a new owner or name breaks nothing.

## Folders

| Folder | What is in it |
| --- | --- |
| `app/canvas/` | Source boards of the app, under the same names as in Claude Design |
| `app/assets/` | Pictures the boards use |
| `experiments/` | The same two folders for the experiments |
| `tokens/` | Colours, type, shapes and motion, shared by everything here |
| `preview/` | The built pages. Generated, don't edit |
| `tools/` | Build and sync scripts, no packages to install |
| `docs/` | Pictures for this file |

A file name can be in both folders: the experiments keep their own copies of the screens they draw on, sometimes older ones. Build the app from `app/` only.

Later work gets a folder beside `app/`: `store/` for store screenshots, `website/` for the site, `brand/` for the icon and avatars.

## Update from Claude Design

Keep designing in Claude Design as usual. When the boards should come here, open this repository in a Claude session that can read your artifacts and write:

> sync design

or «обнови дизайн». Claude follows [AGENTS.md](AGENTS.md): it fetches only what changed, rebuilds `preview/`, shows the list of changed boards, commits and pushes. If nothing changed, nothing is committed.

This covers both canvases. When a screen is approved, move it from the experiments canvas to the app canvas and sync.

The canvases are private, so GitHub can't fetch them on its own. The sync goes one way, from Claude Design to this repository. An edit made to a board here would be overwritten, so the sync stops and names the file instead.

## Build

Node 20 or newer:

```sh
node tools/build.mjs
```

The build reads every canvas listed in `design.config.json` and writes `preview/`. Once the repository is public, a check on every push makes sure the two match.

## Licences

The design has no licence yet, so all rights are reserved. Other people's work used here is listed in [THIRD_PARTY.md](THIRD_PARTY.md).
