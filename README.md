# ericoosenbrug.com

The source for [ericoosenbrug.com](https://ericoosenbrug.com): a Jekyll site hosted on GitHub Pages from this public repository. GitHub rebuilds the site a few minutes after every change to the `master` branch.

**Everything in this repository is public.** Never add a personal email address, phone number or home address, or anything private. The employer is named only as "BC Public Service".

## The easy way: send a message

The simplest way to update the site is one message to Claude Duet in the personal-website channel, in plain words, like the monthly template below. Duet writes the files, puts the change live and tells you what changed. (From this workspace it couldn't reach the Wayback Machine in December 2026, so it may hand you links to save instead.) Nothing else is needed.

## By hand on GitHub (no software needed)

1. Open the folder on GitHub: [notes](https://github.com/eoosen/eoosen.github.io/tree/master/_notes), [now](https://github.com/eoosen/eoosen.github.io/tree/master/_now), [work](https://github.com/eoosen/eoosen.github.io/tree/master/_work) or [elsewhere](https://github.com/eoosen/eoosen.github.io/tree/master/_elsewhere).
2. Choose **Add file**, then **Create new file**.
3. Name it like the others (for a note: `2027-01-15-short-slug.md`).
4. Paste the matching blank from [`_templates`](_templates/) and fill it in.
5. Choose **Commit changes**. The site updates in a few minutes.

If a change has a mistake that stops the site from building, the live site keeps its last good version, and the failed build shows in the repository's **Actions** tab.

## File formats

Content lives in collections, one Markdown file per item. Copy the format below, change the values, and commit. Dates use the site's time zone (Vancouver). Once an item is published, don't rename its file: the file name is part of its permanent address.

### Note: `_notes/YYYY-MM-DD-short-slug.md`

```yaml
---
date: 2026-12-18 14:30
mode: wondering        # reading | making | wondering (required, exactly one)
topics: [epistemology] # optional; a topic becomes a clickable filter once 3 notes use it
link:                  # optional URL
---
The note text, about 280 characters.
```

Address: `/notes/YYYY-MM-DD-short-slug/`. Notes appear on the home page, the Notes page, the Archive and the RSS feed.

### Now: `_now/YYYY-MM.md` (one per month; never overwrite an old one)

```yaml
---
date: 2026-12-18
summary: "One or two sentences for the home card."
reading: "[book or article]"
making: "[project]"
wondering: "[question]"
---
The fuller Now for the /now page: a few short paragraphs, written the way I'd catch up an old friend.
```

The home page Now card shows the newest file's `summary`, ending "More on my now page →". The `/now` page shows its full text, the date and the nownownow.com line, with every older Now under "Previously". Old ones also stay in the Archive, each at `/now/YYYY-MM/`.

How to write it: what I'd tell a friend I hadn't seen in a year. My focus and priorities, not news, holidays or reactions to events.

### Work item: `_work/YYYY-MM-DD-short-slug.md`

```yaml
---
date: 2026-11-04
kind: dataviz          # dataviz | report | talk | writing | publication
title: "Title"
venue: "Event or journal" # optional; used for talks and publications
event_link:            # optional; e.g. the conference programme for a talk
summary: "One line."
link: https://...
slides:                # optional; path to a PDF in /assets/talks/
image:                 # optional; path in /assets/img/work/
archived:              # optional; Wayback Machine snapshot of the link
selected: true         # show on the home page (only if earlier is false)
earlier: false         # true = label as earlier work; Work page and Archive only
---
```

Optional extra fields used by older items:

- `precision: month` or `precision: year` when only the month or year is known (set `date` to the first day, e.g. `2017-12-01`). The site then shows "Dec 2017" or "2017".
- `citation: "..."` for publications: the full citation, shown instead of the title (Markdown italics and bold work).
- `archive: false` to keep an item off the Archive (used for the "More on Tableau Public" link).

Files go with the item: images in `/assets/img/work/`, slides in `/assets/talks/`.

### Elsewhere: `_elsewhere/YYYY-MM-DD-short-slug.md`

For anything published on another site (blog posts, articles, podcasts). Link to it; don't copy it.

```yaml
---
date: 2026-12-02
source: "Thinking Through AI" # or LinkedIn, a podcast, a publication...
title: "Title or first words"
summary: "One line."       # optional
link: https://...
archived:                 # optional; Wayback Machine snapshot of the link
---
```

Items whose source is "Thinking Through AI" are marked as blog posts in the stream. If two posts share a date, give them times (e.g. `2026-06-12 12:00` and `2026-06-12 11:00`) so the newer one comes first.

### Milestone: add to `_data/milestones.yml`

```yaml
- date: 2020-11      # year, or year-month
  title: "PhD, York University"
  summary: "Historical, theoretical and critical studies of psychology"
  link:              # optional
```

## Saving web archive copies

When a work or Elsewhere item links out, save the page at <https://web.archive.org/save>, then paste the snapshot's address into the item's `archived` field. If the original ever disappears, switch `link` to the archived address.

## Monthly update template

One message a month, in plain words:

> Monthly update for ericoosenbrug.com:
> **Now:** [a few short paragraphs, plus a one-or-two-sentence summary for the home card]
> **Reading:** [title] · **Making:** [thing] · **Wondering:** [question]
> **Notes:** [any notes, each with reading / making / wondering]
> **Elsewhere:** [links to anything I published elsewhere this month]
> **Work:** [anything finished, with a link]
> Save Wayback snapshots for any new links, and confirm what you changed.

Content updates (notes, Now, Elsewhere, work items) can go straight to `master`. Changes to design or layout go on a separate branch first, for a preview.

## Where things are

| Path | What it is |
|---|---|
| `_config.yml` | Site settings: title, identity line, footer text, form key, analytics |
| `_data/navigation.yml` | The numbered links in the left column |
| `_layouts/`, `_includes/` | Page templates |
| `assets/css/site.css` | Colours (top of the file), type and layout |
| `assets/js/site.js` | Live clock and season, "updated N days ago", filters, contact form |
| `assets/fonts/` | Fraunces, Inter and JetBrains Mono (SIL Open Font License) |
| `feed.xml` | The RSS feed of notes |
| `now.html`, `about.md`, `work.html`, `notes.html`, `archive.html`, `say-hello.html`, `colophon.md`, `404.html` | The pages |

## Running it on a computer (optional)

With Ruby installed: `gem install jekyll -v "~> 3.10" jekyll-feed jekyll-seo-tag jekyll-sitemap kramdown-parser-gfm webrick`, then `jekyll serve` in this folder and open <http://localhost:4000>.
