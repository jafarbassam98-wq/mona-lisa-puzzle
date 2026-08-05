# Mona Lisa Puzzle

A small browser-based sliding puzzle: click a piece, then click another to swap them, and rebuild the painting.

## Running it

This is a static site (HTML/CSS/JS), so any static file server works. A PowerShell server is included:

```powershell
./server.ps1
```

Then open [http://localhost:8791](http://localhost:8791) in your browser.

## Files

- `index.html` — page structure
- `style.css` — layout and theme
- `script.js` — puzzle logic (shuffle, swap, win detection)
- `server.ps1` — minimal local dev server
- `assets/mona-lisa.jpg` — puzzle image
