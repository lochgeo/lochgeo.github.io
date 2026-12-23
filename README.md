# lochgeo's blog

Source for my personal blog, [lochgeo.github.io](https://lochgeo.github.io/). It is built with Jekyll and published via GitHub Pages. Posts cover generative AI and AI agents, software architecture, containers and Kubernetes, cloud, observability, and security.

## Editorial note

From September 2025 onward, all articles on this blog are edited with the help of LLMs.

## Local Development

You'll need Ruby and Bundler installed. No `Gemfile` is checked in — the production build is done by GitHub Pages when you push to `master` — so create a local one for previewing (the `Gemfile.lock` it generates is already ignored):

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/lochgeo/lochgeo.github.io.git
    cd lochgeo.github.io
    ```

2.  **Create a Gemfile and install dependencies:**
    ```ruby
    source "https://rubygems.org"
    gem "github-pages", group: :jekyll_plugins
    ```
    ```sh
    bundle install
    ```

3.  **Run the Jekyll server:**
    ```sh
    bundle exec jekyll serve --livereload
    ```

    The site will be available at `http://localhost:4000`. The `--livereload` flag will automatically refresh the page when you make changes to the files.

    If `jekyll serve` fails on Ruby 3.0 or later because `webrick` is missing, run `bundle add webrick` and retry — see [GitHub's docs on testing a Pages site locally](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/testing-your-github-pages-site-locally-with-jekyll).

## Creating a New Post

To create a new blog post, add a new Markdown file to the `_posts` directory. The filename must follow the Jekyll convention:

`YYYY-MM-DD-your-post-title.md`

The file should start with the standard Jekyll front matter, for example:

```yaml
---
layout: post
title: "Your Post Title"
date: YYYY-MM-DD HH:MM:SS +0530
comments: true
categories: [Generative AI]
excerpt_separator: "<!--more-->"
---

Your post content starts here...

<!--more-->
```

Site dates are rendered in `Asia/Kolkata` (set in `_config.yml`), hence the `+0530` offset above. Add `<!--more-->` after the opening paragraph — it feeds `post.excerpt` (Open Graph description and the search index), though the home page cards no longer use it (see below).

### Home page teasers

The home page does not use `<!--more-->` to decide how much of a post to show.
Instead, `_includes/post-teaser.html` collects whole paragraphs from the post
body until it has roughly `home_teaser_words` words (150 by default, set in
`_config.yml`). That keeps every card on the home page about the same length
and guarantees the teaser never stops mid-sentence.

The teaser renders prose only: headings, lists, code blocks, tables, and
figures are skipped. `<!--more-->` is still respected by `post.excerpt`, which
feeds the Open Graph description and the search index, so you can keep using it
for those.

### Reading digests

Reading digests live in the separate `reading` collection under
`_reading/YYYY/MM/YYYY-MM-DD.md` and are published at `/reading/...`. They only
need a title and date in front matter — `_config.yml` supplies the `reading`
layout by default:

```yaml
---
title: "Reading Digest - DD Month YYYY"
date: YYYY-MM-DD HH:MM:SS +0530
---
```

## Project Structure

- **`_config.yml`**: Main Jekyll configuration (plugins, reading collection, teaser length).
- **`_posts`**: Blog posts.
- **`_reading`**: Reading digest entries, grouped by `YYYY/MM`.
- **`_pages`**: Static pages (About, Archive, Categories, Reading, Search).
- **`_layouts`**: HTML templates (`default`, `page`, `post`, `reading`).
- **`_includes`**: Reusable HTML snippets (meta tags, sidebar, post teaser, pullquote, SVG icons, analytics).
- **`assets`**: `style.scss` (main stylesheet) and the vendored Simple Jekyll Search script.
- **`_sass`**: Sass partials (syntax highlighting theme) imported by `assets/style.scss`.
- **`images`**: Post images, logos, and favicons.
- **`index.html`**, **`search.json`**, **`404.md`**: Home page, search index, and 404 page.

## Credits

Originally based on Amit Merchant's MIT-licensed "simple-blog" theme (see [LICENSE](LICENSE)), since heavily customized in this repository. It also uses:

- [Pico CSS](https://github.com/picocss/pico) — classless CSS framework, loaded from CDN in `_layouts/default.html`
- [Simple Jekyll Search](https://github.com/christian-fei/Simple-Jekyll-Search) — vendored at `assets/simple-jekyll-search.min.js`
- [Simple Icons](https://simpleicons.org/) — footer icon paths inlined in `_includes/svg-icons.html`

## License

Released under the MIT License — see [LICENSE](LICENSE).
