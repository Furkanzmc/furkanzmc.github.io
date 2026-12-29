# zmc.space

Source of [zmc.space](https://zmc.space), a Jekyll site hosted on GitHub Pages. The look is based on
[no-style-please](https://github.com/riggraz/no-style-please), with the Catppuccin palette and
Vim-style navigation.

## Run it locally

You need Ruby, Bundler, and [just](https://github.com/casey/just).

```
just serve   # install gems, serve at http://localhost:4000 with live reload (drafts included)
just build   # build into _site/
```

Gems install into `vendor/bundle`, not your system Ruby. The `Gemfile` uses the `github-pages` gem,
so local builds use the same Jekyll and plugin versions as GitHub Pages. Pushing to `master`
publishes the site.

## How the site is organized

| URL | Source | What it is |
| --- | --- | --- |
| `/` | `index.md`, `_layouts/intro.html`, `_data/intro.yml` | Intro screen styled after Vim's `:intro` |
| `/dev/` | `dev/index.md`, `dev/_posts/` | Tech writing |
| `/self/` | `self/index.md`, `self/_posts/` | Personal writing |
| `/wiki/` | `wiki.md` | Books and links, shown as Vim-style folds |
| `/about/` | `about.md` | Interests, talks, and contact links |
| `/zerron/` | `zerron/` | Zerron Labs apps, including the Zexercise support and privacy pages |
| `/archive.html` | `archive.md` | Every post from both sections |
| `/feed.xml` | generated | Combined feed. `/feed/dev.xml` and `/feed/self.xml` are per section |

Posts get their section from the folder above `_posts`, through `permalink: /:categories/:slug.html`
in `_config.yml`. A post in `dev/_posts/2024-01-01-hello.md` is served at `/dev/hello.html`. Use
`tags:` in front matter for topics. Do not use `category:` or `categories:`, because they would
change the URL.

## Writing

- **New post:** add `YYYY-MM-DD-slug.md` to `dev/_posts/` or `self/_posts/` with `layout: post`,
`title`, `date`, and `tags`.
- **Old URLs:** posts that existed before the sections have a `redirect_from` line that keeps their
old flat URL (`/slug.html`) working.
- **Drafts:** `_drafts/` is only built by `just serve`. Posts with `draft: true` in front matter
still publish, but `jekyll-feed` leaves them out of the feeds.
- **Wiki:** edit `wiki.md`. Each fold is a `<details class="fold" markdown="1">` block with a
`<summary>` title. Add the `open` attribute to start it expanded.
- **Intro text and commands:** edit `_data/intro.yml`. The `commands` list feeds both the intro
screen and the `:` command line on every page.

## What each file does

### Configuration

- `_config.yml`: site settings, permalink format, feed and plugin setup, and theme defaults such as
the label of the back link.
- `Gemfile`: pins the `github-pages` gem. `Justfile` wraps the local commands.
- `no-style-please.gemspec`: left over from the original theme. Nothing in the site's build uses it.
- `CNAME`: the custom domain for GitHub Pages.
- `giscus.json`: configuration for the giscus comment widget on posts.

### Layouts and includes

- `_layouts/default.html`: the page shell. It loads the scripts, renders the footer, and holds the
`:` command line form and the forward-history link.
- `_layouts/intro.html`: the home page, filled from `_data/intro.yml`.
- `_layouts/post.html`: a post with its tags, date, and giscus comments.
- `_layouts/page.html`: a plain page, used by `about.md`, `wiki.md`, and the Zerron pages.
- `_layouts/archive.html`: a post list. `dev/index.md` and `self/index.md` set `which_category` to
pick their section, and `archive.md` lists everything.
- `_includes/head.html`, `footer.html`, `goat_counter.html`: the head tags, footer with the theme
and alignment toggles, and optional analytics.
- `_includes/post_list.html`: the post list used by `archive.html`.
- `_includes/back_link.html`: the link that goes up one level.

### Styles

- `assets/css/main.scss`: imports the stylesheet from `_sass/`.
- `_sass/no-style-please.scss`: the Catppuccin Latte and Mocha palettes, the semantic color
variables, page styles, the intro screen, the `:` command line, the forward link, and the fold
styling.
- `_sass/highlight.scss`: syntax highlighting for code blocks, using the same palette.

### Scripts

- `assets/js/init.js`: the theme and alignment toggles, saved in cookies with `path=/`, and the line
counts on folds.
- `assets/js/keys.js`: the keyboard navigation described below.

### Content and data

- `index.md`, `about.md`, `wiki.md`, `archive.md`: top-level pages.
- `dev/`, `self/`: the section index pages and their `_posts/`.
- `_drafts/`: unfinished posts.
- `zerron/`: static pages that App Store links point to. Keep these URLs stable.
- `_data/intro.yml`: the text, links, and commands of the intro screen.
- `assets/images/`, `logo.png`: images used by posts and the favicon.
- `_screenshots/`: screenshots from the original theme. The site doesn't use them.

## Keyboard shortcuts

| Key | Action |
| --- | --- |
| `j` / `k` | Scroll one line down or up |
| `Ctrl-D` / `Ctrl-U` | Scroll half a page down or up |
| `gg` / `G` | Scroll to the top or bottom |
| `Ctrl-O` / `Ctrl-I` | Go back or forward in history |
| `:` | Open the command line. Commands come from `_data/intro.yml`, for example `:dev` and `:wiki` |
| `Esc` | Close the command line |

The keys are off while a text field has focus. The forward-history link in the top right corner only
appears in browsers that support the Navigation API.

## Colors

The site uses [Catppuccin](https://catppuccin.com/): Latte for light and Mocha for dark, with mauve
as the accent. The footer toggle switches between light, dark, and auto, which follows the system
setting. To change a color, edit the `--ctp-*` palette values at the top of
`_sass/no-style-please.scss`, or the semantic variables such as `--link` just below them.
