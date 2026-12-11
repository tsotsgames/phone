# phone

The +phone web version, served by GitHub Pages from `docs/`.

**Status:** scaffold only. Nothing here is a working app yet. There is no cash exchange, ever: this is for fun, learning and simulation. Every coin and currency here is a game value.

## Layout (one repo, one `main` branch)

- `docs/` Pages site (served as is). `docs/chain/` holds the canonical chain file, written only by the steward bot.
- `shared/` the web runner that every app uses. Pure logic only, no app-specific code.
- `apps/<app>/` one folder per app: `fx`, `psr`, `tsc`. Each has its pure rule module and a parity test against the house C op.
- `entities/<name>/` world entities that are not apps. `book-stack` shows a random Bible verse on the office page.

Why one repo: one chain, one steward, one Pages site, one access grant. An app that grows large can be split out later with `git subtree`.

## Rules

- No key, passphrase, token or login in any file, commit or issue.
- Verse text only from the approved `bible-verses` dependency.
- Each push to a public remote needs the owner's OK.
