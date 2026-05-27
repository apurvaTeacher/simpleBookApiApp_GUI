# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A Flask web application that proxies the [Simple Books API](https://simple-books-api.click) and presents a GUI for browsing and looking up books. The backend serves as a thin proxy; all display logic lives in the frontend.

## Running the App

**Local (no Docker):**
```bash
pip install -r requirements.txt
python app.py
```

**Docker:**
```bash
docker build -t simple-book-api-gui .
docker run -p 5500:5500 simple-book-api-gui
```

App runs on port `5500`. Navigate to `http://localhost:5500`.

## Architecture

```
app.py              Flask backend (3 routes: /, /books, /book/<id>)
templates/index.html  Jinja2 template (UI shell with buttons/input)
static/script.js    All frontend logic (fetch, render, theme)
static/style.css    CSS custom properties for light/dark theming
```

**Data flow:** Browser → Flask proxy (`/books` or `/book/<id>`) → Simple Books API → JSON response → `renderBookCard()` in script.js.

Flask does no data transformation — it forwards the raw JSON from the external API. All parsing and rendering happens in the browser.

## Key Conventions

- Flask runs with `host='0.0.0.0'` and `port=5500` (hardcoded in `app.py`) to work both locally and inside Docker.
- Theme preference persists via `localStorage` (key: `theme`), applied on page load in `script.js`.
- The `requests` library is used server-side only; the frontend uses the native `fetch` API.
- No build step — CSS and JS are plain files served as static assets.
